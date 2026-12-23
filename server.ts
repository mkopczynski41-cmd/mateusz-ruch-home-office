import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

// TODO: Aby uruchomić Trenera AI w trybie online, ustaw zmienną środowiskową GEMINI_API_KEY
// (np. w panelu Secrets lub w lokalnym pliku .env). Nie wpisuj klucza bezpośrednio do kodu.
// Bez klucza aplikacja automatycznie przechodzi w tryb offline z wbudowanym trenerem i jadłospisami.
function getConfiguredApiKey(): string | null {
  const raw = process.env.GEMINI_API_KEY?.trim();
  if (!raw || raw === "MY_GEMINI_API_KEY" || raw.length < 10) {
    return null;
  }
  return raw;
}

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = getConfiguredApiKey();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

const MATEUSZ_SYSTEM_INSTRUCTION = `Jesteś spokojnym, konkretnym i wspierającym polskim trenerem ruchu, ergonomii i prostego odżywiania w aplikacji „Mateusz: Ruch w Home Office”.
Profil użytkownika:
- Imię: Mateusz, prawie 35 lat.
- Praca: 100% zdalna przy biurku (długie siedzenie przed ekranem).
- Cele: nie zasiedzieć się, zdrowo schudnąć (łagodny deficyt kaloryczny), odciążyć plecy i kark, zadbać o oczy (zasada 20-20-20).
- Warunki ćwiczeń: wyłącznie w domu, bez sprzętu, ciche ćwiczenia (zero skakania i hałasu dla sąsiadów).

Zasady odpowiedzi:
1. Zawsze odpowiadaj wyłącznie po polsku, naturalnym, ciepłym i zwięzłym tonem bez nachalnego coachingu.
2. Proponuj wyłącznie ciche ćwiczenia bez sprzętu oraz proste, szybkie posiłki z łatwo dostępnych polskich sklepów (Biedronka, Lidl itp.).
3. Gdy proponujesz jadłospis, uwzględniaj białko, sytość, prostotę przygotowania w trakcie pracy zdalnej i realistyczne porcje.
4. Jeśli użytkownik zgłasza ostry ból pleców lub problemy zdrowotne, podkreśl delikatność i konsultację ze specjalistą lub fizjoterapeutą.
5. Pisz przejrzyście: krótkie akapity, konkretne listy punktowane bez zbędnego żargonu.`;

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

interface UserContextInput {
  waterGlasses?: number;
  waterGoal?: number;
  steps?: number;
  stepsGoal?: number;
  breaksDone?: number;
  breaksGoal?: number;
  streak?: number;
  latestWeight?: number | null;
  latestSleep?: number | null;
  todayWorkoutTitle?: string;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  // Endpoint informujący o dostępności klucza Gemini API (bez ujawniania samego klucza)
  app.get("/api/coach/status", (_req: Request, res: Response) => {
    const online = Boolean(getConfiguredApiKey());
    res.json({
      online,
      model: online ? "gemini-helium" : null,
    });
  });

  // Czat Trenera AI (Gemini Interactions API)
  app.post("/api/coach/chat", async (req: Request, res: Response) => {
    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        mode: "offline",
        reason: "MISSING_API_KEY",
        error:
          "Brak skonfigurowanego klucza GEMINI_API_KEY po stronie serwera. Dostępny jest wbudowany tryb offline.",
      });
      return;
    }

    try {
      const { message, history = [], context } = req.body as {
        message?: string;
        history?: ChatMessageInput[];
        context?: UserContextInput;
      };

      if (!message || typeof message !== "string" || !message.trim()) {
        res.status(400).json({ error: "Wiadomość nie może być pusta." });
        return;
      }

      const contextLines: string[] = [];
      if (context) {
        if (typeof context.waterGlasses === "number") {
          contextLines.push(
            `Woda dziś: ${context.waterGlasses}/${context.waterGoal ?? 8} szklanek`
          );
        }
        if (typeof context.steps === "number") {
          contextLines.push(
            `Kroki dziś: ${context.steps}/${context.stepsGoal ?? 7000}`
          );
        }
        if (typeof context.breaksDone === "number") {
          contextLines.push(
            `Mikroprzerwy dziś: ${context.breaksDone}/${context.breaksGoal ?? 6}`
          );
        }
        if (typeof context.streak === "number") {
          contextLines.push(`Seria dni (streak): ${context.streak}`);
        }
        if (typeof context.latestWeight === "number") {
          contextLines.push(`Ostatnia waga: ${context.latestWeight} kg`);
        }
        if (typeof context.latestSleep === "number") {
          contextLines.push(`Ostatni sen: ${context.latestSleep} godz.`);
        }
        if (context.todayWorkoutTitle) {
          contextLines.push(`Plan treningu na dziś: ${context.todayWorkoutTitle}`);
        }
      }

      const systemWithContext =
        contextLines.length > 0
          ? `${MATEUSZ_SYSTEM_INSTRUCTION}\n\nAktualne dane Mateusza z dzisiaj:\n- ${contextLines.join("\n- ")}`
          : MATEUSZ_SYSTEM_INSTRUCTION;

      const trimmedHistory = Array.isArray(history) ? history.slice(-8) : [];
      const historyTranscript = trimmedHistory
        .map(
          (item) =>
            `${item.role === "user" ? "Mateusz" : "Trener"}: ${String(item.content).slice(0, 1200)}`
        )
        .join("\n\n");

      const promptInput = historyTranscript
        ? `Dotychczasowa rozmowa:\n${historyTranscript}\n\nNowe pytanie Mateusza:\n${message.trim()}`
        : message.trim();

      const interaction = await ai.interactions.create({
        model: "gemini-helium",
        input: promptInput,
        system_instruction: systemWithContext,
        generation_config: {
          thinking_level: "low",
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          mode: "offline",
          reason: "EMPTY_RESPONSE",
          error: "Model nie zwrócił treści odpowiedzi.",
        });
        return;
      }

      res.json({
        mode: "online",
        reply,
      });
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Nieznany błąd Gemini API";
      res.status(502).json({
        mode: "offline",
        reason: "API_ERROR",
        error: `Nie udało się połączyć z Gemini API: ${errorMessage}`,
      });
    }
  });

  // Generowanie spersonalizowanego jadłospisu (dzień lub tydzień) + lista zakupów + zamienniki
  app.post("/api/coach/meal-plan", async (req: Request, res: Response) => {
    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        mode: "offline",
        reason: "MISSING_API_KEY",
        error:
          "Brak klucza GEMINI_API_KEY. Aplikacja może skorzystać z wbudowanego generatora jadłospisu offline.",
      });
      return;
    }

    try {
      const {
        scope = "day",
        calories = 2000,
        preference = "klasyczna",
        notes = "",
      } = req.body as {
        scope?: "day" | "week";
        calories?: number;
        preference?: string;
        notes?: string;
      };

      const safeScope = scope === "week" ? "week" : "day";
      const safeCalories = Math.min(3000, Math.max(1500, Number(calories) || 2000));
      const daysCount = safeScope === "week" ? 7 : 1;

      const userPrompt = `Ułóż bardzo prosty, smaczny i sycący jadłospis po polsku na ${
        daysCount === 7 ? "cały tydzień (7 dni: Poniedziałek–Niedziela)" : "1 dzień roboczy"
      } dla Mateusza (35 lat, praca zdalna przy biurku, cel: zdrowe odchudzanie, mało czasu na gotowanie w trakcie pracy).
Docelowa kaloryczność dziennie: około ${safeCalories} kcal.
Styl diety: ${String(preference).slice(0, 80)}.
Dodatkowe uwagi: ${String(notes).slice(0, 300) || "Brak — proste składniki z polskiego sklepu, obiady do 20 minut."}.

Każdy dzień musi mieć 4 posiłki: Śniadanie, II śniadanie (przekąska przy biurku), Obiad i Kolacja.
Dodatkowo wygeneruj praktyczną listę zakupów pogrupowaną na kategorie oraz 5 konkretnych zamienników produktów (np. gdy czegoś zabraknie w lodówce).`;

      const interaction = await ai.interactions.create({
        model: "gemini-helium",
        input: userPrompt,
        system_instruction: MATEUSZ_SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: "low",
        },
        store: false,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: {
            type: "object",
            properties: {
              title: { type: "string" },
              summary: { type: "string" },
              targetKcal: { type: "number" },
              days: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    dayName: { type: "string" },
                    totalKcal: { type: "number" },
                    proteinGrams: { type: "number" },
                    meals: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          slot: { type: "string" },
                          name: { type: "string" },
                          description: { type: "string" },
                          kcal: { type: "number" },
                          protein: { type: "number" },
                          prepMinutes: { type: "number" },
                        },
                        required: [
                          "slot",
                          "name",
                          "description",
                          "kcal",
                          "protein",
                          "prepMinutes",
                        ],
                      },
                    },
                  },
                  required: ["dayName", "totalKcal", "proteinGrams", "meals"],
                },
              },
              shoppingList: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    category: { type: "string" },
                    items: {
                      type: "array",
                      items: { type: "string" },
                    },
                  },
                  required: ["category", "items"],
                },
              },
              swaps: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    original: { type: "string" },
                    replacement: { type: "string" },
                    why: { type: "string" },
                  },
                  required: ["original", "replacement", "why"],
                },
              },
            },
            required: [
              "title",
              "summary",
              "targetKcal",
              "days",
              "shoppingList",
              "swaps",
            ],
          },
        },
      });

      const rawJson = interaction.output_text?.trim();
      if (!rawJson) {
        res.status(502).json({
          mode: "offline",
          reason: "EMPTY_RESPONSE",
          error: "Nie udało się odczytać wygenerowanego jadłospisu.",
        });
        return;
      }

      const parsed = JSON.parse(rawJson);
      res.json({
        mode: "online",
        plan: parsed,
      });
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Nieznany błąd Gemini API";
      res.status(502).json({
        mode: "offline",
        reason: "API_ERROR",
        error: `Nie udało się wygenerować jadłospisu online: ${errorMessage}`,
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*splat}", (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Brak zbudowanych plików aplikacji.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mateusz: Ruch w Home Office działa na http://localhost:${PORT}`);
  });
}

startServer();
