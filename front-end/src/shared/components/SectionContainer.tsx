import React from "react";
import { cn } from "@/shared/utils/cn";

interface SectionContainerProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function SectionContainer({
  children,
  className,
  id,
  ...props
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn(
        "w-full max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-32",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
