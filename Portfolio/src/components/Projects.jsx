export default function Projects() {
    return (
        <section
            id="projects"
            className="relative overflow-hidden bg-black px-6 py-24 text-white sm:px-8 md:px-12 md:py-32 lg:px-20"
        >
            <div className="absolute left-[-150px] top-1/3 h-80 w-80 rounded-full bg-blue-700/10 blur-[130px]" />

            <div className="relative z-10 mx-auto max-w-7xl">

                <div className="mb-14">
                    <span className="text-xs font-semibold tracking-[0.3em] text-blue-500 sm:text-sm">
                        MY WORK
                    </span>

                    <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                        SELECTED
                        <br />
                        <span className="text-white/40">
                            PROJECTS.
                        </span>
                    </h2>

                    <p className="mt-6 max-w-xl text-sm leading-7 text-white/40 sm:text-base">
                        A selection of projects I have built while learning,
                        experimenting and improving my skills.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">

                    {/* PROJECT 1 */}
                    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition duration-500 hover:-translate-y-1 hover:border-blue-500/30">

                        <div className="flex h-56 items-center justify-center bg-gradient-to-br from-blue-950/40 via-black to-black">
                            <span className="text-5xl font-bold text-blue-500/20 transition duration-500 group-hover:text-blue-500/40">
                                PROJECT 01
                            </span>
                        </div>

                        <div className="p-6">
                            <span className="text-xs tracking-widest text-blue-500">
                                FULL-STACK
                            </span>

                            <h3 className="mt-3 text-2xl font-semibold">
                                Project Name
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-white/40">
                                A modern web application built with
                                React, Node.js and PostgreSQL.
                            </p>

                            <a
                                href="#"
                                className="mt-6 inline-block text-sm font-medium tracking-wider text-white transition hover:text-blue-500"
                            >
                                VIEW PROJECT →
                            </a>
                        </div>

                    </article>


                    {/* PROJECT 2 */}
                    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition duration-500 hover:-translate-y-1 hover:border-blue-500/30">

                        <div className="flex h-56 items-center justify-center bg-gradient-to-br from-blue-950/40 via-black to-black">
                            <span className="text-5xl font-bold text-blue-500/20 transition duration-500 group-hover:text-blue-500/40">
                                PROJECT 02
                            </span>
                        </div>

                        <div className="p-6">
                            <span className="text-xs tracking-widest text-blue-500">
                                FRONTEND
                            </span>

                            <h3 className="mt-3 text-2xl font-semibold">
                                Project Name
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-white/40">
                                A responsive interface focused on
                                performance and user experience.
                            </p>

                            <a
                                href="#"
                                className="mt-6 inline-block text-sm font-medium tracking-wider text-white transition hover:text-blue-500"
                            >
                                VIEW PROJECT →
                            </a>
                        </div>

                    </article>

                </div>

            </div>
        </section>
    )
}