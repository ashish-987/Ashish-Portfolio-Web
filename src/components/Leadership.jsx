import { educationJourney } from '../data/portfolioData';

const EducationItem = ({ item, index }) => {
  const isEven = index % 2 === 0;

  return (
    <div className="relative flex flex-col md:flex-row items-center justify-between mb-8 sm:mb-12 md:mb-16 w-full group">
      {/* Timeline central dot */}
      <div className="absolute left-3 sm:left-4 md:left-1/2 -translate-x-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 bg-[#ff2a2a] rounded-full border-2 sm:border-4 border-black z-30 shadow-[0_0_15px_#ff2a2a] group-hover:scale-125 transition-transform duration-300 top-6 md:top-auto" />

      {/* Desktop Left Side / Mobile Content */}
      <div 
        data-aos={isEven ? "fade-right" : undefined}
        className={`w-full md:w-[45%] pl-8 sm:pl-10 md:pl-0 ${
          isEven ? 'block md:text-right' : 'hidden md:block'
        }`}
      >
        {isEven && (
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-6 hover:border-red-500/30 hover:shadow-[0_15px_35px_rgba(255,42,42,0.1)] transition-all duration-500">
            <div className="flex flex-wrap gap-1.5 sm:gap-2 items-center mb-2.5 sm:mb-3 md:justify-end">
              <span className="bg-[#ff2a2a]/20 text-[#ff2a2a] text-[9px] sm:text-[10px] font-black tracking-widest uppercase py-1 px-2.5 sm:px-3 rounded-full border border-[#ff2a2a]/30">
                {item.badge}
              </span>
              <span className="text-white/40 text-[11px] sm:text-xs font-mono font-bold tracking-wider">
                {item.period}
              </span>
            </div>
            
            <h3 className="text-white text-lg sm:text-xl font-black mb-1 tracking-tight group-hover:text-[#ff2a2a] transition-colors">
              {item.title}
            </h3>
            <p className="text-red-400 text-xs font-bold font-mono tracking-wider uppercase mb-2.5 sm:mb-3">
              {item.role}
            </p>
            <p className="text-white/60 text-xs sm:text-sm leading-relaxed font-medium">
              {item.description}
            </p>
          </div>
        )}
      </div>

      {/* Desktop Right Side / Mobile Content */}
      <div 
        data-aos={!isEven ? "fade-left" : undefined}
        className={`w-full md:w-[45%] pl-8 sm:pl-10 md:pl-0 ${
          !isEven ? 'block md:text-left' : 'hidden md:block'
        }`}
      >
        {!isEven && (
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-6 hover:border-red-500/30 hover:shadow-[0_15px_35px_rgba(255,42,42,0.1)] transition-all duration-500">
            <div className="flex flex-wrap gap-1.5 sm:gap-2 items-center mb-2.5 sm:mb-3 md:justify-start">
              <span className="bg-[#ff2a2a]/20 text-[#ff2a2a] text-[9px] sm:text-[10px] font-black tracking-widest uppercase py-1 px-2.5 sm:px-3 rounded-full border border-[#ff2a2a]/30">
                {item.badge}
              </span>
              <span className="text-white/40 text-[11px] sm:text-xs font-mono font-bold tracking-wider">
                {item.period}
              </span>
            </div>
            
            <h3 className="text-white text-lg sm:text-xl font-black mb-1 tracking-tight group-hover:text-[#ff2a2a] transition-colors">
              {item.title}
            </h3>
            <p className="text-red-400 text-xs font-bold font-mono tracking-wider uppercase mb-2.5 sm:mb-3">
              {item.role}
            </p>
            <p className="text-white/60 text-xs sm:text-sm leading-relaxed font-medium">
              {item.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const Leadership = () => {
  return (
    <section id="education" className="bg-[#0a0a0a] pt-16 sm:pt-24 pb-24 sm:pb-32 px-4 sm:px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]">
      
      {/* Torn paper divider at top */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-10 sm:h-14 md:h-20 fill-[#ff2a2a]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-20">
        
        {/* Header */}
        <div data-aos="fade-up" className="mb-12 sm:mb-16 md:mb-20 text-center">
          <div className="inline-block border border-white/20 rounded-full px-4 sm:px-5 py-1.5 text-xs sm:text-sm text-white/60 font-bold mb-4 sm:mb-6 shadow-sm bg-white/5 backdrop-blur-sm">
            Academic Milestones
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-3 sm:mb-4 uppercase">
            Education Journey
          </h2>
          <p className="text-white/50 text-sm sm:text-base md:text-lg max-w-lg mx-auto leading-relaxed">
            My academic foundation, specialized coursework in AI & ML, and continuous professional learning.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative w-full">
          {/* Vertical line */}
          <div className="absolute left-3 sm:left-4 md:left-1/2 -translate-x-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#ff2a2a] via-red-500/50 to-white/10" />

          {/* Timeline Items */}
          <div className="w-full">
            {educationJourney.map((item, index) => (
              <EducationItem key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Leadership;

