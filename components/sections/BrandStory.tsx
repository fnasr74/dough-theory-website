import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { n: "01", title: "Mix", copy: "Stone-milled flour, cultured butter, egg yolk. Nothing else." },
  { n: "02", title: "Prove", copy: "Forty-eight hours at 4°C. Slow is the whole point." },
  { n: "03", title: "Shape", copy: "Hand-cut, hand-formed. Every ring a different fingerprint." },
  { n: "04", title: "Glaze", copy: "Made the same morning. Never stored, never re-warmed." },
];

export function BrandStory() {
  return (
    <Section id="story" tone="sand">
      <Container>
        <div className="grid gap-[clamp(2rem,5vw,4.5rem)] lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              <div className="overflow-hidden rounded-[var(--r-2xl)] border border-line bg-cream">
                <Image
                  src="/images/craft-glazing.jpg"
                  alt="A baker glazing a tray of donuts in the kitchen"
                  width={1248}
                  height={832}
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-6 border-t border-line pt-4">
                <p className="max-w-[30ch] text-body-sm leading-relaxed text-cocoa">
                  The kitchen at 6:40am — the second prove is done and the glaze is
                  still warm.
                </p>
                <span className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-cocoa/80">
                  Fig. 01
                </span>
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <Eyebrow>Our craft</Eyebrow>
              <h2 className="mt-4 font-display text-h2 leading-[1.03]">
                Forty-eight hours
                <br />
                before it ever
                <br />
                <span className="italic text-strawberry-ink">meets the glaze.</span>
              </h2>
              <p className="mt-6 max-w-[48ch] text-body leading-relaxed text-cocoa">
                We started with one question: why does a donut have to be a guilty
                pleasure? So we treated the dough like bread — a long cold ferment, a
                high butter ratio, and a glaze thin enough to taste the crumb.
              </p>
              <p className="mt-4 max-w-[48ch] text-body leading-relaxed text-cocoa/75">
                No shortcuts, no preservatives, no yesterday&apos;s batch warmed back up.
                When the tray is empty, the counter is closed.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line-strong/40 pt-8">
              {steps.map((step, i) => (
                <Reveal key={step.n} delay={i * 70}>
                  <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-cocoa/80">
                    {step.n}
                  </p>
                  <p className="mt-1.5 font-display text-h4 leading-none">{step.title}</p>
                  <p className="mt-2 text-body-sm leading-relaxed text-cocoa/80">
                    {step.copy}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <Button href="#featured" variant="outline" className="mt-9">
                Taste the theory
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
