"use client"

import React, { useState } from "react"

export default function NewsletterClub() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
    }
  }

  return (
    <section className="w-full py-24 sm:py-32 bg-[#17171c] text-white relative overflow-hidden border-t border-white/10">
      <div className="content-container max-w-4xl mx-auto text-center px-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-[#c5a880]/30 text-[#e8d7be] text-[10px] tracking-[0.25em] uppercase font-medium mb-6">
          <span>✦ THE PRIVATE SALON ✦</span>
        </div>

        <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-light text-white mb-6 tracking-tight">
          Enter The Atelier Society
        </h2>

        <p className="text-stone-300 text-sm sm:text-base font-light leading-relaxed max-w-xl mx-auto mb-10">
          Receive exclusive invitations to private seasonal capsule releases, preview access to limited edition runs, and complimentary bespoke styling consultations.
        </p>

        {subscribed ? (
          <div className="p-6 bg-white/5 border border-[#c5a880]/60 max-w-md mx-auto">
            <span className="text-[#e8d7be] text-sm tracking-wider uppercase font-medium block mb-1">
              Bienvenue to The Atelier Society
            </span>
            <p className="text-stone-400 text-xs font-light">
              Your private invitation and exclusive 20% privilege code (LUXE20) have been registered.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="w-full sm:flex-1 px-6 py-4 bg-white/5 border border-white/20 text-white placeholder-stone-400 text-sm focus:outline-none focus:border-[#c5a880] transition-colors"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-4 bg-[#f3e8cf] text-[#0e0e11] hover:bg-white text-[12px] font-semibold tracking-[0.2em] uppercase transition-all duration-300"
            >
              Join Atelier
            </button>
          </form>
        )}

        <div className="mt-8 flex items-center justify-center gap-6 text-[11px] text-stone-400 tracking-wider">
          <span>✓ Private Access</span>
          <span>✓ Zero Spam</span>
          <span>✓ Unsubscribe Anytime</span>
        </div>
      </div>
    </section>
  )
}
