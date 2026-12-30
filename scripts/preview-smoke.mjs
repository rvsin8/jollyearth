import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import net from 'node:net';
import {chromium} from 'playwright-core';

const listener=net.createServer();listener.listen(0,'127.0.0.1');await once(listener,'listening');
const port=listener.address().port;await new Promise(resolve=>listener.close(resolve));
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port',String(port),'--strictPort'],{stdio:['ignore','ignore','inherit']});
const url=`http://127.0.0.1:${port}/jollyearth/`;
const errors=[];let browser;
try{
  let ready=false;
  for(let i=0;i<40;i++){
    try{if((await fetch(url)).ok){ready=true;break;}}catch{}
    await new Promise(resolve=>setTimeout(resolve,250));
  }
  assert(ready,'Production preview must answer');
  browser=await chromium.launch({executablePath:process.env.JOLLY_CHROMIUM,headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  for(const width of [1280,390]){
    const context=await browser.newContext({viewport:{width,height:844},reducedMotion:'reduce'});
    await context.route('**/*',route=>new URL(route.request().url()).origin===new URL(url).origin?route.continue():route.abort());
    const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
    await page.goto(url);const examples=page.getByRole('region',{name:'Example locations'});
    await examples.getByRole('button').first().waitFor();assert.equal(await examples.getByRole('button').count(),5);
    await examples.getByRole('button',{name:/Madagascar/}).focus();await page.keyboard.press('Enter');
    assert.equal(await page.locator('aside h2').innerText(),'Madagascar');
    const biome=page.getByRole('combobox',{name:'Filter example locations by biome'});
    await biome.selectOption('Alpine');assert.equal(await examples.getByRole('button').count(),1);assert.equal(await page.locator('aside h2').innerText(),'Tropical Andes');
    await biome.selectOption('Tropical forest');assert.equal(await examples.getByRole('button').count(),2);
    await examples.getByRole('button',{name:/Atlantic Forest/}).click();assert.equal(await page.locator('aside h2').innerText(),'Atlantic Forest');
    assert.equal(await examples.getByRole('button',{name:/Atlantic Forest/}).getAttribute('aria-pressed'),'true');
    const canvas=page.locator('canvas');await canvas.waitFor();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert(await canvas.evaluate(c=>c.width>0&&c.height>0&&!!c.getContext('webgl2')));
    await page.getByRole('button',{name:'Rotate globe',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Pause globe rotation',exact:true}).getAttribute('aria-pressed'),'true');
    await page.getByRole('button',{name:'Pause globe rotation',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Rotate globe',exact:true}).getAttribute('aria-pressed'),'false');
    if(process.env.JOLLY_QA_OUTPUT)await page.screenshot({path:`${process.env.JOLLY_QA_OUTPUT}/jolly-${width}.png`,fullPage:true});
    await context.close();console.log(`PASS ${width}px: 5 initial locations, keyboard selection, filters, detail, WebGL2, rotation toggle`);
  }
  assert.deepEqual(errors,[],'No uncaught browser errors');
}finally{
  if(browser)await browser.close();
  server.kill();await once(server,'exit');
}
