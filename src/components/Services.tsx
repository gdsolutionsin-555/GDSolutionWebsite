import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Camera,
  ChevronDown,
  Code,
  Headset,
  LifeBuoy,
  Mail,
  Search,
  Server,
} from 'lucide-react';

type Theme = {
  /** Gradient behind the picture (right side). */
  panel: string;
  /** Very light tint behind the text (left side). */
  tint: string;
  /** Colour of the second heading line, the small label and the link. */
  accent: string;
  /** Number badge: border, background and text colour. */
  badge: string;
};

type Service = {
  num: string;
  icon: typeof Code;
  titleTop: string;
  titleAccent: string;
  subtitle?: string;
  /** Small uppercase label above the heading. */
  kicker: string;
  /** Keep this brief: one or two sentences. */
  desc: string;
  /** Shown as small pills under the description. */
  points: string[];
  /** Picture files live in /public/hero. Swap any of them for your own photo. */
  image: string;
  alt: string;
  theme: Theme;
};

/** Order of priority: IT Infrastructure, IT Services, AI Automation, Audio-Video, then Website & SEO. */
const SERVICES: Service[] = [
  {
    num: '01',
    icon: Server,
    titleTop: 'IT',
    titleAccent: 'Infrastructure',
    kicker: 'Networks • Cabling • Racks',
    desc: 'Reliable networks built to last, from cabling and racks to professional installation, testing and ongoing support.',
    points: ['LAN & Structured Cabling', 'Fibre-Optic Cabling', 'Network Racks & Infrastructure', 'Installation, Testing & Maintenance'],
    image: '/hero/infra-network-rack.webp',
    alt: 'Network switches in a server rack with organised fibre and patch cabling',
    theme: {
      panel: 'linear-gradient(135deg,#043c33 0%,#065f4b 55%,#0b7a5f 100%)',
      tint: '#f6fbf8',
      accent: 'text-emerald-600',
      badge: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    },
  },
  {
    num: '02',
    icon: LifeBuoy,
    titleTop: 'IT Support',
    titleAccent: '& AMC',
    kicker: 'Support • Maintenance • AMC',
    desc: 'IT services that keep your systems running smoothly, with ongoing support and annual maintenance contracts.',
    points: ['Ongoing IT Support', 'Annual Maintenance Contracts', 'Systems Kept Running Smoothly'],
    image: '/hero/it-services.webp',
    alt: 'Colleagues working at computers in a modern office',
    theme: {
      panel: 'linear-gradient(135deg,#0b2a4a 0%,#134672 55%,#1a5a94 100%)',
      tint: '#f6faff',
      accent: 'text-blue-600',
      badge: 'border-blue-200 bg-blue-50 text-blue-700',
    },
  },
  {
    num: '03',
    icon: Bot,
    titleTop: 'AI Automation',
    titleAccent: '& Voice Bots',
    kicker: 'AI • Automation • Voice',
    desc: 'Smart automation and voice assistants that take on repetitive work and handle customer queries around the clock.',
    points: ['Workflow Automation', 'WhatsApp Assistants', 'Lucky AI Voice Bot', 'Document & Data Processing', 'CRM & Ticketing Integrations'],
    image: '/hero/ai-robot.webp',
    alt: 'A friendly white robot against a blue network background',
    theme: {
      panel: 'linear-gradient(135deg,#2a1856 0%,#3b2183 55%,#5b34b5 100%)',
      tint: '#faf8ff',
      accent: 'text-violet-600',
      badge: 'border-violet-200 bg-violet-50 text-violet-700',
    },
  },
  {
    num: '04',
    icon: Headset,
    titleTop: 'Connect. Communicate.',
    titleAccent: 'Collaborate',
    subtitle: 'Professional Audio-Video & Unified Communication Solutions',
    kicker: 'Video • Audio • Telephony',
    desc: 'Reliable conferencing systems and IP telephony for modern workplaces, plus professional headsets for offices, contact centres and remote teams.',
    points: ['Conferencing Systems', 'IP Telephony', 'Wired, Wireless, USB & Bluetooth Headsets', 'Noise-Cancelling Audio'],
    image: '/hero/av-conference.webp',
    alt: 'Conference table with microphones and touchscreen displays',
    theme: {
      panel: 'linear-gradient(135deg,#06323f 0%,#0a4a5e 55%,#0e6a82 100%)',
      tint: '#f4fbfd',
      accent: 'text-cyan-600',
      badge: 'border-cyan-200 bg-cyan-50 text-cyan-700',
    },
  },
  {
    num: '05',
    icon: Camera,
    titleTop: 'CCTV Installation',
    titleAccent: '& AMC Support',
    kicker: 'CCTV • Surveillance • Access',
    desc: 'Professional CCTV setup with annual maintenance support to keep your premises secure.',
    points: ['Smart CCTV & IP Cameras', 'Remote Premise Monitoring', 'Access Control Integration'],
    image: '/hero/cctv.webp',
    alt: 'Security cameras mounted on a pole against a clear sky',
    theme: {
      panel: 'linear-gradient(135deg,#3a0d1a 0%,#5c1427 55%,#7f1d36 100%)',
      tint: '#fff8f9',
      accent: 'text-rose-600',
      badge: 'border-rose-200 bg-rose-50 text-rose-700',
    },
  },
  {
    num: '06',
    icon: Mail,
    titleTop: 'Hosting &',
    titleAccent: 'Business Email',
    kicker: 'Hosting • Domains • Email',
    desc: 'Reliable hosting plus professional business email, set up and maintained for you.',
    points: ['Domain Registration', 'Secure Web Hosting', 'Business Email (name@company.com)', 'Server Maintenance'],
    image: '/hero/infra-cabling.webp',
    alt: 'Patch cables connected in a network rack',
    theme: {
      panel: 'linear-gradient(135deg,#1b1f4d 0%,#272f74 55%,#3a46a6 100%)',
      tint: '#f8f8ff',
      accent: 'text-indigo-600',
      badge: 'border-indigo-200 bg-indigo-50 text-indigo-700',
    },
  },
  {
    num: '07',
    icon: Code,
    titleTop: 'Website',
    titleAccent: 'Design & Development',
    kicker: 'Design • Development • E-commerce',
    desc: 'Modern, responsive, conversion-focused websites for businesses of every size.',
    points: ['Responsive, Mobile-First Design', 'E-commerce Stores', 'Custom Web Apps', 'Website Redesign'],
    image: '/hero/web-code.webp',
    alt: 'Website code on a dark screen',
    theme: {
      panel: 'linear-gradient(135deg,#4a1d0b 0%,#7a2e0e 55%,#a1400f 100%)',
      tint: '#fffaf5',
      accent: 'text-orange-600',
      badge: 'border-orange-200 bg-orange-50 text-orange-700',
    },
  },
  {
    num: '08',
    icon: Search,
    titleTop: 'SEO &',
    titleAccent: 'Digital Marketing',
    kicker: 'SEO • Visibility • Traffic',
    desc: 'Strategies designed to improve visibility, traffic and online presence.',
    points: ['More Visibility & Traffic', 'A Stronger Online Presence', 'Basic SEO With Every Website'],
    image: '/hero/seo-analytics.webp',
    alt: 'Analytics charts and a phone showing performance numbers',
    theme: {
      panel: 'linear-gradient(135deg,#042f2e 0%,#0f4c4a 55%,#146b67 100%)',
      tint: '#f4fbfa',
      accent: 'text-teal-600',
      badge: 'border-teal-200 bg-teal-50 text-teal-700',
    },
  },
];

// Every card pins at the same spot, so the next one slides over the one before it.
const STICKY_TOP = 96; // px below the top of the screen (clears the fixed navbar)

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

  // While the next card slides over a pinned card, shrink and darken the one underneath (--p goes 0 -> 1).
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
        const t = next.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, (STICKY_TOP + height - t) / height));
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
    <section
      id="services"
      className="relative isolate bg-gradient-to-b from-[#09111f] via-[#0c1829] to-[#09111f] py-20 lg:py-28"
    >
      {/* Soft background glows (their own clipped layer, so the cards can still pin) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-40 top-24 h-[26rem] w-[26rem] rounded-full bg-brand-600/15 blur-[120px]" />
        <div className="absolute -right-40 top-[40%] h-[30rem] w-[30rem] rounded-full bg-blue-600/10 blur-[130px]" />
      </div>

      <div className="container-px mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="reveal max-w-3xl">
          <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-brand-400">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-400" />
            What We Do
          </div>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.08]">
            Technology Solutions to Build, Automate &amp;{' '}
            <span className="text-brand-400">Secure Your Business</span>
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-300">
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
            return (
              <div
                key={s.num}
                ref={(el) => {
                  wrapRefs.current[i] = el;
                }}
                // On desktop each card pins, with empty scroll distance after it, so the next card stays
                // out of sight until the visitor keeps scrolling. (The last card needs no extra space.)
                className={`mb-6 lg:sticky ${i < SERVICES.length - 1 ? 'lg:mb-[60vh]' : 'lg:mb-8'}`}
                style={{ top: `${STICKY_TOP}px`, zIndex: i + 1 }}
              >
                <article
                  className="relative grid origin-top overflow-hidden rounded-[2rem] shadow-[0_30px_80px_rgba(0,0,0,0.45)] will-change-transform lg:min-h-[540px] lg:grid-cols-2"
                  // --p (0 to 1) is set by the scroll handler above; it stays 0 on phones, so nothing shrinks there.
                  style={{ transform: 'scale(calc(1 - var(--p, 0) * 0.04))' }}
                >
                  {/* Text side */}
                  <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14" style={{ background: s.theme.tint }}>
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full border text-sm font-bold ${s.theme.badge}`}
                    >
                      {s.num}
                    </span>

                    <p className={`mt-6 text-[11px] font-bold uppercase tracking-[0.18em] ${s.theme.accent}`}>
                      {s.kicker}
                    </p>

                    <h3 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink-900 sm:text-5xl">
                      <span className="block">{s.titleTop}</span>
                      <span className={`block ${s.theme.accent}`}>{s.titleAccent}</span>
                    </h3>

                    {s.subtitle && <p className="mt-3 text-sm font-semibold text-ink-700">{s.subtitle}</p>}

                    <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-500">{s.desc}</p>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {s.points.map((p) => (
                        <li
                          key={p}
                          className="rounded-full border border-ink-200 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-ink-600"
                        >
                          {p}
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#contact"
                      className={`group/link mt-8 inline-flex w-fit items-center gap-2 text-sm font-bold ${s.theme.accent}`}
                    >
                      Get a free consultation
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                    </a>
                  </div>

                  {/* Picture side */}
                  <div
                    className="group relative flex min-h-[340px] items-end justify-center overflow-hidden px-6 pb-10 pt-24 sm:px-10 lg:pb-14"
                    style={{ background: s.theme.panel }}
                  >
                    {/* Big faded number */}
                    <span
                      className="pointer-events-none absolute right-6 top-3 select-none text-[6.5rem] font-black leading-none tracking-tighter text-white/[0.09] sm:text-[8rem] lg:text-[9.5rem]"
                      aria-hidden="true"
                    >
                      {s.num}
                    </span>

                    {/* Concentric rings */}
                    <div className="pointer-events-none absolute left-1/2 top-[62%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
                      <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.10]" />
                      <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" />
                    </div>

                    {/* Service icon */}
                    <span className="absolute left-6 top-6 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/20 backdrop-blur-sm sm:left-10">
                      <Icon className="h-5 w-5" />
                    </span>

                    {/* Framed picture */}
                    <div className="relative z-10 aspect-[16/10] w-[88%] overflow-hidden rounded-xl shadow-[0_25px_60px_rgba(0,0,0,0.5)] ring-1 ring-white/15 sm:w-[84%]">
                      <img
                        src={s.image}
                        alt={s.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Darkens the card while the next one slides over it */}
                  <div
                    className="pointer-events-none absolute inset-0 hidden lg:block"
                    style={{
                      opacity: 'var(--p, 0)',
                      background: 'linear-gradient(to bottom, rgba(5,10,20,0.15), rgba(5,10,20,0.6))',
                    }}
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
