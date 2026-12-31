# Metapercept Portfolio

Next.js version of the Metapercept portfolio site.

## Run it

```bash
cp .env.example .env.local   # first time only
npm install                  # first time only
npm run dev
```

## Folders

```
src/
├── app/                  Pages. The folder name is the web address.
│   ├── page.tsx          Home page
│   ├── home/hero.tsx     Project slider at the top of the home page
│   ├── layout.tsx        Wraps every page: fonts, header, footer
│   ├── globals.css       Brand colors and base styles
│   └── fonts/
├── layout/               Header, footer, menus and language switcher
├── data/
│   └── navigation.ts     Every header and footer link
└── lib/
    ├── portfolioApi.ts   All calls to the backend
    └── i18n/             Languages and Google Translate
public/                   Images and other files served as they are
```

## Where do I change…

| What | File |
| --- | --- |
| Links in the menu or footer | `src/data/navigation.ts` |
| Look of the menu or footer | `src/layout/` |
| Colors | `src/app/globals.css` |
| Backend address | `.env.local` |
