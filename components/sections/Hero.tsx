import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";

const stats = [
  { value: "48h", label: "Cold ferment" },
  { value: "08:00", label: "Out of the oven" },
  { value: "12", label: "On the counter" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[clamp(2rem,4vw,3.5rem)] pb-[clamp(3rem,6vw,5rem)]">
      <Container>
        <div className="grid items-center gap-[clamp(2rem,4vw,4.5rem)] lg:grid-cols-[1.02fr_0.98fr]">
          <div className="max-w-xl">
            <Reveal>
              <Eyebrow>Est. 2026 — Cairo</Eyebrow>
            </Reveal>

            <Reveal delay={60}>
              <h1 className="mt-6 font-display text-display leading-[0.88] tracking-[-0.035em]">
                Not every
                <br />
                donut is the
                <br />
                <span className="italic text-strawberry-ink">same theory.</span>
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-7 max-w-[42ch] text-body-lg leading-relaxed text-muted">
                Forty-eight hours of cold fermentation, glazes made in-house every
                morning, and a counter that changes with the season. Baked at eight,
                gone by noon.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button href="#featured" size="lg">
                  Shop now
                  <span
                    aria-hidden
                    className="transition-transform duration-[var(--dur-2)] group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Button>
                <Button href="#story" size="lg" variant="ghost">
                  Our craft
                </Button>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-line pt-6">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-muted">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 font-display text-[1.75rem] leading-none">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={120} className="relative">
            <div className="relative overflow-hidden rounded-[var(--r-2xl)] border border-line bg-sand">
              <Image
                src="/images/hero-box.jpg"
                alt="An open box of six glazed donuts on a cream table"
                width={1248}
                height={832}
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="h-[clamp(20rem,52vw,34rem)] w-full object-cover"
              />
            </div>

            <div className="absolute -left-2 bottom-5 flex items-center gap-3 rounded-[var(--r-lg)] border border-line bg-paper/95 p-3 pr-5 shadow-[var(--sh-card)] backdrop-blur sm:left-5">
              <span className="relative size-12 overflow-hidden rounded-[var(--r-sm)]">
                <Image
                  src="/images/donut-pistachio.jpg"
                  alt="Brown butter pistachio donut"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <span>
                <span className="block font-mono text-[0.5rem] uppercase tracking-[0.18em] text-muted">
                  Baked today
                </span>
                <span className="mt-0.5 block text-body-sm font-medium leading-tight">
                  Brown Butter Pistachio
                </span>
              </span>
              <span className="ml-2 font-mono text-[0.625rem] text-ink">95</span>
            </div>

            <div className="absolute -top-3 right-4 flex size-20 rotate-[-8deg] items-center justify-center rounded-full bg-butter text-center shadow-[var(--sh-sm)]">
              <span className="font-mono text-[0.5rem] uppercase leading-[1.5] tracking-[0.14em] text-ink/80">
                48h
                <br />
                dough
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={280}>
          <div className="mt-10 flex flex-wrap items-center gap-2 sm:mt-14">
            <Tag tone="ink">Signature</Tag>
            <Tag tone="strawberry">Seasonal</Tag>
            <Tag tone="pistachio">Vegan</Tag>
            <Tag tone="outline">No preservatives</Tag>
            <Tag tone="outline">Made in Cairo</Tag>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
