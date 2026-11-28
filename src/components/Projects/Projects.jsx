import React, { useState, useEffect, useCallback } from "react";
import "./projects.css";
import casa1 from "../../assets/projects/casa-1.jpg";
import casa2 from "../../assets/projects/casa-2.jpg";
import casa3 from "../../assets/projects/casa-3.jpg";
import casa4 from "../../assets/projects/casa-4.jpg";
import casaAdmin1 from "../../assets/projects/casa-admin-1.jpg";
import casaAdmin2 from "../../assets/projects/casa-admin-2.jpg";
import casaAdmin3 from "../../assets/projects/casa-admin-3.jpg";
import casaAdmin4 from "../../assets/projects/casa-admin-4.jpg";
import singapore1 from "../../assets/projects/singapore-1.jpg";
import singapore2 from "../../assets/projects/singapore-2.jpg";
import singapore3 from "../../assets/projects/singapore-3.jpg";
import singapore4 from "../../assets/projects/singapore-4.jpg";
import singapore5 from "../../assets/projects/singapore-5.jpg";
import avenida1 from "../../assets/projects/avenida-1.jpg";
import avenida2 from "../../assets/projects/avenida-2.jpg";
import avenida3 from "../../assets/projects/avenida-3.jpg";
import avenida4 from "../../assets/projects/avenida-4.jpg";
import easyfarming1 from "../../assets/projects/easyfarming-1.png";
import easyfarming2 from "../../assets/projects/easyfarming-2.jpg";
import easyfarming4 from "../../assets/projects/easyfarming-4.jpg";
import timewise1 from "../../assets/projects/timewise-1.png";
import dinendash1 from "../../assets/projects/dinendash-1.jpg";
import dinendash2 from "../../assets/projects/dinendash-2.jpg";
import { FaReact, FaJava, FaJs, FaPython, FaCss3Alt, FaGithub, FaExternalLinkAlt, FaImages, FaChevronLeft, FaChevronRight, FaTimes, FaCalendarAlt, FaBell, FaMobileAlt } from 'react-icons/fa';
import { SiSpringboot, SiMysql, SiMongodb, SiRabbitmq, SiHtml5, SiDocker, SiKubernetes, SiVite, SiStripe, SiNetlify, SiLeaflet, SiApachekafka, SiApachespark, SiApacheairflow, SiPostgresql, SiApachesuperset, SiGooglegemini } from 'react-icons/si';
import { useLanguage } from '../../context/LanguageContext';

const projects = [
    {
        title: "Casa da Ponta Negra",
        descKey: "casaPontaNegraDesc",
        tags: ["React", "Vite", "Netlify Functions", "Netlify Blobs", "Stripe", "iCal", "Web Push", "Leaflet"],
        live: "https://casadapontanegra.com",
        images: [casa1, casa2, casa3, casa4]
    },
    {
        // Screenshots taken from the site's demo mode, with made-up bookings
        title: "Casa da Ponta Negra Admin",
        titleKey: "casaAdminTitle",
        descKey: "casaAdminDesc",
        tags: ["React", "PWA", "Web Push", "Netlify Functions", "Netlify Blobs"],
        images: [casaAdmin1, casaAdmin2, casaAdmin3, casaAdmin4]
    },
    {
        title: "Singapore City Live Monitor",
        descKey: "singaporeDesc",
        tags: ["Python", "Kafka", "Spark", "Airflow", "PostgreSQL", "Superset", "Gemini"],
        source: "https://github.com/jsousa11/singapore-city-live-monitor",
        images: [singapore1, singapore2, singapore3, singapore4, singapore5]
    },
    {
        title: "Residências Avenida",
        descKey: "residenciasAvenidaDesc",
        tags: ["React", "Vite", "CSS", "Netlify"],
        source: "https://github.com/jsousa11/residencias-avenida",
        live: "https://residencias-avenida.netlify.app",
        images: [avenida1, avenida2, avenida3, avenida4]
    },
    {
        title: "Easy Farming",
        descKey: "easyFarmingDesc",
        tags: ["CSS", "HTML", "MySQL", "Java", "Spring Boot", "RabbitMQ"],
        source: "https://github.com/jsousa11/IES_Project",
        // The dashboard first: it shows more of the app than the landing page
        images: [easyfarming2, easyfarming1, easyfarming4]
    },
    {
        title: "TimeWise",
        descKey: "timeWiseDesc",
        tags: ["React", "JavaScript", "CSS", "Python", "MongoDB", "RabbitMQ"],
        source: "https://github.com/TimeWise-PI",
        images: [timewise1]
    },
    {
        title: "DinenDash",
        descKey: "dinenDashDesc",
        tags: ["React", "Python", "Docker", "Kubernetes", "MongoDB", "RabbitMQ"],
        source: "https://github.com/jsousa11/DinenDash-EGS",
        images: [dinendash1, dinendash2]
    }
];

const techIcons = {
    React: <FaReact />,
    CSS: <FaCss3Alt />,
    HTML: <SiHtml5 />,
    MySQL: <SiMysql />,
    Java: <FaJava />,
    "Spring Boot": <SiSpringboot />,
    JavaScript: <FaJs />,
    Python: <FaPython />,
    MongoDB: <SiMongodb />,
    RabbitMQ: <SiRabbitmq />,
    Docker: <SiDocker />,
    Kubernetes: <SiKubernetes />,
    Vite: <SiVite />,
    Stripe: <SiStripe />,
    Netlify: <SiNetlify />,
    "Netlify Functions": <SiNetlify />,
    "Netlify Blobs": <SiNetlify />,
    iCal: <FaCalendarAlt />,
    "Web Push": <FaBell />,
    PWA: <FaMobileAlt />,
    Kafka: <SiApachekafka />,
    Spark: <SiApachespark />,
    Airflow: <SiApacheairflow />,
    PostgreSQL: <SiPostgresql />,
    Superset: <SiApachesuperset />,
    Gemini: <SiGooglegemini />,
    Leaflet: <SiLeaflet />
};

/*----- Fullscreen gallery for one project's screenshots -----*/
const Lightbox = ({ project, start, onClose, labels }) => {
    const [index, setIndex] = useState(start);
    const total = project.images.length;
    const go = useCallback(step => setIndex(i => (i + step + total) % total), [total]);

    useEffect(() => {
        const onKey = e => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
        };
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [go, onClose]);

    return (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={project.title} onClick={onClose}>
            <div className="lightbox__content" onClick={e => e.stopPropagation()}>
                <div className="lightbox__header">
                    <span className="lightbox__title">{project.title}</span>
                    <span className="lightbox__counter">{index + 1} / {total}</span>
                    <button className="lightbox__close" onClick={onClose} aria-label={labels.close}><FaTimes /></button>
                </div>

                <div className="lightbox__stage">
                    <img key={index} src={project.images[index]} alt={`${project.title} ${index + 1}`} className="lightbox__image" />
                    {total > 1 && (
                        <>
                            <button className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label={labels.prev}><FaChevronLeft /></button>
                            <button className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label={labels.next}><FaChevronRight /></button>
                        </>
                    )}
                </div>

                {total > 1 && (
                    <div className="lightbox__thumbs">
                        {project.images.map((img, i) => (
                            <button key={i} className={i === index ? "lightbox__thumb lightbox__thumb--active" : "lightbox__thumb"} onClick={() => setIndex(i)} aria-label={`${i + 1}`}>
                                <img src={img} alt="" />
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

const Projects = () => {
    const { t } = useLanguage();
    const [open, setOpen] = useState(null); // { project, start }
    const close = useCallback(() => setOpen(null), []);
    // Some project names change with the language
    const nameOf = project => (project.titleKey && t.projects[project.titleKey]) || project.title;
    const openGallery = project => setOpen({ project: { ...project, title: nameOf(project) }, start: 0 });

    return (
        <section className="projects section" id="projects">
            <h2 className="section__title" data-reveal>{t.projects.title}</h2>

            <div className="projects__container container grid">
                {projects.map((project, index) => (
                    <article className="project__card" key={project.title} data-reveal style={{ "--reveal-delay": `${(index % 3) * 120}ms` }}>
                        <div className="project__image-wrapper">
                            <img
                                src={project.images[0]}
                                alt={nameOf(project)}
                                className="project__image"
                                loading="lazy"
                            />
                            {project.images.length > 1 && (
                                <span className="project__count"><FaImages /> {project.images.length}</span>
                            )}
                            <div className="project__overlay" onClick={() => openGallery(project)}>
                                <div className="project__overlay-links">
                                    <button
                                        type="button"
                                        className="project__overlay-btn"
                                        onClick={e => { e.stopPropagation(); openGallery(project); }}
                                    >
                                        <FaImages />
                                        <span>{t.projects.galleryBtn}</span>
                                    </button>
                                    {project.live && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="project__overlay-btn"
                                            onClick={e => e.stopPropagation()}
                                        >
                                            <FaExternalLinkAlt />
                                            <span>{t.projects.liveBtn}</span>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="project__info">
                            <h3 className="project__title">{nameOf(project)}</h3>
                            <p className="project__description">{t.projects[project.descKey]}</p>

                            <div className="project__tags">
                                {project.tags.map((tag, i) => (
                                    <span className="project__tag" key={i}>
                                        <span className="project__tag-icon">{techIcons[tag]}</span>
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="project__footer">
                                {project.live && (
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project__btn button button--flex"
                                    >
                                        <FaExternalLinkAlt className="button__icon" />
                                        {t.projects.liveBtn}
                                    </a>
                                )}
                                {project.source && (
                                    <a
                                        href={project.source}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={project.live ? "project__btn project__btn--demo button button--flex" : "project__btn button button--flex"}
                                    >
                                        <FaGithub className="button__icon" />
                                        {t.projects.codeBtn}
                                    </a>
                                )}
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {open && (
                <Lightbox
                    project={open.project}
                    start={open.start}
                    onClose={close}
                    labels={{ close: t.projects.close, prev: t.projects.prev, next: t.projects.next }}
                />
            )}
        </section>
    );
}

export default Projects;
