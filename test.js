const test=require('node:test'),assert=require('node:assert/strict');
const {migrate}=require('./model');
test('removing a rendezvous node moves only its keys',()=>{
  const r=migrate({count:10000,nodes:5});
  assert.ok(r.keys.every(k=>k.from===k.to||k.from==='cache-5'));
  assert.ok(r.moved>1500&&r.moved<2500);
});
test('adding a rendezvous node moves keys only to the new node',()=>{
  const r=migrate({count:10000,nodes:5,action:'add'});
  assert.ok(r.keys.every(k=>k.from===k.to||k.to==='cache-6'));
});
test('all keys assigned exactly once',()=>{
  for(const method of ['modulo','rendezvous']){
    const r=migrate({count:1000,nodes:5,method});
    assert.equal(Object.values(r.loads).reduce((a,b)=>a+b,0),1000);
  }
});
