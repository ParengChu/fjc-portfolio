
import { useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  ArrowRight,
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react';
import contact from '../../data/contact.json';

const Contact = () => {
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => setFormStatus('success'), 1500);
  };

  const socialLinks = [
    { icon: Github, link: contact.github, label: 'GitHub' },
    { icon: Linkedin, link: contact.linkedin, label: 'LinkedIn' }
  ];

  return (
    <section
      id="contact"
      className="bg-[#E8E8E8] text-[#151515] px-6 py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADER */}
        <div className="mb-16 md:mb-20">
          <div className="flex items-center gap-3 mb-7">
            <span className="w-8 h-[2px] bg-[#F02D78]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#929292]">
              Get In Touch
            </span>
          </div>

          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-[-0.08em] leading-[0.85]">
            {contact.title}
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-14 lg:gap-20 items-start">

          {/* CONTACT INFORMATION */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-lg md:text-xl text-[#777777] leading-relaxed max-w-md mb-12">
                {contact.description}
              </p>

              <div className="space-y-5">
                <a
                  href={`mailto:${contact.email}`}
                  className="group inline-flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-[#151515] text-white flex items-center justify-center transition-colors duration-300 group-hover:bg-[#F02D78]">
                    <Mail size={19} />
                  </div>

                  <div>
                    <span className="block text-[9px] uppercase tracking-[0.2em] text-[#929292] mb-1">
                      Email Me
                    </span>
                    <span className="font-semibold text-sm md:text-base underline decoration-[#BFC3C7] underline-offset-4 group-hover:decoration-[#F02D78] transition-colors">
                      {contact.email}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="text-[#929292] ml-2 transition-all group-hover:text-[#F02D78] group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>

            <div className="mt-16">
              <span className="block text-[9px] font-bold uppercase tracking-[0.25em] text-[#929292] mb-5">
                Find Me Online
              </span>

              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-12 h-12 rounded-full border border-[#C5C5C5] flex items-center justify-center text-[#151515] transition-all duration-300 hover:bg-[#151515] hover:text-white hover:border-[#151515] hover:-translate-y-1"
                  >
                    <social.icon size={19} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-7 md:p-12 border border-[#DADADA] shadow-[0_20px_60px_rgba(0,0,0,0.04)]">

            {formStatus === 'success' ? (
              <div className="text-center py-12 md:py-16">
                <div className="w-16 h-16 bg-[#F02D78]/10 text-[#F02D78] rounded-full flex items-center justify-center mx-auto mb-7">
                  <CheckCircle2 size={32} />
                </div>

                <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-4">
                  Transmission Successful
                </h3>

                <p className="text-sm md:text-base text-[#929292] leading-relaxed max-w-sm mx-auto mb-8">
                  Your inquiry has been received. I'll respond within one business day.
                </p>

                <button
                  onClick={() => setFormStatus('idle')}
                  className="text-xs font-black uppercase tracking-[0.2em] text-[#F02D78] hover:text-[#151515] transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">

                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl md:text-3xl font-black tracking-tight">
                    Let's Talk.
                  </h3>

                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#929292]">
                    Contact Form
                  </span>
                </div>

                <div className="space-y-3">
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#929292]">
                    Full Name
                  </label>

                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    className="w-full px-0 py-4 bg-transparent border-b border-[#DADADA] focus:border-[#F02D78] transition-colors focus:outline-none font-medium text-base placeholder:text-[#BFC3C7]"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#929292]">
                    Email Address
                  </label>

                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    className="w-full px-0 py-4 bg-transparent border-b border-[#DADADA] focus:border-[#F02D78] transition-colors focus:outline-none font-medium text-base placeholder:text-[#BFC3C7]"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#929292]">
                    Message
                  </label>

                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your project..."
                    className="w-full px-0 py-4 bg-transparent border-b border-[#DADADA] focus:border-[#F02D78] transition-colors focus:outline-none font-medium text-base resize-none placeholder:text-[#BFC3C7]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full py-5 px-7 bg-[#151515] text-white font-bold uppercase tracking-[0.15em] text-xs rounded-xl hover:bg-[#F02D78] transition-all duration-300 active:scale-[0.99] disabled:opacity-70 flex items-center justify-center gap-3"
                >
                  {formStatus === 'submitting'
                    ? 'Transmitting...'
                    : 'Send Inquiry'}

                  <ArrowRight size={17} />
                </button>

              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
