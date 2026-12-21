import type { SiteContent } from '../i18n/types';

const pl: SiteContent = {
  META: {
    TITLE: "SysFormers — Automatyzacja AI klasy enterprise | Agenci AI, platforma, szkolenia",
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
      service: "Platforma i DevSecOps",
      image: `${import.meta.env.BASE_URL}image/team/lukasz.webp`,
      bio: "Projektuje infrastrukturę chmurową i jej zabezpieczenia: GCP, Kubernetes, odizolowane środowiska dev, stage i prod.",
      more: "Buduje infrastrukturę jako kod (OpenTofu/Terraform, GitOps z Argo CD), prowadzi audyty bezpieczeństwa oraz stawia centralne logowanie i metryki. Wspiera migracje starszych systemów na klaster i projektuje lokalną infrastrukturę pod modele AI.",
    },
    {
      name: "Artur Spychalla",
      role: "DevOps",
      service: "Platforma i DevSecOps",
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
        "Dodatek na życzenie: launcher, globalne skróty, menedżer schowka i OCR, które oszczędzają sekundy przy każdej czynności.",
    },
  ],

  AUTOMATION_AREAS: [
    {
      title: "Dział prawny",
      description: "Obieg pism od skanu do zgłoszenia z terminem: rozpoznanie rodzaju pisma, sygnatury i terminu, wpis w rejestrze. Prawnik zatwierdza wynik.",
    },
    {
      title: "Finanse i księgowość",
      description: "Sprawdzanie wyciągów, obsługa faktur i przenoszenie danych między CRM a systemem księgowym bez Excela pośrodku.",
    },
    {
      title: "Sprzedaż i marketing",
      description: "Rankingi, raporty i konkursy sprzedażowe liczone z danych z hurtowni, bez ręcznego składania zestawień.",
    },
    {
      title: "Obsługa klienta",
      description: "Agenci mailowi i helpdeskowi, którzy przygotowują odpowiedzi i zakładają zgłoszenia. Odpowiedź przechodzi walidację przed wysłaniem.",
    },
    {
      title: "Dokumenty z danych",
      description: "Wnioski, protokoły i zestawienia generowane z ustrukturyzowanych danych w systemach, zamiast przepisywania ich ręcznie.",
    },
    {
      title: "Raporty i dashboardy",
      description: "Dashboardy dla zarządu i działów z danych, które już są w Twoich systemach.",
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
      LABEL: "Automatyzacja AI klasy enterprise",
      TITLE: "Agenci AI na systemach Twojej firmy.",
      TITLE_HIGHLIGHT: "Z kontrolą dostępu i audytem.",
      SUBTITLE: "Dla firm od 80 osób. Budujemy własne serwery MCP do CRM i ERP, automatyzujemy pracę działów, stawiamy platformę z zabezpieczeniami i szkolimy ludzi. Jeden zespół od inwentaryzacji procesów po produkcję.",
      BUTTON_PRIMARY: "Umów 30-minutową rozmowę",
      BUTTON_SECONDARY: "Zobacz usługi",
      PROOF: [
        "100+ godzin miesięcznie odzyskanych w Cookie3",
        "Serwery MCP z logowaniem firmowym i logiem audytowym",
        "Wdrożenia przez commit, z monitoringiem każdej aplikacji",
      ],
    },

    SERVICES: {
      EYEBROW: "Usługi",
      TITLE: "Trzy usługi, jeden zespół",
      LEAD: "Agent AI bez logowania firmowego, logów i kontrolowanego wdrożenia nie przejdzie przez dział bezpieczeństwa. Dlatego wdrożenia AI, platformę i szkolenia prowadzi u nas ten sam zespół.",
      ITEMS: [
        {
          title: "Wdrożenia AI Enterprise",
          description: "Własne serwery MCP do CRM i ERP, agenci dla działów, integracje systemów, monitoring agentów i szkolenia zespołów. Zaczynamy od inwentaryzacji procesów z estymacją godzin.",
          link: "IMPLEMENTATIONS",
        },
        {
          title: "Platforma i DevSecOps",
          description: "Kubernetes, CI/CD z kontrolami bezpieczeństwa, monitoring i przygotowanie pod RODO oraz KSC/NIS2. Wdrożenie przez commit, bez logowania na serwery.",
          link: "PLATFORM",
        },
        {
          title: "Szkolenia AI",
          description: "Sesje dla kadry kierowniczej, warsztaty dla działów na ich własnych procesach i szkolenia dla zespołów IT: agenci kodujący, serwery MCP, standard wdrożeń.",
          link: "TRAINING",
        },
      ],
      MORE: "Szczegóły",
    },

    PLATFORM_BAND: {
      EYEBROW: "Platforma i DevSecOps",
      TITLE: "Platforma, na której AI może bezpiecznie działać",
      LEAD: "Agenci i aplikacje potrzebują tego samego co reszta systemów firmy: odtwarzalnych środowisk, kontroli dostępu i monitoringu.",
      ITEMS: [
        {
          title: "Klaster produkcyjny",
          description: "Kubernetes dla środowisk dev, stage i prod, infrastruktura jako kod.",
        },
        {
          title: "CI/CD",
          description: "Pipeline z testami, analizą kodu i kontrolą zależności. Wdrożenie przez commit.",
        },
        {
          title: "Monitoring",
          description: "Metryki, logi, śledzenie żądań i alerty. Problem widać, zanim zgłosi go użytkownik.",
        },
        {
          title: "Bezpieczeństwo aplikacji",
          description: "SSO, separacja środowisk i dostępów, rotacja sekretów, testy penetracyjne.",
        },
      ],
      LINK: "Zobacz zakres platformy",
    },
    FOR_WHO: {
      EYEBROW: "Dla kogo",
      TITLE: "Dla firm od 80 osób, które mają własne systemy i zespół IT",
      CARDS: [
        {
          icon: "board",
          title: "Zarząd i COO",
          description: "Chcesz wiedzieć, ile godzin firma traci na ręcznej pracy i co da się odzyskać w kwartał. Dostajesz listę procesów z estymacją i kolejnością wdrożeń.",
        },
        {
          icon: "code",
          title: "CTO i dyrektor IT",
          description: "Masz pomysły na AI, ale zespół gasi pożary. Dokładamy ludzi, którzy budują platformę, wdrażają agentów i zostawiają dokumentację oraz przeszkolony zespół.",
        },
        {
          icon: "building",
          title: "Dyrektorzy działów",
          description: "Prawny, finanse, sprzedaż, obsługa klienta. Każdy dział dostaje własny use case i narzędzie, którego używa od pierwszego tygodnia.",
        },
      ],
    },
    WHY_US: {
      EYEBROW: "Dlaczego my",
      TITLE: "Dlaczego SysFormers?",
      CARDS: [
        {
          title: "Szybkość startupu, doświadczenie enterprise",
          description: "Mały zespół bez korporacyjnej biurokracji. Pierwsze wdrożenia działają na produkcji po 2–6 tygodniach od inwentaryzacji procesów.",
        },
        {
          title: "Konkurencyjne ceny",
          description: "Nie mamy 200-osobowego overhead'u do opłacenia. Płacisz za wartość, nie za biurowce i middle management.",
        },
        {
          title: "Tech-agnostic",
          description: "Modele Anthropic, OpenAI, Google i open source, dobierane do problemu. Bez vendor lock-in.",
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
    SERVICES: "Usługi",
    TRAINING: "Szkolenia AI",
    IMPLEMENTATIONS: "Wdrożenia AI Enterprise",
    PLATFORM: "Platforma i DevSecOps",
    CASE_STUDIES: "Case studies",
    TEAM: "Zespół",
    CONTACT: "Kontakt",
    URLS: {
      IMPLEMENTATIONS: "wdrozenia",
      PLATFORM: "platforma-devsecops",
      TRAINING: "szkolenie",
    },
  },

  SECURITY: {
    EYEBROW: "Bezpieczeństwo i zgodność",
    TITLE: "Standard, który stosujemy u każdego klienta",
    LEAD: "Zanim agent dostanie dostęp do danych firmy, ustalamy te same pięć zasad.",
    ITEMS: [
      {
        title: "Najpierw tylko odczyt",
        description: "Na start agent ma dostęp tylko do odczytu. Zapis włączamy po akceptacji klienta, operacja po operacji.",
      },
      {
        title: "Firmowe logowanie",
        description: "Logowanie przez firmowe SSO. Agent widzi tyle, ile użytkownik, który go pyta.",
      },
      {
        title: "Maskowanie i log audytowy",
        description: "Dane wrażliwe są maskowane, a każde zapytanie trafia do logu audytowego.",
      },
      {
        title: "Wynik zatwierdza człowiek",
        description: "Agent przygotowuje, decyzja zostaje po stronie pracownika.",
      },
      {
        title: "Dane w UE",
        description: "Praca zgodna z RODO i przygotowanie pod wymagania KSC/NIS2.",
      },
    ],
  },

  HOW_WE_WORK: {
    EYEBROW: "Jak pracujemy",
    TITLE: "Cztery etapy, decyzja po każdym",
    STEPS: [
      {
        title: "Inwentaryzacja",
        duration: "2–4 tygodnie",
        description: "Lista procesów z estymacją: ile czasu zajmują dziś, ile da się odzyskać, jaki nakład.",
      },
      {
        title: "Szybkie wygrane",
        duration: "2–6 tygodni",
        description: "Dwa lub trzy wdrożenia o najszybszym zwrocie, działające na produkcji.",
      },
      {
        title: "Platforma i agenci",
        duration: "kwartał",
        description: "Dostęp AI do systemów firmy, standard wdrożeń, monitoring, bezpieczeństwo.",
      },
      {
        title: "Przekazanie albo stała opieka",
        duration: "",
        description: "Dokumentacja i przeszkolony zespół albo abonament.",
      },
    ],
    NOTE: "Po każdym etapie decydujesz, czy idziemy dalej.",
  },

  TRAINING_PAGE: {
    HERO: {
      LABEL: "SysFormers / Usługi",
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
      LABEL: "SysFormers / Usługi",
      TITLE: "Wdrożenia AI Enterprise",
      SUBTITLE: "Agenci AI, którzy pracują na danych z Twojego CRM, ERP i systemów operacyjnych, w granicach uprawnień pracownika. Od inwentaryzacji procesów, przez produkcję i monitoring, po przeszkolony zespół.",
      BUTTON_PRIMARY: "Umów 30-minutową rozmowę",
      BUTTON_SECONDARY: "Jak pracujemy",
    },
    ELEMENTS: {
      EYEBROW: "Zakres",
      TITLE: "Co dostajesz",
      LEAD: "Sześć elementów, z których składamy każde wdrożenie. Własne serwery MCP są na pierwszym miejscu, bo bez dostępu do danych agent jest tylko czatem.",
      ITEMS: [
        {
          title: "Własne serwery MCP",
          description: "Agent czyta dane z CRM, ERP i systemów operacyjnych w granicach uprawnień pytającego pracownika. Brama MCP z rolami, limitami zapytań, maskowaniem danych wrażliwych i logiem audytowym.",
        },
        {
          title: "Agenci dla działów",
          description: "Prawny, finanse, sprzedaż, obsługa klienta: agent tekstowy lub głosowy wykonuje powtarzalną pracę, człowiek zatwierdza wynik.",
        },
        {
          title: "Inwentaryzacja procesów",
          description: "Lista procesów z estymacją godzin, nakładu i kolejnością wdrożeń.",
        },
        {
          title: "Integracje systemów",
          description: "Połączenia między systemami w miejsce Excela i ręcznego przepisywania.",
        },
        {
          title: "Monitoring agentów",
          description: "Wywołania, koszty i błędy każdego agenta w jednym miejscu.",
        },
        {
          title: "Szkolenia zespołów",
          description: "Szkolimy dyrektorów i działy, które będą pracować z agentami, każdego na przykładach z jego własnej pracy. Bez tego wdrożenie trafia na produkcję, ale nie do codziennej pracy.",
          link: "TRAINING",
        },
      ],
    },
    MCP: {
      EYEBROW: "Serwery MCP",
      TITLE: "Twoje systemy mają interfejs dla ludzi. My dodajemy interfejs dla agentów.",
      PARAGRAPHS: [
        "MCP (Model Context Protocol) to standard, przez który model AI czyta dane z systemu firmy. Budujemy serwery MCP, przez które model czyta dane z CRM i ERP dokładnie w takim zakresie, na jaki pozwalają uprawnienia pracownika.",
        "Na start tylko odczyt, z logowaniem firmowym i logiem każdego zapytania. Zestawienia, które zajmowały godziny, powstają w kilkanaście minut, a człowiek weryfikuje wynik.",
      ],
    },
    CTA: {
      TITLE: "Zacznijmy od inwentaryzacji procesów",
      DESCRIPTION: "Na 30-minutowej rozmowie ustalimy, które procesy sprawdzić najpierw i jak wygląda dostęp do Twoich systemów.",
      BUTTON_PRIMARY: "Umów rozmowę",
    },
  },

  PLATFORM_PAGE: {
    HERO: {
      LABEL: "SysFormers / Usługi",
      TITLE: "Platforma i DevSecOps",
      SUBTITLE: "Platforma, na której aplikacje i agenci AI działają bezpiecznie: Kubernetes, CI/CD z kontrolami bezpieczeństwa, monitoring i przygotowanie pod RODO oraz KSC/NIS2. Wdrożenie przez commit, bez logowania na serwery.",
      BUTTON_PRIMARY: "Umów 30-minutową rozmowę",
      BUTTON_SECONDARY: "Zobacz zakres",
    },
    SCOPE: {
      EYEBROW: "Zakres",
      TITLE: "Co robimy i co masz na koniec",
      COLUMNS: ["Obszar", "Co robimy", "Co masz na koniec"],
      ROWS: [
        [
          "Klaster produkcyjny",
          "Kubernetes dla środowisk dev, stage i prod, infrastruktura jako kod",
          "Środowiska odtwarzalne z repozytorium",
        ],
        [
          "CI/CD",
          "Pipeline z testami, analizą kodu, listą składników i kontrolą zależności",
          "Wdrożenie przez commit, bez logowania na serwery",
        ],
        [
          "Konteneryzacja i migracje",
          "Przeniesienie aplikacji z maszyn wirtualnych, migracje między chmurami i do regionu UE",
          "Jeden standard uruchamiania, stare maszyny wyłączone",
        ],
        [
          "Monitoring",
          "Metryki, logi, śledzenie żądań, alerty; dashboardy dla IT i biznesu",
          "Problem widać, zanim zgłosi go użytkownik",
        ],
        [
          "Bezpieczeństwo aplikacji",
          "SSO, separacja środowisk i dostępów, rotacja sekretów, testy penetracyjne",
          "Imienny dostęp i pełna audytowalność",
        ],
        [
          "Zgodność",
          "Przygotowanie pod RODO i KSC/NIS2: logi, raportowanie incydentów, procedury",
          "Dokumentacja gotowa na audyt",
        ],
        [
          "Wydajność",
          "Diagnoza na danych z monitoringu, potem optymalizacja",
          "Mierzalny spadek czasu odpowiedzi",
        ],
        ["Szkolenie zespołu", "Docker, Kubernetes, praca z pipeline'em", "Deweloperzy wdrażają samodzielnie"],
      ],
    },
    OFFERS: {
      EYEBROW: "Jak zacząć",
      TITLE: "Trzy formy współpracy",
      LEAD: "Większość klientów zaczyna od przeglądu: po nim wiesz, co poprawić najpierw i ile to kosztuje.",
      ITEMS: [
        {
          title: "Przegląd platformy i bezpieczeństwa",
          meta: "2–3 tygodnie, stała cena",
          description: "Stan infrastruktury, wdrożeń, monitoringu i zabezpieczeń aplikacji. Na koniec raport z ryzykami i planem.",
        },
        {
          title: "Budowa platformy",
          meta: "2–4 miesiące",
          description: "Klaster produkcyjny, CI/CD, monitoring, migracja pierwszych aplikacji i szkolenie zespołu.",
        },
        {
          title: "Opieka nad platformą",
          meta: "Abonament miesięczny",
          description: "Utrzymanie, przeglądy bezpieczeństwa, kolejne migracje i reakcja na incydenty.",
        },
      ],
    },
    TOGETHER: {
      TITLE: "Platforma i AI idą razem",
      TEXT: "Agent bez logowania firmowego, logów i kontrolowanego wdrożenia nie przejdzie przez dział bezpieczeństwa. Dlatego platformę i agentów AI buduje u nas ten sam zespół.",
      LINK: "Wdrożenia AI Enterprise",
    },
    TEAM_TITLE: "Kto to robi",
    TEAM_LEAD: "Platformę prowadzą u nas inżynierowie DevSecOps i DevOps z doświadczeniem w chmurze, Kubernetes i monitoringu.",
    CTA: {
      TITLE: "Zacznij od przeglądu platformy",
      DESCRIPTION: "Na 30-minutowej rozmowie ustalimy, co obejmie przegląd i kiedy możemy zacząć.",
      BUTTON_PRIMARY: "Umów rozmowę",
    },
  },

  DELIVERABLES: {
    EYEBROW: "Oferta",
    TITLE: "Co dowozimy w projektach",
    LEAD: "Każde wdrożenie składamy z tych samych sześciu elementów — w proporcjach dopasowanych do firmy.",
    ITEMS: [
      {
        title: "Serwery MCP",
        description: "Budujemy serwery MCP, które łączą modele AI z Twoimi systemami i danymi: z logowaniem firmowym, rolami i logiem audytowym.",
      },
      {
        title: "Agenci AI",
        description: "Agenci tekstowi i głosowi, którzy przejmują powtarzalne zadania i pracują w Twoich systemach, a nie obok nich.",
      },
      {
        title: "Platforma",
        description: "Kubernetes, CI/CD z kontrolami bezpieczeństwa i jeden standard wdrożeń, żeby agenci i aplikacje działały na produkcji, a nie na laptopie.",
      },
      {
        title: "Monitoring",
        description: "Każda automatyzacja i każdy agent są monitorowani: widać, że działają, i od razu wiadomo, gdy coś wymaga reakcji.",
      },
      {
        title: "Bezpieczeństwo",
        description: "SSO, separacja środowisk i dostępów, log audytowy oraz polityka korzystania z AI.",
      },
      {
        title: "Szkolenia",
        description: "Szkolenia dopasowane do ról i wspólna praca z zespołami, żeby AI weszło do codziennych nawyków, a nie zostało na slajdach.",
      },
    ],
    LINK_IMPLEMENTATIONS: "Zobacz, jak wdrażamy",
    LINK_TRAINING: "Szkolenia dla zespołów",
  },

  IMPLEMENTATION: {
    AREAS: {
      TITLE: "Obszary automatyzacji",
      SUBTITLE: "Najczęściej zaczynamy od tych działów:",
    },
  },

  TRAINING_COMPONENT: {
    TITLE: "Jak wygląda szkolenie",
    DESCRIPTION: "Szkolimy działami. Zarząd, prawnicy, księgowość, zespoły operacyjne i IT dostają te same podstawy, ale przykłady z własnej pracy. Jedna sesja trwa 60–75 minut i kończy się 2–3 konkretnymi zadaniami do wdrożenia. Po 1–2 tygodniach wracamy do pytań i przypadków, które zespół zebrał w praktyce.",
    FEATURES_TITLE: "Co wyróżnia nasze szkolenie?",

    VARIANTS: {
      EYEBROW: "Warianty",
      TITLE: "Trzy warianty szkolenia",
      ITEMS: [
        {
          title: "Dla kadry kierowniczej",
          description: "Co AI zmienia w pracy działów, jak liczyć zwrot i jakie zasady bezpieczeństwa wprowadzić. Zarząd wychodzi z listą pierwszych zastosowań.",
        },
        {
          title: "Dla działu",
          description: "Warsztat na własnym procesie działu: prawnicy, księgowość, sprzedaż, obsługa klienta. Kończy się konfiguracją, której zespół używa od następnego dnia.",
        },
        {
          title: "Dla zespołu IT",
          description: "Agenci kodujący, serwery MCP i standard wdrożeń: jak budować i wypuszczać na produkcję rozwiązania oparte na AI.",
        },
      ],
    },
    BOOK: {
      TITLE: "Program układamy pod Twój zespół",
      DESCRIPTION: "Na 30-minutowym spotkaniu ustalimy, kogo szkolimy i z czego. Wyjdziesz z gotowym planem szkolenia.",
      BUTTON: "Umów spotkanie",
    },
    AGENDA: {
      TITLE: "Program szkolenia",
      SUBTITLE: "Zakres dobieramy do działu. Moduły 1–7 to trzon każdego szkolenia, moduł 8 dodajemy zespołom technicznym, a 9 tylko na życzenie.",
    },
  },

  TEAM_COMPONENT: {
    TITLE: "Zespół SysFormers",
    DESCRIPTION: "Za sukcesem firmy stoją doświadczeni specjaliści z pasją do optymalizacji i automatyzacji.",
    SHOW_MORE: "Więcej",
    SHOW_LESS: "Mniej",
  },

  // New keys — previously hardcoded Polish strings in components
  FOOTER: {
    PRIVACY_POLICY: "Polityka prywatności",
    TERMS: "Regulamin",
    PRIVACY_URL: "/polityka-prywatnosci",
    TERMS_URL: "/regulamin",
    COPYRIGHT: "Wszelkie prawa zastrzeżone.",
    SERVICES: "Usługi",
    COMPANY: "SysFormers sp. z o.o., ul. Jana Kantego Federowicza 35/21, 30-392 Kraków. Sąd Rejonowy dla Krakowa-Śródmieścia w Krakowie, XI Wydział Gospodarczy KRS. KRS 0000878291, NIP 6762590859, REGON 387919341, kapitał zakładowy 10 000 zł.",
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
