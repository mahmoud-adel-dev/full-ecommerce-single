import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

const collectionImages: Record<string, string> = {
  "summer-essentials":
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200&auto=format&fit=crop",
  "winter-layers":
    "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop",
  "everyday-basics":
    "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop",
  "limited-run":
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop",
}

const collectionSubtitles: Record<string, string> = {
  "summer-essentials": "Breathable Irish linen & combed organic tees",
  "winter-layers": "Mongolian cashmere knits & tailored overshirts",
  "everyday-basics": "Sartorial foundational silhouettes for every day",
  "limited-run": "Numbered atelier editions & rare dye runs",
}

export default function CollectionShowcase({
  collections,
}: {
  collections: HttpTypes.StoreCollection[]
}) {
  if (!collections || collections.length === 0) {
    return null
  }

  return (
    <section className="w-full py-20 sm:py-28 bg-[#faf9f7]">
      <div className="content-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-[#e8e3d8]">
          <div>
            <span className="text-[11px] tracking-[0.25em] text-[#a8834a] font-semibold uppercase block mb-2">
              CURATED WARDROBE
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-stone-900">
              The Seasonal Capsules
            </h2>
          </div>
          <LocalizedClientLink
            href="/store"
            className="mt-4 md:mt-0 text-[12px] tracking-[0.2em] uppercase text-stone-700 hover:text-[#98784d] font-medium flex items-center gap-2 group transition-colors"
          >
            <span>View All Curations</span>
            <span className="text-[#c5a880] group-hover:translate-x-1 transition-transform">
              →
            </span>
          </LocalizedClientLink>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.slice(0, 4).map((col, index) => {
            const image =
              collectionImages[col.handle] ||
              "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop"
            const subtitle =
              collectionSubtitles[col.handle] ||
              "Exquisite tailoring and modern silhouettes"

            return (
              <LocalizedClientLink
                key={col.id}
                href={`/collections/${col.handle}`}
                className="group relative h-[480px] overflow-hidden flex flex-col justify-end p-8 bg-[#141416] text-white transition-all duration-500"
              >
                {/* Background Image */}
                <Image
                  src={image}
                  alt={col.title}
                  fill
                  className="object-cover object-center opacity-65 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-300" />

                {/* Card Content */}
                <div className="relative z-10">
                  <div className="text-[10px] tracking-[0.22em] text-[#e8d7be] uppercase font-medium mb-2">
                    CAPSULE 0{index + 1}
                  </div>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-normal mb-2 text-white group-hover:text-[#f3e8cf] transition-colors">
                    {col.title}
                  </h3>
                  <p className="text-stone-300 text-xs font-light leading-relaxed mb-6 opacity-85 line-clamp-2">
                    {subtitle}
                  </p>

                  <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase font-semibold text-white border-b border-[#c5a880] pb-1 group-hover:border-white transition-colors">
                    <span>EXPLORE CAPSULE</span>
                    <span className="text-[#c5a880] group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </div>
                </div>
              </LocalizedClientLink>
            )
          })}
        </div>
      </div>
    </section>
  )
}
