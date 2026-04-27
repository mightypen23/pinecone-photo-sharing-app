import Link from "next/link"
import { Camera, Mail, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function SignUpSuccessPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
            <Camera className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-3xl font-light tracking-tight text-foreground">
            Check Your Email
          </h1>
        </div>

        {/* Success Card */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="pb-4 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-xl font-medium">Almost there!</CardTitle>
            <CardDescription className="text-base">
              {"We've sent you an email with a confirmation link. Please check your inbox and click the link to activate your account."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-lg bg-muted/50 text-sm text-muted-foreground">
              <p>{"If you don't see the email, check your spam folder. The link will expire in 24 hours."}</p>
            </div>

            <Button asChild variant="outline" className="w-full">
              <Link href="/auth/login">
                <span>Go to Sign In</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
