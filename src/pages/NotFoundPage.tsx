export function NotFoundPage() {
  return (
    <main id="main-content" className="site-main flex-1 py-12" tabIndex={-1}>
      <div className="content-card mx-auto max-w-2xl space-y-5 p-8 text-center sm:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">404</p>
        <h1 className="text-4xl font-extrabold tracking-tight text-base-content">Page not found</h1>
        <p className="text-base leading-relaxed text-base-content/80">
          The page you requested could not be found. It may have moved, or the link may be out of
          date.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a href="/" className="btn btn-primary rounded-full px-6">
            Back to Home
          </a>
          <a href="/other_projects" className="btn btn-outline rounded-full px-6">
            Browse Projects
          </a>
          <a href="/tech-stack" className="btn btn-ghost rounded-full px-6">
            Tech Stack
          </a>
        </div>
      </div>
    </main>
  );
}