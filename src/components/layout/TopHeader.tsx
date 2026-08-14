"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, Bell, Plus, Home, Folder, Users, CheckSquare } from "lucide-react";
import Image from "next/image";

export function TopHeader({ user }: { user?: any }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isNewMenuOpen, setIsNewMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsNewMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
  // Format the pathname to a nice title
  let title = "Dashboard";
  if (pathname.includes("/projects")) title = "Projects";
  else if (pathname.includes("/teams")) title = "Teams";
  else if (pathname.includes("/tasks")) title = "Tasks";
  else if (pathname.includes("/settings")) title = "Settings";

  return (
    <header className="h-[72px] bg-white border-b border-stone-200 flex items-center justify-between px-8 sticky top-0 z-20 shrink-0">
      
      {/* Page Title */}
      <div className="flex items-center space-x-2">
        <Home className="h-5 w-5 text-indigo-600" />
        <h1 className="text-lg font-bold text-stone-900 tracking-tight">{title}</h1>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-5">
        
        {/* Search */}
        <div className="relative group flex items-center">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-stone-400 group-focus-within:text-indigo-500 transition-colors" />
          </div>
          <input 
            type="text" 
            placeholder="Search projects, tasks..." 
            className="pl-10 pr-12 py-2 border border-stone-200 bg-stone-50/80 rounded-full text-sm w-72 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all text-stone-700 placeholder-stone-400"
          />
          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
            <span className="text-[10px] font-bold text-stone-400 border border-stone-200 bg-white px-1.5 py-0.5 rounded shadow-xs">⌘K</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="relative" ref={menuRef}>
          <button 
            onClick={() => setIsNewMenuOpen(!isNewMenuOpen)}
            className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-sm shadow-indigo-600/20 transition-all active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span>New</span>
          </button>
          
          {isNewMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-stone-100 py-1 z-50">
              <button onClick={() => { setIsNewMenuOpen(false); router.push("/dashboard/projects"); }} className="w-full flex items-center space-x-3 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50 hover:text-indigo-600 transition-colors text-left">
                <Folder className="h-4 w-4" />
                <span>Project</span>
              </button>
              <button onClick={() => { setIsNewMenuOpen(false); router.push("/dashboard/teams"); }} className="w-full flex items-center space-x-3 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50 hover:text-indigo-600 transition-colors text-left">
                <Users className="h-4 w-4" />
                <span>Team</span>
              </button>
              <button onClick={() => { setIsNewMenuOpen(false); router.push("/dashboard/tasks/all"); }} className="w-full flex items-center space-x-3 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50 hover:text-indigo-600 transition-colors text-left">
                <CheckSquare className="h-4 w-4" />
                <span>Task</span>
              </button>
            </div>
          )}
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-stone-400 hover:text-stone-600 transition-colors rounded-full hover:bg-stone-100">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-3.5 w-3.5 bg-rose-500 rounded-full border-2 border-white flex items-center justify-center text-[8px] font-bold text-white">8</span>
        </button>

        {/* User Profile */}
        <div className="flex items-center space-x-2 pl-2 border-l border-stone-200">
          <button className="h-9 w-9 rounded-full bg-stone-100 border-2 border-white ring-2 ring-stone-100 overflow-hidden shrink-0">
            <Image 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sayab&backgroundColor=e0e7ff" 
              alt="User Avatar" 
              width={36} 
              height={36} 
              className="h-full w-full object-cover" 
              unoptimized
            />
          </button>
          <div className="hidden sm:block text-left leading-tight">
            <div className="text-sm font-bold text-stone-900">{user?.name || "User"}</div>
            <div className="text-xs font-semibold text-stone-500 capitalize">{user?.role || "Employee"}</div>
          </div>
        </div>
      </div>

    </header>
  );
}
