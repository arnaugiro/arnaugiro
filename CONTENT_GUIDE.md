# How to add content

Everything is a small text file in `content/`. The newest `date` goes first; the date itself is only shown in Stories, as the month and year.

## A project or a work item

1. Create `content/projects/my-project.mdx` (or `content/work/...`). The file name becomes the address: `/projects/my-project`.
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

Work items need a bit more, so people understand them: one line about the company, then short parts such as `## The problem`, `## What we did`, and `## What happened`.

- **meta:** the small line under the title. For work: `"Company, year"`.
- **website:** optional. Leave it out if the site is gone.
- **thumbnail:** a square image, 216 x 216 pixels, in `public/images/thumbs/`.
- **images:** half width by default. Three of them share one row. `wide: true` makes one full width, `line: true` adds a thin border for white screenshots.

## Something that is not ready yet

Use only `title`, `date`, and `soon: true`. It shows in grey with "soon", and nobody can click it. When it is ready, remove `soon` and add the rest.

## A story

Stories open the original article or LinkedIn post. Only add the posts that are better than the rest. To get the link of a LinkedIn post, use "Copy link to post". Create a file in `content/stories/`:

```yaml
---
title: "My article"
date: "2027-03-01"
externalUrl: "https://..."
---
```

## The rest

- **Intro:** `app/page.tsx`
- **About:** the lists at the top of `components/AboutParts.tsx`, and the LinkedIn and X links in `components/Social.tsx`
- **Search and sharing text:** `app/layout.tsx`
