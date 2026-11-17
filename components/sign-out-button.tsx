"use client"

import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

export function SignOutButton() {
  const router = useRouter()

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    toast.success("Signed out safely")
    router.push("/")
    router.refresh()
  }

  return (
    <Button 
      variant="ghost" 
      size="sm" 
      onClick={handleSignOut}
      className="text-xs font-medium text-[#6e675e] hover:text-[#141414] hover:bg-[#e5dfd3]/40 rounded-xl h-8 px-2.5 transition-colors"
      title="Sign out of Pinecone"
    >
      <LogOut className="w-3.5 h-3.5 mr-1.5" />
      <span className="hidden sm:inline">Sign Out</span>
    </Button>
  )
}
