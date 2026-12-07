import { Metadata } from "next"
import { notFound } from "next/navigation"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"
import { Sparkles, ArrowUpRight, Compass, Film, Award, Scissors } from "lucide-react"

export const metadata: Metadata = {
  title: "Atelier Collections & Lookbooks | Maison Élégance",
  description: "Curated seasonal chapters, limited-run capsules, and sartorial lookbooks crafted for enduring elegance.",
}

const COLLECTION_META: Record<string, { image: string; season: string; subtitle: string }> = {
  "summer-essentials": {
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=85&w=1200&auto=format&fit=crop",
    season: "Capsule 01 • Solar Respite",
    subtitle: "Airy linen blends, unlined tailoring, and relaxed silhouettes calibrated for Mediterranean warmth.",
  },
  "winter-layers": {
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=85&w=1200&auto=format&fit=crop",
    season: "Capsule 02 • Thermal Architecture",
    subtitle: "Heavyweight Mongolian cashmere overcoats, floating canvas structure, and enveloping knitwear.",
  },
  "everyday-basics": {
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=85&w=1200&auto=format&fit=crop",
    season: "Capsule 03 • Foundational Wardrobe",
    subtitle: "Single-origin combed jersey, tailored shirting, and wardrobe building blocks of discreet refinement.",
  },
  "limited-run": {
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=85&w=1200&auto=format&fit=crop",
    season: "Capsule 04 • Archival Editions",
    subtitle: "Numbered bespoke creations, hand-embroidered silks, and one-of-a-kind sartorial expressions.",
  },
}

const DEFAULT_COLLECTION_IMG =
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=85&w=1200&auto=format&fit=crop"

export default async function CollectionsPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  const [region, { collections }] = await Promise.all([
    getRegion(countryCode),
    listCollections(),
  ])

  if (!region) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#17171a] py-16 sm:py-24">
      <div className="content-container">
        {/* Editorial Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f3ebd8] text-[#8c6b3e] text-xs font-semibold tracking-[0.2em] uppercase mb-5">
            <Film size={13} />
            <span>SEASONAL ARCHIVES & LOOKBOOKS</span>
          </div>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-light text-stone-900 tracking-tight leading-[1.08] mb-6">
            The Atelier
            <span className="block italic text-[#a8834a]">Collections & Lookbooks.</span>
          </h1>
          <p className="text-stone-600 text-base sm:text-lg font-light leading-relaxed tracking-wide">
            Each collection is conceived as an intentional narrative—exploring weight, drape, and structural precision through generational artisan hands.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {(collections || []).map((col, idx) => {
            const meta = COLLECTION_META[col.handle] || {
              image: DEFAULT_COLLECTION_IMG,
              season: `Capsule 0${idx + 1} • Seasonal Edition`,
              subtitle: "Meticulously curated wardrobe layers designed to transcend seasons.",
            }

            return (
              <LocalizedClientLink
                key={col.id}
                href={`/collections/${col.handle}`}
                className="group relative overflow-hidden rounded-xl bg-white border border-[#ece7df] shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between min-h-[440px]"
              >
                {/* Background Image with Ambient Zoom */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 filter contrast-[1.03] brightness-[0.92]"
                    style={{ backgroundImage: `url(${meta.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30 group-hover:via-black/45 transition-colors" />
                </div>

                {/* Top Badge */}
                <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-[#f3e8cf] text-[10px] font-mono tracking-[0.2em] uppercase">
                    {meta.season}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-transform group-hover:rotate-45 group-hover:bg-[#c5a880] group-hover:text-black">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                {/* Bottom Narrative Content */}
                <div className="relative z-10 p-6 sm:p-8 text-white">
                  <h3 className="font-serif-luxury text-3xl sm:text-4xl font-light text-white mb-2 leading-tight group-hover:text-[#f3e8cf] transition-colors">
                    {col.title}
                  </h3>
                  <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed max-w-md mb-6 line-clamp-2">
                    {meta.subtitle}
                  </p>

                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#e8d7be] group-hover:text-white transition-colors">
                    <span>Discover Lookbook & Pieces</span>
                    <span className="text-xs transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </LocalizedClientLink>
            )
          })}
        </div>

        {/* Bottom Concierge / All Products Link */}
        <div className="mt-16 p-8 sm:p-12 rounded-2xl bg-[#0e0e11] text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10 shadow-lg">
          <div>
            <div className="inline-flex items-center gap-2 text-[#c5a880] text-xs font-semibold tracking-[0.2em] uppercase mb-2">
              <Compass size={14} />
              <span>Full Atelier Archive</span>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-light text-white">
              Looking for our foundational garments?
            </h3>
            <p className="text-stone-400 text-xs sm:text-sm font-light mt-1">
              Explore our core wardrobe catalog with single-origin cashmere and bespoke tailoring.
            </p>
          </div>
          <LocalizedClientLink
            href="/store"
            className="shrink-0 px-8 py-4 bg-[#f3e8cf] text-[#0e0e11] hover:bg-white text-xs font-semibold tracking-[0.2em] uppercase transition-all shadow-md"
          >
            Explore Catalog
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}
