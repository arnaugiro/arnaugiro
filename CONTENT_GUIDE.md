# Content Creation Guide

This guide explains how to add new content to the arnaugiro.com website.

## Adding a New Story

Stories are external links to published articles (Medium, Mind the Product, etc.). They appear on the homepage and the `/stories` page.

1. Create a new `.mdx` file in `/content/stories/` (e.g., `my-new-article.mdx`)
2. Add frontmatter:

```yaml
---
title: "Your Article Title"
date: "YYYY-MM-DD"
description: "A brief summary of the article content."
externalUrl: "https://medium.com/@arnaugiro/your-article"
category: "story"
---
```

3. Stories link externally - no body content needed (just the frontmatter).

### Notes
- The `description` should be an actual summary of the article, not just "Published on Medium".
- The `date` is displayed in `DD/MM/YYYY` format on the Stories page.
- On the homepage, dates are hidden - only the title and description are shown.
- Only the title is a clickable link; the description is plain text.

## Adding a New Work Article

Work articles are case studies about professional projects. They appear on the homepage grid, the `/work` listing, and individual detail pages at `/work/[slug]`.

1. Create a new `.mdx` file in `/content/work/` (e.g., `my-project.mdx`)
2. Add frontmatter:

```yaml
---
title: "Project Name"
date: "YYYY-MM-DD"
company: "Company Name"
website: "https://company.com"
thumbnail: "/images/work/project-logo.png"
images:
  - "/images/work/project-screenshot-1.png"
  - "/images/work/project-screenshot-2.png"
category: "work"
---
```

3. Write the case study content in MDX below the frontmatter
4. Place thumbnail and images in `/public/images/work/`

### Notes
- The `website` field is optional. If provided, it appears as a secondary link below the title.
- The `thumbnail` is shown inline with the title on the detail page and as the card image on listings.
- The detail page renders content at `text-sm` (14px) with `#1a1a1a` color.
- Use single dashes `-` for lists or ranges (not double dashes `--`).

## Adding a New Project

Projects are personal/passion projects. They appear on the homepage grid, the `/projects` listing, and individual detail pages at `/projects/[slug]` with a zigzag layout.

1. Create a new `.mdx` file in `/content/projects/` (e.g., `my-project.mdx`)
2. Add frontmatter:

```yaml
---
title: "Project Name"
date: "YYYY-MM-DD"
website: "https://project.com"
thumbnail: "/images/projects/project-logo.png"
images:
  - "/images/projects/project-1.jpg"
  - "/images/projects/project-2.jpg"
  - "/images/projects/project-3.jpg"
category: "project"
---
```

3. Write project description in MDX below the frontmatter
4. Place thumbnail and images in `/public/images/projects/`

### Zigzag Layout Structure

Project detail pages use an alternating zigzag layout. Content is split by `## Heading` markers into sections, and each section is paired with an image from the `images` array.

- **Section 1** (image left, text right) uses `images[0]`
- **Section 2** (image right, text left) uses `images[1]`
- **Section 3** (image left, text right) uses `images[2]`
- And so on...

Every section should start with a `## Heading`:

```markdown
## Section Title

Section content goes here.

## Another Section

More content here.
```

The number of `## Heading` sections should ideally match the number of images in the `images` array. If there are more sections than images, the extra sections will render without an image.

For consecutive lines without paragraph spacing, use `<br/>`:

```markdown
Line one.<br/>
Line two.<br/>
Line three.
```

## MDX Tips

- Use standard Markdown syntax (headings, lists, links, bold, italic)
- Blockquotes use `>` prefix and render with a grey left border
- Use single dashes `-` for bullet points and ranges (never `--`)
- The `thumbnail` is the card image shown on listing pages
- The `images` array is used in Work detail galleries and Project zigzag layouts
- Content renders at `text-sm` (14px) across all detail pages
