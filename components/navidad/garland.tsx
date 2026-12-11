// Guirnalda de luces en SVG: un cable ondulado con focos amarillos, rojos y verdes.
// El parpadeo es CSS y se detiene con movimiento reducido.

const BULB_COLORS = ["#F2CD4E", "#D92B2B", "#39D353"];
const SEGMENTS = 24;

export function Garland({ className = "" }: { className?: string }) {
  const width = 1200;
  const step = width / SEGMENTS;
  // Cable: arcos que cuelgan entre puntos de sujeción
  const wire = Array.from({ length: SEGMENTS }, (_, i) => {
    const x0 = i * step;
    return `${i === 0 ? `M${x0} 4` : ""} Q${x0 + step / 2} 16 ${x0 + step} 4`;
  }).join(" ");

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${width} 30`}
      preserveAspectRatio="none"
      className={`monkya-garland block h-5 w-full md:h-6 ${className}`}
    >
      <path d={wire} fill="none" stroke="#3a3720" strokeWidth={1.5} />
      {Array.from({ length: SEGMENTS }, (_, i) => {
        const x = i * step + step / 2;
        return (
          <g key={i} style={{ animationDelay: `${(i % 5) * 0.6}s` }}>
            <rect x={x - 2} y={11} width={4} height={4} rx={1} fill="#3a3720" />
            <ellipse
              cx={x}
              cy={20}
              rx={3.6}
              ry={5}
              fill={BULB_COLORS[i % BULB_COLORS.length]}
            />
          </g>
        );
      })}
    </svg>
  );
}
