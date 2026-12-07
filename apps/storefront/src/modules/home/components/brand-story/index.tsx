import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

export default function BrandStory() {
  return (
    <section className="w-full py-24 sm:py-32 bg-[#121215] text-white relative overflow-hidden">
      {/* Decorative background subtle glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#c5a880]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="content-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Imagery Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] w-full max-w-lg mx-auto overflow-hidden shadow-2xl border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=85&w=1200&auto=format&fit=crop"
                alt="Artisan Craftsmanship at Maison Élégance"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            {/* Overlapping Floating Badge */}
            <div className="hidden sm:block absolute -bottom-8 -right-4 max-w-[240px] p-6 bg-[#1a1a1f]/95 border border-[#c5a880]/30 backdrop-blur-md shadow-2xl">
              <span className="text-[10px] tracking-[0.24em] text-[#c5a880] uppercase block font-semibold mb-1">
                L’ATELIER MÉTIERS
              </span>
              <p className="font-serif-luxury text-lg text-white font-light italic">
                “Perfection in every concealed seam.”
              </p>
              <div className="text-[11px] text-stone-400 mt-2 font-light">
                Florence • Milan • Paris
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Philosophy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] text-[#c5a880] font-semibold uppercase mb-4">
              <span>✦</span>
              <span>THE PHILOSOPHY OF QUIET LUXURY</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light leading-[1.15] mb-6 text-balance text-white">
              Elevating the Everyday to an Art Form
            </h2>

            <div className="w-12 h-[1px] bg-[#c5a880] mb-8" />

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-light mb-6">
              Founded on the belief that true luxury requires neither loud logos nor fleeting trends,
              Maison Élégance creates foundational garments engineered with sublime precision.
              From bespoke pattern cutting to the hand-stitched collar bands, every garment
              embodies three generations of sartorial heritage.
            </p>

            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed font-light mb-10">
              We partner exclusively with legacy European family-owned textile mills who source
              regenerative organic cotton, sustainable virgin wool, and pure Mongolian cashmere.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-10 py-6 border-y border-white/10">
              <div>
                <span className="font-serif-luxury text-3xl sm:text-4xl text-[#e8d7be] block mb-1">
                  100%
                </span>
                <span className="text-xs text-stone-400 tracking-wider uppercase font-light">
                  Traceable Provenance
                </span>
              </div>
              <div>
                <span className="font-serif-luxury text-3xl sm:text-4xl text-[#e8d7be] block mb-1">
                  12-Stage
                </span>
                <span className="text-xs text-stone-400 tracking-wider uppercase font-light">
                  Hand Quality Inspection
                </span>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <LocalizedClientLink
                href="/store"
                className="px-8 py-4 bg-[#f3e8cf] text-[#0e0e11] hover:bg-white text-[12px] font-semibold tracking-[0.2em] uppercase transition-all duration-300"
              >
                Explore The Atelier
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/contact"
                className="text-[12px] text-stone-300 hover:text-white tracking-[0.2em] uppercase font-medium underline underline-offset-4 decoration-[#c5a880] transition-colors"
              >
                Book Styling Salon
              </LocalizedClientLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
