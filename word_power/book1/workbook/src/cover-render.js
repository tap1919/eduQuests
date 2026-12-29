const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:816,height:1056},deviceScaleFactor:2});
await p.goto('file:///tmp/cover/cover.html');await p.waitForTimeout(800);await p.screenshot({path:'/tmp/cover/cover.png'});
await p.pdf({path:'/tmp/cover/Word-Power-I-Workbook-Cover.pdf',format:'Letter',printBackground:true,preferCSSPageSize:true});await b.close();})();
