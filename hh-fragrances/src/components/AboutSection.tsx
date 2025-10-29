import Image from "next/image";

const atelierImage =
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative mx-auto mt-[-8rem] max-w-6xl px-6 pb-24"
    >
      <div className="grid gap-12 rounded-[40px] border border-[#333333]/10 bg-white/85 p-10 shadow-[0_30px_90px_-70px_rgba(0,0,0,0.5)] backdrop-blur lg:grid-cols-[1.2fr,1fr]">
        <div className="flex flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.3em] text-[#333333]/60">
            Maison H&amp;H
          </p>
          <h2
            className="text-4xl text-[#333333] md:text-5xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Crafting Sillage With Soul
          </h2>
          <p className="text-base text-[#333333]/75">
            Founded by perfumers Héloïse and Henri, H&amp;H Fragrances honors the
            heritage of French olfactory craftsmanship with modern artistry. Each
            bottle is composed in micro-batches, marrying rare natural absolutes
            with lab-grown molecules to create fragrances that linger with
            intimate elegance.
          </p>
          <p className="text-base text-[#333333]/60">
            Our atelier in the heart of Paris is a sanctuary of quiet ritual where
            raw botanicals are macerated, filtered, and polished into wearable
            poems. We believe scent is memory sculpted in air—fleeting yet deeply
            felt.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="rounded-3xl bg-[#f4f1fa] px-5 py-4 text-sm text-[#333333]">
              <span className="block text-xs uppercase tracking-[0.3em] text-[#673ab7]/70">
                Founded
              </span>
              <span>2011 • Paris</span>
            </div>
            <div className="rounded-3xl bg-[#f9f4ff] px-5 py-4 text-sm text-[#333333]">
              <span className="block text-xs uppercase tracking-[0.3em] text-[#673ab7]/70">
                Philosophy
              </span>
              <span>Slow perfumery, timeless allure</span>
            </div>
          </div>
        </div>
        <div className="relative h-[420px] overflow-hidden rounded-[32px]">
          <Image
            src={atelierImage}
            alt="H&H Fragrances atelier"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover transition duration-700 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}
