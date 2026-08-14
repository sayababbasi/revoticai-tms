export function TrustSection() {
  return (
    <section className="py-20 bg-white border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-10">
          Built for teams that want to work better
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-50 grayscale">
          {/* Category placeholders instead of fake logos */}
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-stone-300 rounded-md"></div>
            <span className="text-xl font-bold text-stone-600">Startups</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-stone-300 rounded-full"></div>
            <span className="text-xl font-bold text-stone-600">Agencies</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-stone-300 rounded-tl-xl rounded-br-xl"></div>
            <span className="text-xl font-bold text-stone-600">Remote Teams</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-stone-300 rounded-lg rotate-45 scale-75"></div>
            <span className="text-xl font-bold text-stone-600">Enterprises</span>
          </div>
        </div>
      </div>
    </section>
  );
}
