# arnaugiro.com

Arnau Giró's own site: projects, work, stories, and three mini games.

Next.js 16, TypeScript, plain CSS, and MDX for the texts. It builds to static files in `out/`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Where things are

```
app/                  pages, styles (globals.css), search text (layout.tsx)
components/
  Shell.tsx           frame of every page: Madly, arcade machine, footer, playground
  HomePicker.tsx      coloured title on the homepage that swaps the list
  ItemList.tsx        lists of projects and stories
  ItemPage.tsx        page of one project or story
  CompanyList.tsx     Work: the companies and their products
  AboutParts.tsx      About
content/              the texts, one file each
lib/
  companies.ts        the companies in Work
  content.ts          reads the texts
  nav.ts              remembers where the visitor was, for going back
  playground.ts       the mini games
public/images/        pictures; thumbs/ has the small squares
```

- [How to add content](./CONTENT_GUIDE.md)
- [Design](./DESIGN_SYSTEM.md)

The 2026 version of the site is the git tag `site-2026`.
