import { useState } from "react";
import {
  Check,
  Loader2,
  RefreshCw,
  ShoppingBasket,
  Sparkles,
  Utensils,
} from "lucide-react";
import type { GeneratedMealPlan } from "../types";
import {
  DEFAULT_WEEKLY_MEAL_PLAN,
  DIET_RULES,
  getPolishDayIndex,
} from "../data/wellnessData";
import { requestMealPlan } from "../services/coachApi";

interface DietViewProps {
  savedMealPlan: GeneratedMealPlan | null;
  shoppingChecked: Record<string, boolean>;
  coachOnline: boolean | null;
  onSaveMealPlan: (plan: GeneratedMealPlan) => void;
  onToggleShoppingItem: (key: string) => void;
  onClearShopping: () => void;
}

export function DietView({
  savedMealPlan,
  shoppingChecked,
  coachOnline,
  onSaveMealPlan,
  onToggleShoppingItem,
  onClearShopping,
}: DietViewProps) {
  const activePlan = savedMealPlan ?? DEFAULT_WEEKLY_MEAL_PLAN;

  const [subTab, setSubTab] = useState<
    "jadlospis" | "zakupy" | "zamienniki" | "zasady"
  >("jadlospis");
  const [selectedDayIdx, setSelectedDayIdx] = useState(() =>
    getPolishDayIndex()
  );

  // Parametry generatora AI / offline
  const [scope, setScope] = useState<"day" | "week">("week");
  const [calories, setCalories] = useState(2000);
  const [preference, setPreference] = useState("klasyczna");
  const [notes, setNotes] = useState("");
  const [generating, setGenerating] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const safeDayIdx = Math.min(selectedDayIdx, activePlan.days.length - 1);
  const currentDay = activePlan.days[safeDayIdx] ?? activePlan.days[0];

  const totalShoppingItems = activePlan.shoppingList.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );
  const checkedShoppingCount = activePlan.shoppingList.reduce(
    (sum, cat) =>
      sum +
      cat.items.filter((item) => shoppingChecked[`${cat.category}::${item}`])
        .length,
    0
  );

  async function handleGeneratePlan(e: React.FormEvent) {
    e.preventDefault();
    setGenerating(true);
    setStatusNotice(null);
    try {
      const result = await requestMealPlan({
        scope,
        calories,
        preference,
        notes,
      });
      onSaveMealPlan(result.plan);
      setSelectedDayIdx(result.plan.days.length > 1 ? getPolishDayIndex() : 0);
      setSubTab("jadlospis");
      if (result.notice) {
        setStatusNotice(result.notice);
      } else {
        setStatusNotice(
          "Wygenerowano nowy jadłospis przez Trenera AI i zapisano lokalnie."
        );
      }
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Nagłówek */}
      <section className="flex flex-col gap-4 lg:flex-row lg:items-end justify-between border-b border-[#E3E7E5] pb-6">
        <div className="space-y-1.5">
          <p className="text-sm text-[#54635E]">
            Odchudzanie bez głodówek · Proste posiłki przy biurku · Lista zakupów
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#17211E]">
            Jedzenie i dieta w Home Office
          </h2>
          <p className="text-sm sm:text-base text-[#4C5B56] max-w-2xl">
            Przykładowy jadłospis na dzień i cały tydzień, szybkie zamienniki
            produktów oraz generator planu z listą zakupów.
          </p>
        </div>

        {/* Pod-zakładki */}
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EAEFED] self-start"
          role="tablist"
          aria-label="Sekcje diety"
        >
          {(
            [
              ["jadlospis", "Jadłospis"],
              ["zakupy", `Zakupy (${checkedShoppingCount}/${totalShoppingItems})`],
              ["zamienniki", "Zamienniki"],
              ["zasady", "Zasady"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={subTab === id}
              onClick={() => setSubTab(id)}
              className={`min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                subTab === id
                  ? "bg-white text-[#17211E] shadow-xs"
                  : "text-[#4C5B56] hover:text-[#17211E]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Generator jadłospisu */}
      <section className="bg-[#EEF3F0] border border-[#DCE5DF] rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold text-[#17211E]">
              Wygeneruj jadłospis przez Trenera AI
            </h3>
            <p className="text-sm text-[#4C5B56]">
              {coachOnline === true
                ? "Tryb rozszerzony AI — układa spersonalizowany jadłospis, listę zakupów i zamienniki."
                : "Tryb podstawowy — układa jadłospis, listę zakupów i zamienniki z wbudowanej bazy prostych posiłków."}
            </p>
          </div>
          <span className="text-xs font-medium text-[#4C5B56] shrink-0">
            Źródło aktualnego planu:{" "}
            <strong className="text-[#17211E]">
              {activePlan.source === "online"
                ? "Trener AI"
                : "Tryb podstawowy"}
            </strong>
          </span>
        </div>

        <form
          onSubmit={handleGeneratePlan}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
        >
          <div className="lg:col-span-2 space-y-1.5">
            <label
              htmlFor="meal-scope"
              className="block text-xs font-medium text-[#3B4B46]"
            >
              Zakres
            </label>
            <select
              id="meal-scope"
              value={scope}
              onChange={(e) => setScope(e.target.value as "day" | "week")}
              className="w-full min-h-[46px] px-3 rounded-xl border border-[#CDD8D2] bg-white text-sm text-[#17211E]"
            >
              <option value="day">Na 1 dzień</option>
              <option value="week">Na cały tydzień (7 dni)</option>
            </select>
          </div>

          <div className="lg:col-span-2 space-y-1.5">
            <label
              htmlFor="meal-kcal"
              className="block text-xs font-medium text-[#3B4B46]"
            >
              Kalorie dziennie
            </label>
            <select
              id="meal-kcal"
              value={calories}
              onChange={(e) => setCalories(Number(e.target.value))}
              className="w-full min-h-[46px] px-3 rounded-xl border border-[#CDD8D2] bg-white text-sm font-mono text-[#17211E]"
            >
              <option value={1800}>1800 kcal</option>
              <option value={2000}>2000 kcal</option>
              <option value={2200}>2200 kcal</option>
            </select>
          </div>

          <div className="lg:col-span-3 space-y-1.5">
            <label
              htmlFor="meal-pref"
              className="block text-xs font-medium text-[#3B4B46]"
            >
              Styl posiłków
            </label>
            <select
              id="meal-pref"
              value={preference}
              onChange={(e) => setPreference(e.target.value)}
              className="w-full min-h-[46px] px-3 rounded-xl border border-[#CDD8D2] bg-white text-sm text-[#17211E]"
            >
              <option value="klasyczna">Klasyczna domowa</option>
              <option value="szybka-15">Ekspresowa (do 15 min)</option>
              <option value="wysokobialkowa">Wysokobiałkowa</option>
              <option value="bez-miesa">Wegetariańska (bez mięsa)</option>
            </select>
          </div>

          <div className="lg:col-span-3 space-y-1.5">
            <label
              htmlFor="meal-notes"
              className="block text-xs font-medium text-[#3B4B46]"
            >
              Uwagi (opcjonalnie)
            </label>
            <input
              id="meal-notes"
              type="text"
              placeholder="np. bez ryb, szybkie obiady"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-xl border border-[#CDD8D2] bg-white text-sm text-[#17211E]"
            />
          </div>

          <div className="lg:col-span-2">
            <button
              type="submit"
              disabled={generating}
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#1E6B52] hover:bg-[#175742] disabled:opacity-60 text-white text-sm font-medium transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              {generating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  Układam...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  Ułóż plan
                </>
              )}
            </button>
          </div>
        </form>

        {statusNotice && (
          <p role="status" className="text-sm text-[#17211E] bg-white/80 border border-[#D4DFD9] rounded-xl px-4 py-2.5">
            {statusNotice}
          </p>
        )}
      </section>

      {/* Widok: JADŁOSPIS */}
      {subTab === "jadlospis" && (
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-[#17211E]">
                {activePlan.title}
              </h3>
              <p className="text-sm text-[#54635E]">{activePlan.summary}</p>
            </div>
            {savedMealPlan && (
              <button
                type="button"
                onClick={() => {
                  onSaveMealPlan(DEFAULT_WEEKLY_MEAL_PLAN);
                  setSelectedDayIdx(getPolishDayIndex());
                  setStatusNotice("Przywrócono domyślny jadłospis tygodniowy.");
                }}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#D8DFDC] bg-white hover:bg-[#F3F6F4] text-xs font-medium text-[#4C5B56] flex items-center gap-1.5 self-start cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                Plan domyślny
              </button>
            )}
          </div>

          {/* Wybór dnia tygodnia (jeśli plan wielodniowy) */}
          {activePlan.days.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {activePlan.days.map((day, idx) => (
                <button
                  key={day.dayName + idx}
                  type="button"
                  onClick={() => setSelectedDayIdx(idx)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                    safeDayIdx === idx
                      ? "bg-[#17211E] border-[#17211E] text-white"
                      : "bg-white border-[#E3E7E5] text-[#17211E] hover:border-[#B8C7C1]"
                  }`}
                >
                  {day.dayName}
                </button>
              ))}
            </div>
          )}

          {/* Podsumowanie wybranego dnia */}
          {currentDay && (
            <div className="bg-white border border-[#E3E7E5] rounded-2xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EFF2F0]">
                <div className="flex items-center gap-2">
                  <Utensils
                    className="w-4 h-4 text-[#1E6B52]"
                    aria-hidden="true"
                  />
                  <h4 className="text-base font-semibold text-[#17211E]">
                    {currentDay.dayName}
                  </h4>
                </div>
                <p className="text-sm font-mono tabular-nums text-[#4C5B56]">
                  Razem: <strong className="text-[#17211E]">{currentDay.totalKcal} kcal</strong> · Białko:{" "}
                  <strong className="text-[#1E6B52]">{currentDay.proteinGrams} g</strong>
                </p>
              </div>

              <div className="divide-y divide-[#EFF2F0]">
                {currentDay.meals.map((meal, idx) => (
                  <div
                    key={idx}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                  >
                    <div className="space-y-1 max-w-2xl">
                      <p className="text-xs text-[#1E6B52] font-medium">
                        {meal.slot} · ok. {meal.prepMinutes} min
                      </p>
                      <h5 className="text-base font-semibold text-[#17211E]">
                        {meal.name}
                      </h5>
                      <p className="text-sm text-[#4C5B56] leading-relaxed">
                        {meal.description}
                      </p>
                    </div>
                    <div className="text-sm font-mono tabular-nums text-[#54635E] whitespace-nowrap shrink-0 sm:text-right">
                      <div className="font-semibold text-[#17211E]">
                        {meal.kcal} kcal
                      </div>
                      <div className="text-xs">{meal.protein} g białka</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Widok: LISTA ZAKUPÓW */}
      {subTab === "zakupy" && (
        <section className="bg-white border border-[#E3E7E5] rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EFF2F0] pb-4">
            <div className="flex items-center gap-2.5">
              <ShoppingBasket
                className="w-5 h-5 text-[#1E6B52]"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-lg font-semibold text-[#17211E]">
                  Lista zakupów do bieżącego jadłospisu
                </h3>
                <p className="text-sm text-[#54635E]">
                  Odznaczaj kupione produkty — lista zapisuje się automatycznie.
                </p>
              </div>
            </div>
            {checkedShoppingCount > 0 && (
              <button
                type="button"
                onClick={onClearShopping}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-[#D8DFDC] text-sm font-medium text-[#4C5B56] hover:bg-[#F3F6F4] cursor-pointer"
              >
                Odznacz wszystko
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activePlan.shoppingList.map((group) => (
              <div key={group.category} className="space-y-2.5">
                <h4 className="text-sm font-semibold text-[#17211E]">
                  {group.category}
                </h4>
                <div className="space-y-2">
                  {group.items.map((item) => {
                    const key = `${group.category}::${item}`;
                    const checked = Boolean(shoppingChecked[key]);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => onToggleShoppingItem(key)}
                        className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-[#E6ECE9] hover:border-[#B8C7C1] bg-[#FAFBFB] text-left flex items-center gap-3 transition-colors cursor-pointer"
                      >
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                            checked
                              ? "bg-[#1E6B52] border-[#1E6B52] text-white"
                              : "bg-white border-[#C5D0CB] text-transparent"
                          }`}
                          aria-hidden="true"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span
                          className={`text-sm ${
                            checked
                              ? "line-through text-[#6C7B76]"
                              : "text-[#17211E]"
                          }`}
                        >
                          {item}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Widok: ZAMIENNIKI PRODUKTÓW */}
      {subTab === "zamienniki" && (
        <section className="bg-white border border-[#E3E7E5] rounded-2xl p-6 space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-[#17211E]">
              Zamienniki produktów (gdy czegoś brakuje w lodówce)
            </h3>
            <p className="text-sm text-[#54635E]">
              Proste wymiany 1:1 bez rozbijania kalorii i białka.
            </p>
          </div>

          <div className="divide-y divide-[#EFF2F0]">
            {activePlan.swaps.map((swap, i) => (
              <div
                key={i}
                className="py-4 first:pt-1 last:pb-1 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-start"
              >
                <div className="md:col-span-3 text-sm font-medium text-[#54635E]">
                  {swap.original}
                </div>
                <div className="md:col-span-4 text-sm font-semibold text-[#1E6B52]">
                  → {swap.replacement}
                </div>
                <div className="md:col-span-5 text-sm text-[#4C5B56]">
                  {swap.why}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Widok: ZASADY ODCHUDZANIA */}
      {subTab === "zasady" && (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DIET_RULES.map((rule, i) => (
            <div
              key={rule.title}
              className="bg-white border border-[#E3E7E5] rounded-2xl p-5 space-y-2"
            >
              <p className="text-xs font-mono text-[#1E6B52]">0{i + 1}.</p>
              <h4 className="text-base font-semibold text-[#17211E]">
                {rule.title}
              </h4>
              <p className="text-sm text-[#4C5B56] leading-relaxed">
                {rule.body}
              </p>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
