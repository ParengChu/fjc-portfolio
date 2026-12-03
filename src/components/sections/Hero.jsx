
import { ArrowUpRight, ArrowRight } from "lucide-react";
import hero from "../../data/hero.json";

const skills = [
  "React.js",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB"
];

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#E8E8E8] px-6 pt-28 pb-20"
    >
      <div className="max-w-[1400px] w-full mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] items-center gap-14 lg:gap-20">

          {/* LEFT CONTENT */}
          <div className="relative z-10">

            {/* Intro Label */}
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <span className="w-8 h-[2px] bg-[#F02D78]" />

              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#666666]">
                Full-Stack Developer
              </span>


              
            </div>

            {/* Headline */}
            <h1 className="text-[clamp(3.8rem,8vw,7.8rem)] font-black tracking-[-0.085em] leading-[0.82] text-[#151515] mb-9">
              {hero.headline}
              <span className="text-[#F02D78]">.</span>
            </h1>

            {/* Professional Positioning */}
            <h2 className="max-w-xl text-2xl sm:text-3xl font-semibold tracking-[-0.045em] leading-[1.15] text-[#303030] mb-6">
              Building modern web applications that solve real problems.
            </h2>

            <p className="max-w-lg text-base text-[#777777] leading-[1.85] mb-7">
              I develop responsive frontend experiences and functional
              full-stack applications using modern web technologies,
              combining clean code, thoughtful design, and practical solutions.
            </p>

            {/* Availability */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-9">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#555555]">
                <span className="w-2 h-2 rounded-full bg-[#F02D78]" />
                Open to full-time opportunities
              </span>

              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#888888]">
                Available for freelance
              </span>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-x-2 gap-y-2 max-w-xl mb-11">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-2 text-[11px] font-semibold tracking-wide text-[#555555] border border-[#C7C7C7] rounded-md transition-all duration-300 hover:bg-[#151515] hover:text-white hover:border-[#151515] cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-5">
              <button
                onClick={() =>
                  document.getElementById("projects")?.scrollIntoView({
                    behavior: "smooth"
                  })
                }
                className="group inline-flex items-center gap-5 px-7 py-4 bg-[#151515] text-white rounded-full text-sm font-bold transition-all duration-300 hover:bg-[#F02D78] hover:-translate-y-1 active:scale-95"
              >
                View My Projects

                <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </button>

              <button
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({
                    behavior: "smooth"
                  })
                }
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#333333] transition-colors hover:text-[#F02D78]"
              >
                Let's Work Together

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center md:justify-end">
            <div className="w-full max-w-[450px]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-[#CCCCCC] border border-[#D0D0D0] shadow-[0_25px_70px_rgba(0,0,0,0.12)] group">

                <img
                  src={hero.profileImage}
                  alt={`${hero.name} - Full-Stack Developer`}
                  className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.06] group-hover:grayscale"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-50 group-hover:opacity-25 transition-opacity duration-500 pointer-events-none" />
              </div>

              {/* Image Footer */}
              <div className="flex justify-between items-center mt-5 pt-4 border-t border-[#C4C4C4]">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777777]">
                  {hero.name}
                </span>

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777777]">
                  Portfolio / 2026
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
