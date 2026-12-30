(()=>{
const K=k=>'com-'+k,lee=k=>{try{return localStorage.getItem(K(k))}catch(e){return null}},pon=(k,v)=>localStorage.setItem(K(k),v);
const MAESTRO='912bccced844f28d156a1cc090b32c438c88d3673b6e50887733c786b930652c';
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const clave_=async(p,sal)=>{const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']);return[...new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(sal),iterations:100000},k,256))].join('.')};
async function ponerClave(p){const sal=String(crypto.getRandomValues(new Uint32Array(2)));pon('pass',sal+'|'+await clave_(p,sal));pon('fallos','0');pon('hasta','0')}
async function marca(){
  document.title=NEG;
  try{await document.fonts.load('600 120px "Playfair Display"',NEG)}catch(e){}
  const v=document.createElement('canvas');v.width=1200;v.height=300;const g=v.getContext('2d');
  g.fillStyle='#B8913F';g.textAlign='center';g.textBaseline='middle';g.font='600 130px "Playfair Display",Georgia,serif';g.fillText(NEG,600,150,1160);
  const l=$('logo');l.alt=NEG;l.src=v.toDataURL();await l.decode().catch(()=>{});clave='';pintar();
}
const campo=(n,t,tipo)=>`<label>${t}<input name="${n}" type="${tipo||'password'}" required></label>`;
function hoja(titulo,html){document.getElementById('entrada')?.remove();const f=document.createElement('form');f.id='entrada';
  f.innerHTML='<h2></h2>'+html+'<p class="aviso" aria-live="polite"></p>';f.querySelector('h2').textContent=titulo;document.body.append(f);return f}
const boton=(f,t,fn,cls)=>{const b=el('button',cls,t);b.type='button';b.onclick=()=>fn(b);f.append(b);return b};
function crear(){
  const f=hoja('Bienvenido',campo('nom','Nombre de tu negocio','text')+campo('p1','Crea una contraseña')+campo('p2','Repite la contraseña')+'<label>Recuperar desde una copia de seguridad (opcional)<input name="copia" type="file"></label><button class="lleno">Entrar</button>');
  const E=f.elements,msg=f.querySelector('.aviso');E.nom.value=NEG;
  f.onsubmit=async e=>{e.preventDefault();const n=E.nom.value.trim();
    if(!n||E.p1.value.length<4)return msg.textContent='Escribe el nombre y una contraseña de 4 caracteres o más.';
    if(E.p1.value!==E.p2.value)return msg.textContent='Las contraseñas no coinciden.';
    try{pon('negocio',n);await ponerClave(E.p1.value)}catch(x){return msg.textContent='No se pudo guardar. Revisa que no estés en modo privado.'}
    NEG=n;const copia=E.copia.files[0];
    if(copia){msg.textContent='Recuperando…';await $('archivoR').onchange({target:{files:[copia],value:''}});
      if($('confirmarR').hidden){pon('pass','');return msg.textContent='Ese archivo no es una copia válida.'}await $('confirmarR').onclick()}
    f.remove();marca()};
}
function borrarTodo(){Object.keys(localStorage).filter(k=>k.startsWith(K(''))).forEach(k=>localStorage.removeItem(k));indexedDB.deleteDatabase('comercio');window.Android&&Android.agenda&&Android.agenda('[]');location.hash='';location.reload()}
function entrar(){
  const f=hoja(NEG,campo('p','Contraseña')+'<button class="lleno">Entrar</button>'),E=f.elements,msg=f.querySelector('.aviso');
  const extra=el('div');f.append(extra);
  const wa=el('a','ico wsp');wa.href='https://wa.me/18092189547?text='+encodeURIComponent(`Hola, mi app de ${NEG} se ha bloqueado y no recuerdo la contraseña.`);wa.setAttribute('aria-label','Soporte por WhatsApp');
  wa.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 21l1.6-4.6A9 9 0 1112 21a9 9 0 01-4.4-1.1z"/><path d="M8.5 8c0 4 3.500 7.500 7.500 7.500l1-2-2.500-1-1 1c-1.500-.700-2.300-1.500-3-3l1-1-1-2.500z"/></svg>';
  extra.append(wa);
  boton(extra,'</>',()=>{const g=hoja('Código maestro',campo('c','Código')+'<button class="lleno">Validar</button>'),m=g.querySelector('.aviso');
    g.onsubmit=async e=>{e.preventDefault();if(espera())return m.textContent=`Espera ${espera()} segundos.`;
      if(await sha('clmns:'+g.elements.c.value)!==MAESTRO){fallo();return m.textContent='Código incorrecto.'}nueva()};boton(g,'Volver',entrar)});
  const reset=boton(extra,'Restablecer (borra todos los datos)',b=>{if(b.textContent!=='Toca otra vez para borrar TODO')return b.textContent='Toca otra vez para borrar TODO';borrarTodo()},'link');
  const ver=()=>{if(!f.isConnected)return clearInterval(t);const s=espera();reset.hidden=+lee('fallos')<5;f.querySelector('.lleno').disabled=!!s;if(s)msg.textContent=`Demasiados intentos. Espera ${s} segundos.`;else if(msg.textContent.startsWith('Demasiados'))msg.textContent=''};
  const t=setInterval(ver,500);ver();
  f.onsubmit=async e=>{e.preventDefault();if(espera())return;const[sal,h]=lee('pass').split('|');
    if(await clave_(E.p.value,sal)===h){pon('fallos','0');clearInterval(t);f.remove();return}
    E.p.value='';fallo();msg.textContent='Contraseña incorrecta.';ver()};
}
const espera=()=>Math.max(0,Math.ceil((+lee('hasta')-Date.now())/1000));
function fallo(){const n=+lee('fallos')+1;pon('fallos',String(n));if(n%5===0)pon('hasta',String(Date.now()+60000))}
function nueva(){const f=hoja('Nueva contraseña',campo('p1','Nueva contraseña')+campo('p2','Repítela')+'<button class="lleno">Guardar</button>'),E=f.elements;
  f.onsubmit=async e=>{e.preventDefault();if(E.p1.value.length<4||E.p1.value!==E.p2.value)return f.querySelector('.aviso').textContent='Deben coincidir y tener 4 caracteres o más.';await ponerClave(E.p1.value);f.remove()}}
const copia=el('button','lleno','Enviar copia a mi correo');copia.type='button';
copia.onclick=async()=>{await $('guardarR').onclick();if(window.Android&&Android.enviarRespaldo)Android.enviarRespaldo()};
$('guardarR').parentElement.after(copia);
const cn=el('button','','Cambiar nombre del negocio');cn.type='button';cn.onclick=()=>{const f=hoja('Cambiar nombre',campo('n','Nombre','text')+'<button class="lleno">Guardar</button>');f.elements.n.value=NEG;
  f.onsubmit=e=>{e.preventDefault();const n=f.elements.n.value.trim();if(!n)return;NEG=n;pon('negocio',n);f.remove();marca()};boton(f,'Cancelar',()=>f.remove())};
$('v-config').prepend(cn);
let oculto=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)oculto=Date.now();else if(oculto&&Date.now()-oculto>60000&&!document.getElementById('entrada')&&lee('pass'))entrar()});
if(NEG&&lee('pass')){marca();entrar()}else crear();
})();
