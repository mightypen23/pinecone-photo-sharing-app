"use client"

import { useState } from "react"
import Link from "next/link"
import { QRCodeSVG } from "qrcode.react"
import { Check, Copy, Camera, ArrowRight, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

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
  const [copied, setCopied] = useState(false)
  const albumUrl = typeof window !== "undefined" 
    ? `${window.location.origin}/album/${album.code}`
    : `/album/${album.code}`

  async function copyCode() {
    await navigator.clipboard.writeText(album.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  async function copyLink() {
    await navigator.clipboard.writeText(albumUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  async function shareAlbum() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: album.name,
          text: `Join my photo album "${album.name}" with code: ${album.code}`,
          url: albumUrl,
        })
      } catch {
        // User cancelled or share failed
      }
    } else {
      copyLink()
    }
  }

  return (
    <div className="w-full max-w-md">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
          <Camera className="w-7 h-7 text-primary" />
        </div>
        <h1 className="text-3xl font-light tracking-tight text-foreground">
          Album Created!
        </h1>
        <p className="mt-2 text-muted-foreground font-light">
          Share this code with your guests
        </p>
      </div>

      {/* Album Info */}
      <Card className="border-border/50 shadow-sm mb-6">
        <CardHeader className="pb-2">
          <CardTitle className="text-xl font-medium text-balance">{album.name}</CardTitle>
          {album.description && (
            <CardDescription>{album.description}</CardDescription>
          )}
        </CardHeader>
        <CardContent className="space-y-6">
          {/* QR Code - solid black on white for maximum scanner compatibility */}
          <div className="flex flex-col items-center py-6 px-4 bg-white rounded-xl border border-border">
            <QRCodeSVG 
              value={albumUrl}
              size={220}
              level="H"
              bgColor="#ffffff"
              fgColor="#000000"
              includeMargin={true}
            />
            <p className="mt-4 text-sm text-muted-foreground">
              Scan with any camera or QR app
            </p>
          </div>

          {/* Album Code */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Or enter this code:</p>
            <button
              onClick={copyCode}
              className="group relative inline-flex items-center gap-3 px-6 py-3 bg-muted rounded-xl hover:bg-muted/80 transition-colors"
            >
              <span className="text-3xl font-mono tracking-[0.3em] text-foreground">
                {album.code}
              </span>
              {copied ? (
                <Check className="w-5 h-5 text-primary" />
              ) : (
                <Copy className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              )}
            </button>
          </div>

          {/* Share Buttons */}
          <div className="flex flex-col gap-3">
            <Button onClick={shareAlbum} className="w-full h-12">
              <Share2 className="w-4 h-4 mr-2" />
              Share Album
            </Button>
            <Button onClick={copyLink} variant="outline" className="w-full">
              <Copy className="w-4 h-4 mr-2" />
              Copy Link
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Go to Album */}
      <Button asChild variant="ghost" className="w-full">
        <Link href={`/album/${album.code}`}>
          Go to Album
          <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </Button>
    </div>
  )
}
