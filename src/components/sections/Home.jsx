import {RevealOnScroll} from "../RevealOnScroll"

export const Home = () => {
    return (
    <section 
        id="home" 
        className="min-h-screen flex items-center justify-center relative"
    >
        <RevealOnScroll>
        <div className="text-center z-10 px-4">
            <h1 className="inline-block w-full text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r 
            from-yellow-400 via-red-500 to-red-600 bg-clip-text text-transparent leading-right">
                Welcome to Ultima.
            </h1>

            <p className="text-white-400 text-lg mb-8 max-w-lg mx-auto">
                I'm a full-stack developer who loves crafting clean, scalable web
                applications. My goal is to build solutions that offer both 
                exceptional performance and a delightful user experience.
            </p>
            <div className="flex justify-center space-x-4">
                <a href="#projects" className="bg-gradient-to-r from-yellow-600 via-red-500 to-red-600 
                text-white py-3 px-6 rounded font-medium transition 
                relative overflow-hidden hover:-translate-y-0.5 
                hover:shadow-[0_0_15px_rgba(234,179,8,0.4)] hover:brightness-110">
                View Projects
                </a>

                <a href="#contact" className="border border-red-600/50 text-red-500 py-3 px-6 rounded font-medium 
                transition-all duration-200 hover:-translate-y-0.5 
                hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:bg-red-600/10">
                    Contact Me
                </a>
            </div>
        </div>
    </RevealOnScroll>
    </section>
    );
};