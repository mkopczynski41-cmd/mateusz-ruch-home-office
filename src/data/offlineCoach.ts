import type { GeneratedMealPlan } from "../types";
import { DEFAULT_PRODUCT_SWAPS, DEFAULT_WEEKLY_MEAL_PLAN } from "./wellnessData";

export interface OfflineCoachContext {
  waterGlasses: number;
  waterGoal: number;
  steps: number;
  stepsGoal: number;
  breaksDone: number;
  breaksGoal: number;
  streak: number;
  latestWeight: number | null;
  latestSleep: number | null;
  todayWorkoutTitle: string;
}

export function generateOfflineCoachReply(
  question: string,
  ctx: OfflineCoachContext
): string {
  const q = question.toLowerCase();

  if (
    q.includes("jadłospis") ||
    q.includes("dieta") ||
    q.includes("jeść") ||
    q.includes("obiad") ||
    q.includes("śniadani") ||
    q.includes("kolacj") ||
    q.includes("kalori") ||
    q.includes("odchudz")
  ) {
    return `Oto prosty, sycący dzień pod odchudzanie i pracę przy biurku (ok. 2000 kcal, ~140 g białka):

• Śniadanie (8 min): Jajecznica z 3 jaj na łyżeczce oliwy ze szpinakiem + 2 kromki chleba żytniego (~510 kcal).
• II śniadanie przy biurku (3 min): Skyr naturalny (150 g) + pół banana + 2 łyżki płatków owsianych (~290 kcal).
• Obiad (15–20 min, warto zrobić x2 na jutro): 180 g kurczaka lub indyka z patelni, 250 g gotowanych ziemniaków, duża miska surówki lub brokułu (~640 kcal).
• Kolacja (6 min): 2 kromki graham z twarogiem chudym (100 g), 4 plastrami indyka i papryką (~550 kcal).

Wskazówka na dziś: masz zapisane ${ctx.waterGlasses}/${ctx.waterGoal} szklanek wody — wypicie pełnej szklanki 15 minut przed posiłkiem ułatwia trzymanie porcji. Możesz też przejść do zakładki „Jedzenie i dieta” i wygenerować pełny plan na cały tydzień z listą zakupów.`;
  }

  if (q.includes("zakup") || q.includes("sklep") || q.includes("lista")) {
    return `Najprostsza baza zakupowa na 3–4 dni pracy zdalnej (wszystko dostaniesz w jednym sklepie):

• Białko: jajka (10–12 szt.), 3–4 skyry, kostka twarogu chudego, 500 g piersi z kurczaka lub indyka, puszka tuńczyka.
• Węglowodany sycące: chleb żytni na zakwasie, ziemniaki (1 kg), płatki owsiane, makaron pełnoziarnisty.
• Warzywa i owoce bez długiego krojenia: pomidorki koktajlowe, ogórki, papryka, szpinak baby, brokuł, banany, jabłka.

Pełną interaktywną listę zakupów z odznaczaniem znajdziesz też w zakładce „Jedzenie i dieta”.`;
  }

  if (q.includes("zamiennik") && (q.includes("produkt") || q.includes("jedz") || q.includes("skyr") || q.includes("kurczak"))) {
    return `Szybkie zamienniki produktów bez psucia bilansu kalorii:

• Zamiast skyru → twaróg chudy (120 g) wymieszany z 2 łyżkami jogurtu naturalnego.
• Zamiast kurczaka → pierś z indyka, polędwiczka wieprzowa, dorsz lub tofu wędzone.
• Zamiast ryżu → gotowane ziemniaki (sycą znacznie dłużej przy mniejszej kaloryczności) lub kasza gryczana.
• Zamiast majonezu → jogurt grecki lekki + łyżeczka musztardy + szczypta czosnku i pieprzu.
• Zamiast słodyczy do kawy → skyr waniliowy z owocami albo jabłko + 2 kostki gorzkiej czekolady.`;
  }

  if (
    q.includes("zamiennik") ||
    q.includes("ciche") ||
    q.includes("skak") ||
    q.includes("kolan") ||
    q.includes("ćwicz") ||
    q.includes("trening")
  ) {
    return `Wszystkie ćwiczenia możemy zamienić na w 100% ciche i przyjazne dla stawów:

• Zamiast pajacyków → „step-touch” w bok z unoszeniem rąk (jedna stopa zawsze na podłodze).
• Zamiast biegu w miejscu → energiczny marsz z wysokim unoszeniem kolan lub marsz bokserski.
• Zamiast klasycznych burpees → ciche burpee step-back (odstawiasz po jednej nodze, bez skoku).
• Zamiast wykroków w przód (gdy czujesz kolana) → zakroki w tył albo mostek pośladkowy.
• Zamiast pompek na podłodze → pompki z dłońmi na stabilnym blacie lub kanapie.

Twój plan na dziś to: ${ctx.todayWorkoutTitle}. Nawet 15 minut w spokojnym tempie robi ogromną różnicę dla zdrowia i serii dni (${ctx.streak}).`;
  }

  if (
    q.includes("plec") ||
    q.includes("kark") ||
    q.includes("szyj") ||
    q.includes("lędźw") ||
    q.includes("biodr") ||
    q.includes("ból") ||
    q.includes("postaw")
  ) {
    return `Na spięte plecy i kark po siedzeniu najlepiej działa krótka sekwencja 4 minut (całkowicie cicha):

1. Cofanie brody (Chin Tucks): 8 × 5 sekund — odciąża kark wysunięty do ekranu.
2. Otwarcie klatki piersiowej w futrynie drzwi: 30 sekund spokojnego oddechu.
3. Rozciąganie zginaczy bioder w klęku (lub wysokim wykroku): po 35 sekund na stronę — to one najczęściej „ciągną” lędźwia po długim siedzeniu.
4. Koci grzbiet: 10 płynnych powtórzeń na wydechu.

Ważne: jeśli czujesz ostry, promieniujący ból lub drętwienie, nie forsuj rozciągania i skonsultuj to z fizjoterapeutą. Zajrzyj też do checklisty biurka w zakładce „Plecy i postawa”.`;
  }

  if (q.includes("ocz") || q.includes("wzrok") || q.includes("ekran") || q.includes("monitor")) {
    return `Dla zmęczonych oczu przy pracy 100% zdalnej najlepiej sprawdzają się 3 proste nawyki:

• Zasada 20-20-20: co 20 minut spójrz przez 20 sekund na obiekt oddalony o minimum 6 metrów (np. za okno). Timer czeka w zakładce „Oczy”.
• Świadome mruganie: zrób teraz 5 wolnych, pełnych domknięć powiek.
• Światło wieczorem: nigdy nie pracuj przy samym monitorze w ciemnym pokoju — włącz delikatną lampkę obok lub za ekranem.`;
  }

  if (
    q.includes("motyw") ||
    q.includes("nie chce") ||
    q.includes("zmęczon") ||
    q.includes("brak czasu") ||
    q.includes("ciężki dzień")
  ) {
    return `W cięższy dzień nie szukaj perfekcji — zastosuj zasadę minimum, która utrzymuje nawyk:

• Zrób dzisiaj jedną 2-minutową mikroprzerwę (masz już ${ctx.breaksDone}/${ctx.breaksGoal}).
• Wypij jedną szklankę wody teraz (masz ${ctx.waterGlasses}/${ctx.waterGoal}).
• Zamiast pełnego treningu zrób 10 spokojnych przysiadów i 3 minuty marszu w miejscu podczas kolejnej rozmowy lub przerwy na herbatę.

Masz obecnie serię ${ctx.streak} ${ctx.streak === 1 ? "dnia" : "dni"} i ${ctx.steps.toLocaleString("pl-PL")} kroków dzisiaj. Mały krok w słabszy dzień znaczy więcej niż idealny plan odłożony na poniedziałek.`;
  }

  return `Rozumiem! Na podstawie Twojego dzisiejszego dnia (${ctx.breaksDone}/${ctx.breaksGoal} mikroprzerw, ${ctx.waterGlasses}/${ctx.waterGoal} szklanek wody, ${ctx.steps.toLocaleString("pl-PL")} kroków) proponuję prosty, konkretny krok:

• Ruch teraz: wstań na 2 minuty, zrób 10 cichych przysiadów i rozciągnij klatkę piersiową przy futrynie.
• Dzisiejszy trening: ${ctx.todayWorkoutTitle} — wystarczy spokojne tempo bez skakania.
• Odżywianie: pilnuj białka w kolejnym posiłku i wypij szklankę wody zanim sięgniesz po przekąskę.

Możesz mnie zapytać konkretnie o:
– zamienniki cichych ćwiczeń (np. pod kolana lub plecy),
– prosty jadłospis na dzień/tydzień pod odchudzanie,
– listę zakupów lub zamienniki produktów,
– szybki plan na spięty kark i lędźwia.`;
}

export function generateOfflineMealPlan(options: {
  scope: "day" | "week";
  calories: number;
  preference: string;
}): GeneratedMealPlan {
  const { scope, calories, preference } = options;
  const scale = calories / 2000;

  const isNoMeat = preference === "bez-miesa";
  const isQuick = preference === "szybka-15";

  const baseDays = DEFAULT_WEEKLY_MEAL_PLAN.days.map((day, idx) => {
    const adjustedMeals = day.meals.map((meal) => {
      let name = meal.name;
      let description = meal.description;
      let prepMinutes = meal.prepMinutes;

      if (isNoMeat && (meal.slot === "Obiad" || meal.slot === "Kolacja")) {
        if (meal.slot === "Obiad") {
          const vegLunches = [
            {
              name: "Tofu wędzone z patelni z ziemniakami i brokułem",
              description: "180 g tofu wędzonego z sosem sojowym i czosnkiem, 250 g ziemniaków, duża porcja brokułu.",
            },
            {
              name: "Szybki makaron pełnoziarnisty z soczewicą i passatą",
              description: "75 g makaronu, 70 g czerwonej soczewicy (suchej), passata pomidorowa, szpinak, bazylia.",
            },
            {
              name: "Ciecierzyca w sosie pomidorowo-jogurtowym z ryżem",
              description: "Pół słoika ciecierzycy, passata, przyprawa curry, 2 łyżki skyru, 65 g ryżu basmati.",
            },
          ];
          const picked = vegLunches[idx % vegLunches.length];
          name = picked.name;
          description = picked.description;
          prepMinutes = 15;
        } else {
          name = "Kanapki żytnie z twarogiem, jajkiem i warzywami";
          description = "2 kromki chleba żytniego, 120 g twarogu chudego, 1 jajko na twardo, pomidor i szczypiorek.";
          prepMinutes = 6;
        }
      } else if (isQuick && meal.prepMinutes > 15) {
        prepMinutes = 12;
        description = `${description} (Wersja ekspresowa: użyj gotowej mieszanki warzyw na patelnię lub mrożonych różyczek).`;
      }

      const scaledKcal = Math.round((meal.kcal * scale) / 10) * 10;
      const scaledProtein = Math.round(meal.protein * Math.max(0.9, scale));

      return {
        ...meal,
        name,
        description,
        kcal: scaledKcal,
        protein: scaledProtein,
        prepMinutes,
      };
    });

    const totalKcal = adjustedMeals.reduce((sum, m) => sum + m.kcal, 0);
    const proteinGrams = adjustedMeals.reduce((sum, m) => sum + m.protein, 0);

    return {
      dayName: scope === "day" ? "Plan na dziś" : day.dayName,
      totalKcal,
      proteinGrams,
      meals: adjustedMeals,
    };
  });

  const selectedDays = scope === "day" ? [baseDays[0]] : baseDays;

  const prefLabelMap: Record<string, string> = {
    klasyczna: "Klasyczna domowa",
    "szybka-15": "Ekspresowa (do 15 min)",
    wysokobialkowa: "Wysokobiałkowa (maksymalna sytość)",
    "bez-miesa": "Wegetariańska (bez mięsa)",
  };

  const shoppingList = isNoMeat
    ? [
        {
          category: "Białko roślinne i nabiał",
          items: [
            "Tofu wędzone i naturalne (3 kostki)",
            "Soczewica czerwona (1 opakowanie) + ciecierzyca w słoiku (2 szt.)",
            "Jajka (12–16 szt.)",
            "Skyr naturalny (6 szt.) + twaróg chudy (2 kostki)",
            "Mozzarella light (2 szt.) + kefir (2 szt.)",
          ],
        },
        DEFAULT_WEEKLY_MEAL_PLAN.shoppingList[2],
        DEFAULT_WEEKLY_MEAL_PLAN.shoppingList[3],
      ]
    : scope === "day"
      ? [
          {
            category: "Lista na 1 dzień",
            items: [
              "3 jajka + garść szpinaku",
              "1 skyr naturalny (150 g) + 1 banan + płatki owsiane",
              "180 g piersi z kurczaka + 250 g ziemniaków + surówka / ogórek",
              "100 g twarogu + 4 plastry wędliny z indyka + papryka",
              "Chleb żytni lub graham (4 kromki)",
            ],
          },
        ]
      : DEFAULT_WEEKLY_MEAL_PLAN.shoppingList;

  return {
    title: `Jadłospis ${scope === "week" ? "tygodniowy" : "na dzień"} · ok. ${calories} kcal (${prefLabelMap[preference] ?? preference})`,
    summary:
      "Wygenerowano z wbudowanej bazy offline pod pracę przy biurku i zdrową redukcję wagi. Proste składniki, wysoka sytość i krótki czas w kuchni.",
    targetKcal: calories,
    generatedAt: new Date().toLocaleTimeString("pl-PL", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    source: "offline",
    scope,
    preference,
    days: selectedDays,
    shoppingList,
    swaps: DEFAULT_PRODUCT_SWAPS,
  };
}
