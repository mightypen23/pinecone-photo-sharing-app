"use client"

import React, { useState, useRef, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { 
  ArrowLeft, 
  QrCode, 
  X, 
  ArrowRight,
  ShieldCheck,
  Loader2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PineconeEmblem } from "@/components/pinecone-logo"
import { toast } from "sonner"

function JoinAlbumContent() {
  const [code, setCode] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showScanner, setShowScanner] = useState(false)
  const [scannerError, setScannerError] = useState("")
  const [scanning, setScanning] = useState(false)
  
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const animationRef = useRef<number | null>(null)
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const codeParam = searchParams.get("code")
    if (codeParam) {
      setCode(codeParam.toUpperCase().slice(0, 6))
    }
  }, [searchParams])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6)
    setCode(val)
    setError("")
    if (val.length === 6) {
      // Auto-submit when complete code entered
      router.push(`/album/${val}`)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    const trimmedCode = code.trim().toUpperCase()
    
    if (!trimmedCode) {
      setError("Please enter a 6-character album code")
      return
    }

    if (trimmedCode.length < 6) {
      setError("Album code must be 6 characters long")
      return
    }

    setLoading(true)
    router.push(`/album/${trimmedCode}`)
  }

  const startScanner = async () => {
    setShowScanner(true)
    setScannerError("")
    setScanning(true)

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }
      })
      
      streamRef.current = stream
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.play()
        
        videoRef.current.onloadedmetadata = () => {
          scanQRCode()
        }
      }
    } catch {
      setScannerError("Camera access was denied or not supported on this device.")
      setScanning(false)
    }
  }

  const scanQRCode = async () => {
    if (!videoRef.current || !canvasRef.current || !scanning) return

    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")

    if (!ctx || video.readyState !== video.HAVE_ENOUGH_DATA) {
      animationRef.current = requestAnimationFrame(scanQRCode)
      return
    }

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

    try {
      if ("BarcodeDetector" in window) {
        const barcodeDetector = new (window as any).BarcodeDetector({
          formats: ["qr_code"]
        })
        const barcodes = await barcodeDetector.detect(canvas)
        
        if (barcodes.length > 0) {
          const qrValue = barcodes[0].rawValue
          handleQRCodeResult(qrValue)
          return
        }
      }
    } catch {
      // fallback
    }

    animationRef.current = requestAnimationFrame(scanQRCode)
  }

  const handleQRCodeResult = (result: string) => {
    stopScanner()
    
    let albumCode = result
    
    const albumMatch = result.match(/\/album\/([A-Z0-9]+)/i)
    if (albumMatch) {
      albumCode = albumMatch[1].toUpperCase()
    } else if (result.match(/^[A-Z0-9]{6}$/i)) {
      albumCode = result.toUpperCase()
    }
    
    if (albumCode && albumCode.length === 6) {
      toast.success(`Joining album ${albumCode}...`)
      router.push(`/album/${albumCode}`)
    } else {
      setError("Invalid QR code. Please try again or enter the code manually.")
      setShowScanner(false)
    }
  }

  const stopScanner = () => {
    setScanning(false)
    
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
      animationRef.current = null
    }
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
  }

  const closeScanner = () => {
    stopScanner()
    setShowScanner(false)
    setScannerError("")
  }

  useEffect(() => {
    return () => {
      stopScanner()
    }
  }, [])

  return (
    <div className="w-full max-w-md mx-auto px-4 py-8">
      {/* Back Link */}
      <Link 
        href="/" 
        className="inline-flex items-center gap-2 text-xs uppercase font-mono font-medium text-[#6e675e] hover:text-[#141414] mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>

      {/* Main Join Card */}
      <div className="bg-white rounded-3xl border border-[#e5dfd3] shadow-xl p-8 sm:p-10 relative overflow-hidden text-center">
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-gradient-to-b from-[#f95c4b]/10 to-transparent rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10">
          <PineconeEmblem className="w-12 h-12 mx-auto mb-4" />
          <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141414]">
            Join an Event
          </h1>
          <p className="mt-2 text-sm text-[#6e675e] leading-relaxed">
            Enter the 6-character code or scan the table QR code to start contributing your photos.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div className="space-y-2">
              <label htmlFor="code" className="text-xs font-mono uppercase tracking-widest text-[#6e675e] font-semibold block">
                6-Character Album Code
              </label>
              
              <div className="relative">
                <input
                  id="code"
                  type="text"
                  placeholder="ABC123"
                  value={code}
                  onChange={handleInputChange}
                  maxLength={6}
                  autoComplete="off"
                  autoFocus
                  className="w-full h-14 text-center font-mono text-2xl font-bold tracking-[0.35em] uppercase rounded-2xl border-2 border-[#e5dfd3] bg-[#faf9f5] text-[#f95c4b] focus:bg-white focus:border-[#f95c4b] focus:outline-none transition-all placeholder:text-[#a0998f] placeholder:tracking-widest"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 p-3 rounded-xl">
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={loading || code.length < 6}
              className="w-full h-13 bg-[#f95c4b] hover:bg-[#e54b3a] text-white rounded-xl font-medium text-sm shadow-xs hover:shadow-md transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Finding Event...
                </>
              ) : (
                <>
                  Join Album
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#e5dfd3]" />
            </div>
            <div className="relative flex justify-center text-xs uppercase font-mono text-[#8a847b]">
              <span className="bg-white px-3">or</span>
            </div>
          </div>

          {/* QR Scan Button */}
          <Button
            type="button"
            variant="outline"
            onClick={startScanner}
            className="w-full h-13 border-2 border-[#e5dfd3] bg-white text-[#141414] hover:bg-[#f5f1eb] rounded-xl font-medium text-sm flex items-center justify-center gap-2"
          >
            <QrCode className="w-5 h-5 text-[#f95c4b]" />
            Scan Table QR Code
          </Button>

          {/* Privacy Note */}
          <div className="mt-8 pt-6 border-t border-[#f5f1eb] flex items-center justify-center gap-2 text-xs text-[#6e675e]">
            <ShieldCheck className="w-4 h-4 text-[#f95c4b]" />
            <span>Private vault • Only guests with code can view</span>
          </div>
        </div>
      </div>

      {/* QR Code Camera Scanner Modal */}
      {showScanner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-sm bg-[#141414] text-white rounded-3xl overflow-hidden p-6 text-center border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <span className="font-serif text-lg font-medium text-white">Scan Invitation QR</span>
              <button
                onClick={closeScanner}
                className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Feed */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-black mb-4 border border-white/10">
              <video
                ref={videoRef}
                playsInline
                className="w-full h-full object-cover"
              />
              <canvas ref={canvasRef} className="hidden" />

              {/* Viewfinder Overlay with Animated Laser */}
              <div className="absolute inset-8 border-2 border-[#f95c4b] rounded-2xl pointer-events-none">
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#f95c4b] to-transparent animate-pulse" />
              </div>
            </div>

            {scannerError ? (
              <p className="text-xs text-rose-400 bg-rose-950/50 p-3 rounded-xl border border-rose-800 mb-4">
                {scannerError}
              </p>
            ) : (
              <p className="text-xs text-white/70 mb-4">
                Point your phone camera at the Pinecone table QR code.
              </p>
            )}

            <Button
              variant="outline"
              onClick={closeScanner}
              className="w-full h-11 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white rounded-xl text-xs"
            >
              Cancel Scan
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function JoinAlbumPage() {
  return (
    <main className="min-h-screen bg-[#faf9f5] flex flex-col items-center justify-center py-12">
      <Suspense fallback={<div className="text-center font-mono text-sm text-[#6e675e]">Loading...</div>}>
        <JoinAlbumContent />
      </Suspense>
    </main>
  )
}
