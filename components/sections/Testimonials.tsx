import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const reviews = [
  {
    quote:
      "I ordered a box of twelve for the office and it turned into a two-hour meeting about which one was best. The pistachio won.",
    name: "Nour Hassan",
    role: "Studio manager, Zamalek",
    highlight: true,
  },
  {
    quote:
      "The first donut I've had in Cairo that doesn't taste like sugar first. You can actually taste the dough.",
    name: "Omar El-Sayed",
    role: "Regular since opening week",
    highlight: false,
  },
  {
    quote:
      "We used them for a launch event. Delivered on time, boxed beautifully, and every single one was gone before the coffee.",
    name: "Mariam Fathy",
    role: "Events, Sheikh Zayed",
    highlight: false,
  },
];

function Stars() {
  return (
    <div aria-label="5 out of 5" className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden>
          <path
            d="M5.5 0.8l1.42 2.9 3.18.46-2.3 2.25.54 3.18L5.5 8.09 2.66 9.59l.54-3.18L.9 4.16l3.18-.46L5.5.8Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <Section id="reviews" tone="cream">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Word of mouth"
          title={
            <>
              People keep
              <br className="sm:hidden" /> <span className="italic text-strawberry-ink">coming back.</span>
            </>
          }
          description="No paid reviews, no borrowed quotes. These are notes we've kept from the first month on the counter."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((review, i) => (
            <Reveal key={review.name} delay={i * 80}>
              <figure
                className={`flex h-full flex-col justify-between gap-8 rounded-[var(--r-xl)] border p-7 ${
                  review.highlight
                    ? "border-strawberry/30 bg-strawberry-soft"
                    : "border-line bg-paper"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Stars />
                    <span className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-muted-soft">
                      5.0
                    </span>
                  </div>
                  <blockquote className="mt-6 font-display text-[1.1875rem] leading-[1.45] tracking-[-0.01em] text-ink">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="border-t border-ink/10 pt-4">
                  <p className="text-body-sm font-medium leading-tight">{review.name}</p>
                  <p className="mt-1 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-muted">
                    {review.role}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
