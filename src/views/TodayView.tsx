import { useState } from "react";
import {
  ArrowRight,
  Check,
  Droplets,
  Flame,
  Footprints,
  Moon,
  Plus,
  RefreshCw,
  Scale,
  Timer,
} from "lucide-react";
import type { DailyLog, NavTab, UserGoals, WeightEntry } from "../types";
import {
  DAILY_TIPS,
  WEEKLY_WORKOUT_PLAN,
  formatPolishDate,
  getPolishDayIndex,
} from "../data/wellnessData";
import { formatMmSs } from "../hooks/useTimers";

interface TodayViewProps {
  today: string;
  todayLog: DailyLog;
  goals: UserGoals;
  streak: number;
  latestWeight: WeightEntry | null;
  workSecondsLeft: number;
  workTimerRunning: boolean;
  breakDue: boolean;
  onAddWater: (delta: number) => void;
  onSetWater: (val: number) => void;
  onAddSteps: (delta: number) => void;
  onSetSteps: (val: number) => void;
  onSetSleep: (hours: number | null) => void;
  onAddWeight: (weightKg: number) => void;
  onNavigate: (tab: NavTab) => void;
}

export function TodayView({
  today,
  todayLog,
  goals,
  streak,
  latestWeight,
  workSecondsLeft,
  workTimerRunning,
  breakDue,
  onAddWater,
  onSetWater,
  onAddSteps,
  onSetSteps,
  onSetSleep,
  onAddWeight,
  onNavigate,
}: TodayViewProps) {
  const dayIndex = getPolishDayIndex();
  const todayWorkout = WEEKLY_WORKOUT_PLAN[dayIndex];

  // Deterministyczna porada dnia z możliwością przełączenia
  const dayOfYearSeed = today
    .split("-")
    .reduce((acc, part) => acc + Number(part), 0);
  const [tipOffset, setTipOffset] = useState(0);
  const currentTip =
    DAILY_TIPS[(dayOfYearSeed + tipOffset) % DAILY_TIPS.length];

  // Ręczny szybki formularz dzienny
  const [stepsInput, setStepsInput] = useState(
    todayLog.steps > 0 ? String(todayLog.steps) : ""
  );
  const [sleepInput, setSleepInput] = useState(
    todayLog.sleepHours !== null ? String(todayLog.sleepHours) : ""
  );
  const [waterInput, setWaterInput] = useState(String(todayLog.waterGlasses));
  const [weightInput, setWeightInput] = useState(
    latestWeight ? String(latestWeight.weightKg) : ""
  );
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  const workoutDoneCount = todayWorkout.exercises.filter((ex) =>
    todayLog.workoutExerciseIdsDone.includes(ex.id)
  ).length;
  const workoutTotal = todayWorkout.exercises.length;

  const waterPct = Math.min(
    100,
    Math.round((todayLog.waterGlasses / goals.waterGlasses) * 100)
  );
  const stepsPct = Math.min(
    100,
    Math.round((todayLog.steps / goals.steps) * 100)
  );
  const breaksPct = Math.min(
    100,
    Math.round((todayLog.breaksCount / goals.breaksPerDay) * 100)
  );

  function handleQuickLogSubmit(e: React.FormEvent) {
    e.preventDefault();
    const savedParts: string[] = [];

    if (stepsInput.trim() !== "") {
      const parsedSteps = Number(stepsInput.replace(/\s+/g, ""));
      if (!Number.isNaN(parsedSteps) && parsedSteps >= 0) {
        onSetSteps(parsedSteps);
        savedParts.push("kroki");
      }
    }

    if (waterInput.trim() !== "") {
      const parsedWater = Number(waterInput);
      if (!Number.isNaN(parsedWater) && parsedWater >= 0) {
        onSetWater(parsedWater);
        savedParts.push("woda");
      }
    }

    if (sleepInput.trim() !== "") {
      const parsedSleep = Number(sleepInput.replace(",", "."));
      if (!Number.isNaN(parsedSleep) && parsedSleep >= 0 && parsedSleep <= 24) {
        onSetSleep(parsedSleep);
        savedParts.push("sen");
      }
    }

    if (weightInput.trim() !== "") {
      const parsedWeight = Number(weightInput.replace(",", "."));
      if (
        !Number.isNaN(parsedWeight) &&
        parsedWeight >= 35 &&
        parsedWeight <= 250
      ) {
        onAddWeight(parsedWeight);
        savedParts.push("waga");
      }
    }

    if (savedParts.length > 0) {
      setSavedFeedback(`Zapisano w pamięci przeglądarki: ${savedParts.join(", ")}.`);
      window.setTimeout(() => setSavedFeedback(null), 3500);
    }
  }

  return (
    <div className="space-y-8">
      {/* Nagłówek dnia */}
      <section className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-[#E3E7E5] pb-6">
        <div className="space-y-1.5">
          <p className="text-sm text-[#54635E] capitalize">
            {formatPolishDate(today)} · Plan dla pracy zdalnej
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#17211E]">
            Dzień dobry, Mateusz
          </h2>
          <p className="text-sm sm:text-base text-[#4C5B56] max-w-2xl">
            Spokojny rytm bez siedzenia godzinami: krótkie przerwy co{" "}
            {goals.breakIntervalMin} min, woda przy biurku i cichy ruch bez
            sprzętu.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate("mikroprzerwy")}
            className="min-h-[48px] px-5 py-3 rounded-xl bg-[#1E6B52] text-white text-sm font-medium hover:bg-[#175742] active:scale-[0.99] transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Timer className="w-4 h-4" aria-hidden="true" />
            {breakDue
              ? "Czas na mikroprzerwę"
              : workTimerRunning
                ? `Przerwa za ${formatMmSs(workSecondsLeft)}`
                : "Uruchom timer przerw"}
          </button>
          <button
            type="button"
            onClick={() => onNavigate("oczy")}
            className="min-h-[48px] px-4 py-3 rounded-xl bg-white border border-[#D8DFDC] text-[#17211E] text-sm font-medium hover:bg-[#EFF3F1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Oczy 20-20-20
          </button>
        </div>
      </section>

      {/* 4 główne metryki dnia */}
      <section aria-label="Podsumowanie dzisiejszego dnia">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {/* Mikroprzerwy */}
          <div className="bg-white border border-[#E3E7E5] rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm text-[#54635E]">Mikroprzerwy</p>
                <p className="text-2xl font-semibold text-[#17211E] font-mono tabular-nums mt-1">
                  {todayLog.breaksCount}
                  <span className="text-base font-normal text-[#6C7B76]">
                    {" "}
                    / {goals.breaksPerDay}
                  </span>
                </p>
              </div>
              <Timer className="w-5 h-5 text-[#1E6B52] shrink-0" aria-hidden="true" />
            </div>
            <div className="space-y-3">
              <div className="h-1.5 w-full rounded-full bg-[#EAEFED] overflow-hidden">
                <div
                  className="h-full bg-[#1E6B52] rounded-full transition-all"
                  style={{ width: `${breaksPct}%` }}
                />
              </div>
              <button
                type="button"
                onClick={() => onNavigate("mikroprzerwy")}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#F2F6F4] hover:bg-[#E6EFEA] text-[#1E6B52] text-sm font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Przejdź do przerw
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Woda */}
          <div className="bg-white border border-[#E3E7E5] rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm text-[#54635E]">Woda (szklanki)</p>
                <p className="text-2xl font-semibold text-[#17211E] font-mono tabular-nums mt-1">
                  {todayLog.waterGlasses}
                  <span className="text-base font-normal text-[#6C7B76]">
                    {" "}
                    / {goals.waterGlasses}
                  </span>
                </p>
              </div>
              <Droplets className="w-5 h-5 text-[#0284C7] shrink-0" aria-hidden="true" />
            </div>
            <div className="space-y-3">
              <div className="h-1.5 w-full rounded-full bg-[#E8F1F6] overflow-hidden">
                <div
                  className="h-full bg-[#0284C7] rounded-full transition-all"
                  style={{ width: `${waterPct}%` }}
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onAddWater(-1);
                    setWaterInput(String(Math.max(0, todayLog.waterGlasses - 1)));
                  }}
                  aria-label="Odejmij szklankę wody"
                  className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-[#DCE3E0] text-[#17211E] text-sm font-medium hover:bg-[#F3F6F4] transition-colors cursor-pointer"
                >
                  −1
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddWater(1);
                    setWaterInput(String(todayLog.waterGlasses + 1));
                  }}
                  className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  +1 szklanka
                </button>
              </div>
            </div>
          </div>

          {/* Kroki */}
          <div className="bg-white border border-[#E3E7E5] rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm text-[#54635E]">Kroki dziś</p>
                <p className="text-2xl font-semibold text-[#17211E] font-mono tabular-nums mt-1">
                  {todayLog.steps.toLocaleString("pl-PL")}
                  <span className="text-sm font-normal text-[#6C7B76]">
                    {" "}
                    / {goals.steps.toLocaleString("pl-PL")}
                  </span>
                </p>
              </div>
              <Footprints className="w-5 h-5 text-[#1E6B52] shrink-0" aria-hidden="true" />
            </div>
            <div className="space-y-3">
              <div className="h-1.5 w-full rounded-full bg-[#EAEFED] overflow-hidden">
                <div
                  className="h-full bg-[#1E6B52] rounded-full transition-all"
                  style={{ width: `${stepsPct}%` }}
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onAddSteps(500);
                    setStepsInput(String(todayLog.steps + 500));
                  }}
                  className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-[#F2F6F4] hover:bg-[#E6EFEA] text-[#17211E] text-sm font-medium transition-colors cursor-pointer"
                >
                  +500
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddSteps(1000);
                    setStepsInput(String(todayLog.steps + 1000));
                  }}
                  className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-[#F2F6F4] hover:bg-[#E6EFEA] text-[#17211E] text-sm font-medium transition-colors cursor-pointer"
                >
                  +1000
                </button>
              </div>
            </div>
          </div>

          {/* Seria dni + sen i waga */}
          <div className="bg-white border border-[#E3E7E5] rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm text-[#54635E]">Seria aktywnych dni</p>
                <p className="text-2xl font-semibold text-[#17211E] font-mono tabular-nums mt-1">
                  {streak}{" "}
                  <span className="text-base font-normal font-sans text-[#6C7B76]">
                    {streak === 1 ? "dzień" : "dni"}
                  </span>
                </p>
              </div>
              <Flame className="w-5 h-5 text-[#B45309] shrink-0" aria-hidden="true" />
            </div>

            <div className="space-y-1.5 text-sm text-[#4C5B56] pt-2 border-t border-[#EFF2F0]">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#54635E]">
                  <Scale className="w-4 h-4" aria-hidden="true" />
                  Ostatnia waga
                </span>
                <span className="font-mono tabular-nums font-medium text-[#17211E]">
                  {latestWeight ? `${latestWeight.weightKg} kg` : "Brak wpisu"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#54635E]">
                  <Moon className="w-4 h-4" aria-hidden="true" />
                  Sen dzisiejszy
                </span>
                <span className="font-mono tabular-nums font-medium text-[#17211E]">
                  {todayLog.sleepHours !== null
                    ? `${todayLog.sleepHours} godz.`
                    : "Brak wpisu"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Główny układ 2-kolumnowy: Trening na dziś + Porada dnia */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Trening na dziś */}
        <div className="lg:col-span-7 bg-white border border-[#E3E7E5] rounded-2xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#54635E]">
              <span>Trening na dziś</span>
              <span aria-hidden="true">·</span>
              <span>{todayWorkout.dayName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {todayWorkout.durationMin} min
              </span>
              <span aria-hidden="true">·</span>
              <span>Cichy, bez sprzętu</span>
            </div>

            <h3 className="text-xl font-semibold text-[#17211E]">
              {todayWorkout.title}
            </h3>
            <p className="text-sm text-[#4C5B56] leading-relaxed">
              {todayWorkout.summary}
            </p>

            <div className="pt-2 divide-y divide-[#EFF2F0] border-t border-[#EFF2F0]">
              {todayWorkout.exercises.slice(0, 4).map((ex) => {
                const done = todayLog.workoutExerciseIdsDone.includes(ex.id);
                return (
                  <div
                    key={ex.id}
                    className="py-2.5 flex items-center justify-between gap-3 text-sm"
                  >
                    <span
                      className={
                        done ? "line-through text-[#6C7B76]" : "text-[#17211E]"
                      }
                    >
                      {ex.name}
                    </span>
                    <span className="text-xs font-mono tabular-nums text-[#54635E] whitespace-nowrap shrink-0">
                      {ex.sets} · {ex.repsOrTime}
                    </span>
                  </div>
                );
              })}
              {todayWorkout.exercises.length > 4 && (
                <p className="pt-2.5 text-xs text-[#54635E]">
                  + jeszcze {todayWorkout.exercises.length - 4} ćwiczenia w pełnym
                  widoku treningu
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#EFF2F0]">
            <div className="text-sm text-[#4C5B56]">
              Postęp dziś:{" "}
              <span className="font-mono tabular-nums font-semibold text-[#17211E]">
                {workoutDoneCount}/{workoutTotal}
              </span>{" "}
              ćwiczeń
              {todayLog.workoutCompleted && (
                <span className="ml-2 text-[#16A34A] font-medium">
                  · Ukończony
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => onNavigate("trening")}
              className="min-h-[48px] px-5 py-3 rounded-xl bg-[#1E6B52] hover:bg-[#175742] text-white text-sm font-medium transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {todayLog.workoutCompleted
                ? "Zobacz wykonany trening"
                : workoutDoneCount > 0
                  ? "Kontynuuj trening"
                  : "Rozpocznij trening"}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Porada dnia + szybkie skróty */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-[#EEF3F0] border border-[#DCE5DF] rounded-2xl p-6 flex-1 flex flex-col justify-between gap-5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs text-[#4C5B56]">
                <span>Porada dnia · {currentTip.area}</span>
                <button
                  type="button"
                  onClick={() => setTipOffset((n) => n + 1)}
                  className="min-h-[36px] px-2.5 py-1 rounded-lg hover:bg-white/70 text-[#1E6B52] font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  Następna
                </button>
              </div>
              <h3 className="text-lg font-semibold text-[#17211E]">
                {currentTip.title}
              </h3>
              <p className="text-sm text-[#3A4A45] leading-relaxed">
                {currentTip.body}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#DCE5DF]">
              <button
                type="button"
                onClick={() => onNavigate("trener")}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#D4DFD9] text-[#17211E] text-sm font-medium hover:bg-[#F7FAF8] transition-colors cursor-pointer"
              >
                Zapytaj Trenera AI
              </button>
              <button
                type="button"
                onClick={() => onNavigate("plecy")}
                className="min-h-[44px] px-4 py-2 rounded-xl text-[#1E6B52] text-sm font-medium hover:bg-white/60 transition-colors cursor-pointer"
              >
                Ćwiczenia na plecy
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#E3E7E5] rounded-2xl p-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#17211E]">
                Przerwy dla oczu dziś (20-20-20)
              </p>
              <p className="text-xs text-[#54635E] mt-0.5">
                Wykonano{" "}
                <span className="font-mono tabular-nums font-semibold text-[#17211E]">
                  {todayLog.eyeBreaksDone}
                </span>{" "}
                spojrzeń w dal · Ćwiczenia pleców:{" "}
                <span className="font-mono tabular-nums font-semibold text-[#17211E]">
                  {todayLog.backExercisesDoneIds.length}/6
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("dieta")}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F2F6F4] hover:bg-[#E6EFEA] text-[#1E6B52] text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Jadłospis
            </button>
          </div>
        </div>
      </section>

      {/* Ręczne wpisywanie danych (zapis do localStorage) */}
      <section className="bg-white border border-[#E3E7E5] rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h3 className="text-lg font-semibold text-[#17211E]">
              Szybki wpis dzienny (zapis lokalny)
            </h3>
            <p className="text-sm text-[#54635E]">
              Wpisz kroki, wodę, sen lub aktualną wagę — dane zapisują się w tej
              przeglądarce i pozostają po odświeżeniu.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("postepy")}
            className="text-sm font-medium text-[#1E6B52] hover:underline self-start sm:self-auto cursor-pointer"
          >
            Pełna historia i wykresy
          </button>
        </div>

        <form
          onSubmit={handleQuickLogSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
        >
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#4C5B56]">
              Kroki dziś
            </span>
            <input
              type="number"
              min={0}
              max={100000}
              step={100}
              inputMode="numeric"
              placeholder="np. 6500"
              value={stepsInput}
              onChange={(e) => setStepsInput(e.target.value)}
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-[#D4DCD8] bg-[#FAFBFB] text-[#17211E] font-mono tabular-nums text-sm focus:bg-white focus:border-[#1E6B52]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#4C5B56]">
              Woda (szklanki)
            </span>
            <input
              type="number"
              min={0}
              max={24}
              step={1}
              inputMode="numeric"
              placeholder="np. 8"
              value={waterInput}
              onChange={(e) => setWaterInput(e.target.value)}
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-[#D4DCD8] bg-[#FAFBFB] text-[#17211E] font-mono tabular-nums text-sm focus:bg-white focus:border-[#1E6B52]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#4C5B56]">
              Sen (godziny)
            </span>
            <input
              type="number"
              min={0}
              max={24}
              step={0.5}
              inputMode="decimal"
              placeholder="np. 7.5"
              value={sleepInput}
              onChange={(e) => setSleepInput(e.target.value)}
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-[#D4DCD8] bg-[#FAFBFB] text-[#17211E] font-mono tabular-nums text-sm focus:bg-white focus:border-[#1E6B52]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#4C5B56]">
              Waga (kg)
            </span>
            <input
              type="number"
              min={35}
              max={250}
              step={0.1}
              inputMode="decimal"
              placeholder="np. 88.5"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-[#D4DCD8] bg-[#FAFBFB] text-[#17211E] font-mono tabular-nums text-sm focus:bg-white focus:border-[#1E6B52]"
            />
          </label>

          <button
            type="submit"
            className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#17211E] hover:bg-[#263631] text-white text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            Zapisz dane
          </button>
        </form>

        {savedFeedback && (
          <p
            role="status"
            className="mt-3 text-sm text-[#16A34A] font-medium"
          >
            {savedFeedback}
          </p>
        )}
      </section>
    </div>
  );
}
