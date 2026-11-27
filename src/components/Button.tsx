import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

type AsButton = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof BaseProps> & {
    href?: never;
    external?: never;
  };

type AsLink = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
  type?: never;
  disabled?: never;
};

type Props = AsButton | AsLink;

const VARIANT_CLS: Record<Variant, string> = {
  primary: "chartreuse-watercolor text-ink hover:brightness-[0.97]",
  secondary: "bg-ink text-background hover:bg-ink/90",
  ghost:
    "bg-transparent text-ink underline decoration-ink/30 decoration-[1.5px] underline-offset-4 hover:decoration-ink",
};

const SIZE_CLS: Record<Size, string> = {
  sm: "h-10 px-5 text-[14px]",
  md: "h-12 px-7 text-[16px]",
  lg: "h-14 px-8 text-[16px]",
};

export function buttonClasses({
  variant = "secondary",
  size = "md",
  className = "",
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}): string {
  return `inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold whitespace-nowrap transition-colors ${VARIANT_CLS[variant]} ${SIZE_CLS[size]} ${className}`;
}

export default function Button(props: Props) {
  const { children, variant = "secondary", size = "md", className = "", ...rest } = props;
  const classes = buttonClasses({ variant, size, className });

  if ("href" in rest && rest.href !== undefined) {
    const { href, external, ...anchorRest } = rest;
    if (external || /^https?:\/\//.test(href)) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...anchorRest}>
          {children}
        </a>
      );
    }
    return (
      <Link to={href} className={classes} {...anchorRest}>
        {children}
      </Link>
    );
  }

  const { disabled, ...buttonRest } = rest as AsButton;
  return (
    <button
      disabled={disabled}
      className={`${classes} disabled:opacity-40 disabled:cursor-not-allowed`}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
