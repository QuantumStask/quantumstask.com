import type { ReactNode } from "react";
import { SmartLink } from "./smart-link";

const variants = {
  primary: "bg-foreground text-background hover:bg-primary-pale",
  secondary: "border border-line-strong bg-background text-foreground hover:border-foreground",
} as const;

const sizes = {
  regular: "min-h-12 px-5.5 text-base",
  compact: "min-h-11 px-4.5 text-[0.9375rem]",
} as const;

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  onClick?: () => void;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "regular",
  className = "",
  onClick,
}: ButtonLinkProps) {
  return (
    <SmartLink
      href={href}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-lg font-semibold whitespace-nowrap transition-colors duration-200 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </SmartLink>
  );
}
