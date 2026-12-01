"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowRight, QrCode } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroJoinBar() {
  const [code, setCode] = useState("")
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = code.trim().toUpperCase().replace(/[^A-Z0-9]/g, "")
    if (clean) {
      router.push(`/join?code=${clean}`)
    } else {
      router.push("/join")
    }
  }

  return (
    <div className="mt-7 w-full max-w-md bg-white border border-[#e5dfd3] rounded-2xl p-3 shadow-xs">
      <div className="flex items-center justify-between px-1.5 mb-2">
        <span className="text-xs font-semibold text-[#141414] flex items-center gap-1.5">
          <QrCode className="w-3.5 h-3.5 text-[#c83728]" />
          Guest with a code?
        </span>
        <Link
          href="/join"
          className="text-xs font-medium text-[#57524b] hover:text-[#141414] underline underline-offset-2"
        >
          Scan QR instead
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6))}
          placeholder="Enter 6-letter code"
          aria-label="Enter 6-letter event code"
          maxLength={6}
          className="flex-1 min-w-0 h-11 px-3.5 rounded-xl bg-[#faf9f5] border border-[#e5dfd3] font-mono text-sm tracking-widest uppercase font-semibold text-[#141414] placeholder:font-sans placeholder:tracking-normal placeholder:normal-case placeholder:font-normal placeholder:text-[#66615b] focus:outline-none focus:border-[#141414] focus:bg-white transition-colors"
        />
        <Button
          type="submit"
          className="h-11 px-5 bg-[#f95c4b] hover:bg-[#e54b3a] text-[#000000] font-semibold rounded-xl text-sm shrink-0 shadow-2xs transition-all"
        >
          Open
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </form>
    </div>
  )
}
