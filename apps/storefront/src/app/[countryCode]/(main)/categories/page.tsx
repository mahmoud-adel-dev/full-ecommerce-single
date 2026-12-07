import { Metadata } from "next"
import { notFound } from "next/navigation"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { listCategories } from "@lib/data/categories"
import { getRegion } from "@lib/data/regions"
import { Sparkles, ArrowUpRight, Compass, Layers, Scissors, Feather, ShieldCheck } from "lucide-react"

export const metadata: Metadata = {
  title: "Capsules & Categories | Maison Élégance",
  description: "Explore sartorial capsules, single-origin cashmere, and foundational wardrobe architectures.",
}

const CATEGORY_META: Record<string, { image: string; tag: string; description: string }> = {
  shirts: {
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=85&w=1200&auto=format&fit=crop",
    tag: "Sartorial Shirting",
    description: "Crisp Egyptian combed cotton and hand-rolled French seams for immaculate drape.",
  },
  sweatshirts: {
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=85&w=1200&auto=format&fit=crop",
    tag: "Cashmere & Knitwear",
    description: "Plush 2-ply Mongolian cashmere woven with gossamer silk for weightless warmth.",
  },
  pants: {
    image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=85&w=1200&auto=format&fit=crop",
    tag: "Tailored Trousers",
    description: "Florentine pleats, extended tab waistbands, and natural drape wool-blend gabardine.",
  },
  merch: {
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=85&w=1200&auto=format&fit=crop",
    tag: "Archival Keepsakes",
    description: "Signature monogrammed keepsakes, heirloom leather accessories, and atelier editions.",
  },
}

const DEFAULT_CATEGORY_IMG =
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=85&w=1200&auto=format&fit=crop"

export default async function CategoriesPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  const [region, categories] = await Promise.all([
    getRegion(countryCode),
    listCategories(),
  ])

  if (!region) {
    notFound()
  }

  // Filter root categories or categories without parent
  const rootCategories = (categories || []).filter(
    (c) => !c.parent_category_id
  )

  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#17171a] py-16 sm:py-24">
      <div className="content-container">
        {/* Editorial Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f3ebd8] text-[#8c6b3e] text-xs font-semibold tracking-[0.2em] uppercase mb-5">
            <Sparkles size={13} />
            <span>ATELIER SARTORIAL DIRECTORY</span>
          </div>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-light text-stone-900 tracking-tight leading-[1.08] mb-6">
            The Sartorial
            <span className="block italic text-[#a8834a]">Capsules & Categories.</span>
          </h1>
          <p className="text-stone-600 text-base sm:text-lg font-light leading-relaxed tracking-wide">
            Every category represents an obsessive study in texture, construction, and enduring silhouette. Handcrafted across our Florence and Biella ateliers.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {rootCategories.map((cat, idx) => {
            const meta = CATEGORY_META[cat.handle] || {
              image: DEFAULT_CATEGORY_IMG,
              tag: "Atelier Capsule",
              description: cat.description || "Mastercrafted with uncompromising artisanal precision.",
            }

            return (
              <LocalizedClientLink
                key={cat.id}
                href={`/categories/${cat.handle}`}
                className="group relative overflow-hidden rounded-xl bg-white border border-[#ece7df] shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between min-h-[420px]"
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
                    0{idx + 1} • {meta.tag}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-transform group-hover:rotate-45 group-hover:bg-[#c5a880] group-hover:text-black">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                {/* Bottom Narrative Content */}
                <div className="relative z-10 p-6 sm:p-8 text-white">
                  <h3 className="font-serif-luxury text-3xl sm:text-4xl font-light text-white mb-2 leading-tight group-hover:text-[#f3e8cf] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed max-w-md mb-6 line-clamp-2">
                    {meta.description}
                  </p>

                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#e8d7be] group-hover:text-white transition-colors">
                    <span>Explore Capsule</span>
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
              <span>Complete Catalog</span>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-light text-white">
              Prefer to view the entirety of the collection?
            </h3>
            <p className="text-stone-400 text-xs sm:text-sm font-light mt-1">
              Filter by size, color, single-origin materials, and sartorial fits.
            </p>
          </div>
          <LocalizedClientLink
            href="/store"
            className="shrink-0 px-8 py-4 bg-[#f3e8cf] text-[#0e0e11] hover:bg-white text-xs font-semibold tracking-[0.2em] uppercase transition-all shadow-md"
          >
            Browse All Products
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}
