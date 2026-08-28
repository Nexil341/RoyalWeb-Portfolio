export default function Journey() {
    return (
        <section
            id="journey"
            className="relative overflow-hidden bg-black px-6 py-24 text-white sm:px-8 md:px-12 md:py-32 lg:px-20"
        >
            {/* Glow */}
            <div className="absolute right-[-150px] top-1/3 h-80 w-80 rounded-full bg-blue-700/10 blur-[130px]" />

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-16">
                    <span className="text-xs font-semibold tracking-[0.3em] text-blue-500 sm:text-sm">
                        MY JOURNEY
                    </span>

                    <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                        THE ROAD
                        <br />
                        <span className="text-white/40">
                            SO FAR.
                        </span>
                    </h2>
                </div>

                {/* Timeline */}
                <div className="relative ml-2 border-l border-white/10 pl-8 md:ml-0 md:grid md:grid-cols-3 md:gap-8 md:border-l-0 md:pl-0">

                    {/* 01 */}
                    <div className="relative mb-12 md:mb-0">
                        <div className="absolute -left-[37px] top-1 h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.8)] md:static md:mb-6" />

                        <span className="text-sm font-medium text-blue-500">
                            01 / START
                        </span>

                        <h3 className="mt-3 text-2xl font-semibold">
                            DISCOVERING CODE
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-white/40">
                            Started learning programming and discovered
                            how powerful it can be to turn ideas into
                            real applications.
                        </p>
                    </div>

                    {/* 02 */}
                    <div className="relative mb-12 md:mb-0">
                        <div className="absolute -left-[37px] top-1 h-3 w-3 rounded-full border border-blue-500 bg-black md:static md:mb-6" />

                        <span className="text-sm font-medium text-blue-500">
                            02 / NOW
                        </span>

                        <h3 className="mt-3 text-2xl font-semibold">
                            BUILDING PROJECTS
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-white/40">
                            Building full-stack applications with React,
                            Node.js, Express and PostgreSQL while
                            constantly improving my skills.
                        </p>
                    </div>

                    {/* 03 */}
                    <div className="relative">
                        <div className="absolute -left-[37px] top-1 h-3 w-3 rounded-full border border-white/20 bg-black md:static md:mb-6" />

                        <span className="text-sm font-medium text-white/30">
                            03 / NEXT
                        </span>

                        <h3 className="mt-3 text-2xl font-semibold">
                            BUILDING THE FUTURE
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-white/40">
                            Turning knowledge into real products,
                            working with clients and eventually building
                            products of my own.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    )
}