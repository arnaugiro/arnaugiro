# arnaugiro.com

Personal website and portfolio for Arnau Giro - Product Leader building fintech in Africa.

Built with Next.js, TypeScript, Tailwind CSS, and MDX.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with PostCSS
- **Content:** MDX via [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote)
- **Fonts:** Google Fonts (Domine, Inter, Roboto Slab) via `next/font`

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The site will be available at [https://arnaugiro.com](https://arnaugiro.com).

### Build

```bash
npm run build
```

### Production

```bash
npm run start
```

## Project Structure

```
arnaugiro/
├── app/                    # Next.js App Router pages
│   ├── about/              # About page
│   ├── contact/            # Contact page
│   ├── projects/           # Projects listing + [slug] detail pages
│   ├── stories/            # Stories listing
│   ├── work/               # Work listing + [slug] detail pages
│   ├── globals.css         # Global styles and CSS variables
│   ├── icon.png            # Favicon
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Homepage
│   ├── robots.ts           # Search engine crawling rules
│   └── sitemap.ts          # Dynamic sitemap generation
├── components/             # Reusable React components
│   ├── Header.tsx          # Site header with hamburger navigation
│   ├── MDXContent.tsx      # MDX renderer
│   ├── MobileMenu.tsx      # Navigation menu (mobile + desktop)
│   ├── PortfolioCard.tsx   # Card for Work/Project items
│   ├── SectionPreview.tsx  # Homepage section with title + content
│   └── StoryCard.tsx       # Card for Story items
├── content/                # MDX content files
│   ├── projects/           # Project articles (.mdx)
│   ├── stories/            # Story links (.mdx)
│   └── work/               # Work case studies (.mdx)
├── lib/                    # Utility functions
│   ├── content.ts          # Content loading and parsing
│   └── mdx.ts              # MDX compilation
├── public/                 # Static assets
│   └── images/             # Images for work, projects, and about
├── CONTENT_GUIDE.md        # Guide for adding new content
└── DESIGN_SYSTEM.md        # Visual design system documentation
```

## Pages

| Route | Description |
|---|---|
| `/` | Homepage with hero text, Stories, Work, and Projects previews |
| `/about` | Bio, experience, and skills with portrait photo |
| `/stories` | List of published articles (external links) |
| `/work` | Portfolio grid of professional work |
| `/work/[slug]` | Work case study detail page |
| `/projects` | Portfolio grid of personal projects |
| `/projects/[slug]` | Project detail page with zigzag layout |
| `/contact` | Stylized email display |

## Content Management

All content is managed through MDX files in the `/content` directory. See [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) for detailed instructions on adding new stories, work articles, and projects.

### Quick Reference

- **Stories:** `/content/stories/*.mdx` - External article links with title, date, description
- **Work:** `/content/work/*.mdx` - Case studies with company, thumbnail, and images
- **Projects:** `/content/projects/*.mdx` - Personal projects with zigzag layout sections

## Design System

The site follows a consistent visual design system documented in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md).

### Key Design Decisions

- **White background** with dark grey (`#1a1a1a`) text
- **Three accent colors** identify content types: pink (Stories), blue (Work), yellow (Projects)
- **Typography:** Domine for headings, Inter for body, Roboto Slab for section titles
- **Two-column layout** (15%/85%) for section headers across all pages
- **Text hierarchy** uses explicit colors (`#1a1a1a` primary, `#999` secondary) instead of opacity
- **Links** show underline only on hover, with matching text color

## SEO

- Global metadata with OpenGraph and Twitter cards in `layout.tsx`
- Per-page metadata for all static pages
- Dynamic metadata generation for Work and Project detail pages
- `robots.ts` for crawler configuration
- `sitemap.ts` for automatic sitemap generation covering all pages
- Favicon at `app/icon.png`

## License

Private - All rights reserved.
