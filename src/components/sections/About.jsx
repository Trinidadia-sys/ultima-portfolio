import {RevealOnScroll} from "../RevealOnScroll"

export const About = () =>{
    
    const frontendSkills=["React", "TypeScript", "TailwindCSS", "Vite"];
    const backendSkills=["Node.js", "Python", "Java"];
    
    return(
        <section id="about" 
        className="min-h-screen flex items-center justify-center py-20"
        >
            <RevealOnScroll>
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="inline-block w-full text-3xl font-bold mb-8 bg-gradient-to-r from-yellow-200 via-red-500 to-red-600 bg-clip-text 
                text-transparent text-center">
                    About Me
                </h2>
                    <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                        <p className="text-gray-300 mb-6">
                            I am a passionate developer learning how to build scalable web 
                            applications by creating innovative solutions.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                                    <h3 className="text-xl font-bold mb-4">Frontend</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {frontendSkills.map((tech, key) => (
                                            <span 
                                            key={key}
                                            className="bg-gradient-to-r from-yellow-600 via-red-500 to-red-600 text-white
                                             py-2 px-5 rounded-full text-sm hover:brightness-110
                                             hover:shadow-[0_2px_8px_rgba(234,179,8,0.5)] transition-all"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                                    <h3 className="text-xl font-bold mb-4">Backend</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {backendSkills.map((tech, key) => (
                                            <span 
                                            key={key}
                                            className="bg-gradient-to-r from-yellow-600 via-red-500 to-red-600 text-white
                                             py-2 px-5 rounded-full text-sm hover:brightness-110
                                             hover:shadow-[0_2px_8px_rgba(234,179,8,0.5)] transition-all"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                            </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4"> 🎓 Education</h3>
                            <ul className="list-disc list-inside text-gray-300 space-y-2">
                                <li>
                                    <strong>Current : Majoring in Computer Science</strong> McDaniel College (2025-2026)
                                </li>
                                <li>
                                    Relevant Coursework: Intro and Intermediate Java...
                                </li>
                            </ul>
                        </div>
                        <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4"> 💼 Work Experience</h3>
                            <div className="space-y-4 text-gray-300">
                                <div>
                                    <h4><strong>DALY Computers Intern (2024-2025)</strong></h4>
                                    <p>Inspected and ensured software and hardware of different technology were fully functional for schools
                                        within Anne Arundel County, Baltimore County, and Prince George's County.</p>
                                </div>

                                <div>
                                    <h4><strong>McDaniel Cloud Security Intern (2026)</strong></h4>
                                    <p>Info Pending.</p>
                                </div>

                                <div>
                                    <h4><strong>Imaginer Intern (2026-Present)</strong></h4>
                                    <p>Info Pending.</p>
                                </div>

                            </div>
                        </div>
                    </div>
              </div>
            </RevealOnScroll>
        </section>
    );
};