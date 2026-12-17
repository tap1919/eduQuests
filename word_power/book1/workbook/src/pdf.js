const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file:///tmp/wb/book/workbook.html');await p.waitForTimeout(800);
await p.pdf({path:'/tmp/wb/book/Word-Power-I-Workbook.pdf',format:'Letter',printBackground:true,preferCSSPageSize:true});await b.close();})();
