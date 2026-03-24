# SaaS Blocks Kit

A collection of 10 beautiful, production-ready landing page sections built with Next.js 15, shadcn/ui, Tailwind CSS v4, and TypeScript.

This project serves as **both the product itself and its own live demo** — the `/` route renders a complete SaaS landing page (FlowSync), and `/blocks` shows the blocks catalog.

---

## What's Included

| # | Block | Description |
|---|-------|-------------|
| 1 | **HeroSection** | Full-screen hero with gradient background, glow effects, animated badge, dual CTAs, and an app preview mockup |
| 2 | **LogosSection** | Social proof bar with styled company text logos and hover effects |
| 3 | **FeaturesGrid** | 3×2 grid of feature cards with Lucide icons and color-coded hover gradients |
| 4 | **BentoGrid** | Asymmetric bento layout (1 large + 3 small cards) with inline mini-visualizations |
| 5 | **HowItWorks** | 3-step process with number badges, icons, and a connecting gradient line |
| 6 | **PricingSection** | 3-tier pricing with monthly/annual toggle, popular badge, and feature checklists |
| 7 | **TestimonialsSection** | Masonry grid of 6 testimonial cards with star ratings, avatars, name, role, and company |
| 8 | **FAQSection** | Accordion-based FAQ with 8 questions and smooth animations |
| 9 | **CTASection** | Full-width CTA card with gradient glow, email capture, and trust badges |
| 10 | **FooterSection** | 4-column footer with logo, navigation links, social icons, and system status |

---

## Tech Stack

- **[Next.js 15](https://nextjs.org/)** — App Router, React Server Components, static export
- **[TypeScript](https://www.typescriptlang.org/)** — Full type safety throughout
- **[Tailwind CSS v4](https://tailwindcss.com/)** — Utility-first styling with custom dark theme
- **[shadcn/ui](https://ui.shadcn.com/)** — New York style, Accordion, Badge, Switch components
- **[Lucide React](https://lucide.dev/)** — Icon library
- **[Base UI](https://base-ui.com/)** — Headless primitives powering shadcn components

---

## Design System

- **Background**: `#0a0a0a` (near-black)
- **Card background**: `#111111`
- **Border color**: `#1f1f1f`
- **Accent**: Indigo → Violet gradient (`from-indigo-500 to-violet-600`)
- **Typography**: Geist Sans (headings + body), Geist Mono (code)
- **Style**: Dark mode default, Vercel/Linear aesthetic

---

## Getting Started

### Prerequisites

- Node.js 18.17+
- npm 9+

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to see the full demo landing page.

Open [http://localhost:3000/blocks](http://localhost:3000/blocks) to browse the blocks catalog.

---

## How to Use the Blocks

Each block lives in `src/components/blocks/`. To use a block in your project:

1. Copy the component file to your project
2. Import and render it anywhere in your app:

```tsx
import { HeroSection } from "@/components/blocks/HeroSection";

export default function Page() {
  return <HeroSection />;
}
```

### Customization

Each block uses plain Tailwind CSS classes — no custom plugins required. To customize:

- **Colors**: Replace `indigo-500`/`violet-600` with any Tailwind color
- **Content**: Edit the static data arrays at the top of each component
- **Layout**: Adjust grid columns, padding, and spacing via Tailwind utilities
- **Dark/Light**: The project is dark-first; swap background and text colors for a light variant

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Full demo landing page (/)
│   ├── globals.css         # Global styles + CSS variables
│   └── blocks/
│       └── page.tsx        # Blocks catalog (/blocks)
├── components/
│   ├── blocks/
│   │   ├── HeroSection.tsx
│   │   ├── LogosSection.tsx
│   │   ├── FeaturesGrid.tsx
│   │   ├── BentoGrid.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── PricingSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── FAQSection.tsx
│   │   ├── CTASection.tsx
│   │   └── FooterSection.tsx
│   └── ui/
│       ├── accordion.tsx   # shadcn/ui accordion
│       ├── badge.tsx       # shadcn/ui badge
│       ├── button.tsx      # shadcn/ui button
│       └── switch.tsx      # shadcn/ui switch
└── lib/
    └── utils.ts            # cn() utility
```

---

## License

**Single-use commercial license.** By purchasing SaaS Blocks Kit you may:

- Use in one (1) commercial project
- Modify and customize the code
- Use in client projects (counts as one use per client)
- Deploy to production

You may **not**:

- Resell or redistribute the source files
- Use in more than one project without purchasing additional licenses
- Sub-license the kit to third parties
- Claim authorship of the kit itself

For multi-project or team licenses, contact the author.

---

Built with care. Sold on [Gumroad](https://gumroad.com).
