const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const d=__dirname+'/';
for (const [f,w,h,z] of [['A4','297mm','210mm',1],['A3','420mm','297mm',1.4142]]){
 const p=await b.newPage();await p.goto('file://'+d+'tabla-cargas.html');await p.evaluate(()=>document.fonts.ready);
 if(z!==1) await p.addStyleTag({content:`html{zoom:${z}}@page{size:A3 landscape}`});
 await p.waitForTimeout(800);await p.pdf({path:d+`Tabla-Cargas-Hybrid-EIM-${f}.pdf`,width:w,height:h,printBackground:true});await p.close();}
await b.close();})();
