"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Users, Settings, Plus, X } from "lucide-react";
import Link from "next/link";

interface TeamDetailClientProps {
  team: any;
  initialMembers: any[];
  allUsers: any[];
  userRole: string;
}

export function TeamDetailClient({ team, initialMembers, allUsers, userRole }: TeamDetailClientProps) {
  const router = useRouter();
  const [members, setMembers] = useState(initialMembers);
  const [isAddingMember, setIsAddingMember] = useState(false);

  const getInitialsColor = (name: string) => {
    if (name.includes("Development")) return "bg-indigo-500";
    if (name.includes("Design")) return "bg-blue-400";
    if (name.includes("Marketing")) return "bg-amber-400";
    if (name.includes("Sales")) return "bg-emerald-500";
    if (name.includes("Management")) return "bg-purple-500";
    return "bg-stone-400";
  };

  const getUserInitialsColor = (name: string) => {
    const hash = name.charCodeAt(0) % 5;
    const colors = ["bg-rose-500", "bg-emerald-500", "bg-indigo-500", "bg-amber-500", "bg-purple-500"];
    return colors[hash];
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <Link href="/dashboard/teams" className="inline-flex items-center space-x-1.5 text-sm font-semibold text-stone-500 hover:text-stone-900 transition-colors mb-4">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Teams</span>
        </Link>
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className={`h-16 w-16 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-sm ${getInitialsColor(team.name)}`}>
              {getInitials(team.name)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-stone-900 tracking-tight">{team.name}</h1>
              <p className="text-stone-500 font-medium mt-1 flex items-center">
                <Users className="h-4 w-4 mr-1.5" />
                {members.length} Members
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {userRole !== "employee" && (
              <button className="p-2 border border-stone-200 text-stone-500 hover:text-stone-900 hover:bg-stone-50 rounded-lg transition-colors">
                <Settings className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="p-5 border-b border-stone-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-stone-900 tracking-tight">Team Members</h2>
          {userRole !== "employee" && (
            <button 
              onClick={() => setIsAddingMember(true)}
              className="flex items-center space-x-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add Member</span>
            </button>
          )}
        </div>

        <div className="divide-y divide-stone-100">
          {members.length === 0 ? (
            <div className="p-8 text-center text-stone-500">No members in this team.</div>
          ) : members.map(member => (
            <div key={member.id} className="p-4 flex items-center justify-between hover:bg-stone-50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className={`h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm ${getUserInitialsColor(member.name)}`}>
                  {getInitials(member.name)}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-stone-900">{member.name}</h4>
                  <p className="text-xs text-stone-500 capitalize">{member.role}</p>
                </div>
              </div>
              {userRole !== "employee" && (
                <button className="text-stone-400 hover:text-rose-500 transition-colors p-1.5 rounded-md hover:bg-rose-50">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
