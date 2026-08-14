"use client";

import { useState } from "react";
import { Plus, Search, CheckCircle2, Clock, Calendar, MoreHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";

export function TasksClient({ initialTasks, allUsers, allProjects, userRole }: any) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "todo",
    priority: "medium",
    project_id: "",
    due_date: "",
    assignee_ids: [] as string[]
  });

  const filteredTasks = initialTasks.filter((t: any) => 
    t.title.toLowerCase().includes(search.toLowerCase()) || 
    (t.description && t.description.toLowerCase().includes(search.toLowerCase()))
  );

  const getStatusText = (status: string) => {
    return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "todo": return "bg-stone-100 text-stone-700";
      case "in_progress": return "bg-blue-100 text-blue-700";
      case "review": return "bg-purple-100 text-purple-700";
      case "done": return "bg-emerald-100 text-emerald-700";
      default: return "bg-stone-100 text-stone-700";
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        setIsModalOpen(false);
        setFormData({ title: "", description: "", status: "todo", priority: "medium", project_id: "", due_date: "", assignee_ids: [] });
        router.refresh();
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
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight">All Tasks</h1>
          <p className="text-stone-500 font-medium mt-1">Manage and track all organizational tasks.</p>
        </div>
        {userRole !== "employee" && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-sm shadow-indigo-600/20 transition-all active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span>Create Task</span>
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="p-5 border-b border-stone-100 flex items-center justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
            <input 
              type="text" 
              placeholder="Search tasks..." 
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
                <th className="px-5 py-3 text-[11px] font-bold text-stone-500 uppercase tracking-wider border-b border-stone-100">Task</th>
                <th className="px-5 py-3 text-[11px] font-bold text-stone-500 uppercase tracking-wider border-b border-stone-100">Status</th>
                <th className="px-5 py-3 text-[11px] font-bold text-stone-500 uppercase tracking-wider border-b border-stone-100">Project</th>
                <th className="px-5 py-3 text-[11px] font-bold text-stone-500 uppercase tracking-wider border-b border-stone-100">Due Date</th>
                <th className="px-5 py-3 text-[11px] font-bold text-stone-500 uppercase tracking-wider border-b border-stone-100"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-stone-500 text-sm">
                    No tasks found.
                  </td>
                </tr>
              ) : filteredTasks.map((task: any) => (
                <tr key={task.id} className="hover:bg-stone-50 transition-colors group">
                  <td className="px-5 py-3.5 max-w-sm">
                    <div className="flex items-start space-x-3">
                      <div className={`mt-0.5 shrink-0 ${task.status === 'done' ? 'text-emerald-500' : 'text-stone-400'}`}>
                        <CheckCircle2 className="h-5 w-5" strokeWidth={2} />
                      </div>
                      <div>
                        <div className="font-semibold text-stone-900 text-sm">{task.title}</div>
                        <div className="text-xs text-stone-500 mt-1 truncate">{task.description || "No description"}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 align-middle">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded text-[10px] font-bold tracking-wide ${getStatusColor(task.status)}`}>
                      {getStatusText(task.status)}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 align-middle text-sm text-stone-700 font-medium">
                    {task.project?.name || <span className="text-stone-400 text-xs italic">No Project</span>}
                  </td>
                  <td className="px-5 py-3.5 align-middle text-xs text-stone-600 font-semibold flex items-center mt-2">
                    {task.due_date ? (
                      <>
                        <Clock className="h-3.5 w-3.5 mr-1.5 text-stone-400" />
                        {new Date(task.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </>
                    ) : "-"}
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

      {/* Create Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-stone-100 shrink-0">
              <h2 className="text-xl font-bold text-stone-900">Create New Task</h2>
            </div>
            
            <form onSubmit={handleCreateTask} className="flex flex-col flex-1 overflow-hidden">
              <div className="p-6 space-y-4 flex-1 overflow-y-auto">
                <div>
                  <label className="block text-sm font-semibold text-stone-900 mb-1.5">Task Title <span className="text-rose-500">*</span></label>
                  <input 
                    type="text" 
                    required
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-900 mb-1.5">Description</label>
                  <textarea 
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 h-24 resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-stone-900 mb-1.5">Project</label>
                    <select 
                      value={formData.project_id}
                      onChange={e => setFormData({...formData, project_id: e.target.value})}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    >
                      <option value="">None</option>
                      {allProjects.map((p: any) => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-900 mb-1.5">Due Date</label>
                    <input 
                      type="date" 
                      value={formData.due_date}
                      onChange={e => setFormData({...formData, due_date: e.target.value})}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-900 mb-2">Assignees</label>
                  <div className="max-h-32 overflow-y-auto space-y-1 p-2 bg-stone-50 border border-stone-200 rounded-lg">
                    {allUsers.map((user: any) => (
                      <label key={user.id} className="flex items-center space-x-2 cursor-pointer text-sm text-stone-700">
                        <input 
                          type="checkbox"
                          checked={formData.assignee_ids.includes(user.id)}
                          onChange={(e) => {
                            if (e.target.checked) setFormData({...formData, assignee_ids: [...formData.assignee_ids, user.id]});
                            else setFormData({...formData, assignee_ids: formData.assignee_ids.filter(id => id !== user.id)});
                          }}
                          className="rounded text-indigo-600 focus:ring-indigo-500"
                        />
                        <span>{user.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-stone-100 flex justify-end space-x-3 shrink-0">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-semibold text-stone-600 hover:text-stone-900">Cancel</button>
                <button type="submit" disabled={isSubmitting} className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50">
                  {isSubmitting ? "Saving..." : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
