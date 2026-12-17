import { useEffect, useMemo, useState } from 'react';
import { Lightbulb, Music, Pause, Play, SkipForward, Snowflake, Sparkles, Volume2 } from 'lucide-react';
import { CAROL_TRACKS, musicEngine, type CarolId } from './audio/christmasMusic';
import { ChristmasCard } from './components/ChristmasCard';
import { FlyingSanta } from './components/FlyingSanta';
import { SnowCanvas, type SnowMode } from './components/SnowCanvas';
import { TwinklingLights, type LightMode } from './components/TwinklingLights';

export default function App() {
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [trackId, setTrackId] = useState<CarolId>('sleigh-indian-remix');
  const [volume, setVolume] = useState(0.72);
  const [snowMode, setSnowMode] = useState<SnowMode>('suave');
  const [lightMode, setLightMode] = useState<LightMode>('parpadeo');
  const [isPartyMode, setIsPartyMode] = useState(false);
  const [isSantaFlying, setIsSantaFlying] = useState(true);

  useEffect(() => {
    return () => {
      musicEngine.pause();
    };
  }, []);

  const backgroundStars = useMemo(
    () =>
      Array.from({ length: 24 }, (_, idx) => ({
        id: idx,
        left: `${(idx * 37 + 7) % 96}%`,
        top: `${(idx * 23 + 11) % 62}%`,
        delay: `${(idx % 6) * 0.6}s`,
        size: idx % 3 === 0 ? 'text-xs' : 'text-[9px]',
      })),
    []
  );

  const handleOpenCard = () => {
    musicEngine.playSealOpenChime();
    setIsCardOpen(true);
    if (!isMusicPlaying) {
      musicEngine.setTrack(trackId);
      musicEngine.setVolume(volume);
      musicEngine.start();
      setIsMusicPlaying(true);
    }
  };

  const handleCloseCard = () => {
    setIsCardOpen(false);
  };

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      musicEngine.pause();
      setIsMusicPlaying(false);
    } else {
      musicEngine.setTrack(trackId);
      musicEngine.setVolume(volume);
      musicEngine.start();
      setIsMusicPlaying(true);
    }
  };

  const handleTrackChange = (newTrack: CarolId) => {
    setTrackId(newTrack);
    musicEngine.setTrack(newTrack);
    if (!isMusicPlaying) {
      musicEngine.setVolume(volume);
      musicEngine.start();
      setIsMusicPlaying(true);
    }
  };

  const handleNextTrack = () => {
    const currentIdx = CAROL_TRACKS.findIndex((t) => t.id === trackId);
    const nextTrack = CAROL_TRACKS[(currentIdx + 1) % CAROL_TRACKS.length];
    handleTrackChange(nextTrack.id);
  };

  const handleVolumeChange = (nextVolume: number) => {
    setVolume(nextVolume);
    musicEngine.setVolume(nextVolume);
  };

  const handleTogglePartyMode = () => {
    setIsPartyMode((prev) => {
      const next = !prev;
      if (next) {
        setLightMode('fiesta');
        setSnowMode('intensa');
        setTrackId('sleigh-indian-remix');
        musicEngine.setTrack('sleigh-indian-remix');
        if (!isMusicPlaying) {
          musicEngine.setVolume(volume);
          musicEngine.start();
          setIsMusicPlaying(true);
        }
      } else {
        setLightMode('parpadeo');
        setSnowMode('suave');
      }
      return next;
    });
  };

  const cycleSnowMode = () => {
    setSnowMode((prev) =>
      prev === 'suave' ? 'intensa' : prev === 'intensa' ? 'pausa' : 'suave'
    );
  };

  const cycleLightMode = () => {
    setLightMode((prev) =>
      prev === 'parpadeo'
        ? 'fiesta'
        : prev === 'fiesta'
          ? 'fijas'
          : prev === 'fijas'
            ? 'apagadas'
            : 'parpadeo'
    );
  };

  const snowLabel: Record<SnowMode, string> = {
    suave: 'Nieve: Suave',
    intensa: 'Nieve: Intensa',
    pausa: 'Nieve: Pausa',
  };

  const lightLabel: Record<LightMode, string> = {
    parpadeo: 'Luces: Parpadeo',
    fiesta: 'Luces: Colores',
    fijas: 'Luces: Fijas',
    apagadas: 'Luces: Apagadas',
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#071112] text-[#F7F1E5] flex flex-col">
      {/* Subtle atmospheric winter night gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(24,62,55,0.6)_0%,_rgba(7,17,18,0.96)_62%,_#040A0B_100%)]"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 bottom-0 h-64 transition-opacity duration-500 ${
          isPartyMode
            ? 'bg-[radial-gradient(ellipse_at_bottom,_rgba(178,42,54,0.35)_0%,_transparent_72%)]'
            : 'bg-[radial-gradient(ellipse_at_bottom,_rgba(123,30,38,0.22)_0%,_transparent_70%)]'
        }`}
      />

      {/* Twinkling background winter stars */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        {backgroundStars.map((star) => (
          <span
            key={star.id}
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
            }}
            className={`animate-star-shimmer absolute text-[#F7DEA4]/55 ${star.size}`}
          >
            ✦
          </span>
        ))}
      </div>

      {/* Twinkling fairy lights across the top */}
      <TwinklingLights mode={lightMode} />

      {/* Falling snow canvas */}
      <SnowCanvas mode={snowMode} />

      {/* Flying Santa sleigh looping around the card */}
      <FlyingSanta enabled={isSantaFlying} />

      {/* Main focal stage */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center pt-20 pb-28 sm:pt-24 sm:pb-24">
        <ChristmasCard
          isOpen={isCardOpen}
          onOpen={handleOpenCard}
          onClose={handleCloseCard}
          onWishBurst={() => musicEngine.playWishChime()}
          onTogglePartyMode={handleTogglePartyMode}
          isPartyMode={isPartyMode}
          lightMode={lightMode}
        />
      </main>

      {/* Clean ambient controls bar */}
      <footer className="relative z-30 mx-auto mb-5 w-full max-w-[980px] px-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D8B168]/25 bg-[#0C1918]/88 px-4 py-3 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.48)]">
          {/* Music play/pause & track selector */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleToggleMusic}
              aria-label={isMusicPlaying ? 'Pausar música navideña' : 'Reproducir música navideña'}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C99A45] px-3.5 py-2 text-xs font-semibold text-[#1A1105] transition-colors duration-150 hover:bg-[#DFB25D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0D18A] cursor-pointer whitespace-nowrap shrink-0"
            >
              {isMusicPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isMusicPlaying ? 'Pausar música' : 'Escuchar música'}</span>
              {isMusicPlaying && (
                <span aria-hidden="true" className="ml-0.5 flex h-3 items-end gap-[2px]">
                  <span className="animate-eq-1 h-full w-[2px] rounded-full bg-[#1A1105]" />
                  <span className="animate-eq-2 h-full w-[2px] rounded-full bg-[#1A1105]" />
                  <span className="animate-eq-3 h-full w-[2px] rounded-full bg-[#1A1105]" />
                </span>
              )}
            </button>

            <div className="flex items-center gap-1.5 rounded-lg border border-[#D8B168]/25 bg-[#122422] px-2.5 py-1.5">
              <Music className="h-3.5 w-3.5 text-[#D8B168]" aria-hidden="true" />
              <label htmlFor="carol-select" className="sr-only">
                Seleccionar canción navideña
              </label>
              <select
                id="carol-select"
                value={trackId}
                onChange={(e) => handleTrackChange(e.target.value as CarolId)}
                className="bg-transparent text-xs font-medium text-[#F5ECDC] focus:outline-none cursor-pointer"
              >
                {CAROL_TRACKS.map((track) => (
                  <option key={track.id} value={track.id} className="bg-[#0F1E1C] text-[#F5ECDC]">
                    {track.title}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleNextTrack}
              aria-label="Cambiar a la siguiente canción"
              title="Siguiente canción"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8B168]/25 bg-[#122422] text-[#F5ECDC] transition-colors duration-150 hover:border-[#D8B168]/50 hover:bg-[#19302E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0D18A] cursor-pointer shrink-0"
            >
              <SkipForward className="h-3.5 w-3.5 text-[#D8B168]" aria-hidden="true" />
            </button>

            <div className="hidden sm:flex items-center gap-2 px-1">
              <Volume2 className="h-3.5 w-3.5 text-[#D8B168]/80" aria-hidden="true" />
              <label htmlFor="volume-slider" className="sr-only">
                Volumen de la música
              </label>
              <input
                id="volume-slider"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="h-1.5 w-20 accent-[#C99A45] cursor-pointer"
              />
            </div>
          </div>

          {/* Snow, Santa & Twinkling lights toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsSantaFlying((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8B168]/25 bg-[#122422] px-3 py-2 text-xs font-medium text-[#F5ECDC] transition-colors duration-150 hover:border-[#D8B168]/50 hover:bg-[#19302E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0D18A] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#F6C667]" aria-hidden="true" />
              <span>{isSantaFlying ? 'Trineo: Sí' : 'Trineo: No'}</span>
            </button>

            <button
              type="button"
              onClick={cycleLightMode}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8B168]/25 bg-[#122422] px-3 py-2 text-xs font-medium text-[#F5ECDC] transition-colors duration-150 hover:border-[#D8B168]/50 hover:bg-[#19302E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0D18A] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Lightbulb className="h-3.5 w-3.5 text-[#F6C667]" aria-hidden="true" />
              <span>{lightLabel[lightMode]}</span>
            </button>

            <button
              type="button"
              onClick={cycleSnowMode}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8B168]/25 bg-[#122422] px-3 py-2 text-xs font-medium text-[#F5ECDC] transition-colors duration-150 hover:border-[#D8B168]/50 hover:bg-[#19302E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0D18A] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Snowflake className="h-3.5 w-3.5 text-[#CFE4EE]" aria-hidden="true" />
              <span>{snowLabel[snowMode]}</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
