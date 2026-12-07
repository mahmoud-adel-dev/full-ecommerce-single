import React from "react"

const quotes = [
  {
    publication: "VOGUE",
    quote: "“Redefining contemporary luxury essentials with obsessive precision and sublime fabrics.”",
  },
  {
    publication: "GQ EDITORIAL",
    quote: "“The benchmark for effortless sartorial tailoring. Understated, tactile, and immortal.”",
  },
  {
    publication: "HARPER’S BAZAAR",
    quote: "“A masterclass in quiet luxury. Wardrobe cornerstones designed to endure for decades.”",
  },
]

export default function PressAcclaim() {
  return (
    <section className="w-full bg-[#f4f2ec] border-b border-[#e5e0d4] py-16">
      <div className="content-container">
        <div className="text-center mb-10">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#a8834a] font-semibold">
            CRITICAL ACCLAIM & EDITORIAL PRAISE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 divide-y md:divide-y-0 md:divide-x divide-[#ddd7c9]">
          {quotes.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center px-6 pt-6 md:pt-0">
              <span className="font-serif-luxury text-xl sm:text-2xl tracking-[0.25em] text-stone-900 font-semibold mb-4">
                {item.publication}
              </span>
              <p className="font-serif-luxury italic text-stone-700 text-base sm:text-lg font-light leading-relaxed max-w-sm">
                {item.quote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
