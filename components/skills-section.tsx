"use client"

import { useRef, type ReactNode } from "react"
import { motion, useInView } from "framer-motion"

/* ─── Design tokens ─── */
const AMBER = "#FF6B35"
const GOLD = "#FFB800"
const BLUE = "#0096FF"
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
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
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

/* ─── Skill cloud data ─── */
interface SkillItem {
  name: string
  img: string
  color: string
  learning?: boolean
}

interface SkillGroup {
  title: string
  subtitle?: string
  skills: SkillItem[]
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "ML / AI",
    skills: [
      { name: "TensorFlow", img: "https://cdn.simpleicons.org/tensorflow/FF6F00", color: "#FF6F00" },
      { name: "PyTorch", img: "https://cdn.simpleicons.org/pytorch/EE4C2C", color: "#EE4C2C" },
      { name: "Scikit-learn", img: "https://cdn.simpleicons.org/scikitlearn/F7931E", color: "#F7931E" },
      { name: "Pandas", img: "https://cdn.simpleicons.org/pandas/150458", color: "#8B8BCD" },
      { name: "NumPy", img: "https://cdn.simpleicons.org/numpy/013243", color: "#4DABCF" },
      { name: "LangChain", img: "https://cdn.simpleicons.org/langchain/00A67E", color: "#00A67E", learning: true },
      {
        name: "OpenAI",
        img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='16' fill='%23000000'/%3E%3Cpath fill='%2374AA9C' d='M23.7 13.3a6.1 6.1 0 0 0-.5-5 6.2 6.2 0 0 0-6.7-3 6.2 6.2 0 0 0-4.6-2.1 6.2 6.2 0 0 0-5.9 4.3 6.2 6.2 0 0 0-4.1 3 6.2 6.2 0 0 0 .8 7.2 6.2 6.2 0 0 0 .5 5 6.2 6.2 0 0 0 6.7 3 6.2 6.2 0 0 0 4.6 2 6.2 6.2 0 0 0 5.9-4.3 6.2 6.2 0 0 0 4.1-3 6.2 6.2 0 0 0-.8-7.1zm-9.3 13a4.6 4.6 0 0 1-3-.1l.1-.1 5-2.9a.8.8 0 0 0 .4-.7v-7l2.1 1.2v5.9a4.6 4.6 0 0 1-4.6 3.7zm-9.9-4.2a4.6 4.6 0 0 1-.5-3.1l.1.1 5 2.9a.8.8 0 0 0 .8 0l6.1-3.5v2.4l-5 2.9a4.6 4.6 0 0 1-6.5-1.7zm-1.3-10.7A4.6 4.6 0 0 1 5.6 9l5 2.9v4.8L8.5 18v-5.8a4.6 4.6 0 0 0-5.3-1.8zm17 4 .1-2.4-2.4-1.4V9.3l5 2.9a4.6 4.6 0 0 1-.7 8.3v-5.9a.8.8 0 0 0-.4-.7zm2.1-3.1l-.1-.1-5-2.9a.8.8 0 0 0-.8 0l-6.1 3.5V11.4l5-2.9a4.6 4.6 0 0 1 7 4.8zm-13.2 4.3L7 15.4v-5.9l.1.1 5 2.9a.8.8 0 0 0 .8 0l6.1-3.5v2.4l-6.1 3.5a.8.8 0 0 0-.4.7v6z'/%3E%3C/svg%3E",
        color: "#74AA9C",
      },
      {
        name: "Claude",
        img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23D97757'/%3E%3Ctext x='16' y='21' font-family='Georgia,serif' font-size='13' font-weight='bold' text-anchor='middle' fill='white'%3ECl%3C/text%3E%3C/svg%3E",
        color: "#D97757",
        learning: true,
      },
      { name: "HuggingFace", img: "https://cdn.simpleicons.org/huggingface/FFD21E", color: "#FFD21E", learning: true },
    ],
  },
  {
    title: "Big Data",
    skills: [
      { name: "Apache Spark", img: "https://cdn.simpleicons.org/apachespark/E25A1C", color: "#E25A1C" },
      { name: "Kafka", img: "https://cdn.simpleicons.org/apachekafka/FFFFFF", color: "#FFFFFF" },
      { name: "Airflow", img: "https://cdn.simpleicons.org/apacheairflow/017CEE", color: "#017CEE" },
      { name: "Snowflake", img: "https://cdn.simpleicons.org/snowflake/29B5E8", color: "#29B5E8" },
      { name: "Databricks", img: "https://cdn.simpleicons.org/databricks/FF3621", color: "#FF3621", learning: true },
    ],
  },
  {
    title: "Languages & Core",
    skills: [
      { name: "Python", img: "https://cdn.simpleicons.org/python/3776AB", color: "#3776AB" },
      { name: "SQL", img: "https://cdn.simpleicons.org/mysql/4479A1", color: "#4479A1" },
      { name: "R", img: "https://cdn.simpleicons.org/r/276DC3", color: "#276DC3" },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS", img: "https://www.vectorlogo.zone/logos/amazon_aws/amazon_aws-icon.svg", color: "#FF9900" },
      { name: "GCP", img: "https://cdn.simpleicons.org/googlecloud/4285F4", color: "#4285F4" },
      { name: "Azure", img: "https://www.vectorlogo.zone/logos/microsoft_azure/microsoft_azure-icon.svg", color: "#0078D4" },
      { name: "Docker", img: "https://cdn.simpleicons.org/docker/2496ED", color: "#2496ED" },
      { name: "Git", img: "https://cdn.simpleicons.org/git/F05032", color: "#F05032" },
      { name: "GitHub", img: "https://cdn.simpleicons.org/github/FFFFFF", color: "#FFFFFF" },
    ],
  },
  {
    title: "Databases & Vector Stores",
    skills: [
      { name: "PostgreSQL", img: "https://cdn.simpleicons.org/postgresql/4169E1", color: "#4169E1" },
      {
        name: "ChromaDB",
        img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%23E8631A'/%3E%3Ctext x='16' y='22' font-family='Arial Black,Arial' font-size='11' font-weight='900' text-anchor='middle' fill='white'%3EDB%3C/text%3E%3C/svg%3E",
        color: "#E8631A",
        learning: true,
      },
      {
        name: "FAISS",
        img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230467DF'/%3E%3Ctext x='16' y='22' font-family='Arial Black,Arial' font-size='11' font-weight='900' text-anchor='middle' fill='white'%3EFAI%3C/text%3E%3C/svg%3E",
        color: "#0467DF",
        learning: true,
      },
    ],
  },
  {
    title: "Web & Frameworks",
    subtitle: "Used for deployment & portfolio — not primary focus",
    skills: [
      { name: "Next.js", img: "https://cdn.simpleicons.org/nextdotjs/FFFFFF", color: "#FFFFFF" },
      { name: "React", img: "https://cdn.simpleicons.org/react/61DAFB", color: "#61DAFB" },
      { name: "FastAPI", img: "https://cdn.simpleicons.org/fastapi/009688", color: "#009688" },
      { name: "Streamlit", img: "https://cdn.simpleicons.org/streamlit/FF4B4B", color: "#FF4B4B" },
    ],
  },
]

/* ─── Skill Pill with float animation ─── */
function SkillPill({
  skill,
  i,
  groupIdx,
}: {
  skill: SkillItem
  i: number
  groupIdx: number
}) {
  const floatDelay = (groupIdx * 3 + i) * 0.4

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: i * 0.06 + groupIdx * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        className="group relative flex items-center rounded-xl px-4 py-3 backdrop-blur-xl cursor-default transition-shadow duration-300 hover:shadow-[0_0_20px_var(--pill-glow)]"
        style={{
          "--pill-glow": `${skill.color}25`,
          background: GLASS_BG,
          borderTopWidth: 1,
          borderRightWidth: 1,
          borderBottomWidth: 1,
          borderLeftWidth: 3,
          borderTopStyle: "solid",
          borderRightStyle: "solid",
          borderBottomStyle: "solid",
          borderLeftStyle: "solid",
          borderTopColor: BORDER,
          borderRightColor: BORDER,
          borderBottomColor: BORDER,
          borderLeftColor: `${skill.color}40`,
        } as React.CSSProperties}
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: floatDelay,
        }}
        whileHover={{
          scale: 1.05,
        }}
      >
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={skill.img}
            alt={skill.name}
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 object-contain"
            loading="lazy"
          />
          <div className="flex flex-col gap-0.5">
            <span
              className="text-sm font-medium whitespace-nowrap transition-colors duration-300"
              style={{ color: TEXT_SECONDARY }}
            >
              {skill.name}
            </span>
            {skill.learning && (
              <span
                className="text-[9px] font-bold uppercase tracking-widest leading-none"
                style={{ color: GOLD }}
              >
                learning
              </span>
            )}
          </div>
        </div>

        {/* Hover glow overlay */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(ellipse at center, ${skill.color}08 0%, transparent 70%)`,
          }}
        />
      </motion.div>
    </motion.div>
  )
}

/* ─── Group divider label ─── */
function GroupLabel({ title, subtitle, i }: { title: string; subtitle?: string; i: number }) {
  return (
    <FadeUp i={i} className="mb-4 mt-8 first:mt-0">
      <div className="flex items-center gap-3">
        <div
          className="h-px flex-1 max-w-[40px]"
          style={{
            background: `linear-gradient(to right, ${AMBER}60, transparent)`,
          }}
        />
        <span
          className="text-xs font-semibold uppercase tracking-[0.2em]"
          style={{ color: AMBER }}
        >
          {title}
        </span>
        <div
          className="h-px flex-1"
          style={{
            background: `linear-gradient(to right, transparent, ${AMBER}20)`,
          }}
        />
      </div>
      {subtitle && (
        <p className="mt-1.5 text-[11px]" style={{ color: TEXT_SECONDARY }}>
          {subtitle}
        </p>
      )}
    </FadeUp>
  )
}

/* ─── Databases group label (used as divider title) ─── */

/* ─── Main Skills Section ─── */
export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden py-24 md:py-32"
      style={{ background: "#0D0D0D" }}
    >
      {/* Graph-paper grid background */}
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
        {/* Section label */}
        <FadeUp i={0}>
          <div className="mb-4 flex items-center gap-3">
            <div
              className="h-px flex-1 max-w-[60px]"
              style={{ background: `linear-gradient(to right, ${AMBER}, transparent)` }}
            />
            <span
              className="text-xs font-medium uppercase tracking-[0.25em]"
              style={{ color: AMBER }}
            >
              Skills
            </span>
          </div>
        </FadeUp>

        <FadeUp i={1}>
          <h2
            className="mb-16 text-3xl font-bold tracking-tight font-heading md:text-4xl"
            style={{ color: TEXT_PRIMARY }}
          >
            My Digital Toolkit
          </h2>
        </FadeUp>

        {/* ═══ Skill logo cloud ═══ */}
        <div>
          <FadeUp i={7}>
            <div className="mb-8 flex items-center gap-3">
              <span
                className="text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: TEXT_SECONDARY }}
              >
                Technologies
              </span>
              <div
                className="h-px flex-1"
                style={{ background: `linear-gradient(to right, ${BORDER}, transparent)` }}
              />
            </div>
          </FadeUp>

          {SKILL_GROUPS.map((group, gIdx) => (
            <div key={group.title}>
              <GroupLabel title={group.title} subtitle={group.subtitle} i={gIdx + 8} />
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, sIdx) => (
                  <SkillPill
                    key={skill.name}
                    skill={skill}
                    i={sIdx}
                    groupIdx={gIdx}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ─ Currently Mastering pills ─ */}
        <FadeUp i={15}>
          <div className="mt-12 flex flex-col gap-3">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: TEXT_SECONDARY }}
            >
              Currently Mastering
            </span>
            <div className="flex flex-wrap gap-2">
              {["LLMs", "RAG Pipelines", "LangChain", "MLOps", "MLflow", "Vector Databases"].map((item) => (
                <span
                  key={item}
                  className="rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    color: AMBER,
                    border: `1px solid ${AMBER}40`,
                    background: `${AMBER}08`,
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </FadeUp>

        {/* ─ Bottom accent line ─ */}
        <FadeUp i={14}>
          <div className="mt-20 flex justify-center">
            <div
              className="h-px w-32"
              style={{
                background: `linear-gradient(to right, transparent, ${BLUE}40, transparent)`,
              }}
            />
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
