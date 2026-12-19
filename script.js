
function showNotice(formId, noticeId){
 const f=document.getElementById(formId), n=document.getElementById(noticeId);
 if(f){f.addEventListener('submit',e=>{e.preventDefault();n.style.display='block';f.reset();});}
}
function filterListings(){
 const city=(document.getElementById('cityFilter')?.value||'').toLowerCase();
 const type=(document.getElementById('typeFilter')?.value||'').toLowerCase();
 let count=0;
 document.querySelectorAll('[data-city]').forEach(card=>{
  const okCity=!city||card.dataset.city.toLowerCase().includes(city);
  const okType=!type||card.dataset.type.toLowerCase()===type;
  card.style.display=okCity&&okType?'':'none';if(okCity&&okType)count++;
 });
 const empty=document.getElementById('emptyState');if(empty)empty.style.display=count?'none':'block';
}
