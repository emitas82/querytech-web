/**
 * QueryTECH - Premium Agency Engine
 * Handles theme toggling, multi-language switching, scroll animations,
 * animated number counters, mobile navigation, and live status.
 */

// --- 1. Multilanguage Translations Dictionary ---
const translations = {
    es: {
        "page-title": "QueryTECH | Partner Estratégico de IA & Analítica Predictiva",
        "page-desc": "Expertos en retención académica, analítica avanzada con Power BI y arquitecturas modernas de datos en Azure y AWS. Partner de IA y Big Data para universidades y empresas.",
        "skip-link": "Saltar al contenido principal",
        "status-live": "OPERATIVO",
        "nav-sol": "Soluciones",
        "nav-imp": "Impacto",
        "nav-edu": "Educación Superior",
        "nav-stack": "Tecnología",
        "nav-btn": "Contáctanos",
        
        "hero-badge": "Partner Estratégico de IA & Datos",
        "hero-title-1": "Transformamos datos en impacto con",
        "hero-title-2": "Inteligencia Artificial",
        "hero-desc": "Diseñamos ecosistemas de datos de próxima generación y modelos predictivos especializados en retención académica, optimización comercial y arquitecturas analíticas en Azure y AWS.",
        "hero-btn-primary": "Explorar soluciones",
        "hero-btn-secondary": "Agendar llamada técnica",
        "hero-badge-1": "Arquitectos Certificados en Azure",
        "hero-badge-2": "Analítica Predictiva para Educación Superior",
        "hero-badge-3": "Arquitectura Medallion Lakehouse",
        
        "stat-1-num": "15",
        "stat-1-prefix": "+",
        "stat-1-title": "Instituciones Universitarias",
        "stat-1-desc": "Confían en nuestros modelos y arquitectura analítica",
        
        "stat-2-num": "20",
        "stat-2-prefix": "+",
        "stat-2-title": "Modelos Predictivos en Producción",
        "stat-2-desc": "Algoritmos activos de retención estudiantil y scoring",
        
        "stat-3-num": "99.9",
        "stat-3-prefix": "",
        "stat-3-suffix": "%",
        "stat-3-title": "Disponibilidad Multi-Cloud",
        "stat-3-desc": "Infraestructuras resilientes en Azure, AWS y GCP",

        "sol-tag": "Nuestras Soluciones",
        "sol-title": "Ecosistemas integrales para organizaciones impulsadas por datos",
        "sol-subtitle": "Desde la ingestión masiva hasta modelos predictivos en tiempo real, cubrimos todo el ciclo de madurez analítica.",
        
        "card1-tag": "BUSINESS INTELLIGENCE",
        "card1-t": "Data Analytics & BI",
        "card1-d": "Modelamos e integramos analítica avanzada y dashboards inteligentes adaptados al negocio. Convertimos datos complejos en conocimiento accionable y reportes automatizados en tiempo real para acelerar la toma de decisiones estratégicas.",
        "card1-feature-1": "Dashboards ejecutivos en Power BI con RLS avanzado",
        "card1-feature-2": "Integración nativa de CRM (HubSpot, Salesforce)",
        
        "card2-tag": "DATA ENGINEERING",
        "card2-t": "Data Engineering & Lakehouse",
        "card2-d": "Diseñamos e implementamos arquitecturas invisibles pero robustas de Modern Data Warehouse y Data Lakehouse bajo Medallion Architecture (Bronze, Silver, Gold). Estructuramos pipelines automáticos optimizados para cargas masivas Delta Loads.",
        "card2-feature-1": "Medallion Architecture (Bronze, Silver, Gold)",
        "card2-feature-2": "Orquestación escalable con Databricks y Azure Data Factory",
        
        "card3-tag": "MACHINE LEARNING & AI",
        "card3-t": "Data Science & Modelos Predictivos",
        "card3-d": "Desarrollamos algoritmos de Machine Learning, Deep Learning e IA Generativa orientados a generar ventajas competitivas sostenibles. Especialistas en scoring predictivo para retención estudiantil, prevención de bajas y optimización comercial.",
        "card3-feature-1": "Predicción temprana de deserción estudiantil",
        "card3-feature-2": "Modelos de propensión de matrícula y conversión",
        
        "card4-tag": "SECURITY & COMPLIANCE",
        "card4-t": "Data Governance & Seguridad",
        "card4-d": "Establecemos marcos sólidos de gobernanza para convertir la información en un activo estratégico confiable, auditable y seguro. Creamos catálogos de metadatos, linaje de datos y políticas de seguridad y control de acceso a nivel de fila.",
        "card4-feature-1": "Catálogo unificado de metadatos y linaje punta a punta",
        "card4-feature-2": "Políticas RLS y cumplimiento normativo estricto",

        "edu-tag": "ESPECIALIZACIÓN SECTORIAL",
        "edu-title": "Líderes en analítica avanzada para Educación Superior",
        "edu-desc": "Ayudamos a universidades e institutos de América Latina a anticiparse a la deserción, optimizar su matrícula y centralizar su gestión académica mediante arquitecturas de datos de clase mundial.",
        "edu-f1-title": "Retención Estudiantil Temprana",
        "edu-f1-desc": "Alertas automáticas preventivas basadas en comportamiento académico, interacción en LMS y factores socioeconómicos.",
        "edu-f2-title": "Data Warehouse Académico Unificado",
        "edu-f2-desc": "Consolidación de sistemas de gestión (SIU Guaraní, Banner, Canvas, Blackboard) en una sola fuente de verdad.",
        "edu-f3-title": "Dashboards de Gestión Rectoral",
        "edu-f3-desc": "Indicadores clave de eficiencia terminal, desgranamiento, rendimiento docente y ocupación de aulas.",

        "stack-tag": "INFRAESTRUCTURA Y STACK",
        "stack-title": "Tecnología de estándar corporativo global",
        "stack-subtitle": "Trabajamos con las plataformas líderes del cuadrante de Gartner para garantizar escalabilidad y máxima disponibilidad.",
        "stack-cat-1": "Cloud Providers",
        "stack-cat-2": "Data Engineering & Pipeline",
        "stack-cat-3": "Bases de Datos & Analytics",

        "cta-title": "¿Listo para transformar la toma de decisiones con IA?",
        "cta-desc": "Conversa con uno de nuestros arquitectos de datos y descubre cómo podemos potenciar los resultados de tu institución.",
        "cta-btn": "Hablar con un especialista",
        "cta-secondary": "Escríbenos a info@querytech.com.ar",

        "footer-about": "QueryTECH es tu partner tecnológico en IA, ingeniería de datos y analítica predictiva. Especialistas en soluciones para educación superior y enterprises.",
        "footer-nav-title": "Navegación",
        "footer-contact-title": "Contacto Directo",
        "footer-hours": "Lunes a Viernes (09:00 - 18:00 UTC-3)",
        "footer-rights": "© 2026 QueryTECH. Todos los derechos reservados. Buenos Aires, Argentina."
    },
    en: {
        "page-title": "QueryTECH | Strategic AI & Predictive Analytics Partner",
        "page-desc": "Experts in student retention, advanced Power BI analytics, and modern cloud data architectures on Azure and AWS for Higher Education and enterprises.",
        "skip-link": "Skip to main content",
        "status-live": "OPERATIONAL",
        "nav-sol": "Solutions",
        "nav-imp": "Impact",
        "nav-edu": "Higher Education",
        "nav-stack": "Technology",
        "nav-btn": "Contact Us",
        
        "hero-badge": "Strategic AI & Data Partner",
        "hero-title-1": "Transforming data into real impact with",
        "hero-title-2": "Artificial Intelligence",
        "hero-desc": "We build next-generation data ecosystems and predictive models specialized in academic student retention, business growth, and modern cloud architectures on Azure and AWS.",
        "hero-btn-primary": "Explore solutions",
        "hero-btn-secondary": "Schedule technical call",
        "hero-badge-1": "Azure Certified Architects",
        "hero-badge-2": "Higher-Ed Predictive Analytics",
        "hero-badge-3": "Medallion Lakehouse Stack",
        
        "stat-1-num": "15",
        "stat-1-prefix": "+",
        "stat-1-title": "Higher Education Institutions",
        "stat-1-desc": "Rely on our predictive models and cloud data architectures",
        
        "stat-2-num": "20",
        "stat-2-prefix": "+",
        "stat-2-title": "Predictive Models in Production",
        "stat-2-desc": "Active algorithms predicting student retention and sales",
        
        "stat-3-num": "99.9",
        "stat-3-prefix": "",
        "stat-3-suffix": "%",
        "stat-3-title": "Multi-Cloud Reliability",
        "stat-3-desc": "Resilient infrastructure across Azure, AWS, and GCP",

        "sol-tag": "Our Solutions",
        "sol-title": "Comprehensive ecosystems for data-driven organizations",
        "sol-subtitle": "From massive streaming ingestion to real-time machine learning inference, we cover your complete analytical maturity.",
        
        "card1-tag": "BUSINESS INTELLIGENCE",
        "card1-t": "Data Analytics & BI",
        "card1-d": "We model and integrate advanced analytics and intelligent dashboards tailored to business goals. We turn complex data into actionable insight and real-time automated reports to speed up strategic decisions.",
        "card1-feature-1": "Executive Power BI dashboards with robust RLS",
        "card1-feature-2": "Native CRM integration (HubSpot, Salesforce)",
        
        "card2-tag": "DATA ENGINEERING",
        "card2-t": "Data Engineering & Lakehouse",
        "card2-d": "We design and deploy robust, invisible architectures for Modern Data Warehouses and Lakehouses using Medallion Architecture (Bronze, Silver, Gold). We automate pipelines optimized for large Delta Loads.",
        "card2-feature-1": "Medallion Architecture (Bronze, Silver, Gold)",
        "card2-feature-2": "Scalable orchestration with Databricks & Azure Data Factory",
        
        "card3-tag": "MACHINE LEARNING & AI",
        "card3-t": "Data Science & Predictive AI",
        "card3-d": "We develop Machine Learning, Deep Learning, and Generative AI algorithms aimed at sustainable competitive advantages. Specialists in predictive scoring for student churn prevention and commercial conversion.",
        "card3-feature-1": "Early student dropout risk prediction",
        "card3-feature-2": "Enrollment propensity and conversion modeling",
        
        "card4-tag": "SECURITY & COMPLIANCE",
        "card4-t": "Data Governance & Security",
        "card4-d": "We establish solid governance frameworks to turn your information into a secure, auditable, and reliable strategic asset. We create metadata catalogs, end-to-end data lineage, and row-level access control policies.",
        "card4-feature-1": "Unified metadata catalog & end-to-end data lineage",
        "card4-feature-2": "Row-Level Security (RLS) & strict compliance",

        "edu-tag": "INDUSTRY SPECIALIZATION",
        "edu-title": "Leaders in advanced analytics for Higher Education",
        "edu-desc": "We help universities across the Americas anticipate student attrition, optimize enrollment, and unify academic administration with world-class cloud data architectures.",
        "edu-f1-title": "Early Student Retention",
        "edu-f1-desc": "Proactive automated risk alerts based on academic performance, LMS interactions, and socioeconomic indicators.",
        "edu-f2-title": "Unified Academic Data Warehouse",
        "edu-f2-desc": "Consolidation of academic management systems (Banner, Canvas, Blackboard, ERPs) into a single source of truth.",
        "edu-f3-title": "Executive Deans & Rectory Dashboards",
        "edu-f3-desc": "Real-time indicators of completion rate, retention, faculty efficiency, and campus facility utilization.",

        "stack-tag": "INFRASTRUCTURE & TECH STACK",
        "stack-title": "Global enterprise-grade technology stack",
        "stack-subtitle": "We operate with Gartner Magic Quadrant leaders to ensure uncompromising scalability and peak performance.",
        "stack-cat-1": "Cloud Providers",
        "stack-cat-2": "Data Engineering & Pipelines",
        "stack-cat-3": "Databases & Analytics",

        "cta-title": "Ready to transform decision-making with AI?",
        "cta-desc": "Talk directly with one of our principal data architects and discover how we can elevate your organization.",
        "cta-btn": "Speak with a specialist",
        "cta-secondary": "Email us at info@querytech.com.ar",

        "footer-about": "QueryTECH is your strategic partner in AI, data engineering, and predictive analytics. Specialists in higher education and corporate enterprises.",
        "footer-nav-title": "Navigation",
        "footer-contact-title": "Direct Contact",
        "footer-hours": "Monday to Friday (09:00 - 18:00 UTC-3)",
        "footer-rights": "© 2026 QueryTECH. All rights reserved. Buenos Aires, Argentina."
    },
    pt: {
        "page-title": "QueryTECH | Parceiro Estratégico de IA & Análise Preditiva",
        "page-desc": "Especialistas em retenção acadêmica, análise avançada com Power BI e arquiteturas modernas de dados no Azure e AWS para Ensino Superior e empresas.",
        "skip-link": "Pular para o conteúdo principal",
        "status-live": "OPERACIONAL",
        "nav-sol": "Soluções",
        "nav-imp": "Impacto",
        "nav-edu": "Educação Superior",
        "nav-stack": "Tecnologia",
        "nav-btn": "Contate-nos",
        
        "hero-badge": "Parceiro Estratégico de IA & Dados",
        "hero-title-1": "Transformamos dados em impacto real com",
        "hero-title-2": "Inteligência Artificial",
        "hero-desc": "Construímos ecossistemas modernos de dados e modelos preditivos especializados em retenção acadêmica, otimização comercial e arquiteturas em nuvem no Azure e AWS.",
        "hero-btn-primary": "Explorar soluções",
        "hero-btn-secondary": "Agendar chamada técnica",
        "hero-badge-1": "Arquitetos Certificados no Azure",
        "hero-badge-2": "Análise Preditiva para Ensino Superior",
        "hero-badge-3": "Arquitetura Medallion Lakehouse",
        
        "stat-1-num": "15",
        "stat-1-prefix": "+",
        "stat-1-title": "Instituições de Ensino Superior",
        "stat-1-desc": "Confiam em nossos modelos e arquiteturas de dados",
        
        "stat-2-num": "20",
        "stat-2-prefix": "+",
        "stat-2-title": "Modelos Preditivos em Produção",
        "stat-2-desc": "Algoritmos ativos de retenção e previsão comercial",
        
        "stat-3-num": "99.9",
        "stat-3-prefix": "",
        "stat-3-suffix": "%",
        "stat-3-title": "Disponibilidade Multi-Cloud",
        "stat-3-desc": "Infraestruturas resilientes no Azure, AWS e GCP",

        "sol-tag": "Nossas Soluções",
        "sol-title": "Ecossistemas completos para organizações orientadas a dados",
        "sol-subtitle": "Da ingestão massiva a modelos preditivos em tempo real, cobrimos todo o ciclo de maturidade analítica.",
        
        "card1-tag": "BUSINESS INTELLIGENCE",
        "card1-t": "Data Analytics & BI",
        "card1-d": "Modelamos e integramos análise avançada e painéis inteligentes adaptados ao negócio. Convertemos dados complexos em insights acionáveis e relatórios automatizados em tempo real.",
        "card1-feature-1": "Painéis executivos no Power BI com RLS avançado",
        "card1-feature-2": "Integração nativa de CRM (HubSpot, Salesforce)",
        
        "card2-tag": "DATA ENGINEERING",
        "card2-t": "Data Engineering & Lakehouse",
        "card2-d": "Projetamos e implementamos arquiteturas robustas de Modern Data Warehouse e Lakehouse sob Medallion Architecture (Bronze, Silver, Gold). Estruturamos pipelines otimizados para cargas Delta.",
        "card2-feature-1": "Medallion Architecture (Bronze, Silver, Gold)",
        "card2-feature-2": "Orquestração com Databricks e Azure Data Factory",
        
        "card3-tag": "MACHINE LEARNING & AI",
        "card3-t": "Data Science & Modelos Preditivos",
        "card3-d": "Desenvolvemos algoritmos de Machine Learning, Deep Learning e IA Generativa orientados a vantagens competitivas sustentáveis. Especialistas em score preditivo para retenção de estudantes.",
        "card3-feature-1": "Previsão precoce de evasão estudantil",
        "card3-feature-2": "Modelos de propensão de matrícula e conversão",
        
        "card4-tag": "SECURITY & COMPLIANCE",
        "card4-t": "Data Governance & Segurança",
        "card4-d": "Estabelecemos estruturas sólidas de governança para transformar sua informação em um ativo estratégico confiável, auditável e seguro. Criamos catálogos de metadados e controle de acesso.",
        "card4-feature-1": "Catálogo unificado de metadados e linhagem ponta a ponta",
        "card4-feature-2": "Políticas RLS e conformidade rigorosa",

        "edu-tag": "ESPECIALIZAÇÃO SETORIAL",
        "edu-title": "Líderes em análise avançada para o Ensino Superior",
        "edu-desc": "Apoiamos universidades a antecipar a evasão, otimizar matrículas e unificar a gestão acadêmica com arquiteturas de dados de padrão mundial.",
        "edu-f1-title": "Retenção Estudantil Precoce",
        "edu-f1-desc": "Alertas automáticos baseados em engajamento em LMS, notas e fatores socioeconômicos.",
        "edu-f2-title": "Data Warehouse Acadêmico Unificado",
        "edu-f2-desc": "Consolidação de sistemas acadêmicos em uma fonte única e confiável da verdade.",
        "edu-f3-title": "Painéis de Gestão para Reitorias",
        "edu-f3-desc": "Indicadores de taxa de conclusão, evasão, produtividade docente e utilização de recursos.",

        "stack-tag": "INFRAESTRUTURA E STACK",
        "stack-title": "Tecnologia de padrão corporativo global",
        "stack-subtitle": "Trabalhamos com os líderes do Gartner para assegurar escalabilidade sem concessões.",
        "stack-cat-1": "Provedores de Nuvem",
        "stack-cat-2": "Engenharia de Dados",
        "stack-cat-3": "Bancos de Dados & Analytics",

        "cta-title": "Pronto para transformar sua tomada de decisão com IA?",
        "cta-desc": "Converse com nossos arquitetos de dados e impulsione os resultados da sua instituição.",
        "cta-btn": "Falar com um especialista",
        "cta-secondary": "Escreva para info@querytech.com.ar",

        "footer-about": "QueryTECH é seu parceiro estratégico em IA, engenharia de dados e análise preditiva. Especialistas em ensino superior e empresas.",
        "footer-nav-title": "Navegação",
        "footer-contact-title": "Contato Direto",
        "footer-hours": "Segunda a Sexta (09:00 - 18:00 UTC-3)",
        "footer-rights": "© 2026 QueryTECH. Todos os direitos reservados. Buenos Aires, Argentina."
    }
};

let currentLang = 'es';

// --- 2. Language Switcher ---
function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('querytech_lang', lang);

    // Sync document language and metadata
    document.documentElement.lang = lang;
    if (translations[lang]['page-title']) {
        document.title = translations[lang]['page-title'];
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && translations[lang]['page-desc']) {
        metaDesc.setAttribute('content', translations[lang]['page-desc']);
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
        const isActive = btn.getAttribute('data-lang') === lang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key] !== undefined) {
            el.innerHTML = translations[lang][key];
        }
    });

    // Re-trigger counter values and clock month localization
    updateCounterValues(lang);
    updateClockDisplay();
}

function updateCounterValues(lang) {
    const stat1 = document.getElementById('stat-counter-1');
    const stat2 = document.getElementById('stat-counter-2');
    const stat3 = document.getElementById('stat-counter-3');
    if (stat1 && translations[lang]['stat-1-num']) stat1.setAttribute('data-target', translations[lang]['stat-1-num']);
    if (stat2 && translations[lang]['stat-2-num']) stat2.setAttribute('data-target', translations[lang]['stat-2-num']);
    if (stat3 && translations[lang]['stat-3-num']) stat3.setAttribute('data-target', translations[lang]['stat-3-num']);
}

// --- 3. Theme Toggle (Light / Dark) ---
function initTheme() {
    const savedTheme = localStorage.getItem('querytech_theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light') {
        setTheme('light');
    } else if (savedTheme === 'dark' || prefersDark) {
        setTheme('dark');
    } else {
        setTheme('dark'); // default premium dark
    }
}

function setTheme(theme) {
    const htmlEl = document.documentElement;
    const themeBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = document.getElementById('theme-toggle-icon');
    const themeText = document.getElementById('theme-toggle-text');

    if (theme === 'light') {
        htmlEl.classList.remove('dark-theme');
        htmlEl.classList.add('light-theme');
        localStorage.setItem('querytech_theme', 'light');
        if (themeIcon) themeIcon.className = 'fa-solid fa-moon';
        if (themeText) themeText.textContent = 'DARK';
    } else {
        htmlEl.classList.remove('light-theme');
        htmlEl.classList.add('dark-theme');
        localStorage.setItem('querytech_theme', 'dark');
        if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
        if (themeText) themeText.textContent = 'LIGHT';
    }
}

function toggleTheme() {
    const isLight = document.documentElement.classList.contains('light-theme');
    setTheme(isLight ? 'dark' : 'light');
}

// --- 4. Live UTC-3 Clock (Buenos Aires timezone for both time & date) ---
const clockMonths = {
    es: ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'],
    en: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
    pt: ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ']
};

function updateClockDisplay() {
    const clockEl = document.getElementById('live-clock');
    if (!clockEl) return;

    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'America/Argentina/Buenos_Aires',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    }).formatToParts(now);

    const map = {};
    parts.forEach(p => { map[p.type] = p.value; });

    const months = clockMonths[currentLang] || clockMonths.es;
    const monthIndex = Math.max(0, Math.min(11, parseInt(map.month, 10) - 1));
    const timeStr = `${map.hour}:${map.minute}:${map.second}`;
    clockEl.textContent = `UTC-3 ${timeStr} • ${map.day} ${months[monthIndex]} ${map.year}`;
}

function startClock() {
    updateClockDisplay();
    setInterval(updateClockDisplay, 1000);
}

// --- 5. Animated Number Counters (Scroll triggered) ---
let animatedCounters = false;

function initCounters() {
    const counterElements = document.querySelectorAll('.stat-number');
    if (!counterElements.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animatedCounters) {
                animatedCounters = true;
                counterElements.forEach(counter => {
                    animateCounter(counter);
                });
                obs.disconnect();
            }
        });
    }, { threshold: 0.25 });

    const statsSection = document.getElementById('impacto');
    if (statsSection) observer.observe(statsSection);
}

function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-target')) || 0;
    const isDecimal = target % 1 !== 0;
    const duration = 1600; // ms
    const startTime = performance.now();

    function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // easeOutExpo function for smooth high-end deceleration
        const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = target * easeOut;

        el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);

        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            el.textContent = isDecimal ? target.toFixed(1) : target;
        }
    }

    requestAnimationFrame(step);
}

// --- 6. Scroll Animations (Fade-in, Stagger Reveal) ---
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                // Optional: keep observing or unobserve once revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach(el => observer.observe(el));
}

// --- 7. Sticky Navbar Transition on Scroll ---
function initNavbarScroll() {
    const navbar = document.querySelector('.site-nav');
    if (!navbar) return;

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 50) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }
        lastScroll = currentScroll;
    }, { passive: true });
}

// --- 8. Mobile Navigation Drawer ---
function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-drawer-backdrop');
    const closeBtn = document.getElementById('mobile-drawer-close');
    const links = document.querySelectorAll('.mobile-nav-link');

    if (!toggleBtn || !drawer) return;

    function openMenu() {
        drawer.classList.add('active');
        drawer.setAttribute('aria-hidden', 'false');
        if (backdrop) backdrop.classList.add('active');
        toggleBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        drawer.classList.remove('active');
        drawer.setAttribute('aria-hidden', 'true');
        if (backdrop) backdrop.classList.remove('active');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    toggleBtn.addEventListener('click', () => {
        const isActive = drawer.classList.contains('active');
        if (isActive) closeMenu();
        else openMenu();
    });

    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    if (backdrop) backdrop.addEventListener('click', closeMenu);

    links.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('active')) {
            closeMenu();
        }
    });
}

// --- 8b. Navbar Scrollspy ---
function initScrollspy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link-item, .mobile-nav-link');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    const isMatch = link.getAttribute('href') === `#${id}`;
                    link.classList.toggle('active', isMatch);
                });
            }
        });
    }, {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
    });

    sections.forEach(sec => observer.observe(sec));
}

// --- 9. Interactive Bento Card Mouse Light Glow ---
function initCardGlowEffect() {
    const cards = document.querySelectorAll('.interactive-glow-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

// --- 10. DOM Ready Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    
    // Set initial language from storage or default
    const savedLang = localStorage.getItem('querytech_lang') || 'es';
    setLanguage(savedLang);

    startClock();
    initCounters();
    initScrollReveal();
    initNavbarScroll();
    initMobileMenu();
    initScrollspy();
    initCardGlowEffect();

    // Event listeners for theme and language
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
});
