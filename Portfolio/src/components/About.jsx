export default function About() {
    return (
        <section
            id="about"
            className="relative overflow-hidden bg-black px-6 py-24 text-white sm:px-8 md:px-12 md:py-32 lg:px-20"
        >
            {/* Glow */}
            <div className="absolute -left-40 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-blue-700/10 blur-[130px]" />

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* Section heading */}
                <div className="mb-14">
                    <span className="text-xs font-semibold tracking-[0.3em] text-blue-500 sm:text-sm">
                        ABOUT ME
                    </span>

                    <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                        BUILDING DIGITAL
                        <br />
                        <span className="text-white/40">
                            EXPERIENCES.
                        </span>
                    </h2>
                </div>

                {/* Content */}
                <div className="grid gap-12 md:grid-cols-2 md:gap-20">

                    {/* Text */}
                    <div>
                        <p className="text-lg leading-8 text-white/70">
                            I'm a developer focused on creating modern,
                            scalable and user-friendly web applications.
                        </p>

                        <p className="mt-6 text-base leading-7 text-white/40">
                            I enjoy turning ideas into real products and
                            constantly improving my skills through building.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:grid-cols-1">

                        <div className="group border-l border-white/10 pl-5 transition duration-300 hover:border-blue-500">
                            <strong className="block text-3xl font-bold text-blue-500">
                                01
                            </strong>

                            <span className="mt-2 block text-sm font-medium tracking-widest text-white/70">
                                DEVELOPMENT
                            </span>
                        </div>

                        <div className="group border-l border-white/10 pl-5 transition duration-300 hover:border-blue-500">
                            <strong className="block text-3xl font-bold text-blue-500">
                                02
                            </strong>

                            <span className="mt-2 block text-sm font-medium tracking-widest text-white/70">
                                DESIGN
                            </span>
                        </div>

                        <div className="group border-l border-white/10 pl-5 transition duration-300 hover:border-blue-500">
                            <strong className="block text-3xl font-bold text-blue-500">
                                03
                            </strong>

                            <span className="mt-2 block text-sm font-medium tracking-widest text-white/70">
                                PERFORMANCE
                            </span>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    )
}