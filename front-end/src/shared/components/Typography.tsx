import React from "react";
import { cn } from "@/shared/utils/cn";

type TypographyVariant = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "label";

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  className?: string;
  htmlFor?: string;
  children: React.ReactNode;
}

export function Typography({
  variant = "p",
  className,
  children,
  ...props
}: TypographyProps) {
  const Component = variant;

  const baseStyles = "text-white";

  const variantStyles = {
    h1: "text-5xl md:text-7xl font-bold tracking-tight leading-tight",
    h2: "text-3xl md:text-5xl font-semibold tracking-tight",
    h3: "text-2xl md:text-3xl font-medium",
    h4: "text-xl md:text-2xl font-medium",
    p: "text-base md:text-lg text-neutral-400 leading-relaxed",
    span: "text-base",
    label: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
  };

  return (
    <Component
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Component>
  );
}
