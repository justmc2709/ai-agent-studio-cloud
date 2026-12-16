import fs from 'node:fs';import path from 'node:path';import {spawnSync} from 'node:child_process';import {chromium} from 'playwright';
const root=process.cwd();const cfg=JSON.parse(fs.readFileSync('config/video.json','utf8'));
const out=path.join(root,'output');const frames=path.join(out,'frames');fs.mkdirSync(frames,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--disable-dev-shm-usage']});
try{
 const page=await browser.newPage({viewport:{width:cfg.width,height:cfg.height},deviceScaleFactor:1});
 page.on('console',m=>{if(m.type()==='error')console.error('browser:',m.text())});
 await page.goto('file://'+path.join(root,'web/index.html'),{waitUntil:'load'});
 await page.evaluate(c=>window.start(c),cfg);
 await page.waitForFunction('window.ready === true',{timeout:60000});
 const count=Math.round(cfg.durationSeconds*cfg.fps);
 for(let i=0;i<count;i++){
  await page.evaluate(p=>window.setFrame(p),i/(count-1));
  await page.waitForTimeout(220);
  await page.screenshot({path:path.join(frames,`frame_${String(i).padStart(5,'0')}.png`)});
  if(i%30===0)console.log(`Rendered ${i}/${count}`);
 }
}finally{await browser.close()}
const args=['-y','-framerate',String(cfg.fps),'-i',path.join(frames,'frame_%05d.png'),'-c:v','libx264','-pix_fmt','yuv420p','-crf','22','-movflags','+faststart',path.join(out,'map_demo.mp4')];
const p=spawnSync('ffmpeg',args,{stdio:'inherit'});if(p.status!==0)throw Error('FFmpeg failed');
fs.writeFileSync(path.join(out,'render_report.json'),JSON.stringify({status:'rendered',frames:Math.round(cfg.durationSeconds*cfg.fps),duration:cfg.durationSeconds,fps:cfg.fps,voiceover:'not yet integrated',terrain:'pitched 2.5D raster; no elevation mesh',note:'Satellite is opt-in and subject to provider licensing'},null,2));
console.log('Created output/map_demo.mp4');
