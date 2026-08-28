export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black px-6 py-8 text-white sm:px-8 md:px-12 lg:px-20">

            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">

                {/* Logo / Name */}
                <a
                    href="#home"
                    className="text-sm font-semibold tracking-[0.2em] text-white transition duration-300 hover:text-blue-500"
                >
                    ROYAL<span className="text-blue-500">WEB</span>
                </a>

                {/* Copyright */}
                <p className="text-xs tracking-wide text-white/30">
                    © 2026 RoyalWeb. All rights reserved.
                </p>

                {/* Back to top */}
                <a
                    href="#home"
                    className="text-xs font-medium tracking-widest text-white/40 transition duration-300 hover:text-blue-500"
                >
                    BACK TO TOP ↑
                </a>

            </div>

        </footer>
    )
}