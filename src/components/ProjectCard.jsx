import { FiExternalLink } from "react-icons/fi";
import { useEffect, useState } from "react";

const ProjectCard = ({ project }) => {
    const [displayTitle , setDisplayTitle] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(100);

    useEffect(() => {
        if (!isDeleting) {
        // Type until the complete title is visible
        if (displayTitle.length < project.title.length) {
            const timeout = setTimeout(() => {
                setDisplayTitle(
                    project.title.slice(0, displayTitle.length + 1)
                );
            }, typingSpeed);

            return () => clearTimeout(timeout);
        }

        // Wait 0.5 seconds before deleting
        const waitTimeout = setTimeout(() => {
            setIsDeleting(true);
            setTypingSpeed(50);
        }, 500);

        return () => clearTimeout(waitTimeout);
    }

    // Delete the title
    if (displayTitle.length > 0) {
        const timeout = setTimeout(() => {
            setDisplayTitle(displayTitle.slice(0, -1));
        }, typingSpeed);

        return () => clearTimeout(timeout);
    }

    // Finished deleting: restart typing
    const restartTimeout = setTimeout(() => {
        setIsDeleting(false);
        setTypingSpeed(100);
    }, typingSpeed);

    return () => clearTimeout(restartTimeout);

}, [displayTitle, isDeleting, typingSpeed, project.title]);



    return (
        <div className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-4 group-hover:text-gray-600 transition-colors">
                    <span className="relative inline-block text-blue-600 font-bold">
                        {displayTitle}
                        <span className="ml-1 inline-block h-[1em] w-0.5 translate-y-0.5 bg-blue-600 animate-pulse" aria-hidden="true"></span>
                        <span className="absolute -bottom-1 left-0 h-0.5 w-full bg-gradient-to-r from-cyan-400 to-orange-600"></span>
                    </span>
                </h3>
                <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="mb-4 aspect-video w-full rounded-md bg-gray-100 object-cover"
                />
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {project.description}
                </p>
                <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mb-6 flex items-center text-gray-600 hover:text-black transition-colors text-sm"
                >
                    <FiExternalLink className="w-4 h-4 mr-1" />
                    View project on 
                </a>
                <div className="flex flex-wrap gap-2 mt-auto">
                    {project.technologies.map((technology) => (
                        <span key={technology} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                            {technology}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ProjectCard;