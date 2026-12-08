// Ronda de autoevaluación en Linux: render chico (--scale=0.25, --gl=swangle) de varias composiciones, una tras otra.
// Uso: node rondas.mjs <carpeta> <ronda> <Comp:alias> [...]   ej: node rondas.mjs rondas 2 HamBrasa:brasa HamNoche:noche
import {execFileSync} from 'child_process';
const [dir, r, ...comps] = process.argv.slice(2);
for (const cc of comps) {
  const [comp, alias] = cc.split(':');
  execFileSync('npx', ['remotion', 'render', 'src/index.tsx', comp, `${dir}/${alias}-r${r}.mp4`, '--gl=swangle', '--scale=0.25', '--log=error'], {stdio: 'inherit'});
  console.log('listo', alias, r);
}
