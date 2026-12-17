# Pruebas de Alqu1mi4

Abren la página en jsdom (sin navegador) en inglés y en español, abren las 10 pestañas y revisan cálculos clave.

```
cd tests
npm install
npm test
```

Para probar el archivo único en vez del sitio: `ALQ_FILE=../../Alqu1mi4-v14.html npm test`.

No prueban lo que jsdom no puede mostrar: el visor 3D (WebGL), la búsqueda en PubChem (internet), la impresión ni el modo sin conexión.
