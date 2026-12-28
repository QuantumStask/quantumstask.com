"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { LogoLockup } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { navItems, siteConfig } from "@/config/site";

const SCROLL_THRESHOLD = 24;
/** Matches --breakpoint-lg, where the desktop navigation replaces the menu. */
const DESKTOP_QUERY = "(min-width: 56.25rem)";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function useIsScrolled() {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > SCROLL_THRESHOLD,
    () => false,
  );
}

const barClassName = "flex h-header items-center justify-between gap-6";
const iconButtonClassName =
  "-mr-3 grid size-12 cursor-pointer place-items-center rounded-lg text-foreground lg:hidden";

export function SiteHeader() {
  const isScrolled = useIsScrolled();
  const menuRef = useRef<HTMLDialogElement>(null);

  const openMenu = () => menuRef.current?.showModal();
  const closeMenu = () => menuRef.current?.close();

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = () => {
      if (desktop.matches) menuRef.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header
      className={`sticky top-0 z-20 border-b transition-colors duration-300 ${
        isScrolled ? "border-line bg-background" : "border-transparent bg-transparent"
      }`}
    >
      <Container className={barClassName}>
        <Link href="/#home" className="flex min-h-11 items-center">
          <LogoLockup />
        </Link>

        <nav aria-label="Main" className="hidden gap-8 lg:flex">
          {navItems.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="inline-flex min-h-11 items-center text-[0.9375rem] text-soft transition-colors hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={siteConfig.githubUrl}
            className="inline-flex min-h-11 items-center text-[0.9375rem] text-soft transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <ButtonLink href="/#contact" size="compact">
            Contact
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={openMenu}
          className={iconButtonClassName}
        >
          <Menu aria-hidden="true" strokeWidth={1.8} />
        </button>
      </Container>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        className="h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto bg-background text-foreground transition-opacity duration-200 open:flex motion-safe:starting:opacity-0"
      >
        <Container className={`${barClassName} shrink-0`}>
          <Link href="/#home" onClick={closeMenu} className="flex min-h-11 items-center">
            <LogoLockup />
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
            className={iconButtonClassName}
          >
            <X aria-hidden="true" strokeWidth={1.8} />
          </button>
        </Container>

        <Container className="flex grow flex-col justify-between gap-10 pt-4 pb-8">
          <nav aria-label="Main">
            {navItems.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                className="flex min-h-17 items-center border-b border-line text-3xl font-semibold tracking-[-0.025em]"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-3">
            <ButtonLink href="/#contact" onClick={closeMenu}>
              Contact
            </ButtonLink>
            <ButtonLink href={siteConfig.githubUrl} variant="secondary">
              GitHub
            </ButtonLink>
          </div>
        </Container>
      </dialog>
    </header>
  );
}
