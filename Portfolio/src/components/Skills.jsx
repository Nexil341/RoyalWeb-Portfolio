export default function Skills() {
    return (
        <section
            id="skills"
            className="relative overflow-hidden bg-black px-6 py-24 text-white sm:px-8 md:px-12 md:py-32 lg:px-20"
        >
            {/* Background glow */}
            <div className="absolute -left-40 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-blue-700/10 blur-[130px]" />

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-14">
                    <span className="text-xs font-semibold tracking-[0.3em] text-blue-500 sm:text-sm">
                        MY SKILLS
                    </span>

                    <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                        TECHNOLOGIES
                        <br />
                        <span className="text-white/40">
                            I WORK WITH.
                        </span>
                    </h2>

                    <p className="mt-6 max-w-xl text-sm leading-7 text-white/40 sm:text-base">
                        Tools and technologies I use to build modern,
                        scalable and reliable web applications.
                    </p>
                </div>

                {/* Skills */}
                <div className="grid gap-4 sm:grid-cols-2">

                    {/* Frontend */}
                    <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/[0.03]">
                        <span className="text-sm font-medium text-blue-500">
                            01
                        </span>

                        <h3 className="mt-8 text-xl font-semibold">
                            FRONTEND
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-white/40">
                            React, JavaScript, HTML, CSS and Tailwind CSS.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2">
                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                                React
                            </span>

                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                                JavaScript
                            </span>

                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                                Tailwind
                            </span>
                        </div>
                    </div>

                    {/* Backend */}
                    <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/[0.03]">
                        <span className="text-sm font-medium text-blue-500">
                            02
                        </span>

                        <h3 className="mt-8 text-xl font-semibold">
                            BACKEND
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-white/40">
                            Node.js, Express and REST APIs.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2">
                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                                Node.js
                            </span>

                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                                Express
                            </span>

                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                                REST API
                            </span>
                        </div>
                    </div>

                    {/* Database */}
                    <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/[0.03]">
                        <span className="text-sm font-medium text-blue-500">
                            03
                        </span>

                        <h3 className="mt-8 text-xl font-semibold">
                            DATABASE
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-white/40">
                            PostgreSQL and relational database design.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2">
                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                                PostgreSQL
                            </span>

                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                                SQL
                            </span>
                        </div>
                    </div>

                    {/* Tools */}
                    <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/[0.03]">
                        <span className="text-sm font-medium text-blue-500">
                            04
                        </span>

                        <h3 className="mt-8 text-xl font-semibold">
                            TOOLS
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-white/40">
                            Tools I use in my everyday development workflow.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2">
                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                                Git
                            </span>

                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                                GitHub
                            </span>

                            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                                VS Code
                            </span>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    )
}