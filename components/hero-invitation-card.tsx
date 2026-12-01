"use client"

import React, { useState } from "react"
import Link from "next/link"
import { QRCodeSVG } from "qrcode.react"
import { Camera, Images, Check, Printer, Smartphone, ArrowRight } from "lucide-react"
import { PineconeEmblem } from "@/components/pinecone-logo"

const OCCASION_PRESETS = [
  {
    id: "wedding",
    label: "Wedding",
    title: "Clara & Julian",
    code: "NAPA24",
  },
  {
    id: "birthday",
    label: "Birthday",
    title: "Maya's 30th",
    code: "MAYA30",
  },
  {
    id: "trip",
    label: "Trip",
    title: "Amalfi Trip",
    code: "SUNNY7",
  },
] as const

export function HeroInvitationCard() {
  const [selectedId, setSelectedId] = useState<(typeof OCCASION_PRESETS)[number]["id"]>("wedding")
  const active = OCCASION_PRESETS.find((p) => p.id === selectedId) ?? OCCASION_PRESETS[0]

  return (
    <div className="relative w-full max-w-[350px] sm:max-w-[370px] mx-auto">
      {/* Interactive Occasion Switcher — lets visitors test how the card adapts */}
      <div
        className="flex items-center justify-center gap-1.5 mb-5 p-1 bg-white border border-[#e5dfd3] rounded-2xl shadow-2xs w-fit mx-auto"
        role="tablist"
        aria-label="Preview card by occasion"
      >
        {OCCASION_PRESETS.map((preset) => {
          const isActive = preset.id === active.id
          return (
            <button
              key={preset.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedId(preset.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#141414] text-white shadow-xs"
                  : "text-[#141414] hover:bg-[#f2ece1]"
              }`}
            >
              {preset.label}
            </button>
          )
        })}
      </div>

      {/* Subtle Warm Glow */}
      <div className="relative">
        <div className="absolute -inset-4 bg-gradient-to-tr from-[#f95c4b]/15 via-transparent to-[#e5dfd3]/40 rounded-[36px] blur-xl pointer-events-none" />

        {/* Floating Badge 1: Top-Right */}
        <div className="absolute -top-3 -right-2 sm:-right-5 bg-[#141414] text-white px-3.5 py-2 rounded-2xl border border-white/15 shadow-lg flex items-center gap-2 z-20">
          <Smartphone className="w-3.5 h-3.5 text-[#f95c4b]" />
          <span className="text-xs font-medium">No app needed</span>
        </div>

        {/* Floating Badge 2: Bottom-Left */}
        <div className="absolute -bottom-3 -left-2 sm:-left-5 bg-white text-[#141414] px-3.5 py-2 rounded-2xl border border-[#141414]/15 shadow-lg flex items-center gap-2 z-20">
          <Printer className="w-3.5 h-3.5 text-[#c83728]" />
          <span className="text-xs font-semibold">Ready to print</span>
        </div>

        {/* The Printable Table Card */}
        <div className="relative bg-white border-2 border-[#141414] p-6 sm:p-7 rounded-[28px] shadow-2xl text-center overflow-hidden z-10">
          {/* Corner Coral Brackets */}
          <div className="absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#f95c4b]" />
          <div className="absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#f95c4b]" />
          <div className="absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#f95c4b]" />
          <div className="absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#f95c4b]" />

          <div className="w-10 h-10 mx-auto mb-2 flex items-center justify-center">
            <PineconeEmblem className="w-9 h-9" />
          </div>

          <h3 className="font-serif text-[23px] font-semibold text-[#141414] tracking-tight leading-tight">
            {active.title}
          </h3>
          <p className="text-xs text-[#57524b] mt-1">
            Scan to share your photos
          </p>

          {/* QR Code Container */}
          <div className="bg-[#faf9f5] p-3.5 rounded-2xl border border-[#e5dfd3] inline-block mx-auto my-3.5">
            <QRCodeSVG
              value={`https://pinecone.events/join?code=${active.code}`}
              size={140}
              level="H"
              bgColor="#faf9f5"
              fgColor="#000000"
              includeMargin={false}
            />
          </div>

          {/* Visual 3-icon strip — scannable in 1 second */}
          <div className="grid grid-cols-3 gap-2 text-[11px] font-medium text-[#141414] bg-[#faf9f5] p-2.5 rounded-xl border border-[#e5dfd3] mb-3.5">
            <div className="flex flex-col items-center gap-1">
              <span className="w-6 h-6 rounded-full bg-[#141414] text-white flex items-center justify-center">
                <Camera className="w-3 h-3" />
              </span>
              <span>Scan</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="w-6 h-6 rounded-full bg-[#141414] text-white flex items-center justify-center">
                <Images className="w-3 h-3" />
              </span>
              <span>Pick photos</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="w-6 h-6 rounded-full bg-[#f95c4b] text-[#000000] flex items-center justify-center">
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
              <span>Shared!</span>
            </div>
          </div>

          <div className="pt-2.5 border-t border-[#e5dfd3]/80 flex items-center justify-center gap-2">
            <span className="text-[11px] text-[#57524b] font-medium">Code:</span>
            <span className="font-mono text-lg font-bold tracking-widest text-[#c83728]">
              {active.code}
            </span>
          </div>
        </div>
      </div>

      {/* Live Demo Link Underneath */}
      <div className="mt-6 flex justify-center">
        <Link
          href="/join?code=NAPA24"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141414] hover:text-[#c83728] bg-white px-4 py-2 rounded-full border border-[#e5dfd3] shadow-2xs hover:border-[#141414]/30 transition-all"
        >
          <span>Try a sample album</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  )
}
