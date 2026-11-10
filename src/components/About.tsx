import { ArrowRight, Check } from 'lucide-react';

const POINTS = [
  'IT Infrastructure Projects',
  'IT Support, AMC and CCTV installation',
  'AI Automation and Voice Bots',
  'Audio-Video Solutions',
  'Website Design and SEO',
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Visual */}
          <div className="reveal relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-ink-900/10">
              <img
                src="/hero/infra-engineer.webp"
                alt="Engineer installing networking equipment in a server rack"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 to-transparent" />
            </div>
          </div>

          {/* Copy */}
          <div className="reveal">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              About GD Solutions
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
              Technology That Keeps Your Business Running and Growing.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-500">
              GD Solutions helps businesses run on reliable, modern technology through IT
              infrastructure projects, IT support and CCTV installation, AI automation and voice
              bots, audio-video solutions, website design and SEO. Our focus is simple — deliver
              technology that works smoothly, keeps your business secure and helps it run more
              efficiently.
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm font-medium text-ink-700">
                  <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-100">
                    <Check className="h-3 w-3 text-brand-600" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <a href="mailto:contact@gdsolutions.in" className="btn-primary mt-8">
              Work With Us
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
