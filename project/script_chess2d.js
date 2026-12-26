document.addEventListener('DOMContentLoaded', () => {
    const i18n = window.PortfolioI18n;
    i18n.initSharedUI();

    const langToggle = document.getElementById('lang-toggle');

    const texts = {
        es: {
            page_title: 'Ajedrez 2D Móvil — Javier Gascón Pinedo',
            nav_home: 'Inicio',
            nav_dev: 'Desarrollo',
            nav_contact: 'Contacto',
            back_link: '← Volver a videojuegos',
            kicker: 'Unity · Jugable en WebGL',
            title: 'Ajedrez 2D Móvil',
            focus: 'Foco Principal: <b>UI/UX Móvil y Despliegue WebGL</b>',
            engine: 'Motor: <b>Unity · C#</b>',
            desc_1: 'Juega a este ajedrez 2D diseñado específicamente para dispositivos móviles directamente en tu navegador. El proyecto implementa las reglas oficiales del ajedrez, evaluación de estado del tablero, interfaz limpia y despliegue WebGL optimizado.',
            desc_2: 'Toda la experiencia está pensada para pantallas táctiles, con redimensionamiento responsivo del canvas y bajo consumo de recursos.',
            play_tip: 'Consejo: juega con gestos táctiles o arrastrando con el ratón.',
            section_core: 'Características principales',
            c1_title: 'Motor de reglas y gameplay',
            c1_intro: 'Implementación de las mecánicas centrales y sistemas de validación del ajedrez:',
            c1_b1: '<b>Validación de movimientos:</b> Lógica precisa para todas las piezas clásicas (peones, caballos, alfiles, torres, reinas y reyes).',
            c1_b2: '<b>Reglas especiales:</b> Soporte para enroque, captura al paso (en passant) y coronación del peón.',
            c1_b3: '<b>Bucle de juego:</b> Sistema por turnos con detección de jaque, jaque mate y tablas.',
            c1_outro: 'El motor de reglas está diseñado para evitar estados inválidos en el tablero.',
            c2_title: 'Diseño de interfaz móvil (UI/UX)',
            c2_intro: 'Centrado en ofrecer una experiencia fluida y cómoda en dispositivos táctiles:',
            c2_b1: '<b>Diseño responsivo:</b> El canvas se adapta automáticamente a orientaciones verticales típicas de móvil.',
            c2_b2: '<b>Controles táctiles:</b> Mecánicas de arrastrar y soltar optimizadas para una entrada precisa.',
            c2_b3: '<b>Estética limpia:</b> Diseño visual minimalista que mejora la legibilidad del tablero.',
            c2_outro: 'Esto garantiza una buena jugabilidad en pantallas de distintos tamaños.',
            contact_kicker: 'Contacto',
            contact_title: '¿Hablamos?',
            contact_text: 'Puedes escribirme directamente por correo electrónico a:',
            copy_email: 'Copiar correo',
            footer_copy: '© 2026 Javier Gascón Pinedo. Todos los derechos reservados.'
        },
        en: {
            page_title: 'Chess 2D Mobile — Javier Gascón Pinedo',
            nav_home: 'Home',
            nav_dev: 'Development',
            nav_contact: 'Contact',
            back_link: '← Back to games',
            kicker: 'Unity · Playable WebGL',
            title: 'Chess 2D Mobile',
            focus: 'Primary Focus: <b>Mobile UI/UX & WebGL Deployment</b>',
            engine: 'Engine: <b>Unity · C#</b>',
            desc_1: 'Play this 2D Chess game designed specifically for mobile devices right in your browser. The project implements standard chess rules, board state evaluation, clean UI, and an optimized WebGL deployment.',
            desc_2: 'The entire experience is tailored for touch screens with responsive canvas scaling and light resource consumption.',
            play_tip: 'Tip: play using touch gestures or mouse drag-and-drop.',
            section_core: 'Core Features',
            c1_title: 'Gameplay & Chess Rules Engine',
            c1_intro: 'Implemented core chess mechanics and validation systems including:',
            c1_b1: '<b>Move Validation:</b> Accurate logic for all classic pieces (pawns, knights, bishops, rooks, queens, and kings).',
            c1_b2: '<b>Special Rules:</b> Support for castling, en passant, and pawn promotion.',
            c1_b3: '<b>Game Loop:</b> Turn-based system with detection for check, checkmate, and stalemate.',
            c1_outro: 'The rules engine is designed to be robust and prevent invalid board states.',
            c2_title: 'Mobile UI/UX Design',
            c2_intro: 'Focused on creating a smooth and pleasant experience for touch devices:',
            c2_b1: '<b>Responsive Layout:</b> The game canvas automatically adapts to vertical mobile orientations.',
            c2_b2: '<b>Touch Inputs:</b> Drag-and-drop mechanics optimized for precise touch control.',
            c2_b3: '<b>Minimalist Aesthetics:</b> Clean visual design that enhances board readability.',
            c2_outro: 'This ensures the game remains highly playable across screen sizes.',
            contact_kicker: 'Contact',
            contact_title: 'Let’s talk',
            contact_text: 'You can reach me directly via email at:',
            copy_email: 'Copy email',
            footer_copy: '© 2026 Javier Gascón Pinedo. All rights reserved.'
        }
    };

    let currentLang = i18n.getLang();

    function applyLanguage() {
        const dict = texts[currentLang];
        document.documentElement.lang = currentLang;
        document.title = dict.page_title;

        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
            if (dict[key] !== undefined) el.textContent = dict[key];
        });

        document.querySelectorAll('[data-lang-html]').forEach(el => {
            const key = el.getAttribute('data-lang-html');
            if (dict[key] !== undefined) el.innerHTML = dict[key];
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
