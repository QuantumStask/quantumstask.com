import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { products } from "@/data/products";
import { ProductCard } from "./product-card";

/** Rows alternate wide and narrow cards: 7/5, then 5/7. */
const cardWidths = [
  "flex-[7_1_32.5rem]",
  "flex-[5_1_23.75rem]",
  "flex-[5_1_23.75rem]",
  "flex-[7_1_32.5rem]",
];

export function ProductsSection() {
  return (
    <section id="products">
      <Container className="flex flex-col gap-12 pt-8 pb-[clamp(6rem,10vw,9rem)]">
        <h2 className="text-heading font-semibold">Products</h2>
        <div className="flex flex-wrap gap-5">
          {products.map((product, index) => (
            <Reveal
              key={product.slug}
              className={`min-w-0 ${cardWidths[index % cardWidths.length]}`}
            >
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
