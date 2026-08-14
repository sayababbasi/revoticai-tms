"use client";

import { useState } from "react";
import { Plus, Search, MoreHorizontal, Users, Check } from "lucide-react";
import { useRouter } from "next/navigation";

interface UserOption {
  id: string;
  name: string;
  role: string;
}

export interface Team {
  id: string;
  name: string;
  members: any[];
}

interface TeamsClientProps {
  initialTeams: Team[];
  allUsers: UserOption[];
  userRole: string;
}

export function TeamsClient({ initialTeams, allUsers, userRole }: TeamsClientProps) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<{name: string, member_ids: string[]}>({
    name: "",
    member_ids: []
  });

  const filteredTeams = initialTeams.filter(t => 
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  const getInitialsColor = (name: string) => {
    if (name.includes("Development")) return "bg-indigo-500";
    if (name.includes("Design")) return "bg-blue-400";
    if (name.includes("Marketing")) return "bg-amber-400";
    if (name.includes("Sales")) return "bg-emerald-500";
    if (name.includes("Management")) return "bg-purple-500";
    return "bg-stone-400";
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const handleCreateTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const res = await fetch("/api/teams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        setIsModalOpen(false);
        setFormData({name: "", member_ids: []});
        router.refresh();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleMember = (id: string) => {
    setFormData(prev => ({
      ...prev,
      member_ids: prev.member_ids.includes(id) 
        ? prev.member_ids.filter(m => m !== id)
        : [...prev.member_ids, id]
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight">Teams</h1>
          <p className="text-stone-500 font-medium mt-1">Manage organizational teams and their members.</p>
        </div>
        {userRole !== "employee" && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-sm shadow-indigo-600/20 transition-all active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span>Create Team</span>
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="p-5 border-b border-stone-100 flex items-center justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
            <input 
              type="text" 
              placeholder="Search teams..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-72 bg-stone-50 border border-stone-200 rounded-lg pl-9 pr-3 py-2 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeams.length === 0 ? (
            <div className="col-span-full py-12 text-center text-stone-500 text-sm">
              No teams found. Create your first team!
            </div>
          ) : filteredTeams.map((team) => (
            <div key={team.id} className="bg-white border border-stone-200 rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer group" onClick={() => router.push(`/dashboard/teams/${team.id}`)}>
              <div className="flex items-start justify-between mb-4">
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm ${getInitialsColor(team.name)}`}>
                  {getInitials(team.name)}
                </div>
                <button className="text-stone-400 hover:text-stone-900 transition-colors p-1 rounded-md hover:bg-stone-100 opacity-0 group-hover:opacity-100" onClick={(e) => e.stopPropagation()}>
                  <MoreHorizontal className="h-5 w-5" />
                </button>
              </div>
              <h3 className="font-bold text-stone-900 text-lg mb-1">{team.name}</h3>
              <p className="text-sm font-medium text-stone-500 flex items-center mb-4">
                <Users className="h-4 w-4 mr-1.5" />
                {team.members.length} Members
              </p>
              <div className="flex items-center">
                <div className="flex -space-x-2 mr-3">
                  {team.members.slice(0, 4).map((m, i) => (
                    <div key={m.id} className={`h-8 w-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white z-[${4-i}] ${getInitialsColor(m.name)}`}>
                      {getInitials(m.name)}
                    </div>
                  ))}
                  {team.members.length > 4 && (
                    <div className="h-8 w-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold bg-stone-100 text-stone-600 z-0">
                      +{team.members.length - 4}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Team Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-stone-100 shrink-0">
              <h2 className="text-xl font-bold text-stone-900">Create New Team</h2>
              <p className="text-sm text-stone-500 mt-1">Setup a new organizational unit.</p>
            </div>
            
            <form onSubmit={handleCreateTeam} className="flex flex-col flex-1 overflow-hidden">
              <div className="p-6 space-y-4 flex-1 overflow-y-auto">
                <div>
                  <label className="block text-sm font-semibold text-stone-900 mb-1.5">Team Name <span className="text-rose-500">*</span></label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    placeholder="e.g. Mobile Development Team"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-900 mb-2">Select Members</label>
                  <div className="space-y-2">
                    {allUsers.map((user) => (
                      <div 
                        key={user.id} 
                        onClick={() => toggleMember(user.id)}
                        className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${formData.member_ids.includes(user.id) ? 'border-indigo-500 bg-indigo-50/50' : 'border-stone-200 hover:bg-stone-50'}`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${getInitialsColor(user.name)}`}>
                            {getInitials(user.name)}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-stone-900">{user.name}</p>
                            <p className="text-xs text-stone-500 capitalize">{user.role}</p>
                          </div>
                        </div>
                        {formData.member_ids.includes(user.id) && (
                          <div className="h-5 w-5 rounded-full bg-indigo-500 text-white flex items-center justify-center">
                            <Check className="h-3 w-3" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-stone-100 flex items-center justify-end space-x-3 shrink-0">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-semibold text-stone-600 hover:text-stone-900 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-sm transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? "Creating..." : "Create Team"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
