"use client"

import { Suspense, useState } from "react"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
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
            disabled={loading}
            className="border-border"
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
            disabled={loading}
            className="border-border"
          />
        </Field>
      </FieldGroup>

      {error && <p className="text-destructive text-sm">{error}</p>}

      <Button type="submit" disabled={loading} className="w-full bg-[var(--teal)] hover:bg-[var(--teal-dark)] text-white uppercase tracking-widest text-xs font-semibold h-11">
        {loading ? "Signing in..." : "Sign In"}
      </Button>

      <div className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link href="/auth/sign-up" className="text-[var(--teal)] hover:underline underline-offset-2 font-medium">
          Create one
        </Link>
      </div>
    </form>
  )
}

export default function LoginPage() {
  return (
    <main className="min-h-screen flex bg-background relative overflow-hidden">
      {/* LEFT SIDE — Form */}
      <section className="lg:basis-[40%] lg:flex-grow-0 lg:flex-shrink-0 flex-1 flex flex-col justify-center px-6 py-12 lg:px-14 lg:py-20 relative z-10">
        <div className="max-w-sm mx-auto w-full">
          {/* Back button and logo */}
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-[var(--teal)] hover:underline underline-offset-2 text-sm font-medium mb-12"
          >
            <ArrowLeft className="w-4 h-4" />
            BACK TO HOME
          </Link>

          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Image 
              src="/images/logo-placeholder.png" 
              alt="Pinecone" 
              width={120} 
              height={120}
            />
          </div>

          <div className="text-center mb-8">
            <h1 className="font-serif text-3xl font-medium text-foreground mb-2">
              Welcome Back
            </h1>
            <p className="text-muted-foreground text-sm">
              Sign in to access your albums and continue collecting memories.
            </p>
          </div>

          <Suspense fallback={<div>Loading...</div>}>
            <LoginForm />
          </Suspense>
        </div>
      </section>

      {/* RIGHT SIDE — Decorative (optional on small screens) */}
      <section className="hidden lg:block lg:basis-[60%] lg:flex-grow-0 lg:flex-shrink-0 bg-gradient-to-br from-[var(--teal)]/5 via-[var(--sage)]/5 to-[var(--tan)]/5 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-[var(--teal)]/10 blur-3xl" />
        <div className="absolute bottom-40 left-20 w-80 h-80 rounded-full bg-[var(--sage)]/10 blur-3xl" />
        
        <div className="h-full flex flex-col items-center justify-center px-8 text-center relative z-10">
          <blockquote className="max-w-md">
            <p className="font-serif text-xl text-foreground/80 mb-4 italic">
              &ldquo;Every gathering is a story waiting to be remembered.&rdquo;
            </p>
            <div className="flex justify-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[var(--teal)]" />
              <span className="w-2 h-2 rounded-full bg-[var(--sage)]" />
              <span className="w-2 h-2 rounded-full bg-[var(--tan)]" />
            </div>
          </blockquote>
        </div>
      </section>
    </main>
  )
}
