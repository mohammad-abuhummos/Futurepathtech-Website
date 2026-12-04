import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Tone = "light" | "dark";

const variants: Record<Variant, Record<Tone, string>> = {
  primary: {
    light: "bg-lime text-forest hover:bg-lime-light",
    dark: "bg-lime text-forest hover:bg-lime-light",
  },
  secondary: {
    light: "bg-forest text-white hover:bg-forest-2",
    dark: "bg-white text-forest hover:bg-lime-light",
  },
  ghost: {
    light: "border-[1.5px] border-forest bg-transparent text-forest hover:bg-lime-light",
    dark: "border-[1.5px] border-white bg-transparent text-white hover:bg-white/10",
  },
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const sizes = {
  md: "min-h-11 px-5 py-3 text-[15px]",
  lg: "min-h-[52px] px-[22px] py-3.5 text-base",
};

type Shared = {
  variant?: Variant;
  tone?: Tone;
  size?: keyof typeof sizes;
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = Shared &
  Omit<ComponentProps<"button">, "className" | "children"> & { href?: undefined };

type LinkProps = Shared & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

export function Button(props: ButtonProps | LinkProps) {
  const variant = props.variant ?? "primary";
  const tone = props.tone ?? "light";
  const size = props.size ?? "md";
  const className = cn(base, sizes[size], variants[variant][tone], props.className);

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a
          href={props.href}
          className={className}
          onClick={props.onClick}
          target={props.href.startsWith("http") ? "_blank" : undefined}
          rel={props.href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {props.children}
        </a>
      );
    }

    return (
      <Link href={props.href} className={className} onClick={props.onClick}>
        {props.children}
      </Link>
    );
  }

  const {
    variant: _buttonVariant,
    tone: _buttonTone,
    size: _buttonSize,
    className: _buttonClass,
    children,
    ...rest
  } = props;

  return (
    <button
      className={cn(
        base,
        sizes[_buttonSize ?? "md"],
        variants[_buttonVariant ?? "primary"][_buttonTone ?? "light"],
        _buttonClass,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
