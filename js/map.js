var C={"Fitzroy": [-37.798, 144.978], "Abbotsford": [-37.802, 145.0], "Alphington": [-37.779, 145.031], "Ascot Vale": [-37.774, 144.919], "Brunswick": [-37.766, 144.96], "Brunswick East": [-37.77, 144.981], "Brunswick West": [-37.766, 144.945], "Carlton": [-37.796, 144.967], "Carlton North": [-37.784, 144.967], "Clifton Hill": [-37.788, 144.997], "Coburg": [-37.744, 144.966], "Collingwood": [-37.804, 144.988], "East Melbourne": [-37.812, 144.987], "Essendon": [-37.75, 144.914], "Fairfield": [-37.78, 145.017], "Fitzroy North": [-37.782, 144.983], "Flemington": [-37.787, 144.93], "Heidelberg": [-37.756, 145.068], "Heidelberg West": [-37.75, 145.044], "Ivanhoe": [-37.769, 145.045], "Kew": [-37.806, 145.03], "Melbourne": [-37.8136, 144.9631], "Moonee Ponds": [-37.766, 144.92], "North Melbourne": [-37.797, 144.946], "Northcote": [-37.77, 144.999], "Parkville": [-37.787, 144.95], "Pascoe Vale": [-37.721, 144.939], "Pascoe Vale South": [-37.734, 144.94], "Preston": [-37.742, 145.0], "Princes Hill": [-37.785, 144.962], "Richmond": [-37.823, 144.998], "Thornbury": [-37.755, 145.0]};
(function(){
var STYLE='https://tiles.openfreemap.org/styles/liberty';
function slug(n){return n.toLowerCase().replace(/ /g,'-')}
function ll(n){return [C[n][1],C[n][0]]}
function pin(n,cls){var e=document.createElement('div');e.className='mk-w '+(cls||'');e.innerHTML='<i class="mk"></i><span class="mk-l">'+n+'</span>';return e}
function circle(c,km){var p=[],i,a,dx,dy;for(i=0;i<=64;i++){a=i/64*2*Math.PI;dy=km/110.574*Math.sin(a);dx=km/(111.32*Math.cos(c[1]*Math.PI/180))*Math.cos(a);p.push([c[0]+dx,c[1]+dy])}return {type:'Feature',geometry:{type:'Polygon',coordinates:[p]}}}
function base(el,center,zoom){
 var m=new maplibregl.Map({container:el,style:STYLE,center:center,zoom:zoom,pitch:62,bearing:-18,maxPitch:75,antialias:true,attributionControl:{compact:true}});
 m.addControl(new maplibregl.NavigationControl({visualizePitch:true}),'top-right');
 m.scrollZoom.disable();el.addEventListener('click',function(){m.scrollZoom.enable()},{once:true});
 m.on('load',function(){try{
  m.getStyle().layers.forEach(function(l){
   if(l.type==='fill-extrusion'){m.setPaintProperty(l.id,'fill-extrusion-color','#c9d2ff');m.setPaintProperty(l.id,'fill-extrusion-opacity',.92);m.setPaintProperty(l.id,'fill-extrusion-height',['*',1.6,['coalesce',['get','render_height'],6]])}
  });
  m.setLight({anchor:'viewport',color:'#ffffff',intensity:.55,position:[1.4,210,45]});
 }catch(e){}});
 return m}
function go(){
 if(!window.maplibregl)return;
 var el=document.getElementById('subMap');
 if(el){var map=base(el,[144.99,-37.78],11.2),ms={},cur=null,info=document.getElementById('subInfo'),chips=document.getElementById('subChips');
  var bnd=new maplibregl.LngLatBounds();
  Object.keys(C).forEach(function(n){var e=pin(n,n==='Fitzroy'?'home':'');e.addEventListener('click',function(ev){ev.stopPropagation();sel(n,true)});
   ms[n]=e;bnd.extend(ll(n));new maplibregl.Marker({element:e,anchor:'center'}).setLngLat(ll(n)).addTo(map)});
  map.fitBounds(bnd,{padding:40,pitch:55,bearing:-18,duration:0});
  function sel(n,fromMap){if(cur)ms[cur].classList.remove('sel');cur=n;ms[n].classList.add('sel');
   info.style.display='block';info.innerHTML='<b>Plumber '+n+'</b><p>After hours emergency service. Local, licensed and quick to turn up.</p><a class="btn" href="suburb-'+slug(n)+'.html">View '+n+' page <b>&#8599;</b></a>';
   [].forEach.call(chips.children,function(c){c.classList.toggle('on',c.dataset.n===n)});
   map.flyTo({center:ll(n),zoom:15.2,pitch:64,bearing:-25+(Object.keys(C).indexOf(n)%5)*12,duration:1800,essential:true});
   if(fromMap){var c=chips.querySelector('[data-n="'+n+'"]');if(c&&c.scrollIntoView)c.scrollIntoView({block:'nearest'})}}
  chips.addEventListener('click',function(e){var b=e.target.closest('button');if(b)sel(b.dataset.n)});
  ms['Fitzroy'].classList.add('sel');cur='Fitzroy';info.style.display='block';info.innerHTML='<b>Plumber Fitzroy</b><p>After hours emergency service. Local, licensed and quick to turn up.</p><a class="btn" href="suburb-fitzroy.html">View Fitzroy page <b>&#8599;</b></a>';
 }
 ['oneMap','heroMap'].forEach(function(id){var o=document.getElementById(id);
 if(o){var n=o.dataset.name,near=JSON.parse(o.dataset.near||'[]'),m2=base(o,ll(n),13.6);
  var b=new maplibregl.LngLatBounds();b.extend(ll(n));
  near.forEach(function(x){b.extend(ll(x));var e=pin(x,'');e.addEventListener('click',function(){location.href='suburb-'+slug(x)+'.html'});new maplibregl.Marker({element:e}).setLngLat(ll(x)).addTo(m2)});
  new maplibregl.Marker({element:pin(n,'sel always')}).setLngLat(ll(n)).addTo(m2);
  m2.on('load',function(){m2.addSource('area',{type:'geojson',data:circle(ll(n),1.8)});
   m2.addLayer({id:'area-f',type:'fill',source:'area',paint:{'fill-color':'#2F55FF','fill-opacity':.14}});
   m2.addLayer({id:'area-l',type:'line',source:'area',paint:{'line-color':'#2F55FF','line-width':2}})});
  m2.fitBounds(b,{padding:60,maxZoom:14.5,pitch:58,bearing:-18,duration:0})}
 });
}
if(window.maplibregl)go();else window.addEventListener('load',go)
})();
