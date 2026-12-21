import type { SiteContent } from '../i18n/types';

const pl: SiteContent = {
  META: {
    TITLE: "SysFormers — Automatyzacja AI dla firm | Szybko, bez korporacyjnych procesów",
  },

  LANGUAGE_SWITCH: {
    TARGET_CODE: "EN",
    LABEL: "Switch to English",
  },

  CONTACT: {
    email: "contact@sysformer.com",
    phone: "+48 789 794 353",
    phoneLink: "tel:+48789794353",
    emailLink: "mailto:contact@sysformer.com",
    address: "Kraków, Polska",
    linkedin: "https://www.linkedin.com/company/sysflow-one",
  },

  TEAM_MEMBERS: [
    {
      name: "Michał Kurdziel",
      role: "CEO & Founder",
      image: `${import.meta.env.BASE_URL}image/team/kurdziel.webp`,
      bio: "Założyciel SysFormers, ponad 20 lat w IT – od programisty do CEO. Wyznacza kierunek architektury i przekłada procesy biznesowe klientów na projekty automatyzacji.",
      more: "Prowadzi szkolenia i warsztaty z AI dla zarządów i zespołów. U klientów kieruje pracą zespołów IT: roadmapa, priorytety, standaryzacja hostingu i monitoringu. Zależy mu, żeby klient po wdrożeniu był samodzielny, a nie uzależniony od dostawcy.",
    },
    {
      name: "Ricardo Ribeiro",
      role: "Automation Manager",
      image: `${import.meta.env.BASE_URL}image/team/ribeiro.webp`,
      bio: "Prowadzi wdrożenia automatyzacji i agentów AI od zebrania wymagań do produkcji. Buduje agentów głosowych, mailowych i helpdeskowych.",
      more: "Automatyzuje procesy finansowe, księgowe i prawne, tworzy raporty i dashboardy dla działów biznesowych. Zaczyna od rozmów z zespołem klienta: szuka szybkich wygranych i szacuje, ile czasu da się odzyskać. Testuje nowe modele i narzędzia, zanim trafią do projektów.",
    },
    {
      name: "Mateusz Król",
      role: "Automation Specialist",
      image: `${import.meta.env.BASE_URL}image/team/mateusz.webp`,
      bio: "Buduje aplikacje webowe, które zastępują ręczną pracę na danych. Zbiera wymagania od użytkowników biznesowych i pokazuje postępy na demo.",
      more: "Zbudował m.in. aplikację do automatycznych rankingów i konkursów sprzedażowych dla działu marketingu, która zastępuje ręczne składanie grafik z danych BI.",
    },
    {
      name: "Łukasz Corn",
      role: "Senior DevSecOps",
      image: `${import.meta.env.BASE_URL}image/team/lukasz.webp`,
      bio: "Projektuje infrastrukturę chmurową i jej zabezpieczenia: GCP, Kubernetes, odizolowane środowiska dev, stage i prod.",
      more: "Buduje infrastrukturę jako kod (OpenTofu/Terraform, GitOps z Argo CD), prowadzi audyty bezpieczeństwa oraz stawia centralne logowanie i metryki. Wspiera migracje starszych systemów na klaster i projektuje lokalną infrastrukturę pod modele AI.",
    },
    {
      name: "Artur Spychalla",
      role: "DevOps",
      image: `${import.meta.env.BASE_URL}image/team/artur.webp`,
      bio: "Odpowiada za monitoring i wdrożenia na Kubernetes. Wdraża stack observability: Grafana, Loki, Prometheus i tracing.",
      more: "Pomaga zespołom developerskim przy konteneryzacji i pierwszych wdrożeniach produkcyjnych, zbiera logi także z aplikacji działających poza klastrem. Dba o kontrolę dostępu do aplikacji, backupy i dokumentację po wdrożeniu.",
    },
  ],

  TRAINING_FEATURES: [
    "Osobne sesje dla działów – przykłady z pracy prawników, księgowości, zespołów operacyjnych czy IT",
    "Pokazy na Waszych systemach – poczta, dokumenty, CRM i system zgłoszeń zamiast slajdów",
    "Krótka sesja zakończona 2–3 zadaniami do wdrożenia od razu",
    "Gotowe materiały – instrukcje, szablony i podsumowanie spotkania",
    "Bezpieczeństwo od pierwszej minuty – człowiek zatwierdza każdą akcję AI",
    "Ciąg dalszy – warsztaty wdrożeniowe i automatyzacje budowane razem z zespołem",
  ],

  AGENDA_ITEMS: [
    {
      number: "01",
      title: "Po co AI w pracy",
      description:
        "Wyrównujemy poziom zespołu i pokazujemy, co AI potrafi poza czatem: pracę na danych, plikach i systemach firmy.",
    },
    {
      number: "02",
      title: "Konfiguracja i własny profil",
      description:
        "Ustawiamy aplikację, skrót szybkiego wywołania i stały kontekst o roli i zadaniach, żeby nie powtarzać go w każdym poleceniu.",
    },
    {
      number: "03",
      title: "Połączenie z narzędziami firmy",
      description:
        "Podłączamy pocztę, kalendarz, dokumenty i system zgłoszeń, a potem pytamy o status spraw z wielu źródeł naraz.",
    },
    {
      number: "04",
      title: "Modele i kontrola człowieka",
      description:
        "Dobieramy model do zadania i ustawiamy ręczne zatwierdzanie akcji. Nic nie wychodzi do ludzi bez przeczytania.",
    },
    {
      number: "05",
      title: "Dashboardy, raporty, dokumenty",
      description:
        "Z danych zespołu budujemy dashboard lub raport i udostępniamy go w organizacji.",
    },
    {
      number: "06",
      title: "Procedury i zadania cykliczne",
      description:
        "Powtarzalne czynności zamieniamy w zapisane procedury, poranne briefingi i tygodniowe przeglądy, które robią się same.",
    },
    {
      number: "07",
      title: "Bezpieczeństwo i dane wrażliwe",
      description:
        "Praca z CRM-em i portalami bez integracji, zasady udostępniania, dane wrażliwe i weryfikacja wyników AI.",
    },
    {
      number: "08",
      title: "Kontekst w plikach",
      description:
        "Moduł dla zespołów technicznych: żywy kontekst projektu w plikach, połączony z notatkami, pocztą i transkryptami spotkań.",
    },
    {
      number: "09",
      title: "Skróty i automatyzacja komputera",
      description:
        "Moduł dodatkowy: launcher, globalne skróty, menedżer schowka i OCR, które oszczędzają sekundy przy każdej czynności.",
    },
  ],

  PROCESS_STEPS: [
    {
      title: "Audyt i Analiza",
      description:
        "Diagnozujemy obecne systemy, identyfikujemy procesy do automatyzacji i ustalamy priorytety według najlepszego zwrotu z inwestycji.",
    },
    {
      title: "Migracja Danych",
      description:
        "Transfer danych z istniejących systemów zunifikowanej platformy - tworzymy źródło prawdy dla danych w Twojej firmie.",
    },
    {
      title: "Automatyzacja Procesów",
      description:
        "Implementacja automatyzacji według priorytetów – zaczynamy od działań przynoszących największą wartość dodaną.",
    },
    {
      title: "Iteracyjne Doskonalenie",
      description:
        "Ciągłe udoskonalanie systemu na podstawie feedbacku, aż osiągnie pełną funkcjonalność odpowiadającą potrzebom firmy.",
    },
    {
      title: "Transfer Wiedzy",
      description:
        "Szkolimy zespół, tłumaczymy mechanizmy działania – zyskujecie autonomię w rozwoju systemu.",
    },
  ],

  AUTOMATION_AREAS: [
    {
      title: "Finanse i Księgowość",
      description:
        "Automatyczne śledzenie kosztów i przychodów z portfeli krypto, fintechów (Revolut, Wise, Zen). Monitoring wartości majątku w czasie rzeczywistym. Generowanie raportów finansowych bez ręcznej pracy.",
    },
    {
      title: "Zarządzanie HR",
      description:
        "Centralna baza danych pracowników, automatyzacja procesów onboardingowych, śledzenie urlopów i czasu pracy. Wszystkie informacje kadrowe w jednym miejscu.",
    },
    {
      title: "Workflow Dokumentów",
      description:
        "Automatyczny obieg dokumentów, elektroniczne obiegi zatwierdzania, inteligentne archiwizowanie. Koniec z gubionymi dokumentami i niejasnym statusem spraw.",
    },
    {
      title: "Raportowanie i Analityka",
      description:
        "Wizualizacja kluczowych metryk biznesowych, automatyczne dashboardy, alerty o istotnych zdarzeniach. Podejmuj decyzje w oparciu o aktualne dane.",
    },
    {
      title: "Procesy Sprzedażowe oraz marketingowe",
      description:
        "Automatyzacja działań sprzedażowych, integracja CRM z innymi systemami, śledzenie leadów i konwersji. Maksymalizuj efektywność zespołu sprzedaży.",
    },
    {
      title: "Integracje Custom",
      description:
        "Każda firma jest inna – możemy zautomatyzować praktycznie każdy powtarzalny proces w Twojej organizacji. Zapytaj o możliwości!",
    },
  ],

  WHY_CHOOSE_ITEMS: [
    {
      title: "Praktyczne doświadczenie",
      description: "wdrażamy działające systemy, które ułatwiają życie",
    },
    {
      title: "Edukacja",
      description: "nie tylko wdrażamy, ale uczymy",
    },
    {
      title: "Najnowsze technologie",
      description: "AI, Low-Code/No-Code",
    },
    {
      title: "Iteracyjne podejście",
      description: "system rośnie razem z firmą",
    },
  ],

  TESTIMONIALS: [
    {
      content: 'Serdecznie polecam współpracę z Sysformer. Praca z zespołem przebiega w bardzo dobrej, partnerskiej atmosferze, przy jednoczesnym zachowaniu wysokiego poziomu profesjonalizmu. Dużą wartością jest ich podejście nastawione na realne potrzeby organizacji, skupienie na porządkowaniu i upraszczaniu procesów, a nie narzucaniu jednego „gotowego" rozwiązania. Dzięki wdrożonym automatyzacjom i rozwiązaniom opartym o AI udało nam się usprawnić wiele kluczowych obszarów operacyjnych, finansowych i biznesowych w Cookie3.',
      author: "Wojtek Mrówka",
      role: "Chief Operating Officer",
      company: "Cookie3",
      image: `${import.meta.env.BASE_URL}image/goryla-wojtek-mrowka.jpeg`,
    },
    {
      content: "Chciałbym podziękować za możliwość współpracy z wami. Macie ogromną wiedzę, za co niesamowicie was podziwiam. To jak wszystko potraficie ogarnąć i zautomatyzować to jest szok! Naprawdę doceniam, że mieliście cierpliwość i tłumaczyliście wszystko tak, żebyśmy jak najwięcej rozumieli sami i mogli rozwijać te systemy samodzielnie, przez co zaraziliście mnie trochę automatyzacjami. Mam nadzieję, że w przyszłości będziemy mieli okazję ponownie współpracować!",
      author: "Krystian Czarnecki",
      role: "FP&A Analyst, Cookie3",
      image: `${import.meta.env.BASE_URL}image/krystian-czarnecki-photo.jpeg`,
    },
  ],

  CASE_STUDIES: [
    {
      slug: "columbus-energy",
      // Waiting for the client's sign-off; remove this line to publish
      draft: true,
      client: "Columbus Energy",
      url: "https://columbusenergy.pl/",
      industry: "Energia odnawialna",
      country: "Polska",
      scope: "Automatyzacje procesów, agenci AI, szkolenia, polityka AI, monitoring",
      title: "Dziesiątki automatyzacji i agenci AI, którzy oszczędzają ponad 2000 godzin pracy miesięcznie",
      summary: "Dla Columbus Energy automatyzujemy procesy, wdrażamy agentów AI i szkolimy zespoły — od zarządu po inżynierię. Efekt: ponad 2000 godzin powtarzalnej pracy mniej każdego miesiąca.",
      heroStat: { number: "2000+", label: "godzin pracy oszczędzanych miesięcznie dzięki automatyzacjom i agentom AI" },
      results: [
        { number: "600", label: "godzin miesięcznie oszczędza sama optymalizacja systemów informatycznych" },
        { number: "Dziesiątki", label: "wdrożonych automatyzacji" },
        { number: "90", label: "pracowników pracuje z AI na co dzień" },
        { number: "4", label: "działy po dedykowanych szkoleniach: zarząd, dział prawny, księgowość, IT" },
      ],
      sections: [
        {
          title: "Klient",
          paragraphs: [
            "Columbus Energy to notowana na giełdzie polska spółka energetyczna, działająca w obszarze fotowoltaiki, magazynów energii i zarządzania energią. Zaczęliśmy od automatyzacji procesów. Z czasem współpraca objęła agentów AI, szkolenia dla wszystkich działów i wdrożenie AI w całej organizacji.",
          ],
        },
      ],
      steps: {
        title: "Jak pomagamy",
        items: [
          {
            title: "Automatyzacje procesów",
            description: "Zmapowaliśmy, jak pracuje każdy zespół, i wdrożyliśmy dziesiątki automatyzacji powtarzalnych zadań. Sama optymalizacja systemów informatycznych oszczędza 600 godzin pracy miesięcznie.",
          },
          {
            title: "Agenci AI",
            description: "Wdrożyliśmy agentów AI, którzy przejmują powtarzalne zadania i wspierają zespoły w codziennej pracy.",
          },
          {
            title: "Szkolenia dopasowane do ról",
            description: "Osobne sesje dla zarządu, działu prawnego, księgowości i 17-osobowego zespołu IT (developerzy, PM-owie, QA, inżynierowie danych), każda zbudowana wokół realnej pracy danego zespołu.",
          },
          {
            title: "Jasne zasady",
            description: "Razem z kierownictwem IT napisaliśmy firmową politykę korzystania z AI, więc zespoły wiedzą, do czego i jak mogą go używać.",
          },
          {
            title: "Monitoring",
            description: "Wdrożone automatyzacje i agenci są objęci monitoringiem: wiadomo, że działają, a problemy widać od razu.",
          },
        ],
      },
      outcomes: {
        title: "Efekt",
        items: [
          { lead: "Ponad 2000 godzin pracy oszczędzanych miesięcznie", text: "powtarzalne zadania przejęły dziesiątki automatyzacji i agenci AI" },
          { lead: "AI w codziennej pracy", text: "90 pracowników korzysta z niego na co dzień, od zarządu po inżynierię" },
          { lead: "Samodzielne zespoły", text: "działy przechodzą od szkoleń do własnych codziennych workflowów, zaczynając od księgowości" },
          { lead: "Jasne zasady", text: "polityka korzystania z AI uzgodniona z kierownictwem IT" },
          { lead: "Wdrożony monitoring", text: "automatyzacje i agenci pod stałą kontrolą" },
        ],
        closing: "To samo podejście (automatyzacje, agenci AI, szkolenia dopasowane do ról, jasne zasady, monitoring) stosujemy teraz w innych dużych firmach.",
      },
    },
    {
      slug: "cookie3",
      client: "Cookie3",
      logo: `${import.meta.env.BASE_URL}image/clients/cookie3.svg`,
      url: "https://www.cookie3.com/",
      industry: "Web3 analytics",
      scope: "Finanse, Business Development, dokumentacja",
      title: "Cookie3 — automatyzacja finansów i BD w Web3",
      summary: "Zautomatyzowaliśmy finanse i procesy BD — z 5 systemów do 2, setki godzin oszczędności rocznie.",
      heroStat: { number: "100+", label: "godzin oszczędności / miesiąc" },
      results: [
        { number: "5 → 2", label: "systemów" },
        { number: "100+", label: "godzin oszczędności / miesiąc" },
        { number: "1", label: "źródło prawdy dla danych" },
      ],
      sections: [
        {
          title: "Klient",
          paragraphs: [
            "Cookie3 to platforma Web3 analytics pomagająca projektom blockchain zrozumieć swoich użytkowników.",
          ],
        },
        {
          title: "Wyzwanie",
          paragraphs: [
            "Szybki wzrost oznaczał chaos w procesach — rosnąca dokumentacja, rozproszone systemy, ręczne zadania zjadające czas zespołu.",
          ],
        },
      ],
      outcomes: {
        title: "Co zrobiliśmy",
        items: [
          { text: "Zautomatyzowaliśmy procesy finansowe — od faktur po raportowanie" },
          { text: "Usprawniliśmy workflow Business Development" },
          { text: "Uporządkowaliśmy dokumentację i przepływ informacji" },
          { text: "Zintegrowaliśmy systemy: z 5 narzędzi do 2" },
        ],
      },
      testimonialAuthor: "Wojtek Mrówka",
    },
  ],

  CASE_STUDY_PAGE: {
    EYEBROW: "Case study",
    BACK: "Wróć na stronę główną",
    CLIENT: "Klient",
    INDUSTRY: "Branża",
    SCOPE: "Zakres",
    RESULTS: "Rezultaty",
    CTA_TITLE: "Chcesz podobnych wyników?",
    CTA_DESCRIPTION: "Umów bezpłatną konsultację — w 30 minut ocenimy potencjał automatyzacji w Twojej firmie.",
    NOT_FOUND: "Nie znaleźliśmy takiego case study.",
  },

  HOME_PAGE: {
    HERO: {
      LABEL: "Automatyzacja AI dla firm",
      TITLE: "Twój zespół traci godziny na powtarzalne zadania.",
      TITLE_HIGHLIGHT: "Automatyzujemy to w tygodnie, nie miesiące.",
      SUBTITLE: "Pomagamy firmom 10-3000 osób automatyzować dokumentację, obsługę klienta i procesy back-office. Skalowalne podejście — od szybkiego MVP w kilka tygodni po kompleksowe wdrożenia enterprise.",
      BUTTON_PRIMARY: "Bezpłatna konsultacja 30 min",
      BUTTON_SECONDARY: "Napisz do nas",
      PROOF: ["2000+ godzin pracy miesięcznie oszczędzanych u klientów", "100+ godzin miesięcznie w Cookie3", "Dziesiątki wdrożonych automatyzacji"],
    },
    FOR_WHO: {
      EYEBROW: "Dla kogo",
      TITLE: "Dla kogo jest automatyzacja AI?",
      CARDS: [
        {
          icon: "board",
          title: "Dla zarządu szukającego oszczędności",
          description: "Twój zespół rośnie, ale budżet nie? Automatyzacja pozwala skalować operacje bez proporcjonalnego wzrostu kosztów. Zamiast zatrudniać — automatyzuj.",
        },
        {
          icon: "code",
          title: "Dla liderów technicznych",
          description: "Masz pomysły na automatyzację, ale brakuje rąk do wdrożenia? Dołączamy do Twojego zespołu, transferujemy wiedzę i zostawiamy rozwiązanie, które utrzymacie sami.",
        },
        {
          icon: "building",
          title: "Dla firm 10-3000 osób",
          description: "Za duzi na ręczne procesy, za mali na własny team AI? Jesteśmy zwinnym partnerem — bez korporacyjnych narzutów, z szybkością startupu i doświadczeniem enterprise.",
        },
      ],
    },
    WHY_US: {
      EYEBROW: "Dlaczego my",
      TITLE: "Dlaczego SysFormers?",
      CARDS: [
        {
          title: "Szybkość startupu, doświadczenie enterprise",
          description: "Mały, zwinny team = brak korporacyjnej biurokracji. Od pierwszego spotkania do działającego MVP w 6 tygodni, nie 6 miesięcy.",
        },
        {
          title: "Konkurencyjne ceny",
          description: "Nie mamy 200-osobowego overhead'u do opłacenia. Płacisz za wartość, nie za biurowce i middle management.",
        },
        {
          title: "Tech-agnostic",
          description: "GPT-4, Claude, Llama, własne modele — dobieramy technologię do problemu, nie odwrotnie. Bez vendor lock-in.",
        },
        {
          title: "Partner, nie vendor",
          description: "Transferujemy wiedzę, dokumentujemy wszystko, szkolimy Twój zespół. Po wdrożeniu jesteś niezależny.",
        },
      ],
    },
    CASE_STUDIES: {
      EYEBROW: "Case studies",
      TITLE: "Wdrożenia, które widać w liczbach",
      READ_MORE: "Czytaj case study",
      CTA: "Chcesz podobnych wyników? Porozmawiajmy",
    },
    NEWSLETTER: {
      EYEBROW: "Newsletter",
      TITLE: "AI dla biznesu — co tydzień",
      INTRO: "Praktyczny newsletter bez buzzwordów. Co tydzień:",
      BENEFITS: [
        "Narzędzia AI, które warto znać (testujemy, żebyś nie musiał)",
        "Case studies z polskiego rynku",
        "Konkretne tipy do wdrożenia od poniedziałku",
      ],
      COMMUNITY: "Dołącz do społeczności liderów AI w Polsce.",
      PLACEHOLDER: "Twój email firmowy",
      BUTTON: "Zapisz się za darmo",
      DISCLAIMER: "Zero spamu. Wypisz się jednym kliknięciem.",
    },
    CONTACT_FORM: {
      EYEBROW: "Formularz kontaktowy",
      TITLE: "Opisz, co chcesz zautomatyzować",
      LEAD: "Wolisz napisać niż od razu umawiać rozmowę? Zostaw kilka zdań — odpowiemy w ciągu jednego dnia roboczego.",
      NAME: "Imię i nazwisko",
      EMAIL: "E-mail służbowy",
      COMPANY: "Firma",
      MESSAGE: "Czego dotyczy zapytanie?",
      MESSAGE_PLACEHOLDER: "Np. ręcznie przepisujemy dane z maili do systemu, zajmuje to 2 osobom pół etatu…",
      SUBMIT: "Wyślij wiadomość",
      SENDING: "Wysyłam…",
      PRIVACY: "Wysyłając formularz, akceptujesz zasady przetwarzania danych opisane w",
      PRIVACY_LINK: "polityce prywatności",
      CAPTCHA_PENDING: "Poczekaj chwilę na weryfikację antyspamową.",
      SUCCESS_TITLE: "Dziękujemy, wiadomość dotarła.",
      SUCCESS_TEXT: "Odpowiemy w ciągu jednego dnia roboczego na podany adres e-mail.",
      ERROR: "Nie udało się wysłać wiadomości. Spróbuj ponownie albo napisz na",
    },
    TESTIMONIALS: {
      EYEBROW: "Opinie",
      TITLE: "Co mówią nasi klienci",
    },
    CONTACT: {
      EYEBROW: "Kontakt",
      TITLE: "Umów bezpłatną konsultację",
      SUBTITLE: "30 minut, zero zobowiązań. Wyjdziesz z:",
      BENEFITS: [
        "Oceną potencjału automatyzacji w Twojej firmie",
        "2-3 konkretnymi pomysłami do wdrożenia",
        "Szacunkowym timeline'm realizacji",
      ],
    },
    CTA: {
      TITLE: "Skontaktuj się z nami",
      DESCRIPTION: "Umów bezpłatną konsultację i dowiedz się, jak możemy pomóc Twojej firmie.",
      BUTTON_PRIMARY: "Umów spotkanie",
    },
  },

  NAV: {
    HOME: "Strona główna",
    TRAINING: "Szkolenie",
    IMPLEMENTATIONS: "Wdrożenia",
    CASE_STUDIES: "Case studies",
    TEAM: "Zespół",
    CONTACT: "Kontakt",
    URLS: {
      TRAINING: "szkolenie",
      IMPLEMENTATIONS: "wdrozenia",
    },
  },

  TRAINING_PAGE: {
    HERO: {
      LABEL: "SysFormers / Szkolenie",
      TITLE: "Szkolenia AI dopasowane do pracy Twojego zespołu",
      SUBTITLE: "Krótkie, praktyczne sesje dla konkretnych działów. Pracujemy na Waszych narzędziach i zadaniach, a zespół wychodzi z działającą konfiguracją i listą pierwszych zastosowań.",
      BUTTON_PRIMARY: "Umów spotkanie",
      BUTTON_SECONDARY: "Zobacz program",
    },
    CTA: {
      TITLE: "Zarezerwuj szkolenie dla swojego zespołu",
      DESCRIPTION: "Skontaktuj się z nami, aby omówić szczegóły programu i dostosować go do potrzeb Twojej firmy.",
      BUTTON_PRIMARY: "Umów spotkanie",
    },
  },

  IMPLEMENTATIONS_PAGE: {
    HERO: {
      LABEL: "SysFormers / Wdrożenia",
      TITLE: "Automatyzacja i Systemy Zarządzania Danymi",
      SUBTITLE: "Kompleksowe wdrożenia systemów automatyzacji. Od audytu, przez migrację danych, po pełną automatyzację procesów w Twojej firmie.",
      BUTTON_PRIMARY: "Umów spotkanie",
      BUTTON_SECONDARY: "Zobacz proces",
    },
    CTA: {
      TITLE: "Rozpocznij transformację swojej firmy",
      DESCRIPTION: "Umów bezpłatną konsultację i dowiedz się, jak możemy zautomatyzować procesy w Twojej organizacji.",
      BUTTON_PRIMARY: "Umów spotkanie",
    },
  },

  PROBLEMS_COMPONENT: {
    TITLE: "Czy w firmie w której pracujesz…",
  },

  DELIVERABLES: {
    EYEBROW: "Oferta",
    TITLE: "Co dowozimy w projektach",
    LEAD: "Każde wdrożenie składamy z tych samych sześciu elementów — w proporcjach dopasowanych do firmy.",
    ITEMS: [
      {
        title: "Agenci AI",
        description: "Agenci tekstowi i głosowi, którzy przejmują powtarzalne zadania i pracują w Twoich systemach, a nie obok nich.",
      },
      {
        title: "Monitoring",
        description: "Każda automatyzacja i każdy agent są monitorowani: widać, że działają, i od razu wiadomo, gdy coś wymaga reakcji.",
      },
      {
        title: "Reorganizacja stylu pracy",
        description: "Szkolenia dopasowane do ról i wspólna praca z zespołami, żeby AI weszło do codziennych nawyków, a nie zostało na slajdach.",
      },
      {
        title: "Bezpieczeństwo",
        description: "Polityka korzystania z AI, zarządzane dostępy i jasne zasady pracy z danymi firmowymi.",
      },
      {
        title: "Optymalizacja",
        description: "Porządkujemy i przyspieszamy procesy, które już działają. Sama optymalizacja systemów informatycznych oszczędza u klienta 600 godzin pracy miesięcznie.",
      },
      {
        title: "Serwery MCP",
        description: "Budujemy serwery MCP, które łączą modele AI z Twoimi systemami i danymi, żeby agenci mieli do nich bezpieczny, kontrolowany dostęp.",
      },
    ],
    LINK_IMPLEMENTATIONS: "Zobacz, jak wdrażamy",
    LINK_TRAINING: "Szkolenia dla zespołów",
  },

  IMPLEMENTATION: {
    PROCESS_TITLE: "Proces wdrożenia",
    AREAS: {
      TITLE: "Przykładowe obszary automatyzacji",
      SUBTITLE: "Automatyzację można dopasować do niemal każdego procesu biznesowego. Oto obszary, które automatyzujemy najczęściej:",
    },
  },

  WHY_CHOOSE_COMPONENT: {
    TITLE: "Dlaczego wybrać?",
    PHILOSOPHY: {
      TITLE: "Nasza Filozofia",
      DESCRIPTION: "Wierzymy, że technologia powinna służyć ludziom, a nie na odwrót. Dlatego projektujemy systemy intuicyjne, które realnie oszczędzają czas i redukują frustrację.",
    },
  },

  TRAINING_COMPONENT: {
    TITLE: "Jak wygląda szkolenie",
    DESCRIPTION: "Szkolimy działami. Zarząd, prawnicy, księgowość, zespoły operacyjne i IT dostają te same podstawy, ale przykłady z własnej pracy. Jedna sesja trwa 60–75 minut i kończy się 2–3 konkretnymi zadaniami do wdrożenia. Po 1–2 tygodniach wracamy do pytań i przypadków, które zespół zebrał w praktyce.",
    FEATURES_TITLE: "Co wyróżnia nasze szkolenie?",
    BOOK: {
      TITLE: "Program układamy pod Twój zespół",
      DESCRIPTION: "Na 30-minutowym spotkaniu ustalimy, kogo szkolimy i z czego. Wyjdziesz z gotowym planem szkolenia.",
      BUTTON: "Umów spotkanie",
    },
    AGENDA: {
      TITLE: "Program szkolenia",
      SUBTITLE: "Zakres dobieramy do działu. Moduły 1–7 to trzon każdego szkolenia, 8 i 9 dodajemy tam, gdzie mają sens.",
    },
  },

  TEAM_COMPONENT: {
    TITLE: "Zespół SysFormers",
    DESCRIPTION: "Za sukcesem firmy stoją doświadczeni specjaliści z pasją do optymalizacji i automatyzacji.",
    SHOW_MORE: "Więcej",
    SHOW_LESS: "Mniej",
  },

  CTA_COMPONENT: {
    TITLE: "Zacznij Transformację Już Dziś",
    DESCRIPTION: "Czy Twoja firma jest gotowa na kolejny poziom efektywności? Niezależnie od tego, czy interesuje Cię kompleksowe szkolenie zespołu, czy wdrożenie zaawansowanego systemu automatyzacji – jesteśmy tutaj, aby pomóc.",
    STEPS_TITLE: "Następne Kroki:",
    STEPS: [
      { BOLD: "Umów bezpłatną konsultację", TEXT: "porozmawiajmy o Twoich potrzebach" },
      { BOLD: "Otrzymaj spersonalizowaną propozycję", TEXT: "dostosowaną do Twojej firmy" },
      { BOLD: "Rozpocznij transformację", TEXT: "zacznij oszczędzać czas już teraz" },
    ],
    BUTTON_PRIMARY: "Umów spotkanie",
    BUTTON_SECONDARY: "Zadzwoń",
  },

  // New keys — previously hardcoded Polish strings in components
  FOOTER: {
    PRIVACY_POLICY: "Polityka prywatności",
    TERMS: "Regulamin",
    PRIVACY_URL: "/polityka-prywatnosci",
    TERMS_URL: "/regulamin",
    COPYRIGHT: "Wszelkie prawa zastrzeżone.",
  },

  TRUSTED_BY: {
    TITLE: "Zaufali nam",
  },

  NEWSLETTER_STATUS: {
    LOADING: "Zapisuję...",
    SUCCESS: "Zapisano!",
    ERROR: "Błąd — spróbuj ponownie",
  },

  MOBILE_CTA: "Bezpłatna konsultacja",
};

export default pl;
