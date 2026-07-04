import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CardProps {
  children: ReactNode;
  className?: string;
}

// A simple bordered surface used throughout the site for grouped content
// (service cards, testimonials, form steps).
export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-cream-200 bg-cream-50 p-6 shadow-sm",
        className
      )}
    >
      {children}
    </div>
  );
}
