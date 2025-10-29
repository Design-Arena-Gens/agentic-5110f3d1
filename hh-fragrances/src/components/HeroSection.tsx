import Link from "next/link";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=2400&q=80";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-end overflow-hidden bg-[#111]"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(120deg, rgba(17, 17, 17, 0.8), rgba(17, 17, 17, 0.35)), url(${HERO_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#111]/90 via-[#111]/30 to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start gap-12 px-6 pb-32 text-left text-white">
        <span className="uppercase tracking-[0.35em] text-sm text-white/70">
          Signature Collection
        </span>
        <h1
          className="text-5xl leading-[1.15] drop-shadow-2xl md:text-7xl"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Velvet No. 7
        </h1>
        <p className="max-w-2xl text-lg text-white/80 md:text-xl">
          A luminous accord of bergamot, jasmine absolue, and amber woods, hand
          crafted in Grasse and bottled exclusively for the H&amp;H atelier.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="#shop"
            className="accent-gradient golden-glow flex items-center justify-center rounded-full px-9 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:opacity-90"
          >
            Discover The Scent
          </Link>
          <Link
            href="#story"
            className="flex items-center justify-center rounded-full border border-white/60 px-9 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:border-white hover:bg-white/10"
          >
            Our Maison
          </Link>
        </div>
      </div>
    </section>
  );
}
