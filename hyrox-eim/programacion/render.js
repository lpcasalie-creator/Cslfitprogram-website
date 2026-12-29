const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const d=__dirname+'/';
await p.goto('file://'+d+'programacion-pretemporada.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
await p.pdf({path:d+'Programacion-Pretemporada-Hybrid-EIM.pdf',format:'A4',printBackground:true,preferCSSPageSize:true});await b.close();})();
