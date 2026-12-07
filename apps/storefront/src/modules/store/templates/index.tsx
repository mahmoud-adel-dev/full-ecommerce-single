"use client"

import type { SearchClient } from "instantsearch.js"
import { Configure, InstantSearch } from "react-instantsearch"
import { PRODUCT_INDEX_NAME, searchClient } from "@lib/search-client"
import StoreHits from "@modules/store/components/store-hits"
import StoreRefinements from "@modules/store/components/store-refinements"
import StoreSearchBox from "@modules/store/components/store-search-box"
import { Sparkles } from "lucide-react"

const PRODUCT_LIMIT = 12

const StoreTemplate = ({ currencyCode }: { currencyCode: string }) => {
  return (
    <div className="bg-[#faf9f7] min-h-screen">
      {/* Atelier Store Header Banner */}
      <div className="bg-[#0e0e11] text-white py-14 sm:py-16 border-b border-[#c5a880]/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#c5a880]/15 via-transparent to-transparent pointer-events-none" />
        <div className="content-container relative z-10 text-center max-w-3xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#c5a880]/40 text-[#f3e8cf] text-[11px] font-medium tracking-[0.22em] uppercase mb-4">
            <Sparkles className="w-3 h-3 text-[#c5a880]" />
            <span>Autumn / Winter 2026 Archive</span>
          </div>
          <h1
            className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white mb-3"
            data-testid="store-page-title"
          >
            The Sartorial Collection
          </h1>
          <p className="text-stone-300 text-sm sm:text-base font-light tracking-wide leading-relaxed text-balance">
            Foundational silhouettes, Italian cashmere knitwear, and artisanal tailoring crafted for timeless longevity.
          </p>
        </div>
      </div>

      {/* Main Listing & Filters Grid */}
      <div className="py-10 content-container" data-testid="category-container">
        <div className="flex flex-col small:flex-row small:items-start gap-8">
          <InstantSearch
            indexName={PRODUCT_INDEX_NAME}
            searchClient={searchClient as unknown as SearchClient}
            routing
            future={{ preserveSharedStateOnUnmount: true }}
          >
            <Configure hitsPerPage={PRODUCT_LIMIT} />
            <StoreRefinements currencyCode={currencyCode} />
            <div className="w-full min-w-0">
              <StoreSearchBox />
              <StoreHits
                hitsPerPage={PRODUCT_LIMIT}
                currencyCode={currencyCode}
              />
            </div>
          </InstantSearch>
        </div>
      </div>
    </div>
  )
}

export default StoreTemplate
