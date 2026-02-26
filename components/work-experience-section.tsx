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

/* ─── Experience data ─── */
interface Experience {
  role: string
  company: string
  logo: string
  logoSrc?: string
  logoColor: string
  duration: string
  description: string
  techStack?: string[]
}

const EXPERIENCES: Experience[] = [
  {
    role: "Jr. Data Analyst",
    company: "Manasvi Tech Solutions Pvt. Ltd.",
    logo: "MT",
    logoSrc: "/images/manasvi.png",
    logoColor: "#14B8A6",
    duration: "December 2024 – July 2025",
    description:
      "Conducted end-to-end data analysis using Python and SQL — from cleaning and transforming raw datasets to delivering insights via dashboards. Built automated reporting pipelines that reduced manual reporting effort. Performed EDA and trend analysis across 50K+ row operational datasets to identify patterns and support business decisions.",
    techStack: ["Python", "Pandas", "NumPy", "SQL", "Power BI", "Excel"],
  },
  {
    role: "Founder & CEO",
    company: "CodeTriumph Technologies",
    logo: "CT",
    logoSrc: "/images/code_triumph.png",
    logoColor: AMBER,
    duration: "February 2025 – June 2025",
    description:
      "Founded an independent tech startup as a student venture, delivering data and web development projects for clients. Built backend APIs and data pipelines using Python and FastAPI, and managed full project lifecycle across 3+ client engagements — from requirement gathering to deployment.",
    techStack: ["Python", "FastAPI", "Next.js", "PostgreSQL"],
  },
]

/* ─── Timeline Entry ─── */
function TimelineEntry({
  experience,
  index,
  isLast,
}: {
  experience: Experience
  index: number
  isLast: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <div ref={ref} className="relative flex gap-6 md:gap-8">
      {/* Timeline line and node */}
      <div className="relative flex flex-col items-center">
        {/* Node */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ delay: 0.2, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full"
          style={{
            background: CARD_BG,
            border: `2px solid ${AMBER}`,
          }}
        >
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full overflow-hidden text-xs font-bold"
            style={{
              background: experience.logoSrc ? "#fff" : experience.logoColor,
              color: "#0D0D0D",
            }}
          >
            {experience.logoSrc ? (
              <img
                src={experience.logoSrc}
                alt={experience.company}
                className="h-full w-full object-contain p-0.5"
              />
            ) : (
              experience.logo
            )}
          </div>
        </motion.div>

        {/* Vertical line */}
        {!isLast && (
          <motion.div
            initial={{ height: 0 }}
            animate={inView ? { height: "100%" } : { height: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-12 w-[2px]"
            style={{
              background: `linear-gradient(to bottom, ${AMBER}, ${AMBER}40)`,
              height: "calc(100% + 2rem)",
            }}
          />
        )}
      </div>

      {/* Content card */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
        transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="group relative flex-1 overflow-hidden rounded-xl pb-8"
        style={{
          background: GLASS_BG,
          border: `1px solid ${BORDER}`,
        }}
      >
        {/* Top accent line */}
        <div
          className="h-[2px] w-full"
          style={{
            background: `linear-gradient(to right, ${AMBER}, transparent)`,
          }}
        />

        <div className="p-6">
          <h3
            className="mb-1 text-xl font-bold font-heading md:text-2xl"
            style={{ color: TEXT_PRIMARY }}
          >
            {experience.role}
          </h3>

          <p
            className="mb-3 text-base font-medium"
            style={{ color: TEXT_SECONDARY }}
          >
            {experience.company}
          </p>

          <p
            className="mb-4 text-sm font-medium"
            style={{ color: AMBER }}
          >
            {experience.duration}
          </p>

          <p
            className="leading-relaxed text-sm"
            style={{ color: TEXT_SECONDARY }}
          >
            {experience.description}
          </p>

          {/* Tech stack chips */}
          {experience.techStack && experience.techStack.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {experience.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    color: TEXT_SECONDARY,
                    background: "rgba(255,107,53,0.06)",
                    border: "1px solid rgba(255,107,53,0.18)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Hover glow */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${AMBER}08 0%, transparent 60%)`,
          }}
        />
      </motion.div>
    </div>
  )
}

/* ─── Main Work Experience Section ─── */
export function WorkExperienceSection() {
  return (
    <section
      id="experience"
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

      <div className="relative z-10 mx-auto max-w-4xl px-6">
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
              Work Experience
            </span>
          </div>
        </FadeUp>

        <FadeUp i={1}>
          <h2
            className="mb-4 text-3xl font-bold tracking-tight font-heading md:text-4xl"
            style={{ color: TEXT_PRIMARY }}
          >
            The Journey
          </h2>
          <p className="mb-16 text-base" style={{ color: TEXT_SECONDARY }}>
            My professional path and contributions
          </p>
        </FadeUp>

        {/* Timeline */}
        <div className="relative">
          {EXPERIENCES.map((exp, index) => (
            <TimelineEntry
              key={exp.company}
              experience={exp}
              index={index}
              isLast={index === EXPERIENCES.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
