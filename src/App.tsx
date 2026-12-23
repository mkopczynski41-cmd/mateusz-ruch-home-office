import { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity,
  Bot,
  CalendarCheck,
  Dumbbell,
  Eye,
  HeartPulse,
  Menu,
  Timer,
  TrendingUp,
  Utensils,
  X,
} from "lucide-react";
import type { NavTab } from "./types";
import { MICROBREAK_ROUTINES } from "./data/wellnessData";
import { useWellnessStore } from "./hooks/useWellnessStore";
import { formatMmSs, useTimers } from "./hooks/useTimers";
import { fetchCoachStatus } from "./services/coachApi";
import { TodayView } from "./views/TodayView";
import { MicrobreaksView } from "./views/MicrobreaksView";
import { WorkoutView } from "./views/WorkoutView";
import { BackPostureView } from "./views/BackPostureView";
import { EyesView } from "./views/EyesView";
import { DietView } from "./views/DietView";
import { ProgressView } from "./views/ProgressView";
import { AiCoachView } from "./views/AiCoachView";

const NAV_ITEMS: {
  id: NavTab;
  label: string;
  shortLabel: string;
  icon: typeof CalendarCheck;
}[] = [
  { id: "dzis", label: "Dziś", shortLabel: "Dziś", icon: CalendarCheck },
  {
    id: "mikroprzerwy",
    label: "Mikroprzerwy",
    shortLabel: "Przerwy",
    icon: Timer,
  },
  { id: "trening", label: "Trening", shortLabel: "Trening", icon: Dumbbell },
  {
    id: "plecy",
    label: "Plecy i postawa",
    shortLabel: "Plecy",
    icon: HeartPulse,
  },
  { id: "oczy", label: "Oczy", shortLabel: "Oczy", icon: Eye },
  {
    id: "dieta",
    label: "Jedzenie i dieta",
    shortLabel: "Dieta",
    icon: Utensils,
  },
  { id: "postepy", label: "Postępy", shortLabel: "Postępy", icon: TrendingUp },
  { id: "trener", label: "Trener AI", shortLabel: "Trener", icon: Bot },
];

const VALID_TABS: ReadonlySet<NavTab> = new Set(
  NAV_ITEMS.map((item) => item.id)
);

function getTabFromHash(rawHash: string): NavTab {
  const cleaned = rawHash.replace(/^#/, "").trim().toLowerCase() as NavTab;
  return VALID_TABS.has(cleaned) ? cleaned : "dzis";
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>(() =>
    typeof window !== "undefined" ? getTabFromHash(window.location.hash) : "dzis"
  );
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [coachOnline, setCoachOnline] = useState<boolean | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  const store = useWellnessStore();

  const timers = useTimers({
    breakIntervalMin: store.state.goals.breakIntervalMin,
    initialActiveBreakSec: MICROBREAK_ROUTINES[0].durationSec,
    soundEnabled: store.state.soundEnabled,
    onEyeRestCompleted: store.incrementEyeBreak,
  });

  const scrollToTopImmediate = useCallback(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    if (mainRef.current) {
      mainRef.current.scrollTo(0, 0);
    }
  }, []);

  // Synchronizuj nieprawidłowy/pusty hash na starcie i nasłuchuj hashchange (Wstecz/Dalej)
  useEffect(() => {
    const initialTab = getTabFromHash(window.location.hash);
    if (window.location.hash !== `#${initialTab}`) {
      window.history.replaceState(null, "", `#${initialTab}`);
    }

    function handleHashChange() {
      const nextTab = getTabFromHash(window.location.hash);
      setActiveTab(nextTab);
      setMobileSheetOpen(false);
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Przewiń zawsze na samą górę przy każdej zmianie ekranu
  useEffect(() => {
    scrollToTopImmediate();
  }, [activeTab, scrollToTopImmediate]);

  useEffect(() => {
    let active = true;
    fetchCoachStatus().then((status) => {
      if (active) setCoachOnline(status.online);
    });
    return () => {
      active = false;
    };
  }, []);

  function navigateTo(tab: NavTab) {
    const targetHash = `#${tab}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setActiveTab(tab);
      scrollToTopImmediate();
    }
    setMobileSheetOpen(false);
  }

  const currentNav =
    NAV_ITEMS.find((item) => item.id === activeTab) ?? NAV_ITEMS[0];

  const hasBackgroundTimer =
    timers.workTimerRunning ||
    timers.breakDue ||
    timers.activeBreakRunning ||
    timers.eyeRunning;

  return (
    <div className="min-h-screen bg-[#F6F8F7] text-[#17211E] flex flex-col lg:flex-row">
      {/* Pasek boczny na komputerze (desktop sidebar) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[256px] lg:shrink-0 lg:fixed lg:inset-y-0 lg:left-0 bg-white border-r border-[#E3E7E5] z-30">
        <div className="px-6 py-5 border-b border-[#EFF2F0]">
          <button
            type="button"
            onClick={() => navigateTo("dzis")}
            className="text-left block w-full cursor-pointer"
          >
            <span className="block font-display text-base font-bold tracking-tight text-[#17211E] leading-snug">
              Mateusz: Ruch w Home Office
            </span>
          </button>
        </div>

        <nav
          aria-label="Główna nawigacja"
          className="flex-1 px-3 py-4 space-y-1 overflow-y-auto"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-[#1E6B52] text-white"
                    : "text-[#3C4B46] hover:bg-[#EFF3F1] hover:text-[#17211E]"
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Aktywny timer w tle (pokazywany tylko gdy uruchomiony) */}
        {hasBackgroundTimer && (
          <div className="p-4 border-t border-[#EFF2F0] space-y-2 bg-[#FAFBFB]">
            {(timers.workTimerRunning || timers.breakDue) && (
              <button
                type="button"
                onClick={() => navigateTo("mikroprzerwy")}
                className="w-full text-left p-3 rounded-xl bg-white border border-[#DCE5DF] hover:border-[#1E6B52] transition-colors cursor-pointer"
              >
                <span className="block text-[11px] text-[#54635E]">
                  {timers.breakDue ? "Czas na mikroprzerwę" : "Następna przerwa"}
                </span>
                <span className="block text-base font-mono tabular-nums font-semibold text-[#1E6B52]">
                  {timers.breakDue
                    ? "Wstań na 2–5 min"
                    : formatMmSs(timers.workSecondsLeft)}
                </span>
              </button>
            )}
            {timers.eyeRunning && (
              <button
                type="button"
                onClick={() => navigateTo("oczy")}
                className="w-full text-left p-3 rounded-xl bg-white border border-[#DCE5DF] hover:border-[#1E6B52] transition-colors cursor-pointer"
              >
                <span className="block text-[11px] text-[#54635E]">
                  {timers.eyePhase === "rest"
                    ? "Oczy: patrz w dal"
                    : "Oczy 20-20-20"}
                </span>
                <span className="block text-base font-mono tabular-nums font-semibold text-[#17211E]">
                  {formatMmSs(timers.eyeSecondsLeft)}
                </span>
              </button>
            )}
          </div>
        )}
      </aside>

      {/* Główny obszar (Nagłówek + Treść) */}
      <div className="flex-1 flex flex-col lg:pl-[256px] min-w-0">
        {/* Nagłówek (z dokładnym tytułem aplikacji — pełne nieprzezroczyste tło) */}
        <header className="sticky top-0 z-30 h-14 lg:h-16 bg-white border-b border-[#DCE3E0] shadow-[0_1px_3px_rgba(23,33,30,0.06)] px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <h1 className="font-display text-base sm:text-lg font-bold tracking-tight text-[#17211E] truncate">
              Mateusz: Ruch w Home Office
            </h1>
            <span
              className="hidden sm:inline text-[#CBD5D0]"
              aria-hidden="true"
            >
              /
            </span>
            <span className="hidden sm:inline text-sm text-[#54635E] whitespace-nowrap shrink-0">
              {currentNav.label}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo("postepy")}
              className="hidden sm:inline-flex min-h-[40px] px-4 py-2 rounded-xl bg-[#1E6B52] hover:bg-[#175742] text-white text-xs sm:text-sm font-medium transition-colors items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Activity className="w-4 h-4" aria-hidden="true" />
              Zapisz pomiar
            </button>

            <button
              type="button"
              onClick={() => setMobileSheetOpen(true)}
              aria-label="Otwórz pełne menu ekranów"
              className="lg:hidden min-h-[44px] min-w-[44px] rounded-xl border border-[#DCE3E0] bg-white flex items-center justify-center text-[#17211E] cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Główna zawartość ekranu */}
        <main
          ref={mainRef}
          className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-24 lg:pb-12 min-w-0"
        >
          {activeTab === "dzis" && (
            <TodayView
              today={store.today}
              todayLog={store.todayLog}
              goals={store.state.goals}
              streak={store.streak}
              latestWeight={store.latestWeight}
              workSecondsLeft={timers.workSecondsLeft}
              workTimerRunning={timers.workTimerRunning}
              breakDue={timers.breakDue}
              onAddWater={store.addWaterGlass}
              onSetWater={(val) => store.setWaterGlasses(val)}
              onAddSteps={store.addSteps}
              onSetSteps={(val) => store.setSteps(val)}
              onSetSleep={(val) => store.setSleepHours(val)}
              onAddWeight={(kg) => store.addWeightEntry(kg)}
              onNavigate={navigateTo}
            />
          )}

          {activeTab === "mikroprzerwy" && (
            <MicrobreaksView
              todayLog={store.todayLog}
              breakIntervalMin={store.state.goals.breakIntervalMin}
              breaksGoal={store.state.goals.breaksPerDay}
              soundEnabled={store.state.soundEnabled}
              workSecondsLeft={timers.workSecondsLeft}
              workTimerRunning={timers.workTimerRunning}
              breakDue={timers.breakDue}
              activeBreakSecondsLeft={timers.activeBreakSecondsLeft}
              activeBreakRunning={timers.activeBreakRunning}
              activeBreakFinished={timers.activeBreakFinished}
              onSetBreakInterval={store.setBreakInterval}
              onToggleSound={store.toggleSound}
              onToggleWorkTimer={timers.toggleWorkTimer}
              onResetWorkTimer={timers.resetWorkTimer}
              onStartActiveBreak={timers.startActiveBreak}
              onToggleActiveBreak={timers.toggleActiveBreak}
              onResetActiveBreak={timers.resetActiveBreak}
              onToggleRoutineDone={store.toggleMicrobreakCompleted}
              onRecordCompletedBreak={store.recordCompletedMicrobreak}
            />
          )}

          {activeTab === "trening" && (
            <WorkoutView
              todayLog={store.todayLog}
              soundEnabled={store.state.soundEnabled}
              onToggleExercise={store.toggleWorkoutExercise}
              onMarkWorkoutCompleted={store.markWorkoutCompleted}
            />
          )}

          {activeTab === "plecy" && (
            <BackPostureView
              todayLog={store.todayLog}
              ergonomicsChecked={store.state.ergonomicsChecked}
              onToggleBackExercise={store.toggleBackExercise}
              onToggleErgonomic={store.toggleErgonomicItem}
            />
          )}

          {activeTab === "oczy" && (
            <EyesView
              todayLog={store.todayLog}
              soundEnabled={store.state.soundEnabled}
              eyePhase={timers.eyePhase}
              eyeSecondsLeft={timers.eyeSecondsLeft}
              eyeRunning={timers.eyeRunning}
              eyeBannerMessage={timers.eyeBannerMessage}
              onToggleSound={store.toggleSound}
              onToggleEyeTimer={timers.toggleEyeTimer}
              onStartEyeRestNow={timers.startEyeRestNow}
              onResetEyeTimer={timers.resetEyeTimer}
              onManualEyeBreak={store.incrementEyeBreak}
            />
          )}

          {activeTab === "dieta" && (
            <DietView
              savedMealPlan={store.state.savedMealPlan}
              shoppingChecked={store.state.shoppingChecked}
              coachOnline={coachOnline}
              onSaveMealPlan={store.setSavedMealPlan}
              onToggleShoppingItem={store.toggleShoppingItem}
              onClearShopping={store.clearShoppingChecked}
            />
          )}

          {activeTab === "postepy" && (
            <ProgressView
              today={store.today}
              todayLog={store.todayLog}
              goals={store.state.goals}
              streak={store.streak}
              weightHistory={store.state.weightHistory}
              recentLogs={store.recentLogs}
              allLoggedDays={store.allLoggedDaysSorted}
              onAddWeight={store.addWeightEntry}
              onDeleteWeight={store.deleteWeightEntry}
              onSetSteps={store.setSteps}
              onSetWater={store.setWaterGlasses}
              onSetSleep={store.setSleepHours}
              onUpdateGoals={store.updateGoals}
            />
          )}

          {activeTab === "trener" && (
            <AiCoachView
              messages={store.state.chatMessages}
              todayLog={store.todayLog}
              goals={store.state.goals}
              streak={store.streak}
              latestWeight={store.latestWeight}
              coachOnline={coachOnline}
              onCoachModeChange={setCoachOnline}
              onAppendMessage={store.appendChatMessage}
              onClearChat={store.clearChat}
              onNavigate={navigateTo}
            />
          )}
        </main>
      </div>

      {/* Dolny pasek nawigacji na telefonie (pełne nieprzezroczyste tło + cień) */}
      <nav
        aria-label="Dolna nawigacja mobilna"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-16 bg-white border-t border-[#DCE3E0] shadow-[0_-2px_8px_rgba(23,33,30,0.06)] grid grid-cols-4"
      >
        {(
          [
            ["dzis", "Dziś", CalendarCheck],
            ["mikroprzerwy", "Przerwy", Timer],
            ["trening", "Trening", Dumbbell],
          ] as const
        ).map(([id, label, Icon]) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => navigateTo(id)}
              className={`flex flex-col items-center justify-center gap-1 min-h-[48px] cursor-pointer ${
                isActive ? "text-[#1E6B52] font-semibold" : "text-[#54635E]"
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="text-[11px] leading-none">{label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMobileSheetOpen(true)}
          className={`flex flex-col items-center justify-center gap-1 min-h-[48px] cursor-pointer ${
            !["dzis", "mikroprzerwy", "trening"].includes(activeTab)
              ? "text-[#1E6B52] font-semibold"
              : "text-[#54635E]"
          }`}
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
          <span className="text-[11px] leading-none">Wszystkie</span>
        </button>
      </nav>

      {/* Mobilny arkusz wszystkich 8 ekranów */}
      {mobileSheetOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-end"
          onClick={() => setMobileSheetOpen(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl p-5 pb-8 space-y-4 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 rounded-full bg-[#D4DCD8] mx-auto" />
            <div className="flex items-center justify-between">
              <span className="font-display text-base font-semibold text-[#17211E]">
                Wybierz ekran
              </span>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Zamknij menu"
                className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-[#54635E] hover:bg-[#F3F6F4] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`min-h-[54px] px-4 py-3 rounded-xl border text-left flex items-center gap-3 text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#1E6B52] border-[#1E6B52] text-white"
                        : "bg-[#FAFBFB] border-[#E3E7E5] text-[#17211E]"
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
