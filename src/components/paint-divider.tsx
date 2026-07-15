interface PaintDividerProps {
  fill: string;
  flip?: boolean;
  className?: string;
}

export function PaintDivider({
  fill,
  flip,
  className = "",
}: PaintDividerProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 -top-px h-[70px] sm:h-[110px] overflow-hidden ${
        flip ? "rotate-180" : ""
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path
          d="M0,40 C180,100 340,0 540,30 C760,64 900,10 1120,42 C1260,62 1360,20 1440,36 L1440,0 L0,0 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
