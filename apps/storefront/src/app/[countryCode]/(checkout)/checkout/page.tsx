import { retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import PaymentWrapper from "@modules/checkout/components/payment-wrapper"
import CheckoutForm from "@modules/checkout/templates/checkout-form"
import CheckoutSummary from "@modules/checkout/templates/checkout-summary"
import { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Atelier Checkout | Maison Élégance",
  description: "Secure haute couture checkout and order completion.",
}

export default async function Checkout() {
  const cart = await retrieveCart()

  if (!cart) {
    return notFound()
  }

  const customer = await retrieveCustomer()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Checkout Stepper Header */}
      <div className="mb-8 pb-6 border-b border-stone-200/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.25em] text-[#98784d] uppercase">
              Exclusive Order Checkout
            </span>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl font-light text-stone-900 mt-1">
              Atelier Order Completion
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-stone-500 font-light">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Encrypted Atelier Gateway</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Form Steps + Sticky Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Checkout Steps (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <PaymentWrapper cart={cart}>
            <CheckoutForm cart={cart} customer={customer} />
          </PaymentWrapper>
        </div>

        {/* Right Column: Sticky Atelier Order Summary (5 Cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <CheckoutSummary cart={cart} />
        </div>
      </div>
    </div>
  )
}
