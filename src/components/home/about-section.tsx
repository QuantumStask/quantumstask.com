import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { layers } from "@/data/products";

/** System, Stack, Task: the order in which the name spells them. */
const nameParts = [...layers].reverse();

export function AboutSection() {
  return (
    <section id="about" className="bg-foreground text-background">
      <Container className="flex flex-col gap-22 py-[clamp(5.5rem,10vw,9rem)]">
        <Reveal className="flex flex-wrap gap-x-18 gap-y-10">
          <h2 className="flex-[1_1_16.25rem] text-[1.375rem] leading-7.5 font-semibold tracking-[-0.015em] text-balance">
            A Technology Ecosystem with a Purpose.
          </h2>
          <div className="flex min-w-0 flex-[3_1_40rem] flex-col gap-8">
            <p className="text-statement font-medium text-pretty">
              QuantumStask is an independent technology ecosystem dedicated to building practical,
              scalable, and interconnected software solutions.
            </p>
            <p className="max-w-150 text-[1.1875rem] leading-relaxed text-pretty text-ink-muted">
              Our mission is to simplify complexity and empower developers through thoughtful
              engineering.
            </p>
          </div>
        </Reveal>

        <Reveal className="flex flex-wrap gap-x-18 gap-y-10 border-t border-line-light pt-10">
          <div className="flex-[1_1_16.25rem]">
            <h3 className="text-[2.125rem] leading-10 font-semibold tracking-[-0.035em]">Quantum</h3>
            <p className="max-w-75 pt-3 leading-relaxed text-ink-muted">
              Innovation, advanced technology, and limitless possibilities.
            </p>
          </div>
          <div className="min-w-0 flex-[3_1_40rem]">
            <h3 className="text-[2.125rem] leading-10 font-semibold tracking-[-0.035em]">Stask</h3>
            <dl className="flex flex-wrap gap-x-10 gap-y-6 pt-3 leading-relaxed">
              {nameParts.map(({ id, name, meaning }) => (
                <div key={id} className="flex-[1_1_10rem]">
                  <dt className="font-semibold">{name}</dt>
                  <dd className="text-ink-muted">{meaning}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
