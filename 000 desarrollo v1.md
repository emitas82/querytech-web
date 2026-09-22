# Roadmap de Desarrollo y SEO - QueryTECH 2026

## 1. Estrategia SEO y Palabras Clave Core
Para dominar los nichos específicos de educación superior y analítica corporativa, el index incluye los siguientes términos integrados semánticamente en los encabezados y metatags:
* **Power BI universidades** (Enfoque principal del Hero y soluciones)
* **dashboards académicos** (Implementado en la sección de analítica y BI)
* **BI educativo** (Inyectado en la descripción y badges principales)
* **ETL Power BI** (Eje central de la sección de Data Engineering)
* **integración HubSpot Power BI** (Caso de uso explícito en flujos comerciales)
* **RLS Power BI** (Seguridad a nivel de fila integrada en la sección de Gobernanza)
* **Data Warehouse educación** (Estructura base para la arquitectura Medallion)

## 2. Estructura de Maquetación y Diseño CSS
Para evitar colisiones de estilos entre las declaraciones globales y los componentes, se unificaron las reglas bajo una arquitectura limpia:
* **Grilla Bento Asimétrica:** Implementada mediante `grid-template-columns: repeat(12, 1fr)` en la sección de soluciones, distribuyendo las tarjetas en proporciones asimétricas (`span 7` y `span 5`) para romper la monotonía visual.
* **Tech Stack Showcase:** Sección de infraestructura totalmente centrada y distribuida en 3 filas de categorías horizontales (`Cloud Providers`, `Data Engineering`, `Database & Analytics`) utilizando píldoras contenedoras (`.tech-pill-item`) individuales para cada tecnología.
* **Modo Oscuro Dinámico:** Sincronizado mediante la clase global `body.dark-theme` que altera de forma limpia las variables personalizadas de CSS (`--brand`, `--card-surface`, `--text-theme-main`) sin duplicar selectores.

## 3. Estado de los Archivos Core (Versión Definitiva)
* **index.html:** Contiene la semántica estructurada, metatags SEO completos, inyección de iconos de Font Awesome y la lógica en JavaScript de inicialización de `particles.js` coordinada con el reloj dinámico.
* **style.css:** Centraliza el reset global, los comportamientos fluidos de Flexbox/Grid y las reglas de adaptación responsive (`@media`) para colapsar las grillas de forma limpia en smartphones y tablets.