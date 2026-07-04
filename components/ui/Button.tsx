import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "outline";
type Size = "md" | "lg";

interface StyleProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  className?: string;
}

interface LinkButtonProps extends StyleProps {
  href: string;
  children: ReactNode;
  onClick?: () => void;
}

interface NativeButtonProps
  extends StyleProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof StyleProps> {
  href?: undefined;
}

type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "bg-navy-900 text-cream-50 hover:bg-navy-800",
  secondary: "bg-gold-500 text-navy-950 hover:bg-gold-600",
  outline:
    "border border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-cream-50",
};

const SIZE_CLASSES: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none";

function buttonClasses(
  variant: Variant,
  size: Size,
  fullWidth: boolean,
  className?: string
): string {
  return cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && "w-full",
    className
  );
}

// Renders as a <Link> when `href` is given, otherwise a native <button>.
// Shared across server pages (as a CTA link) and client forms (as a submit button).
export default function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const size = props.size ?? "md";
  const fullWidth = props.fullWidth ?? false;
  const classes = buttonClasses(variant, size, fullWidth, props.className);

  if (props.href) {
    return (
      <Link href={props.href} className={classes} onClick={props.onClick}>
        {props.children}
      </Link>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- destructured only to exclude from `rest`
  const { variant: _variant, size: _size, fullWidth: _fullWidth, className: _className, ...rest } = props;
  return <button className={classes} {...rest} />;
}
