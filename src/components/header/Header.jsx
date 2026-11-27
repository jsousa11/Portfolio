import React, { useState, useEffect } from "react";
import "./header.css";
import { BiHomeAlt, BiUser, BiCodeAlt, BiFile, BiImageAlt, BiMessageSquareDetail, BiX, BiGridAlt } from "react-icons/bi";
import { useLanguage } from "../../context/LanguageContext";

const Header = () => {
    const { language, toggleLanguage, t } = useLanguage();

    /*========== Change Backgound Header ==========*/
    useEffect(() => {
        const onScroll = () => {
            const header = document.querySelector(".header");
            if (!header) return;
            header.classList.toggle("scroll-header", window.scrollY >= 80);
        };
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    /*========== Toggle Menu ==========*/
    const[Toggle, showMenu] = useState(false);
    const [activeNav, setActiveNav] = useState("#home");

    /*========== Highlight the section in view ==========*/
    useEffect(() => {
        const ids = ["home", "about", "skills", "qualification", "projects", "contact"];
        const onScroll = () => {
            // The last section whose top has passed a line a third of the way down the screen.
            const line = window.innerHeight / 3;
            let current = ids[0];
            for (const id of ids) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= line) current = id;
            }
            // At the very bottom the last section may be too short to reach the line.
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
                current = ids[ids.length - 1];
            }
            setActiveNav("#" + current);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    return (
        <header className="header">
            <nav className="nav container">
                <a href="#home" onClick={() => setActiveNav("#home")} className="nav__logo">
                    João Sousa
                </a>

                <div className={Toggle ? "nav__menu show-menu" : "nav__menu"}>
                    <ul className="nav__list grid">
                        <li className="nav__item">
                            <a href="#home" onClick={() => setActiveNav("#home")} className={activeNav === "#home" ? "nav__link active-link" : "nav__link"}>
                                <i className="nav__icon" aria-hidden="true"><BiHomeAlt /></i>
                                {t.nav.home}
                            </a>
                        </li>
                        <li className="nav__item">
                            <a href="#about" onClick={() => setActiveNav("#about")} className={activeNav === "#about" ? "nav__link active-link" : "nav__link"}>
                                <i className="nav__icon" aria-hidden="true"><BiUser /></i>
                                {t.nav.about}
                            </a>
                        </li>
                        <li className="nav__item">
                            <a href="#skills" onClick={() => setActiveNav("#skills")} className={activeNav === "#skills" ? "nav__link active-link" : "nav__link"}>
                                <i className="nav__icon" aria-hidden="true"><BiCodeAlt /></i>
                                {t.nav.skills}
                            </a>
                        </li>
                        <li className="nav__item">
                            <a href="#qualification" onClick={() => setActiveNav("#qualification")} className={activeNav === "#qualification" ? "nav__link active-link" : "nav__link"}>
                                <i className="nav__icon" aria-hidden="true"><BiFile /></i>
                                {t.nav.qualification}
                            </a>
                        </li>
                        <li className="nav__item">
                            <a href="#projects" onClick={() => setActiveNav("#projects")} className={activeNav === "#projects" ? "nav__link active-link" : "nav__link"}>
                                <i className="nav__icon" aria-hidden="true"><BiImageAlt /></i>
                                {t.nav.projects}
                            </a>
                        </li>
                        <li className="nav__item">
                            <a href="#contact" onClick={() => setActiveNav("#contact")} className={activeNav === "#contact" ? "nav__link active-link" : "nav__link"}>
                                <i className="nav__icon" aria-hidden="true"><BiMessageSquareDetail /></i>
                                {t.nav.contact}
                            </a>
                        </li>
                    </ul>
                    <button type="button" className="nav__close" onClick={() => showMenu(false)} aria-label={t.a11y.closeMenu}>
                        <BiX aria-hidden="true" />
                    </button>
                </div>

                <div className="nav__actions">
                    <button className="lang__toggle" onClick={toggleLanguage} aria-label={t.a11y.toggleLanguage}>
                        <span className={language === 'en' ? 'lang__option lang__active' : 'lang__option'}>EN</span>
                        <span className="lang__divider">|</span>
                        <span className={language === 'pt' ? 'lang__option lang__active' : 'lang__option'}>PT</span>
                    </button>

                    <button type="button" className="nav__toggle" onClick={() => showMenu(!Toggle)} aria-label={t.a11y.openMenu} aria-expanded={Toggle}>
                        <BiGridAlt aria-hidden="true" />
                    </button>
                </div>
            </nav>
        </header>
    )
}

export default Header;
