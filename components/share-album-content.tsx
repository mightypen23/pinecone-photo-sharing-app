"use client"

import React, { useState, useRef } from "react"
import Link from "next/link"
import { QRCodeSVG } from "qrcode.react"
import { 
  Check, 
  Copy, 
  ArrowLeft, 
  Share2, 
  Printer
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { PineconeLogo, PineconeEmblem } from "@/components/pinecone-logo"
import { toast } from "sonner"

interface Album {
  id: string
  name: string
  description: string | null
  code: string
  created_at: string
}

interface ShareAlbumContentProps {
  album: Album
}

export function ShareAlbumContent({ album }: ShareAlbumContentProps) {
  const [copiedCode, setCopiedCode] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
  const [customSignTitle, setCustomSignTitle] = useState("Capture the Memories")

  const printAreaRef = useRef<HTMLDivElement>(null)

  const albumUrl = typeof window !== "undefined" 
    ? `${window.location.origin}/album/${album.code}`
    : `/album/${album.code}`

  async function copyCode() {
    await navigator.clipboard.writeText(album.code)
    setCopiedCode(true)
    toast.success(`Album code ${album.code} copied!`)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  async function copyLink() {
    await navigator.clipboard.writeText(albumUrl)
    setCopiedLink(true)
    toast.success("Album invite link copied to clipboard!")
    setTimeout(() => setCopiedLink(false), 2000)
  }

  async function shareAlbum() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: album.name,
          text: `Join our photo album "${album.name}" on Pinecone!`,
          url: albumUrl,
        })
      } catch {
        // User cancelled
      }
    } else {
      copyLink()
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="w-full max-w-2xl mx-auto py-8 px-4">
      {/* Top Navigation */}
      <div className="flex items-center justify-between mb-8 no-print">
        <Link 
          href={`/album/${album.code}`}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-medium text-[#6e675e] hover:text-[#141414] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Album</span>
        </Link>

        <Button asChild size="sm" variant="outline" className="text-xs border-[#e5dfd3] bg-white text-[#141414] hover:bg-[#f5f1eb]">
          <Link href="/dashboard">
            Dashboard
          </Link>
        </Button>
      </div>

      {/* Header */}
      <div className="text-center mb-10 no-print">
        <PineconeLogo size="sm" className="mx-auto mb-4" />
        <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141414]">
          Print Invitation
        </h1>
        <p className="mt-2 text-sm text-[#6e675e]">
          Equip your guests to snap and contribute photos effortlessly.
        </p>
      </div>

      {/* Main Tabs - Notice NO no-print on Tabs or TabsContent so children render during print */}
      <Tabs defaultValue="invitation" className="w-full">
        <TabsList className="grid grid-cols-2 max-w-sm mx-auto mb-8 bg-[#e5dfd3]/60 p-1 rounded-xl border border-[#e5dfd3] no-print">
          <TabsTrigger value="invitation" className="text-xs font-medium py-2 rounded-lg data-[state=active]:bg-[#000000] data-[state=active]:text-white data-[state=active]:shadow-xs">
            <Printer className="w-3.5 h-3.5 mr-1.5 text-[#f95c4b]" />
            Print Invitation
          </TabsTrigger>
          <TabsTrigger value="digital" className="text-xs font-medium py-2 rounded-lg data-[state=active]:bg-[#000000] data-[state=active]:text-white data-[state=active]:shadow-xs">
            <Share2 className="w-3.5 h-3.5 mr-1.5 text-[#f95c4b]" />
            Digital Links &amp; QR
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: Printable Invitation Card Generator */}
        <TabsContent value="invitation" className="space-y-6">
          {/* Controls Bar (hidden during print) */}
          <div className="bg-white p-5 rounded-2xl border border-[#e5dfd3] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 no-print">
            <div className="flex-1 w-full sm:w-auto">
              <label className="text-[11px] font-mono uppercase text-[#6e675e] font-semibold block mb-1">
                Headline Text:
              </label>
              <input
                type="text"
                value={customSignTitle}
                onChange={(e) => setCustomSignTitle(e.target.value)}
                maxLength={40}
                placeholder="Capture the Memories"
                className="w-full text-sm font-medium px-3 py-1.5 rounded-lg border border-[#e5dfd3] bg-[#faf9f5] focus:outline-none focus:border-[#f95c4b]"
              />
            </div>

            <Button onClick={handlePrint} className="w-full sm:w-auto h-11 px-6 bg-[#f95c4b] hover:bg-[#e54b3a] text-white font-medium rounded-xl shadow-xs hover:shadow-md transition-all">
              <Printer className="w-4 h-4 mr-2" />
              Print Invitation
            </Button>
          </div>

          {/* Invitation Card Preview / Print Area */}
          <div className="flex justify-center">
            <div 
              id="print-invitation-card"
              ref={printAreaRef}
              className="w-full max-w-[370px] bg-white border-2 border-[#141414] p-8 rounded-[28px] shadow-xl text-center relative overflow-hidden"
              style={{ minHeight: "540px" }}
            >
              {/* Decorative Corner Ornaments (Coral Lines) */}
              <div className="absolute top-3.5 left-3.5 w-4 h-4 border-t-2 border-l-2 border-[#f95c4b]" />
              <div className="absolute top-3.5 right-3.5 w-4 h-4 border-t-2 border-r-2 border-[#f95c4b]" />
              <div className="absolute bottom-3.5 left-3.5 w-4 h-4 border-b-2 border-l-2 border-[#f95c4b]" />
              <div className="absolute bottom-3.5 right-3.5 w-4 h-4 border-b-2 border-r-2 border-[#f95c4b]" />

              {/* Top Logo / Pinecone Emblem Badge */}
              <div className="mb-4">
                <div className="w-11 h-11 mx-auto mb-3 flex items-center justify-center">
                  <PineconeEmblem className="w-10 h-10" />
                </div>
                <h2 className="font-serif text-[24px] sm:text-[26px] font-semibold text-[#141414] tracking-tight leading-tight">
                  {customSignTitle || "Capture the Memories"}
                </h2>
                <p className="text-[13px] text-[#6e675e] mt-1.5 italic font-sans font-normal">
                  {album.name}
                </p>
              </div>

              {/* QR Code Container */}
              <div className="bg-[#faf9f5] p-5 rounded-3xl border border-[#e5dfd3] inline-block mx-auto mb-5 shadow-2xs">
                <QRCodeSVG 
                  value={albumUrl}
                  size={185}
                  level="H"
                  bgColor="#faf9f5"
                  fgColor="#000000"
                  includeMargin={false}
                />
              </div>

              {/* 3 Step Guest Instructions */}
              <div className="space-y-2 text-xs text-[#141414] font-medium mb-5 bg-[#faf9f5] px-4 py-3.5 rounded-2xl border border-[#e5dfd3] mx-auto max-w-[310px]">
                <div className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#f95c4b] text-white text-[10px] font-bold flex items-center justify-center shrink-0">1</span>
                  <span>Open your smartphone camera</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#f95c4b] text-white text-[10px] font-bold flex items-center justify-center shrink-0">2</span>
                  <span>Scan this QR code</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#f95c4b] text-white text-[10px] font-bold flex items-center justify-center shrink-0">3</span>
                  <span>Upload your photos — no app needed!</span>
                </div>
              </div>

              {/* Horizontal Subtle Divider */}
              <div className="w-full border-t border-[#e5dfd3]/80 my-4" />

              {/* Fallback Code */}
              <div className="text-center pt-1">
                <p className="text-[10px] uppercase font-mono tracking-widest text-[#6e675e] font-semibold">
                  OR VISIT PINECONE WITH CODE:
                </p>
                <p className="font-mono text-2xl font-bold tracking-widest text-[#f95c4b] mt-1">
                  {album.code}
                </p>
              </div>

              {/* Micro Brand Signature */}
              <p className="text-[9px] text-[#8a847b] font-mono tracking-wider mt-4">
                powered by pinecone • collective event vaults
              </p>
            </div>
          </div>
        </TabsContent>

        {/* TAB 2: Digital Sharing */}
        <TabsContent value="digital" className="space-y-6 no-print">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e5dfd3] shadow-xs space-y-6">
            {/* QR Card */}
            <div className="flex flex-col items-center p-6 bg-[#faf9f5] rounded-2xl border border-[#e5dfd3]">
              <div className="bg-white p-4 rounded-2xl border border-[#e5dfd3] shadow-2xs mb-4">
                <QRCodeSVG 
                  value={albumUrl}
                  size={200}
                  level="H"
                  bgColor="#ffffff"
                  fgColor="#000000"
                  includeMargin={false}
                />
              </div>
              <p className="text-xs text-[#6e675e]">
                Point any mobile camera at this QR code to join directly
              </p>
            </div>

            {/* Code Box */}
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase text-[#6e675e] font-semibold">
                Event Code (6 Characters)
              </label>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-12 px-4 rounded-xl bg-[#faf9f5] border border-[#e5dfd3] flex items-center font-mono text-xl font-bold tracking-widest text-[#f95c4b]">
                  {album.code}
                </div>
                <Button 
                  onClick={copyCode}
                  className="h-12 px-5 bg-[#000000] hover:bg-[#141414] text-white rounded-xl"
                >
                  {copiedCode ? <Check className="w-4 h-4 mr-2 text-emerald-400" /> : <Copy className="w-4 h-4 mr-2" />}
                  {copiedCode ? "Copied" : "Copy Code"}
                </Button>
              </div>
            </div>

            {/* Direct Link */}
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase text-[#6e675e] font-semibold">
                Direct Invite Link
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={albumUrl}
                  className="flex-1 h-12 px-4 rounded-xl bg-[#faf9f5] border border-[#e5dfd3] text-xs font-mono text-[#6e675e] truncate select-all"
                />
                <Button 
                  onClick={copyLink}
                  variant="outline"
                  className="h-12 px-5 border-[#e5dfd3] bg-white text-[#141414] hover:bg-[#f5f1eb] rounded-xl"
                >
                  {copiedLink ? <Check className="w-4 h-4 mr-2 text-emerald-600" /> : <Copy className="w-4 h-4 mr-2" />}
                  {copiedLink ? "Copied" : "Copy Link"}
                </Button>
              </div>
            </div>

            {/* Native Share Button */}
            <Button 
              onClick={shareAlbum}
              className="w-full h-12 bg-[#f95c4b] hover:bg-[#e54b3a] text-white font-semibold rounded-xl text-sm shadow-xs hover:shadow-md transition-all"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share via Message or WhatsApp
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
