import { ArchitectureDiagram } from "@/components/architecture/architecture-diagram";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section>
      <Container className="flex flex-wrap items-center gap-x-8 gap-y-14 pt-[clamp(2.5rem,4vw,3.5rem)] pb-[clamp(4.5rem,8vw,7rem)]">
        <div className="flex min-w-0 flex-[1_1_30rem] flex-col items-start gap-7">
          <h1 className="text-hero font-semibold">{siteConfig.tagline}</h1>
          <p className="max-w-125 text-[1.1875rem] leading-relaxed text-pretty text-muted">
            {siteConfig.description}
          </p>
          <div className="flex flex-wrap gap-3 pt-2 max-sm:w-full">
            <ButtonLink href="/#ecosystem" className="grow">
              Explore Ecosystem
            </ButtonLink>
            <ButtonLink href={siteConfig.githubUrl} variant="secondary" className="grow">
              View on GitHub
            </ButtonLink>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_37.5rem]">
          <ArchitectureDiagram withLayerList />
        </div>
      </Container>
    </section>
  );
}
