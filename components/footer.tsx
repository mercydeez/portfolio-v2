"use client"

import { useState, useEffect } from "react"

/* ─── Design tokens ─── */
const AMBER = "#FF6B35"
const TEXT_PRIMARY = "#F5F5F5"
const TEXT_SECONDARY = "#A0A0A0"
const BORDER = "rgba(255,107,53,0.15)"

/* ─── Social links ─── */
const SOCIAL_LINKS = [
  {
    name: "GitHub",
    url: "https://github.com/mercydeez",
    icon: "https://cdn.simpleicons.org/github/E5E5E5",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/atharva-soundankar/",
    icon: "https://cdn.simpleicons.org/linkedin/0A66C2",
  },
  {
    name: "Twitter",
    url: "https://x.com/Atharva3895",
    icon: "https://cdn.simpleicons.org/x/E5E5E5",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/ai.with.atharva/",
    icon: "https://cdn.simpleicons.org/instagram/E4405F",
  },
  {
    name: "Threads",
    url: "https://www.threads.net/@ai.with.atharva",
    icon: "https://cdn.simpleicons.org/threads/E5E5E5",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/atharva.soundankar.7/",
    icon: "https://cdn.simpleicons.org/facebook/1877F2",
  },
  {
    name: "Kaggle",
    url: "https://www.kaggle.com/atharvasoundankar",
    icon: "https://cdn.simpleicons.org/kaggle/20BEFF",
  },
  {
    name: "Medium",
    url: "https://medium.com/@atharva3895",
    icon: "https://cdn.simpleicons.org/medium/E5E5E5",
  },
]

/* ─── Scroll to top ─── */
function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 500)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <button
      onClick={scrollToTop}
      className="group fixed bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300"
      style={{
        background: AMBER,
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? "auto" : "none",
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
      }}
      aria-label="Back to top"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#0D0D0D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:-translate-y-1"
      >
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  )
}

/* ─── Main Footer ─── */
export function Footer() {
  return (
    <>
      <footer
        className="relative overflow-hidden py-12"
        style={{
          background: "#0D0D0D",
          borderTop: `1px solid ${BORDER}`,
        }}
      >
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          {/* Top section */}
          <div className="mb-8 flex flex-col items-center justify-between gap-6 md:flex-row">
            {/* Logo and name */}
            <div className="flex items-center gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold"
                style={{
                  background: AMBER,
                  color: "#0D0D0D",
                }}
              >
                AS
              </div>
              <span
                className="text-lg font-bold font-heading"
                style={{ color: TEXT_PRIMARY }}
              >
                Atharva Soundankar
              </span>
            </div>

            {/* Social icons */}
            <div className="flex flex-wrap items-center justify-center gap-2 md:justify-end">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-300"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: `1px solid ${BORDER}`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = AMBER
                    e.currentTarget.style.transform = "translateY(-2px)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = BORDER
                    e.currentTarget.style.transform = "translateY(0)"
                  }}
                  aria-label={social.name}
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className="h-5 w-5"
                    loading="lazy"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div
            className="mb-6 h-px w-full"
            style={{ background: BORDER }}
          />

          {/* Bottom section */}
          <div className="flex flex-col items-center gap-3 text-sm">
            <p
              className="italic"
              style={{ color: TEXT_SECONDARY }}
            >
              Actively seeking AI Engineering &amp; Data Science opportunities
            </p>
            <div className="flex w-full flex-col items-center justify-between gap-2 md:flex-row">
              <p style={{ color: TEXT_SECONDARY }}>
                Portfolio built with{" "}
                <span style={{ color: AMBER }}>Next.js &amp; React</span>
              </p>
              <p style={{ color: TEXT_SECONDARY }}>
                &copy; 2026 Atharva Soundankar. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      <BackToTop />
    </>
  )
}
