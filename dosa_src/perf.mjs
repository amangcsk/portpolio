import puppeteer from 'file:///D:/claude/my-song-mv/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
const p=await b.newPage();await p.setViewport({width:1600,height:800});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///D:/claude/portpolio/dosa_sunrise.html');
await p.waitForFunction('window.__ready===true',{timeout:60000});
await p.keyboard.press('Space');
const r=await p.evaluate(()=>{const out={};for(const t of [2,9,13,16,18,21,25]){const t0=performance.now();for(let i=0;i<10;i++)window.__seek(t+i*.01);out[t]=((performance.now()-t0)/10).toFixed(1)}return out});
console.log(r);await b.close();
