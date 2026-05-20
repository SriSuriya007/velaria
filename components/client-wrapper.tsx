"use client"

import dynamic from "next/dynamic"

const LoadingScreen = dynamic(
  () => import("./loading-screen").then((mod) => mod.LoadingScreen),
  { ssr: false }
)

const MouseFollowGlow = dynamic(
  () => import("./mouse-follow-glow").then((mod) => mod.MouseFollowGlow),
  { ssr: false }
)

const ParticleBackground = dynamic(
  () => import("./particle-background").then((mod) => mod.ParticleBackground),
  { ssr: false }
)

const FloatingWhatsApp = dynamic(
  () => import("./floating-whatsapp").then((mod) => mod.FloatingWhatsApp),
  { ssr: false }
)

export function ClientEffects() {
  return (
    <>
      <LoadingScreen />
      <div className="noise-overlay" />
      <MouseFollowGlow />
      <ParticleBackground />
    </>
  )
}

export function ClientWhatsApp() {
  return <FloatingWhatsApp />
}
