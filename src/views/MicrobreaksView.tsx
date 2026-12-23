import { useState } from "react";
import {
  Check,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { DailyLog } from "../types";
import { MICROBREAK_ROUTINES } from "../data/wellnessData";
import { formatMmSs } from "../hooks/useTimers";

interface MicrobreaksViewProps {
  todayLog: DailyLog;
  breakIntervalMin: 45 | 60;
  breaksGoal: number;
  soundEnabled: boolean;
  workSecondsLeft: number;
  workTimerRunning: boolean;
  breakDue: boolean;
  activeBreakSecondsLeft: number;
  activeBreakRunning: boolean;
  activeBreakFinished: boolean;
  onSetBreakInterval: (interval: 45 | 60) => void;
  onToggleSound: () => void;
  onToggleWorkTimer: () => void;
  onResetWorkTimer: (minutes?: number) => void;
  onStartActiveBreak: (durationSec: number) => void;
  onToggleActiveBreak: () => void;
  onResetActiveBreak: (durationSec: number) => void;
  onToggleRoutineDone: (breakId: string) => void;
  onRecordCompletedBreak: (breakId?: string) => void;
}

export function MicrobreaksView({
  todayLog,
  breakIntervalMin,
  breaksGoal,
  soundEnabled,
  workSecondsLeft,
  workTimerRunning,
  breakDue,
  activeBreakSecondsLeft,
  activeBreakRunning,
  activeBreakFinished,
  onSetBreakInterval,
  onToggleSound,
  onToggleWorkTimer,
  onResetWorkTimer,
  onStartActiveBreak,
  onToggleActiveBreak,
  onResetActiveBreak,
  onToggleRoutineDone,
  onRecordCompletedBreak,
}: MicrobreaksViewProps) {
  const [selectedId, setSelectedId] = useState(MICROBREAK_ROUTINES[0].id);
  const selectedRoutine =
    MICROBREAK_ROUTINES.find((r) => r.id === selectedId) ??
    MICROBREAK_ROUTINES[0];

  function handleSelectRoutine(id: string) {
    setSelectedId(id);
    const next = MICROBREAK_ROUTINES.find((r) => r.id === id);
    if (next && !activeBreakRunning) {
      onResetActiveBreak(next.durationSec);
    }
  }

  function handleCompleteAndRestartWork() {
    onRecordCompletedBreak(selectedRoutine.id);
    onResetActiveBreak(selectedRoutine.durationSec);
    onResetWorkTimer(breakIntervalMin);
  }

  return (
    <div className="space-y-8">
      {/* Nagłówek */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#E3E7E5] pb-6">
        <div className="space-y-1.5">
          <p className="text-sm text-[#54635E]">
            Przerwy 2–5 min · Co {breakIntervalMin} minut pracy · Bez sprzętu
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#17211E]">
            Mikroprzerwy przy biurku
          </h2>
          <p className="text-sm sm:text-base text-[#4C5B56] max-w-2xl">
            Krótkie wstanie co 45–60 minut rozbija wielogodzinne siedzenie,
            pobudza krążenie i odciąża kark bez wybijania z rytmu pracy.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {/* Interwał 45 / 60 min */}
          <div
            className="inline-flex items-center p-1 rounded-xl bg-[#EAEFED]"
            role="group"
            aria-label="Wybór interwału przypomnienia"
          >
            <button
              type="button"
              onClick={() => {
                onSetBreakInterval(45);
                onResetWorkTimer(45);
              }}
              className={`min-h-[40px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                breakIntervalMin === 45
                  ? "bg-white text-[#17211E] shadow-xs"
                  : "text-[#4C5B56] hover:text-[#17211E]"
              }`}
            >
              Co 45 min
            </button>
            <button
              type="button"
              onClick={() => {
                onSetBreakInterval(60);
                onResetWorkTimer(60);
              }}
              className={`min-h-[40px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                breakIntervalMin === 60
                  ? "bg-white text-[#17211E] shadow-xs"
                  : "text-[#4C5B56] hover:text-[#17211E]"
              }`}
            >
              Co 60 min
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8DFDC] bg-white hover:bg-[#F3F6F4] text-sm font-medium text-[#17211E] flex items-center gap-2 cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#1E6B52]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#6C7B76]" aria-hidden="true" />
            )}
            <span>{soundEnabled ? "Dźwięk wł." : "Wyciszony"}</span>
          </button>
        </div>
      </section>

      {/* Dwa współpracujące timery: Przypomnienie pracy + Aktywna przerwa */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Timer odliczający czas do następnej przerwy */}
        <div className="lg:col-span-5 bg-white border border-[#E3E7E5] rounded-2xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs text-[#54635E]">
              Przypomnienie pracy · Interwał {breakIntervalMin} min
            </p>
            <h3 className="text-lg font-semibold text-[#17211E]">
              Czas do następnej przerwy
            </h3>
            {breakDue && (
              <p className="text-sm font-medium text-[#B45309] bg-[#FEF3C7] px-3.5 py-2.5 rounded-xl">
                Minęło {breakIntervalMin} minut przy biurku — wstań teraz na 2–5
                minut ruchu.
              </p>
            )}
          </div>

          <div className="py-4 text-center">
            <div className="text-5xl sm:text-6xl font-semibold font-mono tabular-nums tracking-tight text-[#17211E]">
              {formatMmSs(workSecondsLeft)}
            </div>
            <p className="text-sm text-[#54635E] mt-2">
              Wykonano dziś:{" "}
              <span className="font-mono tabular-nums font-semibold text-[#17211E]">
                {todayLog.breaksCount} / {breaksGoal}
              </span>{" "}
              przerw
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onToggleWorkTimer}
              className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[#1E6B52] hover:bg-[#175742] text-white text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {workTimerRunning ? (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  Pauza
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  Start odliczania
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onResetWorkTimer(breakIntervalMin)}
              aria-label="Resetuj timer pracy"
              className="min-h-[48px] px-4 py-3 rounded-xl border border-[#D8DFDC] bg-white hover:bg-[#F3F6F4] text-[#17211E] text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {/* Aktywna mikroprzerwa (2-5 min) */}
        <div className="lg:col-span-7 bg-[#EEF3F0] border border-[#DCE5DF] rounded-2xl p-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs text-[#4C5B56]">
                Aktywna przerwa · {selectedRoutine.durationLabel} ·{" "}
                {selectedRoutine.focus}
              </p>
              <h3 className="text-xl font-semibold text-[#17211E]">
                {selectedRoutine.title}
              </h3>
            </div>
            <div className="text-4xl font-semibold font-mono tabular-nums text-[#1E6B52] shrink-0">
              {formatMmSs(activeBreakSecondsLeft)}
            </div>
          </div>

          <ol className="space-y-2.5 text-sm text-[#24322E]">
            {selectedRoutine.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="font-mono tabular-nums text-xs font-semibold text-[#1E6B52] mt-0.5 shrink-0">
                  0{i + 1}.
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>

          <p className="text-xs text-[#4C5B56]">{selectedRoutine.quietTip}</p>

          {activeBreakFinished && (
            <p className="text-sm font-medium text-[#16A34A] bg-white px-4 py-2.5 rounded-xl border border-[#C6E6D0]">
              Czas przerwy minął! Odznacz ją poniżej, aby doliczyć do dzisiejszej
              serii.
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#DCE5DF]">
            <button
              type="button"
              onClick={() => {
                if (activeBreakRunning) {
                  onToggleActiveBreak();
                } else if (
                  activeBreakSecondsLeft === 0 ||
                  activeBreakSecondsLeft !== selectedRoutine.durationSec
                ) {
                  onStartActiveBreak(selectedRoutine.durationSec);
                } else {
                  onToggleActiveBreak();
                }
              }}
              className="min-h-[48px] px-5 py-3 rounded-xl bg-[#17211E] hover:bg-[#263631] text-white text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer"
            >
              {activeBreakRunning ? (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  Wstrzymaj przerwę
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  Uruchom przerwę ({selectedRoutine.durationLabel})
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCompleteAndRestartWork}
              className="min-h-[48px] px-5 py-3 rounded-xl bg-[#1E6B52] hover:bg-[#175742] text-white text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              Zrobione (+1 przerwa)
            </button>

            <button
              type="button"
              onClick={() => onResetActiveBreak(selectedRoutine.durationSec)}
              className="min-h-[48px] px-4 py-3 rounded-xl bg-white border border-[#D4DFD9] hover:bg-[#F7FAF8] text-[#17211E] text-sm font-medium transition-colors cursor-pointer"
            >
              Zeruj
            </button>
          </div>
        </div>
      </section>

      {/* Lista 6 gotowych przerw do wyboru i odznaczania */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-[#17211E]">
            Wybierz zestaw na przerwę (2–5 min)
          </h3>
          <span className="text-sm text-[#54635E] font-mono tabular-nums">
            Odznaczone zestawy: {todayLog.breaksCompletedIds.length}/
            {MICROBREAK_ROUTINES.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MICROBREAK_ROUTINES.map((routine) => {
            const isSelected = routine.id === selectedId;
            const isDone = todayLog.breaksCompletedIds.includes(routine.id);

            return (
              <div
                key={routine.id}
                className={`rounded-2xl p-5 border transition-colors flex flex-col justify-between gap-4 ${
                  isSelected
                    ? "bg-white border-[#1E6B52] ring-1 ring-[#1E6B52]/20"
                    : "bg-white border-[#E3E7E5] hover:border-[#C7D2CD]"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#54635E]">
                    <span>
                      {routine.durationLabel} · {routine.focus}
                    </span>
                    {isDone && (
                      <span className="text-[#16A34A] font-medium">
                        Wykonane
                      </span>
                    )}
                  </div>
                  <h4 className="text-base font-semibold text-[#17211E]">
                    {routine.title}
                  </h4>
                  <p className="text-sm text-[#4C5B56] leading-relaxed">
                    {routine.steps[0]}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[#EFF2F0]">
                  <button
                    type="button"
                    onClick={() => handleSelectRoutine(routine.id)}
                    className={`flex-1 min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#1E6B52] text-white"
                        : "bg-[#F2F6F4] text-[#17211E] hover:bg-[#E6EFEA]"
                    }`}
                  >
                    {isSelected ? "Wybrana w timerze" : "Wybierz do timera"}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleRoutineDone(routine.id)}
                    aria-label={
                      isDone
                        ? `Cofnij wykonanie: ${routine.title}`
                        : `Oznacz jako wykonane: ${routine.title}`
                    }
                    className={`min-h-[44px] min-w-[44px] rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                      isDone
                        ? "bg-[#16A34A] border-[#16A34A] text-white"
                        : "bg-white border-[#D4DCD8] text-[#54635E] hover:border-[#1E6B52]"
                    }`}
                  >
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
