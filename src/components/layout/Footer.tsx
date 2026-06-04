import { Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';

const socials = [
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:alex@example.com', label: 'Email' },
];

export default function Footer() {
  return (
    <footer
      className="py-10 px-6 text-center"
      style={{ borderTop: '1px solid rgba(108,99,255,0.12)', background: '#0b0b16' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm" style={{ color: '#a0a0c0', fontFamily: "'Fira Code', monospace" }}>
          &copy; {new Date().getFullYear()} Alex Morgan — Built with React &amp; ❤️
        </p>
        <div className="flex items-center gap-4">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="p-2 rounded-lg transition-all duration-200 hover:scale-110"
              style={{ color: '#a0a0c0' }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = '#6c63ff';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = '#a0a0c0';
              }}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
        <p className="text-sm flex items-center gap-1" style={{ color: '#a0a0c0' }}>
          Made with <Heart size={14} style={{ color: '#ff6584' }} fill="#ff6584" /> in San Francisco
        </p>
      </div>
    </footer>
  );
}
