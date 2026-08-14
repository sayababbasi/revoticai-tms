"use client";

import { CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface TaskSummaryProps {
  tasks: any[];
}

export function TaskSummary({ tasks }: TaskSummaryProps) {
  const router = useRouter();

  const columns = [
    { id: "todo", title: "To Do", count: tasks.filter(t => t.status === "todo").length, border: "border-purple-600", color: "text-purple-600" },
    { id: "in_progress", title: "In Progress", count: tasks.filter(t => t.status === "in_progress").length, border: "border-amber-500", color: "text-amber-500" },
    { id: "review", title: "Review", count: tasks.filter(t => t.status === "review").length, border: "border-blue-500", color: "text-blue-500" },
    { id: "done", title: "Completed", count: tasks.filter(t => t.status === "done").length, border: "border-emerald-500", color: "text-emerald-500" },
  ];

  const getAvatarUrl = (seed: string) => {
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=e0e7ff`;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden">
      <div className="flex items-center justify-between p-5 pb-0">
        <h2 className="text-lg font-bold text-stone-900 tracking-tight">Task Summary</h2>
        <button onClick={() => router.push("/dashboard/tasks/all")} className="text-sm font-semibold text-stone-700 hover:text-stone-900 border border-stone-200 rounded-full px-4 py-1.5 hover:bg-stone-50 transition-colors shadow-xs">View all tasks</button>
      </div>

      <div className="p-5 grid grid-cols-4 gap-4 overflow-x-auto min-w-[800px]">
        {columns.map((col) => {
          const colTasks = tasks.filter(t => t.status === col.id).slice(0, 3); // show max 3 in summary
          
          return (
            <div key={col.id} className="flex flex-col">
              {/* Column Header */}
              <div className={`flex items-center justify-between pb-3 border-b-2 ${col.border} mb-4`}>
                <span className="font-bold text-stone-900 text-sm tracking-tight">{col.title}</span>
                <span className="text-sm font-bold text-stone-900">{col.count}</span>
              </div>

              {/* Task Cards */}
              <div className="space-y-4">
                {colTasks.length === 0 ? (
                  <div className="py-4 text-center text-xs text-stone-400 font-medium">
                    No tasks
                  </div>
                ) : colTasks.map((task) => (
                  <div key={task.id} className="group cursor-pointer">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className={`mt-0.5 shrink-0 ${col.id === 'done' ? 'text-emerald-500' : 'text-stone-400'}`}>
                          <CheckCircle2 className="h-4.5 w-4.5" strokeWidth={2} />
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-stone-900 leading-snug">{task.title}</h4>
                          {task.project && (
                            <p className="text-xs text-stone-500 mt-0.5">{task.project.name}</p>
                          )}
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold text-stone-500 shrink-0 mt-0.5">
                        {task.due_date ? new Date(task.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : ""}
                      </span>
                    </div>
                  </div>
                ))}
                
                {colTasks.length > 0 && (
                  <button className={`text-xs font-semibold ${col.color} pt-2 hover:opacity-80 transition-opacity text-left w-full`}>
                    + {col.count - colTasks.length} more tasks
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
