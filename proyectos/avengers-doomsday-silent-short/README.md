# Avengers: Doomsday — Paper-Cut Silent Short

Este proyecto genera un Short vertical de opinión (24 s, 1080×1920, 30 fps, sin audio).

## Generación automática de personajes
- `generate-characters.mjs` dibuja cuatro retratos vectoriales SVG originales: Doctor Doom, Capitán América, Thor e Iron Man/Tony Stark.
- Los diseños son reinterpretaciones gráficas propias inspiradas en rasgos visuales generales; no usan fotografías ni fotogramas oficiales.
- `index.html` compone los retratos por escena, con movimiento sutil, fondos por capas y subtítulos.
- `render.mjs` genera los SVG antes de renderizar los fotogramas y el MP4 con Playwright + FFmpeg.

## Ejecutar localmente
```bash
npm install playwright
npx playwright install chromium
# Instalar FFmpeg en el sistema
node proyectos/avengers-doomsday-silent-short/render.mjs
```

El archivo final aparece en `output/avengers-doomsday-silent-short.mp4`.
El generador es procedural/vectorial: no requiere API, claves, créditos ni imágenes cargadas por el usuario. No es un modelo generativo de imágenes por IA; construye retratos SVG mediante código.
