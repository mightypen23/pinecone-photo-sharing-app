import React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface PineconeLogoProps {
  className?: string
  size?: "xs" | "sm" | "md" | "lg" | "xl"
  variant?: "default" | "coral" | "white" | "dark"
  showWordmark?: boolean
  showTagline?: boolean
  href?: string
}

export function PineconeEmblem({
  className = "w-7 h-7",
  variant = "default",
}: {
  className?: string
  variant?: "default" | "coral" | "white" | "dark"
}) {
  const getColors = () => {
    switch (variant) {
      case "coral":
        return {
          bg: "#f95c4b",
          coneMain: "#ffffff",
          coneAccent: "#faf9f5",
          coneDark: "#e5dfd3",
          ring: "rgba(0, 0, 0, 0.2)",
        }
      case "white":
        return {
          bg: "rgba(255,255,255,0.12)",
          coneMain: "#f95c4b",
          coneAccent: "#ffffff",
          coneDark: "rgba(229, 223, 211, 0.8)",
          ring: "rgba(255,255,255,0.3)",
        }
      case "dark":
        return {
          bg: "#141414",
          coneMain: "#f95c4b",
          coneAccent: "#faf9f5",
          coneDark: "#e5dfd3",
          ring: "rgba(249, 92, 75, 0.35)",
        }
      default:
        // Confident & Empowering: Obsidian black + coral + stone + ivory
        return {
          bg: "#000000",
          coneMain: "#f95c4b",
          coneAccent: "#faf9f5",
          coneDark: "#e5dfd3",
          ring: "rgba(249, 92, 75, 0.4)",
        }
    }
  }

  const c = getColors()

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0 drop-shadow-xs transition-transform duration-300", className)}
      aria-hidden="true"
    >
      {/* Container Badge */}
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="14"
        fill={c.bg}
        stroke={c.ring}
        strokeWidth="1.5"
      />
      
      {/* Outer ambient subtle ring inside emblem */}
      <circle cx="24" cy="24" r="16" stroke={c.ring} strokeWidth="1" strokeDasharray="2 2" />

      {/* Pinecone Scales Hierarchy */}
      {/* Top scale */}
      <path
        d="M24 10C22.2 10 20.8 11.5 21.2 13.2L22.5 18H25.5L26.8 13.2C27.2 11.5 25.8 10 24 10Z"
        fill={c.coneAccent}
      />
      
      {/* Row 2 - Upper Left & Right */}
      <path
        d="M17 15C15.5 15.5 14.8 17.2 15.5 18.7L18 23.5L21.5 21L19 16.5C18.5 15.6 17.7 15 17 15Z"
        fill={c.coneMain}
      />
      <path
        d="M31 15C32.5 15.5 33.2 17.2 32.5 18.7L30 23.5L26.5 21L29 16.5C29.5 15.6 30.3 15 31 15Z"
        fill={c.coneMain}
      />

      {/* Row 3 - Middle Center & Sides (Aperture heart) */}
      <path
        d="M24 18C21.8 18 20 19.8 20 22C20 24.2 21.8 26 24 26C26.2 26 28 24.2 28 22C28 19.8 26.2 18 24 18Z"
        fill={c.coneAccent}
      />
      {/* Camera lens aperture circle center */}
      <circle cx="24" cy="22" r="2.2" fill={c.bg} />

      <path
        d="M13.5 22.5C12 23.5 11.8 25.5 12.8 27L16.5 31.5L19.5 28L15.8 24C15.2 23.2 14.3 22.5 13.5 22.5Z"
        fill={c.coneDark}
      />
      <path
        d="M34.5 22.5C36 23.5 36.2 25.5 35.2 27L31.5 31.5L28.5 28L32.2 24C32.8 23.2 33.7 22.5 34.5 22.5Z"
        fill={c.coneDark}
      />

      {/* Row 4 - Lower Scales */}
      <path
        d="M19 28C17.5 29 17.2 31 18.2 32.5L21.5 36.5L24.5 33L21.5 29.5C20.8 28.7 19.8 28 19 28Z"
        fill={c.coneMain}
      />
      <path
        d="M29 28C30.5 29 30.8 31 29.8 32.5L26.5 36.5L23.5 33L26.5 29.5C27.2 28.7 28.2 28 29 28Z"
        fill={c.coneMain}
      />

      {/* Bottom seed scale */}
      <path
        d="M24 33C22.5 33 21.5 34.5 22 36L23.2 38.8C23.5 39.5 24.5 39.5 24.8 38.8L26 36C26.5 34.5 25.5 33 24 33Z"
        fill={c.coneAccent}
      />
    </svg>
  )
}

export function PineconeLogo({
  className = "",
  size = "md",
  variant = "default",
  showWordmark = true,
  showTagline = false,
  href,
}: PineconeLogoProps) {
  const sizeMap = {
    xs: { emblem: "w-6 h-6", text: "text-base tracking-tight", gap: "gap-2", tag: "text-[9px]" },
    sm: { emblem: "w-8 h-8", text: "text-lg tracking-tight", gap: "gap-2.5", tag: "text-[10px]" },
    md: { emblem: "w-10 h-10", text: "text-xl tracking-tight", gap: "gap-3", tag: "text-[11px]" },
    lg: { emblem: "w-12 h-12", text: "text-2xl tracking-tight", gap: "gap-3.5", tag: "text-xs" },
    xl: { emblem: "w-16 h-16", text: "text-4xl tracking-tight", gap: "gap-4", tag: "text-sm" },
  }

  const s = sizeMap[size]

  const textColor = {
    default: "text-[#141414]",
    coral: "text-[#f95c4b]",
    white: "text-white",
    dark: "text-white",
  }[variant]

  const content = (
    <div className={cn("inline-flex items-center group select-none", s.gap, className)}>
      <div className="relative transform group-hover:scale-105 transition-all duration-300">
        <PineconeEmblem className={s.emblem} variant={variant} />
      </div>

      {showWordmark && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className={cn("font-serif font-medium leading-none tracking-tight", s.text, textColor)}>
              pinecone
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#f95c4b] shrink-0" />
          </div>
          {showTagline && (
            <span className={cn("text-[#6e675e] uppercase tracking-widest font-mono font-medium mt-1", s.tag)}>
              event photo vault
            </span>
          )}
        </div>
      )}
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f95c4b] rounded-lg">
        {content}
      </Link>
    )
  }

  return content
}
