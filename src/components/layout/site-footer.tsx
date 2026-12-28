import Link from "next/link";
import { LogoLockup } from "@/components/brand/logo";
import { Container } from "@/components/ui/container";
import { SmartLink } from "@/components/ui/smart-link";
import { navItems, siteConfig } from "@/config/site";
import { productPath, products } from "@/data/products";

type FooterLink = { label: string; href: string };

const connectLinks: FooterLink[] = [
  { label: "GitHub", href: siteConfig.githubUrl },
  ...(siteConfig.email ? [{ label: siteConfig.email, href: `mailto:${siteConfig.email}` }] : []),
  ...siteConfig.socials,
];

function FooterColumn({ title, links }: { title: string; links: readonly FooterLink[] }) {
  return (
    <nav aria-label={title} className="flex-[1_1_8.75rem]">
      <h2 className="pb-2 text-[0.9375rem] font-semibold">{title}</h2>
      <ul>
        {links.map(({ label, href }) => (
          <li key={label}>
            <SmartLink
              href={href}
              className="inline-flex min-h-9 items-center text-[0.9375rem] text-soft transition-colors hover:text-iso-active-edge"
            >
              {label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-wrap gap-12 pt-16 pb-8">
        <div className="flex flex-[2_1_18.75rem] flex-col items-start gap-4">
          <Link href="/#home">
            <LogoLockup />
          </Link>
          <p className="max-w-75 text-[0.9375rem] leading-relaxed text-muted">
            {siteConfig.positioning}
          </p>
        </div>
        <div className="flex min-w-0 flex-[3_1_30rem] flex-wrap gap-8">
          <FooterColumn title="Navigate" links={navItems} />
          <FooterColumn
            title="Products"
            links={products.map(({ name, slug }) => ({ label: name, href: productPath(slug) }))}
          />
          <FooterColumn title="Connect" links={connectLinks} />
        </div>
        <p className="basis-full border-t border-line pt-6 text-sm text-muted">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
