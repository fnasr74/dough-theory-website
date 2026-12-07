"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Input } from "@/components/ui/Field";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <Section id="newsletter" tone="cream" space="tight">
      <Container>
        <div className="dt-grain overflow-hidden rounded-[var(--r-2xl)] bg-strawberry-soft px-[clamp(1.5rem,5vw,4.5rem)] py-[clamp(2.5rem,6vw,4.5rem)]">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <Eyebrow>Friday drops</Eyebrow>
              <h2 className="mt-4 font-display text-h2 leading-[1.02] text-ink">
                First to know,
                <br />
                first to taste.
              </h2>
              <p className="mt-4 max-w-[40ch] text-body leading-relaxed text-ink/65">
                One email a week: what&apos;s on the counter, what&apos;s leaving, and
                the occasional box we only make twelve of.
              </p>
            </div>

            <div>
              {sent ? (
                <div className="rounded-[var(--r-lg)] border border-ink/15 bg-cream/70 p-6">
                  <p className="font-display text-h4 text-ink">You&apos;re on the list.</p>
                  <p className="mt-2 text-body-sm text-ink/65">
                    Check your inbox on Thursday morning — that&apos;s when the drop
                    goes out.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (email.trim()) setSent(true);
                  }}
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <Input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-12 flex-1 border-ink/25 bg-cream/80"
                  />
                  <Button type="submit" size="md" className="h-12 shrink-0">
                    Subscribe
                  </Button>
                </form>
              )}
              <p className="mt-3 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-ink/70">
                No spam · Unsubscribe in one click
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
