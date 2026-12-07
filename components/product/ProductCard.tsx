import Image from "next/image";
import { Tag } from "@/components/ui/Tag";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { Price } from "@/components/ui/Price";
import type { Product, ProductTag } from "@/lib/products";
import { cn } from "@/lib/cn";

const tagTone: Record<ProductTag, "strawberry" | "pistachio" | "butter" | "ink"> = {
  new: "butter",
  seasonal: "strawberry",
  vegan: "pistachio",
  signature: "ink",
};

const tagLabel: Record<ProductTag, string> = {
  new: "New",
  seasonal: "Seasonal",
  vegan: "Vegan",
  signature: "Signature",
};

export function ProductCard({
  product,
  priority = false,
  className,
}: {
  product: Product;
  priority?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex flex-col gap-4 rounded-[var(--r-2xl)] border border-line bg-paper p-3 shadow-[var(--sh-sm)] transition-[transform,box-shadow,border-color] duration-[var(--dur-3)] ease-[var(--ease-out)] hover:-translate-y-1.5 hover:border-sand-deep hover:shadow-[var(--sh-card)]",
        className,
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--r-xl)] bg-sand">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 26vw"
          className={cn(
            "object-cover transition-transform duration-[900ms] ease-[var(--ease-out)] will-change-transform group-hover:scale-[1.05]",
            !product.available && "grayscale",
          )}
        />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.tags.map((tag) => (
            <Tag key={tag} tone={tagTone[tag]}>
              {tagLabel[tag]}
            </Tag>
          ))}
        </div>

        {!product.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-cream/45 backdrop-blur-[1px]">
            <span className="rounded-[var(--r-pill)] border border-ink/15 bg-cream/90 px-4 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-ink">
              Sold out today
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2 px-2 pb-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-h4 leading-tight text-ink">
            {product.name}
          </h3>
          <Price value={product.price} className="shrink-0 pt-1" />
        </div>

        <p className="text-body-sm leading-relaxed text-muted">
          {product.tagline}
        </p>

        <div className="mt-1 flex items-center justify-between gap-3 border-t border-line pt-3">
          <span className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-muted-soft">
            {product.available ? "Baked today" : "Back tomorrow"}
          </span>
          <AddToCartButton
            slug={product.slug}
            name={product.name}
            available={product.available}
          />
        </div>
      </div>
    </article>
  );
}
