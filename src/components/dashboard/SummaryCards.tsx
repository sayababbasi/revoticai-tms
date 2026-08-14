"use client";

import { CheckCircle2, Clock, Layers, AlertCircle } from "lucide-react";
import { TaskWithDetails } from "@/lib/tasks";

interface SummaryCardsProps {
  tasks: TaskWithDetails[];
  projectsCount: number;
}

export function SummaryCards({ tasks, projectsCount }: SummaryCardsProps) {
  const inProgress = tasks.filter(t => t.status === "in_progress").length;
  const completed = tasks.filter(t => t.status === "done").length;
  
  const overdue = tasks.filter((t) => {
    if (!t.due_date || t.status === "done") return false;
    return new Date(t.due_date).getTime() < new Date().getTime();
  }).length;

  return (
    <div className="grid grid-cols-4 gap-4">
      {/* Projects */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-100 flex items-start space-x-4 hover:shadow-md transition-shadow cursor-pointer">
        <div className="h-12 w-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0 mt-0.5">
          <Layers className="h-6 w-6" strokeWidth={1.5} />
        </div>
        <div>
          <p className="text-stone-500 text-sm font-semibold mb-0.5">Total Projects</p>
          <h3 className="text-[28px] leading-none font-bold text-stone-900 mb-1">{projectsCount}</h3>
          <p className="text-xs font-medium text-stone-400">Active projects</p>
        </div>
      </div>

      {/* In Progress */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-100 flex items-start space-x-4 hover:shadow-md transition-shadow cursor-pointer">
        <div className="h-12 w-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-500 shrink-0 mt-0.5">
          <Clock className="h-6 w-6" strokeWidth={1.5} />
        </div>
        <div>
          <p className="text-stone-500 text-sm font-semibold mb-0.5">Tasks In Progress</p>
          <h3 className="text-[28px] leading-none font-bold text-stone-900 mb-1">{inProgress}</h3>
          <p className="text-xs font-medium text-stone-400">Tasks currently in progress</p>
        </div>
      </div>

      {/* Completed */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-100 flex items-start space-x-4 hover:shadow-md transition-shadow cursor-pointer">
        <div className="h-12 w-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 shrink-0 mt-0.5">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
        </div>
        <div>
          <p className="text-stone-500 text-sm font-semibold mb-0.5">Tasks Completed</p>
          <h3 className="text-[28px] leading-none font-bold text-stone-900 mb-1">{completed}</h3>
          <p className="text-xs font-medium text-stone-400">Completed this week</p>
        </div>
      </div>

      {/* Overdue */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-100 flex items-start space-x-4 hover:shadow-md transition-shadow cursor-pointer">
        <div className="h-12 w-12 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 shrink-0 mt-0.5">
          <AlertCircle className="h-6 w-6" strokeWidth={1.5} />
        </div>
        <div>
          <p className="text-stone-500 text-sm font-semibold mb-0.5">Overdue Tasks</p>
          <h3 className="text-[28px] leading-none font-bold text-stone-900 mb-1">{overdue}</h3>
          <p className="text-xs font-medium text-stone-400">Tasks need attention</p>
        </div>
      </div>
    </div>
  );
}
