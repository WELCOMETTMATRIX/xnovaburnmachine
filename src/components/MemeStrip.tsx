import memeHolding from "@/assets/meme-holding.png.asset.json";
import memeCoins from "@/assets/meme-coins.png.asset.json";
import memeFacepalm from "@/assets/meme-facepalm.png.asset.json";
import memeCheers from "@/assets/meme-cheers.png.asset.json";
import memeSlide from "@/assets/meme-slide.png.asset.json";
import memeSad from "@/assets/meme-sad.png.asset.json";
import memePointing from "@/assets/meme-pointing.png.asset.json";
import memeUtility from "@/assets/meme-utility.png.asset.json";

const memes = [
  { src: memeHolding.url, alt: "XNOVA meme: holding XNOVA instead of selling meme tokens" },
  { src: memeUtility.url, alt: "XNOVA meme: buying tokens with no utility versus buying XNOVA" },
  { src: memeCoins.url, alt: "XNOVA monster toasting surrounded by meme coins" },
  { src: memeCheers.url, alt: "XNOVA monster raising a glass" },
  { src: memePointing.url, alt: "Three XNOVA monsters pointing at each other" },
  { src: memeSlide.url, alt: "XNOVA monster sliding down a red candle chart" },
  { src: memeSad.url, alt: "Sad XNOVA monster in front of a falling chart" },
  { src: memeFacepalm.url, alt: "XNOVA monster facepalming" },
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
