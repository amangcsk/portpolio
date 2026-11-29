import puppeteer from 'file:///D:/claude/my-song-mv/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import fs from 'fs';
const times=process.argv.slice(2).map(Number);
const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
const p=await b.newPage();await p.setViewport({width:1600,height:800});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CON',m.text())});
await p.goto('file:///D:/claude/portpolio/dosa_sunrise.html');
await p.waitForFunction('window.__ready===true',{timeout:60000});
await p.keyboard.press('Space');
for(const t of times){const t0=Date.now();const d=await p.evaluate(t=>{window.__seek(t);return document.getElementById('c').toDataURL('image/png')},t);
 fs.writeFileSync(`D:/claude/portpolio/dosa_src/shots/t${String(t).replace('.','_')}.png`,Buffer.from(d.split(',')[1],'base64'));console.log(t,Date.now()-t0,'ms')}
await b.close();
