import Link from "next/link";
import { ProductIcon } from "@/components/brand/product-icon";
import { layers, productPath, products, type ProductSlug } from "@/data/products";

type LayerListProps = { onEnter: (slug: ProductSlug) => void; onLeave: () => void };

/** The diagram labels as a list, for screens too narrow to place them on the diagram. */
export function LayerList({ onEnter, onLeave }: LayerListProps) {
  return (
    <ul className="border-b border-line lg:hidden">
      {layers.map((layer) => (
        <li key={layer.id} className="flex gap-2.5 border-t border-line py-2">
          <span className="w-14.5 shrink-0 pt-3.5 font-mono text-[0.8125rem] leading-5 text-muted">
            {layer.name}
          </span>
          <ul className="min-w-0 grow">
            {products
              .filter((product) => product.layer === layer.id)
              .map(({ slug, name, category }) => (
                <li key={slug}>
                  <Link
                    href={productPath(slug)}
                    onMouseEnter={() => onEnter(slug)}
                    onMouseLeave={onLeave}
                    onFocus={() => onEnter(slug)}
                    onBlur={onLeave}
                    className="flex min-h-12 items-center gap-2.5"
                  >
                    <ProductIcon slug={slug} className="size-6.5" />
                    <span className="font-semibold">{name}</span>
                    <span className="ml-auto text-right text-[0.8125rem] leading-4.5 text-muted">
                      {category}
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
