"use client";

import { useState } from "react";
import { Plus, Search, MoreHorizontal, LayoutDashboard, Globe, Smartphone, Megaphone, Briefcase, BarChart } from "lucide-react";
import { useRouter } from "next/navigation";

export interface Project {
  id: string;
  name: string;
  type_description: string | null;
  status: "planning" | "in_progress" | "on_hold" | "completed" | "at_risk";
  due_date: Date | null;
  progress: number;
}

interface ProjectsClientProps {
  initialProjects: Project[];
  userRole: string;
}

export function ProjectsClient({ initialProjects, userRole }: ProjectsClientProps) {
  const router = useRouter();
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    type_description: "",
    status: "planning",
    due_date: ""
  });

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    (p.type_description && p.type_description.toLowerCase().includes(search.toLowerCase()))
  );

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
    return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const getProjectIcon = (name: string, desc: string | null) => {
    const combined = `${name} ${desc || ""}`.toLowerCase();
    if (combined.includes("web")) return <Globe className="h-5 w-5 text-blue-500" />;
    if (combined.includes("app") || combined.includes("mobile")) return <Smartphone className="h-5 w-5 text-indigo-500" />;
    if (combined.includes("market") || combined.includes("campaign")) return <Megaphone className="h-5 w-5 text-amber-500" />;
    if (combined.includes("client")) return <Briefcase className="h-5 w-5 text-rose-500" />;
    if (combined.includes("analytic") || combined.includes("data")) return <BarChart className="h-5 w-5 text-emerald-500" />;
    return <LayoutDashboard className="h-5 w-5 text-purple-500" />;
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        setIsModalOpen(false);
        router.refresh(); // Refresh server component
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight">Projects</h1>
          <p className="text-stone-500 font-medium mt-1">Manage and track all your workspace projects.</p>
        </div>
        {userRole !== "employee" && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-sm shadow-indigo-600/20 transition-all active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span>Create Project</span>
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="p-5 border-b border-stone-100 flex items-center justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
            <input 
              type="text" 
              placeholder="Search projects..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-72 bg-stone-50 border border-stone-200 rounded-lg pl-9 pr-3 py-2 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>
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
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-stone-500 text-sm">
                    No projects found.
                  </td>
                </tr>
              ) : filteredProjects.map((project) => (
                <tr key={project.id} className="hover:bg-stone-50 transition-colors group cursor-pointer" onClick={() => router.push(`/dashboard/projects/${project.id}`)}>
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
                    <button className="text-stone-400 hover:text-stone-900 transition-colors p-1 rounded-md hover:bg-stone-100 opacity-0 group-hover:opacity-100" onClick={(e) => e.stopPropagation()}>
                      <MoreHorizontal className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b border-stone-100">
              <h2 className="text-xl font-bold text-stone-900">Create New Project</h2>
              <p className="text-sm text-stone-500 mt-1">Setup a new project workspace.</p>
            </div>
            
            <form onSubmit={handleCreateProject} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-stone-900 mb-1.5">Project Name <span className="text-rose-500">*</span></label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  placeholder="e.g. Mobile App Redesign"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-stone-900 mb-1.5">Description Type</label>
                <input 
                  type="text" 
                  value={formData.type_description}
                  onChange={e => setFormData({...formData, type_description: e.target.value})}
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  placeholder="e.g. Internal Tool"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-900 mb-1.5">Status</label>
                  <select 
                    value={formData.status}
                    onChange={e => setFormData({...formData, status: e.target.value})}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  >
                    <option value="planning">Planning</option>
                    <option value="in_progress">In Progress</option>
                    <option value="on_hold">On Hold</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-stone-900 mb-1.5">Due Date</label>
                  <input 
                    type="date" 
                    value={formData.due_date}
                    onChange={e => setFormData({...formData, due_date: e.target.value})}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end space-x-3">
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
                  {isSubmitting ? "Creating..." : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
