import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import LuxuryFeatures from "@modules/home/components/luxury-features"
import CollectionShowcase from "@modules/home/components/collection-showcase"
import BrandStory from "@modules/home/components/brand-story"
import PressAcclaim from "@modules/home/components/press-acclaim"
import NewsletterClub from "@modules/home/components/newsletter-club"
import { listCollections } from "@lib/data/collections"
import { getRegion, listRegions } from "@lib/data/regions"
import { toJsonLd } from "@lib/util/product-structured-data"
import { getSiteOrigin, listCountryCodes, STORE_NAME } from "@lib/util/site"
import { buildRegionsReturnPolicies } from "@lib/util/store-policies"

export const dynamic = "force-dynamic"
export const revalidate = 0

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const { countryCode } = await props.params
  const [origin, regions] = await Promise.all([getSiteOrigin(), listRegions()])

  return {
    title: `${STORE_NAME} | Haute Couture & Sartorial Atelier`,
    description:
      "Discover timeless quiet luxury, artisanal Italian tailoring, and foundational capsules crafted for the discerning.",
    alternates: {
      canonical: `${origin}/${countryCode}`,
      languages: {
        ...Object.fromEntries(
          listCountryCodes(regions).map((code) => [
            `en-${code.toUpperCase()}`,
            `${origin}/${code}`,
          ])
        ),
        "x-default": origin,
      },
    },
  }
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!region) {
    return null
  }

  const [origin, regions] = await Promise.all([getSiteOrigin(), listRegions()])
  const homeUrl = `${origin}/${countryCode}`
  const returnPolicies = buildRegionsReturnPolicies(regions)
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: STORE_NAME,
      url: origin,
      ...(returnPolicies.length
        ? { hasMerchantReturnPolicy: returnPolicies }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: STORE_NAME,
      url: homeUrl,
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${homeUrl}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData) }}
      />
      {/* 1. Cinematic Haute Couture Hero */}
      <Hero />

      {/* 2. The Four Pillars of Luxury */}
      <LuxuryFeatures />

      {/* 3. Curated Wardrobe & Seasonal Capsules Grid */}
      {collections && collections.length > 0 && (
        <CollectionShowcase collections={collections} />
      )}

      {/* 4. Atelier Product Rails */}
      {collections && collections.length > 0 && (
        <div className="bg-[#faf9f7]">
          <ul className="flex flex-col">
            <FeaturedProducts collections={collections} region={region} />
          </ul>
        </div>
      )}

      {/* 5. The Maison Atelier Story & Philosophy */}
      <BrandStory />

      {/* 6. Critical Press Acclaim */}
      <PressAcclaim />

      {/* 7. The Private Salon / VIP Atelier Club */}
      <NewsletterClub />
    </>
  )
}
