import { Briefcase, Calendar } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Experience = () => {
  const titleAnim = useScrollAnimation();
  const experiences = [
    {
      role: 'Video Editor & Graphic Designer',
      company: 'Parkyd Digital',
      period: '2024 – Present',
      description: 'Leading video editing and graphic design projects for digital marketing campaigns',
    },
    {
      role: 'Visual Effect Expert',
      company: 'ICAR-NAARM',
      period: '2024',
      description: 'Specialized in creating advanced visual effects for agricultural research presentations',
    },
    {
      role: 'Motion Graphic Video Editor',
      company: 'Mantra',
      period: '2023 – 2024',
      description: 'Developed engaging motion graphics and animated content for brand campaigns',
    },
    {
      role: 'VFX Artist & Video Editor',
      company: 'Gattu Productions',
      period: '2023',
      description: 'Created stunning visual effects and edited content for film productions',
    },
    {
      role: 'Freelance Video Editor',
      company: 'Independent',
      period: '2019 – 2024',
      description: 'Delivered high-quality video editing services for diverse clients across multiple industries',
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-gradient-to-b from-[#0a0e12] via-[#000000] to-[#0a0e12] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#FD802E] rounded-full blur-[150px]"></div>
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
            Experience
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-[#FD802E]"></div>
            <div className="w-3 h-3 bg-[#FD802E] rounded-full shadow-[0_0_15px_rgba(253,128,46,0.6)]"></div>
            <div className="h-1 w-12 bg-gradient-to-l from-transparent to-[#FD802E]"></div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#FD802E] via-[#ff6b1a]/60 to-transparent transform md:-translate-x-1/2 shadow-[0_0_20px_rgba(253,128,46,0.5)]"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const expAnim = useScrollAnimation();
              return (
                <div
                  key={index}
                  ref={expAnim.ref}
                  className={`relative flex flex-col md:flex-row gap-8 items-start group transition-all duration-1000 ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  } ${
                    expAnim.isVisible
                      ? 'opacity-100 translate-x-0'
                      : index % 2 === 0
                      ? 'opacity-0 translate-x-10'
                      : 'opacity-0 -translate-x-10'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                <div className="absolute left-8 md:left-1/2 w-5 h-5 bg-gradient-to-br from-[#FD802E] to-[#ff6b1a] rounded-full transform -translate-x-1/2 border-4 border-black shadow-[0_0_20px_rgba(253,128,46,0.5)] group-hover:scale-125 group-hover:shadow-[0_0_30px_rgba(253,128,46,0.8)] transition-all duration-300"></div>

                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                  <div className="ml-16 md:ml-0">
                    <div className="inline-flex items-center gap-2 backdrop-blur-2xl bg-gradient-to-br from-[#FD802E]/20 to-[#ff6b1a]/10 px-4 py-2 rounded-full mb-4 border border-[#FD802E]/40 group-hover:border-[#FD802E]/60 transition-colors duration-300 shadow-[0_4px_16px_rgba(253,128,46,0.3)] relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#FD802E]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <Calendar size={16} className="text-[#FD802E] relative z-10" />
                      <span className="text-[#FD802E] text-sm font-semibold relative z-10">{exp.period}</span>
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="ml-16 md:ml-0 backdrop-blur-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] hover:from-white/[0.12] hover:to-white/[0.05] p-6 rounded-3xl border border-white/10 hover:border-white/30 transition-all duration-500 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] group-hover:shadow-[0_20px_60px_rgba(255,255,255,0.1)] transform group-hover:-translate-y-2 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                    <div className="flex items-start gap-3 mb-3 relative z-10">
                      <div className="bg-gradient-to-br from-[#FD802E]/30 to-[#ff6b1a]/20 p-2 rounded-xl border border-[#FD802E]/50 group-hover:shadow-[0_0_20px_rgba(253,128,46,0.5)] transition-all duration-300">
                        <Briefcase size={20} className="text-[#FD802E]" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                        <p className="text-white/60 font-semibold">{exp.company}</p>
                      </div>
                    </div>
                    <p className="text-white/80 leading-relaxed relative z-10">{exp.description}</p>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
