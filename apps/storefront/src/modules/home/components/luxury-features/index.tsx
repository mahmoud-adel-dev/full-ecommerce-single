import React from "react"

const features = [
  {
    number: "01",
    title: "Sartorial Craftsmanship",
    description:
      "Every piece is constructed using traditional Florentine tailoring techniques, hand-finished seams, and reinforced stitching for generational longevity.",
    badge: "Florence Atelier",
  },
  {
    number: "02",
    title: "Pure & Sustainable Textiles",
    description:
      "100% GOTS certified organic Egyptian cotton and Mongolian cashmere, dyed with natural low-impact botanical mineral pigments.",
    badge: "Certified Organic",
  },
  {
    number: "03",
    title: "White-Glove Delivery",
    description:
      "Complimentary express courier service delivered in our signature magnetic rigid gift box with embossed ribbon and personalized card.",
    badge: "Keepsake Packaging",
  },
  {
    number: "04",
    title: "Private Maison Concierge",
    description:
      "Enjoy 24/7 personalized garment styling, private sizing consultations, and complimentary lifetime garment maintenance.",
    badge: "24/7 Assistance",
  },
]

export default function LuxuryFeatures() {
  return (
    <section className="w-full bg-[#f7f6f2] border-y border-[#e8e4db] py-16 sm:py-24">
      <div className="content-container">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] tracking-[0.25em] text-[#a8834a] font-semibold uppercase block mb-3">
            THE MAISON PHILOSOPHY
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-stone-900 tracking-tight">
            Quiet Luxury, Uncompromising Standards
          </h2>
          <div className="w-16 h-[1.5px] bg-[#c5a880] mx-auto mt-5" />
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group relative p-8 bg-white border border-[#eae5dc] rounded-none hover:border-[#c5a880]/60 transition-all duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-serif-luxury text-2xl text-[#c5a880] font-light">
                    {feature.number}
                  </span>
                  <span className="text-[10px] tracking-[0.16em] uppercase px-2.5 py-1 bg-[#faf8f5] text-stone-600 border border-[#eee8df] font-medium">
                    {feature.badge}
                  </span>
                </div>

                <h3 className="font-serif-luxury text-xl sm:text-2xl font-normal text-stone-900 mb-3 group-hover:text-[#98784d] transition-colors">
                  {feature.title}
                </h3>

                <p className="text-stone-500 text-xs sm:text-sm leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#f2ede4] flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#a8834a] font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                <span>✦ DISCOVER MORE</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
