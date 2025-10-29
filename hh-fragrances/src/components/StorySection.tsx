const timeline = [
  {
    year: "2011",
    title: "An Atelier Awakens",
    description:
      "Héloïse and Henri open their left bank studio, dedicated to fragrant storytelling through bespoke compositions.",
  },
  {
    year: "2015",
    title: "Grasse Partnerships",
    description:
      "We forge exclusive sourcing relationships with growers in Grasse, ensuring traceable, ethically harvested absolutes.",
  },
  {
    year: "2019",
    title: "The Archive Library",
    description:
      "Our scent library expands to 1,200 accords, catalogued by emotion and memory to inspire future creations.",
  },
  {
    year: "2024",
    title: "Maison Flagship",
    description:
      "The new flagship opens in Le Marais, featuring experiential discovery salons and private blending appointments.",
  },
];

export function StorySection() {
  return (
    <section
      id="story"
      className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24"
    >
      <header className="flex flex-col gap-4">
        <p className="text-xs uppercase tracking-[0.3em] text-[#333333]/60">
          Our Story
        </p>
        <h2
          className="text-4xl text-[#333333] md:text-5xl"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          A Chronicle Of Captured Moments
        </h2>
        <p className="max-w-3xl text-base text-[#333333]/70">
          From the first tincture to our modern-day maison, we remain devoted to
          the alchemy of senses—honoring heritage techniques while embracing
          contemporary innovation.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {timeline.map((entry) => (
          <div
            key={entry.year}
            className="group rounded-[32px] border border-transparent bg-white/80 p-8 shadow-[0_18px_50px_-40px_rgba(0,0,0,0.4)] transition hover:border-[#673ab7]/40 hover:shadow-[0_35px_90px_-60px_rgba(103,58,183,0.35)]"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-[#673ab7]">
              {entry.year}
            </span>
            <h3
              className="mt-4 text-2xl text-[#333333]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {entry.title}
            </h3>
            <p className="mt-3 text-sm text-[#333333]/70">
              {entry.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
