# PAPERCUT-AI-SHORTS

Generador de cortometrajes verticales estilo **paper-cut animation** con Papermotion.

## Corto 01 — El hombre que recibió un mensaje del futuro

- Animación original dibujada por capas con estética de papel recortado.
- Formato vertical 1080 × 1920 (9:16), 30 fps y 35 segundos.
- Seis momentos narrativos: la casa a las 03:00, el primer mensaje, el pasillo vacío, el segundo mensaje, los golpes y el mensaje final.
- Narración en español generada durante el flujo de GitHub Actions con espeak-ng.
- Ambiente sonoro grave y exportación MP4 H.264/AAC.

## Generar el video

1. Abre [Actions](https://github.com/eduarditotapiaza/PAPERCUT-AI-SHORTS/actions).
2. Selecciona **Render Paper-cut Short**.
3. Pulsa **Run workflow** y confirma.
4. Espera a que termine en verde.
5. Abre la ejecución y descarga el artefacto **daniel-mensaje-del-futuro**.

El MP4 se guarda dentro del ZIP como `mensaje-final.mp4`. El artefacto de Actions se conserva 14 días.

## Estructura

- `guiones/`: guiones narrativos.
- `escenas/mensaje/main.ts`: escena original del primer corto.
- `escenas/catalog.ts`: registro de escenas de Papermotion.
- `scripts/add-audio.sh`: voz y ambiente sonoro.
- `.github/workflows/render.yml`: instalación, renderizado y entrega automatizados.

## Sobre la automatización

Papermotion es un motor de animación programática creado para que agentes de IA escriban escenas como código; no convierte por sí solo cualquier texto en un video. Este primer flujo renderiza una escena original ya preparada y automatiza voz, sonido y exportación. La siguiente etapa será incorporar un generador de escenas a partir de nuevos guiones, que necesitará un modelo de IA y sus límites o credenciales correspondientes.

Papermotion es experimental. Consulta el [proyecto original](https://github.com/francozanardi/papermotion) y su licencia MIT.
