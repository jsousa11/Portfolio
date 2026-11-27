import React, { useEffect } from "react";
import "./scrollup.css";
import { BiUpArrowAlt } from "react-icons/bi";
import { useLanguage } from "../../context/LanguageContext";

const ScrollUp = () => {
    const { t } = useLanguage();

    // Show the button once the page has scrolled past 560px
    useEffect(() => {
        const onScroll = () => {
            const scrollUp = document.querySelector(".scrollup");
            if (!scrollUp) return;
            scrollUp.classList.toggle("show-scroll", window.scrollY >= 560);
        };
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <a href="#home" className="scrollup" aria-label={t.a11y.backToTop}>
            <BiUpArrowAlt className="scrollup__icon" aria-hidden="true" />
        </a>
    )
}

export default ScrollUp;
