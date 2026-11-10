import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Instagram,
  Linkedin,
} from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Our Work', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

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

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/business.gdsolutions/?hl=en',
    Icon: Instagram,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/gd-solutions038/home/?viewAsMember=true',
    Icon: Linkedin,
  },
];

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    // Keep the footer visible in browsers without IntersectionObserver.
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      id="site-footer"
      className={`relative overflow-hidden bg-ink-950 pt-16 pb-8 text-ink-400 transition-all duration-700 ease-out ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      }`}
    >
      {/* Subtle brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl"
      />

      <div className="container-px relative mx-auto max-w-7xl">
        {/* Contact callout */}
        <div className="mb-14 flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.045] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-400">
              Let&apos;s build something better
            </p>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              Ready to move your business forward with technology?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-400 sm:text-base">
              Talk to GD Solutions about infrastructure, automation, communication and digital growth.
            </p>
          </div>
          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600"
          >
            Talk to our team
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Main footer columns */}
        <div className="grid gap-11 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.8fr_1.2fr_1.35fr] lg:gap-8">
          {/* Brand and social */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3" aria-label="GD Solutions home">
              <img
                src="/gd-logo.png"
                alt="GD Solutions"
                className="h-12 w-12 object-contain"
              />
              <span className="text-lg font-extrabold tracking-tight text-white">
                GD SOLUTIONS
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm font-semibold leading-relaxed text-white">
              AI · Technology · Digital Innovation
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-400">
              Innovate. Automate. Secure. Practical technology solutions that help businesses work smarter and grow with confidence.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit GD Solutions on ${label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-ink-300 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/50 hover:bg-brand-500 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="group inline-flex items-center gap-2 text-sm text-ink-400 transition-colors hover:text-brand-400"
                  >
                    <span>{label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 translate-y-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white">
              Our Services
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm leading-relaxed text-ink-400 transition-colors hover:text-brand-400"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <a
                  href="mailto:contact@gdsolutions.in"
                  className="break-all transition-colors hover:text-brand-400"
                >
                  contact@gdsolutions.in
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <div className="space-y-2">
                  <a href="tel:+919007502045" className="block transition-colors hover:text-brand-400">
                    +91 90075 02045
                  </a>
                  <a href="tel:+918282899565" className="block transition-colors hover:text-brand-400">
                    +91 82828 99565
                  </a>
                </div>
              </li>
              <li>
                <a
                  href="https://wa.me/918282899565"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-ink-300 transition-colors hover:text-brand-400"
                >
                  <MessageCircle className="h-4 w-4 text-brand-400" />
                  WhatsApp us
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm leading-relaxed">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>
                  RDB Boulevard, 5th Floor, Block EP and GP, Salt Lake, Sector 5, Kolkata - 700091
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized brand signature */}
        <div className="relative mt-16 overflow-hidden border-t border-white/10 pt-10 pb-8 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-32 max-w-3xl -translate-y-1/2 rounded-full bg-brand-500/10 blur-3xl"
          />
          <p className="relative select-none whitespace-nowrap text-[clamp(2.8rem,10.5vw,8.5rem)] font-black leading-none tracking-[-0.075em] text-white/[0.09]">
            GD SOLUTIONS
          </p>
          <p className="relative mt-4 text-[10px] font-bold uppercase tracking-[0.34em] text-brand-300 sm:text-xs sm:tracking-[0.48em]">
            AI · Technology · Digital Innovation
          </p>
        </div>

        {/* Bottom legal and registration bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center gap-2 text-xs text-ink-500 sm:flex-row sm:gap-4">
            <p>© {new Date().getFullYear()} GD Solutions. All rights reserved.</p>
            <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden="true" />
            <p className="font-medium tracking-wide">
              GSTIN: <span className="text-ink-300">19ABEPB8915C1ZX</span>
            </p>
          </div>
          <a
            href="https://wa.me/918282899565"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-brand-500/25 bg-brand-500/10 px-4 py-2.5 text-xs font-bold text-brand-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-500 hover:text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Start a conversation
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
