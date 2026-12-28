import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";

function UpcomingProject() {
  return (
    <li className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-dashed border-line-strong px-7 py-6 text-muted">
      <span className="flex-[1_1_16.25rem] font-mono">Upcoming project</span>
      <span className="text-sm">Not announced yet</span>
    </li>
  );
}

export function OpenSourceSection() {
  const { repository, githubUrl } = siteConfig;
  return (
    <section id="open-source" className="border-y border-line bg-surface">
      <Container className="flex flex-col gap-14 py-section">
        <Reveal className="flex max-w-190 flex-col gap-6">
          <h2 className="text-heading font-semibold text-balance">
            Built in the Open. Improved Together.
          </h2>
          <p className="max-w-140 text-lead text-pretty text-muted">
            We believe great technology grows through collaboration, transparency, and shared
            knowledge.
          </p>
        </Reveal>

        <Reveal className="flex flex-wrap items-stretch gap-5">
          <ul className="min-w-0 flex-[2_1_35rem] overflow-hidden rounded-xl border border-iso-rim bg-background">
            <li>
              <a
                href={repository.url}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 p-7 -outline-offset-2 transition-colors hover:bg-surface-hover"
              >
                <span className="min-w-0 flex-[1_1_16.25rem]">
                  <span className="block font-mono text-[clamp(0.9375rem,4vw,1.0625rem)] wrap-anywhere">
                    {repository.name}
                  </span>
                  <span className="block pt-1.5 text-[0.9375rem] text-muted">
                    The source of this website.
                  </span>
                </span>
                <span className="text-sm text-muted">Public repository</span>
              </a>
            </li>
            <UpcomingProject />
            <UpcomingProject />
          </ul>

          <div className="flex min-w-0 flex-[1_1_18.75rem] flex-col gap-3.5 rounded-xl border border-dashed border-iso-edge p-7">
            <h3 className="text-lg font-semibold">GitHub activity</h3>
            <p className="text-[0.9375rem] leading-relaxed text-muted">
              Not connected yet. Repository data will appear here once the GitHub integration is
              live.
            </p>
            <p className="mt-auto pt-3">
              <a
                href={githubUrl}
                className="font-mono text-sm text-soft transition-colors hover:text-iso-active-edge"
              >
                {githubUrl.replace("https://", "")}
              </a>
            </p>
          </div>
        </Reveal>

        <ButtonLink href={githubUrl} className="self-start">
          Contribute on GitHub
        </ButtonLink>
      </Container>
    </section>
  );
}
