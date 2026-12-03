
import { ArrowUpRight, MoveDownRight } from "lucide-react";
import { ProjectCard } from "../ProjectCard";
import projects from "../../data/projects.json";

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#151515] px-6 py-24 text-[#F6F4F0] md:px-12 md:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-16 border-b border-white/10 pb-12 md:mb-20 md:pb-16">
          <div className="mb-10 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#F02D78]" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#929292]">
              Portfolio / Selected Works
            </span>
          </div>

          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <h2 className="text-5xl font-semibold leading-[1.05] tracking-[-0.05em] md:text-7xl">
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

              <div className="flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#929292]">
                  Featured Projects
                </span>

                <span className="text-sm font-semibold text-[#F02D78]">
                  {String(projects.length).padStart(2, "0")} Works
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="min-w-0"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold tracking-widest text-[#929292]">
                  PROJECT / {String(index + 1).padStart(2, "0")}
                </span>

                <ArrowUpRight
                  size={16}
                  className="text-[#F02D78]"
                />
              </div>

              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* Bottom Statement */}
        <div className="mt-16 flex flex-col gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-7 text-[#929292]">
            Every project is a step forward—learning through building,
            improving through experience, and creating with purpose.
          </p>

          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-3 text-sm font-semibold text-[#F6F4F0] transition-colors hover:text-[#F02D78]"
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
