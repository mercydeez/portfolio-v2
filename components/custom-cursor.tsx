"use client"

import { useState, useEffect, useRef } from "react"

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -200, y: -200 })
  const [dot, setDot] = useState({ x: -200, y: -200 })
  const [visible, setVisible] = useState(false)
  // Track visibility in a ref so the RAF loop never needs to restart
  const visibleRef = useRef(false)

  useEffect(() => {
    // Only show on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return

    let rafId: number
    let targetX = -200, targetY = -200

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      setDot({ x: e.clientX, y: e.clientY })
      if (!visibleRef.current) {
        visibleRef.current = true
        setVisible(true)
      }
    }

    const onLeave = () => {
      visibleRef.current = false
      setVisible(false)
    }
    const onEnter = () => {
      visibleRef.current = true
      setVisible(true)
    }

    // Smoothly lerp the glow ring toward cursor
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t
    let currentX = -200, currentY = -200

    const animate = () => {
      currentX = lerp(currentX, targetX, 0.12)
      currentY = lerp(currentY, targetY, 0.12)
      setPos({ x: currentX, y: currentY })
      rafId = requestAnimationFrame(animate)
    }
    rafId = requestAnimationFrame(animate)

    document.addEventListener("mousemove", onMove)
    document.addEventListener("mouseleave", onLeave)
    document.addEventListener("mouseenter", onEnter)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener("mousemove", onMove)
      document.removeEventListener("mouseleave", onLeave)
      document.removeEventListener("mouseenter", onEnter)
    }
  }, []) // empty dep array — RAF loop runs once, visibility tracked via ref

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null
  }

  return (
    <>
      {/* Large glow ring — lags behind */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 99999,
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "1.5px solid rgba(255,107,53,0.55)",
          transform: `translate(${pos.x - 20}px, ${pos.y - 20}px)`,
          opacity: visible ? 1 : 0,
          transition: "opacity 0.3s",
          boxShadow: "0 0 12px rgba(255,107,53,0.25)",
        }}
      />
      {/* Small amber dot — snaps instantly */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 99999,
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "#FF6B35",
          transform: `translate(${dot.x - 3}px, ${dot.y - 3}px)`,
          opacity: visible ? 1 : 0,
          transition: "opacity 0.3s",
        }}
      />
    </>
  )
}
