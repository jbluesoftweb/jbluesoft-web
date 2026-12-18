// Lista de proyectos que se muestran en la sección "Proyectos" (máximo 8).
// Cada proyecto: { name, description, image, videos, info }
// - image: ruta RELATIVA (por ejemplo "assets/img/mi-proyecto.webp"), nunca "/assets/...".
// - videos: URL de la lista de YouTube con los tutoriales.
// - info: URL de la página con más información del proyecto.
// - Mientras no haya URL, usa "#": el botón queda activo pero no abre pestaña nueva.
// - Si el arreglo queda vacío, la página muestra "Próximamente".
const PROJECTS = [
    {
        name: 'erp-admin',
        description: 'Sistema web de gestión administrativa: control de asistencia del personal, usuarios, roles y sucursales. Spring Boot y PostgreSQL.',
        image: 'assets/img/project-erp-admin.svg',
        videos: '#', // TODO: pegar URL
        info: '#' // TODO: pegar URL
    },
    {
        name: 'erp-dento',
        description: 'Sistema de gestión para consultorios odontológicos: pacientes, consultas, odontograma y caja. En desarrollo.',
        image: 'assets/img/project-erp-dento.svg',
        videos: '#', // TODO: pegar URL
        info: '#' // TODO: pegar URL
    }
];
