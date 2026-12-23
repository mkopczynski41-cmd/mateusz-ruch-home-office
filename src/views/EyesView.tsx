import { Eye, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import type { DailyLog } from "../types";
import { EYE_CARE_TIPS } from "../data/wellnessData";
import { formatMmSs } from "../hooks/useTimers";
import { CalmImage } from "../components/CalmImage";

interface EyesViewProps {
  todayLog: DailyLog;
  soundEnabled: boolean;
  eyePhase: "work" | "rest";
  eyeSecondsLeft: number;
  eyeRunning: boolean;
  eyeBannerMessage: string | null;
  onToggleSound: () => void;
  onToggleEyeTimer: () => void;
  onStartEyeRestNow: () => void;
  onResetEyeTimer: () => void;
  onManualEyeBreak: () => void;
}

export function EyesView({
  todayLog,
  soundEnabled,
  eyePhase,
  eyeSecondsLeft,
  eyeRunning,
  eyeBannerMessage,
  onToggleSound,
  onToggleEyeTimer,
  onStartEyeRestNow,
  onResetEyeTimer,
  onManualEyeBreak,
}: EyesViewProps) {
  const isRest = eyePhase === "rest";

  return (
    <div className="space-y-8">
      {/* Nagłówek */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#E3E7E5] pb-6">
        <div className="space-y-1.5">
          <p className="text-sm text-[#54635E]">
            Zasada 20-20-20 · Oświetlenie stanowiska · Świadome mruganie
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#17211E]">
            Ochrona oczu przy monitorze
          </h2>
          <p className="text-sm sm:text-base text-[#4C5B56] max-w-2xl">
            Co 20 minut oderwij wzrok od ekranu na 20 sekund i popatrz na obiekt
            oddalony o minimum 6 metrów — mięśnie oka natychmiast odpoczywają.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-[#D8DFDC] bg-white hover:bg-[#F3F6F4] text-sm font-medium text-[#17211E] flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4 text-[#1E6B52]" aria-hidden="true" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#6C7B76]" aria-hidden="true" />
          )}
          <span>{soundEnabled ? "Delikatny dzwonek wł." : "Wyciszony"}</span>
        </button>
      </section>

      {/* Timer 20-20-20 + kojące okno z widokiem na dal */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div
          className={`lg:col-span-6 rounded-2xl p-6 sm:p-7 border flex flex-col justify-between gap-6 transition-colors ${
            isRest
              ? "bg-[#E7F2EC] border-[#A7CEB9]"
              : "bg-white border-[#E3E7E5]"
          }`}
        >
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#4C5B56]">
              {isRest
                ? "Faza odpoczynku · Patrz daleko (min. 6 metrów)"
                : "Faza pracy przy monitorze · Cykl 20 minut"}
            </p>
            <h3 className="text-xl font-semibold text-[#17211E]">
              {isRest
                ? "Spójrz w okno i zamrugaj 5 razy"
                : "Timer zasady 20-20-20"}
            </h3>
            {eyeBannerMessage && (
              <p className="text-sm text-[#1E6B52] bg-white/80 px-3.5 py-2.5 rounded-xl border border-[#CDE0D5]">
                {eyeBannerMessage}
              </p>
            )}
          </div>

          <div className="py-4 text-center space-y-2">
            <div className="text-6xl font-semibold font-mono tabular-nums tracking-tight text-[#17211E]">
              {formatMmSs(eyeSecondsLeft)}
            </div>
            <p className="text-sm text-[#4C5B56]">
              Wykonane przerwy dla oczu dziś:{" "}
              <span className="font-mono tabular-nums font-semibold text-[#17211E]">
                {todayLog.eyeBreaksDone}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onToggleEyeTimer}
              className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[#1E6B52] hover:bg-[#175742] text-white text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {eyeRunning ? (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  Pauza
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  Start 20-20-20
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onStartEyeRestNow}
              className="min-h-[48px] px-4 py-3 rounded-xl bg-[#17211E] hover:bg-[#263631] text-white text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
              Przerwa 20 s teraz
            </button>

            <button
              type="button"
              onClick={onResetEyeTimer}
              aria-label="Resetuj timer 20-20-20"
              className="min-h-[48px] px-4 py-3 rounded-xl border border-[#D8DFDC] bg-white hover:bg-[#F3F6F4] text-[#17211E] text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Reset
            </button>
          </div>

          <div className="pt-3 border-t border-[#E6ECE9] flex items-center justify-between gap-2 text-xs text-[#54635E]">
            <span>Popatrzyłeś już w okno bez timera?</span>
            <button
              type="button"
              onClick={onManualEyeBreak}
              className="text-[#1E6B52] font-medium hover:underline cursor-pointer"
            >
              +1 przerwa dla oczu
            </button>
          </div>
        </div>

        {/* Wizualny punkt odniesienia: spojrzenie w dal */}
        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#E3E7E5] min-h-[260px] flex items-end">
          <div className="absolute inset-0">
            <CalmImage
              src="/src/assets/images/eye_rest_window_1798052051784.jpg"
              alt="Widok z okna na daleki zielony las sosnowy i spokojne niebo"
              fallbackTitle="Widok na zieloną dal — odpoczynek dla oczu"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121C19]/80 via-[#121C19]/25 to-transparent" />
          </div>
          <div className="relative z-10 p-6 text-white space-y-1.5">
            <p className="text-xs text-white/80">
              Punkt odniesienia · Minimum 6 metrów
            </p>
            <h3 className="text-lg font-semibold">
              Rozluźnij wzrok na horyzoncie
            </h3>
            <p className="text-sm text-white/90 max-w-md">
              Gdy zadzwoni timer, odwróć głowę od monitora w stronę okna lub
              najdalszego narożnika pokoju i mrugaj powoli przez 20 sekund.
            </p>
          </div>
        </div>
      </section>

      {/* Wskazówki oświetlenia i mrugania */}
      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-[#17211E]">
          Oświetlenie, ekran i nawyk mrugania
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {EYE_CARE_TIPS.map((tip) => (
            <div
              key={tip.title}
              className="bg-white border border-[#E3E7E5] rounded-2xl p-5 space-y-2"
            >
              <p className="text-xs text-[#1E6B52] font-medium">
                {tip.category}
              </p>
              <h4 className="text-base font-semibold text-[#17211E]">
                {tip.title}
              </h4>
              <p className="text-sm text-[#4C5B56] leading-relaxed">
                {tip.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
