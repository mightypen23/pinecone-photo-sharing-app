"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Camera, ArrowLeft, QrCode } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function JoinAlbumPage() {
  const [code, setCode] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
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

    // Navigate to the album page - auth check happens there
    router.push(`/album/${trimmedCode}`)
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Back Link */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to home</span>
        </Link>

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
            <Camera className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-3xl font-light tracking-tight text-foreground">
            Join Album
          </h1>
          <p className="mt-2 text-muted-foreground font-light">
            Enter the album code shared with you
          </p>
        </div>

        {/* Form Card */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-medium">Enter Album Code</CardTitle>
            <CardDescription>
              The host should have shared a 6-character code with you
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Input
                  type="text"
                  placeholder="e.g. ABC123"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  maxLength={6}
                  className="text-center text-2xl tracking-widest uppercase h-14 font-mono"
                  autoComplete="off"
                  autoFocus
                />
                {error && (
                  <p className="text-sm text-destructive text-center">{error}</p>
                )}
              </div>

              <Button 
                type="submit" 
                className="w-full h-12"
                disabled={loading || code.length < 6}
              >
                {loading ? "Finding album..." : "Join Album"}
              </Button>
            </form>

            {/* QR Code Option */}
            <div className="mt-6 pt-6 border-t border-border">
              <div className="flex items-center gap-3 text-muted-foreground">
                <QrCode className="w-5 h-5" />
                <p className="text-sm">
                  You can also scan a QR code if the host shared one with you
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sign Up Prompt */}
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Want to create your own album?{" "}
          <Link href="/auth/sign-up" className="text-primary hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  )
}
