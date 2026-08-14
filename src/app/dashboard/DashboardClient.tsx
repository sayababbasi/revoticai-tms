"use client";

import { TaskWithDetails } from "@/lib/tasks";
import { Project } from "@/components/dashboard/ProjectsOverview";
import { Team } from "@/components/dashboard/TeamsList";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { ProjectsOverview } from "@/components/dashboard/ProjectsOverview";
import { TeamsList } from "@/components/dashboard/TeamsList";
import { TaskSummary } from "@/components/dashboard/TaskSummary";
import { CalendarDays } from "lucide-react";

interface UserSession {
  id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "employee";
}

interface UserOption {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface DashboardClientProps {
  user: UserSession;
  initialTasks: TaskWithDetails[];
  allUsers: UserOption[];
  initialProjects: Project[];
  initialTeams: Team[];
}

export function DashboardClient({ 
  user, 
  initialTasks, 
  allUsers, 
  initialProjects, 
  initialTeams 
}: DashboardClientProps) {

  // Main dashboard layout with left content and right chat panel
  return (
    <div className="flex h-[calc(100vh-72px)] overflow-hidden bg-[#FAFAF9]">
      
      {/* Main Content Scrollable Area */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        
        {/* Welcome Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-stone-900 tracking-tight">
              Good morning, {user.name.split(" ")[0]}! 👋
            </h1>
            <p className="text-stone-500 font-medium mt-1">
              Here's what's happening in your workspace today.
            </p>
          </div>
          <button className="hidden sm:flex items-center space-x-2 bg-white border border-stone-200 px-4 py-2 rounded-lg text-sm font-semibold text-stone-600 hover:bg-stone-50 transition-colors shadow-xs">
            <CalendarDays className="h-4 w-4 text-stone-400" />
            <span>May 21 - May 27, 2026</span>
          </button>
        </div>

        {/* Top 4 Summary Cards */}
        <SummaryCards tasks={initialTasks} projectsCount={initialProjects.filter(p => p.status !== "completed" && p.status !== "on_hold").length} />

        {/* Middle Section: Projects and Teams Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 items-stretch">
          <ProjectsOverview projects={initialProjects} />
          <TeamsList teams={initialTeams} />
        </div>

        {/* Bottom Section: Task Summary Board */}
        <TaskSummary tasks={initialTasks} />

      </div>

    </div>
  );
}
