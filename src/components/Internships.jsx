import { internshipsList } from '../data/portfolioData';

const InternshipCard = ({ intern, index }) => (
  <div 
    data-aos="fade-up"
    data-aos-delay={index * 150}
    className="bg-black/25 backdrop-blur-md border border-white/15 rounded-3xl p-5 sm:p-7 md:p-8 hover:scale-[1.02] hover:bg-black/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 flex flex-col justify-between h-full"
  >
    <div>
      <div className="flex justify-between items-start mb-4 sm:mb-6 gap-2">
        <span className="text-white/60 text-[10px] sm:text-xs font-mono font-bold tracking-widest uppercase">
          {intern.duration}
        </span>
        <span className="bg-white/15 text-white text-[9px] sm:text-[10px] font-black tracking-widest uppercase py-1 px-3 rounded-full border border-white/20 shrink-0">
          Experience
        </span>
      </div>
      <h3 className="text-white text-xl sm:text-2xl font-black mb-1 tracking-tight">
        {intern.role}
      </h3>
      <p className="text-red-100 text-xs sm:text-sm font-black tracking-wide mb-4 sm:mb-6 uppercase">
        {intern.organization}
      </p>

      {/* Skills gained */}
      <div className="mb-6">
        <h4 className="text-white/70 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-2">Key Highlights:</h4>
        <ul className="text-white/90 text-xs sm:text-sm font-medium space-y-1 pl-4 list-disc">
          {intern.skills.map((skill, i) => (
            <li key={i}>{skill}</li>
          ))}
        </ul>
      </div>
    </div>

    {/* Technologies used */}
    <div className="pt-4 border-t border-white/15">
      <h4 className="text-white/70 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-2.5 sm:mb-3">Technologies:</h4>
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {intern.tech.map((t) => (
          <span 
            key={t}
            className="px-2.5 sm:px-3 py-1 text-[10px] sm:text-xs font-mono font-bold text-white bg-white/10 rounded-full border border-white/15 hover:bg-white/20 transition-all"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const Internships = () => {
  return (
    <section className="bg-[#ff2a2a] pt-16 sm:pt-24 pb-24 sm:pb-32 px-4 sm:px-6 md:px-12 w-full relative overflow-hidden font-sans">
      
      {/* Torn paper divider at top */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-10 sm:h-14 md:h-20 fill-[#0a0a0a]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-20">
        
        {/* Header */}
        <div data-aos="fade-up" className="mb-12 sm:mb-16 md:mb-20 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-black mb-3 sm:mb-4 tracking-tight uppercase">
            Practical Experience & Labs
          </h2>
          <p className="text-red-100 text-sm sm:text-base md:text-lg font-semibold max-w-lg mx-auto leading-relaxed">
            Hands-on technical projects, computer vision labs, and cloud development practices.
          </p>
        </div>

        {/* Internship Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {internshipsList.map((intern, index) => (
            <InternshipCard key={intern.organization} intern={intern} index={index} />
          ))}
        </div>

      </div>

      {/* Decorative stars */}
      <div className="absolute bottom-10 left-6 sm:left-10 text-black opacity-20 animate-pulse pointer-events-none">
        <svg className="w-12 h-12 sm:w-16 sm:h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default Internships;

