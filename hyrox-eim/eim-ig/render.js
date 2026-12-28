const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const d='/home/user/Cslfitprogram-website/hyrox-eim/eim-ig/';
for (const [id,h,name] of [['valores',1350,'eim-valores-feed-1080x1350.png'],['horarios',1350,'eim-horarios-feed-1080x1350.png'],['stand',1350,'eim-stand-feed-1080x1350.png'],['story',1920,'eim-valores-story-1080x1920.png'],['grilla',1350,'eim-grilla-horarios-feed-1080x1350.png'],['grillastory',1920,'eim-grilla-horarios-story-1080x1920.png'],['cffeed',1350,'eim-horarios-crosstrain-feed-1080x1350.png'],['cfstory',1920,'eim-horarios-crosstrain-story-1080x1920.png'],['hxfeed',1350,'eim-horarios-hybrid-feed-1080x1350.png'],['hxstory',1920,'eim-horarios-hybrid-story-1080x1920.png']]){
 const p=await b.newPage({viewport:{width:1080,height:h}});
 await p.goto('file://'+d+'eim-ig.html');await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(id=>{document.body.style.background='#0D1C40';document.querySelectorAll('.f').forEach(e=>{if(e.id!==id)e.remove();else e.style.marginBottom='0'})},id);
 await p.waitForTimeout(900);await p.screenshot({path:d+name});await p.close();}
await b.close();})();
