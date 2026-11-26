import { projects } from '../data/project.js';
import ProjectCard from "./ProjectCard.jsx";

const Projects = ({ hasAnimated }) => {
    return (
        <section className="py-16 px-6" id="projects">
            <div className="max-w-6xl mx-auto">
                <div className={`transition-all duration-1000 delay-300 ${hasAnimated.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>
                    <div className="grid gap-8 md:grid-cols-2">
                        {projects.map((project) => (
                            <ProjectCard key={project.title} project={project} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;