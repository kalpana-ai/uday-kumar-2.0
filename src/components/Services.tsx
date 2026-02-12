import { Briefcase } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Services = () => {
  const titleAnim = useScrollAnimation();
  const services = [
    'Video Editing (Short-Form & Long-Form)',
    'AI Video Ads Creation',
    'Films Editing',
    'Kids Content Videos',
    'Song Lyrical Videos',
    'Wedding Invitation Videos',
    'VFX Works (Clean Plate & Motion Tracking)',
    'Real Estate Videos',
    'Promotional Videos',
    'Monthly Real Estate Update Videos',
  ];

  return (
    <section id="services" className="py-20 px-4 bg-gradient-to-b from-[#0a0e12] via-[#000000] to-[#0a0e12] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#FD802E] rounded-full blur-[150px]"></div>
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
            Services
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-[#FD802E]"></div>
            <div className="w-3 h-3 bg-[#FD802E] rounded-full shadow-[0_0_15px_rgba(253,128,46,0.6)]"></div>
            <div className="h-1 w-12 bg-gradient-to-l from-transparent to-[#FD802E]"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const cardAnim = useScrollAnimation();
            return (
              <div
                key={idx}
                ref={cardAnim.ref}
                className={`group backdrop-blur-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] hover:from-white/[0.12] hover:to-white/[0.05] p-6 rounded-3xl border border-white/10 hover:border-white/30 transition-all duration-1000 transform hover:-translate-y-2 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(255,255,255,0.1)] relative overflow-hidden ${
                  cardAnim.isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${Math.floor(idx / 3) * 100 + (idx % 3) * 150 + 200}ms` }}
              >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className="bg-gradient-to-br from-[#FD802E]/30 to-[#ff6b1a]/20 w-10 h-10 rounded-xl flex items-center justify-center border border-[#FD802E]/50 group-hover:shadow-[0_0_20px_rgba(253,128,46,0.5)] transition-all duration-300 flex-shrink-0">
                  <Briefcase size={20} className="text-[#FD802E]" />
                </div>
                <span className="text-white/90 font-medium">{service}</span>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
