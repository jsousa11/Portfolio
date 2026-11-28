import React from "react";
import "./skills.css";
import { FaJava, FaPython, FaJs, FaReact, FaNodeJs, FaDocker, FaGitAlt } from 'react-icons/fa';
import {
    SiTypescript, SiTailwindcss, SiMysql, SiMongodb, SiCplusplus, SiSpringboot, SiKubernetes, SiD3Dotjs,
    SiSelenium, SiCucumber, SiVite, SiNetlify, SiFastapi, SiPostgresql, SiMariadb, SiMlflow, SiJunit5,
    SiPandas, SiNumpy, SiScikitlearn, SiPytorch, SiStreamlit, SiRabbitmq, SiApachespark, SiApachekafka, SiApacheairflow
} from 'react-icons/si';
import { useLanguage } from '../../context/LanguageContext';

// Keep in line with the Skills section of the CV.
const groups = [
    { key: "languages", items: [[FaPython, "Python"], [FaJava, "Java"], [FaJs, "JavaScript"], [SiTypescript, "TypeScript"], [SiCplusplus, "C++"]] },
    { key: "backend", items: [[SiFastapi, "FastAPI"], [SiSpringboot, "Spring Boot"], [FaNodeJs, "Node.js"], [SiRabbitmq, "RabbitMQ"]] },
    { key: "frontend", items: [[FaReact, "React"], [SiVite, "Vite"], [SiTailwindcss, "Tailwind CSS"], [SiD3Dotjs, "D3.js"], [SiStreamlit, "Streamlit"]] },
    { key: "databases", items: [[SiPostgresql, "PostgreSQL"], [SiMysql, "MySQL"], [SiMariadb, "MariaDB"], [SiMongodb, "MongoDB"]] },
    { key: "devops", items: [[FaDocker, "Docker"], [SiKubernetes, "Kubernetes"], [FaGitAlt, "Git"], [SiMlflow, "MLflow"], [SiNetlify, "Netlify"]] },
    { key: "dataeng", items: [[SiApachespark, "Apache Spark"], [SiApachekafka, "Apache Kafka"], [SiApacheairflow, "Apache Airflow"]] },
    { key: "dataml", items: [[SiPandas, "pandas"], [SiNumpy, "NumPy"], [SiScikitlearn, "scikit-learn"], [SiPytorch, "PyTorch"]] },
    { key: "testing", items: [[SiJunit5, "JUnit"], [SiSelenium, "Selenium"], [SiCucumber, "Cucumber"]] },
];

const Skills = () => {
    const { t } = useLanguage();
    return (
        <section className="skills section" id="skills">
            <h2 className="section__title" data-reveal>{t.skills.title}</h2>

            <div className="skills__container container">
                {groups.map((group, index) => (
                    <div className="skills__content" key={group.key} data-reveal style={{ "--reveal-delay": `${(index % 4) * 90}ms` }}>
                        <h3 className="skills__title">{t.skills[group.key]}</h3>
                        <div className="skills__box">
                            {group.items.map(([Icon, name]) => (
                                <div className="skills__data" key={name}>
                                    <Icon className="skills__icon" aria-hidden="true" />
                                    <span className="skills__name">{name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
