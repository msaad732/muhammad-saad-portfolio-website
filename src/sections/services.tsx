import { ArrowUpRight01Icon } from "hugeicons-react"
import { Section } from "@/components/section"
import { useGsap } from "@/lib/use-gsap"
import { services } from "@/lib/content"

export function Services() {
  const ref = useGsap<HTMLDivElement>(({ gsap, reduced }) => {
    if (reduced) return
    gsap.utils.toArray<HTMLElement>(".service-row").forEach((row) => {
      gsap.from(row, {
        y: 28,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: row, start: "top 88%" },
      })
    })
  })

  return (
    <Section
      id="services"
      index="01"
      eyebrow="What I build"
      title="Ship AI that earns trust, not just demos."
      intro="Three ways to work together. Every engagement lands deployed, tested, and fully handed over. You keep the code."
      aside={
        <a href="#contact" className="btn-ghost-line">
          Start a project <ArrowUpRight01Icon className="size-4" />
        </a>
      }
    >
      <div ref={ref} className="border-t border-border">
        {services.map((service) => (
          <article
            key={service.no}
            className="service-row group grid gap-6 border-b border-border py-10 sm:py-12 lg:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-12"
          >
            <span className="font-mono text-sm text-ember">{service.no}</span>

            <div>
              <h3 className="display text-2xl leading-tight text-foreground transition-colors duration-300 group-hover:text-ember sm:text-[2rem]">
                {service.title}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                {service.outcome}
              </p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {service.tech.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:pt-1">
              <p className="eyebrow mb-4 text-muted-foreground">What you get</p>
              <ul className="space-y-3">
                {service.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-3 text-sm leading-relaxed text-foreground"
                  >
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-ember" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
