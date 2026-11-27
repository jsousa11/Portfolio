import React from "react";
import { BiAward, BiBriefcaseAlt, BiSupport } from "react-icons/bi";
import { useLanguage } from "../../context/LanguageContext";

const Info = () => {
    const { t } = useLanguage();
    return (
        <div className="about__info grid">
            <div className="about__box" data-reveal style={{ "--reveal-delay": "0ms" }}>
                <i className="about__icon" aria-hidden="true"><BiAward /></i>
                <h3 className="about__title">{t.about.box1Title}</h3>
                <span className="about__subtitle">{t.about.box1Sub}</span>
            </div>

            <div className="about__box" data-reveal style={{ "--reveal-delay": "120ms" }}>
                <i className="about__icon" aria-hidden="true"><BiBriefcaseAlt /></i>
                <h3 className="about__title">{t.about.box2Title}</h3>
                <span className="about__subtitle">{t.about.box2Sub}</span>
            </div>

            <div className="about__box" data-reveal style={{ "--reveal-delay": "240ms" }}>
                <i className="about__icon" aria-hidden="true"><BiSupport /></i>
                <h3 className="about__title">{t.about.box3Title}</h3>
                <span className="about__subtitle">{t.about.box3Sub}</span>
            </div>
        </div>
    );
}

export default Info;
