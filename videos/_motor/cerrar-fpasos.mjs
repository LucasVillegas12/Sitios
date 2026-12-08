// Deja el mp4 recortado como entregable y borra los intermedios de las rondas.
import fs from 'fs';
const d = '../fitcuenta/2026-12-08-fit-10000-pasos/';
fs.renameSync(d + 'final.mp4', d + 'fit-10000-pasos.mp4');
for (const f of ['FitPasos-r1.mp4', 'FitPasos-r2.mp4', 's60.png', 'c353.png']) if (fs.existsSync(d + f)) fs.unlinkSync(d + f);
console.log(fs.readdirSync(d));
