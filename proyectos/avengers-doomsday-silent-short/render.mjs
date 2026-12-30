import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { pathToFileURL } from 'node:url';
const run=promisify(execFile),fps=30,duration=24;
await run('node',['proyectos/avengers-doomsday-silent-short/generate-characters.mjs']);
await mkdir('output/frames',{recursive:true});
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
await page.goto(pathToFileURL(process.cwd()+'/proyectos/avengers-doomsday-silent-short/index.html').href);
await page.evaluate(()=>window.assetsReady);
for(let i=0;i<fps*duration;i++){await page.evaluate(t=>window.renderAt(t),i/fps);await page.screenshot({path:'output/frames/frame-'+String(i).padStart(5,'0')+'.png'});}
await browser.close();
await run('ffmpeg',['-y','-framerate',String(fps),'-i','output/frames/frame-%05d.png','-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart','-an','output/avengers-doomsday-silent-short.mp4']);
console.log('MP4 generado: retratos SVG originales, 9:16, subtítulos, sin audio.');
