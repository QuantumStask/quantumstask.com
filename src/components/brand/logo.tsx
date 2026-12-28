import { siteConfig } from "@/config/site";
import { logoGeometry } from "@/lib/logo-geometry";

type LogoMarkProps = { className: string; layersClassName?: string; tailClassName?: string };

export function LogoMark({
  className,
  layersClassName = "fill-current",
  tailClassName = "fill-primary-soft",
}: LogoMarkProps) {
  return (
    <svg aria-hidden="true" viewBox={logoGeometry.viewBox} className={`shrink-0 ${className}`}>
      <path d={logoGeometry.layers} fillRule="evenodd" className={layersClassName} />
      <path d={logoGeometry.tail} className={tailClassName} />
    </svg>
  );
}

const lockupSizes = {
  regular: { text: "gap-2.5 text-lg", mark: "size-8.5" },
  large: { text: "gap-3 text-[1.3125rem]", mark: "size-9.5" },
} as const;

export function LogoLockup({ size = "regular" }: { size?: keyof typeof lockupSizes }) {
  const { text, mark } = lockupSizes[size];
  return (
    <span className={`flex items-center font-semibold tracking-[-0.02em] ${text}`}>
      <LogoMark className={mark} />
      {siteConfig.name}
    </span>
  );
}
