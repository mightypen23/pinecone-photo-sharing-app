import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { CreateAlbumForm } from "@/components/create-album-form"

export default async function CreateAlbumPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login?next=/create")
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <CreateAlbumForm />
    </main>
  )
}
