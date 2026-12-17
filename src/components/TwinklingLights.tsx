import { useMemo } from 'react';

export type LightMode = 'parpadeo' | 'fiesta' | 'fijas' | 'apagadas';

interface TwinklingLightsProps {
  mode: LightMode;
}

interface BulbSpec {
  id: number;
  xPercent: number;
  yOffset: number;
  warmColor: string;
  partyColor: string;
  animClass: string;
  delayMs: number;
}

export function TwinklingLights({ mode }: TwinklingLightsProps) {
  const bulbs = useMemo<BulbSpec[]>(() => {
    const count = 24;
    const partyPalette = ['#F6C667', '#E04D56', '#3FB67E', '#F9E19B', '#E57A44'];
    const warmPalette = ['#FAD37E', '#F6C25E', '#FFE6A8', '#F2B84B'];
    const anims = ['animate-bulb-a', 'animate-bulb-b', 'animate-bulb-c'];

    return Array.from({ length: count }, (_, idx) => {
      const t = idx / (count - 1);
      // Catenary sag across 3 subtle arches
      const archPhase = (t * 3) % 1;
      const sag = Math.sin(archPhase * Math.PI) * 24;
      return {
        id: idx,
        xPercent: 2 + t * 96,
        yOffset: 10 + sag,
        warmColor: warmPalette[idx % warmPalette.length],
        partyColor: partyPalette[idx % partyPalette.length],
        animClass: anims[idx % anims.length],
        delayMs: (idx % 5) * 280,
      };
    });
  }, []);

  const isOff = mode === 'apagadas';
  const isSteady = mode === 'fijas';
  const isParty = mode === 'fiesta';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-30 h-20 overflow-hidden select-none"
    >
      {/* Draped garland cord */}
      <svg
        viewBox="0 0 1200 72"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 h-16 w-full"
      >
        <path
          d="M 0 10 Q 200 46 400 10 Q 600 46 800 10 Q 1000 46 1200 10"
          fill="none"
          stroke="#1D332B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M 0 11 Q 200 47 400 11 Q 600 47 800 11 Q 1000 47 1200 11"
          fill="none"
          stroke="rgba(216, 177, 104, 0.25)"
          strokeWidth="0.9"
        />
      </svg>

      {/* Hanging glass bulbs */}
      {bulbs.map((bulb) => {
        const color = isParty ? bulb.partyColor : bulb.warmColor;
        const anim = !isOff && !isSteady ? bulb.animClass : '';

        return (
          <div
            key={bulb.id}
            style={{
              left: `${bulb.xPercent}%`,
              top: `${bulb.yOffset}px`,
            }}
            className="absolute -translate-x-1/2"
          >
            {/* Brass socket */}
            <div className="mx-auto h-2 w-2 rounded-t-[2px] bg-[#2D3B34] border-b border-[#8B7042]/60" />

            {/* Soft radial halo */}
            {!isOff && (
              <div
                style={{
                  backgroundColor: color,
                  animationDelay: `${bulb.delayMs}ms`,
                  boxShadow: `0 0 22px 6px ${color}`,
                }}
                className={`absolute left-1/2 top-3 h-4 w-4 -translate-x-1/2 rounded-full opacity-55 blur-[6px] ${
                  !isSteady ? 'animate-halo' : ''
                }`}
              />
            )}

            {/* Glass bulb */}
            <div
              style={{
                backgroundColor: isOff ? '#26312E' : color,
                animationDelay: `${bulb.delayMs}ms`,
                boxShadow: isOff ? 'none' : `0 0 10px 2px ${color}`,
              }}
              className={`relative mx-auto h-4 w-3 rounded-b-full rounded-t-sm transition-colors duration-300 ${anim}`}
            >
              {!isOff && (
                <div className="mx-auto mt-1 h-1.5 w-1 rounded-full bg-white/80" />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
