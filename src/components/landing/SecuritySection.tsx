import { Shield, Key, Lock, Server } from "lucide-react";

export function SecuritySection() {
  return (
    <section className="py-24 bg-[#1B0C4D] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <div>
            <div className="inline-flex items-center space-x-2 bg-indigo-900/50 border border-indigo-500/30 px-3 py-1 rounded-full mb-6">
              <Shield className="h-4 w-4 text-indigo-400" />
              <span className="text-[11px] font-bold tracking-wider text-indigo-300 uppercase">
                Enterprise Control
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
              Built for teams.<br/>
              Designed for control.
            </h2>
            <p className="text-lg text-indigo-200 mb-8 leading-relaxed max-w-lg">
              Keep your organization's work secure with fine-grained access control, secure authentication, and strict workspace separation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <div className="h-10 w-10 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-300 mb-4">
                <Key className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold mb-2">Secure Authentication</h3>
              <p className="text-indigo-200 text-sm leading-relaxed">Encrypted sessions and modern authentication flows ensure only authorized users access your workspace.</p>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <div className="h-10 w-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-300 mb-4">
                <Lock className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold mb-2">Role-Based Access</h3>
              <p className="text-indigo-200 text-sm leading-relaxed">Control exactly who can view, edit, and manage projects with Admin, Manager, and Employee roles.</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-300 mb-4">
                <Server className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold mb-2">Workspace Isolation</h3>
              <p className="text-indigo-200 text-sm leading-relaxed">Your data is logically separated. Teams only see the conversations and projects they are assigned to.</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-center items-center text-center">
              <div className="text-indigo-300 font-bold mb-2">And more...</div>
              <p className="text-indigo-200/50 text-sm">Revotic TMS is designed for organizational reliability.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
