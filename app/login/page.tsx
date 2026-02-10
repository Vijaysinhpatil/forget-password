"use client"
import React, { useEffect, useState } from "react"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function Login() {

  const [ email , setEmail ] = useState("");
  const [ password , setPassword ] = useState("");
  const [ loading , setLoading ] = useState(true);
  const [ error , setError ] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
        setLoading(false)
    }, 2000);
    return () => clearTimeout(timer)
  }, []);

  if(loading){
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="animate-pulse text-zinc-400">Loading authentication module...</div>
      </div>
    )
  }

  const handleSubmit = async(e : React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        // fake delay
        setTimeout(() => {
          setLoading(false)
          // setError("Invalid credentials") // test error state
        }, 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <Card className="w-full max-w-md bg-zinc-900 text-white border border-zinc-800 shadow-xl rounded-2xl">

        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl font-bold text-center">
            Login
          </CardTitle>

          <CardDescription className="text-center text-zinc-400">
            Enter your credentials to access your account
          </CardDescription>        
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div className="space-y-1">
              <Label htmlFor="email" className="text-zinc-300">Email</Label>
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

            {/* Password */}
            <div className="space-y-1">
              <Label htmlFor="password" className="text-zinc-300">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-purple-500 focus:ring-purple-500"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 p-2 rounded-md">
                {error}
              </div>
            )}

            {/* Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-5 rounded-xl text-base font-medium disabled:opacity-50"
            >
              { loading ? "Logging in..." : "Login" }
            </Button>

          </form>
        </CardContent>

        <CardFooter className="flex flex-col gap-2 text-center text-sm text-zinc-400">
            <div>
                <Link
                 href="/forgot-password"
                >
                Forgot Password
                </Link>
            </div>

            <div>
                Don't Have Account?{" "}
                <Link
                 href="/sign-up"
                >
                Sign Up
                </Link>
            </div>
        </CardFooter>

      </Card>
    </div>
  )
}

export default Login
