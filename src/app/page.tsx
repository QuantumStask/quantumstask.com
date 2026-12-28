import type { Metadata } from "next";
import { AboutSection } from "@/components/home/about-section";
import { ContactSection } from "@/components/home/contact-section";
import { EcosystemSection } from "@/components/home/ecosystem-section";
import { Hero } from "@/components/home/hero";
import { OpenSourceSection } from "@/components/home/open-source-section";
import { PrinciplesSection } from "@/components/home/principles-section";
import { ProductsSection } from "@/components/home/products-section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/brand/quantumstask-social.png`,
  slogan: siteConfig.tagline,
  description: siteConfig.description,
  sameAs: [siteConfig.githubUrl, ...siteConfig.socials.map(({ href }) => href)],
};

export default function HomePage() {
  return (
    <div id="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <EcosystemSection />
      <ProductsSection />
      <PrinciplesSection />
      <OpenSourceSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
