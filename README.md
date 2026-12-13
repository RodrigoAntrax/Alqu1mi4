# Alqu1mi4

Sitio de estudio de química (inglés/español): tabla periódica de 118 elementos con modelo atómico, biblioteca de compuestos con moléculas 3D, simulador de reacciones, calculadora de masa molar y repaso.

## Publicar en GitHub Pages
1. Crea un repositorio público en GitHub (por ejemplo `alqu1mi4`).
2. Sube **todo el contenido de esta carpeta** (no la carpeta en sí): `index.html`, `js/`, `vendor/`, `icons/`, `sw.js`, `manifest.webmanifest`, `favicon.png`, `apple-touch-icon.png` y `.nojekyll`.
3. En el repositorio: Settings → Pages → Build and deployment → Source: *Deploy from a branch* → Branch: `main`, carpeta `/ (root)` → Save.
4. En uno o dos minutos el sitio queda en `https://TU-USUARIO.github.io/alqu1mi4/`.
5. En el celular, abre ese enlace en Chrome o Safari y usa "Añadir a la pantalla de inicio": funciona como app y, tras la primera visita, también sin internet (el visor 3D va incluido en `vendor/`).

## Vista previa al compartir (WhatsApp, Telegram, redes)
Las etiquetas Open Graph de `index.html` llevan una dirección de ejemplo. Antes de publicar, abre `index.html`, busca `https://TU-USUARIO.github.io/alqu1mi4/` (aparece 3 veces) y reemplázala por la dirección real de tu sitio (con la barra final). La imagen de vista previa es `og-image.png`. Si prefieres no editar a mano, compila con `ALQ_URL=https://tu-direccion/ python3 build.py`.

## Dominio propio
Settings → Pages → Custom domain. Crea en tu registrador un registro `CNAME` hacia `TU-USUARIO.github.io` y activa *Enforce HTTPS*.

## Actualizar
Reemplaza los archivos en el repositorio. El service worker usa una versión nueva en cada compilación, así que los visitantes reciben la actualización al volver a abrir el sitio.

## Licencias y créditos
- 3Dmol.js (BSD-3-Clause), incluido en `vendor/`.
- Estructuras de proteínas: AlphaFold Protein Structure Database (EMBL-EBI, CC BY 4.0), descargadas en el navegador.
- Datos de elementos: PubChem; masas, ΔH°f y S°: tablas estándar (NIST, OpenStax). Cada ficha indica su fuente.
- Es una guía de estudio, no material clínico.
- La pestaña «Acerca de» del sitio lista cada fuente con su licencia y el registro de cambios; actualízala si añades datos nuevos.
