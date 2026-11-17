import Link from "next/link"
import { Mail, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PineconeLogo } from "@/components/pinecone-logo"

export default function SignUpSuccessPage() {
  return (
    <main className="min-h-screen bg-[#faf9f5] flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <PineconeLogo size="md" className="mx-auto mb-4" />
          <h1 className="font-serif text-3xl font-medium tracking-tight text-[#141414]">
            Check Your Email
          </h1>
        </div>

        <div className="bg-white rounded-3xl border border-[#e5dfd3] shadow-xl p-8 sm:p-10 text-center">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-[#faf9f5] border border-[#e5dfd3] flex items-center justify-center mb-6">
            <Mail className="w-8 h-8 text-[#f95c4b]" />
          </div>
          
          <h2 className="font-serif text-2xl font-medium text-[#141414] mb-2">
            Almost there!
          </h2>
          <p className="text-sm text-[#6e675e] leading-relaxed mb-6">
            We&apos;ve sent an activation link to your email. Click it to verify your account and start hosting your event vaults.
          </p>

          <div className="p-4 rounded-xl bg-[#faf9f5] border border-[#e5dfd3] text-xs text-[#6e675e] mb-6">
            If you don&apos;t see the email, check your spam or promotions folder.
          </div>

          <Button asChild className="w-full h-12 bg-[#f95c4b] hover:bg-[#e54b3a] text-white rounded-xl text-sm font-medium shadow-xs hover:shadow-md transition-all">
            <Link href="/auth/login">
              <span>Go to Sign In</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
