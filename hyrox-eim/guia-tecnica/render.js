const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const d=__dirname+'/';
await p.goto('file://'+d+'guia-tecnica.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
await p.pdf({path:d+'Guia-Tecnica-Hybrid-EIM.pdf',format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',
footerTemplate:'<div style="width:100%;font-family:Arial;font-size:7px;letter-spacing:1px;color:#6B7894;padding:0 12mm;display:flex;justify-content:space-between"><span>HYBRID EIM · GUÍA TÉCNICA · LUIS CASALI · COACH HYROX LEVEL 1</span><span class="pageNumber"></span></div>'});await b.close();})();
