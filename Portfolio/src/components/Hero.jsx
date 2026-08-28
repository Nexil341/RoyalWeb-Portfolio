import Logo from '../assets/Logo.png'

export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen overflow-hidden bg-black px-6 pt-28 text-white sm:px-8 md:flex md:items-center md:px-12 md:pt-20 lg:px-20"
        >

            {/* Background glow */}
            <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-700/10 blur-[130px] md:left-[70%] md:top-1/2 md:h-[600px] md:w-[600px] md:blur-[170px]" />

            <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col md:flex-row md:items-center md:justify-between md:gap-16">

                {/* LEFT */}
                <div className="w-full md:w-1/2">

                    <span className="mb-5 block text-xs font-semibold tracking-[0.3em] text-blue-500 sm:text-sm">
                        FULL-STACK DEVELOPER
                    </span>

                    <h1 className="text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                        I BUILD
                        <br />
                        <span className="text-white/90">
                            MODERN
                        </span>
                        <br />
                        <span className="text-blue-500">
                            WEB EXPERIENCES.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-lg text-sm leading-6 text-white/50 sm:text-base sm:leading-7">
                        I create modern, fast and scalable web applications
                        with a focus on great user experiences.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">

                        <a
                            href="#projects"
                            className="rounded-lg bg-blue-600 px-6 py-3 text-xs font-semibold tracking-wider transition duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/20 sm:text-sm"
                        >
                            VIEW PROJECTS
                        </a>

                        <a
                            href="#contact"
                            className="rounded-lg border border-white/15 px-6 py-3 text-xs font-semibold tracking-wider text-white/80 transition duration-300 hover:-translate-y-1 hover:border-blue-500 hover:text-white sm:text-sm"
                        >
                            CONTACT ME
                        </a>

                    </div>

                </div>


                {/* RIGHT / LOGO */}
                <div className="relative mt-16 flex h-64 w-full items-center justify-center md:mt-0 md:h-[550px] md:w-1/2">

                    {/* Main glow */}
                    <div className="absolute h-56 w-56 rounded-full bg-blue-600/20 blur-[100px] sm:h-72 sm:w-72 md:h-[400px] md:w-[400px] md:blur-[140px]" />

                    {/* Outer ring */}
                    <div className="absolute h-56 w-56 rounded-full border border-blue-500/10 sm:h-72 sm:w-72 md:h-[430px] md:w-[430px]" />

                    {/* Inner ring */}
                    <div className="absolute h-44 w-44 rounded-full border border-white/5 sm:h-60 sm:w-60 md:h-[330px] md:w-[330px]" />

                    {/* Logo */}
                    <img
                        src={Logo}
                        alt="RoyalWeb"
                        className="relative z-10 w-52 drop-shadow-[0_0_35px_rgba(37,99,235,0.35)] transition duration-500 hover:scale-105 sm:w-64 md:w-[380px]"
                    />

                </div>

            </div>

            {/* Bottom glow */}
            <div className="absolute bottom-[-150px] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-700/10 blur-[120px]" />
{/* Smooth transition */}
<div className="pointer-events-none absolute bottom-0 left-0 h-40 w-full bg-gradient-to-b from-transparent to-black" />
        </section>
    )
}