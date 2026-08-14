import { 
  Home, 
  Folder, 
  Users, 
  Search, 
  Plus, 
  Bell, 
  CheckCircle2, 
  MessageSquare,
  MoreVertical,
  CalendarDays
} from "lucide-react";
import Image from "next/image";

export function ProductPreview() {
  return (
    <section className="relative pb-24 bg-[#FAFAF9] px-6">
      <div className="max-w-[1200px] mx-auto relative">
        
        {/* Glow behind the preview */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-indigo-500/20 blur-[100px] rounded-full -z-10" />

        {/* Browser Frame */}
        <div className="rounded-2xl border border-stone-200/80 bg-white shadow-2xl shadow-indigo-900/10 overflow-hidden flex flex-col transform transition-all duration-700 hover:scale-[1.01]">
          
          {/* macOS window header */}
          <div className="h-12 bg-stone-50 border-b border-stone-100 flex items-center px-4 shrink-0">
            <div className="flex space-x-2">
              <div className="h-3 w-3 rounded-full bg-rose-400" />
              <div className="h-3 w-3 rounded-full bg-amber-400" />
              <div className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <div className="mx-auto flex items-center justify-center bg-white border border-stone-200 rounded-md px-3 py-1 text-[10px] font-medium text-stone-500 shadow-sm w-64">
              <span className="opacity-50 mr-2">🔒</span> app.revotictms.com
            </div>
            <div className="w-10"></div> {/* Spacer */}
          </div>

          {/* App UI Replica */}
          <div className="flex h-[600px] bg-[#FAFAF9] overflow-hidden pointer-events-none select-none">
            
            {/* Sidebar */}
            <div className="w-[200px] bg-[#1B0C4D] border-r border-stone-800 shrink-0 hidden md:flex flex-col">
              <div className="p-5 border-b border-stone-800">
                <div className="h-5 w-24 bg-white/20 rounded"></div>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-center space-x-3 px-3 py-2 bg-indigo-600 rounded-lg text-white">
                  <Home className="h-4 w-4" />
                  <span className="text-xs font-semibold">Dashboard</span>
                </div>
                <div className="flex items-center space-x-3 px-3 py-2 text-stone-400">
                  <Folder className="h-4 w-4" />
                  <span className="text-xs font-medium">Projects</span>
                </div>
                <div className="flex items-center space-x-3 px-3 py-2 text-stone-400">
                  <Users className="h-4 w-4" />
                  <span className="text-xs font-medium">Teams</span>
                </div>
                <div className="flex items-center space-x-3 px-3 py-2 text-stone-400">
                  <MessageSquare className="h-4 w-4" />
                  <span className="text-xs font-medium">Chat</span>
                </div>
              </div>
            </div>

            {/* Main Area */}
            <div className="flex-1 flex flex-col">
              {/* Header */}
              <div className="h-16 bg-white border-b border-stone-200 flex items-center justify-between px-6 shrink-0">
                <div className="flex items-center space-x-2 text-stone-900 font-bold">
                  <Home className="h-4 w-4 text-indigo-600" />
                  <span className="text-sm">Dashboard</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="h-8 w-48 bg-stone-100 rounded-full border border-stone-200"></div>
                  <div className="h-8 w-20 bg-indigo-600 rounded-full"></div>
                  <Bell className="h-5 w-5 text-stone-400" />
                  <div className="h-8 w-8 rounded-full bg-indigo-100 border border-indigo-200"></div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="flex-1 p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="h-6 w-48 bg-stone-200 rounded mb-2"></div>
                    <div className="h-4 w-64 bg-stone-100 rounded"></div>
                  </div>
                  <div className="h-8 w-32 bg-white border border-stone-200 rounded-lg"></div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-28 bg-white border border-stone-100 rounded-xl shadow-sm p-4 flex flex-col justify-between">
                    <div className="h-4 w-20 bg-stone-100 rounded"></div>
                    <div className="h-8 w-12 bg-indigo-100 rounded"></div>
                  </div>
                  <div className="h-28 bg-white border border-stone-100 rounded-xl shadow-sm p-4 flex flex-col justify-between">
                    <div className="h-4 w-20 bg-stone-100 rounded"></div>
                    <div className="h-8 w-12 bg-amber-100 rounded"></div>
                  </div>
                  <div className="h-28 bg-white border border-stone-100 rounded-xl shadow-sm p-4 flex flex-col justify-between">
                    <div className="h-4 w-20 bg-stone-100 rounded"></div>
                    <div className="h-8 w-12 bg-emerald-100 rounded"></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {/* Projects Mock */}
                  <div className="h-48 bg-white border border-stone-100 rounded-xl shadow-sm p-5">
                    <div className="h-5 w-32 bg-stone-200 rounded mb-4"></div>
                    <div className="space-y-3">
                      <div className="h-10 bg-stone-50 rounded-lg border border-stone-100"></div>
                      <div className="h-10 bg-stone-50 rounded-lg border border-stone-100"></div>
                      <div className="h-10 bg-stone-50 rounded-lg border border-stone-100"></div>
                    </div>
                  </div>
                  {/* Teams Mock */}
                  <div className="h-48 bg-white border border-stone-100 rounded-xl shadow-sm p-5">
                    <div className="h-5 w-24 bg-stone-200 rounded mb-4"></div>
                    <div className="flex -space-x-2">
                      <div className="h-10 w-10 rounded-full border-2 border-white bg-indigo-200"></div>
                      <div className="h-10 w-10 rounded-full border-2 border-white bg-emerald-200"></div>
                      <div className="h-10 w-10 rounded-full border-2 border-white bg-amber-200"></div>
                      <div className="h-10 w-10 rounded-full border-2 border-white bg-rose-200"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Chat Sidebar Panel Mock */}
            <div className="w-[260px] bg-white border-l border-stone-200 flex-col shrink-0 hidden lg:flex">
              <div className="p-5 border-b border-stone-100 flex items-center justify-between">
                <div className="h-5 w-24 bg-stone-200 rounded"></div>
                <MoreVertical className="h-4 w-4 text-stone-300" />
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-purple-100 shrink-0"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-20 bg-stone-200 rounded"></div>
                    <div className="h-2 w-full bg-stone-100 rounded"></div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 shrink-0"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-24 bg-stone-200 rounded"></div>
                    <div className="h-2 w-3/4 bg-stone-100 rounded"></div>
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
