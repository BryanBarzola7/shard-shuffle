const $=id=>document.getElementById(id);
const ctx=document.querySelector('canvas').getContext('2d');
function draw(){
  for(const id of ['nodes','count'])$(id+'-val').textContent=$(id).value;
  const r=migrate({nodes:+$('nodes').value,count:+$('count').value,action:$('action').value,method:$('method').value});
  ctx.clearRect(0,0,960,340);
  const cols=50,step=17;
  r.keys.forEach((k,i)=>{ctx.fillStyle=k.from===k.to?'#7fe6bf':'#ff9973';ctx.fillRect(30+i%cols*step,8+Math.floor(i/cols)*16,14,13);});
  $('stats').innerHTML=[['Moved',r.moved+'/'+r.keys.length],['Remap rate',(100*r.moved/r.keys.length).toFixed(1)+'%'],['Busiest node',Math.max(...Object.values(r.loads))+' keys'],['Active nodes',r.after.length]].map(([k,v])=>'<div><small>'+k+'</small><br><b>'+v+'</b></div>').join('');
}
document.querySelectorAll('input,select').forEach(e=>e.addEventListener('input',draw));draw();
