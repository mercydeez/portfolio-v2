"use client"

import { useRef, type ReactNode } from "react"
import { motion, useInView } from "framer-motion"

/* ─── Design tokens ─── */
const AMBER = "#FF6B35"
const GOLD = "#FFB800"
const TEXT_PRIMARY = "#F5F5F5"
const TEXT_SECONDARY = "#A0A0A0"
const BORDER = "rgba(255,107,53,0.15)"
const GLASS_BG = "rgba(255,107,53,0.05)"

/* ─── Fade-up wrapper ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
}

function FadeUp({
  children,
  i = 0,
  className = "",
}: {
  children: ReactNode
  i?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={i}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ─── Download Icon ─── */
function DownloadIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )
}

/* ─── Main Resume Section ─── */
export function ResumeSection() {
  return (
    <section
      id="resume"
      className="relative overflow-hidden py-24"
      style={{ background: "#0D0D0D" }}
    >
      {/* Grid background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,107,53,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,107,53,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <FadeUp i={0}>
          <div
            className="overflow-hidden rounded-xl p-8 text-center md:p-12"
            style={{
              background: GLASS_BG,
              border: `1px solid ${BORDER}`,
            }}
          >
            {/* Top accent */}
            <div
              className="mx-auto mb-6 h-[2px] w-32"
              style={{
                background: `linear-gradient(to right, transparent, ${AMBER}, transparent)`,
              }}
            />

            <h2
              className="mb-3 text-2xl font-bold font-heading md:text-3xl"
              style={{ color: TEXT_PRIMARY }}
            >
              Resume
            </h2>

            <p className="mb-8 text-base" style={{ color: TEXT_SECONDARY }}>
              Feel free to download my resume
            </p>

            {/* Buttons */}
            <div className="flex justify-center">
              <a
                href="https://drive.google.com/uc?export=download&id=1jGQImDZQIKfrKM98UwaSmX_P00gK6R-5"
                className="inline-flex items-center justify-center gap-2 rounded-lg px-8 py-3 text-sm font-medium transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_28px_rgba(255,107,53,0.4)]"
                style={{
                  background: `linear-gradient(135deg, ${AMBER}, ${GOLD})`,
                  color: "#0D0D0D",
                }}
              >
                <DownloadIcon />
                Download Resume
              </a>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
