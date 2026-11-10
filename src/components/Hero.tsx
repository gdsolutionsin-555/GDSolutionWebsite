import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Camera,
  Check,
  Code,
  Headset,
  LifeBuoy,
  Play,
  Server,
  Sparkles,
} from 'lucide-react';

type HeroSlide = {
  image: string;
  alt: string;
  /** Service name shown in the caption. */
  label: string;
  caption: string;
  icon: typeof Server;
};

/**
 * Slides follow GD Solutions' priority order:
 * IT Infrastructure -> IT Services -> AI Automation -> Audio-Video -> Website Design & SEO.
 * Add, remove or reorder pictures here; files live in /public/hero.
 */
const SLIDES: HeroSlide[] = [
  {
    image: '/hero/infra-network-rack.webp',
    alt: 'Network switches in a server rack with organised fibre and patch cabling',
    label: 'IT Infrastructure',
    caption: 'Network racks, switching and structured cabling done right.',
    icon: Server,
  },
  {
    image: '/hero/infra-engineer.webp',
    alt: 'Engineer installing networking equipment in a server rack',
    label: 'IT Infrastructure',
    caption: 'Professional installation, testing and maintenance.',
    icon: Server,
  },
  {
    image: '/hero/infra-cabling.webp',
    alt: 'Close-up of patch cables connected in a network rack',
    label: 'IT Infrastructure',
    caption: 'LAN and fibre-optic cabling for dependable connectivity.',
    icon: Server,
  },
  {
    image: '/hero/it-services.webp',
    alt: 'Colleagues working at computers in a modern office',
    label: 'IT Services',
    caption: 'IT support and AMC that keep your team productive.',
    icon: LifeBuoy,
  },
  {
    image: '/hero/cctv.webp',
    alt: 'Security cameras mounted on a pole against a clear sky',
    label: 'CCTV & Security',
    caption: 'CCTV installation with annual maintenance support.',
    icon: Camera,
  },
  {
    image: '/hero/ai-robot.webp',
    alt: 'A friendly white robot against a blue network background',
    label: 'AI Automation',
    caption: 'Automation and voice bots that take on repetitive work.',
    icon: Bot,
  },
  {
    image: '/hero/ai-network.webp',
    alt: 'A robotic hand reaching toward a glowing network of connected nodes',
    label: 'AI Automation',
    caption: 'AI workflows connected to the tools you already use.',
    icon: Bot,
  },
  {
    image: '/hero/av-conference.webp',
    alt: 'Conference table with microphones and touchscreen displays',
    label: 'Audio-Video Solutions',
    caption: 'Conferencing systems, headsets and IP telephony.',
    icon: Headset,
  },
  {
    image: '/hero/av-meeting-room.webp',
    alt: 'Meeting room with a video display and conference table',
    label: 'Audio-Video Solutions',
    caption: 'Meeting rooms set up for clear video and sound.',
    icon: Headset,
  },
  {
    image: '/hero/av-boardroom.webp',
    alt: 'Boardroom with a projection screen and a long meeting table',
    label: 'Audio-Video Solutions',
    caption: 'Boardrooms ready for collaboration.',
    icon: Headset,
  },
  {
    image: '/hero/web-code.webp',
    alt: 'Website code on a dark screen',
    label: 'Website Design & SEO',
    caption: 'Fast, responsive websites built with clean code.',
    icon: Code,
  },
  {
    image: '/hero/seo-analytics.webp',
    alt: 'Analytics charts and a phone showing performance numbers',
    label: 'Website Design & SEO',
    caption: 'SEO and digital marketing that improve visibility and traffic.',
    icon: Code,
  },
];

const FEATURES = ['IT Infrastructure & Services', 'AI Automation Ready', 'Audio-Video Solutions'];

const AUTOPLAY_MS = 6000;

const ROTATING_HEADLINES = [
  'Grow Your Business.',
  'Work Smarter.',
  'Automate Processes.',
  'Connect Everything.',
  'Scale with Confidence.',
];

export default function Hero() {
  const n = SLIDES.length;
  const [current, setCurrent] = useState(0);
  // Only mount a picture once it is current or next, so the page doesn't download all 12 at once.
  const [mounted, setMounted] = useState<Set<number>>(() => new Set([0, 1]));
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [typedHeadline, setTypedHeadline] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const goTo = useCallback((i: number) => setCurrent(((i % n) + n) % n), [n]);

  // Typewriter headline: type, pause, erase, then move to the next phrase.
  useEffect(() => {
    if (reducedMotion) {
      setTypedHeadline(ROTATING_HEADLINES[0]);
      return;
    }

    const phrase = ROTATING_HEADLINES[headlineIndex];
    const isComplete = typedHeadline === phrase;
    const isEmpty = typedHeadline.length === 0;

    const delay = isDeleting ? 38 : isComplete ? 1500 : 78;

    const timer = window.setTimeout(() => {
      if (isDeleting) {
        setTypedHeadline((value) => value.slice(0, -1));
        if (typedHeadline.length <= 1) {
          setIsDeleting(false);
          setHeadlineIndex((index) => (index + 1) % ROTATING_HEADLINES.length);
        }
      } else if (!isComplete) {
        setTypedHeadline(phrase.slice(0, typedHeadline.length + 1));
      } else {
        setIsDeleting(true);
      }
    }, isEmpty && !isDeleting ? 180 : delay);

    return () => window.clearTimeout(timer);
  }, [headlineIndex, typedHeadline, isDeleting, reducedMotion]);

  useEffect(() => {
    setMounted((prev) => {
      const next = new Set(prev);
      next.add(current);
      next.add((current + 1) % n);
      return next.size === prev.size ? prev : next;
    });
  }, [current, n]);

  // Auto-advance. Keyed on `current` so a manual click restarts the timer.
  useEffect(() => {
    if (reducedMotion) return;
    const t = setTimeout(() => goTo(current + 1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [current, reducedMotion, goTo]);

  const slide = SLIDES[current];
  const SlideIcon = slide.icon;

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="GD Solutions services"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-ink-950 pt-36 pb-40 sm:pb-36 lg:pt-40"
    >
      {/* Full-page background pictures (crossfade) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {SLIDES.map((s, i) =>
          mounted.has(i) ? (
            <img
              key={s.image}
              src={s.image}
              alt=""
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ease-in-out ${
                i === current ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : null,
        )}
      </div>

      {/* Light neutral shading only (no colour tint): a soft fade behind the text on the left,
          a gentle shade at the bottom for the controls. The right side of every picture stays clear. */}
      <div className="pointer-events-none absolute inset-0 bg-black/25 lg:bg-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.38)_35%,rgba(0,0,0,0.08)_62%,rgba(0,0,0,0)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/50 to-transparent" />

      <div className="container-px relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <div className="reveal inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-brand-300" />
            IT, AI &amp; Digital Solutions for Indian Businesses
          </div>

          <h1 className="reveal mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-6xl xl:text-[4rem]">
            IT, AI &amp; Communication Solutions That{' '}
            <span className="relative inline-block min-w-[10ch] whitespace-nowrap text-brand-400">
              <span aria-hidden="true">{typedHeadline}</span>
              <span className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-1 bg-brand-400 motion-safe:animate-pulse" aria-hidden="true" />
              <span className="sr-only">Grow Your Business.</span>
              <svg
                className="absolute -bottom-2 left-0 w-full text-brand-500"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M2 9C60 3 140 3 298 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-white/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.5)]">
            From IT infrastructure and IT services to AI automation, audio-video solutions, website
            design and SEO, we help Indian businesses build, automate and secure their technology.
          </p>

          <div className="reveal mt-8 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-primary">
              Get a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#portfolio" className="btn-ghost-light">
              <Play className="h-3.5 w-3.5" />
              View Our Work
            </a>
          </div>

          <ul className="reveal mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-ink-100">
                <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-brand-500/25">
                  <Check className="h-2.5 w-2.5 text-brand-300" />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar: current service caption + carousel controls */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="container-px mx-auto flex max-w-7xl flex-col gap-5 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div
            key={current}
            className="animate-fade-in flex max-w-md items-center gap-3 rounded-2xl border border-white/20 bg-black/40 p-3 pr-5 backdrop-blur-md"
          >
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand-500/20 text-brand-300 ring-1 ring-brand-300/25">
              <SlideIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-300">{slide.label}</p>
              <p className="mt-0.5 text-sm font-medium leading-snug text-white">{slide.caption}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => goTo(current - 1)}
              aria-label="Previous picture"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition hover:bg-brand-600"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose picture">
              {SLIDES.map((s, i) => (
                <button
                  key={s.image}
                  type="button"
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`${s.label}: picture ${i + 1} of ${n}`}
                  onClick={() => goTo(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === current ? 'w-7 bg-brand-400' : 'w-1.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => goTo(current + 1)}
              aria-label="Next picture"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition hover:bg-brand-600"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
