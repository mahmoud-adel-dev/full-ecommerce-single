import { Suspense } from "react"

import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import Search from "@modules/layout/components/search"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
    <div className="sticky top-0 inset-x-0 z-50 group">
      {/* Top Luxury Announcement Bar */}
      <div className="bg-[#0e0e11] text-[#e8d7be] text-[11px] tracking-[0.18em] py-2 px-4 border-b border-[#24232a] text-center font-medium">
        <div className="content-container flex items-center justify-between">
          <span className="hidden md:inline text-[10px] text-stone-400 tracking-[0.2em] uppercase">
            ATELIER SARTORIAL • 2026
          </span>
          <div className="mx-auto flex items-center gap-2">
            <span className="text-[#c5a880]">✦</span>
            <span className="uppercase">COMPLIMENTARY WHITE-GLOVE DELIVERY OVER €200</span>
            <span className="hidden sm:inline text-[#c5a880] mx-1">•</span>
            <span className="hidden sm:inline text-stone-300">CODE: <strong className="text-[#f3e8cf]">LUXE20</strong> FOR 20% OFF</span>
            <span className="text-[#c5a880]">✦</span>
          </div>
          <span className="hidden md:inline text-[10px] text-stone-400 tracking-[0.2em] uppercase">
            WORLDWIDE COURIER
          </span>
        </div>
      </div>

      <header className="relative h-20 mx-auto duration-200 luxury-glass border-b border-[#ece8df]/80 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)]">
        <nav className="content-container flex items-center justify-between w-full h-full text-small-regular">
          {/* Left: SideMenu & Quick Links */}
          <div className="flex-1 basis-0 h-full flex items-center gap-6">
            <div className="h-full flex items-center">
              <SideMenu regions={regions} locales={locales} currentLocale={currentLocale} />
            </div>

            <div className="hidden lg:flex items-center gap-6 text-[12px] tracking-[0.16em] uppercase text-stone-600 font-medium">
              <LocalizedClientLink
                href="/collections"
                className="hover:text-stone-900 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#a8834a] hover:after:w-full after:transition-all after:duration-300"
              >
                Collections
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/categories"
                className="hover:text-stone-900 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#a8834a] hover:after:w-full after:transition-all after:duration-300"
              >
                Capsules
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/store"
                className="hover:text-stone-900 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#a8834a] hover:after:w-full after:transition-all after:duration-300"
              >
                Catalog
              </LocalizedClientLink>
            </div>
          </div>

          {/* Center: Maison Brand Mark */}
          <div className="flex items-center h-full">
            <LocalizedClientLink
              href="/"
              className="flex flex-col items-center group text-center py-1 select-none"
              data-testid="nav-store-link"
            >
              <span className="font-serif-luxury text-2xl sm:text-3xl tracking-[0.24em] font-normal uppercase text-stone-900 group-hover:text-[#98784d] transition-colors duration-300">
                MAISON ELEGANCE
              </span>
              <span className="text-[8.5px] tracking-[0.38em] text-[#a8834a] font-medium uppercase mt-0.5">
                HAUTE COUTURE • PARIS • MILAN
              </span>
            </LocalizedClientLink>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-x-6 h-full flex-1 basis-0 justify-end text-[12px] tracking-[0.14em] uppercase text-stone-600">
            <Search />
            <div className="hidden small:flex items-center gap-x-6 h-full">
              <LocalizedClientLink
                className="hover:text-stone-900 transition-colors font-medium"
                href="/account"
                data-testid="nav-account-link"
              >
                Account
              </LocalizedClientLink>
            </div>
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="hover:text-stone-900 flex gap-2 font-medium"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Cart (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>
        </nav>
      </header>
    </div>
  )
}
