import Link from "next/link"

export default function NotFound() {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
      style={{ background: "#0D0D0D" }}
    >
      {/* Grid background */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,107,53,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,107,53,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      {/* Ambient blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full opacity-10 blur-[120px]"
        style={{ background: "#FF6B35" }}
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* 404 number */}
        <span
          className="select-none text-[120px] font-black leading-none tracking-tighter md:text-[180px]"
          style={{
            backgroundImage: "linear-gradient(135deg, #FF6B35 0%, #FFB800 50%, #FF6B35 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          404
        </span>

        <h1
          className="text-2xl font-bold tracking-tight md:text-3xl"
          style={{ color: "#F5F5F5" }}
        >
          Page not found
        </h1>

        <p
          className="max-w-sm text-base leading-relaxed"
          style={{ color: "#A0A0A0" }}
        >
          Looks like this page got lost in the data pipeline. Let&apos;s get you
          back to the main feed.
        </p>

        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-lg px-7 text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_0_28px_rgba(255,107,53,0.5)]"
          style={{
            background: "linear-gradient(135deg, #FF6B35, #FFB800)",
          }}
        >
          ← Back to Portfolio
        </Link>
      </div>
    </main>
  )
}
