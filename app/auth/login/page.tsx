"use client"

import { Suspense, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Camera, ArrowLeft, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { createClient } from "@/lib/supabase/client"

function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const next = searchParams.get("next") || "/dashboard"

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    router.push(next)
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <FieldGroup className="gap-5">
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
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            className="h-12 border-2 border-border bg-background focus:border-primary"
          />
        </Field>
      </FieldGroup>

      {error && (
        <p className="text-sm text-destructive text-center py-2 bg-destructive/5 border border-destructive/20 rounded">{error}</p>
      )}

      <Button 
        type="submit" 
        className="w-full h-12 uppercase tracking-widest text-xs font-medium bg-gradient-to-r from-[var(--coral)] to-[var(--rose)] hover:opacity-90 border-0"
        disabled={loading}
      >
        {loading ? "Signing in..." : "Sign In"}
      </Button>
    </form>
  )
}

export default function LoginPage() {
  return (
    <main className="min-h-screen flex flex-col lg:flex-row bg-background relative">
      {/* LEFT SIDE — Form (narrower) */}
      <section className="lg:basis-[40%] lg:flex-grow-0 lg:flex-shrink-0 flex-1 flex flex-col justify-center px-6 py-12 lg:px-14 lg:py-20 relative">
        {/* Subtle confetti accent on form side */}
        <div className="absolute inset-0 confetti-bg opacity-15 pointer-events-none" />
        
        <div className="w-full max-w-md mx-auto relative z-10">
          {/* Back Link */}
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-10 transition-colors text-sm uppercase tracking-wide"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to home</span>
          </Link>

          {/* Header */}
          <div className="mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[var(--coral)] to-[var(--goldenrod)] mb-6 shadow-md">
              <Camera className="w-7 h-7 text-white" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-foreground italic">
              Welcome Back
            </h1>
            <div className="flex items-center gap-2 mt-3">
              <span className="w-6 h-1 rounded-full bg-[var(--coral)]" />
              <span className="w-6 h-1 rounded-full bg-[var(--goldenrod)]" />
              <span className="w-6 h-1 rounded-full bg-[var(--teal)]" />
            </div>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Sign in to access your albums and continue collecting memories.
            </p>
          </div>

          {/* Form */}
          <Suspense fallback={<div className="h-48 flex items-center justify-center text-muted-foreground">Loading...</div>}>
            <LoginForm />
          </Suspense>

          {/* Sign Up Prompt */}
          <p className="mt-8 text-center text-sm text-muted-foreground">
            {"Don't have an account? "}
            <Link href="/auth/sign-up" className="text-[var(--coral)] hover:underline underline-offset-4 font-semibold">
              Sign up
            </Link>
          </p>
        </div>
      </section>

      {/* RIGHT SIDE — Image with gradient mask (wider, dominant) */}
      <section className="hidden lg:block lg:basis-[60%] lg:flex-grow-0 lg:flex-shrink-0 relative overflow-hidden">
        {/* Background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/images/login-bg.jpg)' }}
        />
        {/* Gradient color mask */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--coral)]/40 via-[var(--rose)]/30 to-[var(--teal)]/40" />
        {/* Wider, softer fade-to-form blend on the left edge */}
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-background via-background/40 to-transparent" />

        {/* Quote overlay */}
        <div className="absolute inset-0 flex items-end p-12 z-10">
          <div className="bg-card/90 backdrop-blur-sm border-2 border-border p-6 polaroid-shadow rounded-lg max-w-sm" style={{ transform: 'rotate(-1.5deg)' }}>
            <Sparkles className="w-5 h-5 text-[var(--goldenrod)] mb-3" />
            <p className="font-serif text-lg italic text-foreground leading-relaxed">
              {"\"Every gathering is a story waiting to be remembered.\""}
            </p>
            <div className="flex items-center gap-2 mt-4">
              <span className="w-4 h-1 rounded-full bg-[var(--coral)]" />
              <span className="w-4 h-1 rounded-full bg-[var(--goldenrod)]" />
              <span className="w-4 h-1 rounded-full bg-[var(--teal)]" />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
