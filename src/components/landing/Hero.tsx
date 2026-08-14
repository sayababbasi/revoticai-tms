import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";

export function Hero({ hasSession }: { hasSession: boolean }) {
  return (
    <section className="relative pt-40 pb-20 md:pt-52 md:pb-32 overflow-hidden bg-[#FAFAF9]">
      
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[800px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/40 via-[#FAFAF9] to-[#FAFAF9] -z-10" />
      <div className="absolute top-20 -left-64 w-[500px] h-[500px] bg-purple-200/20 rounded-full blur-3xl -z-10" />
      <div className="absolute top-40 -right-64 w-[600px] h-[600px] bg-blue-200/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 text-center">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center space-x-2 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full mb-8">
          <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
          <span className="text-[11px] font-bold tracking-wider text-indigo-700 uppercase">
            Project Management for Modern Teams
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-[#1B0C4D] tracking-tight leading-[1.1] mb-8 max-w-4xl mx-auto">
          Plan better.<br/>
          Work together.<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
            Get more done.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-stone-500 mb-10 max-w-2xl mx-auto leading-relaxed">
          Revotic TMS is a modern workspace for managing projects, teams, tasks, and conversations in one place — so your team can spend less time managing work and more time getting it done.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Link 
            href={hasSession ? "/dashboard" : "/login"}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full text-base font-bold shadow-lg shadow-indigo-600/20 transition-all hover:-translate-y-0.5 active:scale-95"
          >
            <span>{hasSession ? "Enter Workspace" : "Get Started Free"}</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link 
            href={hasSession ? "/dashboard" : "/login"}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white hover:bg-stone-50 border-2 border-stone-200 text-stone-700 px-8 py-3.5 rounded-full text-base font-bold transition-colors"
          >
            <PlayCircle className="h-5 w-5 text-stone-400" />
            <span>Explore the Workspace</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
