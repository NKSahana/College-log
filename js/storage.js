(() => {
 'use strict';
 const KEY='bunker-log-data-v2';
 const defaults=()=>({version:2,subjects:[],semester:{start:'',end:'',target:75,holidays:[]},attendance:[],budget:{amount:0,month:new Date().toISOString().slice(0,7)},expenses:[],tasks:[],notes:''});
 let data=defaults();
 try{const raw=localStorage.getItem(KEY);if(raw){const parsed=JSON.parse(raw);if(parsed&&parsed.version===2)data={...defaults(),...parsed,semester:{...defaults().semester,...parsed.semester},budget:{...defaults().budget,...parsed.budget}}}}catch(e){console.warn('Could not read saved workspace',e)}
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch(e){console.error(e);BL.toast('Could not save — browser storage may be full.');return false}};
 const replace=next=>{data={...defaults(),...next,version:2,semester:{...defaults().semester,...next.semester},budget:{...defaults().budget,...next.budget}};save()};
 window.Store={get:()=>data,save,replace,reset:()=>{data=defaults();save()}};
})();
