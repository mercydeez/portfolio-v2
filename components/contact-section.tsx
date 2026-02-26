"use client"

import { useRef, useState, useEffect, type ReactNode } from "react"
import { motion, useInView } from "framer-motion"
import Lottie from "lottie-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"

/* ─── Design tokens ─── */
const AMBER = "#FF6B35"
const TEXT_PRIMARY = "#F5F5F5"
const TEXT_SECONDARY = "#A0A0A0"
const BORDER = "rgba(255,107,53,0.15)"
const GLASS_BG = "rgba(255,107,53,0.05)"
const CARD_BG = "#1A1A1A"

/* ─── Zod schema ─── */
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type ContactFormData = z.infer<typeof contactSchema>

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

/* ─── Spinner ─── */
function Spinner() {
  return (
    <svg
      className="animate-spin"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  )
}

/* ─── Terminal field with inline error ─── */
function TerminalField({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-start gap-2">
        <span className="mt-[9px] shrink-0 text-sm" style={{ color: AMBER }}>&gt;</span>
        <div className="flex flex-1 flex-col">
          <div className="flex items-center gap-2">
            <span className="shrink-0 text-sm" style={{ color: TEXT_SECONDARY }}>{label}</span>
            <div className="flex-1">{children}</div>
          </div>
          {error && (
            <p className="mt-1 text-xs" style={{ color: "#EF4444" }}>{error}</p>
          )}
        </div>
      </div>
    </div>
  )
}

/* ─── Lottie contact animation ─── */
function LottieContactAnim() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [animData, setAnimData] = useState<any>(null)

  useEffect(() => {
    fetch("https://lottie.host/f0a79ce3-78b9-4435-9b7b-a2941e4b5be8/FE1mIBGrxJ.json")
      .then((r) => r.json())
      .then(setAnimData)
      .catch(() => null)
  }, [])

  return (
    <div className="relative flex h-full min-h-[400px] flex-col items-center justify-center gap-4">
      {animData ? (
        <Lottie
          animationData={animData}
          loop={true}
          style={{ width: 350, height: 350 }}
        />
      ) : (
        /* Keep radar as fallback while loading */
        <RadarPulse />
      )}
    </div>
  )
}

/* ─── Radar Pulse Animation ─── */
function RadarPulse() {
  return (
    <div className="relative flex h-full min-h-[400px] items-center justify-center">
      <svg
        className="h-80 w-80"
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Ring 1 */}
        <motion.circle
          cx="160"
          cy="160"
          r="60"
          stroke={AMBER}
          strokeWidth="2"
          fill="none"
          initial={{ r: 60, opacity: 0.8 }}
          animate={{ r: 140, opacity: 0 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
        {/* Ring 2 */}
        <motion.circle
          cx="160"
          cy="160"
          r="60"
          stroke={AMBER}
          strokeWidth="2"
          fill="none"
          initial={{ r: 60, opacity: 0.8 }}
          animate={{ r: 140, opacity: 0 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
            delay: 0.5,
          }}
        />
        {/* Ring 3 */}
        <motion.circle
          cx="160"
          cy="160"
          r="60"
          stroke={AMBER}
          strokeWidth="2"
          fill="none"
          initial={{ r: 60, opacity: 0.8 }}
          animate={{ r: 140, opacity: 0 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
            delay: 1,
          }}
        />
        {/* Center dot */}
        <circle cx="160" cy="160" r="8" fill={AMBER}>
          <animate
            attributeName="opacity"
            values="1;0.5;1"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
        {/* Grid lines */}
        <line
          x1="160"
          y1="40"
          x2="160"
          y2="280"
          stroke={AMBER}
          strokeWidth="1"
          opacity="0.2"
        />
        <line
          x1="40"
          y1="160"
          x2="280"
          y2="160"
          stroke={AMBER}
          strokeWidth="1"
          opacity="0.2"
        />
      </svg>
    </div>
  )
}

/* ─── Main Contact Section ─── */
export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        toast.success("Message sent! I'll reply soon 🚀", {
          style: {
            background: "#1A1A1A",
            border: "1px solid rgba(0,255,136,0.3)",
            color: "#F5F5F5",
          },
        })
        reset()
      } else {
        throw new Error("Server error")
      }
    } catch {
      toast.error("Failed to send. Try emailing directly.", {
        style: {
          background: "#1A1A1A",
          border: "1px solid rgba(239,68,68,0.3)",
          color: "#F5F5F5",
        },
        action: {
          label: "Copy email",
          onClick: () => navigator.clipboard.writeText("atharva3895@gmail.com"),
        },
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    "flex-1 border-b bg-transparent px-2 py-1 text-sm outline-none transition-colors duration-300"
  const inputStyle = { borderColor: BORDER, color: TEXT_PRIMARY }
  const inputFocus = {
    onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      e.currentTarget.style.borderColor = AMBER
    },
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      e.currentTarget.style.borderColor = BORDER
    },
  }

  return (
    <section
      id="contact"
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
              Contact
            </span>
          </div>
        </FadeUp>

        <FadeUp i={1}>
          <h2
            className="mb-16 text-3xl font-bold tracking-tight font-heading md:text-4xl"
            style={{ color: TEXT_PRIMARY }}
          >
            Open Channel
          </h2>
        </FadeUp>

        {/* Two column layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left: Lottie communication animation */}
          <FadeUp i={2}>
            <div
              className="overflow-hidden rounded-xl"
              style={{
                background: GLASS_BG,
                border: `1px solid ${BORDER}`,
              }}
            >
              <LottieContactAnim />
            </div>
          </FadeUp>

          {/* Right: Terminal form */}
          <FadeUp i={3}>
            <div
              className="overflow-hidden rounded-xl font-mono"
              style={{
                background: CARD_BG,
                border: `1px solid ${BORDER}`,
              }}
            >
              {/* Terminal header */}
              <div
                className="flex items-center gap-2 px-4 py-3"
                style={{
                  background: "rgba(0,0,0,0.4)",
                  borderBottom: `1px solid ${BORDER}`,
                }}
              >
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <span className="text-xs" style={{ color: TEXT_SECONDARY }}>
                  terminal
                </span>
              </div>

              {/* Terminal content */}
              <div className="p-6">
                <div className="mb-6">
                  <span style={{ color: AMBER }}>$</span>{" "}
                  <span style={{ color: TEXT_PRIMARY }}>
                    send_message --to=&quot;atharva3895@gmail.com&quot;
                  </span>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  {/* Name */}
                  <TerminalField label="Name" error={errors.name?.message}>
                    <input
                      type="text"
                      autoComplete="name"
                      className={inputClass}
                      style={inputStyle}
                      {...register("name")}
                      {...inputFocus}
                    />
                  </TerminalField>

                  {/* Email */}
                  <TerminalField label="Email" error={errors.email?.message}>
                    <input
                      type="email"
                      autoComplete="email"
                      className={inputClass}
                      style={inputStyle}
                      {...register("email")}
                      {...inputFocus}
                    />
                  </TerminalField>

                  {/* Subject */}
                  <TerminalField label="Subject" error={errors.subject?.message}>
                    <input
                      type="text"
                      className={inputClass}
                      style={inputStyle}
                      {...register("subject")}
                      {...inputFocus}
                    />
                  </TerminalField>

                  {/* Message */}
                  <TerminalField label="Message" error={errors.message?.message}>
                    <textarea
                      rows={4}
                      className={`${inputClass} resize-none`}
                      style={inputStyle}
                      {...register("message")}
                      onFocus={(e) => { e.currentTarget.style.borderColor = AMBER }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = BORDER }}
                    />
                  </TerminalField>

                  {/* Submit button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
                      style={{
                        background: `linear-gradient(135deg, ${AMBER}, #FFB800)`,
                        color: "#0D0D0D",
                      }}
                    >
                      {isSubmitting ? (
                        <>
                          <Spinner />
                          Transmitting…
                        </>
                      ) : (
                        "TRANSMIT →"
                      )}
                    </button>
                  </div>
                </form>

                {/* Direct contact */}
                <div className="mt-8 space-y-3 pt-6" style={{ borderTop: `1px solid ${BORDER}` }}>
                  <div className="flex items-center gap-2 text-sm">
                    <span>📧</span>
                    <a
                      href="mailto:atharva3895@gmail.com"
                      className="transition-colors duration-300"
                      style={{ color: TEXT_SECONDARY }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = AMBER
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = TEXT_SECONDARY
                      }}
                    >
                      atharva3895@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span>📱</span>
                    <a
                      href="tel:+917798884495"
                      className="transition-colors duration-300"
                      style={{ color: TEXT_SECONDARY }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = AMBER
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = TEXT_SECONDARY
                      }}
                    >
                      +91-7798884495
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
