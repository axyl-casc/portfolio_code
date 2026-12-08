import { useRef, useState, type CSSProperties } from "react";
import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../projects";
import { experienceItems } from "../experience";
import { educationItems, type EducationItem } from "../education";
import { hobbies } from "../hobbies";
import { getTagHue } from "../utils/tagColors";
import { tagPath } from "../utils/tags";
import resumeUrl from "../assets/Axyl - Resume.pdf?url";
import profilePicture from "../assets/images/pfp/resized_pfp.jpeg";

function DegreePreview({ diploma }: { diploma: NonNullable<EducationItem["diploma"]> }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label="Open degree image preview"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="block w-full max-w-xs shrink-0 cursor-zoom-in overflow-hidden rounded-xl border border-base-content/10 bg-base-200/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <img
          {...diploma.preview}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </button>

      <dialog ref={dialogRef} className="modal" aria-label="Degree image preview">
        <div className="modal-box flex max-h-[calc(100dvh-2rem)] max-w-5xl flex-col gap-2 p-4">
          <form method="dialog" className="flex justify-end">
            <button type="submit" className="btn btn-circle btn-ghost btn-sm text-xl" aria-label="Close preview">
              ×
            </button>
          </form>

          <img
            src={diploma.imageUrl}
            alt={diploma.preview.alt}
            loading="lazy"
            decoding="async"
            className="mx-auto block max-h-[calc(100dvh-9rem)] max-w-full rounded-lg object-contain"
          />

          <a
            href={diploma.pdfUrl}
            download="Axyl Carefoot-Schulz - Degree.pdf"
            className="btn btn-outline btn-sm self-center rounded-full"
          >
            Download PDF
          </a>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button type="submit" tabIndex={-1}>Close preview</button>
        </form>
      </dialog>
    </>
  );
}

export function HomePage() {
  const [isProfileLoaded, setIsProfileLoaded] = useState(
    () =>
      typeof document === 'undefined' ||
      document.documentElement.dataset.prerendered === 'true'
  );

  const featuredProjects = projects.filter((p) => p.section === "featured");
  const flagshipProject = featuredProjects.find((p) => p.slug === "beginner-go-ai-game");
  const otherFeatured = featuredProjects.filter((p) => p.slug !== "beginner-go-ai-game");

  const homeEducation = educationItems.filter((item) =>
    item.title.toLowerCase().includes("bachelor") || item.meta.toLowerCase().includes("mount royal")
  );

  // Filter experience: professional & technical roles only
  const professionalExperience = experienceItems.filter(
    (item) => !item.title.toLowerCase().includes("referee")
  );

  return (
    <main id="main-content" className="site-main space-y-16 py-4" tabIndex={-1}>
      {/* ─── HERO SECTION ─── */}
      <section className="relative overflow-hidden rounded-3xl border border-base-content/10 bg-base-100/90 p-8 sm:p-12 shadow-xl backdrop-blur-xl">
        <div className="flex flex-col-reverse lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
          <div className="space-y-6 max-w-2xl">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
              Applied AI Software Engineer · Calgary, Alberta
            </div>

            {/* Main heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-base-content">
                Axyl Carefoot-Schulz
              </h1>
            </div>

            {/* Grounded pitch */}
            <p className="text-base sm:text-lg text-base-content/85 leading-relaxed">
              I build and ship applied-AI products: an explainable Go engine with an on-device LLM on Steam,
              a commercial iOS and Android strategy game on the App Store and Google Play, and a real-time
              multi-user web service. BSc Computer Science (Mount Royal University, 2026) with a Mathematics
              cognate. Open to applied AI, AI systems, R&amp;D, and full-stack product roles in Calgary or remote.
            </p>

            {/* Shipped traction strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {[
                { value: "2", label: "Commercial products shipped" },
                { value: "#5", label: "Peak — Apple Canada Education Top Paid" },
                { value: "~40", label: "Monthly active players (Compiled)" },
                { value: "2", label: "Research presentations" }
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-base-content/10 bg-base-200/50 p-3 text-center"
                >
                  <div className="text-xl font-extrabold text-primary">{stat.value}</div>
                  <div className="text-[11px] text-base-content/70 leading-tight mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Quick Core Tech Strip */}
            <div className="space-y-2 pt-1">
              <div className="flex flex-wrap gap-1.5">
                {[
                  "TypeScript",
                  "JavaScript",
                  "React",
                  "Tailwind CSS",
                  "Node.js",
                  "Express.js",
                  "Python",
                  "C / C++",
                  "SQL",
                  "Linux"
                ].map((tech) => (
                  <a
                    key={tech}
                    href={tagPath(tech)}
                    className="tag-badge"
                    style={{ "--tag-hue": getTagHue(tech) } as CSSProperties}
                  >
                    {tech}
                  </a>
                ))}
              </div>
            </div>

            {/* Strong CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="https://github.com/axyl-casc"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline hero-cta rounded-full px-6 font-medium gap-2 border-base-content/25 text-base-content hover:bg-base-200 hover:text-base-content hover:border-base-content/50 transition-all shadow-sm hover:shadow hover:-translate-y-0.5 group"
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
                <span>GitHub</span>
                <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost hero-cta rounded-full px-6 font-semibold text-primary hover:bg-primary/10 border border-primary/30 hover:border-primary/60 transition-all shadow-sm hover:shadow hover:-translate-y-0.5 gap-2 group"
              >
                <span>Résumé (PDF)</span>
                <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
              <a
                href="mailto:axylschulz0@gmail.com"
                className="btn btn-outline hero-cta rounded-full px-6 font-medium gap-2 border-base-content/25 text-base-content hover:bg-base-200 hover:text-base-content hover:border-base-content/50 transition-all shadow-sm hover:shadow hover:-translate-y-0.5"
              >
                <span>Email Me</span>
              </a>
              <a
                href="https://www.linkedin.com/in/axyl-carefoot-schulz-7b3024200/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost hero-cta rounded-full px-6 font-medium text-base-content/85 hover:bg-base-200 hover:text-base-content transition-all hover:-translate-y-0.5 gap-2"
              >
                <span>LinkedIn</span>
                <span className="text-xs">↗</span>
              </a>
            </div>
          </div>

          {/* Profile Photo */}
          {profilePicture && (
            <div className="flex justify-center lg:justify-end shrink-0">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-primary to-accent opacity-40 blur-lg transition duration-500 group-hover:opacity-75" />
                <img
                  src={profilePicture}
                  alt="Axyl Carefoot-Schulz, Applied AI Software Engineer"
                  width={146}
                  height={146}
                  className={`relative h-40 w-40 sm:h-48 sm:w-48 rounded-full object-cover border-4 border-base-100 shadow-2xl transition-all duration-500 ${isProfileLoaded ? "opacity-100 blur-0 scale-100" : "opacity-0 blur-md scale-95"
                    }`}
                  loading="eager"
                  decoding="async"
                  onLoad={() => setIsProfileLoaded(true)}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ─── FEATURED PROJECTS (CENTERPIECE) ─── */}
      <section id="projects" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-base-content/10 pb-4">
          <div>
            <div className="inline-block text-xs font-bold uppercase tracking-wider text-primary mb-1">
              Shipped &amp; Engineered
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-base-content">
              Featured Projects
            </h2>
            <p className="mt-1 text-base text-base-content/75 max-w-2xl leading-relaxed">
              Shipped products and systems: applied AI, real-time multi-user services, a company-internal platform, commercial mobile, and presented research.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/other_projects"
              className="btn btn-outline btn-sm rounded-full font-medium"
            >
              All Projects ({projects.length}) →
            </a>
          </div>
        </div>

        {/* Flagship Highlight (Companion Baduk) */}
        {flagshipProject && (
          <div className="mb-8">
            <ProjectCard project={flagshipProject} isFlagship />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherFeatured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        {/* Explore More Callout */}
        <div className="p-6 rounded-2xl bg-base-200/60 border border-base-content/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-base text-base-content">Want to explore all {projects.length} projects?</h3>
            <p className="text-sm text-base-content/75 mt-0.5">
              Includes software tools, custom computer builds, a Raspberry Pi handheld, and a Debian home lab.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a href="/other_projects" className="btn btn-primary btn-sm rounded-full w-full sm:w-auto text-center justify-center">
              Explore All Projects →
            </a>
            <a href="/tech-stack" className="btn btn-outline btn-sm rounded-full w-full sm:w-auto text-center justify-center">
              Interactive Tech Stacks ↗
            </a>
          </div>
        </div>
      </section>

      {/* ─── APPLIED AI & INTELLIGENT SYSTEMS ─── */}
      <section id="applied-ai" data-reveal className="space-y-6 scroll-mt-24">
        <div className="border-b border-base-content/10 pb-3">
          <div className="inline-block text-xs font-bold uppercase tracking-wider text-primary mb-1">
            Applied AI &amp; Intelligence
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-base-content">
            Applied AI Systems
          </h2>
          <p className="mt-1 text-base text-base-content/75 max-w-3xl leading-relaxed">
            I focus on building transparent, explainable AI software and algorithmic systems rather than treating AI as an opaque black box.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          <div className="content-card p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
                🔍
              </div>
              <h3 className="text-lg font-bold text-base-content">Explainable AI for Go</h3>
              <p className="text-sm text-base-content/85 leading-relaxed">
                Designed a custom Go AI engine that translates complex board topology, cutting points, and liberty counts into human-readable instructional sentences. Avoids opaque neural network outputs in favor of actionable feedback.
              </p>
            </div>
            <div className="text-xs text-primary font-semibold pt-3 border-t border-base-content/10">
              Showcase: Companion Baduk
            </div>
          </div>

          <div className="content-card p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center font-bold text-lg">
                🌲
              </div>
              <h3 className="text-lg font-bold text-base-content">Search &amp; Heuristic Evaluation</h3>
              <p className="text-sm text-base-content/85 leading-relaxed">
                Experience implementing Monte Carlo tree search, heuristic state-space pruning, combinatorial constraint solvers, and linear algebra regression models (NumPy / SymPy) across games and data science.
              </p>
            </div>
            <div className="text-xs text-secondary font-semibold pt-3 border-t border-base-content/10">
              Showcase: Monte Carlo Rollouts &amp; Anscombe
            </div>
          </div>

          <div className="content-card p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center font-bold text-lg">
                ⚡
              </div>
              <h3 className="text-lg font-bold text-base-content">On-Device LLM in a Shipped Product</h3>
              <p className="text-sm text-base-content/85 leading-relaxed">
                Companion Baduk ships with a local language model, used with neural network engines to explain Go moves in plain language. Inference stays on-device with no cloud API costs, and generative AI use is disclosed on the Steam store page.
              </p>
            </div>
            <a
              href="https://axyl-casc.github.io/CompanionBadukWebsite/"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-accent font-semibold pt-3 border-t border-base-content/10 hover:underline"
            >
              Showcase: Companion Baduk ↗
            </a>
          </div>
        </div>

        <p className="text-xs text-base-content/60 leading-relaxed">
          Workflow: I draft code with AI assistants (Cursor, Claude, OpenCode), then verify with type-checks, automated tests where they exist, and manual review before shipping.
        </p>
      </section>

      {/* ─── TECHNICAL SKILLS (STREAMLINED HIERARCHY) ─── */}
      <section id="skills" data-reveal className="space-y-6 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-base-content/10 pb-3">
          <div>
            <div className="inline-block text-xs font-bold uppercase tracking-wider text-primary mb-1">
              Proficiencies &amp; Tooling
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-base-content">
              Technical Skills
            </h2>
            <p className="mt-1 text-base text-base-content/75 max-w-2xl leading-relaxed">
              Every entry is tied to evidence (shipped projects, coursework, or honest familiarity) instead of self-assigned star ratings.
            </p>
          </div>
          <a
            href="/tech-stack"
            className="btn btn-outline btn-primary btn-sm rounded-full self-start sm:self-auto shrink-0"
          >
            Interactive Tech Stacks →
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Core Technologies */}
          <div className="content-card p-6 space-y-3 border-primary/30">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-primary">Core Technologies</h3>
              <span className="badge badge-primary badge-xs">Daily Stack</span>
            </div>
            <p className="text-xs text-base-content/75">
              The languages and platforms I build with most frequently and fluently:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["TypeScript", "JavaScript", "Python", "C / C++", "SQL", "React", "Node.js"].map((t) => (
                <a
                  key={t}
                  href={tagPath(t)}
                  className="tag-badge"
                  style={{ "--tag-hue": getTagHue(t) } as CSSProperties}
                >
                  {t}
                </a>
              ))}
            </div>
          </div>

          {/* Applied AI & Research */}
          <div className="content-card p-6 space-y-3 border-secondary/30">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-secondary">Applied AI &amp; Research</h3>
              <span className="badge badge-secondary badge-xs">Shipped + Presented</span>
            </div>
            <p className="text-xs text-base-content/75">
              Engineered AI systems and presented mathematical research:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Applied AI", "On-device LLM", "Monte Carlo Search", "Heuristic Evaluation", "NumPy", "SymPy", "Matplotlib"].map((t) => (
                <a
                  key={t}
                  href={tagPath(t)}
                  className="tag-badge"
                  style={{ "--tag-hue": getTagHue(t) } as CSSProperties}
                >
                  {t}
                </a>
              ))}
            </div>
          </div>

          {/* Frontend */}
          <div className="content-card p-6 space-y-3">
            <h3 className="text-base font-bold text-base-content">Frontend Development</h3>
            <p className="text-xs text-base-content/75">
              Accessible user interfaces, single-page architectures, and responsive styling:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["React 18", "Tailwind CSS", "HTML5 / CSS3", "TSX", "DaisyUI", "Plotly.js", "WGo.js"].map((t) => (
                <a
                  key={t}
                  href={tagPath(t)}
                  className="tag-badge"
                  style={{ "--tag-hue": getTagHue(t) } as CSSProperties}
                >
                  {t}
                </a>
              ))}
            </div>
          </div>

          {/* Backend & APIs */}
          <div className="content-card p-6 space-y-3">
            <h3 className="text-base font-bold text-base-content">Backend &amp; Runtimes</h3>
            <p className="text-xs text-base-content/75">
              Application servers, API design, IPC, and real-time synchronization:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Node.js", "Express.js", "Socket.IO", "REST APIs", "IPC", "WebSockets"].map((t) => (
                <a
                  key={t}
                  href={tagPath(t)}
                  className="tag-badge"
                  style={{ "--tag-hue": getTagHue(t) } as CSSProperties}
                >
                  {t}
                </a>
              ))}
            </div>
          </div>

          {/* Data & Storage */}
          <div className="content-card p-6 space-y-3">
            <h3 className="text-base font-bold text-base-content">Data &amp; Storage</h3>
            <p className="text-xs text-base-content/75">
              Relational schemas, query optimization, local storage, and mathematical data:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["SQLite", "MySQL", "Supabase (Postgres)", "NumPy", "SymPy", "Matplotlib", "Relational Modeling"].map((t) => (
                <a
                  key={t}
                  href={tagPath(t)}
                  className="tag-badge"
                  style={{ "--tag-hue": getTagHue(t) } as CSSProperties}
                >
                  {t}
                </a>
              ))}
            </div>
          </div>

          {/* Tools & Infrastructure */}
          <div className="content-card p-6 space-y-3">
            <h3 className="text-base font-bold text-base-content">Tools &amp; DevOps</h3>
            <p className="text-xs text-base-content/75">
              Build workflows, CI/CD automation, version hygiene, and environments:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Git", "GitHub Pages", "Linux / POSIX", "Vite", "VS Code", "Shell Scripting"].map((t) => (
                <a
                  key={t}
                  href={tagPath(t)}
                  className="tag-badge"
                  style={{ "--tag-hue": getTagHue(t) } as CSSProperties}
                >
                  {t}
                </a>
              ))}
            </div>
          </div>

          {/* Testing & Verification */}
          <div className="content-card p-6 space-y-3">
            <h3 className="text-base font-bold text-base-content">Testing &amp; Verification</h3>
            <p className="text-xs text-base-content/75">
              Automated checks that exist today, linked to their source:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Automated Testing", "Node.js Test Runner", "TypeScript"].map((t) => (
                <a
                  key={t}
                  href={tagPath(t)}
                  className="tag-badge"
                  style={{ "--tag-hue": getTagHue(t) } as CSSProperties}
                >
                  {t}
                </a>
              ))}
            </div>
            <a
              href="https://github.com/axyl-casc/GoGuesser/tree/main/test"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-primary font-semibold hover:underline"
            >
              GoGuesser node --test suite ↗
            </a>
          </div>

        </div>
      </section>

      {/* ─── WORK EXPERIENCE (CONDENSED 3-5 BULLETS) ─── */}
      <section id="experience" data-reveal className="space-y-6 scroll-mt-24">
        <div className="border-b border-base-content/10 pb-3">
          <div className="inline-block text-xs font-bold uppercase tracking-wider text-primary mb-1">
            Career Background
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-base-content">
            Work Experience
          </h2>
          <p className="mt-1 text-base text-base-content/75 max-w-2xl leading-relaxed">
            Professional engineering, technical education, and systems troubleshooting experience.
          </p>
        </div>

        <div className="space-y-6">
          {professionalExperience.map((item) => (
            <div key={item.title} className="content-card p-6 sm:p-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="text-xl font-bold text-base-content">{item.title}</h3>
                <span className="text-xs font-semibold text-primary">{item.meta}</span>
              </div>

              <ul className="space-y-2.5 text-sm text-base-content/85 leading-relaxed">
                {item.title.includes("Infinite Mind") ? (
                  <>
                    <li>• Built and maintained an internal documentation and knowledge platform using Quartz 4, React, TypeScript, and Markdown to streamline cross-functional onboarding and developer collaboration.</li>
                    <li>• Developed an accessibility-focused resource portal supporting neurodivergent users and partners with high-contrast, clear information hierarchy and inclusive UI patterns.</li>
                    <li>• Designed and delivered interactive Java programming curriculum for children using Robocode, teaching object-oriented fundamentals and logic through game-based exercises.</li>
                    <li>• Engineered automated Python (Pillow) image optimization scripts integrated into build pipelines and managed continuous deployment workflows to GitHub Pages.</li>
                    <li>• Collaborated closely with technical developers, educators, and leadership to rapidly incorporate feedback and improve usability.</li>
                  </>
                ) : item.title.includes("Tutor") ? (
                  <>
                    <li>• Taught Python, SQL, and Java to 1–5 students per session (ages 10–30), from beginner to intermediate levels.</li>
                    <li>• Designed personalized coding exercises, debugging challenges, and structured lesson plans emphasizing practical software engineering habits.</li>
                    <li>• Guided students through hands-on project implementations, logical reasoning, and algorithm troubleshooting to build technical confidence and independence.</li>
                    <li>• Translated abstract computer science topics into clear, interactive, and approachable demonstrations.</li>
                  </>
                ) : (
                  item.details.slice(0, 3).map((detail) => (
                    <li key={detail}>• {detail}</li>
                  ))
                )}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-base-content/10">
                {item.tags.map((tag) => (
                  <a
                    key={tag}
                    href={tagPath(tag)}
                    className="tag-badge"
                    style={{ "--tag-hue": getTagHue(tag) } as CSSProperties}
                  >
                    {tag}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── EDUCATION ─── */}
      <section id="education" data-reveal className="space-y-6 scroll-mt-24">
        <div className="border-b border-base-content/10 pb-3">
          <div className="inline-block text-xs font-bold uppercase tracking-wider text-primary mb-1">
            Academics &amp; Research
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-base-content">
            Education
          </h2>
        </div>

        <div className="space-y-6">
          {homeEducation.map((item) => (
            <div key={item.title} className="content-card p-6 sm:p-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="text-xl font-bold text-base-content">{item.title}</h3>
                <span className="text-xs font-semibold text-primary">{item.meta}</span>
              </div>

              <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                <div className="flex-1 space-y-2.5 text-sm text-base-content/85 leading-relaxed">
                  {item.diploma ? (
                    <>
                      <p>
                        • <strong>Degree &amp; Cognate:</strong> Bachelor of Science in Computer Science with a Mathematics cognate focused on linear algebra, statistics, graph theory, and network science.
                      </p>
                      <p>
                        • <strong>Senior Capstone:</strong> Designed and developed Companion Baduk, an explainable Go AI desktop application coupling heuristic evaluation with Monte Carlo search.
                      </p>
                      <p>
                        • <strong>Research &amp; Presentations:</strong> Presented exploratory mathematical data analysis and regression replication at Mount Royal University Research Days and the Alberta Mathematics Dialogue (AMD / PIMS).
                      </p>
                      <p>
                        • <strong>Coursework Highlights:</strong> Operating Systems, Data Structures &amp; Algorithms, Software Engineering, Database Management Systems, Computability Theory, Computer Networks, and Artificial Intelligence.
                      </p>
                    </>
                  ) : (
                    item.details.map((detail) => <p key={detail}>• {detail}</p>)
                  )}
                </div>

                {item.diploma && <DegreePreview diploma={item.diploma} />}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-base-content/10">
                {item.tags.map((tag) => (
                  <a
                    key={tag}
                    href={tagPath(tag)}
                    className="tag-badge"
                    style={{ "--tag-hue": getTagHue(tag) } as CSSProperties}
                  >
                    {tag}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── ABOUT ME & PERSONALITY ─── */}
      <section id="about" data-reveal className="space-y-6 scroll-mt-24">
        <div className="border-b border-base-content/10 pb-3">
          <div className="inline-block text-xs font-bold uppercase tracking-wider text-primary mb-1">
            Personal Background
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-base-content">
            About Me
          </h2>
        </div>

        <div className="content-card p-6 sm:p-8 space-y-4 text-base text-base-content/85 leading-relaxed">
          <p>
            I&apos;m a Computer Science graduate from Mount Royal University who enjoys building software that combines practical engineering with interesting technical problems. My work ranges from React and Node.js applications to systems programming and applied AI.
          </p>

          <p>
            Recently, I&apos;ve focused on building and shipping interactive software, including an explainable Go AI, web applications, and developer tools. I enjoy working across the stack, whether that means designing responsive interfaces, tuning search algorithms, or debugging low-level hardware interactions.
          </p>

          <p>
            I ship commercial products end to end: store listings, pricing, localization in eight languages, Early Access roadmaps, and player feedback loops across Steam, the App Store, and Google Play. On the research side, I presented statistical analysis at MRU Research Days and the Alberta Mathematics Dialogue (PIMS).
          </p>
        </div>
      </section>

      {/* ─── BEYOND CODE ─── */}
      <section id="hobbies" data-reveal className="space-y-6 scroll-mt-24">
        <div className="border-b border-base-content/10 pb-3">
          <div className="inline-block text-xs font-bold uppercase tracking-wider text-primary mb-1">
            Beyond Code
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-base-content">
            Hobbies &amp; Interests
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hobbies.map((hobby) => (
            <a
              key={hobby.slug}
              href={`/hobbies/${hobby.slug}`}
              className="content-card p-5 space-y-2 hover:border-primary/40 transition-all hover:-translate-y-0.5"
            >
              <h3 className="font-bold text-base text-base-content">{hobby.title}</h3>
              <p className="text-xs text-base-content/75 leading-relaxed">{hobby.shortDescription}</p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
