"use client"

import React from "react"
import Image from "next/image"
import {
  Printer,
  Camera,
  Check,
  Download,
  Lock,
  Smartphone,
  Sparkles,
  QrCode,
} from "lucide-react"

export function LandingShowcase() {
  return (
    <section id="how-it-works" className="py-16 sm:py-20 px-4 sm:px-6 relative bg-[#f5f1eb]/90 border-y border-[#e5dfd3]">
      <div className="max-w-6xl mx-auto">
        {/* Minimal Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141414]">
            Simple for hosts. Effortless for guests.
          </h2>
        </div>

        {/* Visual 3-Step Storyboard — UI leads, minimal text */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Step 1: Visual Table Card Preview */}
          <div className="bg-white rounded-3xl border border-[#e5dfd3] p-6 shadow-xs flex flex-col justify-between">
            <div className="bg-[#faf9f5] rounded-2xl border border-[#e5dfd3] p-5 mb-6 flex flex-col items-center justify-center min-h-[200px]">
              <div className="w-36 bg-white border-2 border-[#141414] rounded-2xl p-3.5 text-center shadow-md">
                <p className="font-serif text-xs font-semibold text-[#141414] truncate">
                  Our Celebration
                </p>
                <div className="my-2.5 mx-auto w-16 h-16 rounded-xl bg-[#faf9f5] border border-[#e5dfd3] flex items-center justify-center">
                  <QrCode className="w-10 h-10 text-[#141414]" />
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#141414] text-white text-[10px] font-semibold">
                  <Printer className="w-3 h-3 text-[#f95c4b]" />
                  Print
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="w-6 h-6 rounded-full bg-[#141414] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <h3 className="font-serif text-xl font-medium text-[#141414]">
                  Print your card
                </h3>
              </div>
              <p className="text-sm text-[#57524b] pl-8.5">
                Make an album in 10 seconds and put the QR card on tables.
              </p>
            </div>
          </div>

          {/* Step 2: Visual Guest Phone Experience */}
          <div className="bg-white rounded-3xl border border-[#e5dfd3] p-6 shadow-xs flex flex-col justify-between">
            <div className="bg-[#faf9f5] rounded-2xl border border-[#e5dfd3] p-5 mb-6 flex flex-col items-center justify-center min-h-[200px]">
              <div className="w-44 bg-[#141414] rounded-2xl p-3 text-white shadow-md">
                <div className="flex items-center justify-between text-[10px] text-white/80 mb-2">
                  <span className="flex items-center gap-1">
                    <Camera className="w-3 h-3 text-[#f95c4b]" />
                    Camera
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                    No sign-up
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 mb-2.5">
                  <div className="relative h-16 rounded-lg overflow-hidden">
                    <Image
                      src="/images/gathering-bg.jpg"
                      alt="Party guests smiling"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-16 rounded-lg overflow-hidden">
                    <Image
                      src="/images/login-bg.jpg"
                      alt="Friends toasting"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="w-full py-1.5 rounded-lg bg-[#f95c4b] text-[#000000] text-[11px] font-bold flex items-center justify-center gap-1">
                  <Check className="w-3 h-3 stroke-[2.5]" />
                  2 Photos Added
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="w-6 h-6 rounded-full bg-[#141414] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <h3 className="font-serif text-xl font-medium text-[#141414]">
                  Guests scan &amp; drop
                </h3>
              </div>
              <p className="text-sm text-[#57524b] pl-8.5">
                They point their camera, pick photos, and tap upload.
              </p>
            </div>
          </div>

          {/* Step 3: Visual Shared Photo Wall */}
          <div className="bg-white rounded-3xl border border-[#e5dfd3] p-6 shadow-xs flex flex-col justify-between">
            <div className="bg-[#faf9f5] rounded-2xl border border-[#e5dfd3] p-5 mb-6 flex flex-col items-center justify-center min-h-[200px]">
              <div className="w-full max-w-[210px] bg-white rounded-2xl border border-[#e5dfd3] p-3 shadow-md">
                <div className="grid grid-cols-3 gap-1.5 mb-2.5">
                  <div className="relative aspect-square rounded-md overflow-hidden col-span-2 row-span-2">
                    <Image
                      src="/images/login-bg.jpg"
                      alt="Shared celebration photo"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-square rounded-md overflow-hidden">
                    <Image
                      src="/images/gathering-bg.jpg"
                      alt="Shared candid photo"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="aspect-square rounded-md bg-[#f2ece1] flex items-center justify-center text-[11px] font-bold text-[#141414]">
                    +48
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#f2ece1]">
                  <span className="text-[10px] font-medium text-[#57524b]">Full quality</span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#141414] text-white text-[10px] font-semibold">
                    <Download className="w-3 h-3 text-[#f95c4b]" />
                    Save All
                  </span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="w-6 h-6 rounded-full bg-[#141414] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <h3 className="font-serif text-xl font-medium text-[#141414]">
                  Keep every memory
                </h3>
              </div>
              <p className="text-sm text-[#57524b] pl-8.5">
                Watch photos arrive live and save them all in one click.
              </p>
            </div>
          </div>
        </div>

        {/* Scannable Reassurance Strip — replaces walls of feature text */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white rounded-2xl border border-[#e5dfd3] px-4 py-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#faf9f5] border border-[#e5dfd3] flex items-center justify-center shrink-0">
              <Smartphone className="w-4 h-4 text-[#c83728]" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#141414]">
              No app to install
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-[#e5dfd3] px-4 py-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#faf9f5] border border-[#e5dfd3] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-[#c83728]" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#141414]">
              Sharp, original photos
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-[#e5dfd3] px-4 py-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#faf9f5] border border-[#e5dfd3] flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4 text-[#c83728]" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#141414]">
              Private by event code
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-[#e5dfd3] px-4 py-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#faf9f5] border border-[#e5dfd3] flex items-center justify-center shrink-0">
              <Download className="w-4 h-4 text-[#c83728]" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#141414]">
              1-click download all
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
