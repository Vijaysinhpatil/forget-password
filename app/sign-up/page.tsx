"use client"
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label";
import Link from "next/link";
import React, { useEffect, useState } from "react"

export default function Signup() {

  const [name , setName ] = useState("");
  const [email , setEmail ] = useState("")
  const [confirmPassword , setConfirmpassword] = useState("")
  const [ password , setPassword] = useState("")
  const [ error , setError ] = useState("")
  const [ loading , setLoading ] = useState(true)

  // loading Logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500);
    return () => clearTimeout(timer)
  },[]) 

  if(loading){
    return(
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="animate-pulse text-zinc-400">Loading authentication module...</div>
      </div>
    )
  }

  const handleSubmit = (e : React.FormEvent) => {
    e.preventDefault();
    setError("");

    if(password != confirmPassword){
        setEmail("Password Do not Match");
        return
    }

    if(password.length < 8){
        setError("Password must be at least 8 characters..")
    }
    setLoading(true);

    // fake async
    setTimeout(() => {
      setLoading(false)
      // setError("Email already exists") // test error UI
    }, 1500)
  }

  return(
    <div className="min-h-screen flex items-center justify-center bg-black px-4">

      <Card className="w-full max-w-md bg-zinc-900 text-white border border-zinc-800 shadow-xl rounded-2xl">

        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-2xl font-bold">
            Create Account
          </CardTitle>

          <CardDescription className="text-zinc-400">
            Join the platform and start learning
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name */}
            <div className="space-y-1">
              <Label htmlFor="name" className="text-zinc-300">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-purple-500 focus:ring-purple-500"
              />
            </div>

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

            {/* Confirm Password */}
            <div className="space-y-1">
              <Label htmlFor="confirmpassword" className="text-zinc-300">Confirm Password</Label>
              <Input
                id="confirmpassword"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmpassword(e.target.value)}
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
              { loading ? "Creating Account..." : "Sign Up" }
            </Button>

          </form>
        </CardContent>

        <CardFooter className="flex flex-col gap-2 text-center text-sm text-zinc-400">
          <p>
            Already have an account?{" "}
            <Link href="/login" className="text-purple-500 hover:underline">
              Login
            </Link>
          </p>
        </CardFooter>

      </Card>
    </div>
  )
}
