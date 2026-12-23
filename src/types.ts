export type NavTab =
  | "dzis"
  | "mikroprzerwy"
  | "trening"
  | "plecy"
  | "oczy"
  | "dieta"
  | "postepy"
  | "trener";

export interface DailyLog {
  date: string; // YYYY-MM-DD
  waterGlasses: number;
  steps: number;
  sleepHours: number | null;
  breaksCompletedIds: string[];
  breaksCount: number;
  workoutExerciseIdsDone: string[];
  workoutCompleted: boolean;
  eyeBreaksDone: number;
  backExercisesDoneIds: string[];
}

export interface WeightEntry {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
  note?: string;
}

export interface BreakRoutine {
  id: string;
  title: string;
  durationSec: number;
  durationLabel: string;
  focus: string;
  steps: string[];
  quietTip: string;
}

export interface WorkoutExercise {
  id: string;
  name: string;
  sets: string;
  repsOrTime: string;
  restSec: number;
  target: string;
  quietNote: string;
  easierSwap: string;
}

export interface WeeklyWorkoutDay {
  dayIndex: number; // 0 = Poniedziałek, ..., 6 = Niedziela
  shortName: string;
  dayName: string;
  type: "strength" | "cardio" | "recovery";
  title: string;
  durationMin: number;
  summary: string;
  exercises: WorkoutExercise[];
}

export interface BackExercise {
  id: string;
  name: string;
  area: "Kręgosłup" | "Biodra" | "Kark i barki";
  duration: string;
  instructions: string[];
  benefit: string;
}

export interface ErgonomicItem {
  id: string;
  category: "Monitor" | "Krzesło" | "Biurko i nawyki";
  label: string;
  detail: string;
}

export interface MealItem {
  slot: string;
  name: string;
  description: string;
  kcal: number;
  protein: number;
  prepMinutes: number;
}

export interface MealPlanDay {
  dayName: string;
  totalKcal: number;
  proteinGrams: number;
  meals: MealItem[];
}

export interface ShoppingCategory {
  category: string;
  items: string[];
}

export interface ProductSwap {
  original: string;
  replacement: string;
  why: string;
}

export interface GeneratedMealPlan {
  title: string;
  summary: string;
  targetKcal: number;
  generatedAt: string;
  source: "online" | "offline";
  scope: "day" | "week";
  preference: string;
  days: MealPlanDay[];
  shoppingList: ShoppingCategory[];
  swaps: ProductSwap[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  source?: "online" | "offline";
}

export interface UserGoals {
  waterGlasses: number;
  steps: number;
  breaksPerDay: number;
  breakIntervalMin: 45 | 60;
  targetWeightKg: number;
  sleepGoalHours: number;
}

export interface WellnessState {
  goals: UserGoals;
  dailyLogs: Record<string, DailyLog>;
  weightHistory: WeightEntry[];
  ergonomicsChecked: Record<string, boolean>;
  shoppingChecked: Record<string, boolean>;
  savedMealPlan: GeneratedMealPlan | null;
  chatMessages: ChatMessage[];
  soundEnabled: boolean;
}
