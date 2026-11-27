import type { SceneItem, SetType } from '../data/shotData';

interface FloorplanSvgProps {
  scene: SceneItem;
  showCameras: boolean;
  showLightingSound: boolean;
  activeCameras: number[];
  onToggleCamera: (camIndex: number) => void;
}

const rot = (x: number, y: number, deg: number): [number, number] => {
  const r = (deg * Math.PI) / 180;
  return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)];
};

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

const fovPoints = (x: number, y: number, angleDeg: number, len: number, halfWidth: number) => {
  const r = Math.PI / 180;
  const x1 = x + len * Math.cos((angleDeg - halfWidth) * r);
  const y1 = y + len * Math.sin((angleDeg - halfWidth) * r);
  const x2 = x + len * Math.cos((angleDeg + halfWidth) * r);
  const y2 = y + len * Math.sin((angleDeg + halfWidth) * r);
  return `${x.toFixed(1)},${y.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
};

function SetBackdrop({ set }: { set: SetType }) {
  switch (set) {
    case 'street':
      return (
        <>
          <rect width="320" height="200" fill="var(--svg-bg)" />
          <rect y="70" width="320" height="70" fill="var(--svg-surface)" />
          {[30, 90, 150, 210, 270].map((x) => (
            <g key={x}>
              <circle cx={x} cy="62" r="5" fill="#f5b81c" />
              <circle cx={x} cy="62" r="14" fill="#f5b81c" opacity="0.22" />
            </g>
          ))}
          <rect x="262" y="8" width="52" height="34" rx="3" fill="var(--svg-struct)" />
          <text x="288" y="28" fontSize="8.5" textAnchor="middle" fill="#ffffff" fontWeight="600">
            Stasiun Tugu
          </text>
          <text x="10" y="160" fontSize="9" fill="var(--svg-struct)">
            trotoar Malioboro
          </text>
        </>
      );
    case 'terrace':
      return (
        <>
          <rect width="320" height="200" fill="var(--svg-bg)" />
          <rect width="320" height="55" fill="var(--svg-struct)" />
          <rect x="140" y="10" width="40" height="45" fill="var(--svg-surface)" />
          <text x="160" y="36" fontSize="8.5" textAnchor="middle" fill="var(--svg-text)">
            pintu
          </text>
          <rect x="95" y="90" width="130" height="30" rx="4" fill="var(--svg-surface)" />
          <text x="160" y="148" fontSize="9" textAnchor="middle" fill="var(--svg-struct)">
            bangku teras
          </text>
        </>
      );
    case 'cafe':
      return (
        <>
          <rect width="320" height="200" fill="var(--svg-bg)" />
          <rect
            x="2"
            y="2"
            width="316"
            height="196"
            fill="none"
            stroke="var(--svg-struct)"
            strokeWidth="3"
          />
          <rect x="215" y="8" width="95" height="22" rx="2" fill="var(--svg-surface)" />
          <text x="262" y="22" fontSize="8.5" textAnchor="middle" fill="var(--svg-text)">
            counter
          </text>
          <rect x="20" y="140" width="50" height="16" rx="2" fill="var(--svg-surface)" />
          <text x="45" y="151" fontSize="8" textAnchor="middle" fill="var(--svg-text)">
            reservasi
          </text>
          <rect x="20" y="195" width="50" height="5" fill="#c2410c" />
          <text x="45" y="189" fontSize="8" textAnchor="middle" fill="var(--svg-text)">
            pintu
          </text>
          <circle cx="215" cy="100" r="20" fill="var(--svg-surface)" />
          <text x="215" y="132" fontSize="8" textAnchor="middle" fill="var(--svg-struct)">
            meja Naya
          </text>
          <circle cx="110" cy="70" r="14" fill="var(--svg-surface)" />
          <circle cx="110" cy="130" r="14" fill="var(--svg-surface)" />
          <rect x="2" y="60" width="4" height="80" fill="#f5b81c" />
          <text x="12" y="104" fontSize="8" fill="var(--svg-struct)">
            jendela
          </text>
        </>
      );
    case 'out':
      return (
        <>
          <rect width="320" height="200" fill="var(--svg-bg)" />
          <rect width="320" height="50" fill="var(--svg-struct)" />
          <rect x="40" y="10" width="110" height="34" rx="3" fill="var(--svg-warm)" />
          <text x="95" y="30" fontSize="8.5" textAnchor="middle" fill="var(--svg-text)">
            kafe + lampu gantung
          </text>
          <rect y="50" width="320" height="40" fill="var(--svg-surface)" />
          <text x="10" y="73" fontSize="8.5" fill="var(--svg-text)">
            trotoar
          </text>
          <rect y="90" width="320" height="110" fill="var(--svg-bg)" />
          <text x="10" y="188" fontSize="8.5" fill="var(--svg-struct)">
            jalan
          </text>
        </>
      );
    case 'car':
      return (
        <>
          <rect width="320" height="200" fill="var(--svg-bg)" />
          <rect
            x="60"
            y="30"
            width="200"
            height="140"
            rx="26"
            fill="var(--svg-surface)"
            stroke="var(--svg-struct)"
            strokeWidth="3"
          />
          <rect x="95" y="55" width="30" height="35" rx="6" fill="var(--svg-struct)" />
          <rect x="195" y="55" width="30" height="35" rx="6" fill="var(--svg-struct)" />
          <rect x="95" y="110" width="130" height="30" rx="6" fill="var(--svg-struct)" />
          <text x="160" y="158" fontSize="8.5" textAnchor="middle" fill="var(--svg-text)">
            kabin SUV (kaca naik)
          </text>
        </>
      );
  }
}

export function FloorplanSvg({
  scene,
  showCameras,
  showLightingSound,
  activeCameras,
  onToggleCamera,
}: FloorplanSvgProps) {
  const coreTalents = scene.talents.filter(
    (t) => !/Figuran|SUV|Delman/.test(t.name)
  );
  const cx = coreTalents.length
    ? coreTalents.reduce((sum, t) => sum + t.x, 0) / coreTalents.length
    : scene.cameras[0].tx;
  const cy = coreTalents.length
    ? coreTalents.reduce((sum, t) => sum + t.y, 0) / coreTalents.length
    : scene.cameras[0].ty;

  let vx = scene.cameras[0].x - cx;
  let vy = scene.cameras[0].y - cy;
  const d0 = Math.hypot(vx, vy) || 1;
  vx /= d0;
  vy /= d0;

  const at = (deg: number, r: number): [number, number] => {
    const [a, b] = rot(vx, vy, deg);
    return [clamp(cx + a * r, 18, 302), clamp(cy + b * r, 18, 182)];
  };

  const lights: Array<{ label: string; pos: [number, number]; opacity: number }> = [
    { label: 'Key', pos: at(60, 64), opacity: 1 },
    { label: 'Fill', pos: at(-62, 68), opacity: 0.65 },
  ];
  const boomPos = at(-30, 42);

  const hasSelection = activeCameras.length > 0;

  return (
    <svg
      viewBox="0 0 320 200"
      role="img"
      aria-label={`Denah kamera Scene ${scene.number}`}
      className="w-full h-auto rounded-lg border border-slate-200 dark:border-slate-700 select-none block"
    >
      <SetBackdrop set={scene.set} />

      {/* Camera FOV Cones */}
      {showCameras && (
        <g>
          {scene.cameras.map((cam, idx) => {
            const camNum = idx + 1;
            const isActive = activeCameras.includes(camNum);
            const angle = Math.atan2(cam.ty - cam.y, cam.tx - cam.x) * (180 / Math.PI);
            const dist = Math.min(Math.hypot(cam.tx - cam.x, cam.ty - cam.y) + 14, 130);
            const opacity = hasSelection ? (isActive ? 0.34 : 0.05) : 0.14;
            return (
              <polygon
                key={`fov-${camNum}`}
                points={fovPoints(cam.x, cam.y, angle, dist, 17)}
                fill="var(--svg-cam)"
                opacity={opacity}
                className="transition-opacity duration-150 pointer-events-none"
              />
            );
          })}
        </g>
      )}

      {/* Lighting & Boom Layer (optional) */}
      {showLightingSound && (
        <g className="pointer-events-none">
          {lights.map((l) => (
            <g key={l.label} transform={`translate(${l.pos[0]},${l.pos[1]})`} opacity={l.opacity}>
              <circle r="8" fill="#eab308" opacity="0.24" />
              <circle r="4.5" fill="#eab308" stroke="var(--svg-bg)" strokeWidth="1" />
              <text
                y="-8"
                fontSize="7.5"
                fontWeight="600"
                textAnchor="middle"
                fill="var(--svg-text)"
                paintOrder="stroke"
                stroke="var(--svg-bg)"
                strokeWidth="2.5"
              >
                {l.label}
              </text>
            </g>
          ))}
          <g transform={`translate(${boomPos[0]},${boomPos[1]})`}>
            <rect
              x="-5"
              y="-3"
              width="10"
              height="6"
              rx="2"
              fill="#0ea5e9"
              stroke="var(--svg-bg)"
              strokeWidth="1"
            />
            <text
              y="-6"
              fontSize="7.5"
              fontWeight="600"
              textAnchor="middle"
              fill="var(--svg-text)"
              paintOrder="stroke"
              stroke="var(--svg-bg)"
              strokeWidth="2.5"
            >
              Boom
            </text>
          </g>
        </g>
      )}

      {/* Talents & Props */}
      {scene.talents.map((talent, idx) => (
        <g key={`${talent.name}-${idx}`}>
          <circle
            cx={talent.x}
            cy={talent.y}
            r="7"
            fill={talent.color}
            stroke="var(--svg-bg)"
            strokeWidth="1.2"
          />
          <text
            x={talent.x}
            y={talent.y - 10}
            fontSize="8"
            fontWeight="500"
            textAnchor="middle"
            fill="var(--svg-text)"
            paintOrder="stroke"
            stroke="var(--svg-bg)"
            strokeWidth="2.5"
          >
            {talent.name}
          </text>
        </g>
      ))}

      {/* Camera Setup Icons */}
      {showCameras && (
        <g>
          {scene.cameras.map((cam, idx) => {
            const camNum = idx + 1;
            const isActive = activeCameras.includes(camNum);
            const angle = Math.atan2(cam.ty - cam.y, cam.tx - cam.x) * (180 / Math.PI);
            const opacity = hasSelection && !isActive ? 0.45 : 1;

            return (
              <g
                key={`cam-${camNum}`}
                onClick={() => onToggleCamera(camNum)}
                className="cursor-pointer transition-opacity duration-150"
                opacity={opacity}
                role="button"
                tabIndex={0}
                aria-label={`Setup Kamera ${camNum}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onToggleCamera(camNum);
                  }
                }}
              >
                <g transform={`translate(${cam.x},${cam.y}) rotate(${angle.toFixed(1)})`}>
                  {isActive && (
                    <circle r="14" fill="var(--svg-cam)" opacity="0.22" />
                  )}
                  <rect x="-9" y="-6" width="13" height="12" rx="2" fill="var(--svg-cam)" />
                  <rect x="-6" y="-9" width="6" height="3" rx="1" fill="var(--svg-cam)" />
                  <polygon points="4,-4 11,-7 11,7 4,4" fill="var(--svg-cam)" />
                  <circle cx="-3" cy="0" r="2.2" fill="#ffffff" opacity="0.9" />
                </g>
                <text
                  x={cam.x}
                  y={cam.y + (cam.y > 170 ? -13 : 20)}
                  fontSize="10"
                  fontWeight="700"
                  textAnchor="middle"
                  fill="var(--svg-cam)"
                  paintOrder="stroke"
                  stroke="var(--svg-bg)"
                  strokeWidth="2.5"
                >
                  {camNum}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}
