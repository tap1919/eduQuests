const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict'),cp=require('node:child_process');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'hydra-')),game=path.join(tmp,'game'),out=path.join(tmp,'results');
try{
 fs.mkdirSync(game);
 for(const [src,code] of [['ok.png',2],['missing.png',1],['https://invalid.example/icon.png',1]]){
 fs.writeFileSync(path.join(game,'index.html'),'<img src="'+src+'">');fs.writeFileSync(path.join(game,'ok.png'),'placeholder');
 const result=cp.spawnSync(process.execPath,[path.join(__dirname,'lab.cjs'),game,out],{env:{...process.env,CHROME_PATH:path.join(tmp,'missing-browser')}});
 assert.equal(result.status,code);const r=JSON.parse(fs.readFileSync(path.join(out,'report.json')));
 assert.equal(r.release,'HOLD');assert.equal(r.targets.length,7);assert(r.targets.every(x=>x.status==='NOT RUN'));console.log('PASS',src,code)
 }
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
