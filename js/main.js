const MAX_PROJECTS = 8;

// Botón de la tarjeta: siempre un enlace activo.
// Solo las URL externas (http/https) abren pestaña nueva; "#" y las páginas locales
// (por ejemplo "erp-admin.html") se abren en la misma pestaña.
function createProjectButton(url, label) {
    const href = (url || '').trim() || '#';

    const btn = document.createElement('a');
    btn.className = 'project-btn';
    btn.textContent = label;
    btn.href = href;

    if (/^https?:\/\//i.test(href)) {
        btn.target = '_blank';
        btn.rel = 'noopener';
    }
    return btn;
}

function createProjectCard(project) {
    const col = document.createElement('div');
    col.className = 'col';

    const card = document.createElement('div');
    card.className = 'project-card';

    const img = document.createElement('img');
    img.className = 'project-image';
    img.src = project.image;
    img.alt = project.name;
    img.loading = 'lazy';

    const body = document.createElement('div');
    body.className = 'project-body';

    const title = document.createElement('h3');
    title.className = 'project-title';
    title.textContent = project.name;

    const text = document.createElement('p');
    text.className = 'project-text';
    text.textContent = project.description;

    const actions = document.createElement('div');
    actions.className = 'project-actions';
    actions.append(
        createProjectButton(project.videos, 'Videos'),
        createProjectButton(project.info, 'Más información')
    );

    body.append(title, text, actions);
    card.append(img, body);
    col.append(card);
    return col;
}

function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    const empty = document.getElementById('projectsEmpty');
    const projects = (typeof PROJECTS !== 'undefined' && Array.isArray(PROJECTS)) ? PROJECTS : [];

    if (projects.length === 0) {
        grid.hidden = true;
        empty.hidden = false;
        return;
    }

    projects.slice(0, MAX_PROJECTS).forEach(project => {
        grid.append(createProjectCard(project));
    });
}

document.addEventListener('DOMContentLoaded', function () {
    renderProjects();

    // Cierra el menú colapsado en móvil al pulsar un enlace
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        });
    });
});
