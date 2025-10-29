export function Footer() {
  return (
    <footer className="bg-[#111] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <h3
            className="text-3xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            H&amp;H Fragrances
          </h3>
          <p className="mt-4 text-sm text-white/70">
            48 Rue des Archives, 75003 Paris · Maison Hours: Tue—Sat 11h-19h
          </p>
          <p className="mt-4 text-sm uppercase tracking-[0.28em] text-white/50">
            Crafted With Intention
          </p>
        </div>

        <div className="grid gap-10 text-sm uppercase tracking-[0.28em] text-white/60 sm:grid-cols-2">
          <div className="flex flex-col gap-3">
            <a href="#shop" className="transition hover:text-white">
              Shop
            </a>
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#story" className="transition hover:text-white">
              Our Story
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <a href="#ingredients" className="transition hover:text-white">
              Ingredients
            </a>
            <a href="#blog" className="transition hover:text-white">
              Journal
            </a>
            <a href="#" className="transition hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs uppercase tracking-[0.28em] text-white/40">
        © {new Date().getFullYear()} H&amp;H Fragrances. All rights reserved.
      </div>
    </footer>
  );
}
