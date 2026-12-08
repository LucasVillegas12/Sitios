// Ronda de autoevaluación: render chico (--scale=0.25) + hoja de contacto, para una o varias composiciones.
// Uso: node ronda.mjs <carpeta-salida> <ronda> <Comp> [Comp...]
import {execFileSync} from 'child_process';
const [dir, r, ...comps] = process.argv.slice(2);
for (const c of comps) {
  const mp4 = `${dir}/${c}-r${r}.mp4`;
  execFileSync('npx', ['remotion', 'render', 'src/index.tsx', c, `"${mp4}"`, '--gl=swangle', '--scale=0.25', '--log=error'], {shell: true, stdio: 'inherit'});
  execFileSync('node', ['hoja.mjs', mp4, `${dir}/hoja-${c}-r${r}.png`], {stdio: 'inherit'});
}
