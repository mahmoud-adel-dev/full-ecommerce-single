"use client"

import { Text, clx } from "@modules/common/components/ui"
import PaymentButton from "../payment-button"
import { useSearchParams } from "next/navigation"
import { HttpTypes } from "@medusajs/types"
import { CheckCircleSolid } from "@medusajs/icons"
import { ShieldCheck } from "lucide-react"

const Review = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  const searchParams = useSearchParams()

  const isOpen = searchParams.get("step") === "review"

  const paidByGiftcard = !!(
    (cart as unknown as Record<string, unknown>)?.gift_cards &&
    ((cart as unknown as Record<string, unknown>)?.gift_cards as unknown[])?.length > 0 &&
    cart?.total === 0
  )

  const previousStepsCompleted =
    cart.shipping_address &&
    (cart.shipping_methods?.length ?? 0) > 0 &&
    (cart.payment_collection || paidByGiftcard)

  return (
    <div className="bg-white p-6 sm:p-8 border border-stone-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
      <div className="flex flex-row items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-[#0e0e11] text-[#f3e8cf] text-xs font-mono font-medium flex items-center justify-center shrink-0">
            04
          </span>
          <h2
            className={clx(
              "font-serif-luxury text-2xl text-stone-900 font-light flex items-center gap-2",
              {
                "opacity-50 pointer-events-none select-none": !isOpen,
              }
            )}
          >
            Review & Final Confirmation
            {!isOpen && previousStepsCompleted && (
              <CheckCircleSolid className="text-emerald-600" />
            )}
          </h2>
        </div>
      </div>

      {isOpen && previousStepsCompleted && (
        <>
          <div className="bg-[#faf9f7] border border-stone-200/80 p-4 mb-6 flex items-start gap-3">
            <ShieldCheck size={18} className="text-[#98784d] shrink-0 mt-0.5" />
            <div className="text-xs text-stone-600 font-light leading-relaxed">
              By confirming your atelier purchase, you accept Maison Élégance&apos;s{" "}
              <span className="text-stone-900 font-medium underline">Terms of Sale</span>,{" "}
              <span className="text-stone-900 font-medium underline">Returns Policy</span>, and{" "}
              <span className="text-stone-900 font-medium underline">Privacy Policy</span>. Your payment
              is protected by end-to-end 256-bit encryption.
            </div>
          </div>

          <div className="pt-2">
            <PaymentButton cart={cart} data-testid="submit-order-button" />
          </div>
        </>
      )}
    </div>
  )
}

export default Review
