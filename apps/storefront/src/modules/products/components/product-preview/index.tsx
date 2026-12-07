import { Text } from "@modules/common/components/ui"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  // const pricedProduct = await listProducts({
  //   regionId: region.id,
  //   queryParams: { id: [product.id!] },
  // }).then(({ response }) => response.products[0])

  // if (!pricedProduct) {
  //   return null
  // }

  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <LocalizedClientLink href={`/products/${product.handle}`} className="group block">
      <div data-testid="product-wrapper" className="relative flex flex-col">
        <div className="relative overflow-hidden">
          <Thumbnail
            thumbnail={product.thumbnail}
            images={product.images}
            alt={product.title}
            size="full"
            isFeatured={isFeatured}
          />
          {/* Luxury Corner Tag */}
          <div className="absolute top-3 left-3 z-10">
            <span className="px-2.5 py-1 bg-[#0e0e11]/85 text-[#f3e8cf] text-[9.5px] tracking-[0.2em] uppercase font-medium backdrop-blur-sm border border-[#c5a880]/30">
              ATELIER
            </span>
          </div>

          {/* Quick Hover Overlay Button */}
          <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-10 flex justify-center pointer-events-none">
            <span className="w-full py-2.5 bg-white/95 text-stone-900 text-center text-[11px] tracking-[0.2em] uppercase font-semibold shadow-lg backdrop-blur-md border border-stone-200">
              VIEW DETAILS
            </span>
          </div>
        </div>

        <div className="flex flex-col mt-4 gap-1">
          <div className="flex items-baseline justify-between gap-2">
            <span
              className="text-stone-900 font-serif-luxury text-lg tracking-wide group-hover:text-[#98784d] transition-colors truncate"
              data-testid="product-title"
            >
              {product.title}
            </span>
            <div className="flex items-center text-sm font-medium text-stone-900 shrink-0">
              {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
            </div>
          </div>
          <span className="text-[11px] tracking-[0.12em] uppercase text-stone-400 font-light">
            Florentine Craft • 100% Organic
          </span>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
