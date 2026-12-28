import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/architecture/architecture-diagram";
import { ProductArt } from "@/components/brand/product-art";
import { ProductIcon } from "@/components/brand/product-icon";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";
import { getLayer, getProduct, productPath, products } from "@/data/products";

type ProductPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  return {
    title: product.name,
    description: `${product.name}: ${product.description} Part of the ${siteConfig.name} ecosystem.`,
    alternates: { canonical: productPath(product.slug) },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const layer = getLayer(product.layer);

  return (
    <>
      <Container className="flex flex-col gap-[clamp(2.5rem,5vw,4.5rem)] pt-[clamp(2.5rem,5vw,4.5rem)] pb-[clamp(4.5rem,8vw,7rem)]">
        <div className="flex flex-col gap-7">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2.5 text-[0.9375rem]">
              <li>
                <Link
                  href="/#products"
                  className="inline-flex min-h-11 items-center text-muted underline underline-offset-3 transition-colors hover:text-iso-active-edge"
                >
                  Products
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted">
                /
              </li>
              <li aria-current="page">{product.name}</li>
            </ol>
          </nav>
          <h1 className="text-product font-semibold">{product.name}</h1>
          <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-4 pt-3">
            <p className="max-w-170 flex-[1_1_30rem] text-[clamp(1.3125rem,2vw,1.75rem)] leading-[1.35] tracking-[-0.015em] text-pretty text-soft">
              {product.description}
            </p>
            <p className="text-[1.0625rem] leading-9.5 text-muted">{product.category}</p>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-line bg-inset">
          <ProductArt slug={product.slug} className="h-[clamp(16.25rem,31vw,27.5rem)]" wide />
        </div>
      </Container>

      <section className="border-t border-line">
        <Container className="flex flex-wrap items-center gap-x-12 gap-y-16 py-section">
          <Reveal className="flex flex-[1_1_23.75rem] flex-col gap-6">
            <h2 className="text-subheading font-semibold text-balance">Part of one ecosystem.</h2>
            <p className="max-w-110 text-lead text-pretty text-muted">
              {product.name} sits on the {layer.name} layer, alongside the other products built
              under {siteConfig.name}.
            </p>
            <p className="flex max-w-110 gap-6 border-t border-line pt-5 text-[1.0625rem]">
              <span className="font-semibold">{layer.name}</span>
              <span className="text-muted">{layer.meaning}</span>
            </p>
          </Reveal>
          <div className="min-w-0 flex-[1_1_35rem]">
            <ArchitectureDiagram highlighted={product.slug} />
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface">
        <Container className="flex flex-wrap items-center justify-between gap-x-16 gap-y-7 py-[clamp(4rem,7vw,6rem)]">
          <div className="flex max-w-160 flex-[1_1_30rem] flex-col gap-3.5">
            <h2 className="text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.03em]">
              Details are on the way.
            </h2>
            <p className="text-lead text-pretty text-muted">
              More about {product.name} has not been published yet. Follow {siteConfig.name} on
              GitHub for updates.
            </p>
          </div>
          <ButtonLink href={siteConfig.githubUrl}>View on GitHub</ButtonLink>
        </Container>
      </section>

      <section>
        <Container className="flex flex-col gap-10 py-section">
          <h2 className="text-[clamp(2rem,3.4vw,2.875rem)] leading-[1.04] font-semibold tracking-[-0.035em]">
            Other products
          </h2>
          <ul className="border-b border-line">
            {products
              .filter(({ slug }) => slug !== product.slug)
              .map(({ slug, name, category }) => (
                <li key={slug} className="border-t border-line">
                  <Link
                    href={productPath(slug)}
                    className="group flex items-center gap-5 px-5 py-6 transition-colors duration-250 hover:bg-surface-hover"
                  >
                    <ProductIcon slug={slug} className="size-10" />
                    <span className="min-w-0 grow">
                      <span className="block text-title font-semibold">{name}</span>
                      <span className="block text-muted">{category}</span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 ease-settle motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:translate-x-1.5"
                    />
                  </Link>
                </li>
              ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
