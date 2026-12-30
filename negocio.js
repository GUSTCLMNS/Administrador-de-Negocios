(()=>{
async function marca(){
  document.title=NEG||'Mi Negocio';
  try{await document.fonts.load('600 120px "Playfair Display"',NEG)}catch(e){}
  const v=document.createElement('canvas');v.width=1200;v.height=300;const g=v.getContext('2d');
  const oro=g.createLinearGradient(0,0,1200,300);oro.addColorStop(0,'#8F6B25');oro.addColorStop(.5,'#C9A44E');oro.addColorStop(1,'#8F6B25');
  g.fillStyle=oro;g.textAlign='center';g.textBaseline='middle';g.font='600 130px "Playfair Display",Georgia,serif';g.fillText(NEG,600,150,1160);
  const l=$('logo');l.alt=NEG;l.src=v.toDataURL();await l.decode().catch(()=>{});clave='';pintar();
}
function pedir(cerrar){
  const f=document.createElement('form');f.id='entrada';
  f.innerHTML='<h2>Bienvenido</h2><label>Nombre de tu negocio<input required maxlength="40" autocomplete="organization"></label><button class="lleno">Entrar</button><p class="aviso"></p>';
  const i=f.querySelector('input');i.value=NEG;
  if(cerrar){f.querySelector('h2').textContent='Cambiar nombre';f.querySelector('button').textContent='Guardar';const c=el('button','','Cancelar');c.type='button';c.onclick=()=>f.remove();f.append(c)}
  f.onsubmit=e=>{e.preventDefault();const n=i.value.trim();if(!n)return;
    try{localStorage.setItem('com-negocio',n)}catch(x){f.querySelector('.aviso').textContent='No se pudo guardar. Revisa que no estés en modo privado.';return}
    NEG=n;f.remove();marca()};
  document.body.append(f);
}
const b=el('button','','Cambiar nombre del negocio');b.type='button';b.onclick=()=>pedir(true);$('v-config').prepend(b);
if(NEG)marca();else pedir(false);
})();
