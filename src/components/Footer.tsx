import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';

const NAV_LINKS = ['Home', 'Services', 'Portfolio', 'About', 'Contact'];

const SERVICE_LINKS = [
  'IT Infrastructure Projects',
  'IT Support and AMC',
  'AI Automation & Voice Bots',
  'Audio-Video & Unified Communication',
  'CCTV Installation & AMC',
  'Hosting & Business Email',
  'Website Design and Development',
  'SEO and Digital Marketing',
];

const SOCIALS = [
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/business.gdsolutions/?hl=en' },
  { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/people/GD-Solutions/61595350880804/' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/company/gd-solutions038/home/?viewAsMember=true' },
];

const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms & Conditions', href: '#' },
];

const ADDRESS_LINES = [
  '5th Floor, RDB Boulevard, Plot-K1,',
  'Block EP & GP, Sector V, Salt Lake,',
  'Kolkata - 700091, West Bengal, India',
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=RDB+Boulevard+Sector+V+Salt+Lake+Kolkata+700091';

const HEADING = 'text-xs font-semibold uppercase tracking-widest text-white/90 mb-5 font-mono';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      id="site-footer"
      className={`relative overflow-hidden bg-[#07090e] pt-24 pb-12 text-slate-400 transition-all duration-700 ease-out border-t border-white/5 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      {/* Subtle Ambient Background Glows */}
      <div className="pointer-events-none absolute left-1/4 top-0 h-96 w-96 -translate-y-1/2 rounded-full bg-brand-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-10 bottom-0 h-80 w-80 rounded-full bg-blue-600/5 blur-[100px]" />

      <div className="container-px relative mx-auto max-w-7xl">
        {/* Main Grid */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 pb-16 border-b border-white/10">
          
          {/* Brand, Huge Heading & Tagline - 5 Cols */}
          <div className="lg:col-span-5 pr-0 lg:pr-6">
            <div className="flex items-center gap-4">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/5 border border-white/10 p-2.5 shadow-inner">
                <img
                  src="/gd-logo.png"
                  alt="GD Solutions"
                  className="h-full w-full object-contain"
                />
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white uppercase font-sans leading-none">
                GD Solutions
              </h2>
            </div>
            
            <p className="mt-6 text-sm sm:text-base font-semibold tracking-wider text-brand-400 font-mono">
              Innovate <span className="text-white/40">|</span> Automate <span className="text-white/40">|</span> Secure
            </p>
            <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              Empowering operations through cutting-edge web platforms, AI voice bots, and automated business workflows.
            </p>

            <div className="mt-8">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3 font-mono">
                Connect With Us
              </h4>
              <div className="flex gap-2.5">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:border-brand-500/50 hover:bg-brand-500 hover:text-white hover:scale-105"
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links / Menu - 2 Cols */}
          <div className="lg:col-span-2">
            <h3 className={HEADING}>Menu</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="group inline-flex items-center text-sm text-slate-300 transition-colors hover:text-brand-400"
                  >
                    <span>{l}</span>
                    <ArrowUpRight className="ml-1 h-3.5 w-3.5 opacity-0 transition-all duration-200 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 text-brand-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services - 2 Cols */}
          <div className="lg:col-span-2">
            <h3 className={HEADING}>Services</h3>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map((l) => (
                <li key={l}>
                  <a 
                    href="#services" 
                    className="text-xs leading-relaxed text-slate-400 transition-colors hover:text-slate-200 hover:underline"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Contact - 3 Cols */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className={HEADING}>Office Address</h3>
              <div className="flex items-start gap-3 text-xs leading-relaxed text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                <address className="not-italic">
                  {ADDRESS_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-brand-400 transition-colors hover:text-brand-300"
              >
                <span>Get directions</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div>
              <h3 className={HEADING}>Contact Us</h3>
              <ul className="space-y-2.5 text-xs">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-brand-500" />
                  <div className="flex flex-wrap gap-1 text-slate-300">
                    <a href="tel:+919007502045" className="hover:text-white transition-colors">+91 90075 02045</a>
                    <span>/</span>
                    <a href="tel:+918282899565" className="hover:text-white transition-colors">+91 82828 99565</a>
                  </div>
                </li>

                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-brand-500" />
                  <a href="mailto:contact@gdsolutions.in" className="text-slate-300 hover:text-white transition-colors break-all">
                    contact@gdsolutions.in
                  </a>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <p>© {new Date().getFullYear()} GD Solutions. All rights reserved.</p>
            <span className="hidden h-3 w-px bg-white/10 sm:block" />
            <p className="font-mono text-slate-400">
              GSTIN: <span className="text-slate-300">19ABEPB8915C1ZX</span>
            </p>
          </div>

          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map((l) => (
              <a 
                key={l.label} 
                href={l.href} 
                className="transition-colors hover:text-slate-300"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}