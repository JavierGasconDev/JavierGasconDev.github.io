document.addEventListener('DOMContentLoaded', () => {
    const i18n = window.PortfolioI18n;
    i18n.initSharedUI();

    const langToggle = document.getElementById('lang-toggle');

    const texts = {
        es: {
            page_title: 'Javier Gascón Pinedo — Ingeniero Multimedia',
            nav_profile: 'Perfil',
            nav_skills: 'Habilidades',
            nav_tech: 'Tecnología',
            nav_games: 'Videojuegos',
            nav_contact: 'Contacto',

            hero_eyebrow: 'Ingeniero Multimedia · Software & Sistemas Interactivos',
            hero_title_1: 'Construyo ',
            hero_title_accent: 'software, tecnología',
            hero_title_2: ' y experiencias interactivas.',
            hero_subtitle: 'Ingeniero Multimedia especializado en desarrollo de software, sistemas en tiempo real y videojuegos con C++, C# y Java. Combino base técnica de ingeniería con diseño interactivo orientado al rendimiento.',
            btn_projects: 'Explorar proyectos',
            btn_contact: 'Contactar',
            hero_stack_label: 'Stack principal',

            panel_file: 'perfil.config',
            metric_tfg_value: '10/10',
            metric_tfg_label: 'Nota en TFG',
            metric_areas_value: '2',
            metric_areas_label: 'Áreas: Tech y Juegos',
            metric_langs_value: '3+',
            metric_langs_label: 'C++ · C# · Java',
            metric_bilingual_value: 'ES/EN',
            metric_bilingual_label: 'Portfolio bilingüe',
            panel_focus_1: 'enfoque',
            panel_focus_1_val: '["Ingeniería Multimedia", "Software", "Interactivo"]',
            panel_focus_2: 'estado',
            panel_focus_2_val: '"Abierto a oportunidades"',

            skills_kicker: '00 // Capacidades',
            skills_title: 'Habilidades técnicas',
            skills_desc: 'Base sólida en ingeniería de software, gráficos y desarrollo en tiempo real aplicada a proyectos tecnológicos e interactivos.',

            skill_softdev_tag: 'Ingeniería',
            skill_softdev_title: 'Desarrollo de Software',
            skill_softdev_desc: 'Diseño e implementación de sistemas con foco en código limpio, arquitectura modular, resolución de problemas y mantenibilidad.',

            skill_gamedev_tag: 'Interactivo',
            skill_gamedev_title: 'Sistemas Interactivos y Videojuegos',
            skill_gamedev_desc: 'Desarrollo de aplicaciones y videojuegos para PC y móvil aplicando lógica en tiempo real, diseño de sistemas y optimización.',

            skill_engines_tag: 'Motores',
            skill_engines_title: 'Unreal Engine 5 & Unity',
            skill_engines_desc: 'Experiencia desarrollando sistemas de gameplay, herramientas, interfaces y despliegue WebGL con C++ / Blueprints y C#.',

            skill_cpp_tag: 'Lenguaje',
            skill_cpp_title: 'C++',
            skill_cpp_desc: 'Programación orientada a objetos, gestión de memoria y diseño de sistemas eficientes orientados al rendimiento.',

            skill_csharp_tag: 'Lenguaje',
            skill_csharp_title: 'C#',
            skill_csharp_desc: 'Desarrollo de lógica de aplicaciones, sistemas interactivos, mecánicas de juego y herramientas dentro de Unity.',

            skill_java_tag: 'Lenguaje',
            skill_java_title: 'Java',
            skill_java_desc: 'Aplicación de principios de POO, estructuras de datos y desarrollo de software robusto en proyectos académicos.',

            tech_kicker: '01 // Proyectos Tecnológicos',
            tech_title: 'Ingeniería y Tecnología',
            tech_desc: 'Espacio reservado para proyectos de software, sistemas multimedia, robótica e investigación aplicada. Próximamente documentados.',

            tech_status: 'Próximamente',
            tech_01_title: 'Proyecto Tecnológico 01',
            tech_01_desc: 'Espacio reservado para el primer proyecto tecnológico. Aquí se documentarán arquitectura, retos técnicos, stack utilizado y resultados.',
            tech_01_tag_1: 'Software',
            tech_01_tag_2: 'Sistemas',
            tech_01_tag_3: 'Por completar',

            tech_02_title: 'Proyecto Tecnológico 02',
            tech_02_desc: 'Espacio reservado para el segundo proyecto tecnológico. Listo para añadir demos, repositorio, métricas y capturas cuando esté preparado.',
            tech_02_tag_1: 'Multimedia',
            tech_02_tag_2: 'I+D',
            tech_02_tag_3: 'Por completar',

            tech_card_hint: 'En preparación · Editable',

            games_kicker: '02 // Videojuegos',
            games_title: 'Videojuegos e Interactivo',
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

            contact_kicker: '03 // Contacto',
            contact_title: '¿Hablamos?',
            contact_text: 'Disponible para colaborar en proyectos de ingeniería multimedia, desarrollo de software y experiencias interactivas. Puedes escribirme directamente a:',
            copy_email: 'Copiar correo',
            footer_copy: '© 2026 Javier Gascón Pinedo. Todos los derechos reservados.',
            footer_role: 'Ingeniería Multimedia · ES / EN'
        },
        en: {
            page_title: 'Javier Gascón Pinedo — Multimedia Engineer',
            nav_profile: 'Profile',
            nav_skills: 'Skills',
            nav_tech: 'Tech',
            nav_games: 'Games',
            nav_contact: 'Contact',

            hero_eyebrow: 'Multimedia Engineer · Software & Interactive Systems',
            hero_title_1: 'I build ',
            hero_title_accent: 'software, technology',
            hero_title_2: ' and interactive experiences.',
            hero_subtitle: 'Multimedia Engineer focused on software development, real-time systems, and video games using C++, C#, and Java. Combining solid engineering fundamentals with performance-driven interactive design.',
            btn_projects: 'Explore projects',
            btn_contact: 'Contact',
            hero_stack_label: 'Core stack',

            panel_file: 'profile.config',
            metric_tfg_value: '10/10',
            metric_tfg_label: 'Thesis grade',
            metric_areas_value: '2',
            metric_areas_label: 'Tracks: Tech & Games',
            metric_langs_value: '3+',
            metric_langs_label: 'C++ · C# · Java',
            metric_bilingual_value: 'ES/EN',
            metric_bilingual_label: 'Bilingual portfolio',
            panel_focus_1: 'focus',
            panel_focus_1_val: '["Multimedia Engineering", "Software", "Interactive"]',
            panel_focus_2: 'status',
            panel_focus_2_val: '"Open to opportunities"',

            skills_kicker: '00 // Capabilities',
            skills_title: 'Technical skills',
            skills_desc: 'Strong foundation in software engineering, graphics, and real-time development applied to technological and interactive projects.',

            skill_softdev_tag: 'Engineering',
            skill_softdev_title: 'Software Development',
            skill_softdev_desc: 'Designing and implementing software systems focused on clean code, modular architecture, problem-solving, and maintainability.',

            skill_gamedev_tag: 'Interactive',
            skill_gamedev_title: 'Interactive Systems & Games',
            skill_gamedev_desc: 'Hands-on development of PC and mobile interactive applications applying real-time logic, systems design, and optimization.',

            skill_engines_tag: 'Engines',
            skill_engines_title: 'Unreal Engine 5 & Unity',
            skill_engines_desc: 'Experience building gameplay systems, tools, UIs, and WebGL deployments with C++ / Blueprints and C#.',

            skill_cpp_tag: 'Language',
            skill_cpp_title: 'C++',
            skill_cpp_desc: 'Object-oriented programming, memory management, and performance-oriented system design.',

            skill_csharp_tag: 'Language',
            skill_csharp_title: 'C#',
            skill_csharp_desc: 'Application logic, interactive systems, gameplay mechanics, and tooling mainly within Unity.',

            skill_java_tag: 'Language',
            skill_java_title: 'Java',
            skill_java_desc: 'Applying OOP principles, data structures, and robust software engineering practices in academic projects.',

            tech_kicker: '01 // Tech Projects',
            tech_title: 'Engineering & Technology',
            tech_desc: 'Dedicated space for software engineering, multimedia systems, robotics, and applied R&D projects. Documentation coming soon.',

            tech_status: 'Coming soon',
            tech_01_title: 'Tech Project 01',
            tech_01_desc: 'Placeholder slot for the first technological project. Ready for architecture notes, technical challenges, stack details, and results.',
            tech_01_tag_1: 'Software',
            tech_01_tag_2: 'Systems',
            tech_01_tag_3: 'TBD',

            tech_02_title: 'Tech Project 02',
            tech_02_desc: 'Placeholder slot for the second technological project. Ready to add live demos, repository links, metrics, and screenshots.',
            tech_02_tag_1: 'Multimedia',
            tech_02_tag_2: 'R&D',
            tech_02_tag_3: 'TBD',

            tech_card_hint: 'Draft slot · Ready to edit',

            games_kicker: '02 // Video Games',
            games_title: 'Games & Interactive',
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

            contact_kicker: '03 // Contact',
            contact_title: 'Let’s talk',
            contact_text: 'Available to collaborate on multimedia engineering, software development, and interactive projects. Feel free to email me directly at:',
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
