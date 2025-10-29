import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    slug: "sillage-diaries",
    title: "The Sillage Diaries: Capturing Presence Without Excess",
    excerpt:
      "How our perfumers sculpt the trail of a fragrance to whisper rather than shout, leaving an unforgettable echo.",
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1400&q=80",
    category: "Journal",
    readTime: "4 min read",
  },
  {
    slug: "botanical-alchemy",
    title: "Botanical Alchemy: Pairing Rare Blooms With Modern Molecules",
    excerpt:
      "Explore the balance of authenticity and innovation in our latest fragrance release, Lumière Blanche.",
    image:
      "https://images.unsplash.com/photo-1445633814773-e687a5de9baa?auto=format&fit=crop&w=1400&q=80",
    category: "Ingredients",
    readTime: "6 min read",
  },
  {
    slug: "atelier-notes",
    title: "Atelier Notes: Inside A Private Blending Appointment",
    excerpt:
      "Step inside our Le Marais flagship and experience how bespoke accords are tailored to your personal narrative.",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1400&q=80",
    category: "Experiences",
    readTime: "5 min read",
  },
];

export function JournalSection() {
  return (
    <section
      id="blog"
      className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24"
    >
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#333333]/60">
            Journal
          </p>
          <h2
            className="text-4xl text-[#333333] md:text-5xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Stories From The Maison
          </h2>
          <p className="max-w-3xl text-base text-[#333333]/70">
            Discover the techniques, rituals, and inspirations shaping each H&amp;H
            fragrance.
          </p>
        </div>
        <Link
          href="#"
          className="rounded-full border border-[#333333]/20 px-6 py-3 text-xs uppercase tracking-[0.28em] text-[#333333] transition hover:border-[#673ab7] hover:text-[#673ab7]"
        >
          Visit The Journal
        </Link>
      </header>

      <div className="grid gap-8 md:grid-cols-3">
        {articles.map((article) => (
          <article
            key={article.slug}
            className="group overflow-hidden rounded-[32px] bg-white/80 shadow-[0_22px_60px_-50px_rgba(0,0,0,0.5)]"
          >
            <div className="relative h-56 overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col gap-4 px-6 py-8">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-[#333333]/60">
                <span>{article.category}</span>
                <span>{article.readTime}</span>
              </div>
              <h3
                className="text-2xl text-[#333333]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {article.title}
              </h3>
              <p className="text-sm text-[#333333]/70">{article.excerpt}</p>
              <Link
                href="#"
                className="text-sm font-semibold uppercase tracking-[0.28em] text-[#673ab7] transition hover:text-[#333333]"
              >
                Continue Reading
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
