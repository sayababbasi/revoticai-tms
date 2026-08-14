"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clock, CheckCircle2, AlertCircle, LayoutDashboard, Settings } from "lucide-react";
import Link from "next/link";

interface ProjectDetailClientProps {
  project: any;
  tasks: any[];
  members: any[];
  userRole: string;
}

export function ProjectDetailClient({ project, tasks, members, userRole }: ProjectDetailClientProps) {
  const router = useRouter();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "done").length;
  const inProgressTasks = tasks.filter((t) => t.status === "in_progress").length;
  
  const overdueTasks = tasks.filter((t) => {
    if (!t.due_date || t.status === "done") return false;
    return new Date(t.due_date).getTime() < new Date().getTime();
  }).length;

  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const getStatusColor = (status: string) => {
    switch(status) {
      case "planning": return "bg-purple-100 text-purple-700 border-purple-200";
      case "in_progress": return "bg-blue-100 text-blue-700 border-blue-200";
      case "on_hold": return "bg-amber-100 text-amber-700 border-amber-200";
      case "completed": return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "at_risk": return "bg-rose-100 text-rose-700 border-rose-200";
      default: return "bg-stone-100 text-stone-700";
    }
  };

  const getStatusText = (status: string) => {
    return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <Link href="/dashboard/projects" className="inline-flex items-center space-x-1.5 text-sm font-semibold text-stone-500 hover:text-stone-900 transition-colors mb-4">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="h-16 w-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
              <LayoutDashboard className="h-8 w-8 text-indigo-500" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-stone-900 tracking-tight">{project.name}</h1>
              <p className="text-stone-500 font-medium mt-1">{project.type_description || "No description provided."}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <span className={`px-3 py-1.5 rounded-full text-xs font-bold border ${getStatusColor(project.status)}`}>
              {getStatusText(project.status)}
            </span>
            {userRole !== "employee" && (
              <button className="p-2 border border-stone-200 text-stone-500 hover:text-stone-900 hover:bg-stone-50 rounded-lg transition-colors">
                <Settings className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-stone-100">
          <p className="text-stone-500 text-sm font-semibold mb-1">Overall Progress</p>
          <div className="flex items-end justify-between mb-2">
            <h3 className="text-2xl leading-none font-bold text-stone-900">{progress}%</h3>
          </div>
          <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${progress}%` }} />
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-5 shadow-sm border border-stone-100 flex items-start space-x-4">
          <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-stone-500 text-sm font-semibold mb-0.5">Completed Tasks</p>
            <h3 className="text-xl leading-none font-bold text-stone-900">{completedTasks} <span className="text-sm font-medium text-stone-400">/ {totalTasks}</span></h3>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-stone-100 flex items-start space-x-4">
          <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-stone-500 text-sm font-semibold mb-0.5">In Progress</p>
            <h3 className="text-xl leading-none font-bold text-stone-900">{inProgressTasks}</h3>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-stone-100 flex items-start space-x-4">
          <div className="h-10 w-10 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <AlertCircle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-stone-500 text-sm font-semibold mb-0.5">Overdue</p>
            <h3 className="text-xl leading-none font-bold text-stone-900">{overdueTasks}</h3>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-[2fr_1fr] gap-6">
        
        {/* Task List */}
        <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden">
          <div className="p-5 border-b border-stone-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-stone-900">Project Tasks</h2>
          </div>
          <div className="divide-y divide-stone-100 max-h-[500px] overflow-y-auto">
            {tasks.length === 0 ? (
              <div className="p-8 text-center text-stone-500">No tasks created yet.</div>
            ) : tasks.map(task => (
              <div key={task.id} className="p-4 hover:bg-stone-50 transition-colors flex items-start space-x-4">
                <div className={`mt-0.5 rounded-full p-1 border flex-shrink-0 ${task.status === 'done' ? 'bg-emerald-50 border-emerald-200 text-emerald-500' : 'bg-stone-50 border-stone-200 text-stone-400'}`}>
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-stone-900 truncate">{task.title}</h4>
                  <div className="flex items-center space-x-3 mt-1.5">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      task.status === 'todo' ? 'bg-stone-100 text-stone-600' :
                      task.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                      task.status === 'review' ? 'bg-purple-100 text-purple-700' :
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      {getStatusText(task.status)}
                    </span>
                    {task.due_date && (
                      <span className="text-xs font-medium text-stone-500 flex items-center">
                        <Clock className="h-3.5 w-3.5 mr-1" />
                        {new Date(task.due_date).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-stone-100 p-5">
            <h3 className="text-sm font-bold text-stone-900 mb-4">Project Details</h3>
            <div className="space-y-4">
              <div>
                <span className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1">Due Date</span>
                <p className="text-sm font-medium text-stone-900">
                  {project.due_date ? new Date(project.due_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : "No deadline set"}
                </p>
              </div>
              <div>
                <span className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1">Created</span>
                <p className="text-sm font-medium text-stone-900">
                  {new Date(project.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-stone-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-stone-900">Team Members ({members.length})</h3>
            </div>
            {members.length === 0 ? (
              <p className="text-sm text-stone-500">No members assigned to tasks.</p>
            ) : (
              <div className="space-y-3">
                {members.map(member => (
                  <div key={member.id} className="flex items-center space-x-3">
                    <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold shrink-0">
                      {member.name.split(' ').map((n: string) => n[0]).join('')}
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-semibold text-stone-900 truncate">{member.name}</p>
                      <p className="text-xs text-stone-500 truncate capitalize">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
