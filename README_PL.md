# SysFormers / potega.ai — strona firmowa

Jedna baza kodu (React 18 + TypeScript + Vite), z której budują się dwie strony:

| Wersja | Domena | Build |
|---|---|---|
| PL | potega.ai | `VITE_SITE=pl npm run build` |
| EN | sysformer.com | `VITE_SITE=en npm run build` |

## Uruchomienie

```bash
npm ci
```

```bash
npm run dev
```

## Język

Obie wersje językowe są w każdym buildzie; w belce jest przycisk PL/EN. Język wybierany jest w tej kolejności:

1. parametr `?lang=pl` lub `?lang=en` w adresie,
2. wcześniejszy wybór odwiedzającego (`localStorage`),
3. domena `potega.ai` → polski,
4. język przeglądarki (polski → PL, pozostałe → EN).

Adresy podstron są tłumaczone (`/szkolenie` ↔ `/training`, `/wdrozenia` ↔ `/implementations`): link w jednym języku otwiera się też w drugim i jest podmieniany na właściwy. Strony prawne są tylko po polsku.

Pozostałe komendy: `npm run build`, `npm run lint`, `npm run preview`.

## Deploy

Push na `main` uruchamia `.github/workflows/deploy.yml`: buduje obie wersje i wypycha je na
`gh-pages` w repozytoriach `SysFormer/website-PL` i `SysFormer/website-EN`. Plik `CNAME`
generuje się przy buildzie (`vite.config.ts`).

## Struktura

```
src/
├── components/
│   ├── home/        sekcje stron (CaseStudies, Testimonials, ImplementationProcess, Deliverables, Training, Team…)
│   ├── layout/      Navbar i Footer
│   └── shared/      Icons, Reveal, PageHero, ContactCta, ThemeToggle
├── constants/
│   ├── pl.ts, en.ts cała treść strony w obu językach
│   └── links.ts     adresy zewnętrzne (Calendly, newsletter)
├── i18n/            typy treści, wykrywanie języka, tłumaczenie adresów podstron
├── pages/           HomePage, SzkoleniePage, WdrozeniaPage, CaseStudyPage, strony prawne
└── styles/global.css  system designu: tokeny, typografia, przyciski, animacje
```

## Jak coś zmienić

- **Treści** — `src/constants/pl.ts` i `en.ts`. Kształt danych pilnuje `src/i18n/types.ts`,
  więc brakujące tłumaczenie wyjdzie jako błąd kompilacji.
- **Nowe case study** — dopisz obiekt do tablicy `CASE_STUDIES` w obu plikach z treścią.
  Karta na stronie głównej i podstrona `/case-studies/<slug>` powstają automatycznie.
- **Logo klienta** — plik do `public/image/clients/` i wpis w `CLIENTS` w
  `src/components/home/TrustedBy.tsx` (bez pliku nazwa klienta wyświetla się jako tekst). Logotypy są renderowane jednym kolorem (filtr CSS),
  więc najlepiej sprawdza się SVG lub PNG z przezroczystym tłem. Logo w formie wypełnionego kafla
  (np. Columbus Energy) dostaje `fullColor: true` i zachowuje własne kolory.
- **Zdjęcia zespołu** — `public/image/team/*.webp`: wycięte z tła, 640×800, z twarzą w tej samej
  skali i na tej samej wysokości. Tło (delikatny zielony gradient, zmienna `--portrait-bg`) nadaje CSS, więc nowe zdjęcie musi mieć
  przezroczyste tło.
- **Dane spółki** — `src/constants/company.ts`. Z tego pliku korzystają polityka prywatności
  i regulamin; puste pola (adres, KRS, NIP, REGON, sąd, kapitał) są pomijane w tekście.
- **Kolory i typografia** — zmienne CSS na górze `src/styles/global.css` (motyw ciemny i jasny).
  Fonty (Space Grotesk, Inter) są hostowane lokalnie przez `@fontsource-variable`.

## Kontakt

- kontakt@sysformer.com
- +48 789 794 353
