import Link from "next/link"
import { AlertCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PineconeLogo } from "@/components/pinecone-logo"

export default function AuthErrorPage() {
  return (
    <main className="min-h-screen bg-[#faf9f5] flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <PineconeLogo size="md" className="mx-auto mb-4" />
          <h1 className="font-serif text-3xl font-medium tracking-tight text-[#141414]">
            Authentication Error
          </h1>
        </div>

        <div className="bg-white rounded-3xl border border-[#e5dfd3] shadow-xl p-8 sm:p-10 text-center">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center mb-6">
            <AlertCircle className="w-8 h-8 text-[#e03828]" />
          </div>

          <h2 className="font-serif text-2xl font-medium text-[#141414] mb-2">
            Something went wrong
          </h2>
          <p className="text-sm text-[#6e675e] leading-relaxed mb-6">
            We were unable to complete the authentication process. The verification link may have expired or is invalid.
          </p>

          <div className="space-y-3">
            <Button asChild className="w-full h-12 bg-[#f95c4b] hover:bg-[#e54b3a] text-white rounded-xl text-sm font-medium shadow-xs hover:shadow-md transition-all">
              <Link href="/auth/login">
                <span>Try Again</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full h-12 border-[#e5dfd3] bg-white text-[#141414] hover:bg-[#f5f1eb] rounded-xl text-sm font-medium">
              <Link href="/">
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
