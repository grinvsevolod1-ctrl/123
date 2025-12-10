import { SignInForm } from "@/components/sign-in-form"

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[150px] pointer-events-none" />

      {/* Background */}
      <div className="absolute inset-0 bg-[#0a1929] -z-10" />

      <main className="flex-1 flex items-center justify-center p-4 min-h-screen">
        <SignInForm />
      </main>
    </div>
  )
}
