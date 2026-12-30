import React from 'react';

interface WireframeCubeProps {
  className?: string;
}

/**
 * Wide, dense isometric 3D wireframe cube matching Artboard 1 copy (Design 2).
 */
export const WireframeCube: React.FC<WireframeCubeProps> = ({ className = '' }) => {
  const n = 14;
  const cx = 500;
  const topY = 20;
  const w = 440;
  const h = 115;
  const depth = 250;

  return (
    <svg
      viewBox="0 0 1000 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wireFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.45" />
          <stop offset="85%" stopColor="white" stopOpacity="0.14" />
          <stop offset="100%" stopColor="white" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <g stroke="url(#wireFade)" strokeWidth="0.9">
        {/* Top isometric face */}
        {Array.from({ length: n + 1 }).map((_, i) => {
          const t = i / n;
          return (
            <React.Fragment key={`top-${i}`}>
              <line
                x1={cx - t * w}
                y1={topY + t * h}
                x2={cx + w - t * w}
                y2={topY + h + t * h}
              />
              <line
                x1={cx + t * w}
                y1={topY + t * h}
                x2={cx - w + t * w}
                y2={topY + h + t * h}
              />
            </React.Fragment>
          );
        })}

        {/* Left vertical & horizontal */}
        {Array.from({ length: n + 1 }).map((_, i) => {
          const t = i / n;
          const x = cx - w + t * w;
          const y = topY + h + t * h;
          return <line key={`lv-${i}`} x1={x} y1={y} x2={x} y2={y + depth} />;
        })}
        {Array.from({ length: 8 }).map((_, i) => {
          const dy = i * 32;
          return (
            <line
              key={`lh-${i}`}
              x1={cx - w}
              y1={topY + h + dy}
              x2={cx}
              y2={topY + h * 2 + dy}
            />
          );
        })}

        {/* Right vertical & horizontal */}
        {Array.from({ length: n + 1 }).map((_, i) => {
          const t = i / n;
          const x = cx + t * w;
          const y = topY + h * 2 - t * h;
          return <line key={`rv-${i}`} x1={x} y1={y} x2={x} y2={y + depth} />;
        })}
        {Array.from({ length: 8 }).map((_, i) => {
          const dy = i * 32;
          return (
            <line
              key={`rh-${i}`}
              x1={cx}
              y1={topY + h * 2 + dy}
              x2={cx + w}
              y2={topY + h + dy}
            />
          );
        })}
      </g>
    </svg>
  );
};
