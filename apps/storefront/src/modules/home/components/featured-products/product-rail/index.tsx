import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import { Text } from "@modules/common/components/ui"

import InteractiveLink from "@modules/common/components/interactive-link"
import ProductPreview from "@modules/products/components/product-preview"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price",
    },
  })

  if (!pricedProducts || pricedProducts.length === 0) {
    return null
  }

  return (
    <div className="content-container py-16 sm:py-24 border-b border-[#ece8df]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
        <div>
          <span className="text-[10px] tracking-[0.25em] text-[#a8834a] font-semibold uppercase block mb-2">
            ATELIER CAPSULE
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-light text-stone-900">
            {collection.title}
          </h2>
        </div>
        <InteractiveLink
          href={`/collections/${collection.handle}`}
          className="text-[11px] tracking-[0.2em] uppercase font-semibold text-stone-700 hover:text-[#98784d] transition-colors"
        >
          Explore Entire Capsule
        </InteractiveLink>
      </div>
      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12 sm:gap-y-16">
        {pricedProducts.map((product) => (
          <li key={product.id}>
            <ProductPreview product={product} region={region} isFeatured />
          </li>
        ))}
      </ul>
    </div>
  )
}
