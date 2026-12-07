import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { Chip } from "@/components/ui/Chip";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Divider } from "@/components/ui/Divider";
import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Design System",
  description: "Colour, typography, spacing, radius, shadows and components.",
  alternates: { canonical: "/design-system" },
  robots: { index: false, follow: false },
};

const palette = [
  { name: "Cream", token: "--cream", hex: "#F7F0E4", note: "Page surface" },
  { name: "Paper", token: "--paper", hex: "#FDFAF4", note: "Cards, inputs" },
  { name: "Sand", token: "--sand", hex: "#ECDFCC", note: "Secondary surface" },
  { name: "Ink", token: "--ink", hex: "#1A120E", note: "Primary text" },
  { name: "Chocolate", token: "--chocolate", hex: "#2B1B13", note: "Dark sections" },
  { name: "Cocoa", token: "--cocoa", hex: "#4A2C1D", note: "Borders on dark" },
  { name: "Strawberry", token: "--strawberry", hex: "#E4778C", note: "Accent / CTA" },
  {
    name: "Strawberry soft",
    token: "--strawberry-soft",
    hex: "#F7D9DE",
    note: "Accent surface",
  },
  { name: "Pistachio", token: "--pistachio", hex: "#9CAE7B", note: "Dietary tags" },
  { name: "Butter", token: "--butter", hex: "#EFC46B", note: "Highlight" },
];

const typeSpecimen = [
  { label: "Display / 116", cls: "font-display text-display leading-[0.92] tracking-tight", text: "Dough Theory" },
  { label: "H1 / 68", cls: "font-display text-h1 leading-[1.02]", text: "A theory of dough" },
  { label: "H2 / 48", cls: "font-display text-h2", text: "Baked at eight, gone by noon" },
  { label: "H3 / 30", cls: "font-display text-h3", text: "Brown butter pistachio" },
  { label: "H4 / 22", cls: "font-display text-h4", text: "The seasonal counter" },
  { label: "Body large / 18", cls: "text-body-lg max-w-[52ch] leading-relaxed", text: "Forty-eight hours of cold fermentation, a dough that stays soft for a day, and glazes made in-house every morning." },
  { label: "Body / 16", cls: "text-body max-w-[60ch] leading-body text-muted", text: "Every donut starts as a theory: a ratio, a temperature, a resting time. We test it, we taste it, and only then does it earn a name on the board." },
  { label: "Small / 14", cls: "text-body-sm max-w-[52ch] text-muted", text: "Contains gluten, dairy and eggs. Made in a kitchen that handles nuts." },
  { label: "Eyebrow / 11 mono", cls: "font-mono text-eyebrow uppercase tracking-[0.16em] text-muted", text: "Est. 2026 — Cairo" },
];

const spacing = [
  { name: "--space-2", value: "8px", width: "w-2" },
  { name: "--space-3", value: "12px", width: "w-3" },
  { name: "--space-4", value: "16px", width: "w-4" },
  { name: "--space-6", value: "24px", width: "w-6" },
  { name: "--space-8", value: "32px", width: "w-8" },
  { name: "--space-12", value: "48px", width: "w-12" },
  { name: "--space-16", value: "64px", width: "w-16" },
  { name: "--space-24", value: "96px", width: "w-24" },
];

const radii = [
  { name: "sm", value: "0.625rem" },
  { name: "md", value: "0.875rem" },
  { name: "lg", value: "1.25rem" },
  { name: "xl", value: "1.75rem" },
  { name: "2xl", value: "2.25rem" },
  { name: "pill", value: "999px" },
];

const shadows = [
  { name: "sh-sm", cls: "shadow-[var(--sh-sm)]" },
  { name: "sh-card", cls: "shadow-[var(--sh-card)]" },
  { name: "sh-lift", cls: "shadow-[var(--sh-lift)]" },
];

const nav = [
  ["01", "Colour", "#colour"],
  ["02", "Type", "#type"],
  ["03", "Buttons", "#buttons"],
  ["04", "Tags", "#tags"],
  ["05", "Forms", "#forms"],
  ["06", "Products", "#products"],
  ["07", "Foundations", "#foundations"],
  ["08", "Motion", "#motion"],
];

function BlockHeading({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <Eyebrow>
          {index} — {title}
        </Eyebrow>
        <h2 className="mt-4 font-display text-h2 leading-[1.05]">{title}</h2>
      </div>
      <p className="max-w-sm text-body-sm leading-relaxed text-muted">{description}</p>
    </div>
  );
}

export default function DesignSystemPage() {
  return (
    <main className="flex-1 pb-24">
      {/* — Top bar ------------------------------------------------------- */}
      <header className="sticky top-0 z-40 border-b border-line bg-cream/85 backdrop-blur-md">
        <Container className="flex h-[var(--header-h)] items-center justify-between gap-6">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-[1.0625rem] tracking-tight">DOUGH THEORY</span>
            <span className="hidden font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-muted sm:inline">
              Design system v1
            </span>
          </div>
          <nav className="hidden items-center gap-5 lg:flex">
            {nav.map(([, label, href]) => (
              <a
                key={href}
                href={href}
                className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
              >
                {label}
              </a>
            ))}
          </nav>
          <Button size="sm" href="/" variant="outline">
            Home
          </Button>
        </Container>
      </header>

      {/* — Intro --------------------------------------------------------- */}
      <Section space="tight" tone="cream">
        <Container>
          <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <Eyebrow>Foundations / v1.0</Eyebrow>
              <h1 className="mt-5 font-display text-display leading-[0.9] tracking-[-0.03em]">
                The visual
                <br />
                language of
                <br />
                <span className="italic text-strawberry-ink">Dough Theory.</span>
              </h1>
            </div>
            <div className="space-y-6">
              <p className="text-body-lg leading-relaxed text-muted">
                Warm cream, deep chocolate and a soft strawberry accent. Editorial
                headings, mono details, rounded cards and slow, deliberate motion —
                built as tokens first, so every page after this one stays consistent.
              </p>
              <div className="flex flex-wrap gap-2">
                <Tag tone="outline">10 colour tokens</Tag>
                <Tag tone="outline">9 type steps</Tag>
                <Tag tone="outline">3 font families</Tag>
                <Tag tone="outline">13 components</Tag>
              </div>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-[var(--r-2xl)] border border-line">
            <Image
              src="/images/hero-box.jpg"
              alt="A box of six glazed donuts on a cream table"
              width={1248}
              height={832}
              priority
              className="h-[clamp(14rem,34vw,26rem)] w-full object-cover"
            />
          </div>
        </Container>
      </Section>

      {/* — 01 Colour ----------------------------------------------------- */}
      <Section id="colour" tone="paper">
        <Container>
          <BlockHeading
            index="01"
            title="Colour"
            description="Three brand colours — cream, chocolate and strawberry — plus sand and pistachio as support. Keep 90% neutral, 10% accent."
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {palette.map((c) => (
              <div key={c.token} className="flex flex-col gap-3">
                <div
                  className="dt-swatch h-24 rounded-[var(--r-lg)]"
                  style={{ backgroundColor: `var(${c.token})` }}
                />
                <div>
                  <p className="text-body-sm font-medium leading-tight">{c.name}</p>
                  <p className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-muted">
                    {c.hex}
                  </p>
                  <p className="mt-1 text-[0.75rem] text-muted-soft">{c.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-3 md:grid-cols-3">
            <div className="rounded-[var(--r-lg)] bg-cream p-6">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-muted">
                On cream
              </p>
              <p className="mt-3 font-display text-h4">Ink text — 14.6:1</p>
              <p className="mt-1 text-body-sm text-muted">Muted text — 5.4:1, AA</p>
            </div>
            <div className="rounded-[var(--r-lg)] bg-ink p-6 text-cream dt-grain">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-cream/60">
                On chocolate
              </p>
              <p className="mt-3 font-display text-h4">Cream text — 14.6:1</p>
              <p className="mt-1 text-body-sm text-cream/70">Cream 70% — 8.1:1</p>
            </div>
            <div className="rounded-[var(--r-lg)] bg-strawberry-soft p-6">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-strawberry-ink/70">
                On strawberry soft
              </p>
              <p className="mt-3 font-display text-h4 text-strawberry-ink">
                Strawberry ink — 6.8:1
              </p>
              <p className="mt-1 text-body-sm text-strawberry-ink/80">
                Never set body copy in plain strawberry.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* — 02 Typography ------------------------------------------------- */}
      <Section id="type" tone="cream">
        <Container>
          <BlockHeading
            index="02"
            title="Typography"
            description="Fraunces carries the editorial voice, Geist keeps the interface quiet, JetBrains Mono labels every number, price and tag."
          />
          <div className="divide-y divide-line border-y border-line">
            {typeSpecimen.map((t) => (
              <div
                key={t.label}
                className="grid gap-3 py-6 md:grid-cols-[11rem_1fr] md:items-baseline"
              >
                <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-soft">
                  {t.label}
                </span>
                <p className={t.cls}>{t.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { name: "Fraunces", role: "Display / editorial", cls: "font-display text-[2rem]" },
              { name: "Geist", role: "Interface / body", cls: "font-body text-[2rem]" },
              { name: "JetBrains Mono", role: "Labels / numbers", cls: "font-mono text-[2rem]" },
            ].map((f) => (
              <div key={f.name} className="rounded-[var(--r-lg)] border border-line bg-paper p-6">
                <p className={f.cls}>Aa</p>
                <p className="mt-4 text-body-sm font-medium">{f.name}</p>
                <p className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-muted">
                  {f.role}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* — 03 Buttons ---------------------------------------------------- */}
      <Section id="buttons" tone="paper">
        <Container>
          <BlockHeading
            index="03"
            title="Buttons"
            description="Pill shaped, one pixel of lift on hover, a warm shadow and a 240ms ease-out. Outline inverts to ink; ghost stays quiet."
          />
          <div className="grid gap-10 lg:grid-cols-[1fr_auto]">
            <div className="space-y-8">
              <div>
                <p className="mb-4 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-muted">
                  Variants
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="lg">Order a box</Button>
                  <Button size="lg" variant="accent">
                    See the menu
                  </Button>
                  <Button size="lg" variant="outline">
                    Our craft
                  </Button>
                  <Button size="lg" variant="ghost">
                    Find us →
                  </Button>
                </div>
              </div>

              <div>
                <p className="mb-4 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-muted">
                  Sizes — sm / md / lg
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>
              </div>

              <div>
                <p className="mb-4 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-muted">
                  Disabled
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Button disabled>Sold out</Button>
                  <Button variant="outline" disabled>
                    Sold out
                  </Button>
                </div>
              </div>
            </div>

            <div className="w-full max-w-xs rounded-[var(--r-xl)] border border-dashed border-line-strong p-6 lg:w-72">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-muted">
                Interaction spec
              </p>
              <ul className="mt-4 space-y-2 text-body-sm text-muted">
                <li>Height 36 / 44 / 54px</li>
                <li>Radius 999px</li>
                <li>Hover: −2px, shadow-lift</li>
                <li>Focus: 2px strawberry ring, 3px offset</li>
                <li>Ease: cubic-bezier(.16,1,.3,1)</li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* — 04 Tags & chips ----------------------------------------------- */}
      <Section id="tags" tone="cream">
        <Container>
          <BlockHeading
            index="04"
            title="Tags & filters"
            description="Mono, uppercase, tightly tracked: the detail that makes the brand read as a product studio rather than a bakery template."
          />
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="ink">Signature</Tag>
            <Tag tone="strawberry">Seasonal</Tag>
            <Tag tone="pistachio">Vegan</Tag>
            <Tag tone="butter">New</Tag>
            <Tag tone="outline">Gluten free</Tag>
            <Tag tone="cream">Sold out</Tag>
          </div>

          <Divider className="my-8" />

          <div className="flex flex-wrap items-center gap-2">
            <Chip selected>All</Chip>
            <Chip>Signature</Chip>
            <Chip>Classic</Chip>
            <Chip>Seasonal</Chip>
            <Chip>Boxes</Chip>
          </div>
        </Container>
      </Section>

      {/* — 05 Forms ------------------------------------------------------ */}
      <Section id="forms" tone="paper">
        <Container>
          <BlockHeading
            index="05"
            title="Form fields"
            description="Quiet paper inputs with a 1px rule, mono labels and a soft strawberry focus ring. Built for the catering and contact forms."
          />
          <div className="grid gap-6 rounded-[var(--r-2xl)] border border-line bg-cream p-6 sm:p-8 md:grid-cols-2">
            <Field label="Name" htmlFor="ds-name">
              <Input id="ds-name" placeholder="Faris Ahmed" />
            </Field>
            <Field label="Phone / WhatsApp" htmlFor="ds-phone">
              <Input id="ds-phone" type="tel" placeholder="+20 100 000 0000" />
            </Field>
            <Field label="Occasion" htmlFor="ds-occasion">
              <Select id="ds-occasion" defaultValue="">
                <option value="" disabled>
                  Choose one
                </option>
                <option>Birthday</option>
                <option>Office</option>
                <option>Wedding</option>
              </Select>
            </Field>
            <Field label="Number of boxes" htmlFor="ds-qty" hint="Minimum 2 boxes for catering.">
              <Input id="ds-qty" type="number" min={2} placeholder="2" />
            </Field>
            <Field label="Notes" htmlFor="ds-notes" className="md:col-span-2">
              <Textarea id="ds-notes" placeholder="Anything we should know?" />
            </Field>
            <div className="flex items-center gap-3 md:col-span-2">
              <Button>Send request</Button>
              <Button variant="ghost" type="button">
                Cancel
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* — 06 Product cards ---------------------------------------------- */}
      <Section id="products" tone="cream">
        <Container>
          <BlockHeading
            index="06"
            title="Product cards"
            description="Rounded frame, inset image, editorial name and mono price. On hover the card lifts, the photo scales 1.05 and the add control fills with ink."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, i) => (
              <Reveal key={product.slug}>
                <ProductCard product={product} priority={i < 2} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* — 07 Foundations ------------------------------------------------ */}
      <Section id="foundations" tone="paper">
        <Container>
          <BlockHeading
            index="07"
            title="Foundations"
            description="A 4px spacing base, five radii from soft to pill, and three warm shadows — never grey, never harsh."
          />
          <div className="grid gap-10 lg:grid-cols-3">
            <div>
              <p className="mb-4 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-muted">
                Spacing scale
              </p>
              <ul className="space-y-3">
                {spacing.map((s) => (
                  <li key={s.name} className="flex items-center gap-4">
                    <span
                      aria-hidden
                      className={`h-2.5 shrink-0 rounded-[2px] bg-ink/15 ${s.width}`}
                    />
                    <span className="font-mono text-[0.625rem] text-muted">{s.name}</span>
                    <span className="ml-auto font-mono text-[0.625rem] text-muted-soft">
                      {s.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-4 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-muted">
                Radius
              </p>
              <div className="grid grid-cols-3 gap-3">
                {radii.map((r) => (
                  <div key={r.name} className="flex flex-col gap-2">
                    <div
                      className="h-16 border border-line-strong bg-cream"
                      style={{ borderRadius: r.value }}
                    />
                    <span className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-muted">
                      {r.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-4 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-muted">
                Shadow
              </p>
              <div className="space-y-4">
                {shadows.map((s) => (
                  <div
                    key={s.name}
                    className={`flex h-16 items-center justify-between rounded-[var(--r-lg)] border border-line bg-cream px-5 ${s.cls}`}
                  >
                    <span className="font-mono text-[0.625rem] text-muted">{s.name}</span>
                    <span className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-muted-soft">
                      warm
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* — 08 Motion ----------------------------------------------------- */}
      <Section id="motion" tone="ink">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow tone="cream">08 — Motion</Eyebrow>
              <h2 className="mt-4 font-display text-h2 text-cream">
                Slow on purpose.
              </h2>
              <p className="mt-5 max-w-[46ch] text-body leading-relaxed text-cream/70">
                Content rises 16px and fades in once as it enters the viewport — a
                CSS scroll-driven animation, no JavaScript. Cards lift, photos scale.
                Nothing bounces, nothing loops. Every transition is disabled under{" "}
                <span className="font-mono text-cream/90">prefers-reduced-motion</span>.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                <Tag tone="cream">dur-1 140ms</Tag>
                <Tag tone="cream">dur-2 240ms</Tag>
                <Tag tone="cream">dur-3 360ms</Tag>
                <Tag tone="cream">dur-4 520ms</Tag>
              </div>
            </div>

            <div className="space-y-3">
              {[0, 1, 2].map((n) => (
                <Reveal key={n}>
                  <div className="flex items-center justify-between rounded-[var(--r-lg)] border border-cream/15 bg-cream/5 px-5 py-4">
                    <span className="font-display text-h4 text-cream">
                      Reveal {String(n + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-cream/50">
                      on scroll
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14 border-t border-cream/15 pt-6">
            <Marquee
              className="text-cream/55"
              items={[
                "Baked at eight, gone by noon",
                "48-hour cold ferment",
                "Made in Cairo",
                "No shortcuts, no preservatives",
              ]}
            />
          </div>
        </Container>
      </Section>

      {/* — Footer -------------------------------------------------------- */}
      <footer className="border-t border-line py-10">
        <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted">
            Dough Theory — design system v1.0
          </p>
          <p className="text-body-sm text-muted">
            Next review: after the menu and locations pages.
          </p>
        </Container>
      </footer>
    </main>
  );
}
