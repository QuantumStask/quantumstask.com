import Link from "next/link";
import type { ComponentProps } from "react";

type SmartLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

/** Client-side navigation for internal paths, a plain anchor for everything else. */
export function SmartLink({ href, ...props }: SmartLinkProps) {
  return href.startsWith("/") ? <Link href={href} {...props} /> : <a href={href} {...props} />;
}
