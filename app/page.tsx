import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      
      {/* Container */}
      <div className="max-w-3xl w-full text-center space-y-10">

        {/* Badge */}
        <div className="flex justify-center">
          <span className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-sm px-4 py-1 rounded-full text-zinc-300">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Auth Flow Module
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Forgot Password <br />
          <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            Implementation Flow
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-zinc-400 max-w-xl mx-auto text-lg">
          Secure authentication flow using Next.js, Prisma, PostgreSQL and modern UX patterns.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">

          <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-5 rounded-xl text-base">
            <Link href="/sign-up">Sign Up</Link>
          </Button>

          <Button className="bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-white px-6 py-5 rounded-xl text-base">
            <Link href="/login">Login</Link>
          </Button>

          <Button className="bg-transparent border border-zinc-700 hover:bg-zinc-900 text-white px-6 py-5 rounded-xl text-base">
            <Link href="/dashboard">Dashboard</Link>
          </Button>

        </div>

        {/* Feature icons row */}
        <div className="flex justify-center gap-10 pt-10 text-zinc-400 text-sm">

          <div className="flex flex-col items-center gap-2">
            <span className="text-purple-500">⚡</span>
            <span>Secure Tokens</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="text-purple-500">🔒</span>
            <span>Encrypted Reset</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="text-purple-500">🤝</span>
            <span>User Trust</span>
          </div>

        </div>

      </div>
    </div>
  );
}
