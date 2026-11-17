"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { 
  ArrowRight, 
  Sparkles, 
  Check, 
  X,
  AlertCircle,
  FileQuestion,
  Layers,
  HardDrive
} from "lucide-react"
import { Button } from "@/components/ui/button"

export function LandingShowcase() {
  const [testCode, setTestCode] = useState("")
  const router = useRouter()

  const handleJoinCode = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = testCode.trim().toUpperCase()
    if (clean) {
      router.push(`/join?code=${clean}`)
    } else {
      router.push("/join")
    }
  }

  const handleDemoClick = () => {
    router.push("/join?code=NAPA24")
  }

  return (
    <section className="py-20 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#f95c4b]">
            The Problem We Solved
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#141414] mt-2">
            Why chasing guests for photos always fails.
          </h2>
          <p className="text-sm sm:text-base text-[#6e675e] mt-4 leading-relaxed">
            From $350 disposable cameras to compressed group chat threads, traditional methods create friction and destroy image quality.
          </p>
        </div>

        {/* 4 Comparison Columns / Matrix */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Alternative 1: Disposable Cameras */}
          <div className="bg-white rounded-3xl p-6 border border-[#e5dfd3] shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-rose-50 text-rose-600 font-semibold border border-rose-200">
                  Outdated
                </span>
                <span className="text-xs font-mono text-[#8a847b]">$350+ Total</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#141414] mb-2">
                Disposable Cameras
              </h3>
              <p className="text-xs text-[#6e675e] leading-relaxed">
                $35 per table plus lab development fees. 3-week turnaround, 70% of photos end up pitch black or blurry, with zero digital sharing.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#f5f1eb] text-[11px] font-mono text-rose-600 flex items-center gap-1.5">
              <X className="w-3.5 h-3.5 shrink-0" />
              <span>Expensive &amp; low yield</span>
            </div>
          </div>

          {/* Alternative 2: WhatsApp & Chat Groups */}
          <div className="bg-white rounded-3xl p-6 border border-[#e5dfd3] shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 font-semibold border border-amber-200">
                  Quality Killer
                </span>
                <span className="text-xs font-mono text-[#8a847b]">~400 KB Files</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#141414] mb-2">
                WhatsApp &amp; Group Chats
              </h3>
              <p className="text-xs text-[#6e675e] leading-relaxed">
                Severe compression crushes your memories into pixelated thumbnails. EXIF timestamps are stripped, phone numbers exposed to strangers.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#f5f1eb] text-[11px] font-mono text-amber-700 flex items-center gap-1.5">
              <X className="w-3.5 h-3.5 shrink-0" />
              <span>70% compression loss</span>
            </div>
          </div>

          {/* Alternative 3: Shared Google Drive / Dropbox */}
          <div className="bg-white rounded-3xl p-6 border border-[#e5dfd3] shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 font-semibold border border-amber-200">
                  High Friction
                </span>
                <span className="text-xs font-mono text-[#8a847b]">15% Upload Rate</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#141414] mb-2">
                Shared Cloud Folders
              </h3>
              <p className="text-xs text-[#6e675e] leading-relaxed">
                &ldquo;Please log in with Google to continue&rdquo; stops 85% of guests dead in their tracks. Complex permissions kill spontaneous contributions.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#f5f1eb] text-[11px] font-mono text-amber-700 flex items-center gap-1.5">
              <X className="w-3.5 h-3.5 shrink-0" />
              <span>Account walls stop guests</span>
            </div>
          </div>

          {/* Solution: Pinecone Event Vault */}
          <div className="bg-[#000000] text-white rounded-3xl p-6 border border-[#141414] shadow-xl flex flex-col justify-between relative overflow-hidden">
            {/* Subtle Coral Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#f95c4b]/20 to-transparent rounded-full blur-xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#f95c4b]/20 text-[#f95c4b] font-semibold border border-[#f95c4b]/30">
                  The Standard
                </span>
                <span className="text-xs font-mono text-white/70">Lossless</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-white mb-2">
                Pinecone Vault
              </h3>
              <p className="text-xs text-[#e5dfd3] leading-relaxed">
                Table QR card scanned in 10 seconds. No apps, no accounts. 100% full-sensor RAW resolution preserved, with a 1-click master ZIP archive for the host.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-[11px] font-mono text-[#f95c4b] flex items-center gap-1.5 relative z-10">
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span>Zero friction • 88% upload rate</span>
            </div>
          </div>
        </div>

        {/* Interactive Quick-Join & Demo Bar */}
        <div className="bg-white rounded-3xl border border-[#e5dfd3] p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-md text-left">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#f95c4b] animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-wider text-[#141414] font-semibold">
                Test the Guest Experience
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#6e675e] leading-relaxed">
              Have an invitation code from an event? Enter it below to experience the guest upload vault directly:
            </p>
          </div>

          <form onSubmit={handleJoinCode} className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-2.5">
            <input
              type="text"
              value={testCode}
              onChange={(e) => setTestCode(e.target.value.toUpperCase())}
              placeholder="e.g. NAPA24"
              maxLength={6}
              className="w-full sm:w-44 h-12 px-4 rounded-xl bg-[#faf9f5] border border-[#e5dfd3] font-mono text-sm tracking-widest uppercase font-semibold text-[#141414] placeholder:text-[#8a847b] focus:outline-none focus:border-[#f95c4b] transition-colors"
            />
            <Button 
              type="submit" 
              className="w-full sm:w-auto h-12 px-6 bg-[#000000] hover:bg-[#141414] text-white rounded-xl text-xs font-semibold whitespace-nowrap shadow-xs hover:shadow-md transition-all"
            >
              Enter Vault
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleDemoClick}
              className="w-full sm:w-auto h-12 px-4 text-xs font-mono border-[#e5dfd3] bg-[#faf9f5] hover:bg-[#e5dfd3]/50 text-[#6e675e] hover:text-[#141414] rounded-xl whitespace-nowrap"
            >
              Try Demo: NAPA24
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
