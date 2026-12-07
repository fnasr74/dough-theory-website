import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "The counter", href: "/#featured" },
      { label: "Best sellers", href: "/#bestsellers" },
      { label: "Boxes of 6 & 12", href: "/#featured" },
      { label: "Catering", href: "/#newsletter" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Zamalek — 14 Brazil St.", href: "/#newsletter" },
      { label: "Sheikh Zayed — Arkan", href: "/#newsletter" },
      { label: "Opening hours", href: "/#newsletter" },
      { label: "Get directions", href: "/#newsletter" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our craft", href: "/#story" },
      { label: "Reviews", href: "/#reviews" },
      { label: "Contact", href: "mailto:hello@doughtheory.co" },
      { label: "Careers", href: "mailto:hello@doughtheory.co" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-cream dt-grain">
      <Container className="pt-[clamp(3rem,6vw,5rem)]">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="font-display text-[1.5rem] leading-none tracking-tight">
              DOUGH THEORY
            </p>
            <p className="mt-4 max-w-[34ch] text-body-sm leading-relaxed text-cream/60">
              A small bakery in Cairo making donuts the long way. Cold fermented,
              hand glazed, baked once a day.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="mailto:hello@doughtheory.co"
                className="rounded-[var(--r-pill)] border border-cream/20 px-4 py-2 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-cream/80 transition-colors hover:border-cream hover:text-cream"
              >
                hello@doughtheory.co
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[var(--r-pill)] border border-cream/20 px-4 py-2 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-cream/80 transition-colors hover:border-cream hover:text-cream"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-cream/60">
                  {column.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="dt-link text-body-sm text-cream/70 transition-colors hover:text-cream"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 overflow-hidden">
          <p className="whitespace-nowrap font-display text-[clamp(2.75rem,12.5vw,11rem)] leading-[0.78] tracking-[-0.05em] text-cream/10">
            DOUGH THEORY
          </p>
        </div>

        <Divider className="mt-8 bg-cream/15" />

        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-cream/60">
            © 2026 Dough Theory · Cairo, Egypt
          </p>
          <div className="flex flex-wrap gap-5">
            {["Privacy", "Terms", "Allergens"].map((item) => (
              <Link
                key={item}
                href="/design-system"
                className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-cream/60 transition-colors hover:text-cream"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        <p className="border-t border-cream/10 pb-6 pt-5 text-center font-mono text-[0.5rem] uppercase tracking-[0.16em] text-cream/50">
          Site made by <span className="text-cream/80">FarisNasr</span>
        </p>
      </Container>
    </footer>
  );
}
