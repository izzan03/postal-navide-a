import { useEffect, useState } from 'react';
import { PartyPopper, RotateCcw, Sparkles, Volume2, X } from 'lucide-react';
import type { LightMode } from './TwinklingLights';

interface ChristmasCardProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onWishBurst: () => void;
  onTogglePartyMode: () => void;
  isPartyMode: boolean;
  lightMode: LightMode;
}

interface WishParticle {
  id: number;
  x: number;
  delay: number;
  size: number;
}

interface PolaroidMoment {
  id: string;
  src: string;
  title: string;
  caption: string;
  tiltClass: string;
  frameBgClass?: string;
}

const FESTIVE_WISHES = [
  'Que cada luz de estas fiestas ilumine tus sueños y te regale momentos inolvidables.',
  'Que el nuevo año llegue lleno de risas compartidas, calma, salud y magia cada día.',
  'Brindo por todo lo bonito vivido y por los nuevos capítulos que están por empezar.',
  'Que nunca falten los abrazos largos, las sobremesas felices y la ilusión de diciembre.',
];

const POLAROID_MOMENTS: PolaroidMoment[] = [
  {
    id: 'santa-dance',
    src: '/assets/aistudio/merry-christmas-happy-christmas_187241fa.gif',
    title: 'Papá Noel dándolo todo',
    caption: 'Ritmo oficial de Nochebuena',
    tiltClass: '-rotate-2 hover:rotate-0',
  },
  {
    id: 'homer-tree',
    src: '/assets/aistudio/homer-simpson-homer-christmas_7e58f396.gif',
    title: 'Modo escondite festivo',
    caption: 'Cuando toca recoger la mesa',
    tiltClass: 'rotate-1 hover:rotate-0',
  },
  {
    id: 'crew-dance',
    src: '/assets/aistudio/8b60ho_01bfed1c.gif',
    title: 'Los pasos prohibidos',
    caption: 'Justo cuando suena el remix',
    tiltClass: '-rotate-1 hover:rotate-0',
    frameBgClass: 'bg-white',
  },
  {
    id: 'santa-67',
    src: '/assets/aistudio/23-12-2025-santa-67-gif_66fd4707.gif',
    title: 'Papá Noel aprueba el plan',
    caption: 'Nivel 6-7 de espíritu festivo',
    tiltClass: 'rotate-1 hover:rotate-0',
    frameBgClass: 'bg-white',
  },
  {
    id: 'snow-nuggets',
    src: '/assets/aistudio/images__4__3b89e423.jpeg',
    title: 'Postal desde el Polo Norte',
    caption: 'Abrigados para la nevada',
    tiltClass: 'rotate-2 hover:rotate-0',
  },
];

const SANTA_CAT_SRC = '/assets/aistudio/image_40a4fa71.png';
const STAMP_NUGGETS_SRC = '/assets/aistudio/images__4__3b89e423.jpeg';

export function ChristmasCard({
  isOpen,
  onOpen,
  onClose,
  onWishBurst,
  onTogglePartyMode,
  isPartyMode,
  lightMode,
}: ChristmasCardProps) {
  const [wishIndex, setWishIndex] = useState(0);
  const [wishCount, setWishCount] = useState(0);
  const [wishParticles, setWishParticles] = useState<WishParticle[]>([]);
  const [treeImageError, setTreeImageError] = useState(false);
  const [selectedMoment, setSelectedMoment] = useState<PolaroidMoment | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedMoment(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSendWish = () => {
    onWishBurst();
    setWishIndex((prev) => (prev + 1) % FESTIVE_WISHES.length);
    setWishCount((prev) => prev + 1);

    const now = Date.now();
    const newParticles: WishParticle[] = Array.from({ length: 12 }, (_, idx) => ({
      id: now + idx,
      x: 10 + idx * 7.5 + (Math.random() * 5 - 2.5),
      delay: idx * 42,
      size: 11 + Math.round(Math.random() * 8),
    }));
    setWishParticles(newParticles);
    window.setTimeout(() => {
      setWishParticles([]);
    }, 2000);
  };

  if (!isOpen) {
    return (
      <section
        aria-label="Portada de la tarjeta navideña para Marta"
        className="animate-card-enter relative mx-auto w-full max-w-[490px] px-4 pt-12"
      >
        {/* Polite Santa Cat peeking from behind the top of the envelope */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-20 mx-auto -mb-7 flex w-28 justify-center"
        >
          <img
            src={SANTA_CAT_SRC}
            alt=""
            referrerPolicy="no-referrer"
            className="h-28 w-28 object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.6)]"
          />
        </div>

        <div className="relative z-10 overflow-hidden rounded-2xl border border-[#D8B168]/45 bg-gradient-to-b from-[#6F1922] via-[#4F1018] to-[#32080E] p-7 sm:p-10 shadow-[0_36px_100px_rgba(0,0,0,0.72)]">
          {/* Fine gold foil inner borders */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-xl border border-[#E5C687]/35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[21px] rounded-[10px] border border-[#E5C687]/15"
          />

          {/* Decorative holiday postage stamp on envelope */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-6 hidden sm:flex flex-col items-center rounded-sm border-2 border-dashed border-[#EAD09B]/60 bg-[#FAF5EA] p-1 shadow-md rotate-3"
          >
            <img
              src={STAMP_NUGGETS_SRC}
              alt=""
              referrerPolicy="no-referrer"
              className="h-12 w-12 object-cover"
            />
            <span className="mt-0.5 text-[8px] font-semibold tracking-[0.14em] text-[#5B181F]">
              POLO NORTE
            </span>
          </div>

          {/* Botanical corner pine motif */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="pointer-events-none absolute left-5 top-5 h-10 w-10 text-[#E5C687]/45"
          >
            <path
              d="M6 34 C12 20, 22 10, 38 6 M14 26 L8 18 M20 20 L14 11 M27 14 L23 6 M18 28 L27 24 M25 21 L34 17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 flex flex-col items-center pt-5 pb-4 text-center">
            <p className="text-xs font-medium tracking-[0.22em] text-[#E9C98E]">
              DICIEMBRE · PARA MARTA
            </p>

            <h1 className="mt-4 font-[var(--font-display)] text-4xl sm:text-5xl font-semibold tracking-tight text-[#FCF6E8] text-balance">
              Feliz Navidad, Marta
            </h1>

            <p className="mt-4 max-w-xs font-[var(--font-editorial)] text-lg italic leading-relaxed text-[#F2E3C9]/95">
              Rompe el sello dorado para descubrir tu postal, encender la música y ver todas las sorpresas.
            </p>

            {/* Interactive gold wax seal */}
            <div className="mt-8 flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={onOpen}
                aria-label="Abrir tarjeta navideña para Marta y reproducir música"
                className="group relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#F4D996] via-[#C99A45] to-[#8C611D] text-[#2A1706] shadow-[0_14px_34px_rgba(0,0,0,0.55),inset_0_2px_5px_rgba(255,247,222,0.72)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0D18A] animate-seal cursor-pointer"
              >
                <span className="absolute inset-2 rounded-full border border-[#4D2E0A]/35" />
                <span className="font-[var(--font-display)] text-2xl font-bold tracking-tight">
                  M
                </span>
              </button>

              <button
                type="button"
                onClick={onOpen}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5C687]/50 bg-[#2A080C]/65 px-5 py-2.5 text-sm font-medium text-[#FAF1DF] transition-colors duration-150 hover:bg-[#3D0D13] hover:border-[#F4D996] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0D18A] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Volume2 className="h-4 w-4 text-[#E5C687]" aria-hidden="true" />
                <span>Abrir tarjeta con música</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Interior de la tarjeta navideña para Marta"
      className="animate-card-enter relative mx-auto w-full max-w-[1100px] px-4 space-y-8"
    >
      {/* Main Keepsake Card Spread */}
      <div className="relative overflow-hidden rounded-2xl border border-[#D8B168]/40 bg-[#FAF5EA] text-[#211A16] shadow-[0_36px_110px_rgba(0,0,0,0.75)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Page: Nordic Tree Illustration + Santa Cat Sticker */}
          <div className="relative lg:col-span-5 bg-[#12221F] p-5 sm:p-7 flex items-center justify-center overflow-hidden">
            {/* Subtle corner shimmer lights around artwork */}
            {lightMode !== 'apagadas' && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <span
                  className={`absolute left-7 top-7 h-2.5 w-2.5 rounded-full bg-[#F8D07A] shadow-[0_0_16px_5px_rgba(248,208,122,0.85)] ${
                    lightMode === 'fijas' ? '' : 'animate-bulb-a'
                  }`}
                />
                <span
                  className={`absolute right-8 top-9 h-2 w-2 rounded-full bg-[#E35D63] shadow-[0_0_14px_4px_rgba(227,93,99,0.75)] ${
                    lightMode === 'fijas' ? '' : 'animate-bulb-b'
                  }`}
                />
                <span
                  className={`absolute left-9 bottom-9 h-2 w-2 rounded-full bg-[#F8D07A] shadow-[0_0_14px_4px_rgba(248,208,122,0.75)] ${
                    lightMode === 'fijas' ? '' : 'animate-bulb-c'
                  }`}
                />
                <span
                  className={`absolute right-9 bottom-7 h-2.5 w-2.5 rounded-full bg-[#FDE49E] shadow-[0_0_16px_5px_rgba(253,228,158,0.85)] ${
                    lightMode === 'fijas' ? '' : 'animate-bulb-a'
                  }`}
                />
              </div>
            )}

            <div className="relative w-full max-w-[390px] overflow-hidden rounded-xl border border-[#D8B168]/45 bg-[#0D1917] shadow-2xl">
              {!treeImageError ? (
                <img
                  src="/src/assets/images/christmas_card_illustration_1797508341473.jpg"
                  alt="Árbol de Navidad iluminado con velas doradas y adornos junto a una ventana nevada"
                  referrerPolicy="no-referrer"
                  onError={() => setTreeImageError(true)}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex aspect-[3/4] w-full flex-col items-center justify-center bg-gradient-to-b from-[#172B27] to-[#0C1715] p-8 text-center text-[#F5E6C8]">
                  <Sparkles className="h-10 w-10 text-[#D8B168]" aria-hidden="true" />
                  <p className="mt-4 font-[var(--font-display)] text-2xl">Noche de Invierno</p>
                  <p className="mt-2 text-sm text-[#D8C7A8]">Ilustración navideña para Marta</p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#091210]/70 via-[#091210]/20 to-transparent"
              />
            </div>

            {/* Cute Santa Cat mascot tucked into bottom-right of artwork frame */}
            <div className="pointer-events-none absolute bottom-3 right-3 z-20 w-24 sm:w-28 drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)]">
              <img
                src={SANTA_CAT_SRC}
                alt="Gatito con gorro de Navidad"
                referrerPolicy="no-referrer"
                className="h-24 w-24 sm:h-28 sm:w-28 object-contain"
              />
            </div>
          </div>

          {/* Right Page: Editorial Dedication for Marta */}
          <div className="relative lg:col-span-7 flex flex-col justify-between p-7 sm:p-11 lg:p-12">
            {/* Fine gold inner border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 sm:inset-5 rounded-xl border border-[#B88B3B]/25"
            />

            {/* Floating golden sparks on wish */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-24 z-20 h-32 overflow-hidden"
            >
              {wishParticles.map((p) => (
                <span
                  key={p.id}
                  style={{
                    left: `${p.x}%`,
                    animationDelay: `${p.delay}ms`,
                    fontSize: `${p.size}px`,
                  }}
                  className="animate-wish-rise absolute bottom-0 text-[#C98E2B]"
                >
                  ✦
                </span>
              ))}
            </div>

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium tracking-[0.18em] text-[#7D5821]">
                  25 DE DICIEMBRE · CON TODO CARIÑO
                </span>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar tarjeta y volver al sobre"
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#6B5B4B] transition-colors duration-150 hover:bg-[#EFE6D4] hover:text-[#211A16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B6F28] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Cerrar sobre</span>
                </button>
              </div>

              <div className="mt-7">
                <p className="font-[var(--font-editorial)] text-xl italic text-[#7B1E26]">
                  Para alguien muy especial,
                </p>

                <h1 className="mt-2 font-[var(--font-display)] text-[clamp(2.4rem,4.2vw,3.6rem)] font-semibold leading-[1.06] tracking-tight text-[#1E1714] text-balance">
                  Feliz Navidad, Marta
                </h1>
              </div>

              <div className="mt-6 h-px w-20 bg-[#C99A45]/60" />

              <div className="mt-6 space-y-4 font-[var(--font-editorial)] text-[19px] sm:text-[20px] leading-[1.62] text-[#352B24]">
                <p>
                  Que esta Navidad llene tu hogar de calma, luces cálidas, música alegre y momentos de esos que se quedan guardados para siempre.
                </p>
                <p>
                  Ojalá estos días te traigan muchas risas, abrazos interminables y toda la magia posible para empezar el nuevo año brillando como tú sabes.
                </p>
              </div>

              {/* Interactive Wish Box */}
              <div className="mt-7 rounded-xl border border-[#C99A45]/30 bg-[#F3EBD9]/80 p-4 sm:p-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#7D5821]">
                  DESEO PARA TI {wishCount > 0 ? `· #${wishCount + 1}` : ''}
                </p>
                <p className="mt-1.5 font-[var(--font-editorial)] text-lg italic leading-snug text-[#2C231D]">
                  “{FESTIVE_WISHES[wishIndex]}”
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D8C9AE] pt-6">
              <div>
                <p className="font-[var(--font-editorial)] text-lg italic text-[#5E4E41]">
                  Con todo el cariño,
                </p>
                <p className="font-[var(--font-display)] text-lg font-semibold text-[#7B1E26]">
                  ¡Felices Fiestas, Marta!
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onTogglePartyMode}
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B1E26] cursor-pointer whitespace-nowrap shrink-0 ${
                    isPartyMode
                      ? 'border-[#7B1E26] bg-[#7B1E26]/12 text-[#7B1E26]'
                      : 'border-[#C99A45]/50 bg-[#F3EBD9] text-[#4C3924] hover:bg-[#EAE0CA]'
                  }`}
                >
                  <PartyPopper className="h-4 w-4" aria-hidden="true" />
                  <span>{isPartyMode ? 'Modo fiesta activo' : 'Activar modo fiesta'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSendWish}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#7B1E26] px-5 py-2.5 text-sm font-medium text-[#FAF5EA] shadow-sm transition-all duration-150 hover:bg-[#61151C] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B1E26] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Sparkles className="h-4 w-4 text-[#F2CD7E]" aria-hidden="true" />
                  <span>Pedir un deseo</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curated Festive Polaroids & GIFs Gallery */}
      <div className="rounded-2xl border border-[#D8B168]/25 bg-[#0C1A19]/80 p-6 sm:p-8 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#D8B168]/20 pb-4">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#DFBE7D]">
              EL RINCÓN FESTIVO DE MARTA
            </p>
            <h2 className="mt-1 font-[var(--font-display)] text-2xl sm:text-3xl font-semibold text-[#FAF5EA]">
              Postales animadas de Navidad
            </h2>
          </div>
          <p className="text-sm text-[#D6CCBA]">
            Pulsa cualquiera para verla en grande
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {POLAROID_MOMENTS.map((moment) => (
            <button
              key={moment.id}
              type="button"
              onClick={() => {
                onWishBurst();
                setSelectedMoment(moment);
              }}
              className={`group relative flex flex-col rounded-xl bg-[#FAF5EA] p-3 pb-4 text-left text-[#211A16] shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0D18A] cursor-pointer ${moment.tiltClass}`}
            >
              {/* Washi tape detail */}
              <span
                aria-hidden="true"
                className="mx-auto -mt-5 mb-2 h-3.5 w-14 rounded-[2px] bg-[#D8B168]/80 shadow-xs"
              />

              <div
                className={`overflow-hidden rounded-lg aspect-[4/4] ${
                  moment.frameBgClass ?? 'bg-[#162724]'
                }`}
              >
                <img
                  src={moment.src}
                  alt={moment.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <p className="mt-3 font-[var(--font-display)] text-base font-semibold leading-snug text-[#1E1714]">
                {moment.title}
              </p>
              <p className="mt-0.5 font-[var(--font-editorial)] text-base italic text-[#635346]">
                {moment.caption}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Polaroids */}
      {selectedMoment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedMoment.title}
          onClick={() => setSelectedMoment(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04090A]/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-card-enter relative w-full max-w-md rounded-2xl border border-[#D8B168]/45 bg-[#FAF5EA] p-4 sm:p-5 text-[#211A16] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedMoment(null)}
              aria-label="Cerrar vista ampliada"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#211A16]/85 text-[#FAF5EA] transition-colors hover:bg-[#7B1E26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B1E26] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div
              className={`overflow-hidden rounded-xl ${
                selectedMoment.frameBgClass ?? 'bg-[#111F1D]'
              }`}
            >
              <img
                src={selectedMoment.src}
                alt={selectedMoment.title}
                referrerPolicy="no-referrer"
                className="max-h-[62vh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 px-1">
              <div>
                <h3 className="font-[var(--font-display)] text-xl font-semibold text-[#1E1714]">
                  {selectedMoment.title}
                </h3>
                <p className="font-[var(--font-editorial)] text-lg italic text-[#5C4C3F]">
                  {selectedMoment.caption}
                </p>
              </div>
              <img
                src={SANTA_CAT_SRC}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="h-12 w-12 shrink-0 object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
