import fs from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { adapterPhotos } from './adaptateur-photos.mjs';

// Export explicitly into a chosen draft path. It does not update the page or
// deploy anything; a release check must pass before any export can be written.
const path=process.argv[2];
if(!path)throw Error('Indiquer la destination de brouillon.');
const gate=spawnSync(process.execPath,[new URL('catalogue.mjs',import.meta.url).pathname,'--release','--preview'],{stdio:'inherit'});
if(gate.status!==0)throw Error('Export refusé : catalogue incomplet ou non conforme.');
const data=JSON.parse(await fs.readFile(new URL('aperçu.json',import.meta.url),'utf8'));
const model=adapterPhotos(data);
const js='/* Banque photo validée : génération éditoriale ; ne pas modifier à la main. */\nwindow.PERMIT_PHOTO_RELEASE = '+JSON.stringify(model)+';\n';
await fs.writeFile(path,js,{flag:'wx'});
console.log('Export prêt : '+path);
