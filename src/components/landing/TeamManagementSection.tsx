import { Users, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export function TeamManagementSection() {
  const getAvatarUrl = (seed: string) => `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=e0e7ff`;

  return (
    <section id="teams" className="py-24 bg-[#FAFAF9] overflow-hidden border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center flex-col-reverse lg:flex-row-reverse">
          
          {/* Visual UI Mockup */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute inset-0 bg-emerald-500/5 rounded-3xl transform -rotate-3 scale-105 -z-10" />
            
            <div className="bg-white border border-stone-200 rounded-2xl shadow-xl p-6 relative">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-stone-900">Organization Teams</h3>
                <div className="h-8 w-24 bg-emerald-600 rounded-full"></div>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {/* Team Card Mockup 1 */}
                <div className="bg-[#FAFAF9] border border-stone-200 rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="font-bold text-stone-900 text-lg mb-1">Development Team</div>
                      <div className="text-sm text-stone-500 font-medium">8 Members</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-stone-200">
                    <div className="flex -space-x-2">
                      {["Ali", "Sara", "John", "Doe"].map((name, i) => (
                        <div key={i} className="h-9 w-9 rounded-full border-2 border-[#FAFAF9] bg-stone-100 shrink-0">
                          <Image 
                            src={getAvatarUrl(name)} 
                            alt={name} 
                            width={36} 
                            height={36} 
                            className="rounded-full object-cover" 
                            unoptimized
                          />
                        </div>
                      ))}
                      <div className="h-9 w-9 rounded-full border-2 border-[#FAFAF9] bg-stone-100 flex items-center justify-center text-xs font-bold text-stone-500 z-10 shrink-0">
                        +4
                      </div>
                    </div>
                    <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors">
                      View Team
                    </button>
                  </div>
                </div>

                {/* Team Card Mockup 2 */}
                <div className="bg-[#FAFAF9] border border-stone-200 rounded-xl p-5 shadow-sm opacity-70">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="font-bold text-stone-900 text-lg mb-1">Design Team</div>
                      <div className="text-sm text-stone-500 font-medium">5 Members</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-stone-200">
                    <div className="flex -space-x-2">
                      {["Mike", "Anna", "Lisa"].map((name, i) => (
                        <div key={i} className="h-9 w-9 rounded-full border-2 border-[#FAFAF9] bg-stone-100 shrink-0">
                          <Image 
                            src={getAvatarUrl(name)} 
                            alt={name} 
                            width={36} 
                            height={36} 
                            className="rounded-full object-cover" 
                            unoptimized
                          />
                        </div>
                      ))}
                      <div className="h-9 w-9 rounded-full border-2 border-[#FAFAF9] bg-stone-100 flex items-center justify-center text-xs font-bold text-stone-500 z-10 shrink-0">
                        +2
                      </div>
                    </div>
                    <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors">
                      View Team
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="max-w-xl order-1 lg:order-2 lg:pl-10">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full mb-6">
              <Users className="h-4 w-4 text-emerald-600" />
              <span className="text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
                Team Management
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1B0C4D] tracking-tight mb-6 leading-tight">
              Know who's doing what.
            </h2>
            <p className="text-lg text-stone-500 mb-8 leading-relaxed">
              Organize people into teams, manage responsibilities, and give everyone a clear view of the work that matters. No more guessing who is working on which project.
            </p>
            
            <ul className="space-y-4">
              {[
                "Group members into logical departments",
                "Assign teams directly to active projects",
                "Visualize workload across the organization"
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-stone-700 font-medium">
                  <div className="h-6 w-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
