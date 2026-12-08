import type { CSSProperties } from 'react';
import type { Project } from '../types';
import { getTagHue } from '../utils/tagColors';
import { tagPath } from '../utils/tags';
import { FadeImage } from './FadeImage';

export function ProjectCard({
  project,
  isFlagship = false
}: {
  project: Project;
  isFlagship?: boolean;
}) {
  const caseStudyHref = `/projects/${project.slug}`;

  // All project cards lead with direct demo/source/store actions; Read More opens the case study
  const caseStudyLabel = (
    <>
      Read more<span className="sr-only"> about {project.title}</span> →
    </>
  );

  return (
    <article
      className={`content-card group flex flex-col ${
        isFlagship ? 'md:flex-row md:items-stretch' : 'justify-between'
      } transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        isFlagship ? 'border-primary/40 ring-1 ring-primary/20' : ''
      }`}
    >
      {/* Visual Header */}
      <div
        className={`relative overflow-hidden bg-base-200 border-b border-base-content/10 shrink-0 ${
          isFlagship
            ? 'w-full md:w-5/12 lg:w-4/12 max-h-56 sm:max-h-64 md:max-h-none md:border-b-0 md:border-r flex items-center justify-center'
            : 'aspect-[16/9] w-full'
        }`}
      >
        {project.thumbnail ? (
          <FadeImage
            src={project.thumbnail}
            alt={`${project.title} preview`}
            wrapperClassName="h-full w-full overflow-hidden flex items-center justify-center bg-base-300/30"
            className="max-h-full max-w-full w-auto h-auto object-contain p-1.5 rounded-xl transition-transform duration-300 group-hover:scale-[1.03]"
            showSkeleton={true}
          />
        ) : project.slug === 'goguesser' ? (
          <div className="h-full w-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-indigo-950/40 via-base-200 to-sky-950/30 text-center select-none">
            <div className="flex items-center gap-3 mb-2">
              <span className="inline-block w-7 h-7 rounded-full bg-slate-900 border-2 border-slate-600 shadow-md" />
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-primary/20 text-primary border border-primary/30">
                100ms Sync
              </span>
              <span className="inline-block w-7 h-7 rounded-full bg-white border-2 border-slate-300 shadow-md" />
            </div>
            <p className="text-base font-bold text-base-content tracking-wide">GoGuesser</p>
            <p className="text-xs text-base-content/70 mt-1">Real-Time Multiplayer SGF Guessing Engine</p>
          </div>
        ) : project.slug === 'anscombes-quartet-research' ? (
          <div className="h-full w-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-purple-950/40 via-base-200 to-indigo-950/30 text-center select-none">
            <div className="flex items-center gap-4 mb-2">
              <svg className="w-12 h-12 text-primary/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
              </svg>
              <div className="text-left font-mono text-[11px] leading-tight text-base-content/75">
                <div>y = 0.5x + 3.0</div>
                <div>R² = 0.67</div>
                <div>MRU Research Days</div>
              </div>
            </div>
            <p className="text-base font-bold text-base-content tracking-wide">Anscombe&apos;s Quartet</p>
            <p className="text-xs text-base-content/70 mt-1">Vectorized Regression &amp; Visual Data Analysis</p>
          </div>
        ) : (
          <div className="h-full w-full flex items-center justify-center bg-base-200 text-base-content/60 text-sm font-mono">
            {project.title}
          </div>
        )}

        {/* Badge Overlay */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          {isFlagship && (
            <span className="badge badge-primary font-semibold text-xs shadow-md">
              Flagship Project
            </span>
          )}
          {(project.slug === 'goguesser' || project.slug === 'assembly-board-game') && (
            <span className="badge badge-success font-semibold text-xs shadow-md text-slate-950">
              Shipped App
            </span>
          )}
          {project.slug === 'defender-remake-atari-st' && (
            <span className="badge badge-accent font-semibold text-xs shadow-md text-slate-950">
              Low-Level Systems
            </span>
          )}
          {project.slug === 'anscombes-quartet-research' && (
            <span className="badge badge-secondary font-semibold text-xs shadow-md">
              Presented Research
            </span>
          )}
        </div>
      </div>

      {/* Content Column */}
      <div className="flex flex-col justify-between flex-1">
        {/* Card Body */}
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-base-content tracking-tight group-hover:text-primary transition-colors">
              <a href={caseStudyHref} className="hover:underline focus:outline-none focus:text-primary">
                {project.title}
              </a>
            </h3>
            <p className="text-sm text-base-content/85 leading-relaxed">
              {project.shortDescription || project.description}
            </p>
            {project.highlight && (
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-primary/10 border border-primary/25 font-mono text-[11px] font-semibold text-primary">
                {project.highlight}
              </div>
            )}
            {project.traction && project.traction.items.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1">
                {project.traction.items.slice(0, 2).map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-baseline gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary"
                  >
                    <span className="text-sm font-extrabold">{item.value}</span>
                    <span className="text-base-content/70">{item.label}</span>
                  </span>
                ))}
                <span className="text-[11px] text-base-content/55">as of {project.traction.asOf}</span>
              </div>
            )}
          </div>

          {/* Tags */}
          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tags.slice(0, 5).map((tag) => (
                <a
                  key={tag}
                  href={tagPath(tag)}
                  className="tag-badge"
                  style={{ '--tag-hue': getTagHue(tag) } as CSSProperties}
                >
                  {tag}
                </a>
              ))}
              {project.tags.length > 5 && (
                <span className="text-[11px] font-medium text-base-content/60 self-center pl-1">
                  +{project.tags.length - 5} more
                </span>
              )}
            </div>
          )}
        </div>

      {/* Action Footer: direct demo / source / store links plus the case study */}
      <div className="px-6 pb-6 pt-3 border-t border-base-content/10 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm rounded-full font-medium"
            >
              {project.demoLabel || 'Live demo'}
              <span className="sr-only"> for {project.title}</span> ↗
            </a>
          )}
          {project.downloadUrl && (
            <a
              href={project.downloadUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm rounded-full font-medium"
            >
              Steam<span className="sr-only"> listing for {project.title}</span> ↗
            </a>
          )}
          {project.appStoreUrl && (
            <a
              href={project.appStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-neutral btn-sm rounded-full font-medium"
            >
              App Store<span className="sr-only"> listing for {project.title}</span> ↗
            </a>
          )}
          {project.playStoreUrl && (
            <a
              href={project.playStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-accent btn-sm rounded-full font-medium text-slate-950"
            >
              Google Play<span className="sr-only"> listing for {project.title}</span> ↗
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-sm rounded-full font-medium"
            >
              Source<span className="sr-only"> code for {project.title}</span> ↗
            </a>
          )}
          <a
            href={caseStudyHref}
            className="btn btn-ghost btn-sm rounded-full font-medium text-primary ml-auto"
          >
            {caseStudyLabel}
          </a>
        </div>
        {project.demoNote && (
          <p className="text-[11px] text-base-content/60 leading-snug">{project.demoNote}</p>
        )}
      </div>
    </div>
  </article>
);
}
