
import { ArrowUpRight, ArrowUp } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#151515] text-[#F6F4F0] px-6 pt-12 pb-8">
      <div className="max-w-7xl mx-auto">

        {/* TOP ROW */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-10 border-b border-white/10">

          <a
            href="#"
            className="text-2xl font-black tracking-[-0.06em] hover:text-[#F02D78] transition-colors"
          >
            FUSEN<span className="text-[#F02D78]">.</span>
          </a>

          <a
            href="#contact"
            className="group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-[#929292] hover:text-white transition-colors"
          >
            Let's Work Together
            <ArrowUpRight
              size={16}
              className="text-[#F02D78] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#929292] hover:text-white transition-colors"
          >
            Back to Top
            <span className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center group-hover:bg-[#F02D78] group-hover:border-[#F02D78] group-hover:text-white transition-all">
              <ArrowUp size={14} />
            </span>
          </button>

        </div>

        {/* BOTTOM ROW */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-7">

          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#777777]">
            © {new Date().getFullYear()} Fusen Chua. All rights reserved.
          </p>

          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#777777]">
            Handcrafted with <span className="text-[#F02D78]">Precision.</span>
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
