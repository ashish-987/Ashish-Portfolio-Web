import stackImage from '../assets/about/ashish-avatar.png';
import { aboutContent } from '../data/portfolioData';

// Tech stack SVG icons for Ashish (Python, C++, Azure AI/ML)
const PythonIcon = () => (
  <div className="flex flex-col items-center gap-1.5 sm:gap-2">
    <svg className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#3776AB" d="M63.15 2.1c-16.7 0-26.65 7.4-26.65 21.6v15.9h27.1v3.9H23.5C9.4 43.5 0 54.1 0 70.35c0 16.5 10.3 27 26.5 27h7.25v-13.8c0-12.8 11.25-23.75 24.3-23.75h26.75v-27.1c0-13.3-11.2-24.8-24.65-24.8zm-14.7 9.8c3.2 0 5.8 2.6 5.8 5.8s-2.6 5.8-5.8 5.8-5.8-2.6-5.8-5.8 2.6-5.8 5.8-5.8z"/>
      <path fill="#FFD43B" d="M64.85 125.9c16.7 0 26.65-7.4 26.65-21.6v-15.9H64.4v-3.9h40.1c14.1 0 23.5-10.6 23.5-26.85 0-16.5-10.3-27-26.5-27h-7.25v13.8c0 12.8-11.25 23.75-24.3 23.75H43.2v27.1c0 13.3 11.2 24.8 24.65 24.8zm14.7-9.8c-3.2 0-5.8-2.6-5.8-5.8s2.6-5.8 5.8-5.8 5.8 2.6 5.8 5.8-2.6 5.8-5.8 5.8z"/>
    </svg>
    <span className="text-[11px] sm:text-xs font-bold text-white/90 uppercase tracking-wider">Python</span>
  </div>
);

const CppIcon = () => (
  <div className="flex flex-col items-center gap-1.5 sm:gap-2">
    <svg className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#00599C" d="M64 4.5L11.5 34.8v60.7L64 125.8l52.5-30.3V34.8L64 4.5z"/>
      <path fill="#004482" d="M64 4.5v121.3l52.5-30.3V34.8L64 4.5z"/>
      <path fill="#659AD2" d="M64 21.2L26 43.1v44.1l38 21.9 38-21.9V43.1L64 21.2z"/>
      <path fill="#FFFFFF" d="M53.5 77.2c-7.3 0-13.2-5.9-13.2-13.2s5.9-13.2 13.2-13.2c4.4 0 8.3 2.2 10.7 5.5l7.5-5.2c-4.4-5.6-11-9.2-18.2-9.2C40.6 42.1 30 52.7 30 65.6s10.6 23.5 23.5 23.5c7.2 0 13.8-3.6 18.2-9.2l-7.5-5.2c-2.4 3.3-6.3 5.5-10.7 5.5zm27.8-15.4v-7.3h-4.4v7.3h-7.3v4.4h7.3v7.3h4.4v-7.3h7.3v-4.4h-7.3zm19.1 0v-7.3h-4.4v7.3h-7.3v4.4h7.3v7.3h4.4v-7.3h7.3v-4.4h-7.3z"/>
    </svg>
    <span className="text-[11px] sm:text-xs font-bold text-white/90 uppercase tracking-wider">C++</span>
  </div>
);

const AzureAiIcon = () => (
  <div className="flex flex-col items-center gap-1.5 sm:gap-2">
    <svg className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      {/* Azure Cloud Shape */}
      <path fill="#0078D4" d="M90.8 45.4C88.2 26.6 72 12 52.4 12 35.6 12 21.2 22.8 16.4 38.6 7.2 40.8 0 49.2 0 59.6 0 71.8 9.8 81.6 22 81.6h67.6c20.8 0 37.6-16.8 37.6-37.6 0-18.6-13.6-34-31.6-36.2-.8-.4-1.6-.7-2.4-.9 4.8 11.7 4.2 25.1-2.4 36.5v2zm-2.4-7.8c0 16.6-13.4 30-30 30s-30-13.4-30-30 13.4-30 30-30 30 13.4 30 30z"/>
      <path fill="#50E6FF" d="M60.8 42.4L78 26l-14 38 18-6-30 40 8-32-16 4z"/>
    </svg>
    <span className="text-[11px] sm:text-xs font-bold text-white/90 uppercase tracking-wider">AI & Cloud</span>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-16 sm:pt-20 pb-28 sm:pb-36 md:pb-40 px-4 sm:px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 sm:gap-12 md:gap-16 items-center md:items-start">
        
        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full md:w-[320px] lg:w-[350px] shrink-0 mt-8 sm:mt-12 md:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[240px] sm:max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={stackImage} 
                  alt="Ashish Kumar Rawat — AI & ML Engineer" 
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-4 md:mt-0 relative z-20 text-center md:text-left">
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-black mb-4 tracking-tight">{aboutContent.heading}</h2>
          <p 
            className="text-base sm:text-lg font-bold mb-8 sm:mb-12 leading-relaxed max-w-3xl text-red-50 text-left"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          {/* Horizontal Skills Row */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 sm:gap-8 md:gap-10 mt-6 sm:mt-8">
            <div data-aos="zoom-in" data-aos-delay="300" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <PythonIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="450" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <CppIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="600" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <AzureAiIcon />
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-10 sm:h-14 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-6 sm:right-10 md:right-20 text-black opacity-30 animate-pulse pointer-events-none">
        <svg className="w-10 h-10 sm:w-16 sm:h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-28 sm:bottom-32 left-4 md:left-20 text-black opacity-30 animate-pulse pointer-events-none" style={{ animationDelay: '1s' }}>
        <svg className="w-12 h-12 sm:w-20 sm:h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;

