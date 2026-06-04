import { useState } from 'react';
import { ExternalLink, Github, Star } from 'lucide-react';
import { projects } from '@/lib/data';
import type { Project } from '@/types';
import clsx from 'clsx';

function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className={clsx(
        'flex flex-col gap-4 p-6 rounded-2xl card-hover',
        project.featured && 'md:col-span-1'
      )}
      style={{
        background: 'rgba(22,22,42,0.8)',
        border: `1px solid ${project.color}28`,
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
          style={{ background: `${project.color}18`, border: `1px solid ${project.color}35` }}
        >
          {project.featured ? '⭐' : '🔧'}
        </div>
        <div className="flex items-center gap-2">
          <a
            href={project.repo}
            aria-label="GitHub"
            className="p-2 rounded-lg transition-colors"
            style={{ color: '#a0a0c0', background: 'rgba(108,99,255,0.08)' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#6c63ff'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#a0a0c0'; }}
          >
            <Github size={16} />
          </a>
          <a
            href={project.link}
            aria-label="Live demo"
            className="p-2 rounded-lg transition-colors"
            style={{ color: '#a0a0c0', background: 'rgba(108,99,255,0.08)' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = project.color; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#a0a0c0'; }}
          >
            <ExternalLink size={16} />
          </a>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-white mb-1">{project.title}</h3>
        <p className="text-sm leading-relaxed" style={{ color: '#7070a0' }}>
          {project.description}
        </p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 rounded-md text-xs"
            style={{
              background: `${project.color}12`,
              border: `1px solid ${project.color}30`,
              color: project.color,
              fontFamily: "'Fira Code', monospace",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? projects : projects.filter((p) => p.featured);

  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Portfolio" title="Featured Projects" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {displayed.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <button
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
            style={{
              background: 'rgba(108,99,255,0.1)',
              border: '1px solid rgba(108,99,255,0.3)',
              color: '#8b85ff',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(108,99,255,0.2)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(108,99,255,0.1)';
            }}
          >
            <Star size={15} />
            {showAll ? 'Show Less' : 'View All Projects'}
          </button>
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
