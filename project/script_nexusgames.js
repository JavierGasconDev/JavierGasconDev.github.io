document.addEventListener('DOMContentLoaded', () => {
    const i18n = window.PortfolioI18n;
    i18n.initSharedUI();

    const langToggle = document.getElementById('lang-toggle');

    const texts = {
        es: {
            github_link: 'Ver repositorio en GitHub ↗',
            page_title: 'Nexus — Launcher y Biblioteca de Videojuegos | Javier Gascón Pinedo',
            nav_home: 'Inicio',
            nav_dev: 'Arquitectura',
            nav_contact: 'Contacto',
            back_link: '← Volver a proyectos tecnológicos',
            kicker: 'Aplicación de escritorio',
            title: 'Nexus',
            screenshot_caption: 'Nexus Launcher · Biblioteca de Steam',
            screenshot_alt: 'Ventana de Nexus Launcher con la biblioteca de juegos de Steam',
            role: 'Rol: <b>Desarrollador Único</b>',
            type: 'Tipo: <b>Aplicación Multiplataforma Offline-First</b>',
            targets: 'Targets: <b>Windows · Linux · macOS</b>',
            desc_1: '<b>Nexus</b> es una aplicación de escritorio que reúne juegos de <b>Steam, Epic Games y GOG</b> y colecciones retro gestionadas mediante emuladores. La biblioteca local puede consultarse sin conexión. Las integraciones de metadatos y medios en línea requieren internet.',
            desc_2: 'Construida sobre <b>Electron + React 19 + TypeScript</b> con base de datos embebida <b>SQLite</b> (<code>better-sqlite3</code> en modo WAL), comunicación segura por IPC y empaquetado listo para producción con <b>Electron Builder</b> (instalador NSIS para Windows, AppImage/deb en Linux y DMG en macOS).',
            section_core: 'Arquitectura y funcionalidades clave',
            c1_title: 'Arquitectura multicapa Electron (Main · Preload · Renderer)',
            c1_intro: 'La aplicación separa claramente las responsabilidades entre el proceso principal de Node.js, la capa de seguridad y la interfaz en React:',
            arch_main: 'Servicios de sistema: SQLite en modo WAL (caché en RAM y mmap), detectores de tiendas, escáner de ROMs, lanzador de procesos y descargas de medios.',
            arch_preload: 'Exposición controlada mediante Context Bridge (window.electronAPI) con contratos tipados en TypeScript sin habilitar Node directo en la UI.',
            arch_renderer: 'React 19 + Zustand + Tailwind CSS con tarjetas memoizadas (React.memo), virtualización preparada y vistas en Grid, Boxart y Lista.',
            c2_title: 'Detección automática de tiendas y lanzador de emuladores',
            c2_intro: 'Motor modular de servicios orientado a reducir al mínimo la configuración manual del usuario:',
            c2_b1: '<b>Detectores nativos de tiendas:</b> Importación automática de bibliotecas de <b>Steam</b> (manifiestos <code>.acf</code>), <b>Epic Games</b> y <b>GOG</b> sin pedir credenciales.',
            c2_b2: '<b>Escáner inteligente de ROMs:</b> Detección por carpetas con limpieza automática de etiquetas de región/versión y asociación directa con su plataforma.',
            c2_b3: '<b>Lanzador con plantillas:</b> Perfiles preconfigurados para <b>PCSX2</b>, <b>RetroArch</b>, <b>Dolphin</b>, <b>RPCS3</b> y <b>Ryujinx</b>, además de ejecutables nativos de PC.',
            c2_b4: '<b>Seguimiento de sesiones:</b> Registro automático del tiempo total jugado y última sesión en base de datos local.',
            c3_title: 'Enriquecimiento de metadatos, multimedia y experiencia de consola',
            c3_intro: 'Pensado para sentirse como una consola moderna, manteniendo todos los recursos cacheados en local mediante el protocolo propio game-media://:',
            c3_b1: '<b>Metadatos y artwork:</b> Integración con <b>RAWG</b>, <b>SteamGridDB</b> y <b>HowLongToBeat</b> (duración principal, extras y 100%) además de tráilers integrados.',
            c3_b2: '<b>Música temática por juego:</b> Reproducción de OST estilo PS5/Steam Deck con audio local o desde YouTube, <i>debounce</i>, <i>fade-in/out</i> y pausa automática al lanzar un juego.',
            c3_b3: '<b>Colecciones y Tier Lists:</b> Organización personalizada en colecciones, estados de completado y editor interactivo de <i>tier lists</i>.',
            c3_b4: '<b>Soporte de mando:</b> Hook dedicado con la <b>Gamepad API</b> para navegar la biblioteca con mandos de Xbox, PlayStation o Switch.',
            contact_kicker: 'Contacto',
            contact_title: '¿Hablamos?',
            contact_text: 'Puedes escribirme directamente a:',
            copy_email: 'Copiar correo',
            footer_copy: '© 2026 Javier Gascón Pinedo. Todos los derechos reservados.'
        },
        en: {
            github_link: 'View GitHub repository ↗',
            page_title: 'Nexus — Video Game Library & Launcher | Javier Gascón Pinedo',
            nav_home: 'Home',
            nav_dev: 'Architecture',
            nav_contact: 'Contact',
            back_link: '← Back to tech projects',
            kicker: 'Desktop application',
            title: 'Nexus',
            screenshot_caption: 'Nexus Launcher · Steam Library',
            screenshot_alt: 'Nexus Launcher window showing the Steam game library',
            role: 'Role: <b>Solo Developer</b>',
            type: 'Type: <b>Offline-First Cross-Platform App</b>',
            targets: 'Targets: <b>Windows · Linux · macOS</b>',
            desc_1: '<b>Nexus</b> is a desktop application that brings together games from <b>Steam, Epic Games, and GOG</b> and retro collections managed through emulators. The local library is available offline. Online metadata and media integrations require an internet connection.',
            desc_2: 'Built on <b>Electron + React 19 + TypeScript</b> with an embedded <b>SQLite</b> database (<code>better-sqlite3</code> in WAL mode), secure IPC messaging, and production packaging via <b>Electron Builder</b> (NSIS installer for Windows, AppImage/deb for Linux, and DMG for macOS).',
            section_core: 'Architecture & Key Features',
            c1_title: 'Layered Electron Architecture (Main · Preload · Renderer)',
            c1_intro: 'Clean separation of concerns across the Node.js main process, the security bridge, and the React UI:',
            arch_main: 'System services: SQLite in WAL mode (RAM cache and mmap), store detectors, ROM scanner, process launcher, and local media downloads.',
            arch_preload: 'Controlled exposure via Context Bridge (window.electronAPI) with typed TypeScript contracts and zero direct Node access in the UI.',
            arch_renderer: 'React 19 + Zustand + Tailwind CSS featuring memoized cards (React.memo), virtualization support, and Grid, Boxart, and List views.',
            c2_title: 'Automatic Store Detection & Emulator Launcher',
            c2_intro: 'Modular service layer focused on minimizing manual user configuration:',
            c2_b1: '<b>Native store detectors:</b> Automatic library import from <b>Steam</b> (<code>.acf</code> manifests), <b>Epic Games</b>, and <b>GOG</b> without requiring credentials.',
            c2_b2: '<b>Smart ROM scanner:</b> Folder-based detection with automatic region/version tag cleanup and instant platform mapping.',
            c2_b3: '<b>Template-based launcher:</b> Preconfigured profiles for <b>PCSX2</b>, <b>RetroArch</b>, <b>Dolphin</b>, <b>RPCS3</b>, and <b>Ryujinx</b>, plus native PC executables.',
            c2_b4: '<b>Session tracking:</b> Automatic logging of total play time and last played timestamp in the local database.',
            c3_title: 'Metadata Enrichment, Media & Console-Like UX',
            c3_intro: 'Designed to feel like a modern console dashboard, keeping every asset cached locally through the custom game-media:// protocol:',
            c3_b1: '<b>Metadata & artwork:</b> Integration with <b>RAWG</b>, <b>SteamGridDB</b>, and <b>HowLongToBeat</b> (main story, extras, completionist) plus embedded trailers.',
            c3_b2: '<b>Per-game theme music:</b> PS5/Steam Deck-style OST playback from local files or YouTube with debounce, fade-in/out, and auto-pause while playing.',
            c3_b3: '<b>Collections & Tier Lists:</b> Custom collections, completion statuses, and an interactive tier list modal.',
            c3_b4: '<b>Gamepad support:</b> Dedicated <b>Gamepad API</b> hook for navigating the library with Xbox, PlayStation, or Switch controllers.',
            contact_kicker: 'Contact',
            contact_title: 'Let’s talk',
            contact_text: 'You can reach me directly at:',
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
        document.querySelectorAll('[data-lang-alt]').forEach(el => {
            const key = el.getAttribute('data-lang-alt');
            if (dict[key] !== undefined) el.alt = dict[key];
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
