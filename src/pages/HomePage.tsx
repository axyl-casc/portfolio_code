import { useRef, type CSSProperties } from "react";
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
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-base-content/10 bg-base-100/90 p-6 sm:p-10 shadow-xl backdrop-blur-xl">
        <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-4 sm:grid-cols-[1fr_auto] sm:gap-x-8">
          <div className="relative group sm:col-start-2 sm:row-span-2">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-primary to-accent opacity-40 blur-lg transition duration-500 group-hover:opacity-75" />
            <img
              src={profilePicture}
              alt="Axyl Carefoot-Schulz"
              width={146}
              height={146}
              className="relative h-14 w-14 sm:h-32 sm:w-32 lg:h-48 lg:w-48 rounded-full object-cover border-2 sm:border-4 border-base-100 shadow-2xl"
              decoding="async"
            />
          </div>
          <p className="text-sm font-medium text-base-content/70 sm:col-start-1 sm:row-start-1">
            Calgary, Alberta · Open to remote work
          </p>
          <div className="col-span-2 min-w-0 space-y-5 max-w-2xl sm:col-span-1 sm:col-start-1">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-base-content text-balance">
                Axyl Carefoot-Schulz
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-primary text-balance">
                Software Developer | Full-Stack &amp; Applied AI
              </p>
            </div>
            <p className="text-base sm:text-lg text-base-content/85 leading-relaxed">
              I shipped{" "}
              <a className="link decoration-primary/50 underline-offset-4 font-semibold hover:text-primary" href="/projects/beginner-go-ai-game">
                Companion Baduk
              </a>
              , a Go tutor on Steam that explains moves offline. At{" "}
              <a className="link decoration-primary/50 underline-offset-4 font-semibold hover:text-primary" href="/projects/infinite-mind-games-wiki-docs">
                Infinite Mind Pictures
              </a>
              , I helped build a TypeScript wiki where developers and educators share guides and lessons.
            </p>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary rounded-full px-3 sm:px-5 shadow-sm"
              >
                Résumé (PDF) <span aria-hidden="true">↗︎</span>
              </a>
              <a href="#projects" className="btn btn-outline hero-cta rounded-full px-3 sm:px-5">
                View projects <span aria-hidden="true">↓</span>
              </a>
              <a href="mailto:axylschulz0@gmail.com" className="link link-hover px-2 text-sm font-semibold">
                Email me
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURED PROJECTS (CENTERPIECE) ─── */}
      <section id="projects" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-base-content/10 pb-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-base-content">
            Featured Projects
          </h2>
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
                I built a Python engine that scores possible moves and keeps the tactical reasons for each one. A player can see how capturing a stone compares with connecting two groups.
              </p>
            </div>
            <a href="/projects/beginner-go-ai-game" className="text-xs text-primary font-semibold pt-3 border-t border-base-content/10 hover:underline">
              Compare three moves in Companion Baduk →
            </a>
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
                {item.meta.includes("Infinite Mind") ? (
                  <>
                    <li>• Built and maintained an internal documentation and knowledge platform using Quartz 4, React, TypeScript, and Markdown to streamline cross-functional onboarding and developer collaboration.</li>
                    <li>• Developed an accessibility-focused resource portal supporting neurodivergent users and partners with high-contrast, clear information hierarchy and inclusive UI patterns.</li>
                    <li>• Designed and delivered interactive Java programming curriculum for children using Robocode, teaching object-oriented fundamentals and logic through game-based exercises.</li>
                    <li>• Automated internal Google Sheets and Docs workflows with Google Apps Script, and engineered Python (Pillow) image optimization scripts integrated into build pipelines and GitHub Pages deployment.</li>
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
            I ship commercial products end to end: store listings, pricing, localization in eight languages, and post-launch support across Steam, the App Store, and Google Play. On the research side, I presented statistical analysis at MRU Research Days and the Alberta Mathematics Dialogue (PIMS).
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
