"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Camera, ArrowLeft, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { createClient } from "@/lib/supabase/client"

export default function SignUpPage() {
  const [displayName, setDisplayName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)

    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo:
          process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
          `${window.location.origin}/auth/callback`,
        data: {
          display_name: displayName,
        },
      },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    router.push("/auth/sign-up-success")
  }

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
          <div className="inline-flex items-center justify-center w-20 h-20 border-2 border-primary/30 bg-card mb-6 polaroid-shadow" style={{ transform: 'rotate(-2deg)' }}>
            <Camera className="w-9 h-9 text-primary" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-foreground italic">
            Create Account
          </h1>
          <div className="flex items-center justify-center gap-3 mt-3">
            <span className="w-8 h-px bg-border" />
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="w-8 h-px bg-border" />
          </div>
          <p className="mt-4 text-muted-foreground">
            Start creating and sharing photo albums
          </p>
        </div>

        {/* Form Card - Polaroid Style */}
        <div className="bg-card border-2 border-border p-8 polaroid-shadow relative" style={{ transform: 'rotate(0.5deg)' }}>
          <div className="mb-6 pb-6 border-b border-border">
            <h2 className="font-serif text-xl font-medium text-foreground italic">Sign Up</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Fill in your details to get started
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <FieldGroup className="gap-5">
              <Field>
                <FieldLabel htmlFor="displayName" className="text-sm font-medium text-foreground uppercase tracking-wide">
                  Display Name
                </FieldLabel>
                <Input
                  id="displayName"
                  type="text"
                  placeholder="Your name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  required
                  autoComplete="name"
                  className="h-12 border-2 border-border bg-background focus:border-primary"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="email" className="text-sm font-medium text-foreground uppercase tracking-wide">
                  Email
                </FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="h-12 border-2 border-border bg-background focus:border-primary"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="password" className="text-sm font-medium text-foreground uppercase tracking-wide">
                  Password
                </FieldLabel>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  className="h-12 border-2 border-border bg-background focus:border-primary"
                />
              </Field>
            </FieldGroup>

            {error && (
              <p className="text-sm text-destructive text-center py-2 bg-destructive/5 border border-destructive/20">{error}</p>
            )}

            <Button 
              type="submit" 
              className="w-full h-12 uppercase tracking-widest text-xs font-medium"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}
            </Button>
          </form>
          
          {/* Decorative corner */}
          <div className="absolute -bottom-3 -left-3 w-8 h-8 bg-primary/10 border border-primary/20" style={{ transform: 'rotate(-8deg)' }} />
        </div>

        {/* Sign In Prompt */}
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-primary hover:underline underline-offset-4 font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  )
}
