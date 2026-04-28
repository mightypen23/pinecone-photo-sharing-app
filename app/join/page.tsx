"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Camera, ArrowLeft, QrCode, X, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function JoinAlbumPage() {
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)

    const trimmedCode = code.trim().toUpperCase()
    
    if (!trimmedCode) {
      setError("Please enter an album code")
      setLoading(false)
      return
    }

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
    } catch (err) {
      setScannerError("Could not access camera. Please check permissions.")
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
    } catch (err) {
      // BarcodeDetector failed, continue scanning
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
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16 relative">
      {/* Texture overlay */}
      <div className="fixed inset-0 retro-texture pointer-events-none" />
      
      <div className="w-full max-w-md relative z-10">
        {/* Back Link */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors text-sm uppercase tracking-wide"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to home</span>
        </Link>

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 border-2 border-primary/30 bg-card mb-6 polaroid-shadow" style={{ transform: 'rotate(2deg)' }}>
            <Camera className="w-9 h-9 text-primary" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-foreground italic">
            Join Album
          </h1>
          <div className="flex items-center justify-center gap-3 mt-3">
            <span className="w-8 h-px bg-border" />
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="w-8 h-px bg-border" />
          </div>
          <p className="mt-4 text-muted-foreground">
            Enter the album code or scan a QR code
          </p>
        </div>

        {/* Form Card - Polaroid Style */}
        <div className="bg-card border-2 border-border p-8 polaroid-shadow relative" style={{ transform: 'rotate(-0.5deg)' }}>
          <div className="mb-6 pb-6 border-b border-border">
            <h2 className="font-serif text-xl font-medium text-foreground italic">Enter Album Code</h2>
            <p className="text-sm text-muted-foreground mt-1">
              The host should have shared a 6-character code with you
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Input
                type="text"
                placeholder="ABC123"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                maxLength={6}
                className="text-center text-2xl tracking-[0.5em] uppercase h-16 font-mono border-2 border-border bg-background focus:border-primary"
                autoComplete="off"
                autoFocus
              />
              {error && (
                <p className="text-sm text-destructive text-center py-2 bg-destructive/5 border border-destructive/20">{error}</p>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 uppercase tracking-widest text-xs font-medium"
              disabled={loading || code.length < 6}
            >
              {loading ? "Finding album..." : "Join Album"}
            </Button>
          </form>

          {/* QR Code Scanner Option */}
          <div className="mt-6 pt-6 border-t border-border">
            <Button 
              variant="outline" 
              className="w-full h-12 gap-3 uppercase tracking-wider text-xs border-2"
              onClick={startScanner}
            >
              <QrCode className="w-5 h-5" />
              <span>Scan QR Code</span>
            </Button>
          </div>
          
          {/* Decorative corner */}
          <div className="absolute -top-3 -right-3 w-8 h-8 bg-accent/20 border border-accent/30" style={{ transform: 'rotate(12deg)' }} />
        </div>

        {/* Sign Up Prompt */}
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Want to create your own album?{" "}
          <Link href="/auth/sign-up" className="text-primary hover:underline underline-offset-4 font-medium">
            Sign up
          </Link>
        </p>
      </div>

      {/* QR Scanner Modal */}
      {showScanner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/80 backdrop-blur-sm">
          <div className="relative bg-card border-2 border-border shadow-xl max-w-sm w-full overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b-2 border-border">
              <h3 className="font-serif text-lg font-medium italic">Scan QR Code</h3>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={closeScanner}
                className="h-8 w-8 p-0"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Scanner Area */}
            <div className="relative aspect-square bg-foreground">
              <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover"
                playsInline
                muted
              />
              <canvas ref={canvasRef} className="hidden" />
              
              {/* Scanning overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-56 h-56">
                  {/* Corner markers - Polaroid style */}
                  <div className="absolute top-0 left-0 w-10 h-10 border-l-4 border-t-4 border-primary" />
                  <div className="absolute top-0 right-0 w-10 h-10 border-r-4 border-t-4 border-primary" />
                  <div className="absolute bottom-0 left-0 w-10 h-10 border-l-4 border-b-4 border-primary" />
                  <div className="absolute bottom-0 right-0 w-10 h-10 border-r-4 border-b-4 border-primary" />
                  
                  {/* Scanning line animation */}
                  <div className="absolute inset-x-2 top-2 h-1 bg-primary animate-scan" />
                </div>
              </div>

              {scannerError && (
                <div className="absolute inset-0 flex items-center justify-center bg-card/95 p-6">
                  <p className="text-center text-destructive">{scannerError}</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 text-center border-t-2 border-border">
              <p className="text-sm text-muted-foreground">
                Point your camera at the QR code shared by the album host
              </p>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes scan {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(220px);
          }
        }
        .animate-scan {
          animation: scan 2s ease-in-out infinite;
        }
      `}</style>
    </main>
  )
}
