import React from "react";
import { BiLogoLinkedin, BiLogoGithub } from "react-icons/bi";

const Social = () => {
    return (
        <div className="home__social">
            <a href="https://www.linkedin.com/in/jsousa11/" className="home__social-icon" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <BiLogoLinkedin aria-hidden="true" />
            </a>

            <a href="https://github.com/jsousa11" className="home__social-icon" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <BiLogoGithub aria-hidden="true" />
            </a>
        </div>
    )
}

export default Social;
