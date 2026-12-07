import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { bestSellers } from "@/lib/products";

export function BestSellers() {
  return (
    <Section id="bestsellers" tone="ink">
      <Container>
        <SectionHeading
          invert
          eyebrow="Ranked by what leaves the kitchen first"
          title={
            <>
              The four that
              <br />
              <span className="italic text-strawberry">never survive till noon.</span>
            </>
          }
          description="A live ranking of the counter, updated each morning after the first hour of service."
          align="between"
          action={
            <span className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-cream/60">
              Updated 08:05
            </span>
          }
        />

        <ol className="mt-12 border-t border-cream/15">
          {bestSellers.map((product, i) => (
            <Reveal key={product.slug} delay={i * 60}>
              <li className="group border-b border-cream/15">
                <div className="flex items-center gap-4 py-5 sm:gap-7 sm:py-6">
                  <span className="w-6 shrink-0 font-mono text-[0.625rem] tracking-[0.18em] text-cream/60">
                    0{i + 1}
                  </span>

                  <span className="relative size-16 shrink-0 overflow-hidden rounded-[var(--r-md)] bg-cocoa sm:size-20">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="80px"
                      className="object-cover transition-transform duration-[700ms] ease-[var(--ease-out)] group-hover:scale-110"
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-[1.375rem] leading-tight text-cream sm:text-h4">
                      {product.name}
                    </h3>
                    <p className="mt-1 hidden max-w-[46ch] text-body-sm leading-relaxed text-cream/55 sm:block">
                      {product.tagline}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-5">
                    <span className="font-mono text-[0.8125rem] tabular-nums text-cream">
                      {product.price}
                      <span className="ml-1 text-[0.5rem] uppercase tracking-[0.14em] text-cream/60">
                        EGP
                      </span>
                    </span>
                    <AddToCartButton
                      slug={product.slug}
                      name={product.name}
                      available={product.available}
                      tone="dark"
                    />
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
