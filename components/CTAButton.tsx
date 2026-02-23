import Link from "next/link";
import { PropsWithChildren } from "react";

interface CTAButtonProps extends PropsWithChildren {
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  newTab?: boolean;
}

const baseClasses =
  "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss-600 focus-visible:ring-offset-2";

const variantClasses = {
  primary: "bg-moss-500 text-white hover:bg-moss-600",
  secondary: "bg-sand-100 text-stone-900 hover:bg-sand-200",
  ghost: "border border-stone-300 bg-white text-stone-700 hover:border-stone-400 hover:bg-stone-50"
};

export function CTAButton({ href, children, variant = "primary", newTab = false }: CTAButtonProps) {
  return (
    <Link
      href={href}
      className={`${baseClasses} ${variantClasses[variant]}`}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noreferrer" : undefined}
    >
      {children}
    </Link>
  );
}
