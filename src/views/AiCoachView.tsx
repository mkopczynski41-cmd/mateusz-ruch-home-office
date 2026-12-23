import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Loader2,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import type { ChatMessage, DailyLog, NavTab, UserGoals, WeightEntry } from "../types";
import { WEEKLY_WORKOUT_PLAN, getPolishDayIndex } from "../data/wellnessData";
import { sendCoachMessage } from "../services/coachApi";

interface AiCoachViewProps {
  messages: ChatMessage[];
  todayLog: DailyLog;
  goals: UserGoals;
  streak: number;
  latestWeight: WeightEntry | null;
  coachOnline: boolean | null;
  onCoachModeChange: (online: boolean) => void;
  onAppendMessage: (msg: ChatMessage) => void;
  onClearChat: () => void;
  onNavigate: (tab: NavTab) => void;
}

const QUICK_PROMPTS = [
  "Daj mi konkretną poradę na dziś",
  "Jakie ciche zamienniki ćwiczeń bez skakania polecasz?",
  "Ułóż prosty jadłospis na dziś pod odchudzanie (~2000 kcal)",
  "Bolą mnie plecy i kark po siedzeniu przy biurku — co zrobić?",
  "Podaj prostą listę zakupów na 3 dni pracy zdalnej",
  "Jakie zamienniki produktów polecasz zamiast skyru i kurczaka?",
  "Mam dziś spadek energii i mało czasu — jak utrzymać nawyk?",
];

export function AiCoachView({
  messages,
  todayLog,
  goals,
  streak,
  latestWeight,
  coachOnline,
  onCoachModeChange,
  onAppendMessage,
  onClearChat,
  onNavigate,
}: AiCoachViewProps) {
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [lastNotice, setLastNotice] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  const todayWorkout = WEEKLY_WORKOUT_PLAN[getPolishDayIndex()];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, sending]);

  async function handleSend(textToSend: string) {
    const clean = textToSend.trim();
    if (!clean || sending) return;

    const nowTime = new Date().toLocaleTimeString("pl-PL", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: clean,
      timestamp: nowTime,
    };

    onAppendMessage(userMsg);
    setInput("");
    setSending(true);
    setLastNotice(null);

    try {
      const result = await sendCoachMessage(clean, [...messages, userMsg], {
        waterGlasses: todayLog.waterGlasses,
        waterGoal: goals.waterGlasses,
        steps: todayLog.steps,
        stepsGoal: goals.steps,
        breaksDone: todayLog.breaksCount,
        breaksGoal: goals.breaksPerDay,
        streak,
        latestWeight: latestWeight ? latestWeight.weightKg : null,
        latestSleep: todayLog.sleepHours,
        todayWorkoutTitle: todayWorkout.title,
      });

      if (result.notice) {
        setLastNotice(result.notice);
      }

      // Zsynchronizuj rzeczywisty tryb pracy na podstawie faktycznej odpowiedzi
      onCoachModeChange(result.source === "online");

      onAppendMessage({
        id: `a-${Date.now()}`,
        role: "assistant",
        content: result.reply,
        timestamp: new Date().toLocaleTimeString("pl-PL", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        source: result.source,
      });
    } finally {
      setSending(false);
    }
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    handleSend(input);
  }

  return (
    <div className="space-y-6">
      {/* Nagłówek + czytelna informacja o trybie online / offline */}
      <section className="flex flex-col gap-4 lg:flex-row lg:items-end justify-between border-b border-[#E3E7E5] pb-5">
        <div className="space-y-1.5">
          <p className="text-sm text-[#54635E]">
            Ćwiczenia · Jedzenie i jadłospisy · Plecy · Motywacja
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#17211E]">
            Trener AI dla Mateusza
          </h2>
          <p className="text-sm text-[#4C5B56] max-w-2xl">
            Trener zna Twój dzisiejszy postęp (woda, kroki, przerwy, trening) i
            proponuje wyłącznie ciche ćwiczenia w domu oraz proste posiłki.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate("dieta")}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#EEF3F0] hover:bg-[#E2ECE6] text-[#1E6B52] text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            Generator jadłospisu tygodnia
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClearChat}
            className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8DFDC] bg-white hover:bg-[#F3F6F4] text-[#4C5B56] text-sm font-medium flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            Wyczyść
          </button>
        </div>
      </section>

      {/* Jeden spójny, prawdziwy stan trybu pracy Trenera */}
      {coachOnline !== null && (
        <section className="rounded-2xl p-4 border bg-[#EEF3F0] border-[#DCE5DF] text-[#17211E] flex items-start gap-3 text-sm">
          {coachOnline ? (
            <Sparkles
              className="w-5 h-5 text-[#1E6B52] shrink-0 mt-0.5"
              aria-hidden="true"
            />
          ) : (
            <BookOpen
              className="w-5 h-5 text-[#1E6B52] shrink-0 mt-0.5"
              aria-hidden="true"
            />
          )}
          <div className="space-y-0.5">
            <p className="font-semibold text-[#17211E]">
              {coachOnline ? "Tryb rozszerzony AI aktywny" : "Tryb podstawowy"}
            </p>
            <p className="text-xs sm:text-sm text-[#4C5B56] leading-relaxed">
              {coachOnline
                ? "Trener przygotowuje indywidualne odpowiedzi na podstawie Twoich dzisiejszych danych i pytań."
                : "Korzystasz z wbudowanej bazy porad, gotowych odpowiedzi trenera i prostych jadłospisów. Wszystkie funkcje działają od razu i dopasowują się do Twojego dzisiejszego postępu."}
            </p>
          </div>
        </section>
      )}

      {/* Szybkie tematy */}
      <section className="space-y-2.5">
        <p className="text-xs font-medium text-[#54635E]">
          Szybkie pytania (kliknij, aby wysłać):
        </p>
        <div className="flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={sending}
              onClick={() => handleSend(prompt)}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white border border-[#DCE3E0] hover:border-[#1E6B52] hover:text-[#1E6B52] text-left text-xs sm:text-sm text-[#24322E] transition-colors cursor-pointer disabled:opacity-60"
            >
              {prompt}
            </button>
          ))}
        </div>
      </section>

      {/* Okno czatu */}
      <section className="bg-white border border-[#E3E7E5] rounded-2xl flex flex-col min-h-[420px] max-h-[600px]">
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
              >
                <div className="text-[11px] text-[#6C7B76] mb-1 px-1">
                  {isUser
                    ? `Mateusz · ${msg.timestamp}`
                    : `Trener · ${msg.timestamp}`}
                </div>
                <div
                  className={`max-w-[90%] sm:max-w-[78%] rounded-2xl px-4 py-3.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    isUser
                      ? "bg-[#1E6B52] text-white"
                      : "bg-[#F4F7F5] text-[#17211E] border border-[#E6ECE9]"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            );
          })}

          {sending && (
            <div className="flex items-center gap-2 text-sm text-[#54635E] px-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#1E6B52]" aria-hidden="true" />
              <span>Trener przygotowuje odpowiedź...</span>
            </div>
          )}

          {lastNotice && (
            <p className="text-xs text-[#8A5A12] bg-[#FBF7EE] border border-[#E7DAC0] rounded-xl px-3.5 py-2">
              {lastNotice}
            </p>
          )}

          <div ref={endRef} />
        </div>

        {/* Pole wpisywania */}
        <form
          onSubmit={handleFormSubmit}
          className="p-4 border-t border-[#E6ECE9] flex items-center gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Napisz pytanie o ćwiczenia, plecy, dietę lub zakupy..."
            aria-label="Wiadomość do Trenera AI"
            className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl border border-[#D4DCD8] bg-[#FAFBFB] focus:bg-white focus:border-[#1E6B52] text-sm text-[#17211E]"
          />
          <button
            type="submit"
            disabled={sending || !input.trim()}
            className="min-h-[48px] px-5 py-3 rounded-xl bg-[#1E6B52] hover:bg-[#175742] disabled:opacity-50 text-white text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Wyślij</span>
          </button>
        </form>
      </section>
    </div>
  );
}
