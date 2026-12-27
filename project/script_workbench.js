document.addEventListener('DOMContentLoaded', () => {
    const i18n = window.PortfolioI18n;
    i18n.initSharedUI();
    const toggle = document.getElementById('lang-toggle');
    const texts = {
        es: {
            title: 'Workbench — Espacio de trabajo personal | Javier Gascón Pinedo',
            home: 'Inicio', architecture: 'Arquitectura', contact: 'Contacto',
            back: '← Volver a proyectos tecnológicos',
            kicker: 'TECH // 01 · Aplicación web',
            type: 'Tipo · Espacio de trabajo personal', runtime: 'Ejecución · Local',
            intro: 'Workbench reúne proyectos, tareas, notas, recursos y objetivos en un espacio de trabajo personal. Su interfaz permite seguir el progreso y organizar tareas en un tablero Kanban, con los datos persistidos mediante una API REST.',
            download: '↓ Descargar código fuente', explore: 'Ver arquitectura ↓',
            preview_alt: 'Recreación del panel de Workbench con navegación, métricas y tarjetas de proyectos',
            preview_caption: 'Recreación ilustrativa del panel de Workbench con datos de ejemplo.',
            architecture_title: 'Arquitectura y funcionalidades', flow_title: 'Flujo de la aplicación',
            flow_intro: 'La interfaz consume la API REST de Spring Boot. El servicio valida las operaciones y utiliza Spring Data JPA para persistir los elementos en H2.',
            ui: 'HTML, CSS y JavaScript nativos. Panel, tablero Kanban, formularios y navegación entre proyectos.',
            backend: 'Controlador REST y servicio de aplicación. Validación de elementos, versiones y registro de actividad.',
            db: 'Repositorio JPA y base H2 en archivo local. Los elementos se relacionan con su proyecto padre.',
            features_title: 'Funcionalidades',
            feature1: 'Resumen de proyectos, tareas, objetivos y actividad reciente.',
            feature2: 'Tablero Kanban con tareas pendientes, en curso y completadas.',
            feature3: 'Notas de texto y recursos enlazados a cada proyecto.',
            feature4: 'Objetivos con progreso numérico y edición de elementos.',
            challenge_title: 'Control de cambios',
            challenge: 'Cada elemento incluye una versión de JPA. Al editarlo, la API compara la versión recibida con la almacenada y rechaza una edición desactualizada. Los cambios generan entradas de actividad asociadas al proyecto.',
            run_title: 'Ejecución local',
            run: 'El código descargable incluye el proyecto Maven, la interfaz y las pruebas de integración. Con JDK 21 y Maven instalados, ejecuta el siguiente comando desde la carpeta del proyecto.',
            run_note: 'La aplicación se abre en http://127.0.0.1:8080. Los datos se guardan en la base H2 local.',
            talk: '¿Hablamos?', reach: 'Puedes escribirme directamente a:', copy: 'Copiar correo',
            copyright: '© 2026 Javier Gascón Pinedo. Todos los derechos reservados.'
        },
        en: {
            title: 'Workbench — Personal Workspace | Javier Gascón Pinedo',
            home: 'Home', architecture: 'Architecture', contact: 'Contact',
            back: '← Back to tech projects',
            kicker: 'TECH // 01 · Web application',
            type: 'Type · Personal workspace', runtime: 'Runtime · Local',
            intro: 'Workbench brings projects, tasks, notes, resources and goals into a personal workspace. Its interface tracks progress and organizes tasks on a Kanban board, with data persisted through a REST API.',
            download: '↓ Download source code', explore: 'View architecture ↓',
            preview_alt: 'Illustration of the Workbench dashboard with navigation, metrics and project cards',
            preview_caption: 'Illustrative recreation of the Workbench dashboard using sample data.',
            architecture_title: 'Architecture and features', flow_title: 'Application flow',
            flow_intro: 'The interface calls the Spring Boot REST API. The service validates operations and uses Spring Data JPA to persist entries in H2.',
            ui: 'Plain HTML, CSS and JavaScript. Dashboard, Kanban board, forms and project navigation.',
            backend: 'REST controller and application service. Entry validation, version checks and activity logging.',
            db: 'JPA repository and a local H2 file database. Entries are linked to their parent project.',
            features_title: 'Features',
            feature1: 'Overview of projects, tasks, goals and recent activity.',
            feature2: 'Kanban board with pending, in-progress and completed tasks.',
            feature3: 'Text notes and resources linked to each project.',
            feature4: 'Goals with numeric progress and editable entries.',
            challenge_title: 'Change tracking',
            challenge: 'Each entry has a JPA version. On edit, the API compares the submitted version with the stored version and rejects stale edits. Changes generate activity entries linked to the project.',
            run_title: 'Local execution',
            run: 'The source download includes the Maven project, interface and integration tests. With JDK 21 and Maven installed, run the following command from the project directory.',
            run_note: 'Open http://127.0.0.1:8080. Data is stored in the local H2 database.',
            talk: 'Let’s talk', reach: 'You can reach me directly at:', copy: 'Copy email',
            copyright: '© 2026 Javier Gascón Pinedo. All rights reserved.'
        }
    };
    let lang = i18n.getLang();
    function render() {
        const dict = texts[lang];
        document.documentElement.lang = lang;
        document.title = dict.title;
        document.querySelectorAll('[data-lang-key]').forEach(node => {
            const key = node.dataset.langKey;
            if (dict[key] !== undefined) node.textContent = dict[key];
        });
        document.querySelectorAll('[data-lang-alt]').forEach(node => {
            const key = node.dataset.langAlt;
            if (dict[key] !== undefined) node.setAttribute('alt', dict[key]);
        });
        i18n.renderToggleButton(toggle, lang);
    }
    toggle.addEventListener('click', () => {
        lang = i18n.setLang(lang === 'es' ? 'en' : 'es');
        render();
    });
    render();
});
