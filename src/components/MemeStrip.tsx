const memes = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-08-28%20at%2021-10-30%20Telegram%20Web-vFcGBfbbXd93YQgEyp6WamXsWozuQm.png",
    alt: "XNOVA meme: selling meme tokens versus holding XNOVA",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-08-28%20at%2021-11-31%20Telegram%20Web-szseJpK1Hr7yI40L2a2FgoD1OdEfFJ.png",
    alt: "XNOVA meme: buying tokens with no utility versus buying XNOVA",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-08-28%20at%2021-10-44%20Telegram%20Web-rcRp3Z455UCzApgqrKn2d68IJbBRkM.png",
    alt: "XNOVA mascot surrounded by meme coins and raising a glass",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-08-28%20at%2021-11-10%20Telegram%20Web-gMEOlzdBcVIy0ksr7UqO4bKUZE9wlp.png",
    alt: "XNOVA mascot raising a glass",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-08-28%20at%2021-11-25%20Telegram%20Web-R5IHTkMo1IeO593QcHFrZbLE4qwJBf.png",
    alt: "Three XNOVA mascots pointing at one another",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-08-28%20at%2021-11-16%20Telegram%20Web-Vaw8Uk3iWvECOqWBuTu2nVoa1Iz5dc.png",
    alt: "XNOVA mascot sliding down a red candle chart",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-08-28%20at%2021-11-21%20Telegram%20Web-FPMOVRyuGjtRU6gpfSYUD1CIGuKHkY.png",
    alt: "Sad XNOVA mascot in front of a falling chart",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-08-28%20at%2021-10-54%20Telegram%20Web-vqte8ahET2FDSOWaEN6uSeXwZsddcu.png",
    alt: "XNOVA mascot facepalming",
  },
];

export function MemeStrip() {
  const loop = [...memes, ...memes];
  return (
    <section className="relative w-full overflow-hidden py-6" aria-label="XNOVA memes">
      <div className="marquee flex w-max gap-5">
        {loop.map((m, i) => (
          <figure
            key={i}
            className="group relative h-40 w-56 shrink-0 overflow-hidden rounded-2xl border border-border bg-card shadow-ember sm:h-48 sm:w-72"
          >
            <img
              src={m.src}
              alt={m.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </figure>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
    </section>
  );
}

export function MemeGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {memes.map((m, i) => (
        <figure
          key={m.src}
          className="group overflow-hidden rounded-2xl border border-border bg-card shadow-ember animate-fade-in"
          style={{ animationDelay: `${i * 70}ms` }}
        >
          <img
            src={m.src}
            alt={m.alt}
            loading="lazy"
            className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1"
          />
        </figure>
      ))}
    </div>
  );
}
