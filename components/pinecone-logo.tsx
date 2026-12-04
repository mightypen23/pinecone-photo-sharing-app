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
  alt = "pinecone",
}: {
  className?: string
  variant?: "default" | "coral" | "white" | "dark"
  alt?: string
}) {
  return (
    <img
      src="/logo-emblem.png"
      alt={alt}
      width={512}
      height={512}
      decoding="sync"
      className={cn(
        "shrink-0 object-contain drop-shadow-xs transition-transform duration-300",
        className,
      )}
    />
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
    xs: { emblem: "w-6 h-6", wordmark: "h-[17px]", gap: "gap-2", tag: "text-[9px]" },
    sm: { emblem: "w-8 h-8", wordmark: "h-[21px]", gap: "gap-2.5", tag: "text-[10px]" },
    md: { emblem: "w-10 h-10", wordmark: "h-[25px]", gap: "gap-2.5", tag: "text-[11px]" },
    lg: { emblem: "w-12 h-12", wordmark: "h-[30px]", gap: "gap-3", tag: "text-xs" },
    xl: { emblem: "w-16 h-16", wordmark: "h-[40px]", gap: "gap-3.5", tag: "text-sm" },
  }

  const s = sizeMap[size]
  const isLightText = variant === "white" || variant === "dark"

  const content = (
    <div className={cn("inline-flex items-center group select-none", s.gap, className)}>
      <div className="relative transform group-hover:scale-105 transition-all duration-300">
        <PineconeEmblem
          className={s.emblem}
          variant={variant}
          alt={showWordmark ? "" : "pinecone"}
        />
      </div>

      {showWordmark && (
        <div className="flex flex-col">
          <img
            src="/logo-wordmark.png"
            alt="pinecone"
            width={569}
            height={122}
            decoding="sync"
            className={cn(
              "w-auto object-contain object-left translate-y-[2px]",
              s.wordmark,
              isLightText && "brightness-0 invert",
            )}
          />
          {showTagline && (
            <span
              className={cn(
                "uppercase tracking-widest font-mono font-medium mt-1",
                isLightText ? "text-white/75" : "text-[#6e675e]",
                s.tag,
              )}
            >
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
