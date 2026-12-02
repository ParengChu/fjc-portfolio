
import { ProjectCard } from "../ProjectCard";
import projects from "../../data/projects.json";

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-24 md:py-32 px-6 bg-carbon text-bone border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-panda-pink font-bold uppercase tracking-widest text-[10px] mb-4 block">
              Selected Works
            </span>

            <h2 className="text-4xl md:text-5xl font-black tracking-tighter">
              Impactful Projects
            </h2>
          </div>

          <p className="text-concrete max-w-sm text-sm md:text-base leading-relaxed">
            A technical showcase of scalable systems designed to bridge the gap
            between complex engineering and elegant brand experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
