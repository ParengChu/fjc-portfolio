
import React from "react";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

export const ProjectCard = ({ project }) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1D1D1D] transition-all duration-500 hover:-translate-y-2 hover:border-[#F02D78]/60">

      {/* Project Image */}
      <div className="relative isolate aspect-video w-full overflow-hidden bg-[#252525]">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/30 to-transparent opacity-70" />

        {/* Clickable Live Demo Arrow */}
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live demo`}
          title="Open Live Demo"
          onClick={(event) => event.stopPropagation()}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-100 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#F02D78] hover:bg-[#F02D78] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F02D78] md:opacity-0 md:group-hover:opacity-100"
        >
          <ArrowUpRight size={20} />
        </a>
      </div>

      {/* Project Content */}
      <div className="flex flex-1 flex-col p-6 md:p-7">

        {/* Tech Stack */}
        <div className="mb-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#BFC3C7]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="mb-6 text-xl font-bold tracking-tight text-[#F6F4F0] transition-colors group-hover:text-[#F02D78] md:text-2xl">
          {project.title}
        </h3>

        {/* Project Details */}
        <div className="flex-1 space-y-5">
          <div>
            <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#F02D78]">
              The Challenge
            </p>

            <p className="text-sm leading-relaxed text-[#929292]">
              {project.description.problem}
            </p>
          </div>

          <div>
            <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#BFC3C7]">
              The Impact
            </p>

            <p className="text-sm leading-relaxed text-[#C5C5C5]">
              {project.description.solution}
            </p>
          </div>
        </div>

        {/* Project Links */}
        <div className="mt-7 flex items-center gap-6 border-t border-white/10 pt-6">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#F6F4F0] transition-colors hover:text-[#F02D78]"
          >
            <ExternalLink size={16} />
            Live Demo
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#929292] transition-colors hover:text-[#F6F4F0]"
          >
            <Github size={16} />
            Source Code
          </a>
        </div>
      </div>
    </article>
  );
};
