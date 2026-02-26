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
const CARD_BG = "#1A1A1A"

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

/* ─── Certification data ─── */
interface Certification {
  title: string
  logo?: string // URL for external logos
  logoSrc?: string // Local image path
  logoMonogram?: string // For monogram logos
  logoColor?: string
  description: string
  verifyUrl?: string
  badge?: { text: string; color: string }
  buttons?: Array<{ label: string; url: string }>
  accentBorder?: string // Optional override border color (e.g. GOLD for featured cards)
}

const CERTIFICATIONS: Certification[] = [
  {
    title: "Research Paper — AI Revolution in VR Industry",
    logoMonogram: "doc",
    logoColor: GOLD,
    badge: { text: "PUBLISHED", color: GOLD },
    description:
      "Published in IJCRT Vol-10, Issue-1, Jan-June 2025. AI transforming VR through AI-driven avatars and healthcare simulations.",
    accentBorder: GOLD,
    buttons: [
      {
        label: "View Paper",
        url: "https://drive.google.com/file/d/1xk20KhieetT-3ELAabTpBuZrNOR6HiXj/view",
      },
      {
        label: "View Certificate",
        url: "https://drive.google.com/file/d/1hVYyRinfadoW7OdbZ0QVBBMjI15oUE4x/view",
      },
    ],
  },
  {
    title: "Goethe Institute A2 Certification",
    logoSrc: "/images/goethe.png",
    logoMonogram: "G",
    logoColor: "#DC2626",
    description:
      "German language proficiency — reading, writing, listening, speaking",
    verifyUrl:
      "https://drive.google.com/file/d/19TwlmV_o3cNUJFYVjbYromEMSkZASjqE/view",
  },
  {
    title: "Google Cloud Data Analytics Certificate",
    logo: "https://cdn.simpleicons.org/googlecloud/4285F4",
    description:
      "Cloud analytics, SQL, data cleaning, visualization, BI",
    verifyUrl:
      "https://www.credly.com/badges/1b182445-2b1c-4b40-8dc4-467fe4ba4433/public_url",
  },
  {
    title: "HackerRank SQL Certified",
    logo: "https://cdn.simpleicons.org/hackerrank/2EC866",
    description:
      "SQL fundamentals — querying, filtering, joins, aggregations",
    verifyUrl:
      "https://www.hackerrank.com/certificates/iframe/55fe6e819027",
  },
  {
    title: "Snowflake Hands-On Essentials — Data Warehouse",
    logo: "https://cdn.simpleicons.org/snowflake/29B5E8",
    description:
      "IAM, data containers, ETL, semi-structured data in Snowflake",
    verifyUrl:
      "https://achieve.snowflake.com/4dce4d1a-5fc0-46a0-89f4-3d1d993d0185",
  },
]

/* ─── Document Icon ─── */
function DocumentIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  )
}

/* ─── External Icon ─── */
function ExternalIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

/* ─── Certification Card ─── */
function CertificationCard({
  cert,
  index,
}: {
  cert: Certification
  index: number
}) {
  return (
    <FadeUp i={index + 3}>
      <div
        className="group relative flex flex-col overflow-hidden rounded-xl transition-all duration-300"
        style={{
          background: GLASS_BG,
          border: `1px solid ${cert.accentBorder ?? BORDER}`,
          boxShadow: cert.accentBorder ? `0 0 24px ${cert.accentBorder}20` : undefined,
        }}
      >
        {/* Shimmer border effect on hover */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `linear-gradient(90deg, transparent, ${AMBER}30, transparent)`,
            backgroundSize: "200% 100%",
            animation: "shimmer 2s infinite",
          }}
        />

        {/* Top accent */}
        <div
          className="h-[2px] w-full"
          style={{
            background: cert.accentBorder
              ? `linear-gradient(to right, ${cert.accentBorder}, transparent)`
              : `linear-gradient(to right, ${AMBER}, transparent)`,
          }}
        />

        <div className="relative p-6">
          {/* Logo and Badge */}
          <div className="mb-4 flex items-start justify-between">
            {/* Logo */}
            <div
              className="flex h-14 w-14 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl"
              style={{
                background: CARD_BG,
                border: `1px solid ${BORDER}`,
              }}
            >
              {cert.logoSrc ? (
                <img
                  src={cert.logoSrc}
                  alt={cert.title}
                  className="h-full w-full object-contain p-1"
                  loading="lazy"
                />
              ) : cert.logo ? (
                <img
                  src={cert.logo}
                  alt={cert.title}
                  className="h-8 w-8"
                  loading="lazy"
                />
              ) : cert.logoMonogram === "doc" ? (
                <div style={{ color: cert.logoColor }}>
                  <DocumentIcon />
                </div>
              ) : (
                <div
                  className="text-lg font-bold"
                  style={{
                    color: cert.logoColor,
                  }}
                >
                  {cert.logoMonogram}
                </div>
              )}
            </div>

            {/* Badge */}
            {cert.badge && (
              <div
                className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest"
                style={{
                  background: `${cert.badge.color}15`,
                  color: cert.badge.color,
                  border: `1px solid ${cert.badge.color}30`,
                }}
              >
                {cert.badge.text}
              </div>
            )}
          </div>

          {/* Title */}
          <h3
            className="mb-3 text-lg font-bold leading-tight font-heading"
            style={{ color: TEXT_PRIMARY }}
          >
            {cert.title}
          </h3>

          {/* Description */}
          <p
            className="mb-5 text-sm leading-relaxed"
            style={{ color: TEXT_SECONDARY }}
          >
            {cert.description}
          </p>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            {cert.buttons ? (
              /* Multiple buttons for research paper */
              cert.buttons.map((btn) => (
                <a
                  key={btn.label}
                  href={btn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-medium transition-all duration-300"
                  style={{
                    background: `${AMBER}15`,
                    color: AMBER,
                    border: `1px solid ${AMBER}30`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${AMBER}25`
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = `${AMBER}15`
                  }}
                >
                  {btn.label}
                  <ExternalIcon />
                </a>
              ))
            ) : (
              /* Single verify button */
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300"
                style={{
                  background: `${AMBER}15`,
                  color: AMBER,
                  border: `1px solid ${AMBER}30`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${AMBER}25`
                  e.currentTarget.style.transform = "translateY(-2px)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = `${AMBER}15`
                  e.currentTarget.style.transform = "translateY(0)"
                }}
              >
                VERIFY →
              </a>
            )}
          </div>
        </div>

        {/* Hover glow */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${AMBER}08 0%, transparent 60%)`,
          }}
        />
      </div>
    </FadeUp>
  )
}

/* ─── Main Certifications Section ─── */
export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden py-24 md:py-32"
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

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section header */}
        <FadeUp i={0}>
          <div className="mb-4 flex items-center gap-3">
            <div
              className="h-px flex-1 max-w-[60px]"
              style={{
                background: `linear-gradient(to right, ${AMBER}, transparent)`,
              }}
            />
            <span
              className="text-xs font-medium uppercase tracking-[0.25em]"
              style={{ color: AMBER }}
            >
              Certifications
            </span>
          </div>
        </FadeUp>

        <FadeUp i={1}>
          <h2
            className="mb-2 text-3xl font-bold tracking-tight font-heading md:text-4xl"
            style={{ color: TEXT_PRIMARY }}
          >
            Credentials Vault
          </h2>
          <p className="mb-16 text-base" style={{ color: TEXT_SECONDARY }}>
            Achievements, Certifications & Cool Stuff
          </p>
        </FadeUp>

        {/* Masonry grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <CertificationCard key={cert.title} cert={cert} index={index} />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </section>
  )
}
