# How to add content

Everything is a small text file in `content/`. The newest `date` goes first; the date itself is only shown in Stories, as the month and year, when a story has no picture. If you only know the year, write `date: "2016"`.

## A project

1. Create `content/projects/my-project.mdx`. The file name becomes the address: `/projects/my-project`.
2. Fill it in:

```yaml
---
title: "My project"
date: "2027-03-01"
meta: "2027, with Someone"
website: "https://example.com"
thumbnail: "/images/thumbs/my-project.webp"
images:
  - src: "/images/projects/my-project-1.webp"
    wide: true
  - src: "/images/projects/my-project-2.webp"
---

Two or three short paragraphs.

> One line worth remembering.
```

- **meta:** the small line under the title.
- **website:** optional. Leave it out if the site is gone.
- **thumbnail:** a square image, 216 x 216 pixels, in `public/images/thumbs/`.
- **images:** half width by default. Three of them share one row. `wide: true` makes one full width, `line: true` adds a thin border for white screenshots.

## Something that is not ready yet

Use only `title`, `date`, and `soon: true`. It shows in grey with "soon", and nobody can click it. When it is ready, remove `soon` and add the rest.

## A company in Work

Work is one list in `lib/companies.ts`: name, years, logo, three facts (what it is, B2B or B2C, where), and at least four products. The logo is a square of 216 x 216 pixels in `public/images/companies/`.

## A story

Most stories open the original article or LinkedIn post. Only add the posts that are better than the rest. To get the link of a LinkedIn post, use "Copy link to post". Create a file in `content/stories/`:

```yaml
---
title: "My article"
date: "2027-03-01"
externalUrl: "https://..."
---
```

A story can also have its own page here, like the ones about Nubelo and Bandit. Leave out `externalUrl`, and fill it in like a project, with `meta: "Company, year"`. Short parts such as `## The problem` and `## What happened` make it easy to read.

## The rest

- **Intro:** `app/page.tsx`
- **About:** the lists at the top of `components/AboutParts.tsx`, and the LinkedIn and X links in `components/Social.tsx`
- **Search and sharing text:** `app/layout.tsx`
