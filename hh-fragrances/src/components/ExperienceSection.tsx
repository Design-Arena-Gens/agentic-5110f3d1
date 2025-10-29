import Image from "next/image";

const experiences = [
  {
    title: "Private Blending Ritual",
    description:
      "An intimate consultation with our master perfumers to translate your memories into a bespoke fragrance.",
    image:
      "https://images.unsplash.com/photo-1556228578-1e90f870d82d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Salon Olfactif Evenings",
    description:
      "Seasonal gatherings where artists, chefs, and perfumers co-create immersive sensory journeys.",
    image:
      "https://images.unsplash.com/photo-1464013778555-8e723c2f01f8?auto=format&fit=crop&w=1200&q=80",
  },
];

export function ExperienceSection() {
  return (
    <section className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24">
      <div className="flex flex-col gap-4">
        <p className="text-xs uppercase tracking-[0.3em] text-[#333333]/60">
          Experiences
        </p>
        <h2
          className="text-4xl text-[#333333] md:text-5xl"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          The Maison Beyond The Bottle
        </h2>
        <p className="max-w-3xl text-base text-[#333333]/70">
          Explore immersive encounters curated to extend the artistry of scent.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {experiences.map((experience) => (
          <div
            key={experience.title}
            className="group relative overflow-hidden rounded-[36px]"
          >
            <div className="relative h-[320px] overflow-hidden">
              <Image
                src={experience.image}
                alt={experience.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 px-8 pb-10 text-white">
              <h3
                className="text-3xl"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {experience.title}
              </h3>
              <p className="text-sm text-white/80">{experience.description}</p>
              <button
                type="button"
                className="self-start rounded-full border border-white/60 px-5 py-2 text-xs uppercase tracking-[0.28em] text-white transition hover:border-white hover:bg-white/10"
              >
                Reserve
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
