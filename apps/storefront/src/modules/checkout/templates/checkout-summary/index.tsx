import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"
import CartTotals from "@modules/common/components/cart-totals"
import { HttpTypes } from "@medusajs/types"
import { Gift, ShieldCheck, Sparkles } from "lucide-react"

const CheckoutSummary = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  const itemCount =
    cart.items?.reduce((acc, item) => acc + item.quantity, 0) || 0

  return (
    <div className="w-full bg-white p-6 sm:p-8 border border-stone-200/80 shadow-[0_10px_35px_rgba(0,0,0,0.03)] flex flex-col gap-y-6">
      {/* Summary Header */}
      <div className="flex items-baseline justify-between border-b border-stone-200/80 pb-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#98784d] font-semibold">
            Order Review
          </span>
          <h2 className="font-serif-luxury text-2xl font-light text-stone-900 mt-0.5">
            Atelier Bag Summary
          </h2>
        </div>
        <span className="px-2.5 py-1 bg-stone-100 text-stone-700 text-xs font-mono font-medium">
          {itemCount} {itemCount === 1 ? "Item" : "Items"}
        </span>
      </div>

      {/* Items Preview */}
      <div className="py-1">
        <ItemsPreviewTemplate cart={cart} />
      </div>

      {/* Promotional Atelier Code */}
      <div className="border-t border-b border-stone-200/80 py-4">
        <DiscountCode cart={cart} />
      </div>

      {/* Cart Totals & Taxes */}
      <div>
        <CartTotals totals={cart} />
      </div>

      {/* Complimentary Luxury Packaging Notice */}
      <div className="p-4 bg-[#faf9f7] border border-[#c5a880]/30 flex items-start gap-3">
        <Gift size={18} className="text-[#98784d] shrink-0 mt-0.5" />
        <div className="text-xs">
          <p className="font-medium text-stone-900">
            Complimentary Signature Box & Silk Dustbag
          </p>
          <p className="text-stone-500 font-light mt-0.5">
            Every creation is prepared in Florence by hand and wrapped in archival tissue.
          </p>
        </div>
      </div>
    </div>
  )
}

export default CheckoutSummary
