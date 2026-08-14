import { FolderKanban, CheckCircle2, Clock, AlertCircle } from "lucide-react";

export function ProductivitySection() {
  return (
    <section className="py-24 bg-[#FAFAF9] border-t border-stone-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#1B0C4D] tracking-tight mb-6">
          See the work.<br/>Understand the progress.
        </h2>
        <p className="text-lg text-stone-500 mb-16 max-w-2xl mx-auto">
          Get a bird's-eye view of everything happening across your organization. Never lose track of a deadline again.
        </p>

        {/* Dashboard Cards Replica */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm flex flex-col items-start text-left hover:-translate-y-1 transition-transform">
            <div className="h-10 w-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-4">
              <FolderKanban className="h-5 w-5" />
            </div>
            <div className="text-3xl font-black text-stone-900 mb-1">12</div>
            <div className="text-sm font-semibold text-stone-500">Active Projects</div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm flex flex-col items-start text-left hover:-translate-y-1 transition-transform">
            <div className="h-10 w-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 mb-4">
              <Clock className="h-5 w-5" />
            </div>
            <div className="text-3xl font-black text-stone-900 mb-1">48</div>
            <div className="text-sm font-semibold text-stone-500">Tasks In Progress</div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm flex flex-col items-start text-left hover:-translate-y-1 transition-transform">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-4">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div className="text-3xl font-black text-stone-900 mb-1">156</div>
            <div className="text-sm font-semibold text-stone-500">Completed Tasks</div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm flex flex-col items-start text-left hover:-translate-y-1 transition-transform">
            <div className="h-10 w-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 mb-4">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div className="text-3xl font-black text-stone-900 mb-1">3</div>
            <div className="text-sm font-semibold text-stone-500">Overdue Tasks</div>
          </div>
        </div>

        <p className="mt-8 text-[11px] text-stone-400 font-medium uppercase tracking-widest">
          Example Dashboard Metrics UI
        </p>
      </div>
    </section>
  );
}
