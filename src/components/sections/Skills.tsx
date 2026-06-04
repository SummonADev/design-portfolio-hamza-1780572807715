import { useState } from 'react';
import { skills } from '@/lib/data';
import type { Skill } from '@/types';
import clsx from 'clsx';

type Category = 'all' | 'frontend' | 'backend' | 'tools' | 'design';

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'tools', label: 'Tools & DevOps' },
  { value: 'design', label: 'Design' },
];

function SkillBar({ skill }: { skill: Skill }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium" style={{ color: '#d0d0f0' }}>
          {skill.name}
        </span>
        <span
          className="text-xs"
          style={{ color: '#6c63ff', fontFamily: "'Fira Code', monospace" }}
        >
          {skill.level}%
        </span>
      </div>
      <div
        className="h-2 rounded-full overflow-hidden"
        style={{ background: 'rgba(108,99,255,0.15)' }}
      >
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${skill.level}%`,
            background: 'linear-gradient(90deg, #6c63ff, #ff6584)',
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState<Category>('all');

  const filtered = active === 'all'
    ? skills
    : skills.filter((s) => s.category === active);

  return (
    <section
      id="skills"
      className="py-28 px-6"
      style={{ background: 'rgba(22,22,42,0.6)' }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Expertise" title="Skills & Technologies" />

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mt-10 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActive(cat.value)}
              className={clsx(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
              )}
              style={{
                background: active === cat.value ? 'rgba(108,99,255,0.2)' : 'rgba(108,99,255,0.05)',
                border: active === cat.value ? '1px solid rgba(108,99,255,0.5)' : '1px solid rgba(108,99,255,0.15)',
                color: active === cat.value ? '#8b85ff' : '#7070a0',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6">
          {filtered.map((skill) => (
            <SkillBar key={skill.name} skill={skill} />
          ))}
        </div>

        {/* Tech badges */}
        <div className="mt-16">
          <p className="text-sm font-semibold mb-5" style={{ color: '#7070a0' }}>Also familiar with:</p>
          <div className="flex flex-wrap gap-3">
            {[
              'Rust', 'Elixir', 'Swift', 'Kotlin', 'Terraform', 'Kafka', 'Elasticsearch',
              'Three.js', 'WebAssembly', 'Playwright', 'Cypress', 'Storybook',
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg text-sm"
                style={{
                  background: 'rgba(255,101,132,0.08)',
                  border: '1px solid rgba(255,101,132,0.2)',
                  color: '#ff8fa3',
                  fontFamily: "'Fira Code', monospace",
                }}
              >
                {tech}
              </span>
            ))}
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
