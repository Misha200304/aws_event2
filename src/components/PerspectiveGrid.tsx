interface LineSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const VIEW_W = 1440;
const VIEW_H = 820;
const WALL_X1 = 270;
const WALL_Y1 = 180;
const WALL_X2 = 1170;
const WALL_Y2 = 640;
const WALL_W = WALL_X2 - WALL_X1;
const WALL_H = WALL_Y2 - WALL_Y1;
const CX = 720;
const CY = 410;

// Perspective depth scale factors between rear wall (1.0) and viewport edge (~1.6).
const DEPTH_SCALES = [1.1, 1.22, 1.35, 1.48];

function extendRayToViewport(px: number, py: number): {x: number; y: number} {
  const dx = px - CX;
  const dy = py - CY;

  let t = Number.POSITIVE_INFINITY;
  if (dx > 0) {
    t = Math.min(t, (VIEW_W - CX) / dx);
  } else if (dx < 0) {
    t = Math.min(t, (0 - CX) / dx);
  }

  if (dy > 0) {
    t = Math.min(t, (VIEW_H - CY) / dy);
  } else if (dy < 0) {
    t = Math.min(t, (0 - CY) / dy);
  }

  return {
    x: Number((CX + dx * t).toFixed(2)),
    y: Number((CY + dy * t).toFixed(2)),
  };
}

function buildGridGeometry(cols: number, rows: number) {
  const wallLines: LineSegment[] = [];
  const rays: LineSegment[] = [];

  for (let i = 0; i <= cols; i += 1) {
    const x = Number((WALL_X1 + (WALL_W * i) / cols).toFixed(2));
    wallLines.push({x1: x, y1: WALL_Y1, x2: x, y2: WALL_Y2});

    const topEnd = extendRayToViewport(x, WALL_Y1);
    rays.push({x1: x, y1: WALL_Y1, x2: topEnd.x, y2: topEnd.y});

    const bottomEnd = extendRayToViewport(x, WALL_Y2);
    rays.push({x1: x, y1: WALL_Y2, x2: bottomEnd.x, y2: bottomEnd.y});
  }

  for (let j = 0; j <= rows; j += 1) {
    const y = Number((WALL_Y1 + (WALL_H * j) / rows).toFixed(2));
    wallLines.push({x1: WALL_X1, y1: y, x2: WALL_X2, y2: y});

    // Skip top/bottom corner rays already pushed by vertical boundary loops
    if (j > 0 && j < rows) {
      const leftEnd = extendRayToViewport(WALL_X1, y);
      rays.push({x1: WALL_X1, y1: y, x2: leftEnd.x, y2: leftEnd.y});

      const rightEnd = extendRayToViewport(WALL_X2, y);
      rays.push({x1: WALL_X2, y1: y, x2: rightEnd.x, y2: rightEnd.y});
    }
  }

  const rings = DEPTH_SCALES.map((scale) => {
    const halfW = (WALL_W / 2) * scale;
    const halfH = (WALL_H / 2) * scale;
    return {
      x: Number((CX - halfW).toFixed(2)),
      y: Number((CY - halfH).toFixed(2)),
      width: Number((halfW * 2).toFixed(2)),
      height: Number((halfH * 2).toFixed(2)),
    };
  });

  return {wallLines, rays, rings};
}

const DESKTOP_GRID = buildGridGeometry(12, 7);
const MOBILE_GRID = buildGridGeometry(6, 4);

interface PerspectiveGridProps {
  variant: 'hero' | 'contact';
}

export function PerspectiveGrid({variant}: PerspectiveGridProps) {
  const maskId = `perspective-grid-mask-${variant}`;
  const gradId = `perspective-grid-fade-${variant}`;
  const clipId = `perspective-grid-clip-${variant}`;
  const baseOpacityClass = variant === 'hero' ? 'opacity-100' : 'opacity-[0.42]';

  const centerCy = variant === 'hero' ? '50%' : '52%';
  const innerStopOpacity = variant === 'hero' ? '0.08' : '0.14';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${baseOpacityClass}`}
    >
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
        className="w-full h-full block"
      >
        <defs>
          <clipPath id={clipId}>
            <rect x="0" y="0" width={VIEW_W} height={VIEW_H} />
          </clipPath>
          <radialGradient
            id={gradId}
            cx="50%"
            cy={centerCy}
            r="52%"
            gradientUnits="objectBoundingBox"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={innerStopOpacity} />
            <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="76%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.88" />
          </radialGradient>
          <mask id={maskId}>
            <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={`url(#${gradId})`} />
          </mask>
        </defs>

        <g clipPath={`url(#${clipId})`} mask={`url(#${maskId})`}>
          {/* Desktop 12x7 shallow room grid */}
          <g
            className="hidden md:block"
            fill="none"
            stroke="#323232"
            strokeWidth="1"
            shapeRendering="geometricPrecision"
          >
            {DESKTOP_GRID.rays.map((line, index) => (
              <line
                key={`dr-${index}`}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
              />
            ))}
            {DESKTOP_GRID.wallLines.map((line, index) => (
              <line
                key={`dw-${index}`}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
              />
            ))}
            {DESKTOP_GRID.rings.map((ring, index) => (
              <rect
                key={`do-${index}`}
                x={ring.x}
                y={ring.y}
                width={ring.width}
                height={ring.height}
              />
            ))}
          </g>

          {/* Mobile 6x4 simplified shallow room grid */}
          <g
            className="md:hidden"
            fill="none"
            stroke="#323232"
            strokeWidth="1"
            shapeRendering="geometricPrecision"
          >
            {MOBILE_GRID.rays.map((line, index) => (
              <line
                key={`mr-${index}`}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
              />
            ))}
            {MOBILE_GRID.wallLines.map((line, index) => (
              <line
                key={`mw-${index}`}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
              />
            ))}
            {MOBILE_GRID.rings.map((ring, index) => (
              <rect
                key={`mo-${index}`}
                x={ring.x}
                y={ring.y}
                width={ring.width}
                height={ring.height}
              />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
