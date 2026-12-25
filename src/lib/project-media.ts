// Project image assets, keyed by project id. Swap the src files in
// public/projects/ to update; keep the keys in sync with content.ts ids.
export const projectImages: Record<string, { src: string; alt: string }> = {
  "scholar-agent": {
    src: "/projects/scholar-agent.png",
    alt: "Scholar Agent interface showing indexed papers, chunk count, and a cited answer in the chat",
  },
  "neo-classifier": {
    src: "/projects/neo-classifier.png",
    alt: "NEO hazard classifier interface with the natural-language chatbot",
  },
  "meme-coin-tracker": {
    src: "/projects/meme-coin-tracker.png",
    alt: "Meme Coin Tracker dashboard showing the live table of tracked coins and the Telegram listener status",
  },
  "gmgn-whale-dashboard": {
    src: "/projects/gmgn-whale-dashboard.png",
    alt: "GMGN Whale Intelligence Dashboard showing the holder wallets results table",
  },
}
