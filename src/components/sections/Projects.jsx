
import { MoveDownRight } from "lucide-react";
import { ProjectCard } from "../ProjectCard";
import projects from "../../data/projects.json";

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#151515] px-4 py-20 text-[#F6F4F0] sm:px-6 sm:py-24 md:px-12 md:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-12 border-b border-white/10 pb-10 sm:mb-16 sm:pb-12 md:mb-20 md:pb-16">
          <div className="mb-8 flex items-center gap-3 sm:mb-10">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#F02D78]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#929292] sm:text-xs sm:tracking-[0.25em]">
              Portfolio / Selected Works
            </span>
          </div>

          <div className="grid gap-7 md:grid-cols-[1.2fr_0.8fr] md:items-end md:gap-8">
            <div>
              <h2 className="text-5xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-6xl md:text-7xl">
                Ideas into
                <br />
                <span className="text-[#F02D78]">
                  real projects.
                </span>
              </h2>
            </div>

            <div className="max-w-md md:justify-self-end">
              <p className="mb-6 text-sm leading-7 text-[#929292] md:text-base">
                A collection of projects built through experimentation,
                problem-solving, and practical development. Each one
                represents a different challenge and an opportunity
                to create something meaningful.
              </p>

              <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#929292] sm:text-xs">
                  Featured Projects
                </span>

                <span className="shrink-0 text-sm font-semibold text-[#F02D78]">
                  {String(projects.length).padStart(2, "0")} Works
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-10 sm:gap-8 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="relative min-w-0 w-full"
            >
              {/* Project Label */}
              <div className="relative z-10 mb-3 flex w-full items-center px-3 sm:mb-4 sm:px-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#929292] sm:text-xs sm:tracking-widest">
                  PROJECT / {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* Bottom Statement */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-8 sm:mt-16 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-sm leading-7 text-[#929292]">
            Every project is a step forward—learning through building,
            improving through experience, and creating with purpose.
          </p>

          <a
            href="#contact"
            className="group inline-flex w-fit shrink-0 items-center gap-3 text-sm font-semibold text-[#F6F4F0] transition-colors hover:text-[#F02D78]"
          >
            Have a project in mind?

            <MoveDownRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
            />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;
