'use strict';
const dialog=document.getElementById('learning-dialog');
function refreshProgress(){
  let page=0,total=0;
  try{page=Number(localStorage.getItem('studio:week01:slide'));total=Number(localStorage.getItem('studio:week01:total'));}catch{}
  const valid=Number.isInteger(page)&&Number.isInteger(total)&&page>0&&page<=total;
  const href='week-01/'+(valid?'#'+page:'');
  for(const id of ['continue','week01','dialog-continue'])document.getElementById(id).href=href;
  document.getElementById('saved-progress').textContent=valid?`上次学到第 ${page} / ${total} 页。`:'开始你的第一节课吧。';
}
document.getElementById('profile').addEventListener('click',()=>{refreshProgress();dialog.showModal();});
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
window.addEventListener('pageshow',refreshProgress);
refreshProgress();
