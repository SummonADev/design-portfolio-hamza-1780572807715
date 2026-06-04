import { useEffect, useState } from 'react';
import { ArrowDown, Github, Linkedin, Twitter } from 'lucide-react';

const roles = [
  'Full-Stack Engineer',
  'UI/UX Enthusiast',
  'Open Source Contributor',
  'Performance Optimizer',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center relative px-6"
    >
      {/* Background blobs */}
      <div
        className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6c63ff, transparent)' }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #ff6584, transparent)' }}
      />

      <div className="max-w-4xl mx-auto text-center fade-in relative z-10">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
          style={
            {
              background: 'rgba(108,99,255,0.12)',
              border: '1px solid rgba(108,99,255,0.3)',
              color: '#8b85ff',
              fontFamily: "'Fira Code', monospace",
            }
          }
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: '#43e97b' }}
          />
          Available for new opportunities
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mb-4 leading-tight tracking-tight">
          Hi, I'm{' '}
          <span className="gradient-text">Alex Morgan</span>
        </h1>

        {/* Typewriter role */}
        <div
          className="text-2xl sm:text-3xl font-semibold mb-6 h-10 flex items-center justify-center"
          style={{ color: '#a0a0c0' }}
        >
          <span
            className="typewriter pr-1"
            style={{ fontFamily: "'Fira Code', monospace" }}
          >
            {displayed}
          </span>
        </div>

        {/* Description */}
        <p
          className="text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: '#7070a0' }}
        >
          I craft fast, accessible, and beautiful digital experiences — from pixel-perfect UIs to scalable backend systems.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 rounded-xl text-base font-semibold text-white transition-all duration-200 glow-hover"
            style={{ background: 'linear-gradient(135deg, #6c63ff, #ff6584)' }}
          >
            View My Work
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 rounded-xl text-base font-semibold transition-all duration-200"
            style={{
              background: 'transparent',
              border: '1px solid rgba(108,99,255,0.4)',
              color: '#8b85ff',
            }}
          >
            Get in Touch
          </button>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-5 mb-14">
          {[
            { icon: Github, href: '#' },
            { icon: Linkedin, href: '#' },
            { icon: Twitter, href: '#' },
          ].map(({ icon: Icon, href }) => (
            <a
              key={href + Icon.name}
              href={href}
              className="p-3 rounded-xl transition-all duration-200 hover:scale-110"
              style={{
                background: 'rgba(108,99,255,0.1)',
                border: '1px solid rgba(108,99,255,0.2)',
                color: '#a0a0c0',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.color = '#6c63ff';
                el.style.borderColor = 'rgba(108,99,255,0.6)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.color = '#a0a0c0';
                el.style.borderColor = 'rgba(108,99,255,0.2)';
              }}
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToAbout}
          className="flex flex-col items-center gap-2 mx-auto transition-opacity hover:opacity-70"
          style={{ color: '#a0a0c0' }}
        >
          <span className="text-xs tracking-widest uppercase" style={{ fontFamily: "'Fira Code', monospace" }}>Scroll</span>
          <ArrowDown size={16} className="animate-bounce" />
        </button>
      </div>
    </section>
  );
}
