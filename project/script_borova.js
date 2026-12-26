document.addEventListener('DOMContentLoaded', () => {
    const i18n = window.PortfolioI18n;
    i18n.initSharedUI();

    const langToggle = document.getElementById('lang-toggle');

    const texts = {
        es: {
            page_title: 'Borova: The Forsaken Village — Javier Gascón Pinedo',
            nav_home: 'Inicio',
            nav_dev: 'Desarrollo',
            nav_contact: 'Contacto',
            back_link: '← Volver a videojuegos',
            kicker: 'TFG · Nota final 10/10',
            title: 'Borova: The Forsaken Village',
            role: 'Rol Principal: <b>Desarrollador Único</b>',
            engine: 'Motor: <b>Unreal Engine 5</b>',
            desc_1: '<b>Borova: The Forsaken Village</b> es mi Trabajo de Fin de Grado, un videojuego de exploración y terror psicológico en primera persona desarrollado en Unreal Engine 5 que obtuvo una calificación final de <b>10/10</b>. Se centra en la narrativa ambiental, la resolución de puzles y la creación de una atmósfera inquietante dentro de un pueblo aislado.',
            desc_2: 'Desarrollado íntegramente en <b>Unreal Engine 5</b> combinando <b>C++</b> para la base de sistemas y <b>Blueprints</b> para las interacciones de escena.',
            section_core: 'Trabajo principal del desarrollo',
            c1_title: 'Mecánicas principales e integración narrativa',
            c1_intro: 'Como desarrollador único del proyecto, diseñé e implementé todas las mecánicas principales que definen la experiencia del jugador:',
            c1_b1: '<b>Movimiento e interacción:</b> Controles fluidos en primera persona, sistema de interacción con objetos y mecánicas de puzles combinando C++ y Blueprints.',
            c1_b2: '<b>IA enemiga y comportamiento:</b> Inteligencia artificial capaz de detectar, perseguir y atacar al jugador mediante estados y lógica de decisión orientada al gameplay.',
            c1_b3: '<b>Sistemas de narrativa:</b> Narrativa ambiental, notas, documentos interactuables y control del flujo narrativo ligado a la progresión.',
            c1_b4: '<b>Inventario y objetos:</b> Sistema funcional para recoger y utilizar objetos clave en la resolución de puzles.',
            c1_outro: 'El objetivo central fue integrar la jugabilidad de forma natural con la narrativa y la tensión psicológica.',
            c2_title: 'Atmósfera de terror psicológico y puzles',
            c2_intro: 'Para sostener la experiencia de terror psicológico diseñé e integré distintos sistemas y técnicas:',
            c2_b1: '<b>Integración de puzles:</b> Desafíos temáticos conectados con la exploración y las pistas del entorno.',
            c2_b2: '<b>Diseño sonoro atmosférico:</b> Implementación en el sistema de audio de Unreal Engine para reforzar tensión e inquietud.',
            c2_b3: '<b>Técnicas visuales sutiles:</b> Cambios ambientales y efectos progresivos frente al abuso de sustos directos.',
            c2_outro: 'El enfoque buscó construir una tensión constante centrada en la exploración y el misterio.',
            contact_kicker: 'Contacto',
            contact_title: '¿Hablamos?',
            contact_text: 'Puedes escribirme directamente por correo electrónico a:',
            copy_email: 'Copiar correo',
            footer_copy: '© 2026 Javier Gascón Pinedo. Todos los derechos reservados.'
        },
        en: {
            page_title: 'Borova: The Forsaken Village — Javier Gascón Pinedo',
            nav_home: 'Home',
            nav_dev: 'Development',
            nav_contact: 'Contact',
            back_link: '← Back to games',
            kicker: 'Thesis · Final grade 10/10',
            title: 'Borova: The Forsaken Village',
            role: 'Primary Role: <b>Sole Developer</b>',
            engine: 'Engine: <b>Unreal Engine 5</b>',
            desc_1: '<b>Borova: The Forsaken Village</b> is my Final Degree Project, a first-person psychological horror and exploration game developed in Unreal Engine 5 that received a final grade of <b>10/10</b>. It focuses on environmental storytelling, puzzle solving, and building an unsettling atmosphere inside an isolated village.',
            desc_2: 'Developed entirely in <b>Unreal Engine 5</b>, combining <b>C++</b> for core systems and <b>Blueprints</b> for in-world interactions.',
            section_core: 'Core Development Work',
            c1_title: 'Core Gameplay Mechanics & Narrative Integration',
            c1_intro: 'As the sole developer, I designed and implemented all core gameplay mechanics that define the player experience:',
            c1_b1: '<b>Movement and interaction:</b> Smooth first-person controls, object interaction systems, and puzzle mechanics combining C++ and Blueprints.',
            c1_b2: '<b>Enemy AI and behavior:</b> Artificial intelligence capable of detecting, pursuing, and attacking the player using state-based gameplay logic.',
            c1_b3: '<b>Narrative systems:</b> Environmental storytelling, interactable notes and documents, and progression-aligned narrative flow.',
            c1_b4: '<b>Inventory and items:</b> Functional inventory system to collect and use key items for solving puzzles.',
            c1_outro: 'A key focus was integrating gameplay seamlessly with narrative and psychological tension.',
            c2_title: 'Psychological Horror Atmosphere & Puzzles',
            c2_intro: 'To sustain the psychological horror experience, I designed and implemented several techniques and systems:',
            c2_b1: '<b>Puzzle integration:</b> Thematically relevant puzzles linked to exploration and environmental clues.',
            c2_b2: '<b>Atmospheric sound implementation:</b> Audio integration in Unreal Engine to reinforce tension and unease.',
            c2_b3: '<b>Subtle visual techniques:</b> Environmental shifts and gradual effects rather than relying on jump scares.',
            c2_outro: 'The goal was to build sustained dread centered on exploration and mystery.',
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
