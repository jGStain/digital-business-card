import { FaEnvelope, FaLinkedin } from "react-icons/fa";

export default function MainContent() {
    return (
        <main>
            <h1>Jason Stainer</h1>
            <p>Frontend Developer</p>
            <p><a href="https://jason-portfolio-site-version2.netlify.app/">jasonstainer.portfolio</a></p>
            <div className="buttons">
                <a href="mailto:pt.jasonw86@hotmail.co.uk"><FaEnvelope />Email</a>
                <a href="https://www.linkedin.com/in/jason-stainer-35a4532b0/"><FaLinkedin />LinkedIn</a>
            </div>
            <section className="about">
                <h2>About</h2>
                <p>I am a frontend developer with a particular interest in making things simple and automating daily tasks. 
                    I try to keep up with security and best practices, and am always looking for new things to learn.</p>
            </section>
            <section className="interest">
                <h2>Interests</h2>
                <p>I love to read anything and everything, other than romance novels. I also enjoy keeping fit and playing 
                    Golf. I am a pizza connoisseur, movie buff and comic book nerd. I also love playing silly games with my 2
                    children.
                </p>
            </section>
        </main>
    )
}