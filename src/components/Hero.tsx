import { ChevronDown, Sparkles } from 'lucide-react';

const Hero = () => {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e12] via-[#0f1419] to-[#000000]"></div>

      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[#FD802E] rounded-full filter blur-[120px] animate-pulse opacity-20"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#ff6b1a] rounded-full filter blur-[150px] animate-pulse delay-1000 opacity-15"></div>
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-[#FD802E] rounded-full filter blur-[140px] opacity-10 animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter drop-shadow-xl" style={{ textShadow: '0 20px 60px rgba(255, 255, 255, 0.1), 0 0 40px rgba(0, 0, 0, 0.8)' }}>
          UDAY KUMAR
        </h1>

        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#FD802E]"></div>
          <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#FD802E] to-[#ff9d5c] bg-clip-text text-transparent">
            Video Editor & VFX Artist
          </p>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#FD802E]"></div>
        </div>

        <div className="mb-10 backdrop-blur-2xl bg-gradient-to-br from-white/8 to-white/3 border border-white/20 rounded-3xl p-8 shadow-[0_20px_60px_0_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent"></div>
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          <p className="text-lg md:text-xl text-white leading-relaxed font-light relative z-10">
            Crafting cinematic visual experiences through cutting-edge video editing,
            motion graphics, and visual effects. Transforming raw concepts into masterpieces.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-14">
          <div className="flex items-center gap-2 backdrop-blur-2xl bg-gradient-to-br from-[#FD802E]/20 to-[#ff6b1a]/10 border border-[#FD802E]/40 px-6 py-3 rounded-full hover:from-[#FD802E]/30 hover:to-[#ff6b1a]/20 transition-all duration-300 shadow-[0_20px_40px_rgba(253,128,46,0.3),inset_0_1px_0_rgba(253,128,46,0.3)] hover:shadow-[0_20px_60px_rgba(253,128,46,0.5),inset_0_1px_0_rgba(253,128,46,0.4)] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FD802E]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <Sparkles size={20} className="text-[#FD802E] animate-spin relative z-10" style={{ animationDuration: '3s' }} />
            <span className="text-white font-medium relative z-10">5+ Years Excellence</span>
          </div>
          <div className="flex items-center gap-2 backdrop-blur-2xl bg-gradient-to-br from-[#FD802E]/20 to-[#ff6b1a]/10 border border-[#FD802E]/40 px-6 py-3 rounded-full hover:from-[#FD802E]/30 hover:to-[#ff6b1a]/20 transition-all duration-300 shadow-[0_20px_40px_rgba(253,128,46,0.3),inset_0_1px_0_rgba(253,128,46,0.3)] hover:shadow-[0_20px_60px_rgba(253,128,46,0.5),inset_0_1px_0_rgba(253,128,46,0.4)] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FD802E]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <Sparkles size={20} className="text-[#FD802E] relative z-10" />
            <span className="text-white font-medium relative z-10">VFX Specialist</span>
          </div>
        </div>

        <button
          onClick={scrollToAbout}
          className="group relative px-8 py-4 font-semibold rounded-full text-white overflow-hidden transition-all duration-300 transform hover:scale-110 shadow-[0_20px_60px_rgba(253,128,46,0.4),inset_0_1px_0_rgba(253,128,46,0.4)] hover:shadow-[0_25px_80px_rgba(253,128,46,0.6),inset_0_1px_0_rgba(253,128,46,0.5)] bg-gradient-to-br from-[#FD802E] to-[#ff6b1a] border border-[#FD802E]/50"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#FD802E]/0 via-white/40 to-[#FD802E]/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
          <span className="relative z-10 flex items-center justify-center gap-2">
            Explore My Portfolio
            <ChevronDown size={20} />
          </span>
        </button>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-[#FD802E] animate-bounce hover:scale-125 transition-transform duration-300 hover:text-[#ff9d5c]"
      >
        <ChevronDown size={40} className="drop-shadow-[0_0_15px_rgba(253,128,46,0.5)]" />
      </button>
    </section>
  );
};

export default Hero;
