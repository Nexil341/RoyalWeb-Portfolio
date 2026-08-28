import { useEffect, useState } from 'react'

export default function Navbar() {
    const [activeSection, setActiveSection] = useState('home')

    const sections = ['home', 'about', 'skills', 'projects', 'contact']

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 150

            sections.forEach((section) => {
                const element = document.getElementById(section)

                if (
                    element &&
                    scrollPosition >= element.offsetTop &&
                    scrollPosition < element.offsetTop + element.offsetHeight
                ) {
                    setActiveSection(section)
                }
            })
        }

        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    return (
        <nav className="fixed left-0 top-0 z-50 w-full bg-black/90 backdrop-blur-xl">
            <div className="mx-auto flex h-20 items-center justify-center px-4">

                <ul className="flex items-center gap-5 sm:gap-7 md:gap-10">

                    {sections.map((section) => (
                        <li key={section}>
                            <a
                                href={`#${section}`}
                                className={`group relative text-xs font-medium tracking-widest transition duration-300 sm:text-sm ${
                                    activeSection === section
                                        ? 'text-white'
                                        : 'text-white/50 hover:text-white'
                                }`}
                            >
                                {section.toUpperCase()}

                                <span
                                    className={`absolute -bottom-2 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-blue-500 transition-all duration-300 ${
                                        activeSection === section
                                            ? 'w-full shadow-[0_0_10px_rgba(37,99,235,0.8)]'
                                            : 'w-0'
                                    }`}
                                />
                            </a>
                        </li>
                    ))}

                </ul>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
        </nav>
    )
}




//idk alot from this 