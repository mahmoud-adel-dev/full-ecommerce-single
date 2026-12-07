import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ArrowLeft, Lock, ShieldCheck, Sparkles, HelpCircle } from "lucide-react"

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="w-full bg-[#faf9f7] min-h-screen flex flex-col text-stone-900">
      {/* 1. Luxury Maison Checkout Header */}
      <header className="h-20 bg-white/95 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-30">
        <nav className="flex h-full items-center content-container justify-between max-w-7xl mx-auto px-6">
          {/* Back to Bag */}
          <LocalizedClientLink
            href="/cart"
            className="flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-stone-500 hover:text-black transition-colors flex-1 basis-0"
            data-testid="back-to-cart-link"
          >
            <ArrowLeft size={14} className="text-[#98784d]" />
            <span className="hidden sm:inline">Back to Atelier Bag</span>
            <span className="inline sm:hidden">Bag</span>
          </LocalizedClientLink>

          {/* Maison Brand Logo */}
          <LocalizedClientLink
            href="/"
            className="flex flex-col items-center group text-center"
            data-testid="store-link"
          >
            <span className="font-serif-luxury text-xl sm:text-2xl tracking-[0.22em] font-light text-stone-950 uppercase group-hover:text-[#98784d] transition-colors">
              Maison Élégance
            </span>
            <span className="text-[9px] tracking-[0.3em] uppercase text-stone-400 font-light hidden sm:block">
              Paris • Milan • Florence
            </span>
          </LocalizedClientLink>

          {/* Secure SSL Notice */}
          <div className="flex items-center justify-end gap-2 text-xs text-stone-500 tracking-wider flex-1 basis-0">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-50 border border-stone-200 text-stone-700">
              <Lock size={12} className="text-[#98784d]" />
              <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-wider hidden sm:inline">
                256-Bit Encrypted
              </span>
              <span className="text-[10px] font-medium uppercase tracking-wider inline sm:hidden">
                Secure
              </span>
            </div>
          </div>
        </nav>
      </header>

      {/* 2. Main Checkout Form & Summary Content */}
      <main className="flex-1 relative" data-testid="checkout-container">
        {children}
      </main>

      {/* 3. Luxury Reassurance & Atelier Concierge Footer */}
      <footer className="mt-16 bg-white border-t border-stone-200/80 py-10">
        <div className="content-container max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8 border-b border-stone-200/70 text-xs">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#f3e8cf]/60 flex items-center justify-center text-[#98784d] shrink-0">
                <ShieldCheck size={16} />
              </div>
              <div>
                <h4 className="font-serif-luxury text-sm font-semibold text-stone-900 uppercase tracking-wider">
                  Authenticity Guaranteed
                </h4>
                <p className="text-stone-500 font-light mt-0.5">
                  Direct from our Florentine workshops with individual Certificate of Craft.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#f3e8cf]/60 flex items-center justify-center text-[#98784d] shrink-0">
                <Sparkles size={16} />
              </div>
              <div>
                <h4 className="font-serif-luxury text-sm font-semibold text-stone-900 uppercase tracking-wider">
                  Signature Keepsake Box
                </h4>
                <p className="text-stone-500 font-light mt-0.5">
                  Complimentary luxury gift box, tissue wrap, and custom monogram envelope.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#f3e8cf]/60 flex items-center justify-center text-[#98784d] shrink-0">
                <HelpCircle size={16} />
              </div>
              <div>
                <h4 className="font-serif-luxury text-sm font-semibold text-stone-900 uppercase tracking-wider">
                  Private Client Concierge
                </h4>
                <p className="text-stone-500 font-light mt-0.5">
                  Assistance 24/7 via private salon advisor: concierge@maisonelegance.com
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-400 gap-3">
            <p>© {new Date().getFullYear()} MAISON ÉLÉGANCE. ALL RIGHTS RESERVED.</p>
            <div className="flex items-center gap-6 uppercase tracking-wider">
              <span>Security & Privacy</span>
              <span>Terms of Sale</span>
              <span>White-Glove Delivery</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
