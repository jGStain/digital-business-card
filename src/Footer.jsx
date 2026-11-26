import {
    FaTwitterSquare,
    FaFacebookSquare,
    FaInstagramSquare,
    FaGithubSquare
} from "react-icons/fa";

export default function Footer() {
    return (
        <footer>
            <a href="https://www.facebook.com/pt.jason35/?locale=en_GB"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook">
                    <FaFacebookSquare />
            </a>
            <a href="https://www.instagram.com/jstain2022/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram">
                    <FaInstagramSquare />
            </a>
            <a href="https://github.com/jGStain"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub">
                    <FaGithubSquare />
            </a>
        </footer>
    )
}