import { useEffect } from "react"
import { ArrowLeft01Icon, ArrowUpRight01Icon, SourceCodeIcon } from "hugeicons-react"
import { Link, useParams } from "react-router-dom"
import { BrowserFrame } from "@/components/browser-frame"
import { ThemeToggle } from "@/components/theme-toggle"
import { projects } from "@/lib/content"
import { projectImages } from "@/lib/project-media"
import { person } from "@/lib/content"

export function ProjectPage() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!project) {
    return (
      <div className="grid min-h-[100dvh] place-items-center bg-background px-6 text-center text-foreground">
        <div>
          <p className="display text-3xl">Project not found</p>
          <Link to="/#work" className="btn-ember mt-6 inline-flex">
            Back to work <ArrowUpRight01Icon className="size-4" />
          </Link>
        </div>
      </div>
    )
  }

  const media = projectImages[project.id]

  return (
    <div className="min-h-[100dvh] bg-background text-foreground">
      {/* top bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-card/85 px-5 py-3 backdrop-blur-xl sm:px-8 lg:px-12">
        <Link to="/" className="text-sm font-semibold tracking-tight hover:text-ember">
          {person.name}
        </Link>
        <div className="flex items-center gap-4">
          <Link
            to="/#work"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-ember"
          >
            <ArrowLeft01Icon className="size-4" /> All work
          </Link>
          <ThemeToggle className="size-8 rounded-lg" />
        </div>
      </header>

      <main className="mx-auto max-w-[80rem] px-5 pb-28 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        {/* title block */}
        <div className="flex items-center gap-3">
          <span className="size-1.5 rounded-full bg-ember" aria-hidden />
          <span className="eyebrow text-muted-foreground">{project.category}</span>
        </div>
        <h1 className="display mt-6 max-w-[16ch] text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-foreground">
          {project.name}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {project.built}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="btn-ember">
              View live demo <ArrowUpRight01Icon className="size-4" />
            </a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="btn-ghost-line">
              View code <SourceCodeIcon className="size-4" />
            </a>
          )}
        </div>

        {/* large image */}
        <BrowserFrame
          media={media}
          url={project.demo}
          fallbackLabel={project.category}
          className="mt-12"
        />

        {project.video && (
          <figure className="mt-10 overflow-hidden rounded-xl border border-border bg-black shadow-2xl shadow-black/20">
            <video
              controls
              playsInline
              preload="metadata"
              poster={project.poster}
              className="aspect-video w-full"
            >
              <source src={project.video} type="video/mp4" />
            </video>
            <figcaption className="border-t border-border bg-card px-4 py-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
              Walkthrough with voiceover
            </figcaption>
          </figure>
        )}

        {/* case study body */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,.62fr)_minmax(0,.38fr)] lg:gap-16">
          <div className="space-y-12">
            <Block label="The problem" body={project.problem} />
            <Block label="What I built" body={project.built} />
            <Block label="The challenge" body={project.challenge} />
            <Block label="The result" body={project.result} />
          </div>

          {/* sidebar facts */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="surface space-y-8 p-6 sm:p-8">
              <Fact label="My role">{project.role}</Fact>
              <div>
                <p className="eyebrow mb-3 text-muted-foreground">Technology</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              {(project.demo || project.repo) && (
                <div className="flex flex-col gap-3 border-t border-border pt-6">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer" className="btn-ember w-full">
                      Live demo <ArrowUpRight01Icon className="size-4" />
                    </a>
                  )}
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noreferrer" className="btn-ghost-line w-full">
                      Code <SourceCodeIcon className="size-4" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* bottom nav */}
        <div className="mt-20 flex flex-col gap-4 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-ember"
          >
            <ArrowLeft01Icon className="size-4" /> Back to all work
          </Link>
          <Link to="/#contact" className="btn-ember">
            Start a project <ArrowUpRight01Icon className="size-4" />
          </Link>
        </div>
      </main>
    </div>
  )
}

function Block({ label, body }: { label: string; body: string }) {
  return (
    <section>
      <p className="eyebrow mb-4 text-muted-foreground">{label}</p>
      <p className="max-w-2xl text-lg leading-relaxed text-foreground">{body}</p>
    </section>
  )
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-3 text-muted-foreground">{label}</p>
      <p className="text-sm leading-relaxed text-foreground">{children}</p>
    </div>
  )
}
