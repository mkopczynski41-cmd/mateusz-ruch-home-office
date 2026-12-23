import { useEffect, useState } from "react";
import {
  Check,
  Pause,
  Play,
  RotateCcw,
  Timer,
} from "lucide-react";
import type { DailyLog } from "../types";
import {
  WEEKLY_WORKOUT_PLAN,
  getPolishDayIndex,
} from "../data/wellnessData";
import { formatMmSs } from "../hooks/useTimers";
import { playGentleChime } from "../utils/sound";
import { CalmImage } from "../components/CalmImage";

interface WorkoutViewProps {
  todayLog: DailyLog;
  soundEnabled: boolean;
  onToggleExercise: (exerciseId: string, totalExercisesInDay: number) => void;
  onMarkWorkoutCompleted: (exerciseIds: string[], completed: boolean) => void;
}

export function WorkoutView({
  todayLog,
  soundEnabled,
  onToggleExercise,
  onMarkWorkoutCompleted,
}: WorkoutViewProps) {
  const todayIndex = getPolishDayIndex();
  const [selectedDayIndex, setSelectedDayIndex] = useState(todayIndex);

  // Stoper całego treningu (rośnie od 00:00)
  const [elapsedSec, setElapsedSec] = useState(0);
  const [workoutRunning, setWorkoutRunning] = useState(false);

  // Minutnik przerwy między seriami (30 / 45 / 60 s)
  const [restSecLeft, setRestSecLeft] = useState(0);
  const [restRunning, setRestRunning] = useState(false);

  useEffect(() => {
    if (!workoutRunning) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [workoutRunning]);

  useEffect(() => {
    if (!restRunning) return;
    const id = window.setInterval(() => {
      setRestSecLeft((prev) => {
        if (prev <= 1) {
          setRestRunning(false);
          playGentleChime(soundEnabled);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [restRunning, soundEnabled]);

  const currentDay = WEEKLY_WORKOUT_PLAN[selectedDayIndex];
  const dayExerciseIds = currentDay.exercises.map((e) => e.id);
  const completedCount = currentDay.exercises.filter((e) =>
    todayLog.workoutExerciseIdsDone.includes(e.id)
  ).length;
  const allCompleted =
    completedCount === currentDay.exercises.length &&
    currentDay.exercises.length > 0;

  const typeLabelMap = {
    strength: "Siła z masą ciała",
    cardio: "Ciche cardio bez skakania",
    recovery: "Aktywna regeneracja",
  };

  function startRestTimer(seconds: number) {
    setRestSecLeft(seconds);
    setRestRunning(true);
  }

  return (
    <div className="space-y-8">
      {/* Spokojny baner treningowy */}
      <section className="relative rounded-2xl overflow-hidden border border-[#E3E7E5] min-h-[210px] flex items-end">
        <div className="absolute inset-0">
          <CalmImage
            src="/src/assets/images/home_quiet_mat_1798052052504.jpg"
            alt="Mata do ćwiczeń w jasnym, cichym pokoju domowym"
            fallbackTitle="Cichy trening w domu bez sprzętu"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121C19]/85 via-[#121C19]/45 to-transparent" />
        </div>
        <div className="relative z-10 p-6 sm:p-8 text-white max-w-3xl space-y-2">
          <p className="text-xs text-white/85">
            20–30 min · 3–4× w tygodniu · Zero sprzętu · Bez skakania
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Cichy trening w domu
          </h2>
          <p className="text-sm sm:text-base text-white/90">
            Siła z masą ciała i łagodne cardio przyjazne dla kolan, kręgosłupa i
            sąsiadów piętro niżej.
          </p>
        </div>
      </section>

      {/* Plan tygodnia Pon-Nd */}
      <section aria-label="Plan tygodnia treningów" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-medium text-[#4C5B56]">
            Plan tygodnia (Poniedziałek–Niedziela)
          </h3>
          {selectedDayIndex !== todayIndex && (
            <button
              type="button"
              onClick={() => setSelectedDayIndex(todayIndex)}
              className="text-sm font-medium text-[#1E6B52] hover:underline cursor-pointer"
            >
              Wróć do dzisiejszego dnia
            </button>
          )}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {WEEKLY_WORKOUT_PLAN.map((day) => {
            const isSelected = day.dayIndex === selectedDayIndex;
            const isToday = day.dayIndex === todayIndex;
            return (
              <button
                key={day.dayIndex}
                type="button"
                onClick={() => setSelectedDayIndex(day.dayIndex)}
                className={`min-h-[56px] px-2 py-2.5 rounded-xl border text-center transition-colors flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                  isSelected
                    ? "bg-[#1E6B52] border-[#1E6B52] text-white"
                    : "bg-white border-[#E3E7E5] text-[#17211E] hover:border-[#B8C7C1]"
                }`}
              >
                <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                  {day.shortName}
                </span>
                <span
                  className={`text-[11px] truncate max-w-full ${
                    isSelected ? "text-white/85" : "text-[#54635E]"
                  }`}
                >
                  {isToday
                    ? "Dziś"
                    : day.type === "recovery"
                      ? "Luz"
                      : `${day.durationMin}m`}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Timer treningu + odpoczynku między seriami */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-[#E3E7E5] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <p className="text-xs text-[#54635E]">Stoper treningu</p>
            <div className="text-4xl font-semibold font-mono tabular-nums text-[#17211E]">
              {formatMmSs(elapsedSec)}
            </div>
            <p className="text-xs text-[#54635E]">
              Cel na ten dzień: ok. {currentDay.durationMin} minut spokojnej
              pracy
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setWorkoutRunning((r) => !r)}
              className="min-h-[48px] px-5 py-3 rounded-xl bg-[#1E6B52] hover:bg-[#175742] text-white text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer"
            >
              {workoutRunning ? (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  Pauza
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  {elapsedSec > 0 ? "Wznów" : "Start treningu"}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setWorkoutRunning(false);
                setElapsedSec(0);
              }}
              aria-label="Resetuj stoper treningu"
              className="min-h-[48px] px-4 py-3 rounded-xl border border-[#D8DFDC] bg-white hover:bg-[#F3F6F4] text-[#17211E] text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Zeruj
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#EEF3F0] border border-[#DCE5DF] rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs text-[#4C5B56]">
                Przerwa między seriami
              </p>
              <p className="text-sm font-medium text-[#17211E]">
                {restRunning
                  ? "Odpocznij i wyrównaj oddech"
                  : "Kliknij czas przerwy po serii"}
              </p>
            </div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-[#1E6B52] flex items-center gap-1.5">
              <Timer className="w-5 h-5" aria-hidden="true" />
              {formatMmSs(restSecLeft)}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {[30, 45, 60].map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => startRestTimer(sec)}
                className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-white border border-[#D4DFD9] hover:border-[#1E6B52] text-[#17211E] text-sm font-mono tabular-nums font-medium transition-colors cursor-pointer"
              >
                {sec} s
              </button>
            ))}
            {restRunning && (
              <button
                type="button"
                onClick={() => {
                  setRestRunning(false);
                  setRestSecLeft(0);
                }}
                className="min-h-[44px] px-3 py-2 rounded-xl bg-[#17211E] text-white text-sm font-medium cursor-pointer"
              >
                Stop
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Szczegóły wybranego dnia + lista ćwiczeń */}
      <section className="bg-white border border-[#E3E7E5] rounded-2xl p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#EFF2F0] pb-5">
          <div className="space-y-1.5">
            <p className="text-xs text-[#54635E]">
              {currentDay.dayName} · {typeLabelMap[currentDay.type]} ·{" "}
              <span className="font-mono tabular-nums">
                {currentDay.durationMin} min
              </span>
            </p>
            <h3 className="text-xl font-semibold text-[#17211E]">
              {currentDay.title}
            </h3>
            <p className="text-sm text-[#4C5B56] max-w-2xl">
              {currentDay.summary}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onMarkWorkoutCompleted(dayExerciseIds, !allCompleted)
            }
            className={`min-h-[48px] px-5 py-3 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
              allCompleted
                ? "bg-[#E6F4EA] text-[#166534] border border-[#BBDFC7] hover:bg-[#D8EEDF]"
                : "bg-[#17211E] text-white hover:bg-[#263631]"
            }`}
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            {allCompleted
              ? "Trening ukończony (cofnij)"
              : "Oznacz cały trening jako wykonany"}
          </button>
        </div>

        <div className="divide-y divide-[#EFF2F0]">
          {currentDay.exercises.map((ex, idx) => {
            const done = todayLog.workoutExerciseIdsDone.includes(ex.id);
            return (
              <div
                key={ex.id}
                className="py-5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-start gap-4"
              >
                <button
                  type="button"
                  onClick={() =>
                    onToggleExercise(ex.id, currentDay.exercises.length)
                  }
                  aria-label={
                    done
                      ? `Odznacz ćwiczenie: ${ex.name}`
                      : `Oznacz ćwiczenie jako wykonane: ${ex.name}`
                  }
                  className={`min-h-[44px] min-w-[44px] rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                    done
                      ? "bg-[#16A34A] border-[#16A34A] text-white"
                      : "bg-white border-[#CBD5D0] text-transparent hover:border-[#1E6B52]"
                  }`}
                >
                  <Check className="w-5 h-5" aria-hidden="true" />
                </button>

                <div className="flex-1 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h4
                      className={`text-base font-semibold ${
                        done
                          ? "line-through text-[#6C7B76]"
                          : "text-[#17211E]"
                      }`}
                    >
                      0{idx + 1}. {ex.name}
                    </h4>
                    <div className="text-sm font-mono tabular-nums font-medium text-[#1E6B52] whitespace-nowrap shrink-0">
                      {ex.sets} · {ex.repsOrTime}
                      {ex.restSec > 0 && (
                        <span className="text-[#6C7B76] font-normal">
                          {" "}
                          · przerwa {ex.restSec} s
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-[#4C5B56] leading-relaxed">
                    {ex.quietNote}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#54635E] pt-1">
                    <span>
                      Obszar: {ex.target} · Łatwiejsza wersja: {ex.easierSwap}
                    </span>
                    {ex.restSec > 0 && (
                      <button
                        type="button"
                        onClick={() => startRestTimer(ex.restSec)}
                        className="text-[#1E6B52] font-medium hover:underline cursor-pointer"
                      >
                        Uruchom przerwę {ex.restSec} s
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-[#EFF2F0] flex items-center justify-between text-sm text-[#4C5B56]">
          <span>
            Wykonane ćwiczenia w tym planie:{" "}
            <strong className="font-mono tabular-nums text-[#17211E]">
              {completedCount}/{currentDay.exercises.length}
            </strong>
          </span>
          {allCompleted && (
            <span className="text-[#16A34A] font-medium">
              Świetna robota! Zapisano w historii dnia.
            </span>
          )}
        </div>
      </section>
    </div>
  );
}
