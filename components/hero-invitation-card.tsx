"use client"

import React from "react"
import { QRCodeSVG } from "qrcode.react"
import { Printer, Sparkles, Check, Camera } from "lucide-react"
import { PineconeEmblem } from "@/components/pinecone-logo"

export function HeroInvitationCard() {
  return (
    <div className="relative w-full max-w-[340px] sm:max-w-[360px] mx-auto">
      {/* Subtle Background Glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-[#f95c4b]/15 via-transparent to-[#e5dfd3]/30 rounded-[36px] blur-xl pointer-events-none" />

      {/* Floating Badge 1: Top-Right "Live Guest Upload" */}
      <div className="absolute -top-3 -right-3 sm:-right-5 bg-[#000000] text-white px-3.5 py-2 rounded-2xl border border-white/15 shadow-xl flex items-center gap-2 z-20 transition-transform duration-300 hover:scale-105">
        <span className="w-2 h-2 rounded-full bg-[#f95c4b] animate-pulse" />
        <span className="text-xs font-mono font-medium tracking-tight">Guest scanned • 0s install</span>
      </div>

      {/* Floating Badge 2: Bottom-Left "100% RAW Fidelity" */}
      <div className="absolute -bottom-3 -left-3 sm:-left-5 bg-white text-[#141414] px-3.5 py-2 rounded-2xl border border-[#e5dfd3] shadow-xl flex items-center gap-2 z-20 transition-transform duration-300 hover:scale-105">
        <Sparkles className="w-3.5 h-3.5 text-[#f95c4b]" />
        <span className="text-xs font-mono font-semibold tracking-tight">100% Lossless • 48MP ProRAW</span>
      </div>

      {/* The Invitation Card */}
      <div className="relative bg-white border-2 border-[#141414] p-6 sm:p-7 rounded-[28px] shadow-2xl text-center overflow-hidden z-10 transition-all duration-300 hover:shadow-3xl">
        {/* Corner Coral Brackets */}
        <div className="absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#f95c4b]" />
        <div className="absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#f95c4b]" />
        <div className="absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#f95c4b]" />
        <div className="absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#f95c4b]" />

        {/* Top Logo / Pinecone Emblem Badge */}
        <div className="w-10 h-10 mx-auto mb-2.5 flex items-center justify-center">
          <PineconeEmblem className="w-9 h-9" />
        </div>

        <h3 className="font-serif text-[22px] sm:text-[23px] font-semibold text-[#141414] tracking-tight leading-tight">
          Capture the Memories
        </h3>
        <p className="text-xs text-[#6e675e] mt-1 italic font-sans font-normal">
          Clara &amp; Julian&apos;s Wedding
        </p>

        {/* QR Code Container */}
        <div className="bg-[#faf9f5] p-3.5 rounded-2xl border border-[#e5dfd3] inline-block mx-auto my-3 shadow-2xs">
          <QRCodeSVG 
            value="https://pinecone.events/join?code=NAPA24"
            size={145}
            level="H"
            bgColor="#faf9f5"
            fgColor="#000000"
            includeMargin={false}
          />
        </div>

        {/* 3 Step Instructions */}
        <div className="space-y-1.5 text-[11px] text-[#141414] font-medium mb-3 bg-[#faf9f5] px-3 py-2.5 rounded-xl border border-[#e5dfd3] mx-auto max-w-[270px] text-left">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[#f95c4b] text-white text-[9px] font-bold flex items-center justify-center shrink-0">1</span>
            <span>Open your smartphone camera</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[#f95c4b] text-white text-[9px] font-bold flex items-center justify-center shrink-0">2</span>
            <span>Scan this QR code</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[#f95c4b] text-white text-[9px] font-bold flex items-center justify-center shrink-0">3</span>
            <span>Upload photos — no app needed!</span>
          </div>
        </div>

        <div className="w-full border-t border-[#e5dfd3]/80 my-2.5" />

        <p className="text-[9px] uppercase font-mono tracking-widest text-[#6e675e] font-semibold">
          OR VISIT PINECONE WITH CODE:
        </p>
        <p className="font-mono text-xl sm:text-2xl font-bold tracking-widest text-[#f95c4b] mt-0.5">
          NAPA24
        </p>

        <p className="text-[8.5px] text-[#8a847b] font-mono tracking-wider mt-2.5">
          powered by pinecone • collective event vaults
        </p>
      </div>

      {/* Footnote Label Underneath */}
      <div className="mt-4 flex items-center justify-center gap-2 text-xs font-mono text-[#6e675e] bg-white/80 backdrop-blur-xs py-1.5 px-3 rounded-xl border border-[#e5dfd3] mx-auto w-fit shadow-2xs">
        <Printer className="w-3.5 h-3.5 text-[#f95c4b]" />
        <span>Press-ready 4x6&quot; and 5x7&quot; table card</span>
      </div>
    </div>
  )
}
