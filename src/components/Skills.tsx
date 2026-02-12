import { Sparkles } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Skills = () => {
  const titleAnim = useScrollAnimation();
  const contentAnim = useScrollAnimation();
  const skills = [
    'Advanced Video Editing',
    'Visual Effects (VFX)',
    'Motion Tracking & Clean Plate',
    'Motion Graphics',
    'Cinematic Storytelling',
    'Color Grading',
    'Ad Film Editing',
    'Real Estate Video Production',
    'Promotional Content Creation',
    'Sound Design & Sync Editing',
    'Creative Direction',
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-b from-[#0a0e12] via-[#000000] to-[#0a0e12] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-[#FD802E] rounded-full blur-[150px]"></div>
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
            Skills & Expertise
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-[#FD802E]"></div>
            <div className="w-3 h-3 bg-[#FD802E] rounded-full shadow-[0_0_15px_rgba(253,128,46,0.6)]"></div>
            <div className="h-1 w-12 bg-gradient-to-l from-transparent to-[#FD802E]"></div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div
            ref={contentAnim.ref}
            className={`backdrop-blur-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] hover:from-white/[0.12] hover:to-white/[0.05] p-8 md:p-12 rounded-3xl border border-white/10 hover:border-white/30 transition-all duration-1000 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(255,255,255,0.1)] relative overflow-hidden ${
              contentAnim.isVisible
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-95'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            <div className="flex items-center gap-4 mb-8 justify-center relative z-10">
              <div className="bg-gradient-to-br from-[#FD802E]/40 to-[#ff6b1a]/30 w-16 h-16 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(253,128,46,0.4)] transition-all duration-300 transform hover:scale-110 border border-[#FD802E]/50">
                <Sparkles size={32} className="text-white" />
              </div>
              <h3 className="text-3xl font-black text-white">Core Skills</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 relative z-10">
              {skills.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-3 group/skill">
                  <div className="w-2 h-2 bg-gradient-to-br from-[#FD802E] to-[#ff6b1a] rounded-full group-hover/skill:shadow-[0_0_15px_rgba(253,128,46,0.6)] transition-all duration-300 flex-shrink-0"></div>
                  <span className="text-white/90 text-lg transition-colors duration-300 group-hover/skill:text-[#FD802E]">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
