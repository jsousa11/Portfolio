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
            description: "I'm doing a Master's in Computer Science at the University of Aveiro. Backend is what I enjoy most, but I also build websites for real people, like a booking site for a holiday home in the Azores that already takes bookings from guests.",
            contactBtn: 'Contact Me',
            scrollDown: 'Scroll down',
        },
        about: {
            title: 'About Me',
            box1Title: "Master's Student in Computer Science",
            box1Sub: "Master's in Computer Science at the University of Aveiro, after finishing my Bachelor's in Computer Science there.",
            box2Title: 'What I enjoy',
            box2Sub: "I've tried a bit of everything during my degree, but backend is where I feel at home: APIs, data, and the logic that keeps an app running behind the scenes.",
            box3Title: 'Soft Skills',
            box3Sub: "Three years on the marketing team of my student association taught me how to work with other people, handle deadlines and get things done.",
            cvEnglish: 'CV in English',
            cvPortuguese: 'CV in Portuguese',
        },
        skills: {
            title: 'Skills',
            subtitle: 'My technical level',
            languages: 'Languages',
            frontend: 'Front-end',
            backend: 'Back-end',
            devops: 'DevOps',
            testing: 'Testing',
            dataeng: 'Data Engineering',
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
            edu4Sub: "Helped promote the association's events and initiatives.",
            edu4Date: '2022 - 2025',
            exp0Title: 'Web Developer (part-time)',
            exp0Company: 'Client projects',
            exp0Date: 'Present',
            exp0Desc: "I built and look after two websites for a client. One is a booking site for a holiday home in the Azores, with card payments, calendars synced with Airbnb and Booking.com, and a panel where the owner manages everything. The other sells two apartments that are still being built.",
            exp1Title: 'Research Fellow',
            exp1Company: 'ILLIANCE Agenda, University of Aveiro',
            exp1Date: 'Feb 2025 - Jun 2026',
            exp1Desc: "I rebuilt a platform that forecasts demand for spare parts for an industrial partner. You upload the sales history, it trains six models and shows their forecasts side by side. It runs as Python microservices with FastAPI and MLflow, plus a Streamlit dashboard. I also worked on how to choose the best model week after week.",
            exp2Title: 'Rent-a-Car Assistant',
            exp2Company: 'SolBrava Rent-a-Car',
            exp2Date: 'Jun 2025 - Sep 2025',
            exp2Desc: 'Dealt with customers, handed over and checked in cars, and took care of the contracts.',
            exp3Title: 'Customer Service',
            exp3Company: 'University of Aveiro',
            exp3Date: 'Feb 2024 - Jun 2024',
            exp3Desc: 'Answered questions from students and staff about the university at the atUA front desk.',
        },
        projects: {
            title: 'Projects',
            codeBtn: 'Code',
            liveBtn: 'Live site',
            galleryBtn: 'Screenshots',
            close: 'Close',
            prev: 'Previous',
            next: 'Next',
            casaPontaNegraDesc: "Booking site for a holiday home in the Azores, used by real guests at casadapontanegra.com. Guests pick their dates and pay by card through Stripe. The calendar stays in sync with Airbnb and Booking.com, so the same night can't be booked twice.",
            casaAdminTitle: 'Casa da Ponta Negra: booking manager',
            casaAdminDesc: "The owner's side of Casa da Ponta Negra. One calendar shows the bookings from the website, Airbnb and Booking.com, and from there the owner blocks dates, leaves notes on a booking and sets the price for each month. It installs on the phone like an app and sends a notification when a new booking is paid.",
            singaporeDesc: 'Data platform with live and historical data from Singapore: taxis, traffic, incidents, cameras and weather. Python collects the data from public APIs, Kafka and Spark clean it in layers, Airflow runs it all, and PostgreSQL feeds the Superset dashboards. An LLM (Gemini) writes a short summary of how the city is doing. Built in a pair for the Data Engineering course.',
            residenciasAvenidaDesc: 'Website to sell two apartments still being built in Vila do Porto, Azores. Each apartment has its floor plan, the size of every room and photos, and buyers can get in touch directly.',
            easyFarmingDesc: 'Farmers register their crops and get notifications about them. Spring Boot backend with RabbitMQ and MySQL.',
            timeWiseDesc: 'Books appointments automatically and suggests other things to do in the free time around them.',
            dinenDashDesc: 'Food delivery platform split into microservices for login, payments, live order tracking and courier routes. They talk to each other through RabbitMQ and run on Kubernetes.',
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
        a11y: {
            openMenu: 'Open menu',
            closeMenu: 'Close menu',
            backToTop: 'Back to top',
            toggleLanguage: 'Switch language',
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
            description: "Estou a fazer o Mestrado em Engenharia Informática na Universidade de Aveiro. Gosto mais de backend, mas também faço sites para pessoas reais, como um site de reservas para uma casa de férias nos Açores que já recebe reservas de hóspedes.",
            contactBtn: 'Contacta-me',
            scrollDown: 'Desliza para baixo',
        },
        about: {
            title: 'Sobre Mim',
            box1Title: 'Mestrando em Engenharia Informática',
            box1Sub: 'Mestrado em Engenharia Informática na Universidade de Aveiro, depois de lá ter feito a licenciatura no mesmo curso.',
            box2Title: 'Do que gosto',
            box2Sub: 'No curso mexi um bocado em tudo, mas é no backend que me sinto em casa: APIs, dados e a lógica que põe uma aplicação a funcionar por trás.',
            box3Title: 'Soft Skills',
            box3Sub: 'Três anos na equipa de marketing da associação de estudantes ensinaram-me a trabalhar com outras pessoas, a cumprir prazos e a pôr as coisas a andar.',
            cvEnglish: 'CV em inglês',
            cvPortuguese: 'CV em português',
        },
        skills: {
            title: 'Competências',
            subtitle: 'O meu nível técnico',
            languages: 'Linguagens',
            frontend: 'Front-end',
            backend: 'Back-end',
            devops: 'DevOps',
            testing: 'Testes',
            dataeng: 'Engenharia de Dados',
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
            edu4Sub: 'Ajudei a divulgar os eventos e as iniciativas da associação.',
            edu4Date: '2022 - 2025',
            exp0Title: 'Web Developer (part-time)',
            exp0Company: 'Projetos para clientes',
            exp0Date: 'Presente',
            exp0Desc: 'Fiz e mantenho dois sites para um cliente. Um é o site de reservas de uma casa de férias nos Açores, com pagamento por cartão, calendários sincronizados com o Airbnb e o Booking e um painel onde o dono gere tudo. O outro serve para vender dois apartamentos que ainda estão em construção.',
            exp1Title: 'Investigador Bolseiro',
            exp1Company: 'ILLIANCE Agenda, Universidade de Aveiro',
            exp1Date: 'Fev 2025 - Jun 2026',
            exp1Desc: 'Refiz uma plataforma que prevê a procura de peças de substituição para um parceiro industrial. Carrega-se o histórico de vendas, ela treina seis modelos e mostra as previsões lado a lado. Funciona com microsserviços em Python, FastAPI e MLflow, e um dashboard em Streamlit. Também estudei como escolher o melhor modelo semana após semana.',
            exp2Title: 'Assistente de Rent-a-Car',
            exp2Company: 'SolBrava Rent-a-Car',
            exp2Date: 'Jun 2025 - Set 2025',
            exp2Desc: 'Atendia os clientes, entregava e recebia os carros e tratava dos contratos.',
            exp3Title: 'Atendimento ao Público',
            exp3Company: 'Universidade de Aveiro',
            exp3Date: 'Fev 2024 - Jun 2024',
            exp3Desc: 'Respondia às dúvidas de alunos e funcionários sobre a universidade, no balcão do atUA.',
        },
        projects: {
            title: 'Projetos',
            codeBtn: 'Código',
            liveBtn: 'Ver site',
            galleryBtn: 'Imagens',
            close: 'Fechar',
            prev: 'Anterior',
            next: 'Seguinte',
            casaPontaNegraDesc: 'Site de reservas de uma casa de férias nos Açores, usado por hóspedes reais em casadapontanegra.com. O hóspede escolhe as datas e paga com cartão pelo Stripe. O calendário está sempre sincronizado com o Airbnb e o Booking, para a mesma noite não ser reservada duas vezes.',
            casaAdminTitle: 'Casa da Ponta Negra: gestão de reservas',
            casaAdminDesc: 'O lado do dono da Casa da Ponta Negra. Num só calendário aparecem as reservas do site, do Airbnb e do Booking, e é daí que o dono bloqueia datas, deixa notas nas reservas e define o preço de cada mês. Instala-se no telemóvel como uma app e avisa quando entra uma reserva paga.',
            singaporeDesc: 'Plataforma de dados com informação ao vivo e histórica de Singapura: táxis, trânsito, incidentes, câmaras e meteorologia. O Python recolhe os dados de APIs públicas, o Kafka e o Spark limpam-nos por camadas, o Airflow coordena tudo e o PostgreSQL alimenta os dashboards em Superset. Um LLM (Gemini) escreve um pequeno resumo do estado da cidade. Feito a pares para a cadeira de Engenharia de Dados.',
            residenciasAvenidaDesc: 'Site para vender dois apartamentos ainda em construção em Vila do Porto, nos Açores. Cada apartamento tem a planta, a área de cada divisão e fotografias, e quem estiver interessado pode contactar diretamente.',
            easyFarmingDesc: 'Os agricultores registam as suas culturas e recebem notificações sobre elas. Backend em Spring Boot com RabbitMQ e MySQL.',
            timeWiseDesc: 'Marca compromissos automaticamente e sugere outras coisas para fazer no tempo livre à volta deles.',
            dinenDashDesc: 'Plataforma de entrega de comida dividida em microsserviços para login, pagamentos, seguimento das encomendas em tempo real e rotas dos estafetas. Falam entre si por RabbitMQ e correm em Kubernetes.',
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
        a11y: {
            openMenu: 'Abrir menu',
            closeMenu: 'Fechar menu',
            backToTop: 'Voltar ao topo',
            toggleLanguage: 'Mudar de língua',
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
