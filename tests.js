/* Lightweight browser tests. Load after utils.js, storage.js and attendance.js. */
(() => {
 const assert=(ok,msg)=>{if(!ok)throw new Error('FAIL: '+msg);console.log('PASS: '+msg)};
 const subject={id:'s1',name:'Math',days:[1,3,5]};
 const out=countClasses([subject],{start:'2026-12-01',end:'2026-12-31',holidays:['2026-12-25']},'2026-12-01','2026-12-21','2026-12-31');
 assert(out.length===1,'returns one result per subject');
 assert(out[0].count===4,'counts scheduled weekdays and excludes a holiday');
 assert(countClasses([subject],{start:'2026-12-01',end:'2026-12-31',holidays:[]},'2026-12-01','2026-12-31','2026-12-01')[0].count===0,'returns zero for reversed date range');
 console.log('BUNKER//LOG tests complete');
})();
