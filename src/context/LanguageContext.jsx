import React, { createContext, useState, useContext, useEffect } from 'react';

const translations = {
    en: {
        nav: {
            home: 'Home',
            about: 'About',
            skills: 'Skills',
            qualification: 'Qualification',
            projects: 'Projects',
            contact: 'Contact',
        },
        home: {
            subtitle: 'Software Engineer',
            description: "I'm a Computer Science Master's student at the University of Aveiro, and I also build websites for real clients, from booking platforms to real estate showcases. My academic journey has sharpened my ability to tackle challenges and work effectively within teams.",
            contactBtn: 'Contact Me',
            scrollDown: 'Scroll down',
        },
        about: {
            title: 'About Me',
            box1Title: "Master's Student in Computer Science",
            box1Sub: "Currently pursuing a Master's in Computer Science at the University of Aveiro, having completed a Bachelor's in Computer Science.",
            box2Title: 'My preferences',
            box2Sub: "Throughout my degree I had the opportunity to work with various technologies, but I've always been more drawn to backend development - solving complex problems and building the core functionalities of applications.",
            box3Title: 'Soft Skills',
            box3Sub: "Being part of a student association enhanced my teamwork and communication skills, preparing me to work effectively in diverse environments.",
            downloadCV: 'Download CV',
        },
        skills: {
            title: 'Skills',
            subtitle: 'My technical level',
            languages: 'Languages',
            frontend: 'Front-end',
            backend: 'Back-end',
            devops: 'DevOps',
            testing: 'Testing',
            dataml: 'Data & ML',
            databases: 'Databases',
        },
        qualification: {
            title: 'Qualification',
            subtitle: 'My personal journey',
            educationTab: 'Education',
            experienceTab: 'Experience',
            edu1Title: "Master's in Computer Science",
            edu1School: 'University of Aveiro',
            edu1Date: '2025 - Present',
            edu2Title: "Master's in Computer and Telematics Engineering (not finished)",
            edu2School: 'University of Aveiro',
            edu2Date: '2024 - 2025',
            edu3Title: "Bachelor's in Computer Science",
            edu3School: 'University of Aveiro',
            edu3Date: '2020 - 2024',
            edu4Title: 'Marketing Team, AETTUA',
            edu4Sub: 'Contributing to the promotion of events and initiatives within the association, enhancing teamwork, communication, and project management skills.',
            edu4Date: '2022 - 2025',
            exp0Title: 'Web Developer (part-time)',
            exp0Company: 'Client projects',
            exp0Date: 'Present',
            exp0Desc: 'Built and maintain two live websites for a client: a booking platform for a holiday rental, with Stripe payments, availability synced with Airbnb and Booking.com and an admin area for the host, and a sales website for two apartments.',
            exp1Title: 'Research Fellow',
            exp1Company: 'ILLIANCE Agenda, University of Aveiro',
            exp1Date: 'Feb 2025 - Jun 2026',
            exp1Desc: "Rebuilt a demand forecasting platform for an industrial partner's spare parts as Python microservices (FastAPI, MariaDB, MLflow) with a Streamlit dashboard, where six Machine Learning models train on uploaded sales data. Also researched model selection for time series forecasting.",
            exp2Title: 'Rent-a-Car Assistant',
            exp2Company: 'SolBrava Rent-a-Car',
            exp2Date: 'Jun 2025 - Sep 2025',
            exp2Desc: 'Responsible for customer service, vehicle handovers and returns, contract management.',
            exp3Title: 'Customer Service',
            exp3Company: 'University of Aveiro',
            exp3Date: 'Feb 2024 - Jun 2024',
            exp3Desc: 'Providing direct assistance to the public at atUA, addressing inquiries to students and staff about university matters and ensuring a positive customer experience.',
        },
        projects: {
            title: 'Projects',
            codeBtn: 'Code',
            liveBtn: 'Live site',
            galleryBtn: 'Screenshots',
            close: 'Close',
            prev: 'Previous',
            next: 'Next',
            casaPontaNegraDesc: 'Direct booking website for a holiday rental in the Azores, live at casadapontanegra.com. Guests book and pay through Stripe. Availability syncs both ways with Airbnb and Booking.com (iCal), and dates are held for 30 minutes during checkout to prevent double bookings. The host has an admin area, installable on the phone with push notifications, to see bookings from every channel in one calendar, block dates and change prices.',
            residenciasAvenidaDesc: 'Website for the off-plan sale of two new apartments in Vila do Porto, Azores. Presents each unit with floor plans, room-by-room areas, a photo gallery with lightbox and location, with a direct contact channel for buyers.',
            easyFarmingDesc: 'A platform that allows users to input information about their crops and receive timely notifications, helping optimize crop management and farming efficiency.',
            timeWiseDesc: 'A system that automates appointment scheduling and suggests complementary activities, enhancing time management for individuals and groups.',
            dinenDashDesc: 'A food delivery platform built on a microservices architecture with dedicated services for authentication, payments, real-time order tracking, and route optimisation.',
        },
        contact: {
            title: 'Get in touch',
            subtitle: 'Contact Me',
            emailTitle: 'Email',
            emailBtn: 'Write me',
            githubTitle: 'GitHub',
            githubBtn: 'Visit me',
            linkedinTitle: 'LinkedIn',
            linkedinBtn: 'Connect with me',
        },
        footer: {
            about: 'About',
            skills: 'Skills',
            portfolio: 'Portfolio',
        },
    },
    pt: {
        nav: {
            home: 'Início',
            about: 'Sobre',
            skills: 'Competências',
            qualification: 'Qualificação',
            projects: 'Projetos',
            contact: 'Contacto',
        },
        home: {
            subtitle: 'Engenheiro de Software',
            description: "Sou estudante de Mestrado em Engenharia Informática na Universidade de Aveiro e desenvolvo também sites para clientes reais, de plataformas de reservas a montras imobiliárias. Ao longo do meu percurso académico, desenvolvi a capacidade de resolver problemas complexos e colaborar eficazmente em equipa.",
            contactBtn: 'Contacta-me',
            scrollDown: 'Desliza para baixo',
        },
        about: {
            title: 'Sobre Mim',
            box1Title: 'Mestrando em Engenharia Informática',
            box1Sub: 'Estou atualmente a frequentar o Mestrado em Engenharia Informática na Universidade de Aveiro, após ter concluído a Licenciatura em Engenharia Informática.',
            box2Title: 'As minhas preferências',
            box2Sub: 'Ao longo do meu curso, trabalhei com diversas tecnologias, mas tenho uma preferência clara pelo desenvolvimento backend: construir a lógica central das aplicações e resolver os problemas mais desafiantes por detrás dos bastidores.',
            box3Title: 'Soft Skills',
            box3Sub: 'A participação numa associação de estudantes desenvolveu as minhas competências de trabalho em equipa e comunicação, preparando-me para diferentes tipos de ambientes.',
            downloadCV: 'Download do meu CV',
        },
        skills: {
            title: 'Competências',
            subtitle: 'O meu nível técnico',
            languages: 'Linguagens',
            frontend: 'Front-end',
            backend: 'Back-end',
            devops: 'DevOps',
            testing: 'Testes',
            dataml: 'Dados e ML',
            databases: 'Bases de dados',
        },
        qualification: {
            title: 'Qualificação',
            subtitle: 'O meu percurso',
            educationTab: 'Educação',
            experienceTab: 'Experiência',
            edu1Title: 'Mestrado em Engenharia Informática',
            edu1School: 'Universidade de Aveiro',
            edu1Date: '2025 - Presente',
            edu2Title: 'Mestrado em Engenharia de Computadores e Telemática (não concluído)',
            edu2School: 'Universidade de Aveiro',
            edu2Date: '2024 - 2025',
            edu3Title: 'Licenciatura em Engenharia Informática',
            edu3School: 'Universidade de Aveiro',
            edu3Date: '2020 - 2024',
            edu4Title: 'Equipa de Marketing, AETTUA',
            edu4Sub: 'Contribuição para a promoção de eventos e iniciativas da associação, desenvolvendo competências de trabalho em equipa, comunicação e gestão de projetos.',
            edu4Date: '2022 - 2025',
            exp0Title: 'Web Developer (part-time)',
            exp0Company: 'Projetos para clientes',
            exp0Date: 'Presente',
            exp0Desc: 'Desenvolvi e mantenho dois sites em produção para um cliente: uma plataforma de reservas para um alojamento local, com pagamentos Stripe, disponibilidade sincronizada com o Airbnb e o Booking e uma área de gestão para o anfitrião, e um site de venda de dois apartamentos.',
            exp1Title: 'Investigador Bolseiro',
            exp1Company: 'ILLIANCE Agenda, Universidade de Aveiro',
            exp1Date: 'Fev 2025 - Jun 2026',
            exp1Desc: 'Refiz uma plataforma de previsão de procura de peças de substituição para um parceiro industrial, com microsserviços em Python (FastAPI, MariaDB, MLflow) e um dashboard em Streamlit, onde seis modelos de Machine Learning treinam com os dados de vendas carregados. Investiguei também a seleção de modelos para previsão de séries temporais.',
            exp2Title: 'Assistente de Rent-a-Car',
            exp2Company: 'SolBrava Rent-a-Car',
            exp2Date: 'Jun 2025 - Set 2025',
            exp2Desc: 'Atendimento ao cliente, entrega e receção de viaturas, gestão de contratos.',
            exp3Title: 'Atendimento ao Público',
            exp3Company: 'Universidade de Aveiro',
            exp3Date: 'Fev 2024 - Jun 2024',
            exp3Desc: 'Assistência direta ao público no atUA, resposta a questões e resolução de problemas dos alunos/docentes com a universidade.',
        },
        projects: {
            title: 'Projetos',
            codeBtn: 'Código',
            liveBtn: 'Ver site',
            galleryBtn: 'Imagens',
            close: 'Fechar',
            prev: 'Anterior',
            next: 'Seguinte',
            casaPontaNegraDesc: 'Site de reservas diretas para um alojamento local nos Açores, em uso real em casadapontanegra.com. Os hóspedes reservam e pagam pelo Stripe. A disponibilidade sincroniza nos dois sentidos com o Airbnb e o Booking (iCal), e as datas ficam retidas 30 minutos durante o pagamento para evitar reservas duplicadas. O anfitrião tem uma área própria, instalável no telemóvel e com notificações, para ver as reservas de todas as plataformas num só calendário, bloquear datas e mudar preços.',
            residenciasAvenidaDesc: 'Site para a venda em planta de dois apartamentos novos em Vila do Porto, nos Açores. Apresenta cada fração com plantas, áreas de cada divisão, uma galeria de fotografias e a localização, com um canal de contacto direto para os compradores.',
            easyFarmingDesc: 'Plataforma que permite aos utilizadores introduzir informações sobre as suas culturas e receber notificações atempadas, ajudando a otimizar a gestão agrícola.',
            timeWiseDesc: 'Sistema que automatiza o agendamento de compromissos e sugere atividades complementares, melhorando a gestão do tempo.',
            dinenDashDesc: 'Plataforma de entrega de comida assente numa arquitetura de microsserviços, com serviços para autenticação, pagamentos, rastreamento de pedidos em tempo real e otimização de rotas.',
        },
        contact: {
            title: 'Contacta-me',
            subtitle: 'Entra em contacto',
            emailTitle: 'Email',
            emailBtn: 'Escreve-me',
            githubTitle: 'GitHub',
            githubBtn: 'Visita-me',
            linkedinTitle: 'LinkedIn',
            linkedinBtn: 'Conecta comigo',
        },
        footer: {
            about: 'Sobre',
            skills: 'Competências',
            portfolio: 'Portfólio',
        },
    },
};

const STORAGE_KEY = 'portfolio-language';

// Saved choice first, then the browser language (PT if it starts with "pt"), else EN.
const getInitialLanguage = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'en' || saved === 'pt') return saved;
    } catch (e) { /* storage unavailable */ }
    const browserLang = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return browserLang.toLowerCase().startsWith('pt') ? 'pt' : 'en';
};

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(getInitialLanguage);
    const toggleLanguage = () => setLanguage(l => (l === 'en' ? 'pt' : 'en'));

    useEffect(() => {
        document.documentElement.lang = language;
        try { localStorage.setItem(STORAGE_KEY, language); } catch (e) { /* storage unavailable */ }
    }, [language]);
    const t = translations[language];

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
