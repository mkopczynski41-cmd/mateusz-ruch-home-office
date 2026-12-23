import { useCallback, useEffect, useMemo, useState } from "react";
import type {
  ChatMessage,
  DailyLog,
  GeneratedMealPlan,
  UserGoals,
  WeightEntry,
  WellnessState,
} from "../types";
import { getTodayIsoDate } from "../data/wellnessData";

const STORAGE_KEY = "mateusz_ruch_home_office_v1";

function createEmptyDailyLog(date: string): DailyLog {
  return {
    date,
    waterGlasses: 0,
    steps: 0,
    sleepHours: null,
    breaksCompletedIds: [],
    breaksCount: 0,
    workoutExerciseIdsDone: [],
    workoutCompleted: false,
    eyeBreaksDone: 0,
    backExercisesDoneIds: [],
  };
}

const DEFAULT_GOALS: UserGoals = {
  waterGlasses: 8,
  steps: 7000,
  breaksPerDay: 6,
  breakIntervalMin: 45,
  targetWeightKg: 82,
  sleepGoalHours: 7.5,
};

function createInitialState(): WellnessState {
  const today = getTodayIsoDate();
  return {
    goals: DEFAULT_GOALS,
    dailyLogs: {
      [today]: createEmptyDailyLog(today),
    },
    weightHistory: [],
    ergonomicsChecked: {},
    shoppingChecked: {},
    savedMealPlan: null,
    chatMessages: [
      {
        id: "welcome-msg",
        role: "assistant",
        content:
          "Cześć Mateusz! Jestem Twoim spokojnym trenerem ruchu w home office. Możesz zapytać mnie o ciche ćwiczenia bez sprzętu, ulgę dla pleców i karku, prosty jadłospis pod odchudzanie, listę zakupów albo zamienniki produktów.",
        timestamp: new Date().toLocaleTimeString("pl-PL", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        source: "offline",
      },
    ],
    soundEnabled: true,
  };
}

function loadState(): WellnessState {
  if (typeof window === "undefined") return createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<WellnessState>;
    const initial = createInitialState();
    return {
      goals: { ...initial.goals, ...(parsed.goals ?? {}) },
      dailyLogs: parsed.dailyLogs ?? initial.dailyLogs,
      weightHistory: Array.isArray(parsed.weightHistory)
        ? parsed.weightHistory
        : [],
      ergonomicsChecked: parsed.ergonomicsChecked ?? {},
      shoppingChecked: parsed.shoppingChecked ?? {},
      savedMealPlan: parsed.savedMealPlan ?? null,
      chatMessages:
        Array.isArray(parsed.chatMessages) && parsed.chatMessages.length > 0
          ? parsed.chatMessages
          : initial.chatMessages,
      soundEnabled:
        typeof parsed.soundEnabled === "boolean" ? parsed.soundEnabled : true,
    };
  } catch {
    return createInitialState();
  }
}

function isDayActive(log: DailyLog | undefined): boolean {
  if (!log) return false;
  return (
    log.breaksCount > 0 ||
    log.workoutCompleted ||
    log.workoutExerciseIdsDone.length > 0 ||
    log.waterGlasses >= 4 ||
    log.steps >= 3000 ||
    log.eyeBreaksDone > 0 ||
    log.backExercisesDoneIds.length > 0
  );
}

function shiftIsoDate(isoDate: string, deltaDays: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(y, m - 1, d + deltaDays);
  const ny = dt.getFullYear();
  const nm = String(dt.getMonth() + 1).padStart(2, "0");
  const nd = String(dt.getDate()).padStart(2, "0");
  return `${ny}-${nm}-${nd}`;
}

export function useWellnessStore() {
  const [state, setState] = useState<WellnessState>(() => loadState());
  const today = getTodayIsoDate();

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignoruj ewentualny limit storage
    }
  }, [state]);

  const todayLog: DailyLog = useMemo(() => {
    return state.dailyLogs[today] ?? createEmptyDailyLog(today);
  }, [state.dailyLogs, today]);

  const updateLogForDate = useCallback(
    (date: string, updater: (prev: DailyLog) => DailyLog) => {
      setState((prev) => {
        const existing = prev.dailyLogs[date] ?? createEmptyDailyLog(date);
        return {
          ...prev,
          dailyLogs: {
            ...prev.dailyLogs,
            [date]: updater(existing),
          },
        };
      });
    },
    []
  );

  const setWaterGlasses = useCallback(
    (glasses: number, date = today) => {
      const clamped = Math.max(0, Math.min(24, Math.round(glasses)));
      updateLogForDate(date, (log) => ({ ...log, waterGlasses: clamped }));
    },
    [today, updateLogForDate]
  );

  const addWaterGlass = useCallback(
    (delta: number) => {
      updateLogForDate(today, (log) => ({
        ...log,
        waterGlasses: Math.max(0, Math.min(24, log.waterGlasses + delta)),
      }));
    },
    [today, updateLogForDate]
  );

  const setSteps = useCallback(
    (steps: number, date = today) => {
      const clamped = Math.max(0, Math.min(100000, Math.round(steps)));
      updateLogForDate(date, (log) => ({ ...log, steps: clamped }));
    },
    [today, updateLogForDate]
  );

  const addSteps = useCallback(
    (delta: number) => {
      updateLogForDate(today, (log) => ({
        ...log,
        steps: Math.max(0, Math.min(100000, log.steps + delta)),
      }));
    },
    [today, updateLogForDate]
  );

  const setSleepHours = useCallback(
    (hours: number | null, date = today) => {
      const safe =
        hours === null
          ? null
          : Math.max(0, Math.min(24, Math.round(hours * 10) / 10));
      updateLogForDate(date, (log) => ({ ...log, sleepHours: safe }));
    },
    [today, updateLogForDate]
  );

  const toggleMicrobreakCompleted = useCallback(
    (breakId: string) => {
      updateLogForDate(today, (log) => {
        const exists = log.breaksCompletedIds.includes(breakId);
        const nextIds = exists
          ? log.breaksCompletedIds.filter((id) => id !== breakId)
          : [...log.breaksCompletedIds, breakId];
        return {
          ...log,
          breaksCompletedIds: nextIds,
          breaksCount: exists
            ? Math.max(nextIds.length, log.breaksCount - 1)
            : Math.max(nextIds.length, log.breaksCount + 1),
        };
      });
    },
    [today, updateLogForDate]
  );

  const recordCompletedMicrobreak = useCallback(
    (breakId?: string) => {
      updateLogForDate(today, (log) => {
        const nextIds =
          breakId && !log.breaksCompletedIds.includes(breakId)
            ? [...log.breaksCompletedIds, breakId]
            : log.breaksCompletedIds;
        return {
          ...log,
          breaksCompletedIds: nextIds,
          breaksCount: log.breaksCount + 1,
        };
      });
    },
    [today, updateLogForDate]
  );

  const toggleWorkoutExercise = useCallback(
    (exerciseId: string, totalExercisesInDay: number) => {
      updateLogForDate(today, (log) => {
        const exists = log.workoutExerciseIdsDone.includes(exerciseId);
        const nextIds = exists
          ? log.workoutExerciseIdsDone.filter((id) => id !== exerciseId)
          : [...log.workoutExerciseIdsDone, exerciseId];
        return {
          ...log,
          workoutExerciseIdsDone: nextIds,
          workoutCompleted:
            nextIds.length >= totalExercisesInDay && totalExercisesInDay > 0,
        };
      });
    },
    [today, updateLogForDate]
  );

  const markWorkoutCompleted = useCallback(
    (exerciseIds: string[], completed: boolean) => {
      updateLogForDate(today, (log) => ({
        ...log,
        workoutExerciseIdsDone: completed ? exerciseIds : [],
        workoutCompleted: completed,
      }));
    },
    [today, updateLogForDate]
  );

  const incrementEyeBreak = useCallback(() => {
    updateLogForDate(today, (log) => ({
      ...log,
      eyeBreaksDone: log.eyeBreaksDone + 1,
    }));
  }, [today, updateLogForDate]);

  const toggleBackExercise = useCallback(
    (exerciseId: string) => {
      updateLogForDate(today, (log) => {
        const exists = log.backExercisesDoneIds.includes(exerciseId);
        const nextIds = exists
          ? log.backExercisesDoneIds.filter((id) => id !== exerciseId)
          : [...log.backExercisesDoneIds, exerciseId];
        return {
          ...log,
          backExercisesDoneIds: nextIds,
        };
      });
    },
    [today, updateLogForDate]
  );

  const toggleErgonomicItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      ergonomicsChecked: {
        ...prev.ergonomicsChecked,
        [id]: !prev.ergonomicsChecked[id],
      },
    }));
  }, []);

  const toggleShoppingItem = useCallback((itemKey: string) => {
    setState((prev) => ({
      ...prev,
      shoppingChecked: {
        ...prev.shoppingChecked,
        [itemKey]: !prev.shoppingChecked[itemKey],
      },
    }));
  }, []);

  const clearShoppingChecked = useCallback(() => {
    setState((prev) => ({
      ...prev,
      shoppingChecked: {},
    }));
  }, []);

  const addWeightEntry = useCallback(
    (weightKg: number, date = today, note = "") => {
      const cleanWeight = Math.round(weightKg * 10) / 10;
      if (Number.isNaN(cleanWeight) || cleanWeight < 35 || cleanWeight > 250) {
        return;
      }
      setState((prev) => {
        const filtered = prev.weightHistory.filter((w) => w.date !== date);
        const entry: WeightEntry = {
          id: `w-${Date.now()}`,
          date,
          weightKg: cleanWeight,
          note: note.trim() || undefined,
        };
        const sorted = [...filtered, entry].sort((a, b) =>
          a.date.localeCompare(b.date)
        );
        return {
          ...prev,
          weightHistory: sorted,
        };
      });
    },
    [today]
  );

  const deleteWeightEntry = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      weightHistory: prev.weightHistory.filter((w) => w.id !== id),
    }));
  }, []);

  const setBreakInterval = useCallback((interval: 45 | 60) => {
    setState((prev) => ({
      ...prev,
      goals: {
        ...prev.goals,
        breakIntervalMin: interval,
      },
    }));
  }, []);

  const updateGoals = useCallback((patch: Partial<UserGoals>) => {
    setState((prev) => ({
      ...prev,
      goals: {
        ...prev.goals,
        ...patch,
      },
    }));
  }, []);

  const setSavedMealPlan = useCallback((plan: GeneratedMealPlan | null) => {
    setState((prev) => ({
      ...prev,
      savedMealPlan: plan,
      shoppingChecked: {},
    }));
  }, []);

  const appendChatMessage = useCallback((msg: ChatMessage) => {
    setState((prev) => ({
      ...prev,
      chatMessages: [...prev.chatMessages.slice(-39), msg],
    }));
  }, []);

  const clearChat = useCallback(() => {
    setState((prev) => ({
      ...prev,
      chatMessages: createInitialState().chatMessages,
    }));
  }, []);

  const toggleSound = useCallback(() => {
    setState((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  }, []);

  // Seria aktywnych dni (streak)
  const streak = useMemo(() => {
    let count = 0;
    let cursor = today;

    // Jeśli dziś jeszcze brak aktywności, sprawdź od wczoraj (nie zeruj w połowie poranka)
    if (!isDayActive(state.dailyLogs[cursor])) {
      cursor = shiftIsoDate(today, -1);
    }

    for (let i = 0; i < 365; i++) {
      if (isDayActive(state.dailyLogs[cursor])) {
        count++;
        cursor = shiftIsoDate(cursor, -1);
      } else {
        break;
      }
    }
    return count;
  }, [state.dailyLogs, today]);

  const latestWeight = useMemo(() => {
    if (state.weightHistory.length === 0) return null;
    return state.weightHistory[state.weightHistory.length - 1];
  }, [state.weightHistory]);

  const recentLogs = useMemo(() => {
    const days: DailyLog[] = [];
    for (let i = 6; i >= 0; i--) {
      const dt = shiftIsoDate(today, -i);
      days.push(state.dailyLogs[dt] ?? createEmptyDailyLog(dt));
    }
    return days;
  }, [state.dailyLogs, today]);

  const allLoggedDaysSorted = useMemo(() => {
    return Object.values(state.dailyLogs)
      .filter(
        (log) =>
          log.waterGlasses > 0 ||
          log.steps > 0 ||
          log.sleepHours !== null ||
          log.breaksCount > 0 ||
          log.workoutCompleted ||
          log.eyeBreaksDone > 0
      )
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [state.dailyLogs]);

  return {
    state,
    today,
    todayLog,
    streak,
    latestWeight,
    recentLogs,
    allLoggedDaysSorted,
    setWaterGlasses,
    addWaterGlass,
    setSteps,
    addSteps,
    setSleepHours,
    toggleMicrobreakCompleted,
    recordCompletedMicrobreak,
    toggleWorkoutExercise,
    markWorkoutCompleted,
    incrementEyeBreak,
    toggleBackExercise,
    toggleErgonomicItem,
    toggleShoppingItem,
    clearShoppingChecked,
    addWeightEntry,
    deleteWeightEntry,
    setBreakInterval,
    updateGoals,
    setSavedMealPlan,
    appendChatMessage,
    clearChat,
    toggleSound,
  };
}
