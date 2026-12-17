# Alqu1mi4

Sitio de estudio de química en inglés y español: tabla periódica de 118 elementos con modelo atómico, compuestos en 3D, reacciones, laboratorio, calculadoras y repaso.

Dirección: https://rodrigoantrax.github.io/Alqu1mi4/

## Qué hay en esta carpeta
- `index.html`, `css/style.css` y `js/` (un archivo por módulo: `data.js`, `i18n.js`, `how.js`, `lab.js`, `v14.js`, `router.js`…).
- `vendor/3Dmol-min.js`: el visor 3D va incluido, así que funciona sin internet después de la primera visita.
- `sw.js` y `manifest.webmanifest`: permiten instalar la página como app y usarla sin conexión.
- `icons/`, `favicon.png`, `apple-touch-icon.png`, `og-image.png` y `.nojekyll`.
- `tests/`: pruebas automáticas (ver `tests/README.md`).

## Publicar o actualizar en GitHub Pages
1. Sube **el contenido** de esta carpeta a la rama que usa Pages (`main`, carpeta raíz), reemplazando los archivos anteriores. Borra `js/about.js`, que ya no se usa.
2. Pages publica el cambio en uno o dos minutos.
3. `sw.js` lleva un nombre de caché nuevo en cada versión, así que quien ya visitó el sitio recibe la actualización al volver a abrirlo.

## Cambios de la v14
- Menú ordenado en cuatro grupos: Tabla periódica · Moléculas y reacciones · Laboratorio y cálculo · Estudio y consulta. Los avisos aparecen dentro de la página, sin ventanas emergentes.
- Se quitaron por completo la sección «Acerca de», el ΔG°′ de las reacciones del curso y el ΔG° y la K de Experimento y Reacciones (quedan ΔH°, ΔS° y la temperatura de cruce).
- Cada cálculo tiene «¿Cómo se calculó?» con los pasos y la fuente.
- Laboratorio con selector de herramienta (una a la vez).
- Calculadora: masa molar, química clínica (pH sanguíneo, osmolalidad, anión gap) y curva de titulación.
- Estudio: plan de repaso según los fallos, repaso espaciado («Repasar hoy») y enlace para compartir el mismo quiz.
- Compuestos: lista de reacciones donde aparece cada uno, búsqueda por nombres comunes (vinagre, sal de mesa…) y consulta a PubChem si no está en la biblioteca.
- Referencia: celdas unidad en 3D (NaCl, CsCl, diamante). Visor 3D con modo medir y botón para guardar imagen.
- Errores corregidos: caché del service worker, 3Dmol local, notación científica y signos menos, cargas en el quiz, tres ecuaciones del curso, ejemplo de nomenclatura en español, visor 3D en tema claro, buscador y pestaña Estudio.

## Licencias y créditos
- 3Dmol.js v3.0.0 (BSD-3-Clause), incluido en `vendor/` (ver `vendor/LICENSE-3Dmol.txt`).
- Estructuras de proteínas: AlphaFold Protein Structure Database (EMBL-EBI, CC BY 4.0), descargadas en el navegador.
- Búsqueda de compuestos: PubChem (NCBI), consultada en el navegador.
- Datos de elementos: PubChem. Masas, ΔH°f y S°: NIST, ATcT y OpenStax Chemistry 2e (CC BY 4.0). Cada ficha y cada «¿Cómo se calculó?» indica su fuente.
- Es una guía de estudio, no material clínico.
