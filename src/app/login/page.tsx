"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Lock,
  Mail,
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle2,
  Users,
  MessageSquare,
  Briefcase,
  ShieldCheck
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/logo.png";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Authentication failed.");
      }

      router.push(from);
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleSocialClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setError("Social login is currently not configured.");
  };

  return (
    <div className="w-full max-w-[460px]">
      {/* Login Card */}
      <div className="rounded-[24px] border border-stone-100 bg-white px-10 py-12 shadow-[0_8px_40px_rgb(0,0,0,0.04)]">
        
        {/* Login Header */}
        <div className="mb-8 space-y-2 text-center">
          <h1 className="text-[28px] font-bold tracking-tight text-[#111827]">
            Welcome back 👋
          </h1>
          <p className="text-[15px] font-medium text-[#6B7280]">
            Sign in to your Revotic TMS account
          </p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex items-start space-x-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800"
          >
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
            <span>{error}</span>
          </motion.div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email Input */}
          <div className="space-y-1.5">
            <label className="block text-[13px] font-bold text-[#111827]">
              Email address
            </label>
            <div className="relative group">
              <Mail className="absolute left-4 top-[14px] h-[18px] w-[18px] text-[#9CA3AF] transition-colors group-focus-within:text-[#5046E5]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full rounded-[10px] border border-[#E5E7EB] bg-white pl-[42px] pr-4 py-3 text-[14px] font-medium text-[#111827] placeholder-[#9CA3AF] outline-none transition-all focus:border-[#5046E5] focus:ring-1 focus:ring-[#5046E5]"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-[13px] font-bold text-[#111827]">
                Password
              </label>
              <Link href="#" onClick={(e) => e.preventDefault()} className="text-[13px] font-bold text-[#5046E5] hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-[14px] h-[18px] w-[18px] text-[#9CA3AF] transition-colors group-focus-within:text-[#5046E5]" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full rounded-[10px] border border-[#E5E7EB] bg-white pl-[42px] pr-12 py-3 text-[14px] font-medium text-[#111827] placeholder-[#9CA3AF] outline-none transition-all focus:border-[#5046E5] focus:ring-1 focus:ring-[#5046E5]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-[14px] text-[#9CA3AF] hover:text-[#4B5563] transition-colors"
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center space-x-2 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="peer h-4 w-4 appearance-none rounded-[4px] border border-[#D1D5DB] bg-white checked:border-[#5046E5] checked:bg-[#5046E5] outline-none transition-all cursor-pointer"
                />
                <svg className="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 5L4.5 8.5L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-[13px] font-bold text-[#111827]">Remember me</span>
            </label>
            <span className="text-[13px] font-medium text-[#6B7280]">Keep me signed in</span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 flex items-center justify-center space-x-2 rounded-[10px] bg-[#5046E5] py-[14px] text-[15px] font-semibold text-white transition-all hover:bg-[#4338CA] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin text-white/80" />
                <span>Authenticating...</span>
              </>
            ) : (
              <span>Sign in</span>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#E5E7EB]"></div>
          </div>
          <div className="relative flex justify-center text-[13px] font-medium text-[#6B7280]">
            <span className="bg-white px-4">or continue with</span>
          </div>
        </div>

        {/* Social Logins */}
        <div className="grid grid-cols-3 gap-3">
          <button onClick={handleSocialClick} className="flex items-center justify-center space-x-2 rounded-[10px] border border-[#E5E7EB] bg-white py-2.5 hover:bg-gray-50 transition-colors">
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="text-[14px] font-semibold text-[#111827]">Google</span>
          </button>
          <button onClick={handleSocialClick} className="flex items-center justify-center space-x-2 rounded-[10px] border border-[#E5E7EB] bg-white py-2.5 hover:bg-gray-50 transition-colors">
            <svg className="h-5 w-5" viewBox="0 0 21 21">
              <path fill="#f25022" d="M1 1h9v9H1z"/>
              <path fill="#00a4ef" d="M1 11h9v9H1z"/>
              <path fill="#7fba00" d="M11 1h9v9h-9z"/>
              <path fill="#ffb900" d="M11 11h9v9h-9z"/>
            </svg>
            <span className="text-[14px] font-semibold text-[#111827]">Microsoft</span>
          </button>
          <button onClick={handleSocialClick} className="flex items-center justify-center space-x-2 rounded-[10px] border border-[#E5E7EB] bg-white py-2.5 hover:bg-gray-50 transition-colors">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
            </svg>
            <span className="text-[14px] font-semibold text-[#111827]">GitHub</span>
          </button>
        </div>

        {/* Sign Up Link */}
        <div className="mt-8 text-center text-[14px] font-medium text-[#6B7280]">
          Don't have an account? <Link href="#" onClick={(e) => e.preventDefault()} className="font-bold text-[#5046E5] hover:underline">Sign up</Link>
        </div>
      </div>
      
      <div className="mt-8 flex justify-center items-center space-x-1.5 text-[12px] font-medium text-[#6B7280]">
        <ShieldCheck className="h-4 w-4" />
        <span>Your data is secure with enterprise-grade encryption.</span>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full bg-white font-sans selection:bg-[#5046E5]/20 selection:text-[#5046E5]">
      {/* LEFT PANEL - BRAND & PRODUCT */}
      <div className="hidden lg:flex lg:w-[45%] flex-col relative overflow-hidden bg-[#FAFAFC]">
        {/* Soft Decorative Background SVG */}
        <div className="absolute bottom-0 right-0 left-0 top-0 pointer-events-none opacity-40 mix-blend-multiply">
          <div className="absolute top-[20%] right-[-20%] w-[80%] h-[80%] rounded-full bg-gradient-to-br from-[#E0E7FF] to-transparent blur-[80px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-tr from-[#EDE9FE] to-transparent blur-[80px]" />
        </div>

        <div className="relative z-10 py-16 px-12 xl:px-20 flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center mb-16 -ml-2">
            <Image src={logo} alt="Revotic TMS Logo" className="h-[100px] w-auto object-contain object-left" unoptimized />
          </div>

          {/* Headline & Description */}
          <div className="space-y-4 mb-10">
            <h1 className="text-[44px] xl:text-[48px] font-bold leading-[1.15] tracking-tight">
              <span className="text-[#111827] block">Smart Work.</span>
              <span className="text-[#111827] block">Better <span className="text-[#5046E5]">Together.</span></span>
            </h1>
            <p className="text-[16px] text-[#4B5563] leading-relaxed max-w-sm">
              Revotic TMS is a modern workspace for managing projects, teams, tasks, and conversations in one place.
            </p>
          </div>

          {/* Feature List */}
          <div className="space-y-6 max-w-sm relative z-20">
            <div className="flex items-start space-x-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#EDE9FE] text-[#6D28D9]">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div className="pt-1">
                <h3 className="text-[15px] font-bold text-[#111827] leading-tight">Project Management</h3>
                <p className="text-[13px] text-[#6B7280] font-medium mt-1 leading-snug">Plan, track, and deliver projects on time.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F2FE] text-[#0369A1]">
                <Users className="h-5 w-5" />
              </div>
              <div className="pt-1">
                <h3 className="text-[15px] font-bold text-[#111827] leading-tight">Team Management</h3>
                <p className="text-[13px] text-[#6B7280] font-medium mt-1 leading-snug">Organize teams, set roles, and collaborate seamlessly.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#DCFCE7] text-[#15803D]">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div className="pt-1">
                <h3 className="text-[15px] font-bold text-[#111827] leading-tight">Team Chat</h3>
                <p className="text-[13px] text-[#6B7280] font-medium mt-1 leading-snug">Communicate in real-time and keep everyone aligned.</p>
              </div>
            </div>
          </div>
          
          {/* Dashboard Illustration Mockup */}
          <div className="absolute right-[-100px] xl:right-[-40px] bottom-[40px] z-10 w-[460px] xl:w-[500px] select-none pointer-events-none">
            <div className="relative">
              {/* Main Dashboard Window */}
              <div className="relative z-10 rounded-[16px] border border-stone-200/50 bg-white shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] p-4 opacity-95">
                <div className="flex items-center space-x-2 mb-4 px-1">
                  <div className="h-3 w-3 rounded-full bg-red-400"></div>
                  <div className="h-3 w-3 rounded-full bg-amber-400"></div>
                  <div className="h-3 w-3 rounded-full bg-emerald-400"></div>
                </div>
                <div className="flex space-x-4">
                  {/* Sidebar */}
                  <div className="w-[80px] space-y-2">
                    <div className="h-6 w-full rounded-md bg-[#F3F4F6]"></div>
                    <div className="h-6 w-full rounded-md bg-[#F3F4F6]"></div>
                    <div className="h-6 w-full rounded-md bg-[#F3F4F6]"></div>
                  </div>
                  {/* Main content */}
                  <div className="flex-1 space-y-3">
                    <div className="h-4 w-24 rounded-full bg-[#111827] mb-4"></div>
                    <div className="space-y-2">
                      <div className="h-8 w-full rounded-md bg-[#F9FAFB] border border-[#F3F4F6] flex items-center px-3">
                        <div className="h-1.5 w-1/3 rounded-full bg-[#5046E5]"></div>
                      </div>
                      <div className="h-8 w-full rounded-md bg-[#F9FAFB] border border-[#F3F4F6] flex items-center px-3">
                        <div className="h-1.5 w-1/2 rounded-full bg-[#F59E0B]"></div>
                      </div>
                      <div className="h-8 w-full rounded-md bg-[#F9FAFB] border border-[#F3F4F6] flex items-center px-3">
                        <div className="h-1.5 w-1/4 rounded-full bg-[#10B981]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Element 1 - Users */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-12 -left-8 z-20 rounded-xl bg-[#5046E5] shadow-xl p-3"
              >
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-white" />
                  <div className="h-2 w-12 rounded-full bg-white/50"></div>
                </div>
              </motion.div>

              {/* Floating Element 2 - Chat */}
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -right-6 z-20 rounded-xl bg-[#2563EB] shadow-xl p-3 flex items-center justify-center"
              >
                <MessageSquare className="h-6 w-6 text-white" />
              </motion.div>
              
              {/* Floating Element 3 - Mini Toast */}
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-12 -left-12 z-20 rounded-xl bg-white border border-[#E5E7EB] shadow-lg p-3 flex items-center space-x-3 w-40"
              >
                <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-[#5046E5]"></div>
                </div>
                <div className="space-y-1.5">
                  <div className="h-2 w-16 bg-[#D1D5DB] rounded-full"></div>
                  <div className="h-2 w-12 bg-[#E5E7EB] rounded-full"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL - LOGIN FORM */}
      <div className="flex w-full lg:w-[55%] items-center justify-center p-6 sm:p-12 relative bg-white">
        {/* Mobile Logo */}
        <div className="absolute top-6 left-6 lg:hidden flex items-center">
          <Image src={logo} alt="Revotic TMS Logo" className="h-[70px] w-auto object-contain object-left" unoptimized />
        </div>

        <Suspense fallback={<div className="h-96 w-full max-w-[460px] rounded-[24px] border border-stone-100 bg-stone-50/50 animate-pulse" />}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}

