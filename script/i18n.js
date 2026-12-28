/* Shared language persistence & UI helpers (Spanish default) */
(function () {
    const STORAGE_KEY = 'portfolio_lang';
    const DEFAULT_LANG = 'es';

    function getLang() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved === 'en' || saved === 'es' ? saved : DEFAULT_LANG;
        } catch (e) {
            return DEFAULT_LANG;
        }
    }

    function setLang(lang) {
        const normalized = lang === 'en' ? 'en' : 'es';
        try {
            localStorage.setItem(STORAGE_KEY, normalized);
        } catch (e) {
            // Ignore storage errors in restricted environments
        }
        document.documentElement.lang = normalized;
        return normalized;
    }

    function renderToggleButton(btn, lang) {
        if (!btn) return;
        btn.setAttribute('aria-label', lang === 'es' ? 'Switch language to English' : 'Cambiar idioma a español');
        btn.innerHTML =
            `<span class="${lang === 'es' ? 'lang-toggle__active' : ''}">ES</span>` +
            `<span class="lang-toggle__sep">/</span>` +
            `<span class="${lang === 'en' ? 'lang-toggle__active' : ''}">EN</span>`;
        updateNavigationLabels(lang);
    }

    function updateNavigationLabels(lang) {
        const nav = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        if (nav) nav.setAttribute('aria-label', lang === 'en' ? 'Main navigation' : 'Navegación principal');
        if (hamburger) {
            const open = hamburger.getAttribute('aria-expanded') === 'true';
            hamburger.setAttribute('aria-label', lang === 'en'
                ? (open ? 'Close menu' : 'Open menu')
                : (open ? 'Cerrar menú' : 'Abrir menú'));
        }
    }

    function initSharedUI() {
        // Scroll progress bar
        const progressBar = document.getElementById('scroll-progress-bar');
        const navbar = document.querySelector('.navbar');

        function handleScroll() {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

            if (progressBar) {
                progressBar.style.width = `${pct}%`;
            }
            if (navbar) {
                navbar.classList.toggle('scrolled', scrollTop > 16);
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        // Mobile navigation menu
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        if (hamburger && navMenu) {
            if (!navMenu.id) navMenu.id = 'portfolio-nav-menu';
            hamburger.setAttribute('aria-controls', navMenu.id);
            function closeMenu() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                updateNavigationLabels(getLang());
            }
            hamburger.addEventListener('click', () => {
                const isOpen = navMenu.classList.toggle('active');
                hamburger.classList.toggle('active', isOpen);
                hamburger.setAttribute('aria-expanded', String(isOpen));
                updateNavigationLabels(getLang());
            });

            navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
            document.addEventListener('click', event => {
                if (navMenu.classList.contains('active') && !navMenu.contains(event.target) && !hamburger.contains(event.target)) closeMenu();
            });
            document.addEventListener('keydown', event => {
                if (event.key === 'Escape' && navMenu.classList.contains('active')) {
                    closeMenu();
                    hamburger.focus();
                }
            });
            const mobileMenu = window.matchMedia('(max-width: 960px)');
            mobileMenu.addEventListener('change', event => { if (!event.matches) closeMenu(); });
        }

        // Copy email button
        document.querySelectorAll('.copy-email-btn').forEach(btn => {
            btn.addEventListener('click', async () => {
                const email = btn.getAttribute('data-email') || '';
                if (!email) return;
                let copied = false;
                try {
                    await navigator.clipboard.writeText(email);
                    copied = true;
                } catch (e) {
                    const temp = document.createElement('input');
                    temp.value = email;
                    temp.style.position = 'fixed';
                    temp.style.opacity = '0';
                    document.body.appendChild(temp);
                    try {
                        temp.select();
                        copied = document.execCommand('copy');
                    } catch (error) {
                        copied = false;
                    } finally {
                        temp.remove();
                        btn.focus();
                    }
                }
                const lang = getLang();
                btn.textContent = copied
                    ? (lang === 'en' ? 'Copied!' : '¡Copiado!')
                    : (lang === 'en' ? 'Copy failed' : 'No se pudo copiar');
                btn.classList.toggle('copied', copied);
                window.clearTimeout(btn._copyTimer);
                btn._copyTimer = window.setTimeout(() => {
                    btn.textContent = getLang() === 'en' ? 'Copy email' : 'Copiar correo';
                    btn.classList.remove('copied');
                }, 2000);
            });
        });

        // Scroll reveal animations
        const faders = document.querySelectorAll('.fade-in');
        if ('IntersectionObserver' in window) {
            const fadeObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('appear');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

            document.documentElement.classList.add('js-reveal');
            faders.forEach(el => fadeObserver.observe(el));
        } else {
            faders.forEach(el => el.classList.add('appear'));
        }
    }

    window.PortfolioI18n = {
        getLang,
        setLang,
        renderToggleButton,
        initSharedUI
    };
})();
