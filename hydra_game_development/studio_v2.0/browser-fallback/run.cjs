'use strict';
// Optional, approved fallback for compatible Linux x64 test environments.
const path=require('node:path'),{spawnSync}=require('node:child_process');
(async()=>{
 if(process.platform!=='linux'||process.arch!=='x64')throw Error('Fallback validated on Linux x64 only; use official Playwright Chromium on other platforms.');
 const bundle=(await import('@sparticuz/chromium')).default;
 const {chromium}=require('playwright');
 const executablePath=await bundle.executablePath();
 const b=await chromium.launch({headless:true,executablePath});
 try{const page=await b.newPage();await page.setContent('<button>Browser ready</button>');if(await page.locator('button').innerText()!=='Browser ready')throw Error('Browser smoke test failed');console.log('Browser verified:',b.version())}finally{await b.close()}
 const r=spawnSync(process.execPath,[path.join(__dirname,'..','lab.cjs'),...process.argv.slice(2)],{stdio:'inherit',env:{...process.env,CHROME_PATH:executablePath}});
 if(r.error)throw r.error;process.exitCode=r.status??1;
})().catch(e=>{console.error(e.message);process.exitCode=2});
