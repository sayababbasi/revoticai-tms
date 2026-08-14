import { Check } from "lucide-react";

export function FeaturesGrid() {
  const features = [
    "Project Management",
    "Task Management",
    "Team Management",
    "Team Chat",
    "Project Progress",
    "Task Assignment",
    "Due Dates",
    "Team Collaboration",
    "Notifications",
    "Search",
    "Workspace Management",
    "Responsive Workspace"
  ];

  return (
    <section className="py-24 bg-white border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1B0C4D] tracking-tight mb-4">
            Everything you need.
          </h2>
          <p className="text-stone-500">
            A comprehensive set of tools built specifically for managing teams and getting work done.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center space-x-3 bg-stone-50 rounded-xl p-4 border border-stone-100">
              <div className="h-6 w-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                <Check className="h-3.5 w-3.5" />
              </div>
              <span className="font-semibold text-stone-700 text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
