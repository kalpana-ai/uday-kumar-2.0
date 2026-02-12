import { Mail, Linkedin, Twitter, Send } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useState, FormEvent } from 'react';

const Contact = () => {
  const titleAnim = useScrollAnimation();
  const formAnim = useScrollAnimation();
  const socialAnim = useScrollAnimation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const whatsappNumber = '917828764588';
    const whatsappMessage = `*New Contact Form Message*%0A%0A*Name:* ${encodeURIComponent(formData.name)}%0A*Email:* ${encodeURIComponent(formData.email)}%0A*Subject:* ${encodeURIComponent(formData.subject)}%0A%0A*Message:*%0A${encodeURIComponent(formData.message)}`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    window.open(whatsappURL, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const socialLinks = [
    { icon: Mail, label: 'Email', href: 'mailto:udayneww73@gmail.com', color: 'hover:text-white/80' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/b-uday-k-1085711a1/?trk=opento_sprofile_details', color: 'hover:text-white/80' },
    { icon: Twitter, label: 'Twitter', href: 'https://x.com/udayhanudas', color: 'hover:text-white/80' },
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-b from-[#0a0e12] via-[#000000] to-[#0a0e12] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#FD802E] rounded-full blur-[150px]"></div>
        <div className="absolute top-20 right-20 w-80 h-80 bg-[#ff6b1a] rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div
          ref={titleAnim.ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            titleAnim.isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 drop-shadow-lg">
            Get In Touch
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-[#FD802E]"></div>
            <div className="w-3 h-3 bg-[#FD802E] rounded-full shadow-[0_0_15px_rgba(253,128,46,0.6)]"></div>
            <div className="h-1 w-12 bg-gradient-to-l from-transparent to-[#FD802E]"></div>
          </div>
          <p className="text-white text-lg">
            Ready to collaborate? Let's bring your creative vision to life together
          </p>
        </div>

        <div
          ref={formAnim.ref}
          className={`backdrop-blur-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-8 md:p-12 rounded-3xl border border-white/10 mb-12 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] relative overflow-hidden transition-all duration-1000 ${
            formAnim.isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent"></div>
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white mb-3 font-semibold">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl backdrop-blur-2xl bg-black/40 border border-white/20 text-white placeholder-white/40 focus:border-[#FD802E]/60 focus:outline-none focus:ring-2 focus:ring-[#FD802E]/30 focus:shadow-[0_0_20px_rgba(253,128,46,0.3)] transition-all duration-300"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div>
                <label className="block text-white mb-3 font-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl backdrop-blur-2xl bg-black/40 border border-white/20 text-white placeholder-white/40 focus:border-[#FD802E]/60 focus:outline-none focus:ring-2 focus:ring-[#FD802E]/30 focus:shadow-[0_0_20px_rgba(253,128,46,0.3)] transition-all duration-300"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-white mb-3 font-semibold">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl backdrop-blur-2xl bg-black/40 border border-white/20 text-white placeholder-white/40 focus:border-[#FD802E]/60 focus:outline-none focus:ring-2 focus:ring-[#FD802E]/30 focus:shadow-[0_0_20px_rgba(253,128,46,0.3)] transition-all duration-300"
                placeholder="Project Inquiry"
                required
              />
            </div>

            <div>
              <label className="block text-white mb-3 font-semibold">Message</label>
              <textarea
                rows={6}
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl backdrop-blur-2xl bg-black/40 border border-white/20 text-white placeholder-white/40 focus:border-[#FD802E]/60 focus:outline-none focus:ring-2 focus:ring-[#FD802E]/30 focus:shadow-[0_0_20px_rgba(253,128,46,0.3)] transition-all duration-300 resize-none"
                placeholder="Tell me about your project..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-[#FD802E] to-[#ff6b1a] text-white rounded-xl font-semibold shadow-[0_20px_60px_rgba(253,128,46,0.4)] hover:shadow-[0_20px_80px_rgba(253,128,46,0.6)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 relative overflow-hidden group border border-[#FD802E]/50"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#FD802E]/0 via-white/30 to-[#FD802E]/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
              <Send size={20} className="relative z-10" />
              <span className="relative z-10">Send Message</span>
            </button>
          </form>
        </div>

        <div
          ref={socialAnim.ref}
          className={`flex justify-center gap-6 mb-12 transition-all duration-1000 ${
            socialAnim.isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target={link.label !== 'Email' ? '_blank' : undefined}
              rel={link.label !== 'Email' ? 'noopener noreferrer' : undefined}
              className="group backdrop-blur-2xl bg-gradient-to-br from-[#FD802E]/20 to-[#ff6b1a]/10 hover:from-[#FD802E]/30 hover:to-[#ff6b1a]/20 p-4 rounded-full border border-[#FD802E]/40 hover:border-[#FD802E]/60 text-[#FD802E] hover:text-white transition-all duration-300 transform hover:scale-125 shadow-[0_8px_24px_rgba(253,128,46,0.3)] hover:shadow-[0_8px_32px_rgba(253,128,46,0.5)] relative overflow-hidden"
              aria-label={link.label}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#FD802E]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <link.icon size={24} className="transition-transform duration-300 group-hover:rotate-12 relative z-10" />
            </a>
          ))}
        </div>

        <div className="text-center">
          <p className="text-white/70 text-sm">
            &copy; {new Date().getFullYear()} Uday Kumar. Crafting visual excellence.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
