import React, { Suspense } from "react"
import VariantImageGallery from "@modules/products/components/image-gallery/variant-image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"
import { ChevronRight, ShieldCheck, Sparkles, Feather, PackageCheck } from "lucide-react"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  return (
    <div className="bg-[#faf9f7] min-h-screen">
      {/* 1. Atelier Breadcrumbs Navigation */}
      <div className="border-b border-stone-200/80 bg-white/70 backdrop-blur-sm sticky top-0 z-10">
        <div className="content-container py-3 flex items-center gap-2 text-xs tracking-wider text-stone-500 overflow-x-auto no-scrollbar">
          <LocalizedClientLink
            href="/"
            className="hover:text-black uppercase transition-colors shrink-0"
          >
            Maison
          </LocalizedClientLink>
          <ChevronRight size={12} className="text-stone-300 shrink-0" />
          <LocalizedClientLink
            href="/store"
            className="hover:text-black uppercase transition-colors shrink-0"
          >
            Collections
          </LocalizedClientLink>
          {product.collection && (
            <>
              <ChevronRight size={12} className="text-stone-300 shrink-0" />
              <LocalizedClientLink
                href={`/collections/${product.collection.handle}`}
                className="hover:text-black uppercase transition-colors shrink-0 text-[#98784d]"
              >
                {product.collection.title}
              </LocalizedClientLink>
            </>
          )}
          <ChevronRight size={12} className="text-stone-300 shrink-0" />
          <span className="text-stone-900 font-medium truncate uppercase">
            {product.title}
          </span>
        </div>
      </div>

      {/* 2. Main Luxury Product Showcase Grid (2-Column Asymmetric) */}
      <div
        className="content-container py-8 sm:py-12"
        data-testid="product-container"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-start">
          {/* Left Column: Editorial Gallery & Atelier Standards (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="w-full relative">
              <VariantImageGallery product={product} />
            </div>

            {/* Atelier Craftsmanship Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-stone-200/80">
              <div className="bg-white p-5 border border-stone-200/70 shadow-sm flex flex-col gap-2">
                <div className="w-8 h-8 rounded-full bg-[#f3e8cf]/50 flex items-center justify-center text-[#98784d]">
                  <Sparkles size={16} />
                </div>
                <h4 className="font-serif-luxury text-base font-semibold text-stone-900">
                  Florence Atelier
                </h4>
                <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                  Tailored by master artisans in Tuscany with hand-finished seams.
                </p>
              </div>

              <div className="bg-white p-5 border border-stone-200/70 shadow-sm flex flex-col gap-2">
                <div className="w-8 h-8 rounded-full bg-[#f3e8cf]/50 flex items-center justify-center text-[#98784d]">
                  <Feather size={16} />
                </div>
                <h4 className="font-serif-luxury text-base font-semibold text-stone-900">
                  Organic Cashmere
                </h4>
                <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                  100% certified ethically sourced raw fibers from select heritage farms.
                </p>
              </div>

              <div className="bg-white p-5 border border-stone-200/70 shadow-sm flex flex-col gap-2">
                <div className="w-8 h-8 rounded-full bg-[#f3e8cf]/50 flex items-center justify-center text-[#98784d]">
                  <PackageCheck size={16} />
                </div>
                <h4 className="font-serif-luxury text-base font-semibold text-stone-900">
                  Signature Packaging
                </h4>
                <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                  Delivered in our numbered keepsake box with custom monogram silk ribbon.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Atelier Purchase Salon (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col lg:sticky lg:top-20 bg-white p-6 sm:p-8 border border-stone-200/80 shadow-[0_10px_35px_rgba(0,0,0,0.03)] gap-y-6">
            <ProductInfo product={product} />

            <div className="h-px bg-stone-200/80 w-full" />

            <ProductActions product={product} region={region} />

            <div className="h-px bg-stone-200/80 w-full" />

            {/* Accordion Tabs for specifications and care */}
            <div className="pt-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-800 mb-3">
                Atelier Specifications & Care
              </h3>
              <ProductTabs product={product} />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Related Atelier Creations */}
      <div
        className="content-container my-16 sm:my-24 pt-12 border-t border-stone-200/80"
        data-testid="related-products-container"
      >
        <div className="flex flex-col items-center text-center mb-10">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#98784d] font-semibold mb-2">
            Curated Ensemble
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-light text-stone-900">
            Complete The Look
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 font-light mt-2 max-w-md">
            Harmonious pieces chosen by our atelier stylists to accompany this silhouette.
          </p>
        </div>

        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
      </div>
    </div>
  )
}

export default ProductTemplate
