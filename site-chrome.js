(() => {
    const nav = document.querySelector('.site-nav');
    if (nav) {
        const topics = [
            'Interés simple',
            'Descuento simple',
            'Diagrama de tiempo',
            'Ecuaciones equivalentes',
            'Ecuaciones de valor',
            'Interés compuesto',
            'Tasas equivalentes, efectiva y nominal',
            'Ecuaciones de valor equivalente',
            'Anualidades',
            'Tipos de anualidades',
            'Gradientes',
            'Tipos de gradientes'
        ];
        const units = [
            { number: 1, start: 1, end: 8 },
            { number: 2, start: 9, end: 12 }
        ];
        const topicRoot = document.querySelector('#topic-root[data-topic]');
        const currentTopic = topicRoot ? Number(topicRoot.dataset.topic) : null;
        const currentPage = window.location.pathname.split('/').pop().toLowerCase();

        const unitMenus = units.map(unit => {
            const hasActiveTopic = currentTopic >= unit.start && currentTopic <= unit.end;
            const items = topics.slice(unit.start - 1, unit.end).map((title, index) => {
                const number = unit.start + index;
                const activeAttributes = number === currentTopic ? ' class="active" aria-current="page"' : '';
                return `<li><a href="tema${number}.html"${activeAttributes}>${number}. ${title}</a></li>`;
            }).join('');

            return `
                <div class="site-nav-dropdown${hasActiveTopic ? ' has-active-topic' : ''}">
                    <button class="site-nav-dropdown-toggle${hasActiveTopic ? ' active' : ''}" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="unit-${unit.number}-topics">
                        Unidad ${unit.number} <span aria-hidden="true">▾</span>
                    </button>
                    <ul class="site-nav-dropdown-menu" id="unit-${unit.number}-topics" hidden>${items}</ul>
                </div>`;
        }).join('');
        const activeExercises = currentPage === 'ejercicios.html' ? ' class="active" aria-current="page"' : '';
        const activeMembers = currentPage === 'integrantes.html' ? ' class="active" aria-current="page"' : '';

        nav.innerHTML = `${unitMenus}
            <a href="ejercicios.html"${activeExercises}>Ejercicios</a>
            <a href="integrantes.html"${activeMembers}>Integrantes</a>
            <a href="index.html" class="site-nav-exit">Salir</a>`;

        const dropdowns = Array.from(nav.querySelectorAll('.site-nav-dropdown'));
        function setDropdownOpen(dropdown, isOpen) {
            const toggle = dropdown.querySelector('.site-nav-dropdown-toggle');
            const list = dropdown.querySelector('.site-nav-dropdown-menu');
            dropdown.classList.toggle('open', isOpen);
            toggle.setAttribute('aria-expanded', String(isOpen));
            list.hidden = !isOpen;
        }

        function closeDropdowns(except) {
            dropdowns.forEach(dropdown => {
                if (dropdown !== except) setDropdownOpen(dropdown, false);
            });
        }

        dropdowns.forEach(dropdown => {
            const toggle = dropdown.querySelector('.site-nav-dropdown-toggle');
            toggle.addEventListener('click', () => {
                const willOpen = !dropdown.classList.contains('open');
                closeDropdowns(dropdown);
                setDropdownOpen(dropdown, willOpen);
            });
            dropdown.addEventListener('mouseenter', () => {
                closeDropdowns(dropdown);
                setDropdownOpen(dropdown, true);
            });
            dropdown.addEventListener('mouseleave', () => {
                if (!dropdown.contains(document.activeElement)) setDropdownOpen(dropdown, false);
            });
            dropdown.addEventListener('focusin', () => {
                closeDropdowns(dropdown);
                setDropdownOpen(dropdown, true);
            });
            dropdown.addEventListener('focusout', event => {
                if (!dropdown.contains(event.relatedTarget)) setDropdownOpen(dropdown, false);
            });
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => closeDropdowns());
        });
        document.addEventListener('click', event => {
            if (!nav.contains(event.target)) closeDropdowns();
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                const openDropdown = dropdowns.find(dropdown => dropdown.classList.contains('open'));
                closeDropdowns();
                if (openDropdown) openDropdown.querySelector('.site-nav-dropdown-toggle').focus();
            }
        });
    }

    const menuButton = document.getElementById('hamburger-btn');
    const menu = document.getElementById('nav-menu-container');
    if (!menuButton || !menu) return;

    const scrim = document.createElement('button');
    scrim.className = 'menu-scrim';
    scrim.type = 'button';
    scrim.setAttribute('aria-label', 'Cerrar menú');
    scrim.hidden = true;
    document.body.appendChild(scrim);

    function setMenuOpen(isOpen) {
        menu.classList.toggle('active', isOpen);
        menu.setAttribute('aria-hidden', String(!isOpen));
        menuButton.setAttribute('aria-expanded', String(isOpen));
        menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
        scrim.hidden = !isOpen;
        if (isOpen) menu.removeAttribute('inert');
        else menu.setAttribute('inert', '');
    }

    menuButton.addEventListener('click', () => {
        setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    scrim.addEventListener('click', () => setMenuOpen(false));
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') setMenuOpen(false);
    });

    setMenuOpen(false);
})();
