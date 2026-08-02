import { useState } from "react"
import { ArrowUpRight01Icon, SourceCodeIcon } from "hugeicons-react"
import { Link } from "react-router-dom"
import { BrowserFrame } from "@/components/browser-frame"
import { projects, type Project } from "@/lib/content"
import { projectImages } from "@/lib/project-media"
import { useGsap } from "@/lib/use-gsap"
import { cn } from "@/lib/utils"

export function SelectedWork() {
  const ref = useGsap<HTMLElement>(({ gsap, reduced }) => {
    if (reduced) return

    gsap.utils.toArray<HTMLElement>(".project-spread").forEach((project) => {
      const copy = project.querySelectorAll(".project-copy")
      const image = project.querySelector(".project-image")

      gsap.from(copy, {
        y: 28,
        duration: 0.7,
        ease: "power4.out",
        stagger: 0.06,
        scrollTrigger: { trigger: project, start: "top 82%" },
      })

      if (image) {
        gsap.from(image, {
          clipPath: "inset(0 0 100% 0)",
          scale: 1.035,
          duration: 1,
          ease: "power4.inOut",
          scrollTrigger: { trigger: image, start: "top 88%" },
        })
      }
    })
  })

  return (
    <section
      ref={ref}
      id="work"
      className="relative scroll-mt-8 border-t border-border px-5 py-12 sm:px-8 lg:px-12"
    >
      <header className="mb-10 flex items-center gap-3">
        <span className="size-1.5 rounded-full bg-ember" aria-hidden />
        <span className="eyebrow text-muted-foreground">Selected Work</span>
      </header>

      <div className="mx-auto max-w-[92rem] space-y-24 lg:space-y-20">
        {projects.map((project, index) => (
          <ProjectSpread key={project.id} project={project} reverse={index % 2 === 1} />
        ))}
      </div>
    </section>
  )
}

function ProjectSpread({ project, reverse }: { project: Project; reverse: boolean }) {
  const media = projectImages[project.id]

  // Featured projects place a large browser-framed shot beside the copy.
  if (project.featured) {
    return (
      <article id={project.id} className="project-spread scroll-mt-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,.54fr)_minmax(0,.46fr)] lg:items-center lg:gap-14">
          <Link to={`/projects/${project.id}`} aria-label={`Open ${project.name} case study`}>
            <BrowserFrame media={media} url={project.demo} />
          </Link>
          <ProjectCopy project={project} />
        </div>
      </article>
    )
  }

  return (
    <article id={project.id} className="project-spread scroll-mt-12">
      <div
        className={cn(
          "grid gap-10 lg:items-end lg:gap-16",
          reverse
            ? "lg:grid-cols-[minmax(18rem,.42fr)_minmax(0,.58fr)]"
            : "lg:grid-cols-[minmax(0,.58fr)_minmax(18rem,.42fr)]",
        )}
      >
        {reverse ? (
          <>
            <ProjectCopy project={project} />
            <ProjectImage project={project} media={media} className="lg:aspect-[2/1]" />
          </>
        ) : (
          <>
            <ProjectImage project={project} media={media} className="lg:aspect-[2/1]" />
            <ProjectCopy project={project} />
          </>
        )}
      </div>
    </article>
  )
}

function ProjectCopy({ project }: { project: Project }) {
  return (
    <div className="project-copy lg:pb-2">
      <span className="font-mono text-xs text-ember">{project.index}</span>
      <h3 className="mt-5 max-w-[13ch]">
        <Link
          to={`/projects/${project.id}`}
          className="display block text-[2.15rem] leading-[0.98] text-foreground transition-colors duration-300 hover:text-ember sm:text-[clamp(2.65rem,4.1vw,4.7rem)] sm:leading-[0.94]"
        >
          {project.name}
        </Link>
      </h3>
      <div className="mt-8 max-w-md border-t border-border pt-5">
        <Meta label={project.category} value={project.built} />
      </div>
      <div className="mt-8 hidden gap-8 sm:grid sm:grid-cols-2">
        <Meta label="My role" value={project.role} />
        <TechList project={project} />
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link to={`/projects/${project.id}`} className="btn-ember">
          View case study <ArrowUpRight01Icon className="size-4" />
        </Link>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="btn-ghost-line">
            Live demo <ArrowUpRight01Icon className="size-4" />
          </a>
        )}
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noreferrer" className="btn-ghost-line">
            Code <SourceCodeIcon className="size-4" />
          </a>
        )}
      </div>
    </div>
  )
}

function ProjectImage({
  project,
  media,
  className,
}: {
  project: Project
  media?: { src: string; alt: string }
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  const showImage = media && !failed

  return (
    <Link
      to={`/projects/${project.id}`}
      aria-label={`Open ${project.name} case study`}
      className="block"
    >
      <figure className={cn("project-image group relative aspect-[3/2] overflow-hidden bg-card", className)}>
        {showImage ? (
          <img
            src={media!.src}
            alt={media!.alt}
            width={1536}
            height={1024}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.018] motion-reduce:transition-none"
          />
        ) : (
          <div className="grid h-full w-full place-items-center">
            <div className="text-center">
              <span className="mx-auto block size-2 rounded-full bg-ember" aria-hidden />
              <p className="mt-4 max-w-[16ch] font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                {project.category}
              </p>
            </div>
          </div>
        )}
      </figure>
    </Link>
  )
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="project-copy">
      <p className="eyebrow mb-3 text-muted-foreground">{label}</p>
      <p className="text-sm leading-relaxed text-muted-foreground">{value}</p>
    </div>
  )
}

function TechList({ project }: { project: Project }) {
  return (
    <div className="project-copy">
      <p className="eyebrow mb-3 text-muted-foreground">Technology</p>
      <p className="font-mono text-[0.68rem] leading-relaxed uppercase tracking-[0.1em] text-foreground">
        {project.tech.slice(0, 5).join(" / ")}
      </p>
    </div>
  )
}
