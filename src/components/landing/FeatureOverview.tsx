import { FolderKanban, Users, MessageSquare } from "lucide-react";

export function FeatureOverview() {
  const features = [
    {
      title: "Project Management",
      description: "Plan projects, organize tasks, track progress, and keep deadlines visible.",
      icon: <FolderKanban className="h-6 w-6 text-indigo-600" />,
      color: "bg-indigo-50 border-indigo-100"
    },
    {
      title: "Team Management",
      description: "Build teams, manage members, organize responsibilities, and understand who's working on what.",
      icon: <Users className="h-6 w-6 text-emerald-600" />,
      color: "bg-emerald-50 border-emerald-100"
    },
    {
      title: "Team Chat",
      description: "Keep project conversations connected to the work with direct and team communication.",
      icon: <MessageSquare className="h-6 w-6 text-purple-600" />,
      color: "bg-purple-50 border-purple-100"
    }
  ];

  return (
    <section id="features" className="py-24 bg-[#FAFAF9]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1B0C4D] tracking-tight mb-6">
            Everything your team needs to move work forward.
          </h2>
          <p className="text-lg text-stone-500">
            A single, unified workspace designed specifically to help organizations manage projects, coordinate teams, and collaborate seamlessly.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.title} 
              className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-4">{feature.title}</h3>
              <p className="text-stone-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
