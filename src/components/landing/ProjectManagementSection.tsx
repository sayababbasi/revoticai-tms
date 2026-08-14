import { Folder, CheckCircle2, Clock } from "lucide-react";

export function ProjectManagementSection() {
  return (
    <section id="product" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="max-w-xl">
            <div className="inline-flex items-center space-x-2 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full mb-6">
              <Folder className="h-4 w-4 text-indigo-600" />
              <span className="text-[11px] font-bold tracking-wider text-indigo-700 uppercase">
                Project Management
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1B0C4D] tracking-tight mb-6 leading-tight">
              Projects stay organized.<br/>
              Your team stays focused.
            </h2>
            <p className="text-lg text-stone-500 mb-8 leading-relaxed">
              Turn complex projects into clear, manageable work. Track progress, assign responsibilities, and keep every deadline visible so nothing falls through the cracks.
            </p>
            
            <ul className="space-y-4">
              {[
                "Create and organize multiple projects",
                "Track real-time completion progress",
                "Assign detailed tasks and due dates"
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-stone-700 font-medium">
                  <div className="h-6 w-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual UI Mockup */}
          <div className="relative">
            {/* Decorative background */}
            <div className="absolute inset-0 bg-indigo-500/5 rounded-3xl transform rotate-3 scale-105 -z-10" />
            <div className="absolute inset-0 bg-purple-500/5 rounded-3xl transform -rotate-2 scale-105 -z-10" />
            
            {/* Actual Mockup container */}
            <div className="bg-[#FAFAF9] border border-stone-200 rounded-2xl shadow-xl p-6 relative">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-stone-900">Projects Overview</h3>
                <div className="h-8 w-24 bg-indigo-600 rounded-full"></div>
              </div>
              
              <div className="space-y-4">
                {/* Project Card Mockup 1 */}
                <div className="bg-white border border-stone-100 rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="font-bold text-stone-900 text-lg mb-1">Revotic TMS Platform Development</div>
                      <div className="text-sm text-stone-500">Internal Product</div>
                    </div>
                    <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2.5 py-1 rounded">In Progress</span>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center text-stone-500 text-sm font-semibold">
                      <Clock className="h-4 w-4 mr-1.5" />
                      <span>Jun 15, 2026</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-bold text-stone-700">75%</span>
                      <div className="w-32 h-2.5 bg-stone-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Card Mockup 2 */}
                <div className="bg-white border border-stone-100 rounded-xl p-5 shadow-sm opacity-70">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="font-bold text-stone-900 text-lg mb-1">Website Redesign</div>
                      <div className="text-sm text-stone-500">Marketing Project</div>
                    </div>
                    <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2.5 py-1 rounded">In Progress</span>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center text-stone-500 text-sm font-semibold">
                      <Clock className="h-4 w-4 mr-1.5" />
                      <span>Jul 03, 2026</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-bold text-stone-700">45%</span>
                      <div className="w-32 h-2.5 bg-stone-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '45%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
