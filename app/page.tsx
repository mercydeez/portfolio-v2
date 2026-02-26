"use client"

import { useState, useCallback } from "react"
import { SplashScreen } from "@/components/splash-screen"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { ProjectsSection } from "@/components/projects-section"
import { WorkExperienceSection } from "@/components/work-experience-section"
import { CertificationsSection } from "@/components/certifications-section"
import { BlogSection } from "@/components/blog-section"
import { ContactSection } from "@/components/contact-section"
import { ResumeSection } from "@/components/resume-section"
import { Footer } from "@/components/footer"

export default function Page() {
  const [loaded, setLoaded] = useState(false)

  const handleSplashComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  return (
    <>
      {!loaded && <SplashScreen onComplete={handleSplashComplete} />}
      {loaded && <Navbar />}
      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.5s ease-in",
        }}
      >
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <WorkExperienceSection />
        <CertificationsSection />
        <BlogSection />
        <ContactSection />
        <ResumeSection />
      </div>
      {loaded && <Footer />}
    </>
  )
}
