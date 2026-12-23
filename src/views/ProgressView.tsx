import { useState } from "react";
import { Check, Flame, Scale, Trash2 } from "lucide-react";
import type { DailyLog, UserGoals, WeightEntry } from "../types";
import { formatShortPolishDate } from "../data/wellnessData";

interface ProgressViewProps {
  today: string;
  todayLog: DailyLog;
  goals: UserGoals;
  streak: number;
  weightHistory: WeightEntry[];
  recentLogs: DailyLog[];
  allLoggedDays: DailyLog[];
  onAddWeight: (weightKg: number, date: string, note: string) => void;
  onDeleteWeight: (id: string) => void;
  onSetSteps: (steps: number, date: string) => void;
  onSetWater: (glasses: number, date: string) => void;
  onSetSleep: (hours: number | null, date: string) => void;
  onUpdateGoals: (patch: Partial<UserGoals>) => void;
}

export function ProgressView({
  today,
  todayLog,
  goals,
  streak,
  weightHistory,
  recentLogs,
  allLoggedDays,
  onAddWeight,
  onDeleteWeight,
  onSetSteps,
  onSetWater,
  onSetSleep,
  onUpdateGoals,
}: ProgressViewProps) {
  // Formularz wagi (raz w tygodniu / dowolna data)
  const [weightDate, setWeightDate] = useState(today);
  const [weightKg, setWeightKg] = useState("");
  const [weightNote, setWeightNote] = useState("");
  const [weightSavedMsg, setWeightSavedMsg] = useState<string | null>(null);

  // Formularz dziennych pomiarów: kroki, woda, sen
  const [logDate, setLogDate] = useState(today);
  const [stepsVal, setStepsVal] = useState(
    todayLog.steps > 0 ? String(todayLog.steps) : ""
  );
  const [waterVal, setWaterVal] = useState(String(todayLog.waterGlasses));
  const [sleepVal, setSleepVal] = useState(
    todayLog.sleepHours !== null ? String(todayLog.sleepHours) : ""
  );
  const [dailySavedMsg, setDailySavedMsg] = useState<string | null>(null);

  // Edycja celów
  const [targetWeightInput, setTargetWeightInput] = useState(
    String(goals.targetWeightKg)
  );
  const [targetStepsInput, setTargetStepsInput] = useState(String(goals.steps));
  const [targetWaterInput, setTargetWaterInput] = useState(
    String(goals.waterGlasses)
  );
  const [goalsSavedMsg, setGoalsSavedMsg] = useState<string | null>(null);

  function handleWeightSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = Number(weightKg.replace(",", "."));
    if (Number.isNaN(parsed) || parsed < 35 || parsed > 250) {
      setWeightSavedMsg("Wpisz poprawną wagę w przedziale 35–250 kg.");
      return;
    }
    onAddWeight(parsed, weightDate, weightNote);
    setWeightKg("");
    setWeightNote("");
    setWeightSavedMsg("Zapisano pomiar wagi w pamięci przeglądarki.");
    window.setTimeout(() => setWeightSavedMsg(null), 3500);
  }

  function handleDailySubmit(e: React.FormEvent) {
    e.preventDefault();
    const updated: string[] = [];
    if (stepsVal.trim() !== "") {
      const s = Number(stepsVal);
      if (!Number.isNaN(s) && s >= 0) {
        onSetSteps(s, logDate);
        updated.push("kroki");
      }
    }
    if (waterVal.trim() !== "") {
      const w = Number(waterVal);
      if (!Number.isNaN(w) && w >= 0) {
        onSetWater(w, logDate);
        updated.push("woda");
      }
    }
    if (sleepVal.trim() !== "") {
      const sl = Number(sleepVal.replace(",", "."));
      if (!Number.isNaN(sl) && sl >= 0 && sl <= 24) {
        onSetSleep(sl, logDate);
        updated.push("sen");
      }
    }
    if (updated.length > 0) {
      setDailySavedMsg(
        `Zapisano (${updated.join(", ")}) dla dnia ${formatShortPolishDate(logDate)}.`
      );
      window.setTimeout(() => setDailySavedMsg(null), 3500);
    }
  }

  function handleGoalsSubmit(e: React.FormEvent) {
    e.preventDefault();
    const tw = Number(targetWeightInput.replace(",", "."));
    const ts = Number(targetStepsInput);
    const twat = Number(targetWaterInput);
    const patch: Partial<UserGoals> = {};
    if (!Number.isNaN(tw) && tw >= 40 && tw <= 200) patch.targetWeightKg = tw;
    if (!Number.isNaN(ts) && ts >= 1000 && ts <= 30000) patch.steps = ts;
    if (!Number.isNaN(twat) && twat >= 2 && twat <= 20) patch.waterGlasses = twat;
    onUpdateGoals(patch);
    setGoalsSavedMsg("Zaktualizowano dzienne cele.");
    window.setTimeout(() => setGoalsSavedMsg(null), 3000);
  }

  // Statystyki wagi
  const latestWeight =
    weightHistory.length > 0 ? weightHistory[weightHistory.length - 1] : null;
  const firstWeight = weightHistory.length > 0 ? weightHistory[0] : null;
  const weightDelta =
    latestWeight && firstWeight && weightHistory.length >= 2
      ? Math.round((latestWeight.weightKg - firstWeight.weightKg) * 10) / 10
      : null;

  // Parametry wykresu SVG dla wagi
  const chartW = 600;
  const chartH = 210;
  const padX = 44;
  const padY = 24;
  const weightValues = [
    ...weightHistory.map((w) => w.weightKg),
    goals.targetWeightKg,
  ];
  const minW = Math.floor(Math.min(...weightValues) - 1);
  const maxW = Math.ceil(Math.max(...weightValues) + 1);
  const rangeW = Math.max(2, maxW - minW);

  const weightPoints = weightHistory.map((entry, idx) => {
    const x =
      weightHistory.length === 1
        ? chartW / 2
        : padX +
          (idx / (weightHistory.length - 1)) * (chartW - padX * 2);
    const y =
      padY + ((maxW - entry.weightKg) / rangeW) * (chartH - padY * 2);
    return { ...entry, x, y };
  });

  const targetY =
    padY + ((maxW - goals.targetWeightKg) / rangeW) * (chartH - padY * 2);

  const polylinePoints = weightPoints.map((p) => `${p.x},${p.y}`).join(" ");

  const maxStepsWeek = Math.max(
    goals.steps,
    ...recentLogs.map((d) => d.steps),
    1000
  );

  return (
    <div className="space-y-8 min-w-0 max-w-full">
      {/* Nagłówek */}
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end justify-between border-b border-[#E3E7E5] pb-6 min-w-0">
        <div className="space-y-1.5">
          <p className="text-sm text-[#54635E]">
            Waga raz w tygodniu · Seria dni · Aktywność · Zapis w localStorage
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#17211E]">
            Postępy i dziennik pomiarów
          </h2>
          <p className="text-sm sm:text-base text-[#4C5B56] max-w-2xl">
            Wszystkie wpisane dane zapisują się bezpośrednio w Twojej
            przeglądarce — bez konta i bez logowania.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm shrink-0">
          <div>
            <p className="text-xs text-[#54635E]">Seria aktywnych dni</p>
            <p className="text-xl font-semibold font-mono tabular-nums text-[#17211E] flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
              {streak} {streak === 1 ? "dzień" : "dni"}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#54635E]">Ostatnia waga</p>
            <p className="text-xl font-semibold font-mono tabular-nums text-[#1E6B52] flex items-center gap-1.5">
              <Scale className="w-4 h-4" aria-hidden="true" />
              {latestWeight ? `${latestWeight.weightKg} kg` : "—"}
            </p>
          </div>
        </div>
      </section>

      {/* Formularze ręcznego wpisywania: Waga + Kroki / Woda / Sen */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-w-0">
        {/* Formularz wagi */}
        <form
          onSubmit={handleWeightSubmit}
          className="lg:col-span-5 min-w-0 max-w-full bg-white border border-[#E3E7E5] rounded-2xl p-4 sm:p-6 space-y-4"
        >
          <div>
            <h3 className="text-lg font-semibold text-[#17211E]">
              Zapisz pomiar wagi
            </h3>
            <p className="text-sm text-[#54635E]">
              Najlepiej ważyć się raz w tygodniu, rano na czczo (np. w niedzielę).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
            <label className="flex flex-col gap-1.5 w-full min-w-0 max-w-full">
              <span className="text-xs font-medium text-[#4C5B56]">Data</span>
              <div className="flex w-full min-w-0 max-w-full">
                <input
                  type="date"
                  value={weightDate}
                  onChange={(e) => setWeightDate(e.target.value)}
                  className="flex-1 w-full min-w-0 max-w-full box-border appearance-none min-h-[46px] px-3 py-2 rounded-xl border border-[#D4DCD8] bg-[#FAFBFB] text-sm tabular-nums text-[#17211E]"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5 w-full min-w-0 max-w-full">
              <span className="text-xs font-medium text-[#4C5B56]">
                Waga (kg)
              </span>
              <input
                type="number"
                step={0.1}
                min={35}
                max={250}
                required
                inputMode="decimal"
                placeholder="np. 88.4"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="block w-full min-w-0 max-w-full box-border min-h-[46px] px-3.5 py-2 rounded-xl border border-[#D4DCD8] bg-[#FAFBFB] text-sm font-mono tabular-nums text-[#17211E]"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5 w-full min-w-0 max-w-full">
            <span className="text-xs font-medium text-[#4C5B56]">
              Krótka notatka (opcjonalnie)
            </span>
            <input
              type="text"
              placeholder="np. po tygodniu regularnych przerw"
              value={weightNote}
              onChange={(e) => setWeightNote(e.target.value)}
              className="block w-full min-w-0 max-w-full box-border min-h-[46px] px-3.5 py-2 rounded-xl border border-[#D4DCD8] bg-[#FAFBFB] text-sm text-[#17211E]"
            />
          </label>

          <button
            type="submit"
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#1E6B52] hover:bg-[#175742] text-white text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            Dodaj pomiar wagi
          </button>

          {weightSavedMsg && (
            <p role="status" className="text-sm text-[#16A34A] font-medium">
              {weightSavedMsg}
            </p>
          )}
        </form>

        {/* Formularz: kroki, woda, sen */}
        <form
          onSubmit={handleDailySubmit}
          className="lg:col-span-7 min-w-0 max-w-full bg-white border border-[#E3E7E5] rounded-2xl p-4 sm:p-6 space-y-4"
        >
          <div>
            <h3 className="text-lg font-semibold text-[#17211E]">
              Zapisz kroki, wodę i sen
            </h3>
            <p className="text-sm text-[#54635E]">
              Uzupełnij ręcznie dane za dzisiejszy lub wybrany wcześniejszy dzień.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
            <label className="flex flex-col gap-1.5 w-full min-w-0 max-w-full">
              <span className="text-xs font-medium text-[#4C5B56]">Data</span>
              <div className="flex w-full min-w-0 max-w-full">
                <input
                  type="date"
                  value={logDate}
                  onChange={(e) => setLogDate(e.target.value)}
                  className="flex-1 w-full min-w-0 max-w-full box-border appearance-none min-h-[46px] px-3 py-2 rounded-xl border border-[#D4DCD8] bg-[#FAFBFB] text-sm tabular-nums text-[#17211E]"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5 w-full min-w-0 max-w-full">
              <span className="text-xs font-medium text-[#4C5B56]">
                Kroki (liczba)
              </span>
              <input
                type="number"
                min={0}
                max={100000}
                step={100}
                inputMode="numeric"
                placeholder="np. 7200"
                value={stepsVal}
                onChange={(e) => setStepsVal(e.target.value)}
                className="block w-full min-w-0 max-w-full box-border min-h-[46px] px-3.5 py-2 rounded-xl border border-[#D4DCD8] bg-[#FAFBFB] text-sm font-mono tabular-nums text-[#17211E]"
              />
            </label>

            <label className="flex flex-col gap-1.5 w-full min-w-0 max-w-full">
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
                value={waterVal}
                onChange={(e) => setWaterVal(e.target.value)}
                className="block w-full min-w-0 max-w-full box-border min-h-[46px] px-3.5 py-2 rounded-xl border border-[#D4DCD8] bg-[#FAFBFB] text-sm font-mono tabular-nums text-[#17211E]"
              />
            </label>

            <label className="flex flex-col gap-1.5 w-full min-w-0 max-w-full">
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
                value={sleepVal}
                onChange={(e) => setSleepVal(e.target.value)}
                className="block w-full min-w-0 max-w-full box-border min-h-[46px] px-3.5 py-2 rounded-xl border border-[#D4DCD8] bg-[#FAFBFB] text-sm font-mono tabular-nums text-[#17211E]"
              />
            </label>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-[#17211E] hover:bg-[#263631] text-white text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            Zapisz dzienny pomiar
          </button>

          {dailySavedMsg && (
            <p role="status" className="text-sm text-[#16A34A] font-medium">
              {dailySavedMsg}
            </p>
          )}
        </form>
      </section>

      {/* Wykresy: Trend wagi + Kroki z ostatnich 7 dni */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-w-0">
        {/* Wykres wagi */}
        <div className="lg:col-span-7 min-w-0 max-w-full bg-white border border-[#E3E7E5] rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-[#17211E]">
                Wykres wagi (kg)
              </h3>
              <p className="text-xs text-[#54635E]">
                Cel: {goals.targetWeightKg} kg
                {weightDelta !== null && (
                  <>
                    {" "}
                    · Zmiana od 1. wpisu:{" "}
                    <strong className="font-mono text-[#17211E]">
                      {weightDelta > 0 ? `+${weightDelta}` : weightDelta} kg
                    </strong>
                  </>
                )}
              </p>
            </div>
          </div>

          {weightHistory.length === 0 ? (
            <div className="py-10 px-4 text-center rounded-xl bg-[#F7F9F8] border border-dashed border-[#D4DCD8] space-y-1.5">
              <p className="text-sm font-medium text-[#17211E]">
                Brak zapisanych pomiarów wagi
              </p>
              <p className="text-xs text-[#54635E] max-w-sm mx-auto">
                Dodaj swój pierwszy pomiar w formularzu powyżej — pojawi się tu
                czytelny wykres trendu z linią Twojego celu.
              </p>
            </div>
          ) : (
            <div className="w-full max-w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full h-auto block"
                role="img"
                aria-label="Wykres historii wagi Mateusza"
              >
                {/* Linia celu */}
                <line
                  x1={padX}
                  x2={chartW - padX}
                  y1={targetY}
                  y2={targetY}
                  stroke="#94A89F"
                  strokeDasharray="5 5"
                  strokeWidth="1.5"
                />
                <text
                  x={chartW - padX}
                  y={targetY - 6}
                  textAnchor="end"
                  fill="#54635E"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Cel {goals.targetWeightKg} kg
                </text>

                {/* Krzywa wagi */}
                {weightPoints.length >= 2 && (
                  <polyline
                    fill="none"
                    stroke="#1E6B52"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={polylinePoints}
                  />
                )}

                {/* Punkty + etykiety */}
                {weightPoints.map((pt) => (
                  <g key={pt.id}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="5"
                      fill="#1E6B52"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={pt.x}
                      y={pt.y - 10}
                      textAnchor="middle"
                      fill="#17211E"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {pt.weightKg}
                    </text>
                    <text
                      x={pt.x}
                      y={chartH - 4}
                      textAnchor="middle"
                      fill="#6C7B76"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {formatShortPolishDate(pt.date)}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          )}
        </div>

        {/* Aktywność z ostatnich 7 dni (kroki) */}
        <div className="lg:col-span-5 min-w-0 max-w-full bg-white border border-[#E3E7E5] rounded-2xl p-4 sm:p-6 flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-[#17211E]">
              Kroki w ostatnich 7 dniach
            </h3>
            <p className="text-xs text-[#54635E]">
              Cel dzienny: {goals.steps.toLocaleString("pl-PL")} kroków
            </p>
          </div>

          <div className="grid grid-cols-7 gap-2 items-end h-[175px] pt-4">
            {recentLogs.map((day) => {
              const pct = Math.max(
                4,
                Math.round((day.steps / maxStepsWeek) * 100)
              );
              const metGoal = day.steps >= goals.steps;
              return (
                <div
                  key={day.date}
                  className="flex flex-col items-center justify-end h-full gap-1.5"
                >
                  <span className="text-[10px] font-mono tabular-nums text-[#54635E]">
                    {day.steps > 0
                      ? day.steps >= 1000
                        ? `${(day.steps / 1000).toFixed(1)}k`
                        : day.steps
                      : "0"}
                  </span>
                  <div className="w-full bg-[#EFF3F1] rounded-lg h-[120px] flex items-end overflow-hidden">
                    <div
                      className={`w-full rounded-lg transition-all ${
                        metGoal ? "bg-[#1E6B52]" : "bg-[#7FA898]"
                      }`}
                      style={{ height: `${day.steps > 0 ? pct : 3}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono tabular-nums text-[#6C7B76]">
                    {formatShortPolishDate(day.date)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Listy historii: Waga + Dziennik aktywności */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-w-0">
        {/* Historia pomiarów wagi */}
        <div className="lg:col-span-5 min-w-0 max-w-full bg-white border border-[#E3E7E5] rounded-2xl p-4 sm:p-6 space-y-4">
          <h3 className="text-base font-semibold text-[#17211E]">
            Historia pomiarów wagi
          </h3>

          {weightHistory.length === 0 ? (
            <p className="text-sm text-[#54635E]">
              Brak wpisów. Po dodaniu wagi zobaczysz tu pełną listę pomiarów.
            </p>
          ) : (
            <div className="divide-y divide-[#EFF2F0]">
              {[...weightHistory].reverse().map((entry) => (
                <div
                  key={entry.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-sm font-mono tabular-nums font-semibold text-[#17211E]">
                        {entry.weightKg} kg
                      </span>
                      <span className="text-xs text-[#54635E] font-mono">
                        · {entry.date}
                      </span>
                    </div>
                    {entry.note && (
                      <p className="text-xs text-[#54635E] mt-0.5 break-words">
                        {entry.note}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteWeight(entry.id)}
                    aria-label={`Usuń pomiar z dnia ${entry.date}`}
                    className="min-h-[40px] min-w-[40px] shrink-0 rounded-lg text-[#6C7B76] hover:text-[#DC2626] hover:bg-[#FEF2F2] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Historia dziennej aktywności */}
        <div className="lg:col-span-7 min-w-0 max-w-full bg-white border border-[#E3E7E5] rounded-2xl p-4 sm:p-6 space-y-4">
          <h3 className="text-base font-semibold text-[#17211E]">
            Historia dziennej aktywności
          </h3>

          {allLoggedDays.length === 0 ? (
            <p className="text-sm text-[#54635E]">
              Gdy zapiszesz wodę, kroki, sen lub wykonasz przerwę, każdy dzień
              pojawi się w tej tabeli.
            </p>
          ) : (
            <div className="w-full max-w-full overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px] sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E3E7E5] text-[10px] sm:text-xs text-[#54635E]">
                    <th className="py-2 pr-1 sm:pr-3 font-medium whitespace-nowrap">
                      Data
                    </th>
                    <th className="py-2 px-1 sm:px-3 font-medium text-right whitespace-nowrap">
                      Kroki
                    </th>
                    <th className="py-2 px-1 sm:px-3 font-medium text-right whitespace-nowrap">
                      Woda
                    </th>
                    <th className="py-2 px-1 sm:px-3 font-medium text-right whitespace-nowrap">
                      Sen
                    </th>
                    <th className="py-2 px-1 sm:px-3 font-medium text-right whitespace-nowrap">
                      <span className="sm:hidden">Przer.</span>
                      <span className="hidden sm:inline">Przerwy</span>
                    </th>
                    <th className="py-2 pl-1 sm:pl-3 font-medium text-right whitespace-nowrap">
                      Trening
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFF2F0] font-mono tabular-nums">
                  {allLoggedDays.slice(0, 14).map((day) => (
                    <tr key={day.date} className="hover:bg-[#FAFBFB]">
                      <td className="py-2.5 pr-1 sm:pr-3 text-[#17211E] whitespace-nowrap">
                        <span className="sm:hidden">
                          {formatShortPolishDate(day.date)}
                        </span>
                        <span className="hidden sm:inline">{day.date}</span>
                      </td>
                      <td className="py-2.5 px-1 sm:px-3 text-right text-[#17211E] whitespace-nowrap">
                        {day.steps.toLocaleString("pl-PL")}
                      </td>
                      <td className="py-2.5 px-1 sm:px-3 text-right text-[#0284C7] whitespace-nowrap">
                        {day.waterGlasses}/{goals.waterGlasses}
                      </td>
                      <td className="py-2.5 px-1 sm:px-3 text-right text-[#4C5B56] whitespace-nowrap">
                        {day.sleepHours !== null ? `${day.sleepHours}h` : "—"}
                      </td>
                      <td className="py-2.5 px-1 sm:px-3 text-right text-[#17211E] whitespace-nowrap">
                        {day.breaksCount}
                      </td>
                      <td className="py-2.5 pl-1 sm:pl-3 text-right font-sans text-[11px] sm:text-xs whitespace-nowrap">
                        {day.workoutCompleted ? (
                          <span className="text-[#16A34A] font-medium">
                            Tak
                          </span>
                        ) : day.workoutExerciseIdsDone.length > 0 ? (
                          <span className="text-[#B45309]">Część</span>
                        ) : (
                          <span className="text-[#7A8984]">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Ustawienia celów */}
      <section className="bg-[#EEF3F0] border border-[#DCE5DF] rounded-2xl p-4 sm:p-6 min-w-0 max-w-full">
        <form
          onSubmit={handleGoalsSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end min-w-0"
        >
          <label className="flex flex-col gap-1.5 w-full min-w-0 max-w-full">
            <span className="text-xs font-medium text-[#3B4B46]">
              Cel wagi (kg)
            </span>
            <input
              type="number"
              step={0.5}
              min={40}
              max={200}
              value={targetWeightInput}
              onChange={(e) => setTargetWeightInput(e.target.value)}
              className="block w-full min-w-0 max-w-full box-border min-h-[44px] px-3.5 rounded-xl border border-[#CDD8D2] bg-white text-sm font-mono tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-1.5 w-full min-w-0 max-w-full">
            <span className="text-xs font-medium text-[#3B4B46]">
              Cel kroków dziennie
            </span>
            <input
              type="number"
              step={500}
              min={1000}
              max={30000}
              value={targetStepsInput}
              onChange={(e) => setTargetStepsInput(e.target.value)}
              className="block w-full min-w-0 max-w-full box-border min-h-[44px] px-3.5 rounded-xl border border-[#CDD8D2] bg-white text-sm font-mono tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-1.5 w-full min-w-0 max-w-full">
            <span className="text-xs font-medium text-[#3B4B46]">
              Cel wody (szklanki)
            </span>
            <input
              type="number"
              step={1}
              min={2}
              max={20}
              value={targetWaterInput}
              onChange={(e) => setTargetWaterInput(e.target.value)}
              className="block w-full min-w-0 max-w-full box-border min-h-[44px] px-3.5 rounded-xl border border-[#CDD8D2] bg-white text-sm font-mono tabular-nums"
            />
          </label>
          <button
            type="submit"
            className="w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-[#17211E] hover:bg-[#263631] text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Zapisz cele
          </button>
        </form>
        {goalsSavedMsg && (
          <p role="status" className="mt-3 text-sm text-[#16A34A] font-medium">
            {goalsSavedMsg}
          </p>
        )}
      </section>
    </div>
  );
}
