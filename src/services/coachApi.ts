import type { ChatMessage, GeneratedMealPlan } from "../types";
import {
  generateOfflineCoachReply,
  generateOfflineMealPlan,
  type OfflineCoachContext,
} from "../data/offlineCoach";

export interface CoachStatusResult {
  online: boolean;
  model: string | null;
}

export async function fetchCoachStatus(): Promise<CoachStatusResult> {
  try {
    const res = await fetch("/api/coach/status");
    if (!res.ok) return { online: false, model: null };
    const data = (await res.json()) as { online?: boolean; model?: string | null };
    return {
      online: Boolean(data.online),
      model: data.model ?? null,
    };
  } catch {
    return { online: false, model: null };
  }
}

export interface CoachReplyResult {
  reply: string;
  source: "online" | "offline";
  notice?: string;
}

export async function sendCoachMessage(
  message: string,
  history: ChatMessage[],
  context: OfflineCoachContext
): Promise<CoachReplyResult> {
  try {
    const res = await fetch("/api/coach/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        history: history.map((m) => ({ role: m.role, content: m.content })),
        context,
      }),
    });

    const data = (await res.json()) as {
      reply?: string;
      mode?: "online" | "offline";
      reason?: string;
      error?: string;
    };

    if (res.ok && data.reply) {
      return {
        reply: data.reply,
        source: "online",
      };
    }

    const fallback = generateOfflineCoachReply(message, context);
    const notice =
      data.reason === "MISSING_API_KEY"
        ? "Tryb offline: brak klucza GEMINI_API_KEY. Odpowiedź z wbudowanej bazy trenera."
        : data.error
          ? `Tryb offline (błąd połączenia z Gemini API). Odpowiedź z wbudowanej bazy.`
          : "Tryb offline: odpowiedź z wbudowanej bazy trenera.";

    return {
      reply: fallback,
      source: "offline",
      notice,
    };
  } catch {
    return {
      reply: generateOfflineCoachReply(message, context),
      source: "offline",
      notice:
        "Tryb offline: brak połączenia z serwerem Gemini API. Odpowiedź z wbudowanej bazy trenera.",
    };
  }
}

export interface MealPlanResult {
  plan: GeneratedMealPlan;
  notice?: string;
}

export async function requestMealPlan(params: {
  scope: "day" | "week";
  calories: number;
  preference: string;
  notes: string;
}): Promise<MealPlanResult> {
  try {
    const res = await fetch("/api/coach/meal-plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });

    const data = (await res.json()) as {
      mode?: "online" | "offline";
      reason?: string;
      error?: string;
      plan?: Omit<GeneratedMealPlan, "generatedAt" | "source" | "scope" | "preference">;
    };

    if (res.ok && data.plan && Array.isArray(data.plan.days) && data.plan.days.length > 0) {
      return {
        plan: {
          ...data.plan,
          generatedAt: new Date().toLocaleTimeString("pl-PL", {
            hour: "2-digit",
            minute: "2-digit",
          }),
          source: "online",
          scope: params.scope,
          preference: params.preference,
        },
      };
    }

    const offlinePlan = generateOfflineMealPlan({
      scope: params.scope,
      calories: params.calories,
      preference: params.preference,
    });
    return {
      plan: offlinePlan,
      notice:
        data.reason === "MISSING_API_KEY"
          ? "Tryb offline (brak klucza GEMINI_API_KEY) — użyto wbudowanego generatora jadłospisów."
          : "Tryb offline — użyto wbudowanego generatora jadłospisów.",
    };
  } catch {
    return {
      plan: generateOfflineMealPlan({
        scope: params.scope,
        calories: params.calories,
        preference: params.preference,
      }),
      notice: "Tryb offline — użyto wbudowanego generatora jadłospisów.",
    };
  }
}
