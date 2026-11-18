import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Bot, Headphones, Mic, Monitor, Server, ShieldCheck, Target, Zap } from 'lucide-react';

type Feature = {
  num: string;
  icon: typeof Server;
  title: string;
  desc: string;
  /** Optional photo: turns the card into a large picture card. Files live in /public/hero. */
  image?: string;
  /** Grid width on desktop (12-column grid). */
  span?: string;
};

const FEATURES: Feature[] = [
  {
    num: '01',
    icon: Server,
    title: 'Reliable Infrastructure',
    desc: 'Well-planned networks, cabling and hardware built to keep running without surprises.',
    image: '/hero/infra-engineer.webp',
    span: 'lg:col-span-7',
  },
  {
    num: '02',
    icon: Bot,
    title: 'AI-Powered Automation',
    desc: 'We automate repetitive tasks like follow-ups, reporting and data entry, freeing up your team for higher-value work.',
    image: '/hero/ai-network.webp',
    span: 'lg:col-span-5',
  },
  {
    num: '03',
    icon: Mic,
    title: 'Voice Bots & Virtual Assistants',
    desc: 'Voice-driven assistants that handle routine customer queries and calls, so your team only steps in when it matters.',
    span: 'lg:col-span-4',
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Transparent',
    desc: 'Clear communication and no surprises from kickoff to delivery.',
    span: 'lg:col-span-4',
  },
  {
    num: '05',
    icon: Target,
    title: 'Business Focused',
    desc: 'Every solution is designed around your business goals and day-to-day operations.',
    span: 'lg:col-span-4',
  },
  {
    num: '06',
    icon: Monitor,
    title: 'Modern Design',
    desc: 'Clean, modern interfaces and set-ups designed to make your business look credible.',
    span: 'lg:col-span-4',
  },
  {
    num: '07',
    icon: Zap,
    title: 'Fast & Optimized',
    desc: 'Performance-focused solutions with clean, careful implementation.',
    span: 'lg:col-span-4',
  },
  {
    num: '08',
    icon: Headphones,
    title: 'Ongoing Support',
    desc: 'We help businesses maintain, secure and improve their technology.',
    span: 'lg:col-span-4',
  },
];

/** Facts taken from GD Solutions' own service descriptions. */
const STATS = [
  { value: '5–10', label: 'business days to launch a starter website' },
  { value: '24/7', label: 'AI voice assistant, Lucky, answering your calls' },
  { value: '3', label: 'languages: English, Hindi and Bengali' },
  { value: '6', label: 'step process, from discovery to support' },
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const rise = (delay: number) => ({
    className: `transition-all duration-700 ease-out ${
      visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="relative overflow-hidden bg-ink-950 py-20 lg:py-28"
    >
      {/* Background: soft green glows + faint grid */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-brand-600/20 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-brand-400/10 blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      </div>

      <div className="container-px relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="grid items-end gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div {...rise(0)}>
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
              </span>
              Why GD Solutions
            </div>

            <h2 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Why Businesses Choose{' '}
              <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-emerald-300 bg-clip-text text-transparent">
                GD Solutions
              </span>
            </h2>
          </div>

          <p {...rise(120)} className={`${rise(120).className} text-lg leading-relaxed text-ink-300`}>
            We combine technology expertise and business understanding to deliver IT, AI and
            communication solutions that actually work for your business.
          </p>
        </div>

        {/* Key facts */}
        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.value}
              {...rise(200 + i * 90)}
              className={`${rise(200 + i * 90).className} bg-ink-950/80 p-6 backdrop-blur-sm sm:p-8`}
            >
              <dt className="bg-gradient-to-br from-white to-brand-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
                {s.value}
              </dt>
              <dd className="mt-2 text-sm leading-snug text-ink-400">{s.label}</dd>
            </div>
          ))}
        </dl>

        {/* Feature bento grid */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            const hasImage = Boolean(f.image);
            return (
              <article
                key={f.num}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
                }}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-brand-400/40 ${
                  hasImage ? 'min-h-[320px] sm:col-span-2' : 'min-h-[230px] bg-white/[0.04] hover:bg-white/[0.07]'
                } ${f.span ?? ''} ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                style={{ transitionDelay: `${350 + i * 80}ms` }}
              >
                {hasImage && (
                  <>
                    <img
                      src={f.image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-60 transition-all duration-[1200ms] ease-out group-hover:scale-105 group-hover:opacity-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/10" />
                  </>
                )}

                {/* Cursor-following glow */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(260px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(52,211,153,0.16),transparent_70%)]" />

                <div className={`relative flex h-full flex-col p-7 ${hasImage ? 'justify-end' : ''}`}>
                  <div className={`flex items-start justify-between ${hasImage ? 'absolute inset-x-7 top-7' : ''}`}>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-400/25 backdrop-blur-sm transition-all duration-500 group-hover:rotate-3 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="text-4xl font-black tracking-tight text-white/[0.12] transition-colors duration-500 group-hover:text-brand-300/40">
                      {f.num}
                    </span>
                  </div>

                  <div className={hasImage ? '' : 'mt-auto pt-10'}>
                    <h3 className="text-xl font-bold text-white sm:text-2xl">{f.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-300">{f.desc}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Closing call to action */}
        <div
          {...rise(1000)}
          className={`${rise(1000).className} mt-10 flex flex-col items-center justify-between gap-5 rounded-3xl border border-brand-400/20 bg-gradient-to-r from-brand-600/25 via-brand-500/10 to-transparent p-6 sm:flex-row sm:p-8`}
        >
          <div className="flex items-center gap-4 text-center sm:text-left">
            <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-500/20 text-brand-300 sm:flex">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <p className="max-w-xl text-base leading-relaxed text-ink-200">
              Thoughtful design, reliable technology and ongoing support, from first idea to launch and beyond.
            </p>
          </div>
          <a href="#contact" className="btn-primary shrink-0">
            Get a Free Consultation
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
