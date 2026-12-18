import type { Project } from '../types';

export function ProjectClip({ project, compact = false }: { project: Project; compact?: boolean }) {
  const clip = project.demoClip;
  if (!clip) return null;

  return (
    <figure className={compact ? 'h-full bg-black' : 'space-y-2'}>
      <video
        className={compact ? 'h-full w-full object-contain' : 'w-full rounded-xl'}
        src={clip.src}
        poster={project.thumbnail}
        controls
        playsInline
        muted
        preload={compact ? 'none' : 'metadata'}
        aria-label={`${project.title} demo`}
        aria-describedby={`${project.slug}-caption`}
      >
        <a href={clip.src}>Watch the {project.title} demo (MP4)</a>
      </video>
      <figcaption
        id={`${project.slug}-caption`}
        className={compact ? 'sr-only' : 'text-xs leading-relaxed text-base-content/75'}
      >
        {clip.caption}
      </figcaption>
    </figure>
  );
}
