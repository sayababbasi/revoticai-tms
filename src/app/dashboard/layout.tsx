import { Sidebar } from "@/components/layout/Sidebar";
import { TopHeader } from "@/components/layout/TopHeader";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getSession();
  
  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans flex">
      {/* Fixed Left Sidebar */}
      <Sidebar user={user} />
      
      {/* Main Content Area */}
      <div className="pl-[260px] flex-1 flex flex-col min-h-screen min-w-0">
        <TopHeader user={user} />
        <main className="flex-1 relative">
          {children}
        </main>
      </div>
    </div>
  );
}
