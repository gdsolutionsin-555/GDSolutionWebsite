import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SOCIALS } from '@/data/socials';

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


// Shown in the "Contact us" column only when filled in, e.g. 'Mon – Sat, 10am – 7pm'.
const OPENING_HOURS = '';

// Shown in the bottom bar only when you add pages, e.g. [{ label: 'Privacy Policy', href: '/privacy' }].
const LEGAL_LINKS: { label: string; href: string }[] = [];

const ADDRESS_LINES = [
  '5th Floor, RDB Boulevard, Plot-K1,',
  'Block EP & GP, Sector V, Salt Lake,',
  'Kolkata - 700091, West Bengal, India',
];
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=RDB+Boulevard+Sector+V+Salt+Lake+Kolkata+700091';

const HEADING = 'text-sm font-bold uppercase tracking-wider text-white';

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
      { threshold: 0.12 },
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      id="site-footer"
      className={`bg-ink-950 pt-16 pb-8 text-ink-400 transition-all duration-700 ease-out ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_1.25fr_1.25fr_1.2fr] lg:gap-8">
          {/* Brand + social */}
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/gd-logo.png"
                alt="GD Solutions"
                className="h-11 w-11 object-contain transition-transform duration-500 hover:rotate-3 hover:scale-105"
              />
              <span className="text-base font-extrabold tracking-tight text-white">GD SOLUTIONS</span>
            </div>
            <p className="mt-4 max-w-xs text-sm font-semibold leading-relaxed tracking-wide">
              Innovate | Automate | Secure
            </p>
            <p className="mt-1 max-w-xs text-sm leading-relaxed">Smarter Solutions. Stronger Growth.</p>

            <h3 className={`${HEADING} mt-7`}>Follow us on</h3>
            <div className="mt-3 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href !== '#' ? '_blank' : undefined}
                  rel={s.href !== '#' ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-ink-400 transition-all duration-300 hover:border-brand-400/40 hover:bg-brand-600 hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Menu */}
          <div>
            <h3 className={HEADING}>Menu</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="group inline-flex items-center gap-1 text-sm text-ink-400 transition-colors hover:text-brand-400"
                  >
                    {l}
                    <ArrowRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className={HEADING}>Services</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_LINKS.map((l) => (
                <li key={l}>
                  <a href="#services" className="text-sm text-ink-400 transition-colors hover:text-brand-400">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address */}
          <div>
            <h3 className={HEADING}>Address</h3>
            <div className="mt-4 flex items-start gap-3 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
              <address className="not-italic leading-relaxed">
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
              className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 transition-colors hover:text-brand-300"
            >
              Get directions
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Contact us */}
          <div>
            <h3 className={HEADING}>Contact us</h3>
            <ul className="mt-4 space-y-3.5">
              {OPENING_HOURS && (
                <li className="flex items-start gap-3 text-sm">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-ink-500">
                      Opening hours
                    </span>
                    {OPENING_HOURS}
                  </span>
                </li>
              )}
              <li className="flex items-start gap-3 text-sm">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                <div className="space-y-1">
                  <a href="tel:+919007502045" className="block transition-colors hover:text-brand-400">
                    +91 90075 02045
                  </a>
                  <a href="tel:+918282899565" className="block transition-colors hover:text-brand-400">
                    +91 82828 99565
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 shrink-0 text-brand-500" />
                <a href="mailto:contact@gdsolutions.in" className="break-all hover:text-brand-400">
                  contact@gdsolutions.in
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <a
                  href="https://wa.me/918282899565"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Chat with GD Solutions on WhatsApp"
                  className="group flex items-center gap-3 transition-transform duration-300 hover:scale-[1.02]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600/15 text-brand-500 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-brand-600/30">
                    <MessageCircle className="h-4 w-4 animate-pulse" />
                  </span>
                  <span className="transition-colors group-hover:text-brand-400">WhatsApp: +91 82828 99565</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 lg:flex-row">
          <div className="flex flex-col items-center gap-1 text-xs text-ink-500 sm:flex-row sm:gap-4">
            <p>© 2026 GD Solutions. All rights reserved.</p>
            <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden="true" />
            <p className="font-medium tracking-wide">
              GSTIN: <span className="text-ink-300">19ABEPB8915C1ZX</span>
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
            {LEGAL_LINKS.length > 0 && (
              <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs">
                {LEGAL_LINKS.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-ink-500 transition-colors hover:text-brand-400">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
