import type { ReactElement } from "react";
import type { ProductSlug } from "@/lib/i18n-config";

export type ArtworkProps = {
  glowId: string;
};

const GRID_XS = Array.from({ length: 25 }, (_, i) => 160 + i * 20);
const GRID_YS = Array.from({ length: 19 }, (_, i) => i * 20);

function ModularGrid({ startX = 160, showTicks = false }: { startX?: number; showTicks?: boolean }) {
  const xs = GRID_XS.filter((x) => x >= startX);
  const ticks: Array<[number, number]> = showTicks
    ? [
        [240, 80],
        [360, 80],
        [480, 80],
        [240, 280],
        [360, 280],
        [480, 280],
      ]
    : [];

  return (
    <g data-layer="grid" className="pcb-grid">
      {xs.map((x) => (
        <line
          key={`vx-${x}`}
          x1={x}
          y1={0}
          x2={x}
          y2={360}
          stroke="var(--pcb-grid)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {GRID_YS.map((y) => (
        <line
          key={`hy-${y}`}
          x1={startX}
          y1={y}
          x2={640}
          y2={y}
          stroke="var(--pcb-grid)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {ticks.map(([cx, cy]) => (
        <path
          key={`tick-${cx}-${cy}`}
          d={`M ${cx - 4} ${cy} h 8 M ${cx} ${cy - 4} v 8`}
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </g>
  );
}

function RetailArtwork({ glowId }: ArtworkProps) {
  const barcodeColsLeft = [404, 410, 418, 424, 434, 444];
  const barcodeColsRight = [488, 494, 502, 512, 520, 532];

  return (
    <>
      <ModularGrid startX={160} showTicks />

      <g data-layer="structure" className="pcb-structure">
        {barcodeColsLeft.map((x) => (
          <line
            key={`bl-${x}`}
            x1={x}
            y1={0}
            x2={x}
            y2={360}
            stroke="var(--pcb-struct)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {barcodeColsRight.map((x) => (
          <g key={`br-${x}`}>
            <line
              x1={x}
              y1={0}
              x2={x}
              y2={112}
              stroke="var(--pcb-struct)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={x}
              y1={248}
              x2={x}
              y2={360}
              stroke="var(--pcb-struct)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}

        {/* Stepped corner registration frames */}
        <path
          d="M 496 140 V 96 H 620 M 504 140 V 104 H 620"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 364 360 V 256 H 456 M 372 360 V 264 H 456"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />

        {/* Hollow micro-square registration marks */}
        <rect
          x={558}
          y={116}
          width={6}
          height={6}
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <rect
          x={558}
          y={240}
          width={6}
          height={6}
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 374 148 h 10 v -10 M 464 130 h 10 v 10"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      </g>

      <g data-layer="signal" className="pcb-signal">
        <path
          d="M 340 0 V 72 H 384 V 140 H 460 V 220 H 536 V 244 H 560 V 280 H 640"
          stroke="var(--pcb-accent)"
          strokeWidth={1.6}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 340 0 V 72 H 384 V 140 H 460 V 220 H 536 V 244 H 560 V 280 H 640"
          className="pcb-pulse"
          pathLength={1}
          stroke="var(--pcb-focus)"
          strokeWidth={1.8}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1={340}
          y1={180}
          x2={620}
          y2={180}
          stroke="var(--pcb-accent)"
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1={340}
          y1={180}
          x2={620}
          y2={180}
          className="pcb-pulse pcb-pulse-slow"
          pathLength={1}
          stroke="var(--pcb-focus)"
          strokeWidth={1.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </g>

      <g data-layer="focus" className="pcb-focus">
        {[
          { x: 460, y: 180, cls: "pcb-node" },
          { x: 560, y: 180, cls: "pcb-node pcb-node-delay-1" },
          { x: 590, y: 180, cls: "pcb-node pcb-node-delay-2" },
        ].map((n) => (
          <g key={`ret-node-${n.x}`} className={n.cls}>
            <circle cx={n.x} cy={n.y} r={11} fill={`url(#${glowId})`} />
            <circle cx={n.x} cy={n.y} r={2.8} fill="var(--pcb-focus)" />
          </g>
        ))}
      </g>
    </>
  );
}

function RestaurantArtwork({ glowId }: ArtworkProps) {
  const slots = [
    { x: 420, y: 40 },
    { x: 360, y: 120 },
    { x: 360, y: 200 },
    { x: 420, y: 280 },
  ];

  return (
    <>
      <ModularGrid startX={180} />

      <g data-layer="structure" className="pcb-structure">
        {/* Micro-grid clusters */}
        {Array.from({ length: 7 }, (_, i) => (
          <line
            key={`mg1-v-${i}`}
            x1={360 + i * 8}
            y1={52}
            x2={360 + i * 8}
            y2={76}
            stroke="var(--pcb-grid)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {Array.from({ length: 4 }, (_, i) => (
          <line
            key={`mg1-h-${i}`}
            x1={360}
            y1={52 + i * 8}
            x2={408}
            y2={52 + i * 8}
            stroke="var(--pcb-grid)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <g key={`mg2-${i}`}>
            <line
              x1={520 + i * 10}
              y1={240}
              x2={520 + i * 10}
              y2={280}
              stroke="var(--pcb-grid)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={520}
              y1={240 + i * 10}
              x2={560}
              y2={240 + i * 10}
              stroke="var(--pcb-grid)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}

        {/* Double-framed rectangular station slots */}
        {slots.map((s) => (
          <g key={`slot-${s.x}-${s.y}`}>
            <rect
              x={s.x}
              y={s.y}
              width={56}
              height={38}
              fill="var(--pcb-struct-fill)"
              stroke="var(--pcb-struct)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            <rect
              x={s.x + 4}
              y={s.y + 4}
              width={48}
              height={30}
              stroke="var(--pcb-grid)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}

        {/* Stems & L-corner ticks */}
        <path
          d="M 448 78 v 10 M 430 88 h 36 M 388 238 v 24 M 374 250 h 28"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 484 168 h 8 v -8 M 506 184 h -8 v 8 M 604 30 h 10 v 10 M 604 328 h 10 v -10"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />

        {/* Parallel stepped routing lanes detouring around slots */}
        <path
          d="M 200 120 H 346 V 104 H 432 V 120 H 640"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 200 132 H 352 V 112 H 424 V 132 H 640"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 200 150 H 346 V 170 H 468 V 144 H 640"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 200 162 H 338 V 184 H 428 V 222 H 640"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      </g>

      <g data-layer="signal" className="pcb-signal">
        <path
          d="M 354 148 H 452 V 100 H 568 V 68 H 640"
          stroke="var(--pcb-accent)"
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 354 148 H 452 V 100 H 568 V 68 H 640"
          className="pcb-pulse"
          pathLength={1}
          stroke="var(--pcb-focus)"
          strokeWidth={1.6}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 540 140 H 576 V 128 H 640"
          stroke="var(--pcb-accent)"
          strokeWidth={1.4}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 340 308 H 490 V 260 H 640"
          stroke="var(--pcb-accent)"
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 340 308 H 490 V 260 H 640"
          className="pcb-pulse pcb-pulse-slow"
          pathLength={1}
          stroke="var(--pcb-focus)"
          strokeWidth={1.6}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Crisp dash-pulse conduit blocks */}
        <rect x={486} y={98} width={14} height={4} fill="var(--pcb-accent)" />
        <rect x={504} y={98} width={5} height={4} fill="var(--pcb-accent)" />
        <rect x={586} y={66} width={14} height={4} fill="var(--pcb-accent)" />
        <rect x={604} y={66} width={5} height={4} fill="var(--pcb-accent)" />
        <rect x={374} y={306} width={14} height={4} fill="var(--pcb-accent)" />
        <rect x={392} y={306} width={5} height={4} fill="var(--pcb-accent)" />
        <rect x={506} y={258} width={8} height={4} fill="var(--pcb-accent)" />
      </g>

      <g data-layer="focus" className="pcb-focus">
        <line
          x1={540}
          y1={0}
          x2={540}
          y2={360}
          stroke="var(--pcb-focus)"
          strokeOpacity={0.75}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
        />
        {[100, 140, 260].map((y, idx) => (
          <g key={`gate-${y}`} className={`pcb-node ${idx === 1 ? "pcb-node-delay-1" : idx === 2 ? "pcb-node-delay-2" : ""}`}>
            <circle cx={540} cy={y} r={10} fill={`url(#${glowId})`} />
            <rect
              x={534}
              y={y - 6}
              width={12}
              height={12}
              fill="var(--card)"
              stroke="var(--pcb-accent)"
              strokeWidth={1.25}
              vectorEffect="non-scaling-stroke"
            />
            <rect x={537} y={y - 3} width={6} height={6} fill="var(--pcb-accent)" />
          </g>
        ))}
      </g>
    </>
  );
}

function DistributionArtwork({ glowId }: ArtworkProps) {
  const waypoints = [
    { x: 470, y: 46 },
    { x: 560, y: 52 },
    { x: 380, y: 120 },
    { x: 350, y: 210 },
    { x: 440, y: 270 },
    { x: 560, y: 284 },
  ];

  return (
    <>
      <ModularGrid startX={180} showTicks />

      <g data-layer="structure" className="pcb-structure">
        {/* Nested echo squares */}
        <rect
          x={416}
          y={68}
          width={20}
          height={20}
          stroke="var(--pcb-grid)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <rect
          x={420}
          y={72}
          width={12}
          height={12}
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <rect
          x={416}
          y={162}
          width={32}
          height={32}
          stroke="var(--pcb-grid)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <rect
          x={422}
          y={168}
          width={20}
          height={20}
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />

        {/* Orthogonal bus conduits connecting waypoints to central depot (526..566, 160..200) */}
        <path
          d="M 480 76 V 126 H 534 V 160 M 488 76 V 118 H 540 V 160 M 494 76 V 110 H 546 V 160"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 570 82 V 124 H 554 V 160 M 578 82 V 132 H 560 V 160"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 410 130 H 474 V 168 H 526 M 410 140 H 466 V 176 H 526"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 380 220 H 462 V 184 H 526 M 380 230 H 470 V 192 H 526"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 455 270 V 242 H 534 V 200 M 464 270 V 250 H 542 V 200"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 570 284 V 242 H 552 V 200 M 578 284 V 234 H 560 V 200"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />

        {/* 6 outer square waypoints */}
        {waypoints.map((w) => (
          <rect
            key={`wp-${w.x}-${w.y}`}
            x={w.x}
            y={w.y}
            width={30}
            height={30}
            fill="var(--pcb-struct-fill)"
            stroke="var(--pcb-struct)"
            strokeWidth={1.1}
            vectorEffect="non-scaling-stroke"
          />
        ))}

        {/* Central depot anchor square + corner L-brackets */}
        <rect
          x={526}
          y={160}
          width={40}
          height={40}
          fill="var(--pcb-struct-fill-strong)"
          stroke="var(--pcb-struct)"
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 518 164 V 152 H 530 M 562 152 H 574 V 164 M 518 196 V 208 H 530 M 562 208 H 574 V 196"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      </g>

      <g data-layer="signal" className="pcb-signal">
        <path
          d="M 410 135 H 470 V 172 H 526"
          stroke="var(--pcb-accent)"
          strokeWidth={1.7}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 380 225 H 466 V 188 H 526"
          stroke="var(--pcb-accent)"
          strokeWidth={1.7}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 459 270 V 246 H 538 V 200"
          stroke="var(--pcb-accent)"
          strokeWidth={1.7}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 410 135 H 470 V 172 H 526"
          className="pcb-pulse"
          pathLength={1}
          stroke="var(--pcb-focus)"
          strokeWidth={1.6}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 380 225 H 466 V 188 H 526"
          className="pcb-pulse pcb-pulse-slow"
          pathLength={1}
          stroke="var(--pcb-focus)"
          strokeWidth={1.6}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Pine-teal waypoint cores */}
        {waypoints.map((w) => (
          <rect
            key={`core-${w.x}-${w.y}`}
            x={w.x + 11}
            y={w.y + 11}
            width={8}
            height={8}
            fill="var(--pcb-accent)"
          />
        ))}
      </g>

      <g data-layer="focus" className="pcb-focus">
        {[
          { x: 514, y: 100, cls: "pcb-node" },
          { x: 554, y: 142, cls: "pcb-node pcb-node-delay-1" },
          { x: 440, y: 180, cls: "pcb-node pcb-node-delay-2" },
          { x: 365, y: 270, cls: "pcb-node pcb-node-delay-1" },
        ].map((j) => (
          <g key={`junc-${j.x}-${j.y}`} className={j.cls}>
            <circle cx={j.x + 2} cy={j.y + 2} r={9} fill={`url(#${glowId})`} />
            <rect x={j.x} y={j.y} width={4.5} height={4.5} fill="var(--pcb-focus)" />
          </g>
        ))}
      </g>
    </>
  );
}

function CentralArtwork({ glowId }: ArtworkProps) {
  return (
    <>
      <ModularGrid startX={180} />

      <g data-layer="structure" className="pcb-structure">
        {/* Vertical isometric guide rails */}
        {[
          [340, 116, 244],
          [464, 54, 306],
          [588, 116, 244],
        ].map(([x, y1, y2], idx) => (
          <line
            key={`rail-${idx}`}
            x1={x}
            y1={y1 - 8}
            x2={x}
            y2={y2 + 8}
            stroke="var(--pcb-grid)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        ))}

        {/* Bottom plane (static foundation) */}
        <path
          d="M 340 244 L 464 182 L 588 244 L 464 306 Z"
          fill="var(--pcb-struct-fill)"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />

        {/* Mid plane */}
        <g className="pcb-plane-mid">
          <path
            d="M 340 180 L 464 118 L 588 180 L 464 242 Z"
            fill="var(--pcb-struct-fill)"
            stroke="var(--pcb-struct)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        </g>

        {/* Top plane */}
        <g className="pcb-plane-top">
          <path
            d="M 340 116 L 464 54 L 588 116 L 464 178 Z"
            fill="var(--pcb-struct-fill-strong)"
            stroke="var(--pcb-struct)"
            strokeWidth={1.1}
            vectorEffect="non-scaling-stroke"
          />
        </g>

        {/* Corner cross ticks */}
        {[
          [340, 116],
          [588, 116],
          [340, 244],
          [588, 244],
          [464, 54],
          [464, 306],
        ].map(([cx, cy], idx) => (
          <path
            key={`ctick-${idx}`}
            d={`M ${cx - 5} ${cy} h 10 M ${cx} ${cy - 5} v 10`}
            stroke="var(--pcb-struct)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>

      <g data-layer="signal" className="pcb-signal">
        {/* Vertical data relay pillars rising across planes */}
        {[
          { x: 400, y1: 60, y2: 146 },
          { x: 420, y1: 88, y2: 204 },
          { x: 500, y1: 148, y2: 266 },
          { x: 520, y1: 58, y2: 122 },
          { x: 540, y1: 126, y2: 214 },
        ].map((r, i) => (
          <g key={`relay-${r.x}`}>
            <line
              x1={r.x}
              y1={r.y1}
              x2={r.x}
              y2={r.y2}
              stroke="var(--pcb-accent)"
              strokeWidth={1.25}
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={r.x}
              y1={r.y1}
              x2={r.x}
              y2={r.y2}
              className={i % 2 === 0 ? "pcb-pulse" : "pcb-pulse pcb-pulse-slow"}
              pathLength={1}
              stroke="var(--pcb-focus)"
              strokeWidth={1.4}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}

        {/* Top plane V-horizon trace */}
        <path
          d="M 362 118 L 464 170 L 566 118"
          stroke="var(--pcb-accent)"
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 362 118 L 464 170 L 566 118"
          className="pcb-pulse"
          pathLength={1}
          stroke="var(--pcb-focus)"
          strokeWidth={1.6}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </g>

      <g data-layer="focus" className="pcb-focus">
        {[
          { x: 436, y: 156, cls: "pcb-node" },
          { x: 464, y: 170, cls: "pcb-node pcb-node-delay-1" },
          { x: 504, y: 150, cls: "pcb-node pcb-node-delay-2" },
          { x: 544, y: 130, cls: "pcb-node" },
        ].map((d, i) => (
          <g key={`cen-dot-${i}`} className={d.cls}>
            <circle cx={d.x} cy={d.y} r={9} fill={`url(#${glowId})`} />
            <circle cx={d.x} cy={d.y} r={2.3} fill="var(--pcb-focus)" />
          </g>
        ))}
      </g>
    </>
  );
}

function MenuArtwork({ glowId }: ArtworkProps) {
  return (
    <>
      <ModularGrid startX={180} />

      <g data-layer="structure" className="pcb-structure">
        {/* Asymmetric muted tonal filled modular tiles */}
        <rect x={480} y={40} width={40} height={40} fill="var(--pcb-struct-fill-strong)" stroke="var(--pcb-struct)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <rect x={360} y={140} width={40} height={40} fill="var(--pcb-struct-fill-strong)" stroke="var(--pcb-struct)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <rect x={560} y={180} width={40} height={40} fill="var(--pcb-struct-fill-strong)" stroke="var(--pcb-struct)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <rect x={420} y={280} width={40} height={40} fill="var(--pcb-struct-fill-strong)" stroke="var(--pcb-struct)" strokeWidth={1} vectorEffect="non-scaling-stroke" />

        {/* Overlapping Swiss wireframe squares */}
        <rect x={380} y={60} width={60} height={60} stroke="var(--pcb-struct)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <rect x={420} y={100} width={40} height={40} stroke="var(--pcb-struct)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <rect x={440} y={140} width={60} height={60} fill="var(--pcb-struct-fill)" stroke="var(--pcb-struct)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <rect x={380} y={200} width={60} height={60} stroke="var(--pcb-struct)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <rect x={520} y={60} width={60} height={60} stroke="var(--pcb-struct)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <rect x={540} y={140} width={40} height={40} stroke="var(--pcb-struct)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <rect x={500} y={220} width={40} height={40} stroke="var(--pcb-struct)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <rect x={520} y={240} width={60} height={60} stroke="var(--pcb-struct)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
      </g>

      <g data-layer="signal" className="pcb-signal">
        {/* Highlighted inset square tiles */}
        <rect x={540} y={80} width={20} height={20} fill="var(--pcb-struct-fill-strong)" stroke="var(--pcb-accent)" strokeOpacity={0.55} strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <rect x={400} y={220} width={20} height={20} fill="var(--pcb-struct-fill-strong)" stroke="var(--pcb-accent)" strokeOpacity={0.55} strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <rect x={460} y={260} width={20} height={20} fill="var(--pcb-struct-fill-strong)" stroke="var(--pcb-accent)" strokeOpacity={0.55} strokeWidth={1} vectorEffect="non-scaling-stroke" />

        {/* Illuminated center modular frame */}
        <rect
          x={440}
          y={140}
          width={60}
          height={60}
          stroke="var(--pcb-accent)"
          strokeOpacity={0.7}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
        />
        <rect
          x={440}
          y={140}
          width={60}
          height={60}
          className="pcb-pulse pcb-pulse-slow"
          pathLength={1}
          stroke="var(--pcb-focus)"
          strokeWidth={1.35}
          vectorEffect="non-scaling-stroke"
        />
      </g>

      <g data-layer="focus" className="pcb-focus">
        {/* Optical L-shaped viewfinder brackets */}
        <path
          d="M 360 60 V 40 H 380"
          className="pcb-bracket pcb-bracket-tl"
          stroke="var(--pcb-focus)"
          strokeWidth={1.6}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 560 140 H 580 V 160"
          className="pcb-bracket pcb-bracket-tr"
          stroke="var(--pcb-focus)"
          strokeWidth={1.6}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 380 240 V 260 H 400"
          className="pcb-bracket pcb-bracket-bl"
          stroke="var(--pcb-focus)"
          strokeWidth={1.6}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 580 320 H 600 V 300"
          className="pcb-bracket pcb-bracket-br"
          stroke="var(--pcb-focus)"
          strokeWidth={1.6}
          vectorEffect="non-scaling-stroke"
        />

        {/* Sharp anchor micro-dots */}
        {[
          { x: 520, y: 120, cls: "pcb-node" },
          { x: 480, y: 300, cls: "pcb-node pcb-node-delay-2" },
        ].map((d, i) => (
          <g key={`menu-dot-${i}`} className={d.cls}>
            <circle cx={d.x} cy={d.y} r={9} fill={`url(#${glowId})`} />
            <circle cx={d.x} cy={d.y} r={2.2} fill="var(--pcb-focus)" />
          </g>
        ))}
      </g>
    </>
  );
}

export const PRODUCT_ARTWORKS: Record<ProductSlug, (props: ArtworkProps) => ReactElement> = {
  retail: RetailArtwork,
  restaurant: RestaurantArtwork,
  distribution: DistributionArtwork,
  central: CentralArtwork,
  menu: MenuArtwork,
};
