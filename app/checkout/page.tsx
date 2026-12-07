import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Confirm your box of donuts. No online payment — we confirm every order on WhatsApp and you pay on delivery.",
  alternates: { canonical: "/checkout" },
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="pt-[clamp(2.5rem,5vw,4rem)]">
          <Container>
            <Eyebrow>Almost out of the oven</Eyebrow>
            <h1 className="mt-4 max-w-[20ch] font-display text-h1 leading-[1.02]">
              Checkout
            </h1>
            <p className="mt-4 max-w-[46ch] text-body leading-relaxed text-muted">
              Fill in where the box should go. We&apos;ll send the full order to the
              shop on WhatsApp and reply to confirm the time.
            </p>
          </Container>
        </div>
        <CheckoutForm />
      </main>
      <SiteFooter />
    </>
  );
}
