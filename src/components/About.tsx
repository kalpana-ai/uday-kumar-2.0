import { Film, Palette, Zap } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About = () => {
  const titleAnim = useScrollAnimation();
  const leftContentAnim = useScrollAnimation();
  const rightContentAnim = useScrollAnimation();

  const highlights = [
    {
      icon: Film,
      title: 'Video Editing',
      description: 'Expert in cinematic cuts, storytelling, and both short-form and long-form content',
    },
    {
      icon: Zap,
      title: 'Visual Effects',
      description: 'Specializing in VFX, motion tracking, clean plate, and color grading',
    },
    {
      icon: Palette,
      title: 'Motion Graphics',
      description: 'Creating engaging motion graphics and promotional video content',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-[#0a0e12] via-[#000000] to-[#0a0e12] relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#FD802E] rounded-full blur-[150px] opacity-20"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div
          ref={titleAnim.ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            titleAnim.isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 drop-shadow-lg">
            About Me
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-[#FD802E]"></div>
            <div className="w-3 h-3 bg-[#FD802E] rounded-full shadow-[0_0_15px_rgba(253,128,46,0.6)]"></div>
            <div className="h-1 w-12 bg-gradient-to-l from-transparent to-[#FD802E]"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div
            ref={leftContentAnim.ref}
            className={`space-y-6 backdrop-blur-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/10 rounded-3xl p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] relative overflow-hidden transition-all duration-1000 delay-200 ${
              leftContentAnim.isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent"></div>
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            <p className="text-white/90 text-lg leading-relaxed relative z-10">
              I'm a passionate Video Editor and Visual Effects Artist with over 5 years of
              professional experience in transforming raw footage into compelling visual stories.
            </p>
            <p className="text-white/90 text-lg leading-relaxed relative z-10">
              My journey in visual storytelling combines technical expertise with creative vision,
              bringing concepts to life through cutting-edge editing techniques and stunning visual effects.
            </p>
            <p className="text-white/90 text-lg leading-relaxed relative z-10">
              From cinematic productions to AI video ads and real estate showcases, I deliver
              high-quality content that captivates audiences and exceeds client expectations.
            </p>
          </div>

          <div
            ref={rightContentAnim.ref}
            className={`backdrop-blur-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/10 p-8 rounded-3xl shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] relative overflow-hidden transition-all duration-1000 delay-300 ${
              rightContentAnim.isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent"></div>
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-white/90">Video Editing</span>
                <span className="text-[#FD802E] font-bold">Expert</span>
              </div>
              <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-white/10 shadow-inner">
                <div className="h-full bg-gradient-to-r from-[#FD802E] to-[#ff6b1a] w-[95%] rounded-full shadow-[0_0_20px_rgba(253,128,46,0.5)] transition-all duration-700 relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-white/10 to-transparent"></div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-white/90">Visual Effects</span>
                <span className="text-[#FD802E] font-bold">Expert</span>
              </div>
              <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-white/10 shadow-inner">
                <div className="h-full bg-gradient-to-r from-[#FD802E] to-[#ff6b1a] w-[90%] rounded-full shadow-[0_0_20px_rgba(253,128,46,0.5)] transition-all duration-700 relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-white/10 to-transparent"></div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-white/90">Motion Graphics</span>
                <span className="text-[#FD802E] font-bold">Advanced</span>
              </div>
              <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-white/10 shadow-inner">
                <div className="h-full bg-gradient-to-r from-[#FD802E] to-[#ff6b1a] w-[88%] rounded-full shadow-[0_0_20px_rgba(253,128,46,0.5)] transition-all duration-700 relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-white/10 to-transparent"></div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-white/90">Color Grading</span>
                <span className="text-[#FD802E] font-bold">Advanced</span>
              </div>
              <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-white/10 shadow-inner">
                <div className="h-full bg-gradient-to-r from-[#FD802E] to-[#ff6b1a] w-[85%] rounded-full shadow-[0_0_20px_rgba(253,128,46,0.5)] transition-all duration-700 relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-white/10 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => {
            const cardAnim = useScrollAnimation();
            return (
              <div
                key={index}
                ref={cardAnim.ref}
                className={`group backdrop-blur-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] hover:from-white/[0.12] hover:to-white/[0.05] p-8 rounded-3xl border border-white/10 hover:border-[#FD802E]/50 transition-all duration-700 transform hover:-translate-y-3 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(253,128,46,0.3)] relative overflow-hidden ${
                  cardAnim.isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150 + 400}ms` }}
              >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              <div className="bg-gradient-to-br from-[#FD802E]/30 to-[#ff6b1a]/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-[#FD802E]/50 group-hover:shadow-[0_0_30px_rgba(253,128,46,0.6)] transition-all duration-300 transform group-hover:scale-110 relative z-10">
                <highlight.icon size={32} className="text-[#FD802E]" />
              </div>
              <h3 className="text-2xl font-black text-white mb-3 relative z-10">{highlight.title}</h3>
              <p className="text-white/80 leading-relaxed relative z-10">{highlight.description}</p>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
