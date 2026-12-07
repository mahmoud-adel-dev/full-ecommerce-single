"use client"

import { useEffect, useRef, useState } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  Compass,
  ArrowDown,
  Film,
  Scissors,
  Feather,
  Crown,
  ChevronRight,
} from "lucide-react"

interface Chapter {
  id: string
  start: number
  end: number
  act: string
  title: string
  subtitle: string
  quote: string
  specLabel: string
  specValue: string
  icon: any
}

const CHAPTERS: Chapter[] = [
  {
    id: "act-1",
    start: 0,
    end: 10,
    act: "ACT I",
    title: "Raw Cashmere & Spun Silk",
    subtitle: "Piedmont & Biella Mills",
    quote: "Ethically sheared single-origin fibers under 15 microns, woven with gossamer silk.",
    specLabel: "FIBER WEIGHT",
    specValue: "420 GSM Double-Faced",
    icon: Feather,
  },
  {
    id: "act-2",
    start: 10,
    end: 20,
    act: "ACT II",
    title: "Sartorial Architecture",
    subtitle: "Florentine Workshops",
    quote: "Floating natural horsehair canvas basted by hand to breathe and mold to the body.",
    specLabel: "CONSTRUCTION",
    specValue: "Full Canvas • 36h Handcraft",
    icon: Scissors,
  },
  {
    id: "act-3",
    start: 20,
    end: 30,
    act: "ACT III",
    title: "The Silent Silhouette",
    subtitle: "Enduring Form",
    quote: "An effortless drape engineered to transcend seasonal cycles and ephemeral trends.",
    specLabel: "LIFETIME",
    specValue: "Archival Quality • Made to Last",
    icon: Crown,
  },
]

const SUBTITLES = [
  { start: 0, end: 5, text: "Scene 01 • In high plateaus, the rarest single-origin cashmere is harvested before dawn." },
  { start: 5, end: 10, text: "Scene 02 • Spun into 2-ply gossamer yarn with unmatched thermal buoyancy." },
  { start: 10, end: 16, text: "Scene 03 • Florentine master tailors sculpt the floating chest canvas entirely by hand." },
  { start: 16, end: 22, text: "Scene 04 • Thirty-six hours of bespoke stitching create an imperceptible, living structure." },
  { start: 22, end: 30, text: "Scene 05 • The silent silhouette — effortless, understated, and made to transcend generations." },
]

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(30)
  const [progress, setProgress] = useState(0)
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const [activeChapterIndex, setActiveChapterIndex] = useState(0)
  const [isDesktop, setIsDesktop] = useState(true)

  // Track viewport width for responsive scroll values
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024)
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Scroll tracking across the 250vh scroll container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  // 1. Initial Hero Text: Visible at top, dissolves upwards during 0 -> 0.18 scroll
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0])
  const heroTextY = useTransform(scrollYProgress, [0, 0.18], [0, -90])
  const heroTextScale = useTransform(scrollYProgress, [0, 0.18], [1, 0.94])
  const heroTextPointerEvents = useTransform(scrollYProgress, (v) => (v < 0.15 ? "auto" : "none"))

  // 2. Video Container: morphs from fullscreen (100%) down to framed card on scroll
  const videoWidth = useTransform(
    scrollYProgress,
    [0.10, 0.42],
    [isDesktop ? "100%" : "100%", isDesktop ? "48%" : "92%"]
  )
  const videoHeight = useTransform(
    scrollYProgress,
    [0.10, 0.42],
    [isDesktop ? "100%" : "100%", isDesktop ? "70%" : "44%"]
  )
  const videoX = useTransform(
    scrollYProgress,
    [0.10, 0.42],
    [isDesktop ? "0%" : "0%", isDesktop ? "-25%" : "0%"]
  )
  const videoY = useTransform(
    scrollYProgress,
    [0.10, 0.42],
    [isDesktop ? "0%" : "0%", isDesktop ? "0%" : "-22%"]
  )
  const videoRadius = useTransform(scrollYProgress, [0.10, 0.42], ["0px", "20px"])
  const videoBorderColor = useTransform(
    scrollYProgress,
    [0.12, 0.42],
    ["rgba(197, 168, 128, 0)", "rgba(197, 168, 128, 0.35)"]
  )
  const videoShadow = useTransform(
    scrollYProgress,
    [0.12, 0.42],
    ["0px 0px 0px rgba(0,0,0,0)", "0px 30px 80px rgba(0,0,0,0.9)"]
  )

  // 3. Side Editorial Content: reveals as video docks into its new section
  const sideContentOpacity = useTransform(scrollYProgress, [0.26, 0.50], [0, 1])
  const sideContentX = useTransform(
    scrollYProgress,
    [0.26, 0.50],
    [isDesktop ? 60 : 0, 0]
  )
  const sideContentY = useTransform(
    scrollYProgress,
    [0.26, 0.50],
    [isDesktop ? 0 : 60, isDesktop ? 0 : 25]
  )
  const sideContentPointerEvents = useTransform(scrollYProgress, (v) => (v > 0.25 ? "auto" : "none"))

  // Play / Pause toggle
  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  // Mute / Unmute toggle
  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  // Video Time Update: Sync Chapters & Live Progress
  const handleTimeUpdate = () => {
    if (!videoRef.current) return
    const cur = videoRef.current.currentTime
    const dur = videoRef.current.duration || 30
    setCurrentTime(cur)
    setDuration(dur)
    setProgress((cur / dur) * 100)

    // Match active chapter with video time
    const matchedIndex = CHAPTERS.findIndex((c) => cur >= c.start && cur < c.end)
    if (matchedIndex !== -1 && matchedIndex !== activeChapterIndex) {
      setActiveChapterIndex(matchedIndex)
    }
  }

  // Jump video directly to chapter timestamp when user clicks
  const jumpToChapter = (time: number, index: number) => {
    if (!videoRef.current) return
    videoRef.current.currentTime = time
    setActiveChapterIndex(index)
    if (!isPlaying) {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  // Scrub bar click/drag handler
  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pos = (e.clientX - rect.left) / rect.width
    const targetTime = Math.max(0, Math.min(pos * duration, duration))
    videoRef.current.currentTime = targetTime
    setCurrentTime(targetTime)
    setProgress(pos * 100)
  }

  // Format timecode (e.g. 00:14)
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
  }

  const currentChapter = CHAPTERS[activeChapterIndex] || CHAPTERS[0]
  const currentSubtitle = SUBTITLES.find((s) => currentTime >= s.start && currentTime < s.end) || SUBTITLES[0]

  return (
    <div ref={containerRef} className="relative min-h-[250vh] bg-[#09090b] text-white">
      {/* Sticky Viewport Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Subtle Luxury Ambient Backdrop Mesh */}
        <div className="absolute inset-0 z-0 bg-[#09090b] pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,_rgba(197,168,128,0.08),_transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,_rgba(197,168,128,0.06),_transparent_55%)]" />
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>

        {/* Floating Rotating Atelier Seal in the background */}
        <div className="absolute right-6 top-20 pointer-events-none z-0 opacity-15 hidden xl:block">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            className="w-48 h-48 border border-[#c5a880]/30 rounded-full flex items-center justify-center p-3"
          >
            <div className="w-full h-full border border-dashed border-[#c5a880]/20 rounded-full flex items-center justify-center text-[8px] font-mono tracking-[0.25em] text-[#e8d7be] uppercase text-center p-4">
              MAISON ÉLÉGANCE • FIRENZE ATELIER • MMXXVI • ARTISANAL EXCELLENCE •
            </div>
          </motion.div>
        </div>

        {/* 1. The Morphing Cinema Video Box (Clean, Pristine, No Obstructive Popups) */}
        <motion.div
          style={{
            width: videoWidth,
            height: videoHeight,
            x: videoX,
            y: videoY,
            borderRadius: videoRadius,
            borderColor: videoBorderColor,
            boxShadow: videoShadow,
          }}
          className="absolute z-10 overflow-hidden border transition-all duration-75 flex items-center justify-center bg-black group"
        >
          {/* Poster Fallback Image */}
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=85&w=2400&auto=format&fit=crop"
            alt="Maison Élégance Runway"
            fill
            priority
            className={`object-cover object-center transition-opacity duration-1000 ${
              isVideoLoaded ? "opacity-20" : "opacity-60"
            }`}
            sizes="100vw"
          />

          {/* Real HTML5 Motion Video */}
          <video
            ref={videoRef}
            src="/videos/hero-runway.webm"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            onTimeUpdate={handleTimeUpdate}
            onLoadedData={() => setIsVideoLoaded(true)}
            className="absolute inset-0 w-full h-full object-cover object-center filter contrast-[1.06] brightness-[0.94]"
          />

          {/* Transparent Black Luxury Overlay across the video */}
          <div className="absolute inset-0 bg-black/55 z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/75 z-10 pointer-events-none" />

          {/* Video Control Bar HUD (Clean Top Right) */}
          <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
            <div className="flex items-center gap-1.5 p-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white shadow-lg">
              <button
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="p-1.5 sm:p-2 rounded-full hover:bg-white/15 text-[#e8d7be] hover:text-white transition-all"
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} className="translate-x-0.5" />}
              </button>

              <button
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                className="p-1.5 sm:p-2 rounded-full hover:bg-white/15 text-[#e8d7be] hover:text-white transition-all"
              >
                {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>

              {/* Animated Audio Equalizer Bars */}
              <div className="flex items-center gap-0.5 px-2.5 py-1">
                <span
                  className={`w-0.5 rounded-full transition-all duration-300 ${
                    isPlaying ? "h-3 bg-[#c5a880] animate-pulse" : "h-1 bg-stone-500 opacity-40"
                  }`}
                />
                <span
                  className={`w-0.5 rounded-full transition-all duration-300 delay-100 ${
                    isPlaying ? "h-4 bg-[#c5a880] animate-pulse" : "h-2 bg-stone-500 opacity-40"
                  }`}
                />
                <span
                  className={`w-0.5 rounded-full transition-all duration-300 delay-200 ${
                    isPlaying ? "h-2.5 bg-[#c5a880] animate-pulse" : "h-1 bg-stone-500 opacity-40"
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Clean HUD overlay at bottom of the video */}
          <div className="absolute bottom-2.5 left-4 right-4 z-30 flex items-center justify-between text-[11px] font-mono tracking-wider text-stone-300 pointer-events-none">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-ping" />
              <span className="uppercase text-[10px] font-medium tracking-[0.2em] text-[#e8d7be]">
                {currentChapter.act} • {currentChapter.title}
              </span>
            </div>
            <div className="text-[10px] font-mono text-stone-400">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
          </div>

          {/* Interactive Scrub Line on bottom of the video */}
          <div
            onClick={handleScrub}
            className="absolute bottom-0 left-0 right-0 h-2 bg-white/15 z-30 cursor-pointer group/scrub"
          >
            <div
              className="h-full bg-gradient-to-r from-[#c5a880] via-[#e8d7be] to-[#c5a880] transition-all duration-100 relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-md scale-0 group-hover/scrub:scale-100 transition-transform" />
            </div>
          </div>
        </motion.div>

        {/* 2. Full-Screen Initial Hero Typography Layer (Completely Clean & Pristine) */}
        <motion.div
          style={{
            opacity: heroTextOpacity,
            y: heroTextY,
            scale: heroTextScale,
            pointerEvents: heroTextPointerEvents as any,
          }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6"
        >
          {/* Autumn Capsule Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-[#c5a880]/40 text-[#f3e8cf] text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase mb-8 shadow-sm hover:border-[#c5a880] transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#c5a880] animate-pulse" />
            <span>AUTUMN / WINTER 2026 ATELIER CAPSULE</span>
          </motion.div>

          {/* Master Title */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.02em] font-light leading-[1.06] max-w-4xl mb-6 text-white drop-shadow-md"
          >
            Timeless Elegance.
            <span className="block italic font-light text-[#e8d7be] drop-shadow mt-2">
              Crafted for the Discerning.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="max-w-2xl text-stone-200 text-sm sm:text-base md:text-lg font-light leading-relaxed tracking-wide mb-10 text-balance drop-shadow"
          >
            Mastercrafted with single-origin Italian cashmere, organic combed cotton, and sartorial precision. Modern silhouettes designed to transcend seasons.
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
          >
            <LocalizedClientLink
              href="/store"
              className="group relative w-full sm:w-auto px-9 py-4 rounded-none bg-[#f3e8cf] text-[#0e0e11] hover:bg-white text-[12px] sm:text-[13px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_4px_25px_rgba(243,232,207,0.3)] hover:shadow-[0_6px_30px_rgba(255,255,255,0.45)] hover:-translate-y-0.5 text-center flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4 transition-transform group-hover:rotate-45" />
              <span>Explore The Collection</span>
            </LocalizedClientLink>

            <LocalizedClientLink
              href="/collections"
              className="w-full sm:w-auto px-9 py-4 rounded-none border border-white/30 hover:border-white text-white hover:bg-white/10 backdrop-blur-sm text-[12px] sm:text-[13px] font-medium tracking-[0.2em] uppercase transition-all duration-300 text-center flex items-center justify-center gap-2"
            >
              <Film className="w-4 h-4 text-[#c5a880]" />
              <span>Discover Lookbook</span>
            </LocalizedClientLink>
          </motion.div>

          {/* Bottom Brand Pillars */}
          <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center gap-8 text-stone-400 text-[11px] tracking-[0.2em] uppercase">
            <span className="hidden sm:inline">01 • Single-Origin Cashmere</span>
            <span className="hidden sm:inline">02 • Florentine Canvas</span>
            <span className="hidden sm:inline">03 • Monogram Keepsake</span>
            <div className="flex items-center gap-1.5 text-stone-300">
              <span>Scroll to Explore Atelier</span>
              <ArrowDown size={13} className="animate-bounce text-[#c5a880]" />
            </div>
          </div>
        </motion.div>

        {/* 3. DOCKED SPLIT SECTION: Dedicated New Section Beside Shrunken Video */}
        <motion.div
          style={{
            opacity: sideContentOpacity,
            x: sideContentX,
            y: sideContentY,
            pointerEvents: sideContentPointerEvents as any,
          }}
          className="absolute right-4 sm:right-8 lg:right-14 z-20 w-full max-w-xl lg:max-w-xl px-4 pointer-events-auto"
        >
          <div className="flex flex-col gap-y-4 sm:gap-y-5">
            {/* New Section Eyebrow Tag */}
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
              <Sparkles size={14} className="text-[#c5a880]" />
              <span>SECTION 02 • THE ATELIER ARCHIVE</span>
            </div>

            {/* Headline */}
            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-[1.12]">
              The Architecture of
              <span className="block italic text-[#e8d7be]">Quiet Luxury.</span>
            </h2>

            {/* Narrative */}
            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
              Every garment in our capsule is born from an obsession with tactile harmony. Cut and finished by master artisans across our Florence workshops, created to live with you through decades.
            </p>

            {/* Dynamic Teleprompter Card (Text Reacts to Video Playback) */}
            <div className="p-3 rounded-lg bg-black/40 border border-[#c5a880]/30 backdrop-blur-md">
              <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase font-semibold text-[#c5a880] mb-1.5">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-ping" />
                  Live Runway Commentary
                </span>
                <span className="font-mono text-stone-400">{formatTime(currentTime)}</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentSubtitle.text}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="text-xs sm:text-sm text-[#f3e8cf] font-light leading-relaxed italic"
                >
                  &ldquo;{currentSubtitle.text}&rdquo;
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Live Interactive Runway Acts (Click to Scrub Video) */}
            <div className="flex flex-col gap-2 my-1">
              <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-stone-400 font-medium">
                <span>Runway Chapters • Click to Scrub:</span>
                <span className="text-[#c5a880]">Live Sync Active</span>
              </div>

              {CHAPTERS.map((ch, idx) => {
                const isActive = activeChapterIndex === idx
                const IconComponent = ch.icon

                // Calculate progress within this specific chapter
                let chapterProgress = 0
                if (currentTime >= ch.end) {
                  chapterProgress = 100
                } else if (currentTime > ch.start) {
                  chapterProgress = ((currentTime - ch.start) / (ch.end - ch.start)) * 100
                }

                return (
                  <button
                    key={ch.id}
                    onClick={() => jumpToChapter(ch.start, idx)}
                    className={`group text-left p-3 rounded-lg border transition-all duration-300 flex items-start gap-3 relative overflow-hidden ${
                      isActive
                        ? "bg-white/10 border-[#c5a880] shadow-[0_4px_25px_rgba(197,168,128,0.2)] ring-1 ring-[#c5a880]/50"
                        : "bg-white/5 border-white/10 hover:border-white/25 hover:bg-white/[0.08]"
                    }`}
                  >
                    {/* Active Golden Side Marker & Progress Fill */}
                    {isActive && (
                      <div className="absolute top-0 bottom-0 left-0 w-1 bg-[#c5a880]" />
                    )}

                    {/* Subtle progress fill indicator */}
                    <div
                      className="absolute bottom-0 left-0 h-[2px] bg-[#c5a880]/60 transition-all duration-150"
                      style={{ width: `${chapterProgress}%` }}
                    />

                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#c5a880] text-black font-semibold shadow-md"
                          : "bg-white/10 text-stone-400 group-hover:text-white"
                      }`}
                    >
                      <IconComponent size={15} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-semibold uppercase tracking-wider ${
                            isActive ? "text-[#f3e8cf]" : "text-stone-300"
                          }`}
                        >
                          {ch.act} • {ch.title}
                        </span>
                        <span className="text-[10px] font-mono text-stone-400">
                          {formatTime(ch.start)}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-400 font-light mt-0.5 line-clamp-1">
                        {ch.quote}
                      </p>
                      
                      {/* Active Spec details shown when active */}
                      {isActive && (
                        <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[10px]">
                          <span className="text-[#c5a880] font-mono uppercase tracking-wider">
                            {ch.specLabel}
                          </span>
                          <span className="text-stone-300 font-medium">{ch.specValue}</span>
                        </div>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Atelier Metrics */}
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10 text-center">
              <div className="p-2 rounded bg-white/[0.03] border border-white/5">
                <div className="font-serif-luxury text-xl sm:text-2xl font-light text-[#f3e8cf]">124h</div>
                <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-stone-400 mt-0.5">
                  Hand-Finishing
                </div>
              </div>
              <div className="p-2 rounded bg-white/[0.03] border border-white/5">
                <div className="font-serif-luxury text-xl sm:text-2xl font-light text-[#f3e8cf]">100%</div>
                <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-stone-400 mt-0.5">
                  Organic Cashmere
                </div>
              </div>
              <div className="p-2 rounded bg-white/[0.03] border border-white/5">
                <div className="font-serif-luxury text-xl sm:text-2xl font-light text-[#f3e8cf]">Florence</div>
                <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-stone-400 mt-0.5">
                  Master Atelier
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-3 pt-1">
              <LocalizedClientLink
                href="/store"
                className="px-6 py-3 bg-[#f3e8cf] text-[#0e0e11] hover:bg-white text-xs font-semibold tracking-[0.18em] uppercase transition-all shadow-md flex items-center gap-1.5"
              >
                <span>Acquire Piece</span>
                <ChevronRight size={14} />
              </LocalizedClientLink>

              <LocalizedClientLink
                href="/collections"
                className="px-5 py-3 border border-white/25 hover:border-white text-white text-xs font-medium tracking-[0.18em] uppercase transition-colors"
              >
                Atelier Lookbook
              </LocalizedClientLink>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Hero
