"use client";

import { MoreHorizontal, FileCode2, Figma, Globe, Server, Code } from "lucide-react";
import { useRouter } from "next/navigation";

export interface Project {
  id: string;
  name: string;
  type_description: string | null;
  status: string;
  progress: number;
  due_date: Date | null;
}

interface ProjectsOverviewProps {
  projects: Project[];
}

export function ProjectsOverview({ projects }: ProjectsOverviewProps) {
  const router = useRouter();

  const getStatusColor = (status: string) => {
    switch(status) {
      case "planning": return "bg-purple-100 text-purple-700";
      case "in_progress": return "bg-blue-100 text-blue-700";
      case "on_hold": return "bg-amber-100 text-amber-700";
      case "completed": return "bg-emerald-100 text-emerald-700";
      case "at_risk": return "bg-rose-100 text-rose-700";
      default: return "bg-stone-100 text-stone-700";
    }
  };

  const getStatusText = (status: string) => {
    return status.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  };

  const getProjectIcon = (name: string, typeDesc: string | null) => {
    const term = `${name} ${typeDesc || ""}`.toLowerCase();
    if (term.includes("design") || term.includes("ui")) return <Figma className="h-5 w-5 text-pink-500" />;
    if (term.includes("web") || term.includes("app")) return <Globe className="h-5 w-5 text-blue-500" />;
    if (term.includes("api") || term.includes("backend")) return <Server className="h-5 w-5 text-indigo-500" />;
    return <Code className="h-5 w-5 text-stone-500" />;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden">
      <div className="flex items-center justify-between p-5 border-b border-stone-100">
        <h2 className="text-lg font-bold text-stone-900 tracking-tight">Projects Overview</h2>
        <button 
          onClick={() => router.push("/dashboard/projects")}
          className="text-sm font-semibold text-stone-700 hover:text-stone-900 border border-stone-200 rounded-full px-4 py-1.5 hover:bg-stone-50 transition-colors shadow-xs"
        >
          View all projects
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="px-5 py-3 text-[11px] font-bold text-stone-500 uppercase tracking-wider border-b border-stone-100">Project</th>
              <th className="px-5 py-3 text-[11px] font-bold text-stone-500 uppercase tracking-wider border-b border-stone-100">Progress</th>
              <th className="px-5 py-3 text-[11px] font-bold text-stone-500 uppercase tracking-wider border-b border-stone-100">Status</th>
              <th className="px-5 py-3 text-[11px] font-bold text-stone-500 uppercase tracking-wider border-b border-stone-100">Due Date</th>
              <th className="px-5 py-3 text-[11px] font-bold text-stone-500 uppercase tracking-wider border-b border-stone-100"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {projects.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-8 text-center text-sm text-stone-500">
                  No projects created yet.
                </td>
              </tr>
            ) : projects.map((project) => (
              <tr key={project.id} onClick={() => router.push(`/dashboard/projects/${project.id}`)} className="hover:bg-stone-50 transition-colors group cursor-pointer">
                <td className="px-5 py-3.5">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-xl bg-stone-50 border border-stone-100 flex items-center justify-center shrink-0">
                      {getProjectIcon(project.name, project.type_description)}
                    </div>
                    <div>
                      <div className="font-semibold text-stone-900 text-sm leading-tight">{project.name}</div>
                      <div className="text-xs text-stone-500 mt-0.5">{project.type_description || "No description"}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 align-middle">
                  <div className="flex items-center space-x-3 w-40">
                    <span className="text-xs font-semibold text-stone-600 w-8">{project.progress}%</span>
                    <div className="flex-1 h-1.5 bg-stone-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-600 rounded-full transition-all duration-500" 
                        style={{ width: `${project.progress}%` }} 
                      />
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 align-middle">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded text-[10px] font-bold tracking-wide ${getStatusColor(project.status)}`}>
                    {getStatusText(project.status)}
                  </span>
                </td>
                <td className="px-5 py-3.5 align-middle text-xs text-stone-600 font-semibold">
                  {project.due_date ? new Date(project.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : "-"}
                </td>
                <td className="px-5 py-3.5 align-middle text-right">
                  <button className="text-stone-400 hover:text-stone-900 transition-colors p-1 rounded-md hover:bg-stone-100 opacity-0 group-hover:opacity-100">
                    <MoreHorizontal className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
