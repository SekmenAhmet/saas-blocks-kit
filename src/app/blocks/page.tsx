import Link from "next/link";
import {
  BarChart3,
  Building2,
  Grid3X3,
  Layout,
  ListChecks,
  CreditCard,
  MessageSquare,
  HelpCircle,
  Megaphone,
  Footprints,
  Zap,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

const blocks = [
  {
    id: "hero",
    name: "Hero Section",
    description:
      "Full-screen hero with gradient background, glow effects, animated badge, two CTAs, and an app mockup preview with live stats.",
    icon: Layout,
    tags: ["Hero", "CTA", "Gradient"],
    color: "indigo",
  },
  {
    id: "logos",
    name: "Logos Section",
    description:
      "Social proof bar featuring styled text logos of well-known companies with subtle hover effects and divider treatment.",
    icon: Building2,
    tags: ["Social Proof", "Logos"],
    color: "violet",
  },
  {
    id: "features",
    name: "Features Grid",
    description:
      "3×2 grid of feature cards each with a Lucide icon, title, description, and color-coded gradient hover state.",
    icon: Grid3X3,
    tags: ["Features", "Grid", "Icons"],
    color: "blue",
  },
  {
    id: "bento",
    name: "Bento Grid",
    description:
      "Asymmetric bento layout with one large card and three small cards, each highlighting a core product value with inline mini-visualizations.",
    icon: BarChart3,
    tags: ["Bento", "Cards", "Visualization"],
    color: "emerald",
  },
  {
    id: "how-it-works",
    name: "How It Works",
    description:
      "Three-step process section with large number badges, icons, titles, descriptions, and a connecting gradient line on desktop.",
    icon: ListChecks,
    tags: ["Steps", "Process", "Onboarding"],
    color: "yellow",
  },
  {
    id: "pricing",
    name: "Pricing Section",
    description:
      "Three-tier pricing with monthly/annual toggle, popular badge, feature checklists, and distinct CTA styling per tier.",
    icon: CreditCard,
    tags: ["Pricing", "Toggle", "Cards"],
    color: "orange",
  },
  {
    id: "testimonials",
    name: "Testimonials Section",
    description:
      "Masonry-style testimonial grid with 6 cards featuring star ratings, quotes, colored avatar initials, name, role, and company.",
    icon: MessageSquare,
    tags: ["Testimonials", "Masonry", "Social Proof"],
    color: "rose",
  },
  {
    id: "faq",
    name: "FAQ Section",
    description:
      "Accordion-based FAQ with 8 questions and answers, smooth open/close animations, and hover state border highlights.",
    icon: HelpCircle,
    tags: ["FAQ", "Accordion", "Support"],
    color: "purple",
  },
  {
    id: "cta",
    name: "CTA Section",
    description:
      "Full-width dark CTA card with glow background, big headline, email capture input, primary button, and trust badges.",
    icon: Megaphone,
    tags: ["CTA", "Email Capture", "Conversion"],
    color: "indigo",
  },
  {
    id: "footer",
    name: "Footer Section",
    description:
      "Four-column footer with logo, product links, company links, resource links, legal links, social icons, and system status.",
    icon: Footprints,
    tags: ["Footer", "Navigation", "Social"],
    color: "zinc",
  },
];

const colorMap: Record<string, { tag: string; icon: string; border: string; glow: string }> = {
  indigo: {
    tag: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    icon: "bg-indigo-500/10 text-indigo-400",
    border: "hover:border-indigo-500/30",
    glow: "group-hover:shadow-indigo-500/5",
  },
  violet: {
    tag: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    icon: "bg-violet-500/10 text-violet-400",
    border: "hover:border-violet-500/30",
    glow: "group-hover:shadow-violet-500/5",
  },
  blue: {
    tag: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    icon: "bg-blue-500/10 text-blue-400",
    border: "hover:border-blue-500/30",
    glow: "group-hover:shadow-blue-500/5",
  },
  emerald: {
    tag: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    icon: "bg-emerald-500/10 text-emerald-400",
    border: "hover:border-emerald-500/30",
    glow: "group-hover:shadow-emerald-500/5",
  },
  yellow: {
    tag: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    icon: "bg-yellow-500/10 text-yellow-400",
    border: "hover:border-yellow-500/30",
    glow: "group-hover:shadow-yellow-500/5",
  },
  orange: {
    tag: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    icon: "bg-orange-500/10 text-orange-400",
    border: "hover:border-orange-500/30",
    glow: "group-hover:shadow-orange-500/5",
  },
  rose: {
    tag: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    icon: "bg-rose-500/10 text-rose-400",
    border: "hover:border-rose-500/30",
    glow: "group-hover:shadow-rose-500/5",
  },
  purple: {
    tag: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    icon: "bg-purple-500/10 text-purple-400",
    border: "hover:border-purple-500/30",
    glow: "group-hover:shadow-purple-500/5",
  },
  zinc: {
    tag: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
    icon: "bg-zinc-500/10 text-zinc-400",
    border: "hover:border-zinc-500/30",
    glow: "group-hover:shadow-zinc-500/5",
  },
};

export default function BlocksPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-lg">SaaS Blocks Kit</span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          View demo
        </Link>
      </nav>

      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-sm text-indigo-400 mb-6">
            <Zap className="w-3.5 h-3.5" />
            10 production-ready sections
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-5 tracking-tight">
            Blocks Catalog
          </h1>
          <p className="max-w-2xl mx-auto text-white/50 text-lg leading-relaxed">
            Every section included in SaaS Blocks Kit. Built with Next.js 15,
            shadcn/ui, Tailwind CSS v4, and TypeScript. Copy, customize, and
            ship.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-10">
            {[
              { value: "10", label: "Sections" },
              { value: "100%", label: "TypeScript" },
              { value: "Dark", label: "Mode default" },
              { value: "v4", label: "Tailwind CSS" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-white/30 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Blocks grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {blocks.map((block, index) => {
            const Icon = block.icon;
            const colors = colorMap[block.color] ?? colorMap.indigo;

            return (
              <div
                key={block.id}
                className={`group bg-[#111111] border border-[#1f1f1f] rounded-2xl p-6 transition-all duration-300 ${colors.border} hover:shadow-xl ${colors.glow}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`inline-flex p-2.5 rounded-xl ${colors.icon}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-white/20 text-xs font-mono">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-white font-semibold text-lg mb-2">
                  {block.name}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-5">
                  {block.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {block.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${colors.tag}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link to demo */}
                <Link
                  href={`/#${block.id}`}
                  className="inline-flex items-center gap-1.5 text-white/40 hover:text-white/70 text-xs transition-colors group-hover:text-white/60"
                >
                  View in demo
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Tech stack */}
        <div className="mt-20 bg-[#111111] border border-[#1f1f1f] rounded-2xl p-8">
          <h2 className="text-white font-semibold text-xl mb-6">Tech Stack</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: "Next.js 15", desc: "App Router, RSC" },
              { name: "TypeScript", desc: "Full type safety" },
              { name: "Tailwind CSS v4", desc: "Utility-first CSS" },
              { name: "shadcn/ui", desc: "New York style" },
            ].map((tech) => (
              <div
                key={tech.name}
                className="bg-[#0d0d0d] border border-[#1f1f1f] rounded-xl p-4"
              >
                <div className="text-white font-medium text-sm mb-1">
                  {tech.name}
                </div>
                <div className="text-white/30 text-xs">{tech.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <p className="text-white/30 text-sm mb-4">
            Ready to use these sections in your project?
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 shadow-lg shadow-indigo-500/25"
          >
            See full demo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
