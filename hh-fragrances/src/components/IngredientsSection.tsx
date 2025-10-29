import Image from "next/image";

const ingredients = [
  {
    name: "Somalian Frankincense",
    origin: "Boswellia carterii • Puntland",
    description:
      "Hand-harvested resin distilled at low heat to preserve luminous citrus facets.",
    image:
      "https://images.unsplash.com/photo-1584792098171-de41ea9e6511?auto=format&fit=crop&w=1000&q=80",
    color: "from-[#673ab7]/20 via-transparent to-transparent",
  },
  {
    name: "Jasmine Grandiflorum",
    origin: "Grasse Cooperative",
    description:
      "Sunrise-picked blossoms, hexane-extracted into a buttery concrete, refined into absolue.",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1000&q=80",
    color: "from-[#ffd700]/30 via-transparent to-transparent",
  },
  {
    name: "Australian Sandalwood",
    origin: "Santalum spicatum • Kalgoorlie",
    description:
      "Ethically cultivated over 30 years, steam-distilled to a creamy, meditative warmth.",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1000&q=80",
    color: "from-[#333333]/20 via-transparent to-transparent",
  },
];

export function IngredientsSection() {
  return (
    <section
      id="ingredients"
      className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24"
    >
      <header className="flex flex-col gap-4">
        <p className="text-xs uppercase tracking-[0.3em] text-[#333333]/60">
          Ingredients
        </p>
        <h2
          className="text-4xl text-[#333333] md:text-5xl"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Traceable, Ethically Sourced
        </h2>
        <p className="max-w-3xl text-base text-[#333333]/70">
          Each raw material is hand-selected for purity and olfactive richness.
          Sustainability is woven into every accord—from soil stewardship to
          regenerative harvesting.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-3">
        {ingredients.map((ingredient) => (
          <article
            key={ingredient.name}
            className="group relative overflow-hidden rounded-[32px] bg-white/80 shadow-[0_24px_70px_-60px_rgba(0,0,0,0.45)]"
          >
            <div className="relative h-64 overflow-hidden">
              <Image
                src={ingredient.image}
                alt={ingredient.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-br ${ingredient.color}`}
              />
            </div>
            <div className="flex flex-col gap-3 px-6 py-8">
              <p className="text-xs uppercase tracking-[0.3em] text-[#673ab7]/80">
                {ingredient.origin}
              </p>
              <h3
                className="text-2xl text-[#333333]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {ingredient.name}
              </h3>
              <p className="text-sm text-[#333333]/70">
                {ingredient.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
