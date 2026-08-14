"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FAQ() {
  const faqs = [
    {
      q: "What is Revotic TMS?",
      a: "Revotic TMS is a comprehensive SaaS platform designed to bring your organization's project management, team coordination, and communication into a single, unified workspace."
    },
    {
      q: "Who is Revotic TMS for?",
      a: "Revotic TMS is built for startups, agencies, remote teams, and growing enterprises that need a better way to organize their work and keep everyone aligned without using disjointed tools."
    },
    {
      q: "Can I manage multiple projects?",
      a: "Yes. Revotic TMS allows you to create and oversee an unlimited number of projects concurrently, track their progress, and view them all from your main dashboard."
    },
    {
      q: "Can I create teams?",
      a: "Absolutely. You can group your organization's members into logical departments or project teams, making it easy to assign responsibilities."
    },
    {
      q: "Does Revotic TMS include team chat?",
      a: "Yes! Revotic TMS features a fully integrated real-time Team Chat module. You can chat directly with team members or within specific group channels without leaving the platform."
    },
    {
      q: "Is Revotic TMS suitable for small teams?",
      a: "Yes, our tools are flexible enough to be used by small agencies of 5 people, all the way up to organizations with hundreds of employees."
    }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white border-t border-stone-100">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1B0C4D] tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`border border-stone-200 rounded-2xl overflow-hidden transition-all ${openIdx === idx ? 'bg-stone-50 shadow-sm' : 'bg-white'}`}
            >
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-bold text-stone-900 pr-4">{faq.q}</span>
                <ChevronDown className={`h-5 w-5 text-stone-400 transition-transform ${openIdx === idx ? 'rotate-180' : ''}`} />
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIdx === idx ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-stone-500 leading-relaxed text-sm md:text-base">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
