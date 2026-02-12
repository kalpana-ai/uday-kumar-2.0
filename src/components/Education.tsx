import { GraduationCap, Award } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Education = () => {
  const titleAnim = useScrollAnimation();
  const education = [
    {
      degree: 'BSc (Bachelor of Science)',
      institution: 'Andhra University',
      period: '2013 – 2016',
      icon: GraduationCap,
    },
    {
      degree: 'Professional Diploma in VFX',
      institution: 'Reliance Education',
      period: '2014 – 2017',
      icon: Award,
    },
    {
      degree: 'Diploma in Cinematography (D.FTech)',
      institution: 'FTIH Hyderabad',
      period: '2019 – 2020',
      icon: Award,
    },
  ];

  return (
    <section id="education" className="py-20 px-4 bg-gradient-to-b from-[#0a0e12] via-[#000000] to-[#0a0e12] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-[#FD802E] rounded-full blur-[150px] transform -translate-x-1/2"></div>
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
            Education
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-[#FD802E]"></div>
            <div className="w-3 h-3 bg-[#FD802E] rounded-full shadow-[0_0_15px_rgba(253,128,46,0.6)]"></div>
            <div className="h-1 w-12 bg-gradient-to-l from-transparent to-[#FD802E]"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {education.map((edu, index) => {
            const cardAnim = useScrollAnimation();
            return (
              <div
                key={index}
                ref={cardAnim.ref}
                className={`group backdrop-blur-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] hover:from-white/[0.12] hover:to-white/[0.05] p-8 rounded-3xl border border-white/10 hover:border-white/30 transition-all duration-1000 transform hover:-translate-y-3 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(255,255,255,0.1)] relative overflow-hidden ${
                  cardAnim.isVisible
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-90'
                }`}
                style={{ transitionDelay: `${index * 150 + 200}ms` }}
              >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              <div className="bg-gradient-to-br from-[#FD802E]/40 to-[#ff6b1a]/30 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-[0_0_30px_rgba(253,128,46,0.6)] transition-all duration-300 transform group-hover:scale-110 relative z-10 border border-[#FD802E]/50">
                <edu.icon size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 relative z-10">{edu.degree}</h3>
              <p className="text-white/70 font-semibold mb-3 relative z-10">{edu.institution}</p>
              <p className="text-white/70 text-sm relative z-10">{edu.period}</p>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
