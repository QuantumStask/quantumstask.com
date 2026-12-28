import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductArt } from "@/components/brand/product-art";
import { ProductIcon } from "@/components/brand/product-icon";
import { productPath, type Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const { slug, name, category, description } = product;
  return (
    <Link
      href={productPath(slug)}
      className="group flex h-full flex-col overflow-hidden rounded-[0.875rem] border border-line bg-surface transition-colors duration-250 hover:border-line-hover hover:bg-surface-hover"
    >
      <div className="overflow-hidden border-b border-line bg-inset">
        <ProductArt
          slug={slug}
          className="h-75 ease-settle motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
        />
      </div>
      <div className="flex grow flex-col gap-3 p-7">
        <div className="flex items-center gap-4">
          <ProductIcon slug={slug} className="size-11" />
          <div>
            <h3 className="text-title font-semibold">{name}</h3>
            <p className="text-[0.9375rem] leading-5.5 text-muted">{category}</p>
          </div>
        </div>
        <p className="max-w-115 leading-relaxed text-soft">{description}</p>
        <p className="mt-auto flex items-center gap-2 pt-3 text-[0.9375rem] font-semibold">
          Explore {name}
          <ArrowRight
            aria-hidden="true"
            className="size-4 ease-settle motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:translate-x-1.5"
          />
        </p>
      </div>
    </Link>
  );
}
