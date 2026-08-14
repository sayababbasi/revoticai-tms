import Link from "next/link";
import { Check } from "lucide-react";

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-[#FAFAF9]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1B0C4D] tracking-tight mb-4">
            Simple plans for growing teams.
          </h2>
          <p className="text-lg text-stone-500">
            Start organizing your organization today. Simple, predictable pricing with no hidden limits.
          </p>
        </div>

        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-stone-200 text-center">
          <h3 className="text-2xl font-bold text-stone-900 mb-2">Organization Workspace</h3>
          <p className="text-stone-500 mb-8">Everything you need to manage your entire team's work.</p>
          
          <ul className="space-y-4 mb-10 text-left">
            {[
              "Unlimited Projects & Tasks",
              "Unlimited Team Members",
              "Real-time Team Chat",
              "Role-based Access Control",
              "Organization Dashboard"
            ].map((feature, i) => (
              <li key={i} className="flex items-center space-x-3 text-stone-700">
                <Check className="h-5 w-5 text-indigo-600 shrink-0" />
                <span className="font-medium">{feature}</span>
              </li>
            ))}
          </ul>

          <Link 
            href="/login" 
            className="block w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            Contact us for access
          </Link>
          <p className="mt-4 text-xs text-stone-400">
            Custom enterprise solutions available upon request.
          </p>
        </div>
      </div>
    </section>
  );
}
