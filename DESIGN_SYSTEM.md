# Visual Design System - arnaugiro.com

**Last Updated:** February 14, 2026

This document captures the complete visual design system used across arnaugiro.com, including colors, typography, spacing, layouts, and component styles.

---

## Color Palette

### Core Colors
- **Background:** `#ffffff` (White)
- **Foreground/Text:** `#1a1a1a` (Very Dark Grey)

### Accent Colors (Section Identifiers)
- **Pink:** `#e8488b` (Stories)
- **Light Blue:** `#43acf1` (Work)
- **Yellow:** `#f3e941` (Projects)

### Other Accent Colors
- **Red:** `#cf2e2e`
- **Orange:** `#ff6900`
- **Blue:** `#0693e3`
- **Purple:** `#9b51e0`

### Text Hierarchy Colors
- **Primary Text:** `#1a1a1a` (headings, body content)
- **Secondary Text:** `#999999` (dates, locations, metadata, subtitles)
- **More Links:** `#b0b0b0` (deprecated - removed in favour of title links)

### UI Elements
- **Button Background:** `#32373c` (Dark Gray)
- **Border Light:** `#e5e5e5` (section dividers in About page)
- **Blockquote Border:** `#ccc` (grey left border)

---

## Typography

### Font Families

1. **Domine** (Serif) - Used for headings
   - Weights: 400, 500, 600, 700
   - CSS Variable: `--font-heading`
   - Fallback: Georgia, serif

2. **Inter** (Sans-serif) - Used for body text
   - Weights: Variable
   - CSS Variable: `--font-body`
   - Fallback: Helvetica, Arial, sans-serif

3. **Roboto Slab** (Slab Serif) - Used for section titles (Stories, Work, Projects)
   - Weights: 400, 700
   - CSS Variable: `--font-slab`
   - Fallback: sans-serif

### Type Scale & Usage

#### Headings (Font: Domine, Weight: 700, Letter-spacing: 0.02em)
- **H1:** 2.5rem (40px) - About page title
- **H1:** text-3xl (1.875rem/30px) - Detail page titles
- **H2:** text-xl (1.25rem/20px) - Zigzag section headings
- **H3:** 24px - Section titles (Stories, Work, Projects) in Roboto Slab, font-weight: 400
- **H4:** text-lg (1.125rem/18px) - Story card titles, experience titles
- **H5:** text-lg (18px) - Experience position titles, skill category headings

#### Body Text (Font: Inter)
- **Content:** text-sm (0.875rem/14px) - Article content, descriptions, About page body
- **Secondary:** text-xs (0.75rem/12px) - Dates, locations, website links, metadata

#### Hero Text (Homepage)
- **Size:** text-xl md:text-2xl
- **Weight:** Bold
- **Line Height:** leading-relaxed

### Text Styling
- **Links:** Color inherits from `--color-foreground`, no underline by default
- **Link Hover:** Underline appears, `text-decoration-color: currentColor` (matches link text color)
- **Strong/Bold in MDX:** Uses Domine (heading font), weight: 700

---

## Spacing & Layout

### Container Widths
- **Main Content:** `max-w-5xl` (64rem/1024px) with `px-6` horizontal padding
- **About Page Title Section:** `max-w-5xl` with `px-6 pt-12 pb-8`

### Two-Column Layout (15% / 85%)
Used across the site for section headers + content:
- **Left Column:** `md:w-[15%] shrink-0` - Contains section divider bar + title
- **Right Column:** `md:w-[85%]` - Contains the actual content
- **Gap:** `gap-4 md:gap-0`

### Section Divider Bar
- **Width:** 33px
- **Height:** 5px
- **Color:** Matches section accent color
- **Margin-bottom:** 0.75rem

### Padding & Margins
- **Page Container:** `px-6 py-8`
- **Header:** `py-4`
- **Section Bottom Margin:** `mb-16`
- **Intro Section Top Margin:** `mt-8`

### Grid Systems

#### Portfolio Grid (Work/Projects)
- **Mobile:** 2 columns (`grid-cols-2`)
- **Desktop:** 3 columns (`md:grid-cols-3`)
- **Gap:** `gap-4`

---

## Component Styles

### Header
- **Layout:** Flexbox, space-between alignment
- **Logo:** 50x50px image
- **Navigation:** Hamburger menu on all screen sizes
  - Mobile: Full-screen overlay
  - Desktop: Centered horizontal dropdown below header
- **Hamburger Bars:** `bg-foreground`, 6px wide, 0.5px tall, gap-1.5

### Story Cards
- **Padding:** `py-3` (first child removes top padding for alignment)
- **Date:**
  - Font: Inter (body)
  - Size: text-xs (12px)
  - Color: `#999`
  - Format: DD/MM/YYYY
  - Hidden on homepage, visible on Stories page
- **Title:**
  - Font: Domine (heading), bold
  - Size: text-lg (18px)
  - Title is the clickable link (not the whole card)
- **Description:**
  - Font: Inter (body)
  - Size: text-sm (14px)
  - Color: `#1a1a1a`

### Portfolio Cards (Work/Projects)
- **Image Container:** Square aspect ratio, object-contain
- **Title:** Centered, appears on hover
- **Hover Effect:** Image fades out (opacity-0), white background with title appears
- **Title Color:** `text-foreground`

### Section Preview (Homepage)
- **Layout:** Two-column (15% / 85%)
- **Title:** 24px, Roboto Slab, font-weight: normal, accent color
- **Title Link:** Wraps the title, links to the full section page
- **Section Divider:** Colored bar matching accent color

### Contact Page
- **Layout:** Centered (`text-center py-16`)
- **Email:** Displayed as styled text (not a link)
  - "h" in pink (`#e8488b`)
  - "e" in blue (`#43acf1`)
  - "y" in yellow (`#f3e941`)
  - "@arnaugiro.com" in default black
  - Font: Domine (heading), bold, text-3xl, letter-spacing: 0.02em

### About Page
- **Portrait:** Left column (15%), max-width 120px
- **Title + Social:** Right column (85%), aligned to bottom of image (`md:items-end`)
- **Social Icons:** X and LinkedIn, black SVG icons inline with title
- **Sections:** Bio, Exp, Skills - separated by light borders
- **Experience Entries:**
  - Position | Company: text-lg, bold, `#1a1a1a`
  - Date · Location: text-xs, `#999`
  - Website · Description: text-xs, `#999`
  - Body content: text-sm (14px)
- **Skills:** Two-column grid, bullet lists in `#1a1a1a`

### Project Detail Pages (Zigzag)
- **Header:** Logo + title inline
- **Layout:** Alternating image/text sections (50/50 split)
  - Even sections: image left, text right
  - Odd sections: image right, text left
- **Images:** Natural aspect ratio (`w-full h-auto`)
- **Content:** text-sm (14px), color `#1a1a1a`
- **Section Headings:** text-xl, bold
- **Dividers:** `border-b border-gray-100 my-12` between sections

### Work Detail Pages
- **Header:** Logo + title inline
- **Subtitle:** Company · Website in text-xs, color `#999`
- **Content:** text-sm (14px), color `#1a1a1a`
- **Image Gallery:** 2-column grid below content

---

## Responsive Breakpoints

### Mobile-First Approach
- **Mobile:** Default (< 768px)
- **Desktop:** `md:` prefix (>= 768px)

### Key Responsive Changes
1. **Header Navigation:** Hamburger on all sizes; dropdown centered horizontally on desktop
2. **Two-Column Layout:** Stacks vertically on mobile, side-by-side on desktop
3. **Typography:** Smaller on mobile (e.g., text-xl -> md:text-2xl)
4. **Grid Columns:** 2 on mobile, 3 on desktop

---

## Interaction Design

- **Link Hover:** Underline appears in the same color as the link text
- **No Opacity Effects:** Hover states do not use opacity/transparency changes
- **Portfolio Card Hover:** Image fades out, title appears on white background
- **Clean Links:** No underlines by default on any links

---

## SEO

- **Global Metadata:** Defined in `app/layout.tsx` with title template, OpenGraph, and Twitter cards
- **Per-Page Metadata:** Each page exports its own `metadata` or `generateMetadata`
- **Dynamic Pages:** Work and Project detail pages generate metadata from content
- **robots.ts:** Allows all crawlers, points to sitemap
- **sitemap.ts:** Dynamically generates sitemap for all static and dynamic pages
- **Favicon:** `app/icon.png`

---

## Component Checklist

When creating new components, ensure they follow these patterns:

- [ ] Use Domine for headings, Inter for body text, Roboto Slab for section titles only
- [ ] Use explicit colors for text hierarchy (`#1a1a1a` primary, `#999` secondary)
- [ ] Apply underline-on-hover for links with matching color
- [ ] Do not use opacity for text hierarchy or hover effects
- [ ] Include proper spacing (refer to spacing patterns)
- [ ] Use semantic HTML elements
- [ ] Follow the 15%/85% two-column layout for section headers
- [ ] Add responsive breakpoints where needed
- [ ] Follow the established color palette (pink/blue/yellow for sections)
- [ ] Test on both mobile and desktop viewports

---

*This design system ensures visual consistency across all pages and components on arnaugiro.com.*
