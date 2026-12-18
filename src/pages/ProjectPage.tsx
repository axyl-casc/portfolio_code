import { useState, type CSSProperties } from 'react';
import { projects } from '../projects';
import type { Project } from '../types';
import { getTagHue } from '../utils/tagColors';
import { tagPath, tagsMatch } from '../utils/tags';
import { FadeImage } from '../components/FadeImage';
import { BadukPosition } from '../components/BadukPosition';
import { ProjectClip } from '../components/ProjectClip';

export function ProjectPage({ project }: { project: Project }) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const hasGallery = project.gallery && project.gallery.length > 0;
  const currentImage = hasGallery ? project.gallery![selectedImageIndex] : null;

  const backHref = project.section === 'other' ? '/other_projects' : '/#projects';
  const backLabel = project.section === 'other' ? '← Back to Other Projects' : '← Back to Featured Projects';
  const relatedProjects = projects
    .filter(
      (item) =>
        item.slug !== project.slug &&
        item.tags.some((tag) => project.tags.some((projectTag) => tagsMatch(projectTag, tag)))
    )
    .slice(0, 3);

  const paragraphs: string[] = Array.isArray(project.longDescription)
    ? project.longDescription
    : (project.longDescription || project.shortDescription || project.description || '')
        .split(/\n\n+/)
        .filter(Boolean);

  // Extract YouTube ID if present
  let youtubeEmbedUrl: string | null = null;
  if (project.videoUrl) {
    if (project.videoUrl.includes('youtu.be/')) {
      const id = project.videoUrl.split('youtu.be/')[1]?.split(/[?#]/)[0];
      if (id) youtubeEmbedUrl = `https://www.youtube.com/embed/${id}`;
    } else if (project.videoUrl.includes('youtube.com/watch')) {
      const params = new URLSearchParams(project.videoUrl.split('?')[1]);
      const id = params.get('v');
      if (id) youtubeEmbedUrl = `https://www.youtube.com/embed/${id}`;
    }
  }

  const liveUrl = project.demoUrl || (!project.projectUrl?.includes('github.com') ? project.projectUrl : undefined);

  return (
    <main id="main-content" className="site-main flex-1 space-y-10 py-6" tabIndex={-1}>
      {/* Top Header Card */}
      <section className="max-w-5xl mx-auto content-card p-5 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 lg:gap-6">
          <div className="space-y-3 min-w-0 flex-1">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-base-content">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-base-content/85 max-w-3xl leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          {/* Action CTAs */}
          <div className={`flex flex-wrap items-center gap-2 sm:gap-3 self-start lg:justify-end ${project.demoNote ? 'lg:max-w-sm' : 'lg:max-w-md'}`}>
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm sm:btn-md rounded-full sm:px-6 shadow-md"
              >
                {project.demoLabel || 'Live Project'} ↗
              </a>
            ) : project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm sm:btn-md rounded-full px-6 shadow-md inline-flex items-center gap-2 group"
              >
                <svg
                  className="w-4 h-4 fill-current shrink-0"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span>GitHub Repository</span>
                <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            ) : null}

            {project.appStoreUrl && (
              <a
                href={project.appStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-neutral btn-sm sm:btn-md rounded-full px-6 shadow-md font-semibold"
              >
                App Store ↗
              </a>
            )}

            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-accent btn-sm sm:btn-md rounded-full px-6 shadow-md text-slate-950 font-semibold"
              >
                Google Play ↗
              </a>
            )}

            {project.pdfUrl && (
              <a
                href={project.pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm sm:btn-md rounded-full px-6 shadow-md"
              >
                Presentation Slides (PDF) ↗
              </a>
            )}

            {project.downloadUrl && (
              <a
                href={project.downloadUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm sm:btn-md rounded-full px-6 shadow-md"
              >
                View on Steam ↗
              </a>
            )}

            {liveUrl && project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-sm sm:btn-md rounded-full sm:px-6 font-medium inline-flex items-center gap-2 group"
              >
                <svg
                  className="w-4 h-4 fill-current shrink-0"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span>Source</span>
                <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            )}
            {project.demoNote && (
              <p className="w-full text-sm leading-snug text-base-content/80 lg:text-right">
                {project.demoNote}
              </p>
            )}
          </div>
        </div>

        {project.decision && (
          <div className={`grid items-center gap-5 border-t border-base-content/10 pt-6 ${project.demoClip ? 'md:grid-cols-[1.3fr_1fr]' : ''}`}>
            {project.demoClip && <ProjectClip project={project} />}
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-primary">{project.decision.title}</h2>
              <p className="leading-relaxed text-base-content/85">{project.decision.description}</p>
            </div>
            {project.slug === 'beginner-go-ai-game' && <BadukPosition />}
          </div>
        )}

        {/* Traction */}
        {project.traction && project.traction.items.length > 0 && (
          <div className="space-y-1.5 pt-2">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {project.traction.items.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-base-content/10 bg-base-200/50 p-3 text-center"
                >
                  <div className="text-xl font-extrabold text-primary">{item.value}</div>
                  <div className="text-[11px] text-base-content/70 leading-tight mt-0.5">{item.label}</div>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-base-content/60">Figures as of {project.traction.asOf}.</p>
          </div>
        )}

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-base-content/10">
            {project.tags.map((tag) => (
              <a
                key={tag}
                href={tagPath(tag)}
                className="tag-badge"
                style={{ '--tag-hue': getTagHue(tag) } as CSSProperties}
              >
                {tag}
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Interactive Screenshot Gallery (if available) */}
      {hasGallery && currentImage && (
        <section className="max-w-5xl mx-auto content-card overflow-hidden shadow-lg p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-base-content">
              Project Visuals &amp; Screenshots
            </h2>
            <span className="text-xs font-semibold text-base-content/60">
              {selectedImageIndex + 1} of {project.gallery!.length}
            </span>
          </div>

          {/* Main Selected Image */}
          <div
            className="relative w-full h-[50vh] sm:h-[62vh] lg:h-[70vh] min-h-[340px] max-h-[720px] overflow-hidden rounded-2xl bg-base-300/30 border border-base-content/10 shadow-inner flex items-center justify-center p-2 sm:p-4"
          >
            <FadeImage
              src={currentImage.src}
              alt={currentImage.caption || `${project.title} screenshot`}
              wrapperClassName="h-full w-full flex items-center justify-center"
              className="max-h-full max-w-full w-auto h-auto object-contain rounded-xl shadow-sm"
            />
          </div>

          {currentImage.caption && (
            <p className="text-xs sm:text-sm text-center text-base-content/75 italic">
              {currentImage.caption}
            </p>
          )}

          {/* Thumbnail Strip */}
          {project.gallery!.length > 1 && (
            // Leave room for the selected thumbnail's scale and ring at both scroll edges.
            <div className="flex gap-2.5 overflow-x-auto p-2">
              {project.gallery!.map((item, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative shrink-0 w-20 sm:w-24 aspect-[16/10] rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImageIndex === index
                      ? 'border-primary ring-2 ring-primary/30 scale-105'
                      : 'border-base-content/15 opacity-70 hover:opacity-100'
                  }`}
                  aria-label={`View image ${index + 1}`}
                >
                  <FadeImage
                    src={item.src}
                    alt=""
                    wrapperClassName="w-full h-full flex items-center justify-center bg-base-300/40"
                    className="max-h-full max-w-full w-auto h-auto object-contain p-0.5"
                    showSkeleton={false}
                  />
                </button>
              ))}
            </div>
          )}

        </section>
      )}

      {/* App Store Peak Rankings */}
      {project.storeRankings && project.storeRankings.length > 0 && (
        <section className="max-w-5xl mx-auto content-card p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-base-content/10 pb-3">
            <div className="min-w-0 flex-1 space-y-1">
              <h2 className="text-xl font-bold text-primary">App Store Peak Rankings</h2>
              <p className="text-sm text-base-content/70 leading-relaxed">
                Peak positions reached in December 2026. Compiled continues to chart in Canada&apos;s paid App Store rankings.
              </p>
            </div>
            <span className="badge badge-outline text-xs whitespace-nowrap py-2 px-3 h-auto leading-tight shrink-0 font-medium">
              Dec 2026
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {project.storeRankings.map((ranking) => (
              <figure
                key={`${ranking.region}-${ranking.rank}`}
                className="flex flex-col gap-3 rounded-2xl border border-base-content/10 bg-base-200/40 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="badge badge-primary badge-sm font-semibold whitespace-nowrap py-1.5 px-2.5 h-auto leading-tight">
                    Peak
                  </span>
                  <span className="badge badge-outline badge-sm whitespace-nowrap">{ranking.region}</span>
                </div>

                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="text-3xl font-extrabold tracking-tight text-primary">{ranking.rank}</span>
                  <span className="text-sm font-semibold text-base-content">{ranking.label}</span>
                </div>

                <a
                  href={ranking.src}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-xl border border-base-content/10 bg-base-300/20 p-2 transition-colors hover:border-primary/40"
                  aria-label={`View full-size App Store ranking screenshot for ${ranking.label} (${ranking.region})`}
                  title="View full-size screenshot"
                >
                  <FadeImage
                    src={ranking.src}
                    alt={`App Store Top Downloaded Paid Apps chart showing Compiled ranked ${ranking.rank} in ${ranking.label} (${ranking.region})`}
                    wrapperClassName="flex w-full items-center justify-center"
                    className="h-auto w-auto max-h-[60vh] max-w-full object-contain rounded-lg sm:max-h-[620px]"
                  />
                </a>

                {ranking.caption && (
                  <figcaption className="text-center text-[11px] sm:text-xs text-base-content/65 leading-relaxed">
                    {ranking.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* YouTube Video Embed (if available) */}
      {youtubeEmbedUrl && (
        <section className="max-w-5xl mx-auto content-card p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-bold text-base-content">Gameplay Demonstration Video</h2>
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-md border border-base-content/10 bg-black">
            <iframe
              src={youtubeEmbedUrl}
              title={`${project.title} Video`}
              className="w-full h-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>
      )}

      {/* Detailed Case Study Sections (if available) */}
      {project.caseStudy ? (
        <section className="max-w-5xl mx-auto space-y-8">
          {/* Overview */}
          <div className="content-card p-6 sm:p-8 space-y-3">
            <h2 className="text-xl font-bold text-primary">Overview</h2>
            <p className="text-base text-base-content/85 leading-relaxed">
              {project.caseStudy.overview}
            </p>
          </div>

          {/* Key Features & Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="content-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-bold text-primary">Key Features &amp; Engineering Highlights</h2>
              <ul className="grid sm:grid-cols-2 gap-3 text-sm sm:text-base text-base-content/85 leading-relaxed">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-base-200/50 border border-base-content/10">
                    <span className="text-primary font-bold text-base shrink-0">✦</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="content-card p-6 sm:p-8 space-y-3 border-error/20 bg-error/5">
              <div className="flex items-center gap-2">
                <span className="text-xl">⚠️</span>
                <h2 className="text-lg font-bold text-base-content">The Problem</h2>
              </div>
              <p className="text-sm sm:text-base text-base-content/85 leading-relaxed">
                {project.caseStudy.problem}
              </p>
            </div>

            <div className="content-card p-6 sm:p-8 space-y-3 border-success/20 bg-success/5">
              <div className="flex items-center gap-2">
                <span className="text-xl">💡</span>
                <h2 className="text-lg font-bold text-base-content">The Solution</h2>
              </div>
              <p className="text-sm sm:text-base text-base-content/85 leading-relaxed">
                {project.caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Technical Architecture */}
          {project.caseStudy.architectureDiagram && (
            <div className="content-card p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-primary">Technical Architecture</h2>
                <span className="badge badge-outline text-xs whitespace-nowrap py-2 px-3 h-auto leading-tight shrink-0 font-medium">System Design</span>
              </div>

              <div className="overflow-x-auto rounded-2xl bg-base-300/40 p-4 sm:p-6 border border-base-content/10">
                <pre className="font-mono text-xs sm:text-sm text-base-content leading-snug select-all">
                  {project.caseStudy.architectureDiagram}
                </pre>
              </div>

              {project.caseStudy.architectureDescription && (
                <p className="text-sm sm:text-base text-base-content/85 leading-relaxed pt-2">
                  {project.caseStudy.architectureDescription}
                </p>
              )}
            </div>
          )}

          {/* Verification & Balance */}
          {project.caseStudy.verification && (
            <div className="content-card p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-primary">Verification &amp; Balance</h2>
                <span className="badge badge-outline text-xs whitespace-nowrap py-2 px-3 h-auto leading-tight shrink-0 font-medium">Quality Gate</span>
              </div>

              <p className="text-sm sm:text-base text-base-content/85 leading-relaxed">
                {project.caseStudy.verification.summary}
              </p>

              {project.caseStudy.verification.metrics && project.caseStudy.verification.metrics.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {project.caseStudy.verification.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-base-content/10 bg-base-200/50 p-3 text-center"
                    >
                      <div className="text-xl font-extrabold text-primary">{metric.value}</div>
                      <div className="text-[11px] text-base-content/70 leading-tight mt-0.5">{metric.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {project.caseStudy.verification.steps && project.caseStudy.verification.steps.length > 0 && (
                <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {project.caseStudy.verification.steps.map((step, idx) => (
                    <li
                      key={step.title}
                      className="p-4 rounded-xl bg-base-200/60 border border-base-content/10 space-y-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="badge badge-primary badge-sm font-bold">{idx + 1}</span>
                        <h3 className="font-bold text-sm text-base-content">{step.title}</h3>
                      </div>
                      <p className="text-xs text-base-content/80 leading-relaxed">{step.description}</p>
                    </li>
                  ))}
                </ol>
              )}

              {project.caseStudy.verification.highlights && project.caseStudy.verification.highlights.length > 0 && (
                <ul className="grid sm:grid-cols-2 gap-3 text-sm text-base-content/85 leading-relaxed">
                  {project.caseStudy.verification.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-base-200/50 border border-base-content/10"
                    >
                      <span className="text-primary font-bold text-base shrink-0">✦</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Key Engineering Decisions */}
          {project.caseStudy.keyDecisions && project.caseStudy.keyDecisions.length > 0 && (
            <div className="content-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-bold text-primary">Key Engineering Decisions</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.caseStudy.keyDecisions.map((decision, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-base-200/60 border border-base-content/10 space-y-1.5"
                  >
                    <h3 className="font-bold text-sm sm:text-base text-base-content">
                      {decision.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-base-content/80 leading-relaxed">
                      {decision.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technical Challenges */}
          {project.caseStudy.challenges && project.caseStudy.challenges.length > 0 && (
            <div className="content-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-bold text-primary">Challenges &amp; Solutions</h2>
              <div className="space-y-3">
                {project.caseStudy.challenges.map((challenge, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-base-200/60 border border-base-content/10 space-y-1.5"
                  >
                    <h3 className="font-bold text-sm sm:text-base text-base-content">
                      {challenge.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-base-content/80 leading-relaxed">
                      {challenge.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Results & Impact */}
          {project.caseStudy.results && project.caseStudy.results.length > 0 && (
            <div className="content-card p-6 sm:p-8 space-y-3 border-primary/30">
              <h2 className="text-xl font-bold text-primary">Results &amp; Impact</h2>
              <ul className="space-y-2 text-sm sm:text-base text-base-content/85 leading-relaxed">
                {project.caseStudy.results.map((result, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {/* Limitations & Next Steps */}
          {project.caseStudy.limitations && project.caseStudy.limitations.length > 0 && (
            <div className="content-card p-6 sm:p-8 space-y-3 border-base-content/20">
              <h2 className="text-xl font-bold text-base-content">Limitations &amp; Next Steps</h2>
              <ul className="space-y-2 text-sm sm:text-base text-base-content/85 leading-relaxed">
                {project.caseStudy.limitations.map((limitation, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-base-content/50 font-bold">→</span>
                    <span>{limitation}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      ) : (
        /* Standard Project Description & Highlights for other projects */
        <section className="max-w-5xl mx-auto content-card p-6 sm:p-10 space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-primary">About the Project</h2>
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="text-base-content/85 leading-relaxed text-base sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-base-content/10">
              <h3 className="text-lg font-bold tracking-tight text-base-content">
                Key Features &amp; Engineering Highlights
              </h3>
              <ul className="list-disc list-inside space-y-2 text-base-content/85 leading-relaxed text-base">
                {project.highlights.map((highlight, index) => (
                  <li key={index} className="pl-1">
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="max-w-5xl mx-auto content-card p-6 sm:p-8 space-y-4">
          <div className="border-b border-base-content/10 pb-3">
            <h2 className="text-xl font-bold text-primary">Related Projects</h2>
            <p className="mt-1 text-sm text-base-content/70">
              Other work that shares technologies or themes with {project.title}.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {relatedProjects.map((related) => (
              <a
                key={related.slug}
                href={`/projects/${related.slug}`}
                className="rounded-xl border border-base-content/10 bg-base-200/50 p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-base-200"
              >
                <h3 className="font-bold text-base text-base-content">{related.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-base-content/70 line-clamp-3">
                  {related.shortDescription}
                </p>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Navigation Row */}
      <div className="max-w-5xl mx-auto flex items-center pt-4">
        <a href={backHref} className="btn btn-outline rounded-full px-6 font-medium">
          {backLabel}
        </a>
      </div>
    </main>
  );
}
