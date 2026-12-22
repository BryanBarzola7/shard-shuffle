// FNV-1a followed by a small avalanche, for repeatable toy cache keys.
function hash(s) {
  let h=2166136261;
  for(let i=0;i<s.length;i++) h=Math.imul(h^s.charCodeAt(i),16777619);
  h ^= h>>>16;
  h = Math.imul(h,0x85ebca6b);
  h ^= h>>>13;
  h = Math.imul(h,0xc2b2ae35);
  return (h^(h>>>16))>>>0;
}
function assign(key,nodes,method) {
  if(!nodes.length) throw Error('Need at least one node');
  if(method==='modulo') return nodes[hash(key)%nodes.length];
  return nodes.reduce((best,node)=>hash(key+'|'+node)>hash(key+'|'+best)?node:best);
}
function migrate({count=300,nodes=5,action='remove',method='rendezvous'}={}) {
  const before=Array.from({length:nodes},(_,i)=>'cache-'+(i+1));
  const after=action==='remove'?before.slice(0,-1):[...before,'cache-'+(nodes+1)];
  const loads=Object.fromEntries(after.map(n=>[n,0]));
  let moved=0;
  const keys=Array.from({length:count},(_,i)=>{
    const key='object-'+i, from=assign(key,before,method), to=assign(key,after,method);
    loads[to]++;
    if(from!==to)moved++;
    return {key,from,to};
  });
  return {keys,loads,moved,after,before};
}
if(typeof module!=='undefined')module.exports={hash,assign,migrate};
