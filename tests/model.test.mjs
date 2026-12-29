import assert from "node:assert/strict";
import test from "node:test";
import {initial,valid,inspect,toggle,commit,undo,fromEdges} from "../site/model.mjs";
test("all 65536 graphs, independent enumeration of witness masks",()=>{
 const choices=new Map();
 function perm(a,left){
  if(left.length){for(const j of left)perm([...a,j],left.filter(k=>k!==j));return;}
  for(let s=0;s<16;s++){
   let m=0,count=0;
   for(let i=0;i<4;i++)if(s&(1<<i)){m|=1<<(4*i+a[i]);count++;}
   choices.set(m,count);
  }
 }
 perm([],[0,1,2,3]);
 assert.equal(choices.size,209);
 const ordered=[...choices].sort((a,b)=>b[1]-a[1]);
 for(let m=0;m<=65535;m++){
  const r=inspect(m),expected=ordered.find(([w])=>(w&m)===w)[1];
  assert.equal(r.count,expected);assert.equal(r.unmatched,8-2*expected);
  assert.equal(new Set(r.matched.map(p=>p[0])).size,expected);
  assert.equal(new Set(r.matched.map(p=>p[1])).size,expected);
  assert.equal(r.matched.length,expected);
  assert.ok(r.matched.every(([i,j])=>!!(m&(1<<(4*i+j)))));
  let reconstructed=0;
  for(const [i,j] of r.edges)reconstructed|=1<<(4*i+j);
  assert.equal(reconstructed,m);
  assert.equal(r.edges.length,m.toString(2).replaceAll("0","").length);
 }
});
test("deterministic witnesses, bounds, edge edits",()=>{
 assert.deepEqual(inspect(initial).matched,[[0,1],[1,0],[2,2],[3,3]]);
 assert.deepEqual(inspect(toggle(initial,0,1)).matched,[[0,0],[2,2],[3,3]]);
 assert.deepEqual(inspect(65535).matched,[[0,0],[1,1],[2,2],[3,3]]);
 assert.deepEqual(inspect(0).matched,[]);
 assert.equal(inspect(fromEdges([[0,0],[1,0],[2,0],[3,0]])).count,1);
 assert.equal(toggle(toggle(initial,3,2),3,2),initial);
 for(const m of [null,undefined,"1",-1,65536,1.5,NaN]){
  assert.equal(valid(m),false);assert.equal(inspect(m),null);
 }
 assert.equal(toggle(initial,-1,0),null);assert.equal(toggle(initial,0,4),null);
});
test("snapshot transactions",()=>{
 let applied=initial,history=[];
 ({applied,history}=commit(applied,0,history));assert.equal(applied,0);
 ({applied,history}=commit(applied,0,history));assert.equal(history.length,1);
 ({applied,history}=commit(applied,-1,history));assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.equal(applied,initial);
 assert.equal(history.length,0);
 for(let i=0;i<40;i++)({applied,history}=commit(applied,i%2,history));
 assert.equal(history.length,32);
});
