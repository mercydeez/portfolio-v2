"use client"

import { useRef, type ReactNode } from "react"
import { motion, useInView } from "framer-motion"

/* ─── Design tokens ─── */
const AMBER = "#FF6B35"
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

/* ─── Blog data ─── */
interface BlogPost {
  title: string
  excerpt: string
  tag: string
  readTime: string
  url: string
}

const BLOG_POSTS: BlogPost[] = [
  {
    title:
      "Timeless Leadership Lessons from Chhatrapati Shivaji Maharaj for Data Science & AI",
    excerpt:
      "Draws parallels between historical strategic thinking and modern data-driven decision-making — adaptive systems, intelligence-led strategy, and resilience under uncertainty.",
    tag: "AI Strategy",
    readTime: "5 min read",
    url: "https://medium.com/@atharva3895/chhatrapati-shivaji-maharaj-the-ultimate-strategist-a-lesson-for-data-science-5ddcc18d18de",
  },
  {
    title: "How Lanka Naresh Ravan's Mindset is Used in AI Today",
    excerpt:
      "Examines unconstrained optimization in myth vs. AI alignment — a case for ethics-by-design, Responsible AI, and the real risks of goal misalignment in modern systems.",
    tag: "AI Ethics",
    readTime: "4 min read",
    url: "https://medium.com/@atharva3895/how-lanka-naresh-ravans-mindset-is-used-in-ai-today-and-its-vision-for-the-future-85fb6731f792",
  },
]
/* ─── Medium Icon ─── */
function MediumIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
    </svg>
  )
}

/* ─── External Icon ─── */
function ExternalIcon() {
  return (
    <svg
      width="14"
      height="14"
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

/* ─── Blog Card ─── */
function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <FadeUp i={index + 3}>
      <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-2"
        style={{
          background: GLASS_BG,
          border: `1px solid ${BORDER}`,
        }}
      >
        {/* Top accent */}
        <div
          className="h-[2px] w-full"
          style={{
            background: `linear-gradient(to right, ${AMBER}, transparent)`,
          }}
        />

        <div className="p-6">
          {/* Tag and read time */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <span
              className="rounded-full px-3 py-1 text-[11px] font-medium"
              style={{
                background: `${AMBER}15`,
                color: AMBER,
                border: `1px solid ${AMBER}30`,
              }}
            >
              {post.tag}
            </span>
            <span className="text-xs" style={{ color: TEXT_SECONDARY }}>
              {post.readTime}
            </span>
          </div>

          {/* Title */}
          <h3
            className="mb-3 text-xl font-bold leading-tight font-heading transition-colors duration-300"
            style={{ color: TEXT_PRIMARY }}
          >
            {post.title}
          </h3>

          {/* Excerpt */}
          <p
            className="mb-5 text-sm leading-relaxed"
            style={{ color: TEXT_SECONDARY }}
          >
            {post.excerpt}
          </p>

          {/* Read button */}
          <div
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-300"
            style={{ color: AMBER }}
          >
            <MediumIcon />
            Read on Medium
            <ExternalIcon />
          </div>
        </div>

        {/* Hover glow border */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            boxShadow: `0 0 0 1px ${AMBER}, 0 0 20px ${AMBER}40`,
          }}
        />

        {/* Hover glow */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${AMBER}10 0%, transparent 60%)`,
          }}
        />
      </a>
    </FadeUp>
  )
}

/* ─── Main Blog Section ─── */
export function BlogSection() {
  return (
    <section
      id="blog"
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
              Blog
            </span>
          </div>
        </FadeUp>

        <FadeUp i={1}>
          <h2
            className="mb-2 text-3xl font-bold tracking-tight font-heading md:text-4xl"
            style={{ color: TEXT_PRIMARY }}
          >
            Thoughts & Writings
          </h2>
          <p className="mb-12 text-base" style={{ color: TEXT_SECONDARY }}>
            With love for data, I write to teach what I've learned.
          </p>
        </FadeUp>

        {/* Blog cards grid */}
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {BLOG_POSTS.map((post, index) => (
            <BlogCard key={post.title} post={post} index={index} />
          ))}
        </div>

        {/* Instagram content creator card */}
        <FadeUp i={5}>
          <a
            href="https://www.instagram.com/ai.with.atharva/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mb-12 flex items-center gap-6 overflow-hidden rounded-xl p-6 transition-all duration-300 hover:-translate-y-1"
            style={{
              background: "linear-gradient(135deg, rgba(228,64,95,0.08), rgba(255,107,53,0.06))",
              border: "1px solid rgba(228,64,95,0.2)",
            }}
          >
            {/* Gradient blob */}
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-20 blur-3xl"
              style={{ background: "linear-gradient(135deg, #E4405F, #FF6B35)" }}
            />
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white"
              style={{ background: "linear-gradient(135deg, #E4405F, #C13584)" }}
            >
              <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <span className="text-base font-bold" style={{ color: "#F5F5F5" }}>@ai.with.atharva</span>
              </div>
              <p className="text-sm" style={{ color: "#A0A0A0" }}>
                Breaking down AI concepts for students — tools, trends &amp; tutorials on Instagram &amp; Threads.
              </p>
            </div>
            <div
              className="shrink-0 text-sm font-medium transition-colors duration-300"
              style={{ color: "#E4405F" }}
            >
              Follow →
            </div>
          </a>
        </FadeUp>

        {/* Follow link */}
        <FadeUp i={5}>
          <div className="flex justify-center">
            <a
              href="https://medium.com/@atharva3895"
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 text-sm font-medium transition-colors duration-300"
              style={{ color: TEXT_SECONDARY }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = AMBER
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = TEXT_SECONDARY
              }}
            >
              <MediumIcon />
              Follow me on Medium
              <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1">
                →
              </span>
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
