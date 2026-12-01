'use strict';
let installPrompt=null,waitingWorker=null,reloading=false;
const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function updateInstall(){document.querySelector('#install').hidden=standalone()}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;updateInstall()});
window.addEventListener('appinstalled',()=>{installPrompt=null;document.querySelector('#install').hidden=true;notify('Saku terpasang. Sampai jumpa di layar utama!')});
document.querySelector('#install').onclick=async()=>{if(installPrompt){const prompt=installPrompt;installPrompt=null;await prompt.prompt();await prompt.userChoice;return}const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);document.querySelector('#install-help').textContent=ios?'Di Safari: ketuk Bagikan, pilih Tambahkan ke Layar Utama, lalu Tambah.':'Di Chrome atau Edge: buka menu browser, lalu pilih Instal Saku / Instal aplikasi. Di Android, opsi ini juga dapat bernama Tambahkan ke layar utama. Jika memakai browser dalam aplikasi, buka link Saku di Chrome atau Safari terlebih dahulu.';document.querySelector('#install-modal').showModal()};
function connection(){const el=document.querySelector('#connection');el.hidden=navigator.onLine;el.textContent='Kamu sedang offline. Catatan tetap tersimpan di perangkat.'}
window.addEventListener('online',connection);window.addEventListener('offline',connection);connection();updateInstall();
if('serviceWorker' in navigator&&window.isSecureContext){navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(reg=>{
function updateReady(worker){waitingWorker=worker;document.querySelector('#update-banner').hidden=false}if(reg.waiting)updateReady(reg.waiting);
reg.addEventListener('updatefound',()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed'&&navigator.serviceWorker.controller)updateReady(reg.waiting||worker)})});
navigator.serviceWorker.ready.then(()=>{document.querySelector('#offline-status').textContent='Siap digunakan offline · Data tersimpan di browser ini'});window.addEventListener('focus',()=>reg.update().catch(()=>{}));
}).catch(()=>{document.querySelector('#offline-status').textContent='Akses offline belum siap. Hubungkan internet lalu muat ulang.'});
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloading)location.reload()});document.querySelector('#update-app').onclick=()=>{if(document.querySelector('#modal').open){notify('Simpan atau tutup transaksi sebelum memperbarui.');return}if(waitingWorker){reloading=true;waitingWorker.postMessage({type:'SKIP_WAITING'})}};
}else document.querySelector('#offline-status').textContent='Browser ini belum mendukung akses offline Saku.';
