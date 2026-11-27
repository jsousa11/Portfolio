import React from "react";
import "./contact.css";
import { BiMailSend, BiLogoGithub, BiLogoLinkedin, BiRightArrowAlt } from "react-icons/bi";
import { useLanguage } from "../../context/LanguageContext";

const Contact = () => {
    const { t } = useLanguage();
    return (
        <section className="contact section" id="contact">
            <h2 className="section__title" data-reveal>{t.contact.title}</h2>


            <div className="contact__container container grid">
                <div>
                    <div className="contact__content">
                        <div className="contact__info">
                            <div className="contact__card" data-reveal style={{ "--reveal-delay": "0ms" }}>
                                <i className="contact__card-icon" aria-hidden="true"><BiMailSend /></i>
                                <h3 className="contact__card-title">{t.contact.emailTitle}</h3>
                                <span className="contact__card-data">jdiassousa11@gmail.com</span>
                                <a href="mailto:jdiassousa11@gmail.com" className="contact__button">{t.contact.emailBtn}
                                <BiRightArrowAlt className="contact__button-icon" aria-hidden="true" /></a>
                            </div>

                            <div className="contact__card" data-reveal style={{ "--reveal-delay": "120ms" }}>
                                <i className="contact__card-icon" aria-hidden="true"><BiLogoGithub /></i>
                                <h3 className="contact__card-title">{t.contact.githubTitle}</h3>
                                <span className="contact__card-data">github.com/jsousa11</span>
                                <a href="https://github.com/jsousa11" className="contact__button">{t.contact.githubBtn}
                                <BiRightArrowAlt className="contact__button-icon" aria-hidden="true" /></a>
                            </div>

                            <div className="contact__card" data-reveal style={{ "--reveal-delay": "240ms" }}>
                                <i className="contact__card-icon" aria-hidden="true"><BiLogoLinkedin /></i>
                                <h3 className="contact__card-title">{t.contact.linkedinTitle}</h3>
                                <span className="contact__card-data">linkedin.com/in/jsousa11</span>
                                <a href="https://www.linkedin.com/in/jsousa11/" className="contact__button">{t.contact.linkedinBtn}
                                <BiRightArrowAlt className="contact__button-icon" aria-hidden="true" /></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
