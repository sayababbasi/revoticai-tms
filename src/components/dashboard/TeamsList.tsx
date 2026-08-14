"use client";

import { MoreVertical, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export interface Team {
  id: string;
  name: string;
  members: Array<{
    id: string;
    name: string;
    email: string;
  }>;
}

interface TeamsListProps {
  teams: Team[];
}

export function TeamsList({ teams }: TeamsListProps) {
  const router = useRouter();

  const getAvatarUrl = (seed: string) => {
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=e0e7ff`;
  };

  const getInitialsColor = (name: string) => {
    if (name.includes("Development")) return "bg-indigo-500";
    if (name.includes("Design")) return "bg-blue-400";
    if (name.includes("Marketing")) return "bg-emerald-400";
    if (name.includes("Product")) return "bg-amber-400";
    return "bg-stone-400";
  };

  const getInitials = (name: string) => {
    return name.split(" ").map(w => w[0]).join("").substring(0, 2).toUpperCase();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden h-full flex flex-col">
      <div className="flex items-center justify-between p-5 border-b border-stone-100 shrink-0">
        <h2 className="text-lg font-bold text-stone-900 tracking-tight">Teams</h2>
        <button 
          onClick={() => router.push("/dashboard/teams")}
          className="text-sm font-semibold text-stone-700 hover:text-stone-900 border border-stone-200 rounded-full px-4 py-1.5 hover:bg-stone-50 transition-colors shadow-xs"
        >
          Manage Teams
        </button>
      </div>

      <div className="p-5 flex-1 overflow-y-auto space-y-4">
        {teams.length === 0 ? (
          <div className="text-center text-sm text-stone-500 py-4">No teams created yet.</div>
        ) : teams.map((team) => (
          <div 
            key={team.id} 
            onClick={() => router.push(`/dashboard/teams/${team.id}`)}
            className="flex items-center justify-between py-2 group cursor-pointer"
          >
            <div className="flex items-center space-x-3.5">
              <div className={`h-11 w-11 rounded-full flex items-center justify-center text-white font-bold tracking-wider shrink-0 ${getInitialsColor(team.name)}`}>
                {getInitials(team.name)}
              </div>
              <div>
                <h3 className="font-bold text-stone-900 text-sm leading-tight mb-0.5">{team.name}</h3>
                <p className="text-xs font-medium text-stone-500">{team.members.length} members</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-1.5 overflow-hidden p-1">
                {team.members.slice(0, 4).map((member, i) => (
                  <div key={member.id} className={`inline-block h-7 w-7 rounded-full ring-2 ring-white z-[${4-i}]`}>
                    <Image 
                      src={getAvatarUrl(member.name)} 
                      alt={member.name} 
                      width={28} 
                      height={28} 
                      className="h-full w-full rounded-full object-cover bg-stone-100" 
                      unoptimized
                    />
                  </div>
                ))}
                {team.members.length > 4 && (
                  <div className="inline-flex h-7 w-7 items-center justify-center rounded-full ring-2 ring-white bg-stone-100 text-[10px] font-bold text-stone-600 z-0">
                    +{team.members.length - 4}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
