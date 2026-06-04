import { Code2, Rocket, Users, Star } from 'lucide-react';

const stats = [
  { value: '8+', label: 'Years of Experience', icon: Star },
  { value: '60+', label: 'Projects Shipped', icon: Rocket },
  { value: '30+', label: 'Open Source PRs', icon: Code2 },
  { value: '12+', label: 'Happy Clients', icon: Users },
];

export default function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="About Me" title="Who I Am" />

        <div className="grid md:grid-cols-2 gap-16 items-center mt-14">
          {/* Left — avatar placeholder */}
          <div className="relative flex justify-center">
            <div
              className="relative w-72 h-72 rounded-3xl overflow-hidden glow"
              style={{ border: '2px solid rgba(108,99,255,0.3)' }}
            >
              {/* Gradient avatar */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, #1e1e35 0%, #2a1a3e 50%, #1a2535 100%)' }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="text-8xl font-black gradient-text select-none"
                  style={{ fontFamily: "'Fira Code', monospace" }}
                >
                  AM
                </span>
              </div>
              {/* Decorative corner circles */}
              <div
                className="absolute -top-4 -right-4 w-20 h-20 rounded-full opacity-40"
                style={{ background: 'radial-gradient(circle, #6c63ff, transparent)' }}
              />
              <div
                className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full opacity-30"
                style={{ background: 'radial-gradient(circle, #ff6584, transparent)' }}
              />
            </div>
            {/* Floating badge */}
            <div
              className="absolute -bottom-4 -right-4 md:right-4 px-4 py-2 rounded-xl text-sm font-semibold shadow-lg"
              style={{
                background: 'rgba(108,99,255,0.15)',
                border: '1px solid rgba(108,99,255,0.35)',
                color: '#8b85ff',
                backdropFilter: 'blur(12px)',
              }}
            >
              🚀 Open to Work
            </div>
          </div>

          {/* Right — text */}
          <div className="flex flex-col gap-5">
            <p className="text-lg leading-relaxed" style={{ color: '#a0a0c0' }}>
              I'm a full-stack engineer with over 8 years of experience building products that sit at the intersection of
              great design and robust engineering. I've worked with startups and Fortune 500 companies alike.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: '#a0a0c0' }}>
              My focus is on shipping fast, accessible, and maintainable software. I love the challenge of turning complex
              product requirements into elegant, intuitive experiences.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: '#a0a0c0' }}>
              When I'm not coding, you'll find me contributing to open source, writing technical articles, or exploring
              the latest in AI & developer tooling.
            </p>

            <div className="flex flex-wrap gap-3 mt-2">
              {['San Francisco, CA', 'Remote-Friendly', 'Full-Time / Contract'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-sm"
                  style={{
                    background: 'rgba(108,99,255,0.1)',
                    border: '1px solid rgba(108,99,255,0.25)',
                    color: '#8b85ff',
                    fontFamily: "'Fira Code', monospace",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-16">
          {stats.map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 p-6 rounded-2xl card-hover text-center"
              style={{
                background: 'rgba(108,99,255,0.05)',
                border: '1px solid rgba(108,99,255,0.15)',
              }}
            >
              <Icon size={22} style={{ color: '#6c63ff' }} />
              <span className="text-3xl font-black gradient-text">{value}</span>
              <span className="text-sm" style={{ color: '#7070a0' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-2">
      <p
        className="text-sm font-semibold tracking-widest uppercase mb-2"
        style={{ color: '#6c63ff', fontFamily: "'Fira Code', monospace" }}
      >
        {eyebrow}
      </p>
      <h2 className="text-4xl md:text-5xl font-black">
        <span className="gradient-text">{title}</span>
      </h2>
    </div>
  );
}
