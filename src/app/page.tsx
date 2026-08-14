import { getSession } from "@/lib/auth";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { ProductPreview } from "@/components/landing/ProductPreview";
import { TrustSection } from "@/components/landing/TrustSection";
import { FeatureOverview } from "@/components/landing/FeatureOverview";
import { ProjectManagementSection } from "@/components/landing/ProjectManagementSection";
import { TeamManagementSection } from "@/components/landing/TeamManagementSection";
import { TeamChatSection } from "@/components/landing/TeamChatSection";
import { UnifiedWorkspaceSection } from "@/components/landing/UnifiedWorkspaceSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { ProductivitySection } from "@/components/landing/ProductivitySection";
import { FeaturesGrid } from "@/components/landing/FeaturesGrid";
import { SecuritySection } from "@/components/landing/SecuritySection";
import { PricingSection } from "@/components/landing/PricingSection";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Revotic TMS — Project Management & Team Collaboration",
  description: "Revotic TMS is a modern workspace for managing projects, teams, tasks, and conversations in one place.",
};

export default async function HomePage() {
  const session = await getSession();
  const hasSession = !!session;

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FAFAF9] selection:bg-indigo-500/30">
      <Navbar hasSession={hasSession} />
      
      <main className="flex-1">
        <Hero hasSession={hasSession} />
        <ProductPreview />
        <TrustSection />
        <FeatureOverview />
        
        <ProjectManagementSection />
        <TeamManagementSection />
        <TeamChatSection />
        
        <UnifiedWorkspaceSection />
        
        <HowItWorks />
        <ProductivitySection />
        <FeaturesGrid />
        
        <SecuritySection />
        <PricingSection />
        <FAQ />
        
        <FinalCTA hasSession={hasSession} />
      </main>

      <Footer />
    </div>
  );
}
