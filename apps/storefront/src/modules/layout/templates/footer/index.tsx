import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default async function Footer() {
  const [{ collections }, productCategories] = await Promise.all([
    listCollections({ fields: "id,handle,title" }),
    listCategories({
      fields:
        "id,name,handle,parent_category_id,category_children.id,category_children.name,category_children.handle",
    }),
  ])

  return (
    <footer className="w-full bg-[#0c0c0e] text-white border-t border-[#232328]">
      <div className="content-container flex flex-col w-full pt-20 pb-12">
        {/* Top Brand Statement Row */}
        <div className="flex flex-col lg:flex-row items-start justify-between pb-16 border-b border-white/10 gap-10">
          <div className="max-w-md">
            <LocalizedClientLink
              href="/"
              className="flex flex-col items-start group select-none"
            >
              <span className="font-serif-luxury text-3xl tracking-[0.24em] font-normal uppercase text-white group-hover:text-[#c5a880] transition-colors">
                MAISON ELEGANCE
              </span>
              <span className="text-[9px] tracking-[0.35em] text-[#c5a880] font-medium uppercase mt-1">
                HAUTE COUTURE & SARTORIAL ATELIER • EST. 2026
              </span>
            </LocalizedClientLink>
            <p className="mt-4 text-xs leading-relaxed text-stone-400 font-light">
              Crafted in Florence and Milan. We dedicate ourselves to the pursuit of quiet luxury, using only generational tailoring and 100% sustainable organic textiles.
            </p>
          </div>

          {/* Concierge & Boutiques Info */}
          <div className="flex flex-col sm:flex-row gap-8 lg:gap-14 text-xs font-light text-stone-300">
            <div>
              <span className="text-[10px] tracking-[0.2em] text-[#c5a880] uppercase font-semibold block mb-2">
                SALON CONCIERGE
              </span>
              <p className="text-stone-400">concierge@maison-elegance.com</p>
              <p className="text-stone-400 mt-1">+33 (0)1 42 68 00 00</p>
            </div>
            <div>
              <span className="text-[10px] tracking-[0.2em] text-[#c5a880] uppercase font-semibold block mb-2">
                MAISON FLAGSHIPS
              </span>
              <p className="text-stone-400">Rue du Faubourg Saint-Honoré, Paris</p>
              <p className="text-stone-400 mt-1">Via Montenapoleone, Milan</p>
            </div>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-10 py-16 text-xs font-light border-b border-white/10">
          {/* Column 1: Collections */}
          <div className="flex flex-col gap-y-3">
            <span className="text-[11px] tracking-[0.22em] text-[#c5a880] uppercase font-semibold">
              The Collections
            </span>
            <ul className="flex flex-col gap-2.5 text-stone-400">
              {collections && collections.length > 0 ? (
                collections.slice(0, 6).map((c) => (
                  <li key={c.id}>
                    <LocalizedClientLink
                      className="hover:text-white transition-colors"
                      href={`/collections/${c.handle}`}
                    >
                      {c.title}
                    </LocalizedClientLink>
                  </li>
                ))
              ) : (
                <>
                  <li>
                    <LocalizedClientLink className="hover:text-white transition-colors" href="/store">
                      Summer Essentials
                    </LocalizedClientLink>
                  </li>
                  <li>
                    <LocalizedClientLink className="hover:text-white transition-colors" href="/store">
                      Winter Layers
                    </LocalizedClientLink>
                  </li>
                  <li>
                    <LocalizedClientLink className="hover:text-white transition-colors" href="/store">
                      Everyday Basics
                    </LocalizedClientLink>
                  </li>
                </>
              )}
              <li>
                <LocalizedClientLink
                  className="text-[#e8d7be] hover:text-white transition-colors mt-1 block font-medium"
                  href="/store"
                >
                  View All Pieces →
                </LocalizedClientLink>
              </li>
            </ul>
          </div>

          {/* Column 2: Categories / Capsules */}
          <div className="flex flex-col gap-y-3">
            <span className="text-[11px] tracking-[0.22em] text-[#c5a880] uppercase font-semibold">
              Atelier Wardrobe
            </span>
            <ul className="flex flex-col gap-2.5 text-stone-400" data-testid="footer-categories">
              {productCategories && productCategories.length > 0 ? (
                productCategories.slice(0, 6).map((c) => (
                  <li key={c.id}>
                    <LocalizedClientLink
                      className="hover:text-white transition-colors"
                      href={`/categories/${c.handle}`}
                      data-testid="category-link"
                    >
                      {c.name}
                    </LocalizedClientLink>
                  </li>
                ))
              ) : (
                <>
                  <li>
                    <LocalizedClientLink className="hover:text-white transition-colors" href="/store">
                      Tailored Overshirts
                    </LocalizedClientLink>
                  </li>
                  <li>
                    <LocalizedClientLink className="hover:text-white transition-colors" href="/store">
                      Cashmere Knitwear
                    </LocalizedClientLink>
                  </li>
                  <li>
                    <LocalizedClientLink className="hover:text-white transition-colors" href="/store">
                      Organic Combed Tees
                    </LocalizedClientLink>
                  </li>
                  <li>
                    <LocalizedClientLink className="hover:text-white transition-colors" href="/store">
                      Pleated Trousers
                    </LocalizedClientLink>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Column 3: Client Services */}
          <div className="flex flex-col gap-y-3">
            <span className="text-[11px] tracking-[0.22em] text-[#c5a880] uppercase font-semibold">
              Client Concierge
            </span>
            <ul className="flex flex-col gap-2.5 text-stone-400">
              <li>
                <LocalizedClientLink className="hover:text-white transition-colors" href="/shipping">
                  Complimentary Shipping
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink className="hover:text-white transition-colors" href="/returns">
                  Exchange & Returns Policy
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink className="hover:text-white transition-colors" href="/contact">
                  Private Styling Consultation
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink className="hover:text-white transition-colors" href="/search">
                  Search The Archive
                </LocalizedClientLink>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Ethics */}
          <div className="flex flex-col gap-y-3">
            <span className="text-[11px] tracking-[0.22em] text-[#c5a880] uppercase font-semibold">
              Ethics & Legal
            </span>
            <ul className="flex flex-col gap-2.5 text-stone-400">
              <li>
                <LocalizedClientLink className="hover:text-white transition-colors" href="/terms">
                  Terms of Service
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink className="hover:text-white transition-colors" href="/privacy">
                  Privacy Policy
                </LocalizedClientLink>
              </li>
              <li>
                <span className="text-stone-400">
                  GOTS Certified Sustainable
                </span>
              </li>
              <li>
                <span className="text-stone-400">
                  Carbon-Neutral Delivery
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Payment Badges */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} MAISON ELEGANCE. All rights reserved. High Fashion & Lifestyle.</p>

          {/* Elegant Payment Pills */}
          <div className="flex items-center gap-3 text-[10px] tracking-wider uppercase text-stone-400 font-medium">
            <span className="px-2 py-0.5 border border-white/10 rounded-sm">Apple Pay</span>
            <span className="px-2 py-0.5 border border-white/10 rounded-sm">Visa</span>
            <span className="px-2 py-0.5 border border-white/10 rounded-sm">Mastercard</span>
            <span className="px-2 py-0.5 border border-white/10 rounded-sm">Amex</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
