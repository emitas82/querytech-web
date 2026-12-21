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
        "nav-cases": "Casos",
        "nav-imp": "Impacto",
        "nav-edu": "Educación Superior",
        "nav-process": "Proceso",
        "nav-stack": "Tecnología",
        "nav-faq": "FAQ",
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

        "prev-tab-1": "Retención Predictiva",
        "prev-tab-2": "Arquitectura Medallion",
        "prev-kpi-1": "Tasa de Retención",
        "prev-kpi-2": "Alertas Tempranas Activas",
        "prev-kpi-2-sub": "Cohorte 1er Año",
        "prev-kpi-3": "Precisión del Modelo (AUC)",
        "prev-chart-title": "Evolución de Retención vs. Línea Base",
        "prev-chart-legend": "Con Modelo IA",
        "prev-alerts-title": "Scoring de Riesgo en Tiempo Real",
        "prev-alert-1-t": "Ingeniería • 1er Año",
        "prev-alert-1-d": "Baja interacción LMS + 2 inasistencias",
        "prev-alert-2-t": "Ciencias Económicas • 2do Año",
        "prev-alert-2-d": "Mora administrativa + caída en parcial",
        "prev-alert-3-t": "Posgrado Online • Cohorte B",
        "prev-alert-3-d": "Sin acceso a plataforma hace 12 días",
        "med-1-t": "Ingestión Raw",
        "med-1-d": "SIU Guaraní, Moodle, Canvas, HubSpot y ERPs vía Azure Data Factory.",
        "med-2-t": "Curación & Calidad",
        "med-2-d": "Normalización, deduplicación y Delta Loads automatizados en Databricks / Fabric.",
        "med-3-t": "Analítica & IA",
        "med-3-d": "Tableros Power BI con seguridad RLS + modelos predictivos en producción.",
        "med-m-1": "Delta Load promedio: 4.2 min",
        "med-m-2": "RLS activo por facultad y rol",
        "med-m-3": "Linaje y auditoría 100% trazable",
        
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

        "cases-tag": "IMPACTO COMPROBADO",
        "cases-title": "Resultados medibles en producción",
        "cases-subtitle": "Proyectos reales implementados en instituciones educativas y organizaciones corporativas (datos anonimizados por NDA).",
        "case1-sector": "Universidad Privada • +12.000 alumnos",
        "case1-title": "Reducción en deserción de 1er año",
        "case1-desc": "Unificamos datos de LMS, asistencia y gestión académica para entrenar un modelo de riesgo temprano que alerta a tutorías 6 semanas antes del abandono.",
        "case2-sector": "Red Universitaria Multi-Sede",
        "case2-title": "Tiempo de cierre de reportes rectorales",
        "case2-desc": "Reemplazamos planillas manuales por un Data Warehouse Medallion con actualización nocturna y tableros ejecutivos gobernados con RLS por decano y facultad.",
        "case3-sector": "Escuela de Negocios & Posgrados",
        "case3-title": "Incremento en conversión de matrícula",
        "case3-desc": "Integramos HubSpot con el ERP académico y desplegamos un scoring de propensión de inscripción para priorizar el seguimiento comercial en tiempo real.",

        "proc-tag": "METODOLOGÍA",
        "proc-title": "De datos dispersos a decisiones predictivas en semanas",
        "proc-subtitle": "Un proceso iterativo, transparente y orientado a entregas rápidas de alto impacto institucional.",
        "proc-1-time": "Semanas 1–2",
        "proc-1-t": "Diagnóstico & Arquitectura",
        "proc-1-d": "Relevamos fuentes de datos (ERP, LMS, CRM), definimos KPIs prioritarios y diseñamos el blueprint cloud.",
        "proc-2-time": "Semanas 3–5",
        "proc-2-t": "Data Warehouse Medallion",
        "proc-2-d": "Construimos pipelines automatizados Bronze, Silver y Gold con controles de calidad y cargas incrementales.",
        "proc-3-time": "Semanas 6–9",
        "proc-3-t": "Modelos Predictivos & BI",
        "proc-3-d": "Entrenamos algoritmos de retención/conversión y publicamos tableros ejecutivos en Power BI con RLS.",
        "proc-4-time": "Continuo",
        "proc-4-t": "Adopción & Gobierno",
        "proc-4-d": "Capacitamos a tus equipos, monitoreamos la precisión de los modelos y escalamos nuevos casos de uso.",

        "faq-tag": "PREGUNTAS FRECUENTES",
        "faq-title": "Respuestas claras antes de empezar",
        "faq-subtitle": "Lo que suelen consultarnos rectores, directores académicos y líderes de tecnología.",
        "faq-1-q": "¿Con qué sistemas académicos y CRMs se integran?",
        "faq-1-a": "Nos conectamos con los principales sistemas de gestión académica, LMS y CRMs del mercado: SIU Guaraní, Banner, PeopleSoft, Moodle, Canvas, Blackboard, HubSpot, Salesforce, Oracle y SQL Server, mediante conectores nativos o pipelines ETL a medida.",
        "faq-2-q": "¿Cómo garantizan la seguridad y privacidad de los datos estudiantiles?",
        "faq-2-a": "Toda la arquitectura se despliega dentro del propio tenant cloud de la institución. Aplicamos cifrado en tránsito y en reposo, seguridad a nivel de fila (RLS) en Power BI, gobierno de accesos basado en roles y cumplimiento normativo estricto.",
        "faq-3-q": "¿Cuánto tiempo toma ver los primeros resultados?",
        "faq-3-a": "Trabajamos con entregas iterativas. En las primeras 4 a 6 semanas desplegamos la base del Data Warehouse y los primeros tableros ejecutivos en producción, avanzando luego hacia modelos predictivos de retención y optimización comercial.",
        "faq-4-q": "¿Necesitamos tener toda nuestra infraestructura ya migrada a Azure?",
        "faq-4-a": "No. Diseñamos arquitecturas multi-cloud sobre Microsoft Azure, AWS y Google Cloud, así como esquemas híbridos conectados de forma segura con servidores on-premise.",
        "faq-5-q": "¿Qué licencias de Power BI o nube requiere nuestra institución?",
        "faq-5-a": "Auditamos el volumen de datos y cantidad de usuarios para recomendar el esquema más rentable (Power BI Pro, Premium Per User o Microsoft Fabric), aprovechando descuentos educativos y evitando sobrecostos.",

        "contact-tag": "DIAGNÓSTICO TÉCNICO",
        "contact-chat-btn": "Iniciar chat en vivo ahora",
        "contact-sla": "Respuesta garantizada en menos de 24 hs hábiles.",
        "contact-copied": "¡Email copiado!",
        "form-name": "Nombre y apellido",
        "form-email": "Email institucional / corporativo",
        "form-org": "Institución / Empresa",
        "form-topic": "Área de interés",
        "form-opt-1": "Retención Estudiantil & IA Predictiva",
        "form-opt-2": "Power BI & Dashboards Ejecutivos",
        "form-opt-3": "Data Engineering & Medallion Lakehouse",
        "form-opt-4": "Data Governance & Seguridad RLS",
        "form-opt-5": "Otro proyecto de datos",
        "form-msg": "Contanos brevemente tu desafío",
        "form-submit": "Solicitar diagnóstico técnico",
        "form-sending": "Enviando consulta...",
        "form-err-fields": "Por favor completá todos los campos obligatorios con un email válido.",
        "form-success": "¡Gracias! Recibimos tu consulta. Un arquitecto de datos te responderá en menos de 24 hs hábiles.",
        "form-fallback": "No pudimos enviar el formulario automáticamente. Abrimos tu cliente de correo o podés escribirnos a info@querytech.com.ar.",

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
        "nav-cases": "Case Studies",
        "nav-imp": "Impact",
        "nav-edu": "Higher Education",
        "nav-process": "Process",
        "nav-stack": "Technology",
        "nav-faq": "FAQ",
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

        "prev-tab-1": "Predictive Retention",
        "prev-tab-2": "Medallion Architecture",
        "prev-kpi-1": "Retention Rate",
        "prev-kpi-2": "Active Early Alerts",
        "prev-kpi-2-sub": "1st Year Cohort",
        "prev-kpi-3": "Model Accuracy (AUC)",
        "prev-chart-title": "Retention Trend vs. Historical Baseline",
        "prev-chart-legend": "With AI Model",
        "prev-alerts-title": "Real-Time Risk Scoring",
        "prev-alert-1-t": "Engineering • 1st Year",
        "prev-alert-1-d": "Low LMS engagement + 2 missed labs",
        "prev-alert-2-t": "Economics • 2nd Year",
        "prev-alert-2-d": "Tuition delay + midterm score drop",
        "prev-alert-3-t": "Online Grad • Cohort B",
        "prev-alert-3-d": "No platform login for 12 days",
        "med-1-t": "Raw Ingestion",
        "med-1-d": "Banner, Moodle, Canvas, HubSpot & ERPs via Azure Data Factory.",
        "med-2-t": "Curation & Quality",
        "med-2-d": "Normalization, deduplication & automated Delta Loads in Databricks / Fabric.",
        "med-3-t": "Analytics & AI",
        "med-3-d": "Executive Power BI with RLS security + production ML models.",
        "med-m-1": "Avg Delta Load: 4.2 min",
        "med-m-2": "Row-Level Security by faculty",
        "med-m-3": "100% auditable data lineage",
        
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

        "cases-tag": "PROVEN IMPACT",
        "cases-title": "Measurable results in production",
        "cases-subtitle": "Real implementations across universities and enterprise organizations (anonymized under NDA).",
        "case1-sector": "Private University • 12,000+ students",
        "case1-title": "Reduction in 1st-year student dropout",
        "case1-desc": "We unified LMS, attendance, and SIS records to train an early-risk model alerting academic advisors 6 weeks before attrition.",
        "case2-sector": "Multi-Campus University Network",
        "case2-title": "Executive reporting cycle time",
        "case2-desc": "Replaced manual spreadsheets with a nightly Medallion Data Warehouse and Power BI dashboards governed by Row-Level Security per dean.",
        "case3-sector": "Business School & Graduate Programs",
        "case3-title": "Increase in enrollment conversion",
        "case3-desc": "Integrated HubSpot with the academic ERP and deployed enrollment propensity scoring to prioritize admissions outreach in real time.",

        "proc-tag": "METHODOLOGY",
        "proc-title": "From siloed data to predictive decisions in weeks",
        "proc-subtitle": "An iterative, transparent process focused on fast, high-impact institutional delivery.",
        "proc-1-time": "Weeks 1–2",
        "proc-1-t": "Discovery & Architecture",
        "proc-1-d": "We audit data sources (ERP, LMS, CRM), align priority KPIs, and design your cloud blueprint.",
        "proc-2-time": "Weeks 3–5",
        "proc-2-t": "Medallion Data Warehouse",
        "proc-2-d": "We build automated Bronze, Silver, and Gold pipelines with data quality checks and Delta loads.",
        "proc-3-time": "Weeks 6–9",
        "proc-3-t": "Predictive Models & BI",
        "proc-3-d": "We train retention/conversion ML models and launch executive Power BI dashboards with RLS.",
        "proc-4-time": "Ongoing",
        "proc-4-t": "Adoption & Governance",
        "proc-4-d": "We enable your teams, monitor model drift, and scale new analytical use cases continuously.",

        "faq-tag": "FREQUENTLY ASKED QUESTIONS",
        "faq-title": "Clear answers before we start",
        "faq-subtitle": "Common questions from rectors, academic directors, and IT leaders.",
        "faq-1-q": "Which academic systems and CRMs do you integrate with?",
        "faq-1-a": "We connect with leading SIS, LMS, and CRM platforms including Banner, PeopleSoft, SIU Guaraní, Moodle, Canvas, Blackboard, HubSpot, Salesforce, Oracle, and SQL Server via native connectors or custom ETL pipelines.",
        "faq-2-q": "How do you ensure student data security and privacy?",
        "faq-2-a": "All architecture runs inside your institution's own cloud tenant. We enforce encryption in transit and at rest, Power BI Row-Level Security (RLS), role-based access control, and strict regulatory compliance.",
        "faq-3-q": "How long does it take to see initial results?",
        "faq-3-a": "We deliver iteratively. Within the first 4 to 6 weeks we deploy the core Data Warehouse and initial executive dashboards in production, then layer predictive retention and commercial models.",
        "faq-4-q": "Do we need our entire infrastructure already migrated to Azure?",
        "faq-4-a": "No. We architect multi-cloud solutions across Microsoft Azure, AWS, and Google Cloud, as well as hybrid setups securely connected to on-premise servers.",
        "faq-5-q": "What Power BI or cloud licenses does our institution need?",
        "faq-5-a": "We evaluate your data volume and user base to recommend the most cost-effective licensing mix (Power BI Pro, PPU, or Microsoft Fabric), leveraging academic pricing.",

        "contact-tag": "TECHNICAL DISCOVERY",
        "contact-chat-btn": "Start live chat now",
        "contact-sla": "Guaranteed response within 24 business hours.",
        "contact-copied": "Email copied!",
        "form-name": "Full name",
        "form-email": "Work / institutional email",
        "form-org": "Institution / Company",
        "form-topic": "Area of interest",
        "form-opt-1": "Student Retention & Predictive AI",
        "form-opt-2": "Power BI & Executive Dashboards",
        "form-opt-3": "Data Engineering & Medallion Lakehouse",
        "form-opt-4": "Data Governance & RLS Security",
        "form-opt-5": "Other data project",
        "form-msg": "Tell us briefly about your challenge",
        "form-submit": "Request technical discovery",
        "form-sending": "Sending message...",
        "form-err-fields": "Please fill in all required fields with a valid email address.",
        "form-success": "Thank you! We received your request. A data architect will reply within 24 business hours.",
        "form-fallback": "We could not submit automatically. We opened your mail client, or write us at info@querytech.com.ar.",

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
        "nav-cases": "Casos",
        "nav-imp": "Impacto",
        "nav-edu": "Educação Superior",
        "nav-process": "Processo",
        "nav-stack": "Tecnologia",
        "nav-faq": "FAQ",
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

        "prev-tab-1": "Retenção Preditiva",
        "prev-tab-2": "Arquitetura Medallion",
        "prev-kpi-1": "Taxa de Retenção",
        "prev-kpi-2": "Alertas Precoces Ativos",
        "prev-kpi-2-sub": "Turma 1º Ano",
        "prev-kpi-3": "Precisão do Modelo (AUC)",
        "prev-chart-title": "Evolução da Retenção vs. Linha de Base",
        "prev-chart-legend": "Com Modelo IA",
        "prev-alerts-title": "Score de Risco em Tempo Real",
        "prev-alert-1-t": "Engenharia • 1º Ano",
        "prev-alert-1-d": "Baixo engajamento LMS + 2 faltas",
        "prev-alert-2-t": "Economia • 2º Ano",
        "prev-alert-2-d": "Atraso financeiro + queda em prova",
        "prev-alert-3-t": "Pós Online • Turma B",
        "prev-alert-3-d": "Sem acesso à plataforma há 12 dias",
        "med-1-t": "Ingestão Raw",
        "med-1-d": "Moodle, Canvas, Banner, HubSpot e ERPs via Azure Data Factory.",
        "med-2-t": "Curadoria & Qualidade",
        "med-2-d": "Normalização, deduplicação e Delta Loads no Databricks / Fabric.",
        "med-3-t": "Analytics & IA",
        "med-3-d": "Painéis Power BI com segurança RLS + modelos preditivos em produção.",
        "med-m-1": "Delta Load médio: 4.2 min",
        "med-m-2": "RLS ativo por faculdade e perfil",
        "med-m-3": "Linhagem e auditoria 100% rastreáveis",
        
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

        "cases-tag": "IMPACTO COMPROVADO",
        "cases-title": "Resultados mensuráveis em produção",
        "cases-subtitle": "Projetos reais implementados em instituições de ensino e empresas (dados anonimizados sob NDA).",
        "case1-sector": "Universidade Privada • +12.000 alunos",
        "case1-title": "Redução na evasão do 1º ano",
        "case1-desc": "Unificamos dados de LMS, frequência e sistema acadêmico para treinar um modelo de risco precoce que alerta tutores 6 semanas antes da evasão.",
        "case2-sector": "Rede Universitária Multi-Campus",
        "case2-title": "Tempo de fechamento de relatórios",
        "case2-desc": "Substituímos planilhas manuais por um Data Warehouse Medallion com atualização noturna e painéis executivos no Power BI com RLS por faculdade.",
        "case3-sector": "Escola de Negócios & Pós-Graduação",
        "case3-title": "Aumento na conversão de matrículas",
        "case3-desc": "Integramos HubSpot ao ERP acadêmico e implantamos score de propensão de matrícula para priorizar o time comercial em tempo real.",

        "proc-tag": "METODOLOGIA",
        "proc-title": "De dados dispersos a decisões preditivas em semanas",
        "proc-subtitle": "Um processo iterativo, transparente e orientado a entregas rápidas de alto impacto.",
        "proc-1-time": "Semanas 1–2",
        "proc-1-t": "Diagnóstico & Arquitetura",
        "proc-1-d": "Mapeamos fontes de dados (ERP, LMS, CRM), definimos KPIs prioritários e desenhamos o blueprint cloud.",
        "proc-2-time": "Semanas 3–5",
        "proc-2-t": "Data Warehouse Medallion",
        "proc-2-d": "Construímos pipelines automatizados Bronze, Silver e Gold com qualidade de dados e cargas Delta.",
        "proc-3-time": "Semanas 6–9",
        "proc-3-t": "Modelos Preditivos & BI",
        "proc-3-d": "Treinamos modelos de retenção/conversão e publicamos painéis executivos no Power BI com RLS.",
        "proc-4-time": "Contínuo",
        "proc-4-t": "Adoção & Governança",
        "proc-4-d": "Capacitamos equipes, monitoramos a precisão dos modelos e escalamos novos casos de uso.",

        "faq-tag": "PERGUNTAS FREQUENTES",
        "faq-title": "Respostas claras antes de começar",
        "faq-subtitle": "Dúvidas comuns de reitores, diretores acadêmicos e líderes de tecnologia.",
        "faq-1-q": "Com quais sistemas acadêmicos e CRMs vocês integram?",
        "faq-1-a": "Conectamos os principais sistemas acadêmicos, LMS e CRMs do mercado: Banner, PeopleSoft, SIU Guaraní, Moodle, Canvas, Blackboard, HubSpot, Salesforce, Oracle e SQL Server.",
        "faq-2-q": "Como garantem a segurança e privacidade dos dados dos alunos?",
        "faq-2-a": "Toda a arquitetura roda dentro do tenant cloud da própria instituição, com criptografia, Row-Level Security (RLS) no Power BI e controle de acesso rigoroso.",
        "faq-3-q": "Quanto tempo leva para ver os primeiros resultados?",
        "faq-3-a": "Trabalhamos em entregas iterativas. Nas primeiras 4 a 6 semanas colocamos em produção a base do Data Warehouse e os primeiros painéis executivos.",
        "faq-4-q": "Precisamos já ter toda a infraestrutura migrada para o Azure?",
        "faq-4-a": "Não. Desenhamos arquiteturas multi-cloud em Azure, AWS e Google Cloud, além de integrações híbridas seguras com servidores locais.",
        "faq-5-q": "Quais licenças de Power BI ou nuvem nossa instituição precisa?",
        "faq-5-a": "Avaliamos o volume de dados e usuários para recomendar o modelo mais econômico (Power BI Pro, PPU ou Microsoft Fabric), aproveitando condições educacionais.",

        "contact-tag": "DIAGNÓSTICO TÉCNICO",
        "contact-chat-btn": "Iniciar chat ao vivo agora",
        "contact-sla": "Resposta garantida em menos de 24 horas úteis.",
        "contact-copied": "E-mail copiado!",
        "form-name": "Nome completo",
        "form-email": "E-mail institucional / corporativo",
        "form-org": "Instituição / Empresa",
        "form-topic": "Área de interesse",
        "form-opt-1": "Retenção Estudantil & IA Preditiva",
        "form-opt-2": "Power BI & Painéis Executivos",
        "form-opt-3": "Engenharia de Dados & Lakehouse",
        "form-opt-4": "Governança de Dados & RLS",
        "form-opt-5": "Outro projeto de dados",
        "form-msg": "Conte brevemente o seu desafio",
        "form-submit": "Solicitar diagnóstico técnico",
        "form-sending": "Enviando mensagem...",
        "form-err-fields": "Por favor, preencha todos os campos obrigatórios com um e-mail válido.",
        "form-success": "Obrigado! Recebemos sua mensagem. Um arquiteto de dados responderá em menos de 24 horas úteis.",
        "form-fallback": "Não foi possível enviar automaticamente. Abrimos seu cliente de e-mail ou escreva para info@querytech.com.ar.",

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

// --- 9b. Hero Preview Tabs ---
function initHeroPreviewTabs() {
    const tabs = document.querySelectorAll('[data-preview-tab]');
    const panels = document.querySelectorAll('.preview-panel');
    if (!tabs.length || !panels.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetName = tab.getAttribute('data-preview-tab');
            tabs.forEach(t => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });

            panels.forEach(panel => {
                const isMatch = panel.id === `preview-panel-${targetName}`;
                panel.classList.toggle('active', isMatch);
                panel.hidden = !isMatch;
            });
        });
    });
}

// --- 9c. FAQ Accordion ---
function initFaqAccordion() {
    const triggers = document.querySelectorAll('.faq-trigger');
    if (!triggers.length) return;

    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const item = trigger.closest('.faq-item');
            const content = item ? item.querySelector('.faq-content') : null;
            if (!item || !content) return;

            const isOpen = trigger.getAttribute('aria-expanded') === 'true';

            // Close other open items for clean single-focus reading
            triggers.forEach(other => {
                if (other !== trigger) {
                    other.setAttribute('aria-expanded', 'false');
                    const otherItem = other.closest('.faq-item');
                    const otherContent = otherItem ? otherItem.querySelector('.faq-content') : null;
                    if (otherItem) otherItem.classList.remove('open');
                    if (otherContent) otherContent.hidden = true;
                }
            });

            trigger.setAttribute('aria-expanded', String(!isOpen));
            item.classList.toggle('open', !isOpen);
            content.hidden = isOpen;
        });
    });
}

// --- 9d. Contact Form, Copy Email & Live Chat Trigger ---
function initContactSection() {
    const chatBtn = document.getElementById('open-chat-btn');
    if (chatBtn) {
        chatBtn.addEventListener('click', () => {
            if (window.$chatwoot && typeof window.$chatwoot.toggle === 'function') {
                window.$chatwoot.toggle('open');
            } else {
                const nameInput = document.getElementById('cf-name');
                if (nameInput) nameInput.focus();
            }
        });
    }

    const copyBtn = document.getElementById('copy-email-btn');
    const copyLabel = document.getElementById('copy-email-label');
    if (copyBtn && copyLabel) {
        copyBtn.addEventListener('click', async () => {
            const email = copyBtn.getAttribute('data-email') || 'info@querytech.com.ar';
            try {
                await navigator.clipboard.writeText(email);
                copyLabel.textContent = translations[currentLang]['contact-copied'] || '¡Email copiado!';
                setTimeout(() => {
                    copyLabel.textContent = email;
                }, 2200);
            } catch (err) {
                window.location.href = `mailto:${email}`;
            }
        });
    }

    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('cf-submit');
    const feedback = document.getElementById('cf-feedback');
    if (!form || !submitBtn || !feedback) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        feedback.hidden = true;
        feedback.className = 'form-feedback';

        const name = form.querySelector('#cf-name').value.trim();
        const email = form.querySelector('#cf-email').value.trim();
        const org = form.querySelector('#cf-org').value.trim();
        const topic = form.querySelector('#cf-topic').value;
        const message = form.querySelector('#cf-message').value.trim();
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!name || !emailValid || !org || !message) {
            feedback.textContent = translations[currentLang]['form-err-fields'];
            feedback.classList.add('error');
            feedback.hidden = false;
            return;
        }

        const btnSpan = submitBtn.querySelector('span');
        const originalText = btnSpan ? btnSpan.textContent : '';
        submitBtn.disabled = true;
        if (btnSpan) btnSpan.textContent = translations[currentLang]['form-sending'];

        try {
            const res = await fetch(form.action, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name,
                    email,
                    organization: org,
                    topic,
                    message,
                    _subject: `Consulta QueryTECH (${topic}) - ${org}`
                })
            });

            if (!res.ok) throw new Error('HTTP error');

            form.reset();
            feedback.textContent = translations[currentLang]['form-success'];
            feedback.classList.add('success');
            feedback.hidden = false;
        } catch (err) {
            const subject = encodeURIComponent(`Consulta QueryTECH (${topic}) - ${org}`);
            const body = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\nInstitución/Empresa: ${org}\nInterés: ${topic}\n\nMensaje:\n${message}`);
            feedback.textContent = translations[currentLang]['form-fallback'];
            feedback.classList.add('error');
            feedback.hidden = false;
            window.location.href = `mailto:info@querytech.com.ar?subject=${subject}&body=${body}`;
        } finally {
            submitBtn.disabled = false;
            if (btnSpan) btnSpan.textContent = translations[currentLang]['form-submit'] || originalText;
        }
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
    initHeroPreviewTabs();
    initFaqAccordion();
    initContactSection();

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
