import { MessageSquare, CheckCircle2, Search, Smile, Paperclip, Send } from "lucide-react";
import Image from "next/image";

export function TeamChatSection() {
  const getAvatarUrl = (seed: string) => `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=e0e7ff`;

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="max-w-xl">
            <div className="inline-flex items-center space-x-2 bg-purple-50 border border-purple-100 px-3 py-1 rounded-full mb-6">
              <MessageSquare className="h-4 w-4 text-purple-600" />
              <span className="text-[11px] font-bold tracking-wider text-purple-700 uppercase">
                Team Chat
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1B0C4D] tracking-tight mb-6 leading-tight">
              Conversations that stay connected to the work.
            </h2>
            <p className="text-lg text-stone-500 mb-8 leading-relaxed">
              Discuss projects, share updates, and keep your team aligned without losing context. Stop switching between fragmented messaging apps and task trackers.
            </p>
            
            <ul className="space-y-4">
              {[
                "Communicate dynamically in dedicated team channels",
                "Direct message anyone in your organization",
                "Keep historical context of every project decision"
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-stone-700 font-medium">
                  <div className="h-6 w-6 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual UI Mockup */}
          <div className="relative">
            <div className="absolute inset-0 bg-purple-500/5 rounded-3xl transform rotate-3 scale-105 -z-10" />
            
            <div className="bg-white border border-stone-200 rounded-2xl shadow-xl overflow-hidden relative flex h-[400px]">
              {/* Chat Sidebar */}
              <div className="w-[180px] border-r border-stone-100 bg-stone-50/50 flex flex-col shrink-0 hidden sm:flex">
                <div className="p-4 border-b border-stone-100 font-bold text-sm text-stone-900">
                  Messages
                </div>
                <div className="p-2 space-y-1">
                  <div className="p-2 bg-white rounded-lg shadow-sm ring-1 ring-stone-200 flex items-center space-x-2">
                    <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-[10px] font-bold">DT</div>
                    <div className="text-xs font-bold text-stone-900 truncate">Dev Team</div>
                  </div>
                  <div className="p-2 hover:bg-stone-100 rounded-lg flex items-center space-x-2">
                    <Image src={getAvatarUrl("Ali")} alt="Ali" width={32} height={32} className="rounded-full bg-stone-200" unoptimized />
                    <div className="text-xs font-bold text-stone-700 truncate">Ali Khan</div>
                  </div>
                  <div className="p-2 hover:bg-stone-100 rounded-lg flex items-center space-x-2">
                    <Image src={getAvatarUrl("Sara")} alt="Sara" width={32} height={32} className="rounded-full bg-stone-200" unoptimized />
                    <div className="text-xs font-bold text-stone-700 truncate">Sara Ahmed</div>
                  </div>
                </div>
              </div>

              {/* Chat Main Area */}
              <div className="flex-1 flex flex-col bg-white">
                <div className="h-14 border-b border-stone-100 flex items-center px-4 justify-between bg-white shrink-0">
                  <div className="flex items-center space-x-3">
                    <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-[10px] font-bold">DT</div>
                    <div>
                      <div className="text-sm font-bold text-stone-900">Development Team</div>
                      <div className="text-[10px] text-emerald-500 font-bold">8 Online</div>
                    </div>
                  </div>
                  <Search className="h-4 w-4 text-stone-400" />
                </div>
                
                <div className="flex-1 p-4 space-y-4 overflow-hidden bg-stone-50/30 flex flex-col justify-end relative">
                  {/* Faded gradient at top */}
                  <div className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-stone-50/30 to-transparent"></div>

                  <div className="flex items-start space-x-2">
                    <Image src={getAvatarUrl("Ali")} alt="Ali" width={28} height={28} className="rounded-full bg-stone-200 shrink-0 mt-1" unoptimized />
                    <div>
                      <div className="text-[10px] font-bold text-stone-500 mb-1 ml-1">Ali Khan</div>
                      <div className="px-4 py-2 bg-white border border-stone-200 text-stone-800 rounded-2xl rounded-tl-sm text-xs shadow-sm">
                        Just pushed the latest updates to the main branch! 🚀
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-2 flex-row-reverse space-x-reverse">
                    <div className="flex flex-col items-end">
                      <div className="px-4 py-2 bg-indigo-600 text-white rounded-2xl rounded-br-sm text-xs shadow-sm">
                        Awesome, I'll review the PR now.
                      </div>
                      <div className="text-[9px] text-stone-400 mt-1 mr-1">10:42 AM</div>
                    </div>
                  </div>

                </div>

                <div className="p-3 bg-white border-t border-stone-100 shrink-0">
                  <div className="flex items-center bg-stone-50 border border-stone-200 rounded-xl p-1.5">
                    <Paperclip className="h-4 w-4 text-stone-400 mx-2" />
                    <input type="text" placeholder="Write a message..." className="flex-1 bg-transparent text-xs outline-none" readOnly />
                    <Smile className="h-4 w-4 text-stone-400 mx-2" />
                    <div className="h-7 w-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                      <Send className="h-3 w-3 ml-0.5" />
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
