"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { 
  Home, 
  Folder, 
  Users, 
  CheckSquare, 
  ListTodo, 
  Calendar, 
  Settings, 
  UserPlus,
  ChevronDown,
  LogOut,
  MessageSquare
} from "lucide-react";
import logo from "../../../public/logo.png";

export function Sidebar({ user }: { user?: any }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      if (res.ok) router.push("/login");
    } catch (e) {
      console.error(e);
    }
  };

  const mainNav = [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Projects", href: "/dashboard/projects", icon: Folder },
    { name: "Teams", href: "/dashboard/teams", icon: Users },
    { name: "Chat", href: "/dashboard/chat", icon: MessageSquare },
  ];

  const projectsNav = [
    { name: "My Tasks", href: "/dashboard/tasks/my", icon: CheckSquare, badge: 12 },
    { name: "All Tasks", href: "/dashboard/tasks/all", icon: ListTodo },
    { name: "Calendar", href: "/dashboard/calendar", icon: Calendar },
  ];

  const settingsNav = [
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
    { name: "Members", href: "/dashboard/members", icon: UserPlus },
  ];

  return (
    <div className="w-[260px] h-screen bg-[#1B0C4D] text-stone-300 flex flex-col fixed left-0 top-0 border-r border-stone-800 shrink-0">
      {/* Brand */}
      <div className="h-[72px] flex items-center justify-center px-6 border-b border-stone-800">
        <div className="relative w-full h-10 flex items-center justify-center">
          <Image 
            src={logo} 
            alt="Revotic TMS Logo" 
            fill
            className="object-contain" 
            style={{ filter: 'brightness(0) invert(1)' }}
            unoptimized 
          />
        </div>
      </div>

      {/* Workspace Selector */}
      <div className="p-6 pb-2">
        <button className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-stone-800/50 transition-colors">
          <div className="flex items-center space-x-3 text-left">
            <div className="h-8 w-8 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-sm">
              AS
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Revotic TMS</div>
              <div className="text-xs text-stone-500">Enterprise Workspace</div>
            </div>
          </div>
          <ChevronDown className="h-4 w-4 text-stone-500" />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-8">
        
        {/* Main Section */}
        <div>
          <div className="px-3 mb-2 text-[11px] font-bold tracking-wider text-stone-500 uppercase">
            Main
          </div>
          <div className="space-y-1">
            {mainNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive 
                      ? "bg-indigo-600 text-white shadow-sm" 
                      : "hover:bg-stone-800 hover:text-white"
                  }`}
                >
                  <item.icon className={`h-4.5 w-4.5 ${isActive ? "text-white" : "text-stone-400"}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Projects Section */}
        <div>
          <div className="px-3 mb-2 text-[11px] font-bold tracking-wider text-stone-500 uppercase">
            Projects
          </div>
          <div className="space-y-1">
            {projectsNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive 
                      ? "bg-stone-800 text-white" 
                      : "hover:bg-stone-800 hover:text-white"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <item.icon className={`h-4.5 w-4.5 ${isActive ? "text-white" : "text-stone-400"}`} />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className="bg-stone-800 text-stone-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Settings Section */}
        <div>
          <div className="px-3 mb-2 text-[11px] font-bold tracking-wider text-stone-500 uppercase">
            Settings
          </div>
          <div className="space-y-1">
            {settingsNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive 
                      ? "bg-stone-800 text-white" 
                      : "hover:bg-stone-800 hover:text-white"
                  }`}
                >
                  <item.icon className={`h-4.5 w-4.5 ${isActive ? "text-white" : "text-stone-400"}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

      </div>
      
      {/* User Profile Bar */}
      <div className="p-4 border-t border-stone-800">
        <div className="flex items-center justify-between p-2 rounded-xl bg-stone-800/30">
          <div className="flex items-center space-x-3 overflow-hidden">
            <div className="relative">
              <Image 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'Sayab'}&backgroundColor=e0e7ff`} 
                alt="User Avatar" 
                width={36} 
                height={36} 
                className="rounded-full bg-stone-700 object-cover border border-stone-600" 
                unoptimized
              />
              <div className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-emerald-500 rounded-full border-2 border-[#1B0C4D]"></div>
            </div>
            <div className="truncate text-left leading-tight">
              <div className="text-sm font-bold text-white truncate">{user?.name || "Sayab Abbasi"}</div>
              <div className="text-[10px] font-semibold text-stone-400 capitalize">{user?.role || "CEO"}</div>
            </div>
          </div>
          <button onClick={handleLogout} className="p-2 text-stone-400 hover:text-rose-400 transition-colors rounded-lg hover:bg-stone-800 shrink-0">
            <LogOut className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
