import { ArrowUpRight01Icon } from "hugeicons-react"
import { linkedinPosts } from "@/lib/content"

export function LinkedInStrip() {
  const posts = linkedinPosts.filter((post) => post.url)
  if (posts.length === 0) return null

  return (
    <section className="border-t border-border px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[92rem]">
        <div className="flex items-center gap-3">
          <span className="size-1.5 rounded-full bg-ember" aria-hidden />
          <span className="eyebrow text-muted-foreground">On LinkedIn</span>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {posts.map((post) => (
            <a
              key={post.url}
              href={post.url}
              target="_blank"
              rel="noreferrer"
              className="surface lift group flex items-start justify-between gap-6 p-6"
            >
              <div>
                <p className="text-lg font-semibold text-foreground">{post.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.note}</p>
              </div>
              <ArrowUpRight01Icon className="mt-1 size-5 shrink-0 text-ember transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
