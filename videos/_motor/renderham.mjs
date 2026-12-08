// Renderiza una de las 3 versiones del reel de la hamburguesa (gl=swangle en la nube).
// Uso: node renderham.mjs <HamMaqueta|HamTicket|HamNeon> <salida.mp4> [concurrencia]
import {spawnSync} from 'child_process';
const [comp, out, conc = '4'] = process.argv.slice(2);
const r = spawnSync('npx', ['remotion', 'render', 'src/index.tsx', comp, out, '--gl=swangle', `--concurrency=${conc}`, '--crf=18', '--log=warn'], {stdio: 'inherit', shell: true});
process.exit(r.status ?? 1);
