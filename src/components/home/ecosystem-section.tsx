import Link from "next/link";
import { LogoLockup } from "@/components/brand/logo";
import { ProductIcon } from "@/components/brand/product-icon";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { productPath, products } from "@/data/products";

export function EcosystemSection() {
  return (
    <section id="ecosystem" className="border-t border-line">
      <Container className="flex flex-col gap-18 py-section">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <h2 className="max-w-180 flex-[1_1_32.5rem] text-heading font-semibold text-balance">
            One Ecosystem. Multiple Possibilities.
          </h2>
          <p className="flex-[0_1_26.25rem] text-lead text-pretty text-muted">
            Each product solves a specific challenge. Together, they form a connected ecosystem
            designed for modern software development.
          </p>
        </Reveal>

        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-xl border border-line-strong bg-surface px-5 py-5.5">
            <LogoLockup size="large" />
            <span className="text-[0.9375rem] whitespace-nowrap text-muted">Parent brand</span>
          </div>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(9.375rem,100%),1fr))] gap-x-5 pl-1">
            {products.map(({ slug, name, category }) => (
              <li key={slug}>
                <Link href={productPath(slug)} className="group block">
                  <span className="ml-6.75 block h-16 w-0.5 bg-line-strong transition-colors duration-300 group-hover:bg-accent group-focus-visible:bg-accent" />
                  <span className="grid size-14 place-items-center rounded-[0.625rem] border border-line-strong bg-surface transition-colors duration-300 group-hover:border-accent group-focus-visible:border-accent">
                    <ProductIcon slug={slug} className="size-8" />
                  </span>
                  <span className="block pt-4.5 text-[1.375rem] leading-7 font-semibold tracking-[-0.02em]">
                    {name}
                  </span>
                  <span className="block text-[0.9375rem] leading-5.5 text-muted">{category}</span>
                </Link>
              </li>
            ))}
            <li className="text-muted">
              <span className="ml-6.75 block h-16 w-0 border-l-2 border-dashed border-line-strong" />
              <span className="block size-14 rounded-[0.625rem] border border-dashed border-iso-edge-bright" />
              <span className="block pt-4.5 text-[1.375rem] leading-7 font-semibold tracking-[-0.02em]">
                What comes next
              </span>
              <span className="block text-[0.9375rem] leading-5.5">Room for new products</span>
            </li>
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
