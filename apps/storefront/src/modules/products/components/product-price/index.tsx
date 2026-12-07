import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"

export default function ProductPrice({
  product,
  variant,
}: {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
}) {
  const { cheapestPrice, variantPrice } = getProductPrice({
    product,
    variantId: variant?.id,
  })

  const selectedPrice = variant ? variantPrice : cheapestPrice

  if (!selectedPrice) {
    return <div className="block w-32 h-8 bg-stone-100 animate-pulse" />
  }

  const isSale = selectedPrice.price_type === "sale"

  return (
    <div className="flex flex-col gap-1 py-1">
      <div className="flex items-baseline gap-3">
        <span className="text-2xl sm:text-3xl font-light text-[#0e0e11] tracking-tight font-serif-luxury">
          {!variant && <span className="text-base text-stone-500 font-sans mr-1">From</span>}
          <span
            data-testid="product-price"
            data-value={selectedPrice.calculated_price_number}
          >
            {selectedPrice.calculated_price}
          </span>
        </span>

        {isSale && (
          <span
            className="text-stone-400 line-through text-base font-light"
            data-testid="original-product-price"
            data-value={selectedPrice.original_price_number}
          >
            {selectedPrice.original_price}
          </span>
        )}

        {isSale && (
          <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-stone-900 text-[#f3e8cf]">
            Save {selectedPrice.percentage_diff}%
          </span>
        )}
      </div>

      <p className="text-[11px] text-stone-500 tracking-wide font-light">
        Duties & local European VAT included. White-glove delivery available.
      </p>
    </div>
  )
}
