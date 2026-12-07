import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Sparkles, Star } from "lucide-react"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  return (
    <div id="product-info" className="flex flex-col gap-y-3 pb-2">
      {/* Collection Capsule Tag */}
      {product.collection && (
        <div className="flex items-center gap-2">
          <LocalizedClientLink
            href={`/collections/${product.collection.handle}`}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#98784d] hover:text-[#0e0e11] uppercase transition-colors"
          >
            <Sparkles className="w-3 h-3 text-[#c5a880]" />
            <span>{product.collection.title}</span>
          </LocalizedClientLink>
          <span className="text-stone-300">•</span>
          <span className="text-[11px] tracking-widest text-stone-600 uppercase">
            Atelier Capsule 2026
          </span>
        </div>
      )}

      {/* Main Luxury Title */}
      <h1
        className="font-serif-luxury text-3xl sm:text-4xl text-[#0e0e11] font-light leading-[1.18] tracking-tight"
        data-testid="product-title"
      >
        {product.title}
      </h1>

      {/* Atelier Acclaim Rating */}
      <div className="flex items-center gap-2 text-xs text-stone-500">
        <div className="flex items-center text-[#c5a880]">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={13} className="fill-[#c5a880]" />
          ))}
        </div>
        <span className="font-medium text-stone-700">4.9 / 5</span>
        <span className="text-stone-300">•</span>
        <span className="tracking-wide">Atelier Client Review</span>
      </div>

      {/* Editorial Description */}
      {product.description && (
        <p
          className="text-stone-600 text-sm leading-relaxed font-light mt-1 whitespace-pre-line"
          data-testid="product-description"
        >
          {product.description}
        </p>
      )}
    </div>
  )
}

export default ProductInfo
