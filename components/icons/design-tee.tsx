import type { SVGProps } from "react";

/**
 * Ícono propio para "diseñar con IA": la silueta de un polo con un trazo
 * dibujado en el pecho. Sustituye a los destellos genéricos (Sparkles).
 */
export function DesignTeeIcon({
  strokeWidth = 1.75,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M8.5 3.5 4.2 5.6 2.5 9.4l3 1.4.9-.9V20.5h11.2V9.9l.9.9 3-1.4-1.7-3.8-4.3-2.1c-.6 1.2-1.9 2-3.5 2s-2.9-.8-3.5-2Z" />
      <path d="M9.2 14.6c.8-1.3 1.7-1.3 2.3 0s1.5 1.3 2.3 0" />
    </svg>
  );
}
