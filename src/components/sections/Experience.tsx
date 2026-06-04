import { useState } from 'react';
import { experiences } from '@/lib/data';
import type { Experience } from '@/types';
import { ChevronRight } from 'lucide-react';

function ExperienceItem({ exp, isActive, onClick }: { exp: Experience; isActive: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-5 py-4 rounded-xl transition-all duration-200"
      style={{
        background: isActive ? 'rgba(108,99,255,0.15)' : 'transparent',
        border: isActive ? '1px solid rgba(108,99,255,0.4)' : '1px solid transparent',
      }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-sm" style={{ color: isActive ? '#ffffff' : '#a0a0c0' }}>
            {exp.company}
          </p>
          <p className="text-xs mt-0.5" style={{ color: isActive ? '#8b85ff' : '#505070', fontFamily: "'Fira Code', monospace" }}>
            {exp.period}
          </p>
        </div>
        <ChevronRight
          size={16}
          style={{ color: isActive ? '#6c63ff' : 'transparent', transition: 'all 0.2s' }}
        />
      </div>
    </button>
  );
}

export default function Experience() {
  const [activeId, setActiveId] = useState(experiences[0].id);
  const active = experiences.find((e) => e.id === activeId) || experiences[0];

  return (
    <section
      id="experience"
      className="py-28 px-6"
      style={{ background: 'rgba(22,22,42,0.6)' }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Career" title="Work Experience" />

        <div className="flex flex-col md:flex-row gap-6 mt-12">
          {/* Sidebar */}
          <div className="md:w-56 flex-shrink-0 flex flex-col gap-2">
            {experiences.map((exp) => (
              <ExperienceItem
                key={exp.id}
                exp={exp}
                isActive={exp.id === activeId}
                onClick={() => setActiveId(exp.id)}
              />
            ))}
          </div>

          {/* Detail panel */}
          <div
            className="flex-1 p-7 rounded-2xl"
            style={{
              background: 'rgba(108,99,255,0.05)',
              border: '1px solid rgba(108,99,255,0.18)',
            }}
          >
            <div className="flex flex-col gap-1 mb-5">
              <h3 className="text-xl font-bold text-white">{active.role}</h3>
              <p
                className="text-sm font-semibold"
                style={{ color: '#6c63ff', fontFamily: "'Fira Code', monospace" }}
              >
                @ {active.company} · {active.period}
              </p>
            </div>

            <ul className="flex flex-col gap-3 mb-6">
              {active.description.map((point, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: '#a0a0c0' }}>
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: '#6c63ff' }}
                  />
                  {point}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {active.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg text-xs"
                  style={{
                    background: 'rgba(108,99,255,0.1)',
                    border: '1px solid rgba(108,99,255,0.25)',
                    color: '#8b85ff',
                    fontFamily: "'Fira Code', monospace",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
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
