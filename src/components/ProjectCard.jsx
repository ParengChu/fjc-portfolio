
import React from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

export const ProjectCard = ({ project }) => {
  return (
    <article className="group h-full flex flex-col bg-[#1D1D1D] border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:border-[#F02D78]/60 hover:-translate-y-2">

      {/* Project Image */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#252525]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-70" />

        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300">
          <ArrowUpRight size={20} />
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6 md:p-7 flex flex-col flex-1">

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#BFC3C7] bg-white/5 border border-white/10 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold tracking-tight text-[#F6F4F0] mb-6 group-hover:text-[#F02D78] transition-colors">
          {project.title}
        </h3>

        {/* Project Details */}
        <div className="space-y-5 flex-1">

          <div>
            <p className="text-[10px] font-black text-[#F02D78] uppercase tracking-[0.2em] mb-2">
              The Challenge
            </p>

            <p className="text-sm text-[#929292] leading-relaxed">
              {project.description.problem}
            </p>
          </div>

          <div>
            <p className="text-[10px] font-black text-[#BFC3C7] uppercase tracking-[0.2em] mb-2">
              The Impact
            </p>

            <p className="text-sm text-[#C5C5C5] leading-relaxed">
              {project.description.solution}
            </p>
          </div>

        </div>

        {/* Project Links */}
        <div className="flex items-center gap-6 pt-6 mt-7 border-t border-white/10">

          <a
            href={project.liveUrl}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#F6F4F0] hover:text-[#F02D78] transition-colors"
          >
            <ExternalLink size={16} />
            Live Demo
          </a>

          <a
            href={project.githubUrl}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#929292] hover:text-[#F6F4F0] transition-colors"
          >
            <Github size={16} />
            Source Code
          </a>

        </div>
      </div>
    </article>
  );
};
