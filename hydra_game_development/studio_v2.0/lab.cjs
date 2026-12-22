'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),{spawnSync}=require('node:child_process'),assert=require('node:assert/strict');
const root=fs.realpathSync(process.argv[2]||'.'),out=path.resolve(process.argv[3]||'evidence');
if(out===root||out.startsWith(root+path.sep))throw Error('Choose an evidence directory outside the game');
fs.mkdirSync(out,{recursive:true});
const records=JSON.parse(fs.readFileSync(process.env.HYDRA_RECORDS||path.join(__dirname,'records.json')));
const report={date:new Date().toISOString(),platform:process.platform,node:process.version,checks:[],files:{},release:'HOLD'};
function log(name,status,detail=''){report.checks.push({name,status,detail});console.log(status,name,detail)}
const hash=data=>crypto.createHash('sha256').update(data).digest('hex');
function scan(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
 if(entry.name.startsWith('.')||entry.name==='node_modules')continue;
 const file=path.join(dir,entry.name);
 if(entry.isDirectory()){scan(file);continue}
 if(!entry.isFile())continue;
 const rel=path.relative(root,file).split(path.sep).join('/');
 const data=fs.readFileSync(file);report.files[rel]=hash(data);
 if(/\.m?js$/.test(rel)){const r=spawnSync(process.execPath,['--check',file]);if(r.status!==0)log(rel,'FAIL',String(r.stderr).slice(0,300))}
 if(/\.(html|css)$/.test(rel))for(const m of data.toString().matchAll(/(?:\bsrc\s*=\s*["']|<link\b[^>]*?href=["']|url\(\s*["']?)([^"')\s<>]+)/gi)){
 let url=m[1].split(/[?#]/)[0];if(!url||url.startsWith('data:'))continue;
 if(/^(?:https?:)?\/\//.test(url)){log(rel,'FAIL','External dependency '+url);continue}
 const target=path.resolve(dir,decodeURIComponent(url));
 if(!target.startsWith(root+path.sep)||!fs.existsSync(target))log(rel,'FAIL','Missing or outside build '+url)
 }
 }
}
const matrix=[[1024,768,false],[1024,600,false],[1366,768,false],[768,1024,true],[1024,768,true],[390,844,true],[844,390,true]];
async function run(){
 scan(root);report.build=hash(JSON.stringify(report.files));
 if(!report.files['index.html'])log('entry','FAIL','Missing index.html');
 log('Static paths and syntax',report.checks.some(c=>c.status==='FAIL')?'FAIL':'PASS',Object.keys(report.files).length+' files');
 const orbit=!!report.files['arrival.js']&&!!report.files['first-patrol.html'];
 if(orbit){
 const clips=Object.keys(report.files).filter(f=>f.startsWith('assets/commander-performance/')&&f.endsWith('.mp4'));
 if(clips.length!==8)log('Commander clip count','FAIL',clips.length);
 for(const file of clips){
 const r=spawnSync('ffprobe',['-v','error','-show_entries','stream=codec_type,duration','-of','json',path.join(root,file)],{encoding:'utf8'});
 if(r.error){log('Media inspection','BLOCKED','ffprobe unavailable');break}
 const streams=JSON.parse(r.stdout||'{}').streams||[],dur=k=>Number(streams.find(s=>s.codec_type===k)?.duration);
 log(file,dur('audio')>0&&Math.abs(dur('audio')-dur('video'))<.15?'PASS':'FAIL','stream durations only')
 }
 }
 report.targets=matrix.map(([width,height,touch])=>({width,height,touch,status:'NOT RUN'}));
 let browser;
 try{const {chromium}=require('playwright');browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})})}
 catch(e){log('Chromium','BLOCKED',e.message.split('\n')[0]);return}
 report.browser=browser.version();
 try{for(const [i,target] of report.targets.entries()){
 const {width,height,touch}=target,id=width+'x'+height+(touch?'-touch':'');
 const ctx=await browser.newContext({viewport:{width,height},hasTouch:touch,offline:true,reducedMotion:i===6?'reduce':'no-preference'});
 const page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>{if(!r.failure()?.errorText.includes('ABORTED'))errors.push(r.url().split('/').pop())});
 page.setDefaultTimeout(6500);
 const snap=label=>page.screenshot({path:path.join(out,id+'-'+label+'.png')});
 const click=async sel=>{const b=page.locator(sel),box=await b.boundingBox();assert(box&&box.x>=0&&box.y>=0&&box.x+box.width<=width+1&&box.y+box.height<=height+1,sel+' outside viewport');await (touch?b.tap():b.click())};
 try{
 await page.goto(require('node:url').pathToFileURL(path.join(root,'index.html')).href,{timeout:20000});await snap('entry');
 assert(await page.locator('body').isVisible());
 if(orbit){
 await click('#arrival .go');
 if(i===0){
 await page.waitForFunction(()=>document.querySelector('#arrival video').currentTime>2);await snap('approach');
 await page.waitForFunction(()=>document.querySelector('#arrival video').currentTime>10,null,{timeout:12500});
 assert(await page.locator('#arrival video').evaluate(v=>!v.paused&&+getComputedStyle(v).opacity>.8));await snap('commander');
 await page.locator('#arrival').waitFor({state:'hidden',timeout:21000})
 }else await click('#arrival .skip');
 await page.locator('#firstPatrolHangar').waitFor({state:'visible'});await snap('hangar');
 if(i===0){await click('#returnToTitle');await click('#arrival .skip');await page.locator('#firstPatrolHangar').waitFor({state:'visible'})}
 }
 assert(!errors.length,errors.join(', '));target.status='PASS';log(id,'PASS',orbit?'Arrival to hangar':'Entry only')
 }catch(e){target.status='FAIL';log(id,'FAIL',e.message.slice(0,450));await snap('failure').catch(()=>{})}finally{await ctx.close()}
 }}finally{await browser.close()}
}
run().catch(e=>log('Runner','FAIL',e.message)).finally(()=>{
 const gate=records.release;
 report.missing=Object.entries(gate).filter(([k,v])=>v!==true&&!(k==='openMajorIssues'&&Array.isArray(v)&&!v.length)).map(([k])=>k);
 const failed=report.checks.some(c=>c.status==='FAIL'),blocked=report.checks.some(c=>c.status==='BLOCKED');
 if(!failed&&!blocked&&!report.missing.length&&report.targets?.every(t=>t.status==='PASS'))report.release='READY FOR REVIEW';
 fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2));console.log(report.release);process.exitCode=failed?1:blocked?2:0
});
