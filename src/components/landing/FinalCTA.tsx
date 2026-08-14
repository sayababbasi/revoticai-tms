import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCTA({ hasSession }: { hasSession: boolean }) {
  return (
    <section className="py-32 bg-[#FAFAF9] relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-100/50 via-[#FAFAF9] to-[#FAFAF9] -z-10" />
      
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-5xl md:text-7xl font-extrabold text-[#1B0C4D] tracking-tight mb-8 leading-[1.1]">
          Your team's work deserves one place.
        </h2>
        <p className="text-xl md:text-2xl text-stone-500 mb-12 max-w-2xl mx-auto font-medium">
          Plan projects. Manage teams. Stay connected.
        </p>

        <Link 
          href={hasSession ? "/dashboard" : "/login"}
          className="inline-flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-5 rounded-full text-lg font-bold shadow-xl shadow-indigo-600/20 transition-all hover:-translate-y-1 active:scale-95"
        >
          <span>{hasSession ? "Go to Dashboard" : "Get Started Now"}</span>
          <ArrowRight className="h-6 w-6" />
        </Link>
      </div>
    </section>
  );
}
