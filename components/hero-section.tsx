"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import { motion } from "framer-motion"
import { ArrowDown, Download } from "lucide-react"
import { TypingAnimation } from "@/components/typing-animation"
import { SocialLinks } from "@/components/social-links"

const NeuralNetworkBg = dynamic(
  () =>
    import("@/components/neural-network-bg").then((mod) => mod.NeuralNetworkBg),
  { ssr: false }
)

export function HeroSection() {
  // Delay-mount R3F to avoid SSR/hydration flicker
  const [showBg, setShowBg] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setShowBg(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      style={{ background: "#0D0D0D" }}
    >
      {/* Layer 0: Three.js neural network -- contained within this section */}
      {showBg && <NeuralNetworkBg />}

      {/* Layer 1: Radial vignette to fade edges */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, #0D0D0D 80%)",
        }}
        aria-hidden="true"
      />

      {/* Ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] top-[20%] z-[2] h-72 w-72 rounded-full opacity-20 blur-[100px]"
        style={{ background: "#FF6B35" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[15%] right-[10%] z-[2] h-64 w-64 rounded-full opacity-15 blur-[100px]"
        style={{ background: "#0096FF" }}
      />

      {/* Layer 2: Main content */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-6 py-24 text-center">

        {/* Open for opportunities badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex items-center gap-2.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-4 py-1.5"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
          </span>
          <span className="text-xs font-medium tracking-wide text-[#4ADE80]">
            Open for Opportunities
          </span>
        </motion.div>

        {/* Name with gradient */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl"
        >
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #FF6B35 0%, #FFB800 35%, #8B5CF6 65%, #0096FF 100%)",
            }}
          >
            Atharva Soundankar
          </span>
        </motion.h1>

        {/* Terminal typing */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 flex h-8 items-center justify-center rounded-md border border-border bg-[#141414]/70 px-4 py-5 backdrop-blur-sm"
        >
          <TypingAnimation />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 max-w-lg text-base leading-relaxed text-[#A3A3A3]"
        >
          Building scalable data pipelines and intelligent ML systems — from raw
          data to production-ready AI solutions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.54, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault()
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }}
            className="group inline-flex h-11 items-center gap-2 rounded-lg px-7 text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_0_28px_rgba(255,107,53,0.5)]"
            style={{
              background: "linear-gradient(135deg, #FF6B35, #FFB800)",
            }}
          >
            View My Work
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              <path
                d="M3 8h10m0 0L9 4m4 4L9 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <a
            href="https://drive.google.com/file/d/1D6scGV8MFAI82BmV0fiwdl2J9lgkivkE/view"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-[rgba(255,107,53,0.3)] bg-[#141414]/60 px-7 text-sm font-medium text-[#E5E5E5] backdrop-blur-sm transition-all duration-300 hover:border-[rgba(255,107,53,0.6)] hover:bg-[#1A1A1A]"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.64, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SocialLinks />
        </motion.div>
      </div>

      {/* Layer 3: Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault()
            document
              .getElementById("about")
              ?.scrollIntoView({ behavior: "smooth" })
          }}
          aria-label="Scroll to about section"
          className="flex flex-col items-center gap-2 text-[#737373] transition-colors duration-300 hover:text-[#E5E5E5]"
        >
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase">
            Scroll
          </span>
          {/* Mouse wheel icon */}
          <div className="flex h-7 w-4 items-start justify-center rounded-full border border-[#404040] p-1">
            <span className="h-1.5 w-0.5 animate-bounce rounded-full bg-[#737373]" />
          </div>
          <ArrowDown className="h-3 w-3 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
