export function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Create your workspace",
      description: "Set up your organization and invite your team members. Create departments and assign roles securely."
    },
    {
      num: "02",
      title: "Organize your work",
      description: "Create projects, break them down into tasks, assign responsibilities, and set clear deadlines."
    },
    {
      num: "03",
      title: "Work together",
      description: "Communicate dynamically, track real-time progress, and keep everything perfectly in sync."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1B0C4D] tracking-tight mb-6">
            Get started in minutes.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="text-6xl font-black text-stone-100 mb-4 transition-colors group-hover:text-indigo-50">
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3 relative z-10">{step.title}</h3>
              <p className="text-stone-500 leading-relaxed relative z-10">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
