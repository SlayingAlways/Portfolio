import { FiGithub, FiLinkedin, FiMail, FiCode, FiSmartphone, FiExternalLink } from "react-icons/fi";
import { Palette } from "lucide-react";

const About = ({ hasAnimated }) => {
    const features = [
        {
            icon: <FiCode className="w-8 h-8 mb-4 text-black "/>,
            title: "Clean Code",
            description: "Writing codes only which fits best for my Projects"
        },
        {
            icon: <Palette className="w-8 h-8 mb-4 text-black" />,
            title: "UI/UX Design",
            description: "Creating UI which fits perfect for the design"
        },
        {
            icon: <FiSmartphone className="w-8 h-8 mb-4 text-black" />,
            title: "Responsive",
            description: "Mobile-first approach ensuring great experience on all devices"
        },
        {
            icon: <FiExternalLink className="w-8 h-8 mb-4 text-black" />,
            title: "Open Source",
            description: "Sharing ideas and learning through open projects"
        }
    ];

    return (
        <section id="about" className="py-16 px-6 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <div className={`transition-all duration-1000 delay-200 ${hasAnimated.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} cursor-pointer hover-scale-110%`}>
                    <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <p className="text-lg text-gray-700 mb-6">
                                I'm a passionate developer  trying to make some technical things which nobody cares about.
                            </p>
                            <p className="text-lg text-gray-700 mb-6">
                                My journey started with a curiosity for how websites work, and it has evolved into a love for crafting
                                pixel-perfect interfaces that users enjoy interacting with.
                            </p>
                            <div className="flex space-x-4">
                                <FiGithub className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors" />
                                <FiLinkedin className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors" />
                                <FiMail className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            {features.map((feature, index) => (
                                <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                                    {feature.icon}
                                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                                    <p className="text-gray-600 text-sm">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About;