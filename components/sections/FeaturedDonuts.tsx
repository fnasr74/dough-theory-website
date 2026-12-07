import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { featuredProducts } from "@/lib/products";

export function FeaturedDonuts() {
  return (
    <Section id="featured" tone="paper">
      <Container>
        <SectionHeading
          eyebrow="On the counter"
          title={
            <>
              Four theories,
              <br />
              <span className="italic text-strawberry-ink">glazed this morning.</span>
            </>
          }
          description="The board changes with the season. These four are always here — the rest rotate in and out as the fruit does."
          align="between"
          action={
            <Button href="#bestsellers" variant="outline">
              See best sellers
            </Button>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {featuredProducts.map((product, i) => (
            <Reveal key={product.slug} delay={i * 70}>
              <ProductCard product={product} priority={i < 2} />
            </Reveal>
          ))}
        </div>

        <p className="mt-8 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-muted">
          Contains gluten, dairy and eggs · Made in a kitchen that handles nuts
        </p>
      </Container>
    </Section>
  );
}
