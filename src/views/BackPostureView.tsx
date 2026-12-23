import { useState } from "react";
import { Check } from "lucide-react";
import type { DailyLog } from "../types";
import {
  BACK_AND_POSTURE_EXERCISES,
  ERGONOMIC_CHECKLIST,
} from "../data/wellnessData";
import { CalmImage } from "../components/CalmImage";

interface BackPostureViewProps {
  todayLog: DailyLog;
  ergonomicsChecked: Record<string, boolean>;
  onToggleBackExercise: (id: string) => void;
  onToggleErgonomic: (id: string) => void;
}

export function BackPostureView({
  todayLog,
  ergonomicsChecked,
  onToggleBackExercise,
  onToggleErgonomic,
}: BackPostureViewProps) {
  const [areaFilter, setAreaFilter] = useState<
    "Wszystkie" | "Kręgosłup" | "Biodra" | "Kark i barki"
  >("Wszystkie");

  const filteredExercises =
    areaFilter === "Wszystkie"
      ? BACK_AND_POSTURE_EXERCISES
      : BACK_AND_POSTURE_EXERCISES.filter((ex) => ex.area === areaFilter);

  const ergoDoneCount = ERGONOMIC_CHECKLIST.filter(
    (item) => ergonomicsChecked[item.id]
  ).length;
  const ergoPct = Math.round(
    (ergoDoneCount / ERGONOMIC_CHECKLIST.length) * 100
  );

  const categories: ("Monitor" | "Krzesło" | "Biurko i nawyki")[] = [
    "Monitor",
    "Krzesło",
    "Biurko i nawyki",
  ];

  return (
    <div className="space-y-8">
      {/* Baner ergonomiczny */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#E3E7E5] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs text-[#54635E]">
              Kręgosłup · Mobilność bioder · Ergonomia stanowiska
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#17211E]">
              Plecy i postawa przy biurku
            </h2>
            <p className="text-sm sm:text-base text-[#4C5B56] leading-relaxed">
              Długie siedzenie usztywnia odcinek piersiowy, skraca zginacze
              bioder i przeciąża kark. Połącz codzienne 8–10 minut łagodnej
              mobilności z poprawnym ustawieniem monitora i krzesła.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#EFF2F0]">
            <div>
              <p className="text-xs text-[#54635E]">Ćwiczenia zrobione dziś</p>
              <p className="text-xl font-semibold font-mono tabular-nums text-[#17211E] mt-0.5">
                {todayLog.backExercisesDoneIds.length} /{" "}
                {BACK_AND_POSTURE_EXERCISES.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#54635E]">Ergonomia stanowiska</p>
              <p className="text-xl font-semibold font-mono tabular-nums text-[#1E6B52] mt-0.5">
                {ergoDoneCount} / {ERGONOMIC_CHECKLIST.length} ({ergoPct}%)
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#E3E7E5] min-h-[210px]">
          <CalmImage
            src="/src/assets/images/home_office_ergonomics_1798052051102.jpg"
            alt="Ergonomiczne stanowisko pracy w domu z monitorem na wysokości oczu i wygodnym krzesłem"
            fallbackTitle="Ergonomiczne stanowisko Home Office"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Ćwiczenia na kręgosłup i biodra */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-[#17211E]">
              Ćwiczenia na kręgosłup, biodra i kark
            </h3>
            <p className="text-sm text-[#54635E]">
              Wykonuj spokojnie bez ostrego bólu. Odznaczaj ćwiczenia wykonane
              dzisiaj.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EAEFED] self-start"
            role="group"
            aria-label="Filtruj ćwiczenia według obszaru"
          >
            {(
              ["Wszystkie", "Kręgosłup", "Biodra", "Kark i barki"] as const
            ).map((area) => (
              <button
                key={area}
                type="button"
                onClick={() => setAreaFilter(area)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  areaFilter === area
                    ? "bg-white text-[#17211E] shadow-xs"
                    : "text-[#4C5B56] hover:text-[#17211E]"
                }`}
              >
                {area}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredExercises.map((ex) => {
            const done = todayLog.backExercisesDoneIds.includes(ex.id);
            return (
              <div
                key={ex.id}
                className="bg-white border border-[#E3E7E5] rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-xs text-[#54635E]">
                        {ex.area} · {ex.duration}
                      </p>
                      <h4 className="text-base font-semibold text-[#17211E]">
                        {ex.name}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleBackExercise(ex.id)}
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
                  </div>

                  <ol className="space-y-1.5 text-sm text-[#35443F]">
                    {ex.instructions.map((step, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-[#1E6B52] mt-0.5 shrink-0">
                          {i + 1}.
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <p className="text-xs text-[#54635E] pt-3 border-t border-[#EFF2F0]">
                  Korzyść: {ex.benefit}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Checklista ustawienia biurka, monitora i krzesła */}
      <section className="bg-white border border-[#E3E7E5] rounded-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-[#17211E]">
              Checklista ustawienia biurka, monitora i krzesła
            </h3>
            <p className="text-sm text-[#54635E]">
              Sprawdź jednorazowo swoje stanowisko — stan odznaczeń zapisuje się
              automatycznie w przeglądarce.
            </p>
          </div>
          <span className="text-sm font-mono tabular-nums font-semibold text-[#1E6B52] shrink-0">
            {ergoDoneCount}/{ERGONOMIC_CHECKLIST.length} gotowe
          </span>
        </div>

        <div className="h-2 w-full rounded-full bg-[#EAEFED] overflow-hidden">
          <div
            className="h-full bg-[#1E6B52] rounded-full transition-all"
            style={{ width: `${ergoPct}%` }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div key={cat} className="space-y-3">
              <h4 className="text-sm font-semibold text-[#17211E] border-b border-[#EFF2F0] pb-2">
                {cat}
              </h4>
              <div className="space-y-2.5">
                {ERGONOMIC_CHECKLIST.filter((i) => i.category === cat).map(
                  (item) => {
                    const checked = Boolean(ergonomicsChecked[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onToggleErgonomic(item.id)}
                        className="w-full text-left p-3.5 rounded-xl border border-[#E6ECE9] hover:border-[#B8C7C1] bg-[#FAFBFB] hover:bg-white transition-colors flex items-start gap-3 min-h-[56px] cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? "bg-[#1E6B52] border-[#1E6B52] text-white"
                              : "bg-white border-[#C5D0CB] text-transparent"
                          }`}
                          aria-hidden="true"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span className="space-y-1">
                          <span
                            className={`block text-sm font-medium ${
                              checked
                                ? "line-through text-[#6C7B76]"
                                : "text-[#17211E]"
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="block text-xs text-[#54635E] leading-relaxed">
                            {item.detail}
                          </span>
                        </span>
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
