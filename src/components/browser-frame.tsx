import { useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Wraps a UI screenshot in a browser-window chrome so light-mode captures
 * read as an intentional product shot on the dark page. Shows the full
 * image uncropped (object-contain) inside a fixed 16/9 area. If the image
 * fails to load, a branded placeholder is shown instead of a broken icon.
 */
export function BrowserFrame({
  media,
  url,
  fallbackLabel,
  className,
}: {
  media?: { src: string; alt: string }
  url?: string
  fallbackLabel?: string
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  const label = url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "localhost"
  const showImage = media && !failed

  return (
    <figure
      className={cn(
        "project-image group overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-black/20",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-border bg-background px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-muted-foreground/25" />
          <span className="size-2.5 rounded-full bg-muted-foreground/25" />
          <span className="size-2.5 rounded-full bg-muted-foreground/25" />
        </div>
        <span className="mx-auto max-w-[70%] truncate rounded-md bg-card px-3 py-1 font-mono text-[0.62rem] text-muted-foreground">
          {label}
        </span>
      </div>
      <div className="aspect-[16/9] w-full overflow-hidden bg-white">
        {showImage ? (
          <img
            src={media!.src}
            alt={media!.alt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-contain object-top"
          />
        ) : (
          <FramePlaceholder label={fallbackLabel} />
        )}
      </div>
    </figure>
  )
}

function FramePlaceholder({ label }: { label?: string }) {
  return (
    <div className="grid h-full w-full place-items-center bg-card">
      <div className="text-center">
        <span className="mx-auto block size-2 rounded-full bg-ember" aria-hidden />
        <p className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
          {label ?? "Screenshot coming soon"}
        </p>
      </div>
    </div>
  )
}
