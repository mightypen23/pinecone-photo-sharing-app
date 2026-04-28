"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Camera, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { createClient } from "@/lib/supabase/client"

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
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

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

    const code = generateAlbumCode()

    const { data, error: insertError } = await supabase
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
        handleSubmit(e)
        return
      }
      setError(insertError.message)
      setLoading(false)
      return
    }

    router.push(`/album/${code}/share`)
  }

  return (
    <div className="w-full max-w-lg relative">
      {/* Subtle texture */}
      <div className="fixed inset-0 retro-texture pointer-events-none" />
      
      {/* Back Link */}
      <Link 
        href="/dashboard" 
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors text-sm uppercase tracking-wide"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to dashboard</span>
      </Link>

      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-20 h-20 border-2 border-primary/30 bg-card mb-6 polaroid-shadow" style={{ transform: 'rotate(-2deg)' }}>
          <Camera className="w-9 h-9 text-primary" />
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-foreground italic">
          Create Album
        </h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Set up a shared album for your special event
        </p>
      </div>

      {/* Form Card - Polaroid Style */}
      <div className="bg-card border-2 border-border p-8 polaroid-shadow" style={{ transform: 'rotate(0.5deg)' }}>
        <div className="mb-6 pb-6 border-b border-border">
          <h2 className="font-serif text-xl font-medium text-foreground italic">Album Details</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Give your album a name and optional description
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <FieldGroup className="gap-6">
            <Field>
              <FieldLabel htmlFor="name" className="text-sm font-medium text-foreground uppercase tracking-wide">
                Album Name
              </FieldLabel>
              <Input
                id="name"
                type="text"
                placeholder="e.g. Sarah & John's Wedding"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={100}
                className="h-12 border-2 border-border bg-background focus:border-primary"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="description" className="text-sm font-medium text-foreground uppercase tracking-wide">
                Description <span className="font-normal text-muted-foreground normal-case">(optional)</span>
              </FieldLabel>
              <Textarea
                id="description"
                placeholder="Share any details about the event..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={500}
                rows={3}
                className="resize-none border-2 border-border bg-background focus:border-primary"
              />
            </Field>
          </FieldGroup>

          {error && (
            <p className="text-sm text-destructive text-center py-2 bg-destructive/5 border border-destructive/20">{error}</p>
          )}

          <Button 
            type="submit" 
            className="w-full h-12 text-sm font-medium uppercase tracking-widest mt-4"
            disabled={loading || !name.trim()}
          >
            {loading ? "Creating..." : "Create Album"}
          </Button>
        </form>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute -top-4 -right-4 w-12 h-12 bg-accent/20 border border-accent/30 -z-10" style={{ transform: 'rotate(12deg)' }} />
      <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-primary/10 border border-primary/20 -z-10" style={{ transform: 'rotate(-8deg)' }} />
    </div>
  )
}
