import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, Maximize2, Pause, Play } from 'lucide-react';
import { HERO_LOOKS } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenCompCard: () => void;
  onInspectPhoto: (photoId: string) => void;
}


const PORTFOLIO_METRICS = [
  {
    value: 'FASHION',
    label: 'Editorial',
    detail: 'Style · Expression · Identity',
  },
  {
    value: 'BEAUTY',
    label: 'Portraits',
    detail: 'Elegance · Confidence · Grace',
  },
  {
    value: 'CULTURE',
    label: 'Tradition',
    detail: 'Timeless Indian Aesthetics',
  },
  {
    value: 'VISION',
    label: 'Creativity',
    detail: 'Art · Fashion · Storytelling',
  },
];


export default function HeroSection({ onOpenCompCard, onInspectPhoto }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Pointer-reactive 3D editorial depth (compositor transform only)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20, mass: 0.5 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);
  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_LOOKS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPlaying, prefersReducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const currentLook = HERO_LOOKS[activeIndex];

  return (
    <section id="top" className="border-b border-zinc-800/80 bg-[#070709]">
      <div className="mx-auto max-w-[1440px] px-6 py-10 lg:px-12 lg:py-16">
        {/* Split-Screen Hero: equal-height columns via items-stretch */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & Dominant Focal CTA */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-6">
            <div className="space-y-6">
              <p className="text-xs font-medium tracking-wide text-zinc-400">
                <span>Tamil Nadu</span>
                <span aria-hidden="true" className="mx-2 text-zinc-600">
                  ·
                </span>
                <span>India</span>
                <span aria-hidden="true" className="mx-2 text-zinc-600">
                  ·
                </span>
                <span>Editorial Model &amp; Screen Actress</span>
              </p>

              <h1
                className="font-serif font-normal leading-[1.03] tracking-tight text-zinc-50 [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.75rem, 4.8vw, 4.5rem)' }}
              >
                Editorial Poise &amp; Screen Presence
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-zinc-300">
               Roshini represents the evolving spirit of contemporary Indian fashion, blending timeless elegance with modern style.
                Based in Tamil Nadu, she brings confidence, expressive presence, and a distinctive personality to fashion editorials,
                 commercial campaigns, and creative visual storytelling.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href="#gallery"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E11D48] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#BE123C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Explore Photo Gallery</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenCompCard}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-zinc-700/80 bg-[#111114] px-5 py-3 text-sm font-medium text-zinc-200 transition-colors duration-150 hover:border-zinc-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                >
                  Open Model Comp Card
                </button>
              </div>
            </div>

            {/* Quiet Editorial Signature Note */}
            <div className="mt-10 border-t border-zinc-800/80 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-400">
                <span>
                  Current Season <span aria-hidden="true">·</span>Model & Brand Collaboration Enquiries
                </span>
                <a
                  href="#gallery"
                  className="font-medium text-zinc-200 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-white hover:decoration-[#E11D48]"
                >
                  Discover Roshini's Portfolio
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Section Model Animation Stage */}
          <div className="lg:col-span-6">
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="relative h-full min-h-[480px] lg:min-h-[600px] overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#111114]"
              style={{ perspective: '1200px' }}
            >
              {/* Animated 3D Tilt & Ken-Burns Lookbook Frame */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotateX,
                        rotateY,
                        transformStyle: 'preserve-3d',
                      }
                }
                className="relative h-full w-full"
              >
                <AnimatePresence mode="sync" initial={false}>
                  <motion.div
                    key={currentLook.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0.15 : 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    {!imageErrors[currentLook.id] ? (
                      <motion.div
                        style={
                          prefersReducedMotion
                            ? undefined
                            : {
                                x: parallaxX,
                                y: parallaxY,
                              }
                        }
                        initial={prefersReducedMotion ? false : { scale: 1.07 }}
                        animate={
                          prefersReducedMotion || !isPlaying
                            ? { scale: 1.02 }
                            : { scale: 1.0 }
                        }
                        transition={{ duration: 6.2, ease: 'easeOut' }}
                        className="h-full w-full"
                      >
                        <img
                          src={currentLook.imageSrc}
                          alt={`${currentLook.title} — ${currentLook.credit}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImageErrors((prev) => ({ ...prev, [currentLook.id]: true }))
                          }
                          className={`h-full w-full object-cover ${currentLook.objectPosition}`}
                        />
                      </motion.div>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-[#141418] to-zinc-950 p-8 text-center">
                        <span className="font-serif text-2xl text-zinc-200">{currentLook.title}</span>
                        <span className="mt-2 text-xs text-zinc-400">{currentLook.credit}</span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Subtle Editorial Aperture Corner Framing Lines */}
                {/* <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 z-10"
                >
                  <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-white/35" />
                  <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-white/35" />
                  <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-white/35" />
                  <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-white/35" />
                </div> */}

                {/* Top-Right Frame Inspect Trigger */}
                <button
                  type="button"
                  onClick={() => onInspectPhoto(currentLook.photoId)}
                  aria-label={`Inspect ${currentLook.title} in fullscreen gallery`}
                  className="absolute top-6 right-6 z-20 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/50 text-zinc-100 backdrop-blur-sm transition-colors duration-150 hover:border-white/50 hover:bg-black/75 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>

                {/* Measured Contrast Scrim & Animated Lookbook Controls */}
                <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-6 pt-20">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="space-y-1">
                      <p className="font-mono text-xs text-zinc-300 tabular-nums">
                        {currentLook.indexLabel} <span aria-hidden="true">/</span> 0{HERO_LOOKS.length}{' '}
                        <span aria-hidden="true" className="mx-1.5 text-zinc-500">
                          ·
                        </span>{' '}
                        {currentLook.lensNote}
                      </p>
                      <h2 className="font-serif text-2xl font-normal text-white">
                        {currentLook.title}
                      </h2>
                      <p className="text-xs text-zinc-300">{currentLook.credit}</p>
                    </div>

                    {/* Look Switcher & Reel Play/Pause */}
                    <div className="flex items-center gap-2 shrink-0">
                      <div
                        role="tablist"
                        aria-label="Hero lookbook frames"
                        className="flex items-center gap-1 rounded-lg border border-white/15 bg-black/50 p-1 backdrop-blur-sm"
                      >
                        {HERO_LOOKS.map((look, idx) => {
                          const selected = idx === activeIndex;
                          return (
                            <button
                              key={look.id}
                              role="tab"
                              type="button"
                              aria-selected={selected}
                              aria-label={`Show look ${look.indexLabel}: ${look.title}`}
                              onClick={() => setActiveIndex(idx)}
                              className={`relative min-h-[36px] min-w-[36px] rounded-md px-2.5 py-1 font-mono text-xs tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                                selected
                                  ? 'bg-[#E11D48] text-white'
                                  : 'text-zinc-300 hover:bg-white/10 hover:text-white'
                              }`}
                            >
                              {look.indexLabel}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsPlaying((prev) => !prev)}
                        aria-label={isPlaying ? 'Pause hero lookbook animation' : 'Play hero lookbook animation'}
                        className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-lg border border-white/15 bg-black/50 text-zinc-100 backdrop-blur-sm transition-colors duration-150 hover:border-white/40 hover:bg-black/75 cursor-pointer"
                      >
                        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Smooth Progress Hairline for Active Frame */}
                  <div className="mt-4 grid grid-cols-3 gap-2" aria-hidden="true">
                    {HERO_LOOKS.map((look, idx) => (
                      <div
                        key={look.id}
                        className="h-[2px] overflow-hidden rounded-full bg-white/20"
                      >
                        {idx === activeIndex && (
                          <motion.div
                            key={`${look.id}-${isPlaying}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: isPlaying && !prefersReducedMotion ? 1 : 1 }}
                            transition={{
                              duration: isPlaying && !prefersReducedMotion ? 5.5 : 0.2,
                              ease: 'linear',
                            }}
                            style={{ transformOrigin: 'left center' }}
                            className="h-full w-full bg-[#E11D48]"
                          />
                        )}
                        {idx < activeIndex && <div className="h-full w-full bg-white/70" />}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Metrics Row Below Hero Split */}
        <div className="mt-10 grid grid-cols-2 border-t border-zinc-800/80 pt-8 sm:grid-cols-4">
          {PORTFOLIO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-2 ${
                idx > 0 ? 'sm:border-l sm:border-zinc-800/80 sm:pl-6' : ''
              } pr-4`}
            >
              <div className="font-mono text-2xl font-medium tracking-tight text-zinc-50 tabular-nums lg:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-medium text-zinc-200">{metric.label}</div>
              <div className="mt-0.5 text-xs text-zinc-400">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
