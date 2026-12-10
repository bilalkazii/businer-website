import { cn } from "@/lib/utils";

/**
 * Geometric "blueprint" that evolves across the five transaction stages.
 * Static SVG strokes with one restrained animated accent (disabled under
 * reduced motion by the global stylesheet).
 */
export function StageVisual({
  index,
  className,
}: {
  index: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-line bg-paper",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 grid-lines opacity-40"
      />
      <svg
        viewBox="0 0 400 300"
        className="relative h-full w-full"
        fill="none"
        aria-hidden="true"
        role="presentation"
      >
        <g stroke="#0a1b2e" strokeOpacity="0.22" strokeWidth="1">
          <path d="M40 40h320v220H40z" strokeOpacity="0.12" />
        </g>

        {index === 0 && (
          <g>
            <path
              d="M96 214 150 92 318 118 250 226Z"
              stroke="#2156e8"
              strokeWidth="1.5"
              fill="#2156e8"
              fillOpacity="0.05"
            />
            <path
              d="M136 190 172 112 276 128 232 210Z"
              stroke="#0a1b2e"
              strokeOpacity="0.35"
              strokeDasharray="4 5"
            />
            <path d="M96 214 318 118" stroke="#2156e8" strokeOpacity="0.4" />
            {[
              [96, 214],
              [150, 92],
              [318, 118],
              [250, 226],
            ].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#2156e8" />
            ))}
          </g>
        )}

        {index === 1 && (
          <g>
            {[0, 1, 2].map((layer) => (
              <g key={layer} transform={`translate(${layer * 26} ${layer * 18})`}>
                <path
                  d="M90 96 262 78 262 206 90 224Z"
                  fill="#ffffff"
                  stroke="#0a1b2e"
                  strokeOpacity={0.28 - layer * 0.05}
                  strokeWidth="1.2"
                />
                <path
                  d="M110 118 242 104M110 140 242 126M110 162 214 149M110 184 242 170"
                  stroke="#0a1b2e"
                  strokeOpacity="0.2"
                />
              </g>
            ))}
            <rect
              x="76"
              y="112"
              width="200"
              height="1.6"
              fill="#2156e8"
              className="animate-scan"
            />
            <circle cx="272" cy="86" r="10" stroke="#2156e8" strokeWidth="1.5" />
            <path
              d="M267 86l4 4 7-8"
              stroke="#2156e8"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {index === 2 && (
          <g>
            <path
              d="M66 230 66 92 176 64 176 250Z"
              fill="#ffffff"
              stroke="#0a1b2e"
              strokeOpacity="0.3"
            />
            <path
              d="M334 230 334 92 224 64 224 250Z"
              fill="#2156e8"
              fillOpacity="0.06"
              stroke="#2156e8"
              strokeOpacity="0.6"
            />
            <path d="M200 70v160" stroke="#0a1b2e" strokeOpacity="0.25" strokeDasharray="4 5" />
            <path
              d="M150 150h100M158 143l-8 7 8 7M242 143l8 7-8 7"
              stroke="#2156e8"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-dash"
              strokeDasharray="6 6"
            />
            <path d="M66 92 176 64M334 92 224 64" stroke="#0a1b2e" strokeOpacity="0.2" />
          </g>
        )}

        {index === 3 && (
          <g>
            <path d="M70 240 70 190 150 190 150 150 226 150 226 110 306 110 306 240Z" fill="#ffffff" stroke="#0a1b2e" strokeOpacity="0.28" />
            <path d="M70 240 70 190 150 190 150 150 226 150 226 110 306 110" stroke="#2156e8" strokeOpacity="0.5" strokeWidth="1.4" />
            {[70, 150, 226, 306].map((x) => (
              <path key={x} d={`M${x} 240V${x === 306 ? 110 : 140}`} stroke="#0a1b2e" strokeOpacity="0.1" />
            ))}
            <circle cx="306" cy="110" r="13" fill="#2156e8" fillOpacity="0.1" stroke="#2156e8" strokeWidth="1.4" />
            <path d="M300 110l4 4 8-9" stroke="#2156e8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {index === 4 && (
          <g>
            {[40, 74, 108].map((r, i) => (
              <circle
                key={r}
                cx="200"
                cy="150"
                r={r}
                stroke={i === 0 ? "#2156e8" : "#0a1b2e"}
                strokeOpacity={i === 0 ? 0.6 : 0.15}
                strokeDasharray={i === 0 ? undefined : "3 6"}
              />
            ))}
            <circle cx="200" cy="150" r="18" fill="#2156e8" fillOpacity="0.1" stroke="#2156e8" strokeWidth="1.4" />
            {[
              [200, 110],
              [240, 150],
              [200, 190],
              [160, 150],
              [256, 94],
              [144, 206],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="4" fill={i % 2 === 0 ? "#2156e8" : "#0a1b2e"} fillOpacity={i % 2 === 0 ? 1 : 0.4} />
            ))}
            <path d="M200 132v36M182 150h36" stroke="#2156e8" strokeWidth="1.4" />
          </g>
        )}
      </svg>

      <span className="absolute right-4 top-4 font-display text-[0.7rem] font-medium tracking-[0.14em] text-muted">
        STAGE {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}
