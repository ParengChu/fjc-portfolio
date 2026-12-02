
import { CheckCircle2, ArrowUpRight } from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Languages",
    list: ["TypeScript", "JavaScript", "HTML5", "CSS/SCSS"]
  },
  {
    number: "02",
    title: "Frontend",
    list: ["React", "Next.js", "Tailwind"]
  },
  {
    number: "03",
    title: "CMS & Platforms",
    list: ["WordPress", "WooCommerce", "Vercel"]
  },
  {
    number: "04",
    title: "Full Stack",
    list: ["Node.js", "Express", "MongoDB", "PostgreSQL"]
  }
];

const expertise = [
  "High-Performance React Architectures",
  "Conversion-Optimized Interfaces",
  "Headless WordPress Ecosystems"
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#E8E8E8] px-6 py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADING */}
        <div className="mb-16 md:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[2px] bg-[#F02D78]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#777777]">
              Capabilities
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-[-0.07em] leading-[0.9] text-[#151515]">
              Strategic
              <br />
              Tech <span className="text-[#929292]">Stack.</span>
            </h2>

            <p className="max-w-sm text-sm md:text-base text-[#777777] leading-relaxed">
              Technologies and tools I use to build functional, scalable, and
              thoughtful digital experiences.
            </p>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">

          {/* SKILL GROUPS */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">

            {skillGroups.map((skill) => (
              <div
                key={skill.number}
                className="group min-h-[190px] p-7 bg-white/60 border border-[#D1D1D1] rounded-xl transition-all duration-300 hover:bg-white hover:border-[#AFAFAF] hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="text-[10px] font-bold tracking-widest text-[#A0A0A0]">
                    {skill.number}
                  </span>

                  <ArrowUpRight
                    size={17}
                    className="text-[#AAAAAA] transition-all duration-300 group-hover:text-[#F02D78] group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>

                <h3 className="text-lg font-bold tracking-tight text-[#151515] mb-4">
                  {skill.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {skill.list.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-medium text-[#777777] px-2.5 py-1.5 bg-[#EDEDED] rounded-md transition-colors duration-300 group-hover:bg-[#F2F2F2] group-hover:text-[#333333]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}

          </div>

          {/* EXPERTISE PANEL */}
          <div className="lg:col-span-5 relative flex flex-col justify-between bg-[#151515] text-white rounded-2xl p-8 md:p-10 overflow-hidden">

            <div>
              <div className="flex items-center justify-between mb-12">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#929292]">
                  What I Focus On
                </span>

                <span className="w-2 h-2 rounded-full bg-[#F02D78]" />
              </div>

              <h3 className="text-4xl md:text-5xl font-black tracking-[-0.06em] leading-[0.95] mb-7">
                Areas of
                <br />
                <span className="text-[#929292]">Expertise.</span>
              </h3>

              <p className="text-sm md:text-base text-[#929292] leading-relaxed max-w-sm mb-12">
                Focused on building robust digital assets that drive growth.
                My approach combines technical rigor with business intelligence.
              </p>
            </div>

            <div className="space-y-0">
              {expertise.map((item, index) => (
                <div
                  key={item}
                  className="group flex items-center gap-4 py-5 border-t border-white/10"
                >
                  <div className="w-7 h-7 shrink-0 rounded-full bg-white/5 flex items-center justify-center transition-colors duration-300 group-hover:bg-[#F02D78]/20">
                    <CheckCircle2
                      size={15}
                      className="text-[#929292] transition-colors duration-300 group-hover:text-[#F02D78]"
                    />
                  </div>

                  <span className="text-sm md:text-base font-medium text-[#D5D5D5] transition-colors duration-300 group-hover:text-white">
                    {item}
                  </span>

                  <span className="ml-auto text-[10px] text-[#666666] font-bold">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
