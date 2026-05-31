"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Lock, Eye, EyeOff } from "lucide-react"; 

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false, 
    });

    if (res?.error) {
      setError("Invalid Email or Password");
      setIsLoading(false);
    } else {
      router.push("/dashboard"); 
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 relative overflow-hidden text-white px-4">
      <div className="absolute top-1/4 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-[100px] md:blur-[128px] opacity-40 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 md:w-96 h-64 md:h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[100px] md:blur-[128px] opacity-40"></div>

      <div className="relative z-10 w-full max-w-md p-6 md:p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_20px_rgba(168,85,247,0.3)]">
        <div className="flex flex-col items-center mb-6 md:mb-8">
          <div className="p-3 bg-gradient-to-br from-purple-600 to-blue-500 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.5)] mb-3 md:mb-4">
            <Lock size={24} className="md:w-7 md:h-7 text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-300">
            Cipher Shell
          </h2>
          <p className="text-gray-400 mt-1 md:mt-2 text-xs md:text-sm">Secure your files with AES-256</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-xs md:text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
          <div>
            <label className="block text-xs md:text-sm font-medium text-gray-300 mb-1">Email</label>
            <input
              type="email"
              required
              className="w-full px-3 py-2.5 md:px-4 md:py-3 text-sm md:text-base bg-black/30 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-white"
              placeholder="you@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-xs md:text-sm font-medium text-gray-300 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                className="w-full px-3 py-2.5 md:px-4 md:py-3 text-sm md:text-base bg-black/30 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-white pr-10"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-purple-400 transition-colors"
              >
                {showPassword ? <EyeOff size={16} className="md:w-[18px] md:h-[18px]" /> : <Eye size={16} className="md:w-[18px] md:h-[18px]" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 md:py-3 px-4 mt-2 md:mt-4 text-sm md:text-base bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg font-semibold shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all flex justify-center items-center"
          >
            {isLoading ? "Authenticating..." : "Access Shell"}
          </button>
        </form>

        <div className="mt-5 md:mt-6 text-center text-xs md:text-sm text-gray-400">
          New here? <a href="/signup" className="text-purple-400 hover:text-purple-300 underline">Create an account</a>
        </div>
      </div>
    </div>
  );
}