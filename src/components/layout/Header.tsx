import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '@/lib/data';
import clsx from 'clsx';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'py-3' : 'py-5'
      )}
      style={{
        background: scrolled
          ? 'rgba(15,15,26,0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(108,99,255,0.15)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNav('#home')}
          className="text-lg font-bold tracking-tight"
          style={{ fontFamily: "'Fira Code', monospace" }}
        >
          <span className="gradient-text">alex</span>
          <span style={{ color: '#6c63ff' }}>.</span>
          <span style={{ color: '#a0a0c0' }}>dev</span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <button
                key={item.label}
                onClick={() => handleNav(item.href)}
                className={clsx(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'text-white'
                    : 'hover:text-white'
                )}
                style={{
                  color: isActive ? '#6c63ff' : '#a0a0c0',
                  background: isActive ? 'rgba(108,99,255,0.1)' : 'transparent',
                }}
              >
                {item.label}
              </button>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNav('#contact'); }}
            className="ml-4 px-5 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-200 glow-hover"
            style={{ background: 'linear-gradient(135deg, #6c63ff, #ff6584)' }}
          >
            Hire Me
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-lg transition-colors"
          style={{ color: '#a0a0c0' }}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-4 pt-2 flex flex-col gap-1"
          style={{ background: 'rgba(15,15,26,0.97)', borderTop: '1px solid rgba(108,99,255,0.1)' }}
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNav(item.href)}
              className="text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors"
              style={{ color: '#a0a0c0' }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
