import { LogoMark } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { contactHref, siteConfig } from "@/config/site";

export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden">
      <LogoMark
        className="pointer-events-none absolute right-[-6vw] bottom-[-13vw] h-auto w-[clamp(21.25rem,53vw,51.25rem)]"
        layersClassName="fill-iso-faint"
        tailClassName="fill-primary"
      />
      <Container className="relative pt-[clamp(7rem,12vw,11rem)] pb-[max(12rem,calc(27.5rem-24vw))]">
        <Reveal className="flex flex-col items-start gap-8">
          <h2 className="max-w-225 text-closing font-semibold text-balance">
            Have Something to Build?
          </h2>
          <p className="max-w-105 text-xl leading-relaxed text-pretty text-soft">
            Let&apos;s connect, collaborate, and create something meaningful.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={contactHref}>Get in Touch</ButtonLink>
            <ButtonLink href={siteConfig.githubUrl} variant="secondary">
              Explore GitHub
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
