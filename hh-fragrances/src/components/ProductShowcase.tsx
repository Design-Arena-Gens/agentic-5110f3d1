'use client';

import Image from "next/image";
import {
  type Dispatch,
  type SetStateAction,
  useMemo,
  useState,
} from "react";

type OlfactiveFamily = "Amber" | "Floral" | "Woody";
type Concentration = "Extrait" | "Parfum" | "Eau de Parfum";
type Mood =
  | "Daytime"
  | "Evening"
  | "Radiant"
  | "Sensual"
  | "Sultry"
  | "Serene";

type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  lifestyle: string;
  notes: string[];
  frames: string[];
  family: OlfactiveFamily;
  intensity: Concentration;
  moods: Mood[];
};

const products: Product[] = [
  {
    id: "velvet",
    name: "Velvet No. 7",
    description:
      "Velvety amber softened with Madagascar vanilla and pink pepper, bottled for evenings of unmatched allure.",
    price: "$240",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1100&q=80",
    lifestyle:
      "https://images.unsplash.com/photo-1523294587484-bae6cc870010?auto=format&fit=crop&w=1200&q=80",
    notes: ["Amberwood", "Pink Pepper", "Madagascar Vanilla"],
    frames: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1589460964903-010ce4383ecc?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1521579498710-9ae9c67388b1?auto=format&fit=crop&w=900&q=80",
    ],
    family: "Amber",
    intensity: "Extrait",
    moods: ["Evening", "Sensual", "Sultry"],
  },
  {
    id: "lumiere",
    name: "Lumière Blanche",
    description:
      "A radiant bouquet of neroli, white tea, and crystalline musk that glows with daylight luminosity.",
    price: "$225",
    image:
      "https://images.unsplash.com/photo-1527606113333-4609d7f03965?auto=format&fit=crop&w=1100&q=80",
    lifestyle:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=80",
    notes: ["Neroli Bloom", "White Tea", "Crystal Musk"],
    frames: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
    ],
    family: "Floral",
    intensity: "Eau de Parfum",
    moods: ["Daytime", "Radiant", "Serene"],
  },
  {
    id: "nocturne",
    name: "Nocturne Santal",
    description:
      "Smoldering sandalwood draped in orris, smoked plum, and suede for a moody after-dark signature.",
    price: "$260",
    image:
      "https://images.unsplash.com/photo-1612810806695-30ba0a14829e?auto=format&fit=crop&w=1100&q=80",
    lifestyle:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80",
    notes: ["Sandalwood", "Orris", "Smoked Plum"],
    frames: [
      "https://images.unsplash.com/photo-1631048121684-a435a1a0bb75?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1571783382751-4c1d53ac0663?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1520614073990-dd6027d92f98?auto=format&fit=crop&w=900&q=80",
    ],
    family: "Woody",
    intensity: "Parfum",
    moods: ["Evening", "Sensual", "Sultry"],
  },
];

const families: readonly OlfactiveFamily[] = ["Amber", "Floral", "Woody"];
const intensities: readonly Concentration[] = [
  "Extrait",
  "Parfum",
  "Eau de Parfum",
];
const moods: readonly Mood[] = [
  "Daytime",
  "Evening",
  "Radiant",
  "Sensual",
  "Sultry",
  "Serene",
];

type Product360ModalProps = {
  open: boolean;
  onClose: () => void;
  product?: Product;
};

function Product360Modal({ open, onClose, product }: Product360ModalProps) {
  const [frameIndex, setFrameIndex] = useState(0);

  if (!open || !product) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur">
      <div className="relative w-[90vw] max-w-3xl rounded-3xl bg-[#f9f9f9] p-8 shadow-2xl">
        <button
          type="button"
          onClick={() => {
            setFrameIndex(0);
            onClose();
          }}
          className="absolute right-6 top-6 text-[#333333]/60 transition hover:text-[#333333]"
          aria-label="Close 360 view"
        >
          ✕
        </button>

        <div className="grid gap-6 md:grid-cols-[2fr,1fr] md:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white">
            <Image
              key={product.frames[frameIndex]}
              src={product.frames[frameIndex]}
              alt={`${product.name} 360 view ${frameIndex + 1}`}
              fill
              sizes="(max-width: 768px) 85vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <h3
                className="text-3xl text-[#333333]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {product.name}
              </h3>
              <p className="text-sm uppercase tracking-[0.3em] text-[#673ab7]">
                Immersive 360° View
              </p>
            </div>
            <p className="text-sm text-[#333333]/70">
              Drag to explore each angle of the bottle. Crafted glass facets and
              gilded collar capture light with every movement.
            </p>
            <input
              type="range"
              min={0}
              max={product.frames.length - 1}
              value={frameIndex}
              onChange={(event) => setFrameIndex(Number(event.target.value))}
              className="accent-[#673ab7]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductShowcase() {
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>();
  const [selectedFamilies, setSelectedFamilies] = useState<
    Set<OlfactiveFamily>
  >(new Set());
  const [selectedIntensity, setSelectedIntensity] =
    useState<Concentration | null>(null);
  const [selectedMoods, setSelectedMoods] = useState<Set<Mood>>(new Set());

  const toggleSetValue = <T,>(
    updater: Dispatch<SetStateAction<Set<T>>>,
    value: T,
  ) => {
    updater((previous) => {
      const next = new Set(previous);
      if (next.has(value)) {
        next.delete(value);
      } else {
        next.add(value);
      }
      return next;
    });
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesFamily =
        selectedFamilies.size === 0 || selectedFamilies.has(product.family);
      const matchesIntensity =
        !selectedIntensity || product.intensity === selectedIntensity;
      const matchesMood =
        selectedMoods.size === 0 ||
        product.moods.some((mood) => selectedMoods.has(mood));

      return matchesFamily && matchesIntensity && matchesMood;
    });
  }, [selectedFamilies, selectedIntensity, selectedMoods]);

  return (
    <section
      id="shop"
      className="relative z-10 mx-auto flex max-w-6xl flex-col gap-16 px-6 py-24"
    >
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="uppercase tracking-[0.3em] text-xs text-[#333333]/60">
            Artisanal Perfumery
          </p>
          <h2
            className="text-4xl text-[#333333] md:text-5xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Curated For The Connoisseur
          </h2>
        </div>
        <button
          type="button"
          className="rounded-full border border-[#333333]/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#333333] transition hover:border-[#673ab7] hover:text-[#673ab7]"
        >
          View All Fragrances
        </button>
      </header>

      <div className="grid gap-8 rounded-[30px] border border-[#333333]/10 bg-white/70 p-8 shadow-[0_25px_70px_-60px_rgba(0,0,0,0.45)] md:grid-cols-[1fr,2fr]">
        <div className="flex flex-col gap-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#333333]/60">
              Filter By Family
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {families.map((family) => {
                const isActive = selectedFamilies.has(family);
                return (
                  <button
                    key={family}
                    type="button"
                    onClick={() => toggleSetValue(setSelectedFamilies, family)}
                    className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.25em] transition ${
                      isActive
                        ? "bg-[#673ab7] text-white"
                        : "border border-[#333333]/20 text-[#333333]/70"
                    }`}
                  >
                    {family}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#333333]/60">
              Concentration
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {intensities.map((intensity) => {
                const isActive = selectedIntensity === intensity;
                return (
                  <button
                    key={intensity}
                    type="button"
                    onClick={() =>
                      setSelectedIntensity((prev) =>
                        prev === intensity ? null : intensity,
                      )
                    }
                    className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.25em] transition ${
                      isActive
                        ? "bg-[#ffd700] text-[#333333]"
                        : "border border-[#333333]/20 text-[#333333]/70"
                    }`}
                  >
                    {intensity}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#333333]/60">
              Mood
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {moods.map((mood) => {
                const isActive = selectedMoods.has(mood);
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => toggleSetValue(setSelectedMoods, mood)}
                    className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.25em] transition ${
                      isActive
                        ? "bg-[#333333] text-white"
                        : "border border-[#333333]/20 text-[#333333]/70"
                    }`}
                  >
                    {mood}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedFamilies(new Set());
              setSelectedIntensity(null);
              setSelectedMoods(new Set());
            }}
            className="self-start rounded-full border border-[#333333]/20 px-5 py-2 text-xs uppercase tracking-[0.25em] text-[#333333]/60 transition hover:border-[#673ab7] hover:text-[#673ab7]"
          >
            Clear Filters
          </button>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group relative flex flex-col overflow-hidden rounded-[36px] bg-white/80 shadow-[0_35px_80px_-60px_rgba(0,0,0,0.45)] backdrop-blur"
            >
              <div className="relative overflow-hidden">
                <div className="relative h-[420px] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-6 bottom-6 flex items-center justify-between rounded-full bg-white/85 px-6 py-3 text-xs uppercase tracking-[0.25em] text-[#333333]">
                  <span>{product.price}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="text-[#673ab7] transition hover:text-[#333333]"
                  >
                    360° View
                  </button>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-6 px-8 pb-10 pt-8">
                <div>
                  <h3
                    className="text-3xl text-[#333333]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#333333]/70">
                    {product.description}
                  </p>
                </div>
                <div className="rounded-3xl bg-[#f4f1fa] px-6 py-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#673ab7]/70">
                    Key Notes
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#333333]">
                    {product.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.25em] text-[#333333]/60">
                  <span className="rounded-full bg-[#f9f4ff] px-3 py-1">
                    {product.family}
                  </span>
                  <span className="rounded-full border border-[#333333]/15 px-3 py-1">
                    {product.intensity}
                  </span>
                  {product.moods.map((mood) => (
                    <span
                      key={mood}
                      className="rounded-full border border-[#333333]/15 px-3 py-1"
                    >
                      {mood}
                    </span>
                  ))}
                </div>
                <div className="relative h-40 overflow-hidden rounded-3xl">
                  <Image
                    src={product.lifestyle}
                    alt={`${product.name} lifestyle imagery`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </article>
          ))}

          {filteredProducts.length === 0 && (
            <div className="col-span-full flex h-full min-h-[320px] flex-col items-center justify-center gap-4 rounded-[30px] border border-dashed border-[#333333]/20 bg-white/60 text-center text-[#333333]/60">
              <p className="text-sm uppercase tracking-[0.28em]">
                Refine Your Selections
              </p>
              <p className="max-w-sm text-sm">
                Adjust the filters to reveal fragrances that echo your desired
                mood, concentration, or olfactive family.
              </p>
            </div>
          )}
        </div>
      </div>

      <Product360Modal
        key={selectedProduct?.id ?? "modal"}
        open={Boolean(selectedProduct)}
        product={selectedProduct}
        onClose={() => setSelectedProduct(undefined)}
      />
    </section>
  );
}
