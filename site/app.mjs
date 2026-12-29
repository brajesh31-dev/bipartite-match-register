import {initial,presets,edge,inspect,toggle,commit,undo} from "./model.mjs";
const $=id=>document.getElementById(id);
let applied=initial,draft=initial,history=[];
const text=(id,s)=>{$(id).textContent=s};
const ns="http://www.w3.org/2000/svg";
const lx=36,rx=204,y=i=>32+45*i;
function node(tag,attrs){
 const el=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 return el;
}
const names=([i,j])=>"L"+(i+1)+"–R"+(j+1);
function draw(id,r){
 const svg=$(id);svg.replaceChildren();
 for(const [i,j] of r.edges){
  const chosen=r.matched.some(([a,b])=>a===i&&b===j);
  svg.append(node("line",{x1:lx,y1:y(i),x2:rx,y2:y(j),
   class:chosen?"connection chosen":"connection","data-edge":4*i+j}));
 }
 for(let i=0;i<4;i++){
  for(const [x,name] of [[lx,"L"],[rx,"R"]]){
   const t=node("text",{x,y:y(i)+3,"text-anchor":"middle"});t.textContent=name+(i+1);
   svg.append(node("circle",{cx:x,cy:y(i),r:11,class:"vertex"}),t);
  }
 }
}
const receipt=r=>"edges "+r.edges.length+" · matching "+r.count+" · unmatched "+r.unmatched;
function table(r){
 $("rows").replaceChildren();
 const left=[0,1,2,3].filter(i=>!r.matched.some(p=>p[0]===i)).map(i=>"L"+(i+1));
 const right=[0,1,2,3].filter(j=>!r.matched.some(p=>p[1]===j)).map(j=>"R"+(j+1));
 for(const [name,values] of [["Matching",r.matched.map(names)],["Unmatched L",left],
  ["Unmatched R",right]]){
  const tr=document.createElement("tr"),th=document.createElement("th");
  th.scope="row";th.textContent=name;
  const td=document.createElement("td");td.textContent=values.join(", ")||"None";
  tr.append(th,td);$("rows").append(tr);
 }
}
function sync(){
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)$("e-"+i+"-"+j).checked=edge(draft,i,j);
}
function refresh(message){
 const a=inspect(applied),d=inspect(draft);draw("graph",a);draw("draft-graph",d);
 table(a);text("applied-receipt",receipt(a));text("draft-receipt",receipt(d));
 $("apply").disabled=applied===draft;$("undo").disabled=!history.length;
 text("history",history.length);text("status",message);
}
for(let i=0;i<4;i++){
 const tr=document.createElement("tr"),th=document.createElement("th");
 th.scope="row";th.textContent="L"+(i+1);tr.append(th);
 for(let j=0;j<4;j++){
  const td=document.createElement("td"),input=document.createElement("input");
  input.type="checkbox";input.id="e-"+i+"-"+j;input.setAttribute("aria-label",names([i,j]));
  input.addEventListener("change",()=>{draft=toggle(draft,i,j);refresh("Edge changed");});
  td.append(input);tr.append(td);
 }
 $("edges").append(tr);
}
const labels=["Reroute study","Complete","Empty","One right vertex","Crossed pairs"];
presets.forEach((s,i)=>{
 const b=document.createElement("button");b.id="preset-"+i;b.textContent=labels[i];
 b.addEventListener("click",()=>{draft=s;sync();refresh("Preset drafted");});
 $("presets").append(b);
});
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft=applied;sync();refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied=initial;draft=initial;history=[];sync();refresh("Reset");
});
sync();refresh("Ready");
