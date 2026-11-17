"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Loader2, Eye, EyeOff, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PineconeLogo } from "@/components/pinecone-logo"
import { createClient } from "@/lib/supabase/client"

export default function SignUpPage() {
  const [displayName, setDisplayName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)

    const supabase = createClient()
    const { error: signUpError } = await supabase.auth.signUp({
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

    if (signUpError) {
      setError(signUpError.message)
      setLoading(false)
      return
    }

    router.push("/auth/sign-up-success")
  }

  return (
    <main className="min-h-screen flex bg-[#faf9f5]">
      {/* Left Column: Form */}
      <section className="w-full lg:w-1/2 flex flex-col justify-between p-6 sm:p-12 lg:p-16">
        <div>
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-xs font-mono uppercase font-semibold text-[#6e675e] hover:text-[#141414] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>

        <div className="max-w-sm w-full mx-auto my-auto py-8">
          <div className="text-center mb-8">
            <PineconeLogo size="md" className="mx-auto mb-4" />
            <h1 className="font-serif text-3xl font-medium tracking-tight text-[#141414]">
              Create an Account
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-[#6e675e]">
              Set up your host account to start creating shared event vaults and printable invitations.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="displayName" className="text-xs font-mono uppercase tracking-wider text-[#6e675e] font-semibold block mb-1.5">
                Your Name or Host Title
              </label>
              <Input
                id="displayName"
                type="text"
                placeholder="e.g. Maya Lin"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
                disabled={loading}
                className="h-12 rounded-xl border-[#e5dfd3] bg-[#faf9f5] focus:bg-white focus:border-[#f95c4b] text-sm text-[#141414]"
              />
            </div>

            <div>
              <label htmlFor="email" className="text-xs font-mono uppercase tracking-wider text-[#6e675e] font-semibold block mb-1.5">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                placeholder="maya@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                className="h-12 rounded-xl border-[#e5dfd3] bg-[#faf9f5] focus:bg-white focus:border-[#f95c4b] text-sm text-[#141414]"
              />
            </div>

            <div>
              <label htmlFor="password" className="text-xs font-mono uppercase tracking-wider text-[#6e675e] font-semibold block mb-1.5">
                Password
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  disabled={loading}
                  className="h-12 pr-10 rounded-xl border-[#e5dfd3] bg-[#faf9f5] focus:bg-white focus:border-[#f95c4b] text-sm text-[#141414]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6e675e] hover:text-[#141414]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4 text-[#f95c4b]" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 p-3 rounded-xl">
                {error}
              </p>
            )}

            <Button 
              type="submit" 
              disabled={loading} 
              className="w-full h-12 bg-[#f95c4b] hover:bg-[#e54b3a] text-white rounded-xl text-sm font-semibold shadow-xs hover:shadow-md transition-all mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating Account...
                </>
              ) : (
                "Create Host Account"
              )}
            </Button>

            <div className="text-center text-xs text-[#6e675e] pt-2">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-[#f95c4b] font-semibold hover:underline underline-offset-2">
                Sign In
              </Link>
            </div>
          </form>
        </div>

        <div className="text-center text-[11px] text-[#8a847b] font-mono">
          pinecone • collective memory vaults
        </div>
      </section>

      {/* Right Column: Editorial Hero */}
      <section className="hidden lg:flex lg:w-1/2 bg-[#000000] text-white p-16 flex-col justify-between relative overflow-hidden">
        {/* Subtle radial glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#f95c4b]/20 to-transparent rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-widest text-[#f95c4b]">
            Effortless Collective Albums
          </span>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-mono text-white">
            <ShieldCheck className="w-3.5 h-3.5 text-[#f95c4b]" />
            <span>Private &amp; Unindexed</span>
          </div>
        </div>

        <div className="relative z-10 max-w-md my-auto">
          <blockquote className="font-serif text-3xl font-medium leading-snug text-[#faf9f5]">
            &ldquo;Every angle captured. No apps to download. Pristine uncompressed memories.&rdquo;
          </blockquote>
          <div className="mt-6 flex items-center gap-3">
            <div className="w-8 h-0.5 bg-[#f95c4b]" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#e5dfd3]">
              Set up in 10 seconds
            </span>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-white/50 font-mono">
          <span>Printable Invitation Cards</span>
          <span>Full-Resolution Photo Vault</span>
        </div>
      </section>
    </main>
  )
}
