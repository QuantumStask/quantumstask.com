import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const principles = [
  { title: "Engineering Excellence", text: "Build reliable and maintainable systems." },
  { title: "Developer First", text: "Put developer experience at the center." },
  {
    title: "Open Collaboration",
    text: "Encourage sharing, integration, and community contributions.",
  },
  {
    title: "Continuous Innovation",
    text: "Continuously explore better ways to solve problems.",
  },
];

export function PrinciplesSection() {
  return (
    <section className="border-t border-line">
      <Container className="flex flex-wrap items-start gap-x-18 gap-y-14 py-[clamp(5.5rem,10vw,9rem)]">
        <Reveal className="flex-[1_1_26.25rem]">
          <h2 className="text-subheading font-semibold text-balance">
            Technology Should Empower, Not Complicate.
          </h2>
        </Reveal>
        <div className="min-w-0 flex-[1.4_1_32.5rem] border-b border-line">
          {principles.map(({ title, text }) => (
            <Reveal
              key={title}
              className="flex flex-wrap gap-x-8 gap-y-2 border-t border-line py-7.5"
            >
              <h3 className="flex-[1_1_17.5rem] text-title font-semibold">{title}</h3>
              <p className="flex-[1_1_16.25rem] text-[1.0625rem] leading-relaxed text-muted">
                {text}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
