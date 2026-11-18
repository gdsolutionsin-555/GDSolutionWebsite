import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Camera,
  CheckCircle2,
  ChevronDown,
  Code,
  Headset,
  LifeBuoy,
  Mail,
  Search,
  Server,
} from 'lucide-react';

type Service = {
  num: string;
  icon: typeof Code;
  title: string;
  subtitle?: string;
  /** Keep this brief: one or two sentences. */
  desc: string;
  points: string[];
  /** Picture files live in /public/hero. Swap any of them for your own photo. */
  image: string;
  alt: string;
};

/** Order of priority: IT Infrastructure, IT Services, AI Automation, Audio-Video, then Website & SEO. */
const SERVICES: Service[] = [
  {
    num: '01',
    icon: Server,
    title: 'IT Infrastructure Projects',
    desc: 'Reliable networks built to last, from cabling and racks to professional installation and ongoing support.',
    points: [
      'LAN & structured cabling',
      'Fibre-optic cabling',
      'Network racks & infrastructure',
      'Installation, testing & maintenance',
    ],
    image: '/hero/infra-network-rack.webp',
    alt: 'Network switches in a server rack with organised fibre and patch cabling',
  },
  {
    num: '02',
    icon: LifeBuoy,
    title: 'IT Support and AMC',
    desc: 'IT services that keep your systems running smoothly, with ongoing support and annual maintenance contracts.',
    points: ['Ongoing IT support', 'Annual maintenance contracts (AMC)', 'Systems kept running smoothly'],
    image: '/hero/it-services.webp',
    alt: 'Colleagues working at computers in a modern office',
  },
  {
    num: '03',
    icon: Bot,
    title: 'AI Automation and Voice Bots',
    desc: 'Smart automation and voice assistants that take on repetitive work and customer queries.',
    points: [
      'Workflow automation',
      'WhatsApp assistants and the Lucky AI voice bot',
      'Document and data processing',
      'CRM and ticketing integrations',
    ],
    image: '/hero/ai-robot.webp',
    alt: 'A friendly white robot against a blue network background',
  },
  {
    num: '04',
    icon: Headset,
    title: 'Connect. Communicate. Collaborate',
    subtitle: 'Professional Audio-Video & Unified Communication Solutions',
    desc: 'Reliable conferencing systems and IP telephony for modern workplaces, plus professional headsets for offices, contact centres and remote teams.',
    points: [
      'Conferencing systems',
      'IP telephony',
      'Wired, wireless, USB and Bluetooth headsets',
      'Noise-cancelling audio devices',
    ],
    image: '/hero/av-conference.webp',
    alt: 'Conference table with microphones and touchscreen displays',
  },
  {
    num: '05',
    icon: Camera,
    title: 'CCTV Installation and AMC Support',
    desc: 'Professional CCTV setup with annual maintenance support to keep your premises secure.',
    points: ['Smart CCTV and IP camera setups', 'Remote premise monitoring', 'Access control integration'],
    image: '/hero/cctv.webp',
    alt: 'Security cameras mounted on a pole against a clear sky',
  },
  {
    num: '06',
    icon: Mail,
    title: 'Hosting and Business Email',
    desc: 'Reliable hosting plus professional business email, set up and maintained for you.',
    points: ['Domain registration', 'Secure web hosting', 'Business email (name@company.com)', 'Server maintenance'],
    image: '/hero/infra-cabling.webp',
    alt: 'Patch cables connected in a network rack',
  },
  {
    num: '07',
    icon: Code,
    title: 'Website Design and Development',
    desc: 'Modern, responsive, conversion-focused websites for businesses of every size.',
    points: ['Responsive, mobile-first design', 'E-commerce stores and custom web apps', 'Website redesign'],
    image: '/hero/web-code.webp',
    alt: 'Website code on a dark screen',
  },
  {
    num: '08',
    icon: Search,
    title: 'SEO and Digital Marketing',
    desc: 'Strategies designed to improve visibility, traffic and online presence.',
    points: ['More visibility and traffic', 'A stronger online presence', 'Basic SEO included with every website'],
    image: '/hero/seo-analytics.webp',
    alt: 'Analytics charts and a phone showing performance numbers',
  },
];

// Cards pin below the fixed navbar and stack with a small offset, like a deck.
const STICKY_TOP = 104; // px from the top of the screen
const STICKY_STEP = 14; // px each following card sits lower

export default function Services() {
  const wrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  // As the next card slides over a pinned card, shrink and dim the one underneath (--p goes 0 -> 1).
  useEffect(() => {
    if (reduceMotion) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    let raf = 0;

    const update = () => {
      raf = 0;
      const wraps = wrapRefs.current;
      for (let i = 0; i < wraps.length - 1; i++) {
        const el = wraps[i];
        const next = wraps[i + 1];
        if (!el || !next) continue;
        if (!desktop.matches) {
          el.style.setProperty('--p', '0');
          continue;
        }
        const height = el.offsetHeight;
        const top = STICKY_TOP + i * STICKY_STEP;
        const nextTop = STICKY_TOP + (i + 1) * STICKY_STEP;
        const t = next.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, (top + height - t) / (height - (nextTop - top))));
        el.style.setProperty('--p', p.toFixed(3));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduceMotion]);

  return (
    <section id="services" className="relative bg-white py-20 lg:py-28">
      <div className="container-px mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="reveal max-w-3xl">
          <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />
            What We Do
          </div>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl lg:leading-[1.08]">
            Technology Solutions to Build, Automate &amp;{' '}
            <span className="text-brand-600">Secure Your Business</span>
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-500">
            From IT infrastructure and IT services to AI automation, audio-video solutions, website design
            and SEO, we cover the technology your business needs to grow.
          </p>

          <div className="mt-8 hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink-400 lg:flex">
            Scroll to explore
            <ChevronDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" />
          </div>
        </div>

        {/* Scroll-stacking service cards */}
        <div className="mt-12 lg:mt-16">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            const imageRight = i % 2 === 0;
            return (
              <div
                key={s.num}
                ref={(el) => {
                  wrapRefs.current[i] = el;
                }}
                className="mb-6 lg:sticky lg:mb-16"
                style={{ top: `${STICKY_TOP + i * STICKY_STEP}px`, zIndex: i + 1 }}
              >
                <article
                  className="group relative grid origin-top overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.10)] will-change-transform lg:min-h-[440px] lg:grid-cols-2"
                  // --p (0 to 1) is set by the scroll handler above; it stays 0 on phones, so nothing shrinks there.
                  style={{ transform: 'scale(calc(1 - var(--p, 0) * 0.05))' }}
                >
                  {/* Description side */}
                  <div
                    className={`flex flex-col justify-center p-7 sm:p-9 lg:p-12 ${
                      imageRight ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-5xl font-extrabold leading-none tracking-tight text-ink-100 lg:text-6xl">
                        {s.num}
                      </span>
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-3xl">
                      {s.title}
                    </h3>
                    {s.subtitle && <p className="mt-1.5 text-sm font-semibold text-brand-600">{s.subtitle}</p>}
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-500">{s.desc}</p>

                    <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5 text-sm leading-snug text-ink-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                          {p}
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#contact"
                      className="group/link mt-8 inline-flex w-fit items-center gap-2 text-sm font-bold text-brand-600 transition-colors hover:text-brand-700"
                    >
                      Get a free consultation
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-brand-200 bg-brand-50 transition-all duration-300 group-hover/link:border-brand-600 group-hover/link:bg-brand-600 group-hover/link:text-white">
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5" />
                      </span>
                    </a>
                  </div>

                  {/* Picture side */}
                  <div
                    className={`relative order-first min-h-[240px] overflow-hidden bg-ink-100 sm:min-h-[300px] lg:order-none lg:min-h-0 ${
                      imageRight ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <img
                      src={s.image}
                      alt={s.alt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 rounded-full bg-black/45 px-3 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
                      {s.num} / {String(SERVICES.length).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Dims the card while the next one slides over it */}
                  <div
                    className="pointer-events-none absolute inset-0 hidden bg-ink-950 lg:block"
                    style={{ opacity: 'calc(var(--p, 0) * 0.35)' }}
                    aria-hidden="true"
                  />
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
