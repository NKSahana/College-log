(() => {
 'use strict';const {$$,$}=BL;
 function go(page){if(!$('#page-'+page))page='home';$$('.page-view').forEach(v=>v.classList.toggle('active',v.dataset.view===page));$$('.nav-link').forEach(a=>a.classList.toggle('active',a.dataset.page===page));history.replaceState(null,'','#'+page);$('#sidebar').classList.remove('open');window.dispatchEvent(new CustomEvent('pagechange',{detail:page}));}
 document.addEventListener('click',e=>{const nav=e.target.closest('[data-go],.nav-link');if(nav){e.preventDefault();go(nav.dataset.go||nav.dataset.page)}});
 $('#mobile-menu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
 window.navigateTo=go;window.addEventListener('hashchange',()=>go(location.hash.slice(1)||'home'));go(location.hash.slice(1)||'home');
})();
