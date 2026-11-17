"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { 
  ArrowLeft, 
  QrCode, 
  Loader2,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { PineconeEmblem } from "@/components/pinecone-logo"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

const EVENT_PRESETS = [
  { label: "💍 Wedding", name: "Sarah & David's Wedding", desc: "Share all your candid moments, smiles, and dance floor shots with us!" },
  { label: "🎂 Birthday Celebration", name: "Marcus' 30th Birthday Bash", desc: "Snap and upload photos from tonight! No filters necessary." },
  { label: "🍸 Dinner & Gala", name: "Annual Charity Gala 2026", desc: "A night to celebrate and remember together." },
  { label: "✈️ Travel & Retreat", name: "Lake Como Summer Trip", desc: "Collective memories from our vacation." },
  { label: "🏢 Corporate Summit", name: "Innovate Summit 2026", desc: "Attendee keynotes, breakout moments, and celebration photos." },
]

function generateAlbumCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  let code = ""
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

export function CreateAlbumForm() {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [previewCode] = useState(() => generateAlbumCode())
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSelectPreset = (preset: typeof EVENT_PRESETS[0]) => {
    setName(preset.name)
    setDescription(preset.desc)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      setError("You must be logged in to create an album")
      setLoading(false)
      return
    }

    const code = previewCode

    const { error: insertError } = await supabase
      .from("albums")
      .insert({
        name: name.trim(),
        description: description.trim() || null,
        code,
        owner_id: user.id,
      })
      .select()
      .single()

    if (insertError) {
      if (insertError.code === "23505") {
        // Code collision, retry
        handleSubmit(e)
        return
      }
      setError(insertError.message)
      setLoading(false)
      return
    }

    toast.success("Event album created! Ready to print your invitation...")
    router.push(`/album/${code}/share`)
  }

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-8">
      {/* Back Link */}
      <Link 
        href="/dashboard" 
        className="inline-flex items-center gap-2 text-xs uppercase font-mono font-medium text-[#6e675e] hover:text-[#141414] mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to dashboard</span>
      </Link>

      {/* Main Card */}
      <div className="bg-white rounded-3xl border border-[#e5dfd3] shadow-xl p-8 sm:p-10 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#f95c4b]/10 to-transparent rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <PineconeEmblem className="w-10 h-10" />
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#f95c4b] font-semibold">
                Event Setup
              </span>
              <h1 className="font-serif text-3xl font-medium tracking-tight text-[#141414]">
                Create an Event Album
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#6e675e] mb-8 leading-relaxed">
            Name your gathering to instantly receive a 6-character guest code and an elegant printable invitation card.
          </p>

          {/* Preset Inspiration */}
          <div className="mb-6">
            <label className="text-xs font-mono uppercase text-[#6e675e] font-semibold block mb-2">
              Quick Inspiration:
            </label>
            <div className="flex flex-wrap gap-2">
              {EVENT_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  className="px-3 py-1.5 rounded-xl bg-[#faf9f5] hover:bg-[#e5dfd3] border border-[#e5dfd3] text-xs font-medium text-[#141414] transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Event Name */}
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-mono uppercase tracking-wider text-[#6e675e] font-semibold">
                Event Title *
              </label>
              <Input
                id="name"
                type="text"
                placeholder="e.g. Maya & Leo's Wedding Celebration"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={100}
                className="h-12 rounded-xl border-[#e5dfd3] bg-[#faf9f5] text-sm text-[#141414] focus:border-[#f95c4b] focus:bg-white"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label htmlFor="description" className="text-xs font-mono uppercase tracking-wider text-[#6e675e] font-semibold flex items-center justify-between">
                <span>Description or Note</span>
                <span className="text-[#a0998f] font-normal normal-case">Optional</span>
              </label>
              <Textarea
                id="description"
                placeholder="Leave a short welcome message or instructions for your guests..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={500}
                rows={3}
                className="rounded-xl border-[#e5dfd3] bg-[#faf9f5] text-sm text-[#141414] focus:border-[#f95c4b] focus:bg-white resize-none"
              />
            </div>

            {/* Generated Code Preview Pill */}
            <div className="p-4 rounded-2xl bg-[#faf9f5] border border-[#e5dfd3] flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-[#141414] flex items-center gap-1.5">
                  <QrCode className="w-4 h-4 text-[#f95c4b]" />
                  Your Unique Event Code
                </p>
                <p className="text-[11px] text-[#6e675e] mt-0.5">
                  Guests will use this code or your table QR code to join
                </p>
              </div>
              <span className="font-mono text-xl font-bold tracking-widest text-[#f95c4b] bg-white px-3 py-1 rounded-xl border border-[#e5dfd3]">
                {previewCode}
              </span>
            </div>

            {/* Error */}
            {error && (
              <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 p-3 rounded-xl text-center">
                {error}
              </p>
            )}

            {/* Submit Button */}
            <Button 
              type="submit" 
              className="w-full h-13 text-sm font-semibold bg-[#f95c4b] hover:bg-[#e54b3a] text-white rounded-xl shadow-xs hover:shadow-md transition-all"
              disabled={loading || !name.trim()}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating Album &amp; Invitation...
                </>
              ) : (
                <>
                  Create Album &amp; Print Invitation
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
