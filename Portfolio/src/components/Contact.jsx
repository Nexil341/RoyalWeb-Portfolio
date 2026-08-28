export default function Contact() {
    return (
        <section
            id="contact"
            className="relative overflow-hidden bg-black px-6 py-24 text-white sm:px-8 md:px-12 md:py-32 lg:px-20"
        >
            <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-700/10 blur-[150px]" />

            <div className="relative z-10 mx-auto max-w-4xl text-center">

                <span className="text-xs font-semibold tracking-[0.3em] text-blue-500 sm:text-sm">
                    GET IN TOUCH
                </span>

                <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                    LET'S BUILD
                    <br />
                    <span className="text-white/40">
                        SOMETHING GREAT.
                    </span>
                </h2>

                <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/40 sm:text-base">
                    Have an idea, a project or just want to talk?
                    Feel free to get in touch.
                </p>

                <a
                    href="mailto:your@email.com"
                    className="mt-9 inline-flex rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold tracking-wider transition duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-600/20"
                >
                    CONTACT ME
                </a>

            </div>

        </section>
    )
}