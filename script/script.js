document.addEventListener('DOMContentLoaded', () => {
    const i18n = window.PortfolioI18n;
    i18n.initSharedUI();

    const langToggle = document.getElementById('lang-toggle');

    const texts = {
        es: {
            page_title: 'Javier Gascón Pinedo — Ingeniero Multimedia',
            nav_profile: 'Perfil',
            nav_skills: 'Habilidades',
            nav_experience: 'Trayectoria',
            nav_tech: 'Tecnología',
            nav_games: 'Videojuegos',
            nav_contact: 'Contacto',

            hero_eyebrow: 'Ingeniero Multimedia · Software y Videojuegos',
            hero_title_1: 'Construyo ',
            hero_title_accent: 'software, tecnología',
            hero_title_2: ' y videojuegos.',
            hero_subtitle: 'Ingeniero Multimedia enfocado en el desarrollo de software, sistemas en tiempo real y videojuegos. Actualmente integro herramientas de inteligencia artificial en mi flujo de desarrollo para construir soluciones más rápidas, limpias y eficientes.',
            btn_projects: 'Explorar proyectos',
            btn_contact: 'Contactar',
            hero_stack_label: 'Stack principal',

            panel_file: 'perfil.config',
            metric_tfg_value: '10/10',
            metric_tfg_label: 'Nota en TFG',
            metric_areas_value: '2',
            metric_areas_label: 'Áreas: Tech y Videojuegos',
            metric_bilingual_value: 'ES/EN',
            metric_bilingual_label: 'Portfolio bilingüe',

            skills_kicker: '00 // Capacidades',
            skills_title: 'Habilidades técnicas',
            skills_desc: 'Base sólida en ingeniería de software, gráficos y desarrollo en tiempo real aplicada a proyectos tecnológicos e interactivos.',

            skill_backend_tag: 'Backend',
            skill_backend_title: 'Backend y Core',
            skill_backend_desc: 'Arquitectura escalable, APIs REST, bases de datos y lógica de servidor robusta con lenguajes tipados y Python.',

            skill_frontend_tag: 'Web & Móvil',
            skill_frontend_title: 'Frontend y Móvil',
            skill_frontend_desc: 'Interfaces web y aplicaciones multiplataforma modernas con foco en usabilidad, rendimiento y diseño responsivo.',

            skill_ai_tag: 'IA Aplicada',
            skill_ai_title: 'Desarrollo asistido por IA',
            skill_ai_desc: 'Integración de agentes y modelos de lenguaje en el flujo diario para acelerar prototipado, refactorización y depuración.',

            skill_engines_tag: 'Motores',
            skill_engines_title: 'Unreal Engine 5 & Unity',
            skill_engines_desc: 'Desarrollo de videojuegos 2D y 3D, diseño de mecánicas, sistemas de IA e interfaces.',

            skill_softdev_tag: 'Ingeniería',
            skill_softdev_title: 'Calidad y Arquitectura',
            skill_softdev_desc: 'Código limpio, pruebas unitarias, debugging sistemático y diseño modular orientado a la mantenibilidad.',

            exp_kicker: '01 // Trayectoria',
            exp_title: 'Experiencia y Formación',
            exp_desc: 'Recorrido académico y experiencia práctica en desarrollo multiplataforma.',
            exp_col_work: 'Experiencia laboral',
            exp_col_edu: 'Formación académica',
            exp_place: 'Alicante, España',
            exp_role: 'Desarrollador de Software Multiplataforma (Prácticas)',
            exp_b1: 'Desarrollo y evolución de funcionalidades en aplicación móvil multiplataforma.',
            exp_b2: 'Implementación de pruebas unitarias y tareas de debugging para reducir incidencias y reforzar la estabilidad del software.',
            edu_master_date: '2026 – Actualidad',
            edu_master_title: 'Máster en Ingeniería Informática',
            edu_degree_title: 'Grado en Ingeniería Multimedia',

            tech_kicker: '02 // Proyectos Tecnológicos',
            tech_title: 'Software',
            tech_desc: 'Proyectos de software y gráficos interactivos con arquitectura, funcionalidades y demos documentadas.',

            tech_status: 'Próximamente',
            tech_01_title: 'Workbench',
            tech_01_desc: 'Espacio de trabajo personal con proyectos, tablero Kanban, notas, recursos y objetivos. API REST con Spring Boot y persistencia en H2.',
            tech_01_cta: 'Ver proyecto',
            tech_01_badge: 'Aplicación Web',
            tech_01_tag_1: 'Software',
            tech_01_tag_2: 'Sistemas',
            tech_01_tag_3: 'Por completar',

            tech_02_title: 'Nexus — Launcher & Biblioteca',
            tech_02_desc: 'Aplicación de escritorio offline-first con Electron, React 19, TypeScript y SQLite que unifica juegos de Steam, Epic, GOG y emuladores con metadatos automáticos, música temática y soporte de mando.',
            tech_02_cta: 'Ver proyecto',
            tech_02_badge: 'App de Escritorio',
            tech_03_desc: 'Explorador 3D del sistema solar con Three.js, texturas planetarias, iluminación dinámica y viajes de cámara entre planetas.',
            tech_03_cta: 'Abrir demo',
            tech_03_badge: 'Demo 3D Interactiva',

            tech_card_hint: 'En preparación · Editable',

            games_kicker: '03 // Proyectos de Videojuegos',
            games_title: 'Videojuegos',
            games_desc: 'Proyectos seleccionados donde combino programación de sistemas, jugabilidad, diseño técnico y despliegue multiplataforma.',

            borova_badge: 'TFG · 10/10',
            borova_meta: 'Unreal Engine 5 · Proyecto Individual',
            borova_title: 'Borova: The Forsaken Village',
            borova_desc: 'Trabajo de Fin de Grado calificado con un 10/10. Videojuego en primera persona de exploración y terror psicológico desarrollado íntegramente en Unreal Engine 5 con C++ y Blueprints.',
            borova_cta: 'Ver proyecto',

            chess_badge: 'Jugable en WebGL',
            chess_meta: 'Unity · Móvil y Navegador',
            chess_title: 'Ajedrez 2D Móvil',
            chess_desc: 'Juego de ajedrez 2D optimizado para dispositivos móviles y táctiles, con motor completo de reglas en C#, interfaz limpia y despliegue WebGL jugable directamente en el navegador.',
            chess_cta: 'Jugar y ver detalles',

            contact_kicker: '04 // Contacto',
            contact_title: '¿Hablamos?',
            contact_meta: 'Alicante, España · Abierto a prácticas y oportunidades laborales',
            contact_text: 'Puedes escribirme directamente a:',
            copy_email: 'Copiar correo',
            footer_copy: '© 2026 Javier Gascón Pinedo. Todos los derechos reservados.',
            footer_role: 'Ingeniería Multimedia · ES / EN'
        },
        en: {
            page_title: 'Javier Gascón Pinedo — Multimedia Engineer',
            nav_profile: 'Profile',
            nav_skills: 'Skills',
            nav_experience: 'Background',
            nav_tech: 'Tech',
            nav_games: 'Games',
            nav_contact: 'Contact',

            hero_eyebrow: 'Multimedia Engineer · Software & Video Games',
            hero_title_1: 'I build ',
            hero_title_accent: 'software, technology',
            hero_title_2: ' and video games.',
            hero_subtitle: 'Multimedia Engineer focused on software development, real-time systems, and video games. I currently integrate artificial intelligence tools into my development workflow to build faster, cleaner, and more efficient solutions.',
            btn_projects: 'Explore projects',
            btn_contact: 'Contact',
            hero_stack_label: 'Core stack',

            panel_file: 'profile.config',
            metric_tfg_value: '10/10',
            metric_tfg_label: 'Thesis grade',
            metric_areas_value: '2',
            metric_areas_label: 'Tracks: Tech & Video Games',
            metric_bilingual_value: 'ES/EN',
            metric_bilingual_label: 'Bilingual portfolio',

            skills_kicker: '00 // Capabilities',
            skills_title: 'Technical skills',
            skills_desc: 'Strong foundation in software engineering, graphics, and real-time development applied to technological and interactive projects.',

            skill_backend_tag: 'Backend',
            skill_backend_title: 'Backend & Core',
            skill_backend_desc: 'Scalable architecture, REST APIs, databases, and robust server-side logic with strongly typed languages and Python.',

            skill_frontend_tag: 'Web & Mobile',
            skill_frontend_title: 'Frontend & Mobile',
            skill_frontend_desc: 'Modern web interfaces and cross-platform mobile apps focused on usability, performance, and responsive design.',

            skill_ai_tag: 'Applied AI',
            skill_ai_title: 'AI-Assisted Development',
            skill_ai_desc: 'Integrating coding agents and language models into the daily workflow to speed up prototyping, refactoring, and debugging.',

            skill_engines_tag: 'Engines',
            skill_engines_title: 'Unreal Engine 5 & Unity',
            skill_engines_desc: '2D and 3D game development, gameplay mechanics design, AI systems, and interfaces.',

            skill_softdev_tag: 'Engineering',
            skill_softdev_title: 'Quality & Architecture',
            skill_softdev_desc: 'Clean code, unit testing, systematic debugging, and modular design built for maintainability.',

            exp_kicker: '01 // Background',
            exp_title: 'Experience & Education',
            exp_desc: 'Academic journey and hands-on cross-platform development experience.',
            exp_col_work: 'Work experience',
            exp_col_edu: 'Education',
            exp_place: 'Alicante, Spain',
            exp_role: 'Cross-Platform Software Developer (Intern)',
            exp_b1: 'Development and evolution of features in a cross-platform mobile application.',
            exp_b2: 'Unit testing and debugging tasks to reduce bugs and strengthen software stability.',
            edu_master_date: '2026 – Present',
            edu_master_title: 'Master’s in Computer Engineering',
            edu_degree_title: 'B.Sc. in Multimedia Engineering',

            tech_kicker: '02 // Tech Projects',
            tech_title: 'Software',
            tech_desc: 'Software and interactive graphics projects with documented architecture, features and demos.',

            tech_status: 'Coming soon',
            tech_01_title: 'Workbench',
            tech_01_desc: 'Personal workspace for projects, a Kanban board, notes, resources and goals. Spring Boot REST API with H2 persistence.',
            tech_01_cta: 'View project',
            tech_01_badge: 'Web Application',
            tech_01_tag_1: 'Software',
            tech_01_tag_2: 'Systems',
            tech_01_tag_3: 'TBD',

            tech_02_title: 'Nexus — Launcher & Library',
            tech_02_desc: 'Offline-first desktop app built with Electron, React 19, TypeScript, and SQLite unifying Steam, Epic, GOG, and emulators with automated metadata, theme music, and gamepad support.',
            tech_02_cta: 'View project',
            tech_02_badge: 'Desktop App',
            tech_03_desc: 'A 3D solar system explorer with Three.js, planetary textures, dynamic lighting and cinematic camera travel between planets.',
            tech_03_cta: 'Open demo',
            tech_03_badge: 'Interactive 3D Demo',

            tech_card_hint: 'Draft slot · Ready to edit',

            games_kicker: '03 // Video Game Projects',
            games_title: 'Video Games',
            games_desc: 'Selected projects combining systems programming, gameplay mechanics, technical design, and cross-platform deployment.',

            borova_badge: 'Thesis · 10/10',
            borova_meta: 'Unreal Engine 5 · Solo Developer',
            borova_title: 'Borova: The Forsaken Village',
            borova_desc: 'Final Degree Project graded 10/10. A first-person exploration and psychological horror game developed entirely in Unreal Engine 5 using C++ and Blueprints.',
            borova_cta: 'View project',

            chess_badge: 'Playable WebGL',
            chess_meta: 'Unity · Mobile & Browser',
            chess_title: 'Chess 2D Mobile',
            chess_desc: 'A 2D chess game optimized for mobile and touch devices, featuring a complete C# rules engine, clean UI, and a WebGL build playable right in the browser.',
            chess_cta: 'Play & view details',

            contact_kicker: '04 // Contact',
            contact_title: 'Let’s talk',
            contact_meta: 'Alicante, Spain · Open to internships and job opportunities',
            contact_text: 'You can reach me directly at:',
            copy_email: 'Copy email',
            footer_copy: '© 2026 Javier Gascón Pinedo. All rights reserved.',
            footer_role: 'Multimedia Engineering · ES / EN'
        }
    };

    let currentLang = i18n.getLang();

    function applyLanguage() {
        const dict = texts[currentLang];
        document.documentElement.lang = currentLang;
        document.title = dict.page_title;

        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        i18n.renderToggleButton(langToggle, currentLang);
    }

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            currentLang = i18n.setLang(currentLang === 'es' ? 'en' : 'es');
            applyLanguage();
        });
    }

    applyLanguage();
});
