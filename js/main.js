(function(){
var $=function(i){return document.getElementById(i)};
var b=$('burger'),m=$('mnav');
if(b&&m){b.onclick=function(){m.classList.toggle('open')};m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){m.classList.remove('open')})})}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.06});document.querySelectorAll('.rev').forEach(function(el){io.observe(el)})}else{document.querySelectorAll('.rev').forEach(function(el){el.classList.add('in')})}
var rv=$('rv');if(rv&&$('rn')){$('rn').onclick=function(){rv.scrollBy({left:rv.clientWidth*.6,behavior:'smooth'})};$('rp').onclick=function(){rv.scrollBy({left:-rv.clientWidth*.6,behavior:'smooth'})}}
var L=$('areaList');
if(L){var S=["Fitzroy","Abbotsford","Alphington","Ascot Vale","Brunswick","Brunswick East","Brunswick West","Carlton","Carlton North","Clifton Hill","Coburg","Collingwood","East Melbourne","Essendon","Fairfield","Fitzroy North","Flemington","Heidelberg","Heidelberg West","Ivanhoe","Kew","Melbourne","Moonee Ponds","Northcote","North Melbourne","Parkville","Pascoe Vale","Pascoe Vale South","Preston","Princes Hill","Richmond","Thornbury"];
L.innerHTML=S.map(function(n){return '<a'+(n==='Fitzroy'?' class="h"':'')+' href="suburb-'+n.toLowerCase().replace(/ /g,'-')+'.html">'+n+'</a>'}).join('')}
})();
