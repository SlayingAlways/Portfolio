import { FiCode, FiLayout, FiSmartphone, FiExternalLink } from "react-icons/fi";

const About = ({ hasAnimated }) => {
    const features = [
        {
            icon: <FiCode className="w-8 h-8 mb-4 text-black "/>,
            title: "Clean Code",
            description: "Writing codes to practice"
        },
        {
            icon: <FiLayout className="w-8 h-8 mb-4 text-black" />,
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
        <section id="about" className="py-16 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <div className={`transition-all duration-1000 delay-200 ${hasAnimated?.about ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                    <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
                        {features.map((feature) => (
                            <div key={feature.title} className="rounded-lg bg-white p-6 text-center shadow-sm">
                                <div className="flex justify-center">{feature.icon}</div>
                                <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                                <p className="text-sm text-gray-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About;