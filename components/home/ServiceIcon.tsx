import type { ServiceType } from "@/lib/types";
import { cn } from "@/lib/cn";

interface ServiceIconProps {
  service: ServiceType;
  className?: string;
}

// Distinct accent color and glyph per service type, so the service grid
// reads as colorful rather than a single repeated brand color.
const SERVICE_STYLES: Record<ServiceType, { bg: string; fg: string }> = {
  alterations: { bg: "bg-gold-400/25", fg: "text-gold-600" },
  hemming: { bg: "bg-teal-500/15", fg: "text-teal-600" },
  repairs: { bg: "bg-navy-700/10", fg: "text-navy-700" },
};

const SERVICE_PATHS: Record<ServiceType, string> = {
  // Scissors
  alterations:
    "M6 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm0 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm0-6.5L20 4M6 15.5 20 20",
  // Needle and thread
  hemming: "M4 18c4-6 8-9 12-12M14 4l2 2-2 2M8 15a2 2 0 1 0 3 3",
  // Wrench-style repair mark
  repairs:
    "M14 8a3 3 0 1 1-4.24 4.24L6 16v2h2l3.76-3.76A3 3 0 0 1 16 10l3-3-3-3-3 3Z",
};

export default function ServiceIcon({ service, className }: ServiceIconProps) {
  const style = SERVICE_STYLES[service];
  return (
    <div
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full",
        style.bg,
        className
      )}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={style.fg}
        aria-hidden="true"
      >
        <path d={SERVICE_PATHS[service]} />
      </svg>
    </div>
  );
}
