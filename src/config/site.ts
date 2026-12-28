type SocialLink = { label: string; href: string };

type SiteConfig = {
  name: string;
  url: string;
  tagline: string;
  positioning: string;
  description: string;
  githubUrl: string;
  repository: { name: string; url: string };
  /** Public contact address. While null, "Get in Touch" leads to GitHub. */
  email: string | null;
  /** Social profiles shown in the footer. Leave empty until the URLs are real. */
  socials: SocialLink[];
};

export const siteConfig: SiteConfig = {
  name: "QuantumStask",
  url: "https://quantumstask.com",
  tagline: "Build Beyond Boundaries.",
  positioning: "Engineering the ecosystem behind tomorrow's technology.",
  description:
    "QuantumStask builds interconnected technology products, developer tools, and infrastructure that empower individuals and teams to create, automate, and scale.",
  githubUrl: "https://github.com/QuantumStask",
  repository: {
    name: "QuantumStask/quantumstask.com",
    url: "https://github.com/QuantumStask/quantumstask.com",
  },
  email: null,
  socials: [],
};

export const contactHref = siteConfig.email ? `mailto:${siteConfig.email}` : siteConfig.githubUrl;

export const navItems = [
  { label: "Home", href: "/#home" },
  { label: "Ecosystem", href: "/#ecosystem" },
  { label: "Products", href: "/#products" },
  { label: "About", href: "/#about" },
  { label: "Open Source", href: "/#open-source" },
] as const;
