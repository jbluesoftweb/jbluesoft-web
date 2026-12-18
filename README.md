# JBlueSoft — Landing Page

Landing page corporativa de **JBlueSoft**, empresa de tecnología integral especializada en desarrollo de software por sectores, plataformas digitales, educación IT y comercialización de equipamiento y cultura geek.

🌐 Sitio en producción: [jbluesoft.lat](https://jbluesoft.lat) 

![JBlueSoft](assets/img/logo.svg)

## ✨ Sobre el proyecto

Sitio de una sola página (single-page) construido con HTML, CSS y JavaScript vanilla sobre Bootstrap 5, con navegación mediante Scrollspy. Incluye las siguientes secciones:

- **Inicio** — Hero principal
- **Acerca de** — Misión y visión
- **Servicios** — Desarrollo multiplataforma, plataformas digitales SaaS, capacitación IT y comercio informático
- **Plataforma** — Enlaces a productos propios (Academia, Tienda)
- **Portafolio** — Proyectos desarrollados (Ameztravel, DriveX, FinanzasYa)
- **Footer** — Contacto y redes sociales

## 🛠️ Stack técnico

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura |
| CSS3 (variables custom) | Estilos y sistema de diseño |
| JavaScript (vanilla) | Interactividad del navbar |
| [Bootstrap 5.3.3](https://getbootstrap.com/) | Grid, componentes y Scrollspy |
| [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/) | Iconografía |

No requiere build step, empaquetadores ni dependencias de Node — es HTML/CSS/JS estático servido directamente.

## 🎨 Sistema de diseño

Estilo dark / minimalista / tecnológico.

**Paleta de colores**

| Color | Hex |
|---|---|
| Fondo principal | `#0B1220` |
| Fondo secundario | `#121B2E` |
| Acento primario | `#2E7DF6` |
| Acento secundario | `#5FE0C0` |
| Texto claro | `#E8ECF4` |
| Texto secundario | `#8A93A6` |

**Tipografía**

- **Space Grotesk** — Títulos
- **Inter** — Cuerpo de texto
- **JetBrains Mono** — Badges y elementos monoespaciados

## 📁 Estructura del proyecto

```
jbluesoft-web/
├── index.html
├── css/
│   ├── variables.css   # Tokens de diseño (colores, tipografía)
│   ├── base.css        # Estilos base / reset
│   └── styles.css      # Estilos de componentes y secciones
├── js/
│   └── main.js         # Lógica del navbar (colapso en mobile)
└── assets/
    ├── img/             # Imágenes de secciones y portafolio (.webp)
    └── icons/           # Favicon / iconos
```

## 🚀 Uso local

No requiere instalación. Basta con abrir `index.html` en el navegador, o servirlo con cualquier servidor estático:

```bash
# Con Python
python3 -m http.server 8000

# Con Node (http-server)
npx http-server .
```

Luego visita `http://localhost:8000`.

