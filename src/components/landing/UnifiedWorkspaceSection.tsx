import { Folder, Users, ListTodo, MessageSquare, Plus } from "lucide-react";

export function UnifiedWorkspaceSection() {
  return (
    <section className="py-32 bg-[#1B0C4D] text-white overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8">
          One workspace.<br/>
          Everything connected.
        </h2>
        <p className="text-xl text-indigo-200 max-w-2xl mx-auto mb-20 leading-relaxed font-medium">
          Your work shouldn't live across disconnected tools. Bring your organization together in a single, unified environment.
        </p>

        {/* Visual Composition */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4 max-w-4xl mx-auto">
          
          <div className="flex flex-col items-center">
            <div className="h-24 w-24 rounded-2xl bg-indigo-500/10 border border-indigo-400/30 flex items-center justify-center mb-4 shadow-lg shadow-indigo-900/50 backdrop-blur-sm">
              <Folder className="h-10 w-10 text-indigo-300" />
            </div>
            <span className="font-bold text-indigo-100">Projects</span>
          </div>

          <Plus className="h-8 w-8 text-indigo-500/50 hidden md:block" />

          <div className="flex flex-col items-center">
            <div className="h-24 w-24 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center mb-4 shadow-lg shadow-emerald-900/50 backdrop-blur-sm transform md:-translate-y-6">
              <Users className="h-10 w-10 text-emerald-300" />
            </div>
            <span className="font-bold text-emerald-100 md:-translate-y-6">Teams</span>
          </div>

          <Plus className="h-8 w-8 text-indigo-500/50 hidden md:block" />

          <div className="flex flex-col items-center">
            <div className="h-24 w-24 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center mb-4 shadow-lg shadow-amber-900/50 backdrop-blur-sm transform md:translate-y-4">
              <ListTodo className="h-10 w-10 text-amber-300" />
            </div>
            <span className="font-bold text-amber-100 md:translate-y-4">Tasks</span>
          </div>

          <Plus className="h-8 w-8 text-indigo-500/50 hidden md:block" />

          <div className="flex flex-col items-center">
            <div className="h-24 w-24 rounded-2xl bg-purple-500/10 border border-purple-400/30 flex items-center justify-center mb-4 shadow-lg shadow-purple-900/50 backdrop-blur-sm transform md:-translate-y-2">
              <MessageSquare className="h-10 w-10 text-purple-300" />
            </div>
            <span className="font-bold text-purple-100 md:-translate-y-2">Chat</span>
          </div>

        </div>
      </div>
    </section>
  );
}
