#!/usr/bin/env bash
set -euo pipefail
mkdir -p out
espeak-ng -v es -s 142 -p 38 -a 175 -w out/narracion.wav "A las tres de la mañana, Daniel recibió un mensaje de un número desconocido. Solo decía: No abras la puerta. Daniel miró hacia el pasillo. No había nadie. Entonces llegó otro mensaje. Ya estoy dentro. La luz comenzó a parpadear. Daniel escuchó tres golpes detrás de él. Pero cuando se dio la vuelta, su teléfono mostró un último mensaje: No mires atrás."
ffmpeg -y -i out/mensaje.mp4 -i out/narracion.wav -f lavfi -i "sine=frequency=48:duration=35:sample_rate=44100" -filter_complex "[1:a]volume=1.0,adelay=500|500[voice];[2:a]volume=0.055,lowpass=f=120[drone];[voice][drone]amix=inputs=2:duration=longest:normalize=0,afade=t=in:st=0:d=1,afade=t=out:st=33:d=2[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k -shortest -movflags +faststart out/mensaje-final.mp4
