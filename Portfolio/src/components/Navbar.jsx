import Logo from '../assets/Logo.png'

export default function Navbar() {
    return (
        <nav>
            <img src={Logo} alt="" />
            <h1>RoyalWeb</h1>
            <ul>
                <li><a href="#home">HOME</a></li>
                <li><a href="#about">ABOUT</a></li>
                <li><a href="#skills">SKILLS</a></li>
                <li><a href="#projects">PROJECTS</a></li>
                <li><a href="#contact">CONTACT</a></li>
            </ul>
        </nav>
    )
}