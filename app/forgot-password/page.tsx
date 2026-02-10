"use client"
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useState } from "react";

function ForgotPassword() {
  const [ email , setEmail ] = useState("");
  const [ success , setSuccess ] = useState("");
  const [ error , setError ] = useState(false);
  const [ loading , setLoading ] = useState(false);

  const handleSubmit = (e : React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // fake async
    setTimeout(() => {
      setLoading(false);
      setSuccess("Password reset link sent to your email.");
      // setError(true) // test error state
    }, 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">

      <Card className="w-full max-w-md bg-zinc-900 text-white border border-zinc-800 shadow-xl rounded-2xl">

        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-2xl font-bold">
            Forgot Password
          </CardTitle>

          <CardDescription className="text-zinc-400">
            Enter your email to receive a password reset link
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div className="space-y-1">
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-purple-500 focus:ring-purple-500"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 p-2 rounded-md">
                Failed to send reset link. Try again.
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="text-sm text-green-400 bg-green-500/10 border border-green-500/20 p-2 rounded-md">
                {success}
              </div>
            )}

            {/* Primary Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-5 rounded-xl text-base font-medium disabled:opacity-50"
            >
              { loading ? "Sending..." : "Send Reset Link" }
            </Button>

            {/* Secondary Action */}
            <Link
              href="/login"
              className="block text-center text-sm text-zinc-400 hover:text-white transition"
            >
              ← Back to Login
            </Link>

          </form>
        </CardContent>

        <CardFooter className="text-center text-xs text-zinc-500">
          Secure password recovery system
        </CardFooter>

      </Card>
    </div>
  )
}

export default ForgotPassword;
