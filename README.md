# JBlueSoft — Landing Page

Landing page de **JBlueSoft**: desarrollo software para todos, con ideas que se convierten en aplicaciones web, de escritorio y móviles.

🌐 Sitio en producción: [jbluesoftweb.github.io/jbluesoft-web](https://jbluesoftweb.github.io/jbluesoft-web/)

![JBlueSoft](assets/img/logo.svg)

## ✨ Sobre el proyecto

Sitio de una sola página construido con HTML, CSS y JavaScript vanilla sobre Bootstrap 5. Secciones:

- **Header** — Logo y menú (Inicio, Blog, YouTube), colapsable en móvil
- **Inicio** — Hero con descripción e ilustración
- **Proyectos** — Cuadrícula de tarjetas generada desde `js/projects.js`
- **Footer** — Copyright

## 🛠️ Stack técnico

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura |
| CSS3 (variables custom) | Estilos y sistema de diseño |
| JavaScript (vanilla) | Render de proyectos y menú móvil |
| [Bootstrap 5.3.3](https://getbootstrap.com/) | Grid y componentes |
| [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/) | Iconografía |

No requiere build step, empaquetadores ni dependencias de Node: es HTML/CSS/JS estático. Funciona abriendo `index.html` directamente (`file://`).

## ➕ Agregar proyectos

Edita `js/projects.js` (máximo 8 proyectos):

```js
const PROJECTS = [
    {
        name: 'Mi proyecto',
        description: 'Descripción de una línea.',
        image: 'assets/img/mi-proyecto.webp', // ruta relativa
        url: 'https://github.com/...'
    }
];
```

Si el arreglo está vacío, la sección muestra "Próximamente".

> Usa siempre rutas **relativas** (`assets/...`, no `/assets/...`): el sitio se publica en GitHub Pages bajo `/jbluesoft-web/`.

## 🎨 Sistema de diseño

Estilo dark / minimalista / tecnológico.

| Color | Hex |
|---|---|
| Fondo principal | `#0B1220` |
| Superficie | `#121B2E` |
| Acento primario | `#2E7DF6` |
| Acento secundario | `#5FE0C0` |
| Texto claro | `#E8ECF4` |
| Texto secundario | `#8A93A6` |

**Tipografía:** Space Grotesk (títulos), Inter (texto), JetBrains Mono (código).

## 📁 Estructura del proyecto

```
jbluesoft-web/
├── index.html
├── css/
│   ├── variables.css   # Tokens de diseño (colores, tipografía)
│   ├── base.css        # Estilos base / reset
│   └── styles.css      # Estilos de componentes y secciones
├── js/
│   ├── projects.js     # Datos de los proyectos
│   └── main.js         # Render de tarjetas y menú móvil
└── assets/
    ├── img/            # Logo, ilustraciones e imágenes de proyectos
    └── icons/          # Favicon
```

## 🚀 Uso local

Abre `index.html` en el navegador, o sírvelo con cualquier servidor estático:

```bash
python3 -m http.server 8000
```

Luego visita `http://localhost:8000`.
