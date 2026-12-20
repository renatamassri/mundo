/* Exportación y menú de compartir. La foto se genera en el dispositivo:
   no se envía a ningún servidor y no se almacena en el navegador. */
'use strict';
window.RenataPhoto=({name,message})=>{
const $=id=>document.getElementById(id);
const overlay=$('photo-overlay'),preview=$('photo-preview'),status=$('photo-status'),share=$('photo-share'),download=$('photo-download'),copy=$('photo-copy'),close=$('photo-close');
let current='',ready=null,pending=null,scheduled=null,shown=null,request=0,previousFocus=null,busy=false;
const backgroundDelay=130;
function filename(){const base=(name().trim()||'Mi personaje').replace(/[<>:"/\\|?*\x00-\x1f]/g,'_').slice(0,60);return (base||'Mi personaje')+'.png'}
function imageFrom(url){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(Error('No se pudo abrir el dibujo'));img.src=url})}
function renderPNG(img){const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1320;const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas no disponible');ctx.drawImage(img,0,0,1080,1320);const url=canvas.toDataURL('image/png');if(!url.startsWith('data:image/png;base64,'))throw Error('No se pudo crear una foto');const raw=atob(url.slice(url.indexOf(',')+1));const bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);return {url,blob:new Blob([bytes],{type:'image/png'})}}
async function createPhoto(markup){const svg=markup.replace('<svg ','<svg width="1080" height="1320" ');let objectURL;try{objectURL=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));return renderPNG(await imageFrom(objectURL))}catch(err){return renderPNG(await imageFrom('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)))}finally{if(objectURL)URL.revokeObjectURL(objectURL)}}
function prepare(markup){if(ready&&ready.markup===markup)return Promise.resolve(ready.photo);if(pending&&pending.markup===markup)return pending.promise;const task={markup,promise:null};task.promise=createPhoto(markup).then(photo=>{if(current===markup)ready={markup,photo};return photo}).finally(()=>{if(pending===task)pending=null});pending=task;return task.promise}
function update(markup){if(markup===current)return;current=markup;ready=null;clearTimeout(scheduled);scheduled=setTimeout(()=>prepare(markup).catch(()=>{}),backgroundDelay)}
function asFile(photo,fileName){try{return new File([photo.blob],fileName,{type:'image/png'})}catch(err){return null}}
function canShare(file){if(!file||typeof navigator.share!=='function')return false;try{return typeof navigator.canShare==='function'?navigator.canShare({files:[file]}):true}catch(err){return false}}
function canCopy(){return !!(navigator.clipboard&&typeof navigator.clipboard.write==='function'&&typeof ClipboardItem!=='undefined')}
function setStatus(text){status.textContent=text}
function closeSheet(){request++;shown=null;overlay.hidden=true;preview.hidden=true;preview.removeAttribute('src');download.removeAttribute('href');busy=false;if(previousFocus&&typeof previousFocus.focus==='function')previousFocus.focus();previousFocus=null}
function showSheet(title){if(overlay.hidden){previousFocus=document.activeElement;overlay.hidden=false;close.focus()}$('photo-title').textContent=title;preview.hidden=true;preview.removeAttribute('src');share.hidden=download.hidden=copy.hidden=true;share.disabled=copy.disabled=false;shown=null;setStatus('Preparando tu foto…')}
function display(photo,fileName,explanation){shown={photo,fileName,file:asFile(photo,fileName)};preview.src=photo.url;preview.hidden=false;download.href=photo.url;download.download=fileName;download.hidden=false;share.hidden=!canShare(shown.file);copy.hidden=!canCopy();setStatus(explanation||(share.hidden?'Este navegador no puede compartir fotos directamente. Descargá la foto o mantenela apretada para ver más opciones.':'Tocá Compartir foto y elegí WhatsApp u otra aplicación.'))}
async function showPhoto(title,explanation){const id=++request,markup=current,fileName=filename();showSheet(title);try{const photo=await prepare(markup);if(id!==request||overlay.hidden)return;display(photo,fileName,explanation)}catch(err){if(id===request&&!overlay.hidden)setStatus('No pudimos preparar la foto. Cerrá esta ventana e intentá de nuevo.')}}
function sendFile(photo,fileName,file,fromSheet=false){if(busy)return;if(!canShare(file)){if(!fromSheet){request++;showSheet('Tu foto');display(photo,fileName)}return}busy=true;share.disabled=true;
 // Invocación directa desde el toque del usuario: evita perder el permiso para compartir.
 try{const result=navigator.share({files:[file]});Promise.resolve(result).then(()=>{if(fromSheet&&!overlay.hidden)closeSheet()}).catch(err=>{if(err&&err.name==='AbortError')return;if(overlay.hidden){request++;showSheet('Tu foto')}display(photo,fileName,'No se pudo abrir el menú de compartir. Podés descargar la foto o copiarla.');}).finally(()=>{busy=false;share.disabled=false})}catch(err){busy=false;share.disabled=false;if(overlay.hidden){request++;showSheet('Tu foto')}display(photo,fileName,'No se pudo abrir el menú de compartir. Podés descargar la foto o copiarla.')}
}
function clickShare(){if(busy)return;const cached=ready&&ready.markup===current?ready.photo:null;if(!cached){showPhoto('Compartir foto');return}const fileName=filename(),file=asFile(cached,fileName);if(canShare(file))sendFile(cached,fileName,file);else{request++;showSheet('Compartir foto');display(cached,fileName)}}
function savePhoto(photo,fileName){const link=document.createElement('a');link.href=photo.url;link.download=fileName;document.body.append(link);try{link.click();message('Buscá la foto en Descargas.')}catch(err){showPhoto('Descargar foto','Mantené apretada la foto o usá el botón de descarga.')}finally{link.remove()}}
function clickDownload(){const cached=ready&&ready.markup===current?ready.photo:null;if(cached)savePhoto(cached,filename());else showPhoto('Descargar foto','Cuando aparezca tu foto, tocá Descargar foto.')}
$('share').addEventListener('click',clickShare);
$('export').addEventListener('click',clickDownload);
share.addEventListener('click',()=>{if(shown)sendFile(shown.photo,shown.fileName,shown.file,true)});
download.addEventListener('click',()=>message('Buscá la foto en Descargas.'));
copy.addEventListener('click',()=>{if(!shown||!canCopy())return;try{const item=new ClipboardItem({'image/png':shown.photo.blob});navigator.clipboard.write([item]).then(()=>setStatus('¡Foto copiada! Pegala donde quieras.')).catch(()=>setStatus('No se pudo copiar. Probá descargar la foto.'))}catch(err){setStatus('No se pudo copiar. Probá descargar la foto.')}});
close.addEventListener('click',closeSheet);
overlay.addEventListener('click',e=>{if(e.target===overlay)closeSheet()});
document.addEventListener('keydown',e=>{if(!overlay.hidden&&e.key==='Escape'){e.preventDefault();closeSheet()}});
return {update};
};
