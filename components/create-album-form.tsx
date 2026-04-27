"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Camera, ArrowLeft, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
      // If code collision, try again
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
    <div className="w-full max-w-md">
      {/* Back Link */}
      <Link 
        href="/dashboard" 
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to dashboard</span>
      </Link>

      {/* Logo */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-5">
          <Sparkles className="w-7 h-7 text-primary" />
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-normal tracking-tight text-foreground text-balance">
          Create Album
        </h1>
        <p className="mt-3 text-muted-foreground text-base leading-relaxed">
          Set up a shared album for your event
        </p>
      </div>

      {/* Form Card */}
      <Card className="border-border/50 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="font-serif text-xl font-normal">Album Details</CardTitle>
          <CardDescription className="text-sm leading-relaxed">
            Give your album a name and optional description
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <FieldGroup className="gap-5">
              <Field>
                <FieldLabel htmlFor="name" className="text-sm font-medium text-foreground">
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
                  className="h-11"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="description" className="text-sm font-medium text-foreground">
                  Description <span className="font-normal text-muted-foreground">(optional)</span>
                </FieldLabel>
                <Textarea
                  id="description"
                  placeholder="Share any details about the event..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  maxLength={500}
                  rows={3}
                  className="resize-none"
                />
              </Field>
            </FieldGroup>

            {error && (
              <p className="text-sm text-destructive text-center">{error}</p>
            )}

            <Button 
              type="submit" 
              className="w-full h-12 text-base font-medium mt-2"
              disabled={loading || !name.trim()}
            >
              {loading ? "Creating album..." : "Create Album"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
