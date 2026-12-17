interface FlyingSantaProps {
  enabled: boolean;
}

const SANTA_SLEIGH_GIF = '/assets/aistudio/30918ae5f1fa0618a0edb28d08c833b5_166bcfa2.gif';

export function FlyingSanta({ enabled }: FlyingSantaProps) {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden select-none"
    >
      <div className="animate-santa-flight absolute left-0 top-0 will-change-transform">
        <img
          src={SANTA_SLEIGH_GIF}
          alt=""
          referrerPolicy="no-referrer"
          className="h-24 w-auto sm:h-32 md:h-36 drop-shadow-[0_10px_22px_rgba(0,0,0,0.55)]"
        />
      </div>
    </div>
  );
}
