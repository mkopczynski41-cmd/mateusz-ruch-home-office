import type {
  BackExercise,
  BreakRoutine,
  ErgonomicItem,
  GeneratedMealPlan,
  ProductSwap,
  WeeklyWorkoutDay,
} from "../types";

export const DAILY_TIPS: { title: string; body: string; area: string }[] = [
  {
    area: "Ruch",
    title: "Zasada pierwszej przerwy o 10:00",
    body: "Jeśli wstaniesz od biurka już przed 10:00 choćby na 2 minuty rozciągania, znacznie łatwiej utrzymasz rytm przerw do końca dnia.",
  },
  {
    area: "Woda",
    title: "Szklanka wody przed każdą kawą",
    body: "Postaw dzbanek lub pełną szklankę poza zasięgiem ręki na końcu biurka — wstając po wodę, robisz dodatkowy ruch i unikasz podjadania z pragnienia.",
  },
  {
    area: "Plecy",
    title: "Ekran na wysokości oczu",
    body: "Pochylanie głowy o zaledwie 30 stopni zwiększa obciążenie odcinka szyjnego kilkukrotnie. Upewnij się, że górna krawędź monitora jest na linii wzroku.",
  },
  {
    area: "Odchudzanie",
    title: "Białko w śniadaniu chroni przed popołudniowym głodem",
    body: "25–35 g białka rano (np. jajka, skyr lub twaróg) stabilizuje energię podczas spotkań online i zmniejsza chęć na słodkie o 15:00.",
  },
  {
    area: "Oczy",
    title: "Świadome mruganie na callach",
    body: "Patrząc w monitor, mrugamy nawet trzy razy rzadziej. Wykorzystaj moment, gdy słuchasz na spotkaniu, żeby zrobić 5 spokojnych, pełnych mrugnięć.",
  },
  {
    area: "Kroki",
    title: "Rozmowy telefoniczne na stojąco",
    body: "Podczas jednej 15-minutowej rozmowy bez kamery można spokojnie przejść po mieszkaniu 1000–1300 kroków bez wychodzenia z domu.",
  },
  {
    area: "Trening",
    title: "Cichy trening liczy się tak samo",
    body: "Kontrolowane, wolne tempo (3 sekundy w dół w przysiadzie lub pompce) spala energię i buduje mięśnie bezpieczniej dla stawów niż skakanie.",
  },
  {
    area: "Sen",
    title: "7–8 godzin snu wspiera redukcję wagi",
    body: "Niedosypianie podnosi apetyt kolejnego dnia. Wyłączenie mocnych ekranów na 30 minut przed snem pomaga oczom i regeneracji kręgosłupa.",
  },
  {
    area: "Postawa",
    title: "Zmiana pozycji to najlepsza pozycja",
    body: "Nawet najdroższe krzesło nie zastąpi ruchu. Co 45–60 minut zmień pozycję: stań na chwilę, przeciągnij się i rozluźnij barki.",
  },
  {
    area: "Dieta",
    title: "Zasada czystego biurka",
    body: "Trzymaj przekąski w zamkniętej szafce w kuchni, a nie obok klawiatury. Jedz posiłki z dala od ekranu, żeby mózg faktycznie poczuł sytość.",
  },
];

export const MICROBREAK_ROUTINES: BreakRoutine[] = [
  {
    id: "break-stand-neck",
    title: "Wstanie i rozluźnienie karku",
    durationSec: 120,
    durationLabel: "2 min",
    focus: "Kark i barki",
    steps: [
      "Wstań spokojnie od biurka, rozstaw stopy na szerokość bioder i weź 3 głębokie wdechy.",
      "Cofnij delikatnie brodę w stronę szyi (podwójny podbródek) na 5 sekund — powtórz 6 razy.",
      "Pochyl powoli ucho do prawego, a potem lewego barku (po 20 sekund, bez szarpania).",
      "Wykonaj 10 dużych, wolnych krążeń barków do tyłu, ściągając łopatki.",
    ],
    quietTip: "Całkowicie bezgłośne — możesz zrobić nawet między dwoma spotkaniami.",
  },
  {
    id: "break-back-stretch",
    title: "Rozciąganie pleców i klatki",
    durationSec: 180,
    durationLabel: "3 min",
    focus: "Plecy i kręgosłup",
    steps: [
      "Oprzyj dłonie o krawędź biurka, cofnij biodra i wyciągnij kręgosłup jak przy skłonie (30 sekund).",
      "Wykonaj 8 płynnych kocich grzbietów na stojąco z dłońmi opartymi na udach.",
      "Stań w futrynie drzwi, oprzyj przedramiona na wysokości barków i delikatnie wysuń klatkę do przodu (30 sekund).",
      "Zrób po 6 spokojnych skrętów tułowia w prawo i w lewo z luźnymi ramionami.",
    ],
    quietTip: "Otwiera przykurczoną klatkę piersiową po pisaniu na klawiaturze.",
  },
  {
    id: "break-quiet-squats",
    title: "Ciche przysiady i nogi",
    durationSec: 180,
    durationLabel: "3 min",
    focus: "Nogi i spalanie",
    steps: [
      "Wykonaj 12–15 powolnych przysiadów (możesz lekko dotykać pośladkami siedziska krzesła).",
      "Zrób 15 wspięć na palce — pobudza pompę mięśniową łydek i krążenie w nogach.",
      "Wykonaj 10 naprzemiennych wysokich uniesień kolan w spokojnym rytmie.",
      "Na koniec potrząśnij luźno nogami i napij się pół szklanki wody.",
    ],
    quietTip: "Stawiaj stopy miękko, bez tupania — idealne na mieszkanie w bloku.",
  },
  {
    id: "break-march",
    title: "Marsz w miejscu i krążenie",
    durationSec: 240,
    durationLabel: "4 min",
    focus: "Kroki i energia",
    steps: [
      "Maszeruj spokojnie w miejscu przez 2 minuty, pracując rękami jak przy szybkim spacerze (~250 kroków).",
      "Dodaj 45 sekund kroku odstawno-dostawnego na boki (bez podskoków).",
      "Zrób 10 krążeń ramion w przód i 10 w tył, utrzymując równy oddech.",
      "Zakończ 30 sekundami spokojnego marszu i spójrz na chwilę przez okno w dal.",
    ],
    quietTip: "Świetny sposób na dobicie kroków i wybudzenie głowy po obiedzie.",
  },
  {
    id: "break-hips",
    title: "Odblokowanie bioder po siedzeniu",
    durationSec: 240,
    durationLabel: "4 min",
    focus: "Biodra i lędźwia",
    steps: [
      "Zrób długi krok jedną nogą w tył (wysoki wykrok) i lekko podwiń miednicę — poczuj przód biodra (30 s na stronę).",
      "Wykonaj po 8 dużych krążeń biodrami w prawo i w lewo.",
      "Przenieś ciężar z nogi na nogę w lekkim rozkroku, rozciągając przywodziciele (45 s).",
      "Wykonaj 10 delikatnych skłonów z ugiętymi kolanami i powolnym rolowaniem pleców w górę.",
    ],
    quietTip: "Skutecznie odciąża dolny odcinek pleców przy długim siedzeniu.",
  },
  {
    id: "break-full-reset",
    title: "Pełny 5-minutowy reset domowy",
    durationSec: 300,
    durationLabel: "5 min",
    focus: "Całe ciało i oczy",
    steps: [
      "1 min: cichy marsz w miejscu + krążenia barków i nadgarstków.",
      "1 min: 12 wolnych przysiadów i 10 pompek w oparciu o stabilny blat lub ścianę.",
      "1 min: otwarcie klatki piersiowej w futrynie + cofanie brody.",
      "1 min: rozciąganie zginaczy bioder po 30 sekund na stronę.",
      "1 min: spójrz w okno na odległy punkt i wypij szklankę wody.",
    ],
    quietTip: "Najlepszy wybór w połowie dnia pracy, np. między 12:30 a 14:00.",
  },
];

export const WEEKLY_WORKOUT_PLAN: WeeklyWorkoutDay[] = [
  {
    dayIndex: 0,
    shortName: "Pon",
    dayName: "Poniedziałek",
    type: "strength",
    title: "Siła całego ciała A (cicha, bez sprzętu)",
    durationMin: 25,
    summary:
      "Spokojny trening ogólnorozwojowy w kontrolowanym tempie. Wzmacnia nogi, klatkę i mięśnie głębokie brzucha bez ani jednego podskoku.",
    exercises: [
      {
        id: "mon-1",
        name: "Rozgrzewka: marsz w miejscu + krążenia stawów",
        sets: "1 seria",
        repsOrTime: "4 min",
        restSec: 30,
        target: "Całe ciało",
        quietNote: "Miękkie stawianie stóp, płynne krążenia barków, bioder i nadgarstków.",
        easierSwap: "Spokojny spacer po pokoju + wymachy rąk.",
      },
      {
        id: "mon-2",
        name: "Przysiady kontrolowane (tempo 3-1-1)",
        sets: "3 serie",
        repsOrTime: "12 powtórzeń",
        restSec: 60,
        target: "Nogi i pośladki",
        quietNote: "3 sekundy spokojnie w dół, sekunda pauzy, płynne wstanie.",
        easierSwap: "Przysiad z dotknięciem siedziska krzesła.",
      },
      {
        id: "mon-3",
        name: "Pompki klasyczne lub na podwyższeniu",
        sets: "3 serie",
        repsOrTime: "8–12 powtórzeń",
        restSec: 60,
        target: "Klatka, barki, triceps",
        quietNote: "Łokcie pod kątem ok. 45° od tułowia, napięty brzuch i pośladki.",
        easierSwap: "Pompki z dłońmi na stabilnym blacie stołu lub kanapie.",
      },
      {
        id: "mon-4",
        name: "Zakroki w tył naprzemienne",
        sets: "3 serie",
        repsOrTime: "10 na nogę",
        restSec: 60,
        target: "Uda i stabilizacja bioder",
        quietNote: "Krok w tył odciąża kolana i nie generuje hałasu przy lądowaniu.",
        easierSwap: "Krótszy zakres ruchu z lekkim podparciem dłonią o ścianę.",
      },
      {
        id: "mon-5",
        name: "Martwy robak (Dead Bug) na macie",
        sets: "3 serie",
        repsOrTime: "10 na stronę",
        restSec: 45,
        target: "Core i ochrona lędźwi",
        quietNote: "Dolne plecy przyklejone do maty, powolny wydech przy prostowaniu nogi.",
        easierSwap: "Opuszczanie samej pięty z ugiętym kolanem.",
      },
      {
        id: "mon-6",
        name: "Cichy marsz z wysokim unoszeniem kolan",
        sets: "3 serie",
        repsOrTime: "45 sekund",
        restSec: 30,
        target: "Lekkie cardio",
        quietNote: "Dynamiczne tempo bez odrywania obu stóp naraz — zero hałasu.",
        easierSwap: "Żwawy marsz w miejscu z pracą ramion.",
      },
    ],
  },
  {
    dayIndex: 1,
    shortName: "Wt",
    dayName: "Wtorek",
    type: "recovery",
    title: "Aktywna regeneracja + mobilność pleców",
    durationMin: 15,
    summary:
      "Dzień bez ciężkiego treningu siłowego. Skupiamy się na krokach (spacer lub marsz w domu) oraz 10-minutowej uldze dla kręgosłupa.",
    exercises: [
      {
        id: "tue-1",
        name: "Spokojny spacer (na zewnątrz lub po mieszkaniu)",
        sets: "1 sesja",
        repsOrTime: "20–30 min",
        restSec: 0,
        target: "Spalanie i głowa",
        quietNote: "Najlepszy sposób na łagodne zwiększenie dziennego wydatku energii.",
        easierSwap: "2 × 10 min marszu po mieszkaniu w przerwach w pracy.",
      },
      {
        id: "tue-2",
        name: "Koci grzbiet + pozycja dziecka",
        sets: "2 serie",
        repsOrTime: "10 powtórzeń",
        restSec: 30,
        target: "Kręgosłup",
        quietNote: "Płynny ruch w rytmie spokojnego oddechu.",
        easierSwap: "Koci grzbiet na stojąco z dłońmi na udach.",
      },
      {
        id: "tue-3",
        name: "Rozciąganie zginaczy bioder w klęku",
        sets: "2 serie",
        repsOrTime: "40 s na stronę",
        restSec: 20,
        target: "Biodra",
        quietNote: "Podłóż pod kolano złożony ręcznik dla wygody.",
        easierSwap: "Wysoki wykrok na stojąco przy krześle.",
      },
    ],
  },
  {
    dayIndex: 2,
    shortName: "Śr",
    dayName: "Środa",
    type: "cardio",
    title: "Ciche cardio i spalanie (bez skakania)",
    durationMin: 24,
    summary:
      "Płynny obwód podnoszący tętno w strefie spalania tkanki tłuszczowej. Całkowicie cichy dla podłogi i łagodny dla kolan.",
    exercises: [
      {
        id: "wed-1",
        name: "Marsz bokserski w miejscu (ciche ciosy w przód)",
        sets: "3 serie",
        repsOrTime: "60 sekund",
        restSec: 30,
        target: "Cardio i barki",
        quietNote: "Rytmiczny krok bez skoku, lekkie skręty tułowia.",
        easierSwap: "Sama praca ramion w lekkim rozkroku.",
      },
      {
        id: "wed-2",
        name: "Przysiad + naprzemienne kolano do łokcia",
        sets: "3 serie",
        repsOrTime: "14 powtórzeń",
        restSec: 45,
        target: "Nogi, brzuch i tętno",
        quietNote: "Płynne przejście bez szarpania kręgosłupa.",
        easierSwap: "Płytszy przysiad + samo uniesienie kolana.",
      },
      {
        id: "wed-3",
        name: "Powolny wspinacz (Slow Mountain Climbers)",
        sets: "3 serie",
        repsOrTime: "12 na stronę",
        restSec: 45,
        target: "Brzuch i ramiona",
        quietNote: "Przyciągaj kolano pod klatkę spokojnie i bezszelestnie.",
        easierSwap: "Wersja z dłońmi opartymi na stabilnym krześle lub blacie.",
      },
      {
        id: "wed-4",
        name: "Unoszenie bioder w leżeniu (Glute Bridge)",
        sets: "3 serie",
        repsOrTime: "15 powtórzeń",
        restSec: 45,
        target: "Pośladki i tył uda",
        quietNote: "Zatrzymaj ruch na górze na 2 sekundy, mocno spinając pośladki.",
        easierSwap: "12 powtórzeń w spokojniejszym tempie.",
      },
      {
        id: "wed-5",
        name: "Step-touch na boki z pracą rąk (cichy pajacyk)",
        sets: "3 serie",
        repsOrTime: "60 sekund",
        restSec: 30,
        target: "Cardio bez skakania",
        quietNote: "Krok w bok + uniesienie rąk nad głowę, jedna stopa zawsze na ziemi.",
        easierSwap: "Mniejszy krok w bok, ręce unoszone do wysokości barków.",
      },
      {
        id: "wed-6",
        name: "Deska klasyczna (Plank)",
        sets: "3 serie",
        repsOrTime: "30–40 sekund",
        restSec: 40,
        target: "Stabilizacja kręgosłupa",
        quietNote: "Nie zapadaj się w lędźwiach, oddychaj spokojnie nosem.",
        easierSwap: "Deska z oparciem na kolanach lub przedramionach o kanapę.",
      },
    ],
  },
  {
    dayIndex: 3,
    shortName: "Czw",
    dayName: "Czwartek",
    type: "recovery",
    title: "Luźniejszy dzień: kroki i odciążenie karku",
    durationMin: 15,
    summary:
      "Dzień regeneracji mięśniowej po środowym cardio. Zadbaj o mikroprzerwy co 45–60 min oraz rozluźnienie obręczy barkowej.",
    exercises: [
      {
        id: "thu-1",
        name: "Seria na kark i otwarcie klatki piersiowej",
        sets: "2 serie",
        repsOrTime: "5 min",
        restSec: 30,
        target: "Kark i barki",
        quietNote: "Cofanie brody, otwieranie klatki w futrynie i ściąganie łopatek.",
        easierSwap: "Krótsza wersja 3-minutowa na krześle.",
      },
      {
        id: "thu-2",
        name: "Spacer regeneracyjny po pracy",
        sets: "1 sesja",
        repsOrTime: "25–30 min",
        restSec: 0,
        target: "Głowa, oczy i kroki",
        quietNote: "Patrzenie w dal na zewnątrz fantastycznie resetuje wzrok po monitorze.",
        easierSwap: "15 minut spokojnego marszu wokół bloku.",
      },
    ],
  },
  {
    dayIndex: 4,
    shortName: "Pt",
    dayName: "Piątek",
    type: "strength",
    title: "Siła całego ciała B + zdrowe plecy",
    durationMin: 28,
    summary:
      "Wzmocnienie taśmy tylnej (plecy, pośladki), nóg i stabilizacji. Idealna przeciwwaga dla 40 godzin siedzenia w tygodniu.",
    exercises: [
      {
        id: "fri-1",
        name: "Rozgrzewka: mobilizacja bioder i barków",
        sets: "1 seria",
        repsOrTime: "4 min",
        restSec: 30,
        target: "Stawy i krążenie",
        quietNote: "Krążenia bioder, otwarcia ramion, 10 lekkich półprzysiadów.",
        easierSwap: "Spokojny marsz w miejscu przez 3 minuty.",
      },
      {
        id: "fri-2",
        name: "Przysiad szeroki (Sumo) z pauzą na dole",
        sets: "3 serie",
        repsOrTime: "12 powtórzeń",
        restSec: 60,
        target: "Wewnętrzna strona ud i pośladki",
        quietNote: "Stopy lekko na zewnątrz, kolana w linii palców, 2 sekundy pauzy.",
        easierSwap: "Płytszy przysiad z oparciem dłoni o oparcie krzesła.",
      },
      {
        id: "fri-3",
        name: "Superman na macie (lub „pływanie” ramionami)",
        sets: "3 serie",
        repsOrTime: "12 powtórzeń",
        restSec: 45,
        target: "Prostowniki grzbietu i łopatki",
        quietNote: "Wzrok skierowany w podłogę — nie zadzieraj głowy do góry.",
        easierSwap: "Unoszenie samej klatki i rąk, stopy zostają na podłodze.",
      },
      {
        id: "fri-4",
        name: "Pompki z wolnym opuszczaniem (3 sekundy w dół)",
        sets: "3 serie",
        repsOrTime: "8–10 powtórzeń",
        restSec: 60,
        target: "Klatka i ramiona",
        quietNote: "Wolna faza opuszczania daje świetny bodziec bez sprzętu.",
        easierSwap: "Pompki na kolanach lub na blacie biurka.",
      },
      {
        id: "fri-5",
        name: "Ptak-Pies (Bird-Dog) w klęku podpartym",
        sets: "3 serie",
        repsOrTime: "10 na stronę",
        restSec: 45,
        target: "Plecy i stabilizacja głębokich mięśni",
        quietNote: "Wyciągaj przeciwną rękę i nogę w dal, nie wyginaj lędźwi.",
        easierSwap: "Prostowanie samej nogi z zachowaniem stabilnej miednicy.",
      },
      {
        id: "fri-6",
        name: "Ciche burpee bez skakania (step-back)",
        sets: "3 serie",
        repsOrTime: "8 powtórzeń",
        restSec: 60,
        target: "Całe ciało i spalanie",
        quietNote: "Zejdź do przysiadu, odstaw jedną i drugą nogę w tył do deski, wróć krokiem i wstań z uniesieniem rąk.",
        easierSwap: "Wersja z dłońmi opartymi na stabilnym siedzisku kanapy.",
      },
    ],
  },
  {
    dayIndex: 5,
    shortName: "Sob",
    dayName: "Sobota",
    type: "cardio",
    title: "Weekendowy obwód domowy lub szybki marsz",
    durationMin: 22,
    summary:
      "Wybierz 35–45 minut żwawego spaceru na świeżym powietrzu albo ten 20-minutowy, cichy obwód w domu.",
    exercises: [
      {
        id: "sat-1",
        name: "Żwawy marsz w miejscu lub krok bokserski",
        sets: "3 serie",
        repsOrTime: "60 sekund",
        restSec: 30,
        target: "Cardio",
        quietNote: "Spokojny, równy oddech — tempo pozwalające rozmawiać krótkimi zdaniami.",
        easierSwap: "35 minut spaceru na zewnątrz zamiast całego obwodu.",
      },
      {
        id: "sat-2",
        name: "Przysiady + wznosy ramion nad głowę",
        sets: "3 serie",
        repsOrTime: "12 powtórzeń",
        restSec: 45,
        target: "Nogi i obręcz barkowa",
        quietNote: "Otwiera klatkę piersiową i angażuje więcej mięśni naraz.",
        easierSwap: "Przysiady z rękami na biodrach.",
      },
      {
        id: "sat-3",
        name: "Mostek pośladkowy z marszem (naprzemienne unoszenie stóp)",
        sets: "3 serie",
        repsOrTime: "12 na stronę",
        restSec: 45,
        target: "Pośladki i tył uda",
        quietNote: "Biodra pozostają nieruchomo na jednej wysokości.",
        easierSwap: "Klasyczny mostek pośladkowy bez odrywania stóp.",
      },
      {
        id: "sat-4",
        name: "Deska bokiem (na kolanach lub stopach)",
        sets: "2 serie",
        repsOrTime: "25–30 s na stronę",
        restSec: 30,
        target: "Mięśnie skośne i kręgosłup",
        quietNote: "Łokieć dokładnie pod barkiem, ciało w jednej linii.",
        easierSwap: "Deska bokiem z dolnym kolanem opartym na macie.",
      },
    ],
  },
  {
    dayIndex: 6,
    shortName: "Nd",
    dayName: "Niedziela",
    type: "recovery",
    title: "Odpoczynek, ważenie kontrolne i rozciąganie",
    durationMin: 15,
    summary:
      "Dzień pełnej regeneracji. Zapisz poranną wagę w zakładce Postępy, zaplanuj prosty jadłospis na tydzień i rozciągnij ciało.",
    exercises: [
      {
        id: "sun-1",
        name: "Spokojna sesja mobilności całego ciała",
        sets: "1 sesja",
        repsOrTime: "12–15 min",
        restSec: 0,
        target: "Regeneracja",
        quietNote: "Pozycja dziecka, skręty w leżeniu na plecach, rozciąganie łydek i klatki.",
        easierSwap: "10 minut spokojnego spaceru bez telefonu w ręku.",
      },
    ],
  },
];

export const BACK_AND_POSTURE_EXERCISES: BackExercise[] = [
  {
    id: "back-cat-cow",
    name: "Koci grzbiet (Cat-Cow)",
    area: "Kręgosłup",
    duration: "90 sekund · 10 powolnych cykli",
    instructions: [
      "Ustaw się w klęku podpartym: dłonie pod barkami, kolana pod biodrami.",
      "Na wdechu delikatnie opuść brzuch i unieś mostek (bez przeprostu w szyi).",
      "Na wydechu zaokrąglij całe plecy, schowaj głowę między ramiona i podwiń miednicę.",
    ],
    benefit: "Nawilża krążki międzykręgowe i usuwa sztywność po wielu godzinach w bezruchu.",
  },
  {
    id: "back-open-book",
    name: "Otwieranie książki (rotacja piersiowa)",
    area: "Kręgosłup",
    duration: "2 minuty · 8 powtórzeń na stronę",
    instructions: [
      "Połóż się na boku z kolanami zgiętymi pod kątem 90° i ramionami wyciągniętymi przed siebie.",
      "Na wydechu otwórz górne ramię łukiem w stronę podłogi za plecami, wodząc wzrokiem za dłonią.",
      "Kolana zostają razem przy podłodze — ruch zachodzi w odcinku piersiowym.",
    ],
    benefit: "Rozluźnia spiętą górę pleców i przeciwdziała zaokrąglonym barkom przy biurku.",
  },
  {
    id: "back-hip-flexor",
    name: "Rozciąganie zginaczy bioder w klęku",
    area: "Biodra",
    duration: "2 minuty · 45 sekund na stronę",
    instructions: [
      "Uklęknij na jednym kolanie (podłóż matę lub ręcznik), druga stopa z przodu.",
      "Napnij pośladek nogi zakrocznej i lekko podwiń miednicę pod siebie.",
      "Przesuń biodra minimalnie w przód, aż poczujesz przyjemne ciągnięcie z przodu pachwiny.",
    ],
    benefit: "Siedzenie skraca zginacze bioder, co ciągnie odcinek lędźwiowy. To najważniejsze rozciąganie biurowe.",
  },
  {
    id: "back-glute-bridge",
    name: "Mostek pośladkowy (aktywacja pośladków)",
    area: "Biodra",
    duration: "2 minuty · 2 × 12 powtórzeń",
    instructions: [
      "Połóż się na plecach, ugnij kolana, stopy postaw na szerokość bioder.",
      "Wyciśnij biodra w górę z pięt, zatrzymując ruch w linii kolana–biodra–barki.",
      "Przytrzymaj 2 sekundy z napiętymi pośladkami i powoli opuść kręg po kręgu.",
    ],
    benefit: "Wybudza „uśpione” od siedzenia pośladki, odciążając dolny odcinek pleców.",
  },
  {
    id: "back-chin-tucks",
    name: "Cofanie brody (Chin Tucks przy ścianie)",
    area: "Kark i barki",
    duration: "90 sekund · 10 × 5 sekund",
    instructions: [
      "Stań tyłem przy ścianie — pięty, pośladki i łopatki oparte.",
      "Bez pochylania głowy w dół, cofnij poziomo brodę w stronę ściany (wydłużając tył szyi).",
      "Utrzymaj 5 sekund, rozluźnij i powtórz spokojnie.",
    ],
    benefit: "Koryguje wysuniętą do monitora głowę i zmniejsza napięciowe bóle karku.",
  },
  {
    id: "back-child-pose",
    name: "Pozycja dziecka z głębokim oddechem",
    area: "Kręgosłup",
    duration: "2 minuty · spokojny oddech",
    instructions: [
      "Usiądź pośladkami na piętach, kolana lekko szerzej niż biodra.",
      "Wyciągnij dłonie daleko przed siebie po macie i oprzyj czoło (lub połóż pod nim dłonie).",
      "Weź 8 długich wdechów, kierując powietrze w stronę dolnych żeber i pleców.",
    ],
    benefit: "Natychmiastowa dekompresja kręgosłupa i wyciszenie układu nerwowego po pracy.",
  },
];

export const ERGONOMIC_CHECKLIST: ErgonomicItem[] = [
  {
    id: "ergo-monitor-height",
    category: "Monitor",
    label: "Górna krawędź monitora na linii oczu",
    detail: "Gdy siedzisz prosto, patrzysz prosto przed siebie na górną 1/3 ekranu — bez pochylania karku.",
  },
  {
    id: "ergo-monitor-distance",
    category: "Monitor",
    label: "Odległość ekranu 50–70 cm (wyciągnięte ramię)",
    detail: "Zbyt bliski monitor męczy oczy i powoduje wysuwanie głowy do przodu.",
  },
  {
    id: "ergo-laptop-stand",
    category: "Monitor",
    label: "Zewnętrzna klawiatura lub podstawka pod laptop",
    detail: "Praca na samym laptopie leżącym na blacie wymusza garbienie się przez cały dzień.",
  },
  {
    id: "ergo-feet-flat",
    category: "Krzesło",
    label: "Stopy płasko na podłodze (lub na podnóżku)",
    detail: "Uda równolegle do podłogi, kolana zgięte pod kątem około 90–100°.",
  },
  {
    id: "ergo-lumbar",
    category: "Krzesło",
    label: "Podparcie odcinka lędźwiowego",
    detail: "Dolne plecy opierają się o wyprofilowane oparcie (ewentualnie zwinięty ręcznik lub poduszka).",
  },
  {
    id: "ergo-seat-depth",
    category: "Krzesło",
    label: "3–4 cm luzu między siedziskiem a zgięciem kolan",
    detail: "Krawędź fotela nie może uciskać tyłu kolan — zapewnia to swobodne krążenie w nogach.",
  },
  {
    id: "ergo-elbows",
    category: "Biurko i nawyki",
    label: "Łokcie zgięte pod kątem ~90°, luźne barki",
    detail: "Podłokietniki na poziomie blatu — barki nie mogą być uniesione w stronę uszu.",
  },
  {
    id: "ergo-lighting",
    category: "Biurko i nawyki",
    label: "Okno z boku monitora (brak odbić i olśnień)",
    detail: "Ustawienie biurka bokiem do okna daje najlepsze światło bez mrużenia oczu.",
  },
  {
    id: "ergo-water-desk",
    category: "Biurko i nawyki",
    label: "Brak przekąsek na biurku, woda w zasięgu wzroku",
    detail: "Prosta zmiana otoczenia pomaga bez wysiłku trzymać deficyt kaloryczny i pić więcej wody.",
  },
];

export const EYE_CARE_TIPS: { title: string; category: string; body: string }[] = [
  {
    category: "Zasada 20-20-20",
    title: "Co 20 minut · 20 sekund · 6 metrów w dal",
    body: "Patrzenie z bliska napina mięsień rzęskowy oka. Spojrzenie na odległy punkt (np. drzewa lub budynek za oknem) pozwala mu całkowicie się rozluźnić.",
  },
  {
    category: "Mruganie",
    title: "Pełne mrugnięcia zamiast „półmrugnięć”",
    body: "Przy ekranie częstotliwość mrugania spada z ok. 18 do 5–7 razy na minutę. Co kilka minut zrób 5 świadomych, powolnych domknięć powiek, żeby równomiernie rozprowadzić film łzowy.",
  },
  {
    category: "Oświetlenie",
    title: "Nie pracuj przy samym ekranie po zmroku",
    body: "Włącz wieczorem ciepłą lampkę za lub obok monitora. Duży kontrast między jasnym ekranem a ciemnym pokojem błyskawicznie męczy wzrok.",
  },
  {
    category: "Ekran",
    title: "Jasność monitora dopasowana do pokoju",
    body: "Białe tło strony nie powinno świecić jak lampa, ale też nie wyglądać na brudnoszare. Po 19:00 włącz ciepły filtr barw (Night Light / Tryb nocny).",
  },
  {
    category: "Nawilżenie",
    title: "Nawilżanie od środka i z zewnątrz",
    body: "Suche powietrze z kaloryfera i mała ilość wypitej wody potęgują pieczenie oczu. Trzymaj nawilżenie pokoju ok. 40–55% i miej pod ręką krople nawilżające bez konserwantów.",
  },
];

export const DIET_RULES: { title: string; body: string }[] = [
  {
    title: "Białko w każdym posiłku (ok. 130–150 g dziennie)",
    body: "Białko (skyr, jajka, twaróg, indyk, kurczak, ryby, strączki) daje najdłuższe uczucie sytości przy pracy siedzącej i chroni mięśnie w trakcie odchudzania.",
  },
  {
    title: "Stały rytm 4 prostych posiłków",
    body: "Śniadanie, szybka przekąska białkowo-owocowa przy biurku, konkretny obiad i lekka kolacja eliminują chaotyczne podjadanie wieczorem.",
  },
  {
    title: "Gotowanie raz na 2 dni",
    body: "W pracy zdalnej najłatwiej sięgnąć po szybkie kalorie, gdy obiad nie jest gotowy. Przygotuj podwójną porcję obiadu na dwa dni z rzędu.",
  },
  {
    title: "Zero płynnych kalorii przy biurku",
    body: "Słodkie napoje, soki i duże mleczne kawy z syropem potrafią dodać 300–500 kcal niezauważenie. Bazuj na wodzie, herbacie i czarnej kawie (lub z małą ilością mleka).",
  },
  {
    title: "Pół talerza warzyw do obiadu i kolacji",
    body: "Warzywa zwiększają objętość posiłku przy bardzo małej liczbie kalorii — najadasz się wzrokowo i fizycznie.",
  },
  {
    title: "Realistyczny deficyt, bez głodówek",
    body: "Spokojny deficyt ok. 400–500 kcal dziennie (zwykle ok. 1900–2100 kcal dla mężczyzny pracującego siedząco) daje stabilny spadek 0,4–0,6 kg tygodniowo bez efektu jo-jo.",
  },
];

export const DEFAULT_PRODUCT_SWAPS: ProductSwap[] = [
  {
    original: "Skyr naturalny (150 g)",
    replacement: "Twaróg chudy (120 g) + łyżka jogurtu naturalnego",
    why: "Podobna ilość białka (~18–22 g) i niska kaloryczność, świetna baza na słodko i na słono.",
  },
  {
    original: "Pierś z kurczaka / indyka",
    replacement: "Tofu wędzone, dorsz, tuńczyk w sosie własnym lub polędwiczka wieprzowa",
    why: "Łatwa wymiana białka w obiedzie bez podnoszenia kalorii.",
  },
  {
    original: "Ryż basmati / jaśminowy",
    replacement: "Ziemniaki gotowane (250 g za 50 g ryżu), kasza gryczana lub bulgur",
    why: "Ziemniaki mają jeden z najwyższych indeksów sytości przy mniejszej kaloryczności.",
  },
  {
    original: "Pieczywo pszenne (kajzerki)",
    replacement: "Chleb żytni na zakwasie lub graham",
    why: "Więcej błonnika, stabilniejszy cukier i brak senności po II śniadaniu.",
  },
  {
    original: "Majonez / ciężkie sosy",
    replacement: "Jogurt grecki lekki + musztarda + czosnek + sok z cytryny",
    why: "Oszczędza nawet 200–250 kcal w jednej sałatce lub kanapce.",
  },
  {
    original: "Słodkie batony przy kawie",
    replacement: "Skyr waniliowy + garść borówek lub 2 kostki gorzkiej czekolady + jabłko",
    why: "Zaspokaja ochotę na słodkie przy ułamku kalorii i bez zjazdu energii.",
  },
];

export const DEFAULT_WEEKLY_MEAL_PLAN: GeneratedMealPlan = {
  title: "Prosty jadłospis tygodniowy pod Home Office (ok. 2000 kcal)",
  summary:
    "Szybkie, sycące posiłki z popularnych polskich sklepów. Obiady możesz gotować podwójnie na 2 dni, żeby w środku tygodnia tracić maksymalnie 10–15 minut w kuchni.",
  targetKcal: 2000,
  generatedAt: "Wbudowany plan bazowy",
  source: "offline",
  scope: "week",
  preference: "klasyczna",
  days: [
    {
      dayName: "Poniedziałek",
      totalKcal: 1990,
      proteinGrams: 142,
      meals: [
        {
          slot: "Śniadanie",
          name: "Jajecznica z 3 jaj ze szczypiorkiem + 2 kromki żytniego",
          description:
            "3 jajka smażone na 1 łyżeczce oliwy, garść szpinaku lub pomidorki koktajlowe, 2 kromki chleba żytniego.",
          kcal: 510,
          protein: 28,
          prepMinutes: 8,
        },
        {
          slot: "II śniadanie",
          name: "Skyr naturalny z bananem i płatkami owsianymi",
          description: "1 opakowanie skyru (150 g), pół banana, 2 łyżki płatków owsianych, szczypta cynamonu.",
          kcal: 290,
          protein: 20,
          prepMinutes: 3,
        },
        {
          slot: "Obiad",
          name: "Kurczak z patelni z ziemniakami i surówką (zrób na 2 dni)",
          description:
            "180 g piersi z kurczaka w przyprawach, 250 g gotowanych ziemniaków z koperkiem, duża porcja kiszonej kapusty lub ogórka.",
          kcal: 640,
          protein: 52,
          prepMinutes: 20,
        },
        {
          slot: "Kolacja",
          name: "Kanapki z twarogiem, rzodkiewką i wędliną z indyka",
          description:
            "2 kromki chleba graham, 100 g półtłustego twarogu z jogurtem, 4 plastry chudej piersi z indyka, pół papryki.",
          kcal: 550,
          protein: 42,
          prepMinutes: 6,
        },
      ],
    },
    {
      dayName: "Wtorek",
      totalKcal: 2010,
      proteinGrams: 145,
      meals: [
        {
          slot: "Śniadanie",
          name: "Owsianka białkowa na mleku z borówkami",
          description:
            "50 g płatków owsianych, 200 ml mleka 1,5%, 150 g skyru wymieszanego po ugotowaniu, garść borówek i 10 g orzechów włoskich.",
          kcal: 520,
          protein: 32,
          prepMinutes: 7,
        },
        {
          slot: "II śniadanie",
          name: "Serek wiejski lekki z pomidorem i kromką chleba",
          description: "200 g serka wiejskiego lekkiego, duży pomidor, szczypiorek, pieprz, 1 kromka chleba żytniego.",
          kcal: 310,
          protein: 26,
          prepMinutes: 3,
        },
        {
          slot: "Obiad",
          name: "Kurczak z ziemniakami i brokułem (porcja z poniedziałku)",
          description: "Odgrzana druga porcja kurczaka i ziemniaków + ugotowane różyczki brokułu z łyżeczką oliwy.",
          kcal: 650,
          protein: 52,
          prepMinutes: 8,
        },
        {
          slot: "Kolacja",
          name: "Szybka tortilla pełnoziarnista z tuńczykiem i warzywami",
          description:
            "1 pełnoziarnisty placek, puszka tuńczyka w sosie własnym, łyżka jogurtu greckiego, sałata, ogórek i kukurydza.",
          kcal: 530,
          protein: 35,
          prepMinutes: 7,
        },
      ],
    },
    {
      dayName: "Środa",
      totalKcal: 1980,
      proteinGrams: 138,
      meals: [
        {
          slot: "Śniadanie",
          name: "Szakszuka z 3 jaj z pomidorami z puszki",
          description: "3 jajka ścięte w sosie z pół puszki pomidorów krojonych z czosnkiem i bazylią + 2 kromki pieczywa żytniego.",
          kcal: 510,
          protein: 28,
          prepMinutes: 12,
        },
        {
          slot: "II śniadanie",
          name: "Jabłko + garść migdałów + kefir",
          description: "1 średnie jabłko, 15 g migdałów, szklanka kefiru naturalnego (250 ml).",
          kcal: 300,
          protein: 13,
          prepMinutes: 2,
        },
        {
          slot: "Obiad",
          name: "Szybkie spaghetti z indykiem i sosem pomidorowym (na 2 dni)",
          description:
            "75 g makaronu pełnoziarnistego (przed ugotowaniem), 150 g mielonego z indyka, passata pomidorowa, cukinia, bazylia.",
          kcal: 660,
          protein: 48,
          prepMinutes: 20,
        },
        {
          slot: "Kolacja",
          name: "Sałatka z mozzarellą light, jajkiem i pieczywem",
          description: "Kulka mozzarelli light (125 g), 1 jajko na twardo, rukola, pomidory, łyżeczka oliwy, 1 kromka chleba.",
          kcal: 510,
          protein: 49,
          prepMinutes: 8,
        },
      ],
    },
    {
      dayName: "Czwartek",
      totalKcal: 2020,
      proteinGrams: 140,
      meals: [
        {
          slot: "Śniadanie",
          name: "Kanapki na ciepło z szynką z indyka i serem light",
          description: "3 kromki chleba graham z patelni/tostera, 4 plastry wędliny drobiowej, 2 plastry sera żółtego light, ogórek kiszony.",
          kcal: 530,
          protein: 35,
          prepMinutes: 6,
        },
        {
          slot: "II śniadanie",
          name: "Skyr waniliowy + garść malin lub mrożonych owoców",
          description: "150 g skyru + 100 g owoców jagodowych + łyżka pestek dyni.",
          kcal: 280,
          protein: 19,
          prepMinutes: 2,
        },
        {
          slot: "Obiad",
          name: "Spaghetti z indykiem i cukinią (porcja ze środy)",
          description: "Odgrzana porcja makaronu z sosem pomidorowym + posypka z 1 łyżeczki parmezanu.",
          kcal: 680,
          protein: 49,
          prepMinutes: 6,
        },
        {
          slot: "Kolacja",
          name: "Pasta z makreli wędzonej i twarogu z warzywami",
          description: "70 g makreli wędzonej, 100 g twarogu chudego, łyżka jogurtu, ogórek kiszony, 2 kromki żytniego.",
          kcal: 530,
          protein: 37,
          prepMinutes: 6,
        },
      ],
    },
    {
      dayName: "Piątek",
      totalKcal: 1970,
      proteinGrams: 141,
      meals: [
        {
          slot: "Śniadanie",
          name: "Omlet z 3 jaj na słono z warzywami",
          description: "3 jajka, garść szpinaku, pół papryki, 2 łyżki tartej mozzarelli light, 1 kromka pieczywa.",
          kcal: 490,
          protein: 33,
          prepMinutes: 10,
        },
        {
          slot: "II śniadanie",
          name: "Koktajl biurowy na 2 minuty",
          description: "250 ml maślanki lub kefiru, 100 g skyru, pół banana, garść szpinaku lub borówek.",
          kcal: 300,
          protein: 23,
          prepMinutes: 3,
        },
        {
          slot: "Obiad",
          name: "Dorsz z piekarnika (lub patelni) z kaszą gryczaną",
          description: "200 g fileta z dorsza z cytryną i ziołami, 60 g kaszy gryczanej (woreczek/luzem), miska mieszanki warzyw na parze.",
          kcal: 620,
          protein: 49,
          prepMinutes: 20,
        },
        {
          slot: "Kolacja",
          name: "Ciepła miska: jajka sadzone na fasolce w sosie pomidorowym",
          description: "2 jajka, pół puszki czerwonej fasoli w pomidorach, cebulka, 1 kromka chleba żytniego.",
          kcal: 560,
          protein: 36,
          prepMinutes: 10,
        },
      ],
    },
    {
      dayName: "Sobota",
      totalKcal: 2040,
      proteinGrams: 136,
      meals: [
        {
          slot: "Śniadanie",
          name: "Twarożek weekendowy na słodko lub słono + 2 bułki grahamki",
          description: "180 g twarogu półtłustego z jogurtem, rzodkiewką i szczypiorkiem, 2 małe grahamki.",
          kcal: 560,
          protein: 40,
          prepMinutes: 5,
        },
        {
          slot: "II śniadanie",
          name: "Gruszka + jogurt wysokobiałkowy",
          description: "1 duża gruszka i 1 opakowanie jogurtu proteinowego / skyru.",
          kcal: 270,
          protein: 20,
          prepMinutes: 2,
        },
        {
          slot: "Obiad",
          name: "Gulasz z kurczaka i warzyw z ryżem basmati",
          description: "180 g kurczaka, papryka, pieczarki, cebula, passata, 65 g ryżu basmati, natka pietruszki.",
          kcal: 670,
          protein: 48,
          prepMinutes: 22,
        },
        {
          slot: "Kolacja",
          name: "Sałatka grecka z kurczakiem lub fetą light",
          description: "Ogórek, pomidor, oliwki (8 szt.), 100 g sera typu feta light, cebula czerwona, łyżeczka oliwy, 1 kromka pieczywa.",
          kcal: 540,
          protein: 28,
          prepMinutes: 8,
        },
      ],
    },
    {
      dayName: "Niedziela",
      totalKcal: 1995,
      proteinGrams: 135,
      meals: [
        {
          slot: "Śniadanie",
          name: "Jajka na miękko (3 szt.) + awokado + żytnie pieczywo",
          description: "3 jajka na miękko, 1/3 awokado z cytryną i solą, 2 kromki chleba żytniego, pomidor.",
          kcal: 540,
          protein: 26,
          prepMinutes: 10,
        },
        {
          slot: "II śniadanie",
          name: "Szybki deser: skyr z gorzką czekoladą i owocami",
          description: "150 g skyru naturalnego, 2 kostki startej gorzkiej czekolady 70%, garść owoców sezonowych.",
          kcal: 285,
          protein: 19,
          prepMinutes: 3,
        },
        {
          slot: "Obiad",
          name: "Pieczona pierś z indyka z ziemniakami i mizerią na jogurcie",
          description: "180 g indyka w ziołach, 250 g pieczonych ziemniaków, ogórek zielony z jogurtem naturalnym i koperkiem.",
          kcal: 640,
          protein: 52,
          prepMinutes: 25,
        },
        {
          slot: "Kolacja",
          name: "Lekka zupa krem z pomidorów z grzankami i mozzarellą",
          description: "Domowy krem z passaty/pomidorów z bazylią, 80 g mozzarelli light, grzanki z 2 kromek graham.",
          kcal: 530,
          protein: 38,
          prepMinutes: 15,
        },
      ],
    },
  ],
  shoppingList: [
    {
      category: "Nabiał i jaja",
      items: [
        "Jajka (18–20 szt.)",
        "Skyr naturalny lub waniliowy (6 szt.)",
        "Twaróg chudy lub półtłusty (2 kostki po 250 g)",
        "Serek wiejski lekki (1 szt.)",
        "Mozzarella light (2 kulki) + ser typu feta light (1 szt.)",
        "Jogurt naturalny duży (400 g) + kefir (2 szt.) + mleko 1,5% (1 l)",
      ],
    },
    {
      category: "Mięso i ryby",
      items: [
        "Pierś z kurczaka (600 g)",
        "Pierś z indyka (400 g) + mięso mielone z indyka (300 g)",
        "Wędlina drobiowa o dobrym składzie (150 g)",
        "Filet z dorsza (200 g)",
        "Tuńczyk w sosie własnym (1 puszka) + makrela wędzona (1 mała)",
      ],
    },
    {
      category: "Warzywa i owoce",
      items: [
        "Ziemniaki (1 kg)",
        "Pomidory, ogórki zielone i kiszone, 2 papryki, rzodkiewka, szczypiorek",
        "Szpinak baby, rukola, 1 cukinia, 1 brokuł, pieczarki (250 g), kapusta kiszona",
        "Banany (2 szt.), jabłka (2 szt.), gruszka, borówki / owoce mrożone, cytryna, 1 awokado",
      ],
    },
    {
      category: "Pieczywo i produkty suche",
      items: [
        "Chleb żytni na zakwasie i/lub graham (2 bochenki w tygodniu)",
        "Tortilla pełnoziarnista (1 opakowanie)",
        "Płatki owsiane, makaron pełnoziarnisty, kasza gryczana, ryż basmati",
        "Passata pomidorowa (2 butelki), pomidory krojone (1 puszka), fasola czerwona (1 puszka)",
        "Oliwa z oliwek, migdały / orzechy włoskie, gorzka czekolada 70%",
      ],
    },
  ],
  swaps: DEFAULT_PRODUCT_SWAPS,
};

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getPolishDayIndex(date = new Date()): number {
  // JS: 0 = Sunday, 1 = Monday ... -> 0 = Monday ... 6 = Sunday
  return (date.getDay() + 6) % 7;
}

export function formatPolishDate(isoDate: string): string {
  const parts = isoDate.split("-").map(Number);
  if (parts.length !== 3) return isoDate;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export function formatShortPolishDate(isoDate: string): string {
  const parts = isoDate.split("-").map(Number);
  if (parts.length !== 3) return isoDate;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
  });
}
