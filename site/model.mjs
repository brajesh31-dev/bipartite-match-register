export const fromEdges=edges=>edges.reduce((m,[i,j])=>m|(1<<(4*i+j)),0);
export const initial=fromEdges([[0,0],[0,1],[1,0],[2,2],[3,3]]);
export const presets=[initial,65535,0,fromEdges([[0,0],[1,0],[2,0],[3,0]]),
 fromEdges([[0,3],[1,2],[2,1],[3,0]])];
export const valid=m=>Number.isInteger(m)&&m>=0&&m<=65535;
export const edge=(m,i,j)=>!!(m&(1<<(4*i+j)));
export function inspect(mask){
 if(!valid(mask))return null;
 const edges=[];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(edge(mask,i,j))edges.push([i,j]);
 let best=[];
 function search(i,used,chosen){
  if(i===4){if(chosen.length>best.length)best=chosen;return;}
  for(let j=0;j<4;j++){
   if(!edge(mask,i,j)||(used&(1<<j)))continue;
   search(i+1,used|(1<<j),[...chosen,[i,j]]);
  }
  search(i+1,used,chosen);
 }
 search(0,0,[]);
 return {edges,matched:best,count:best.length,unmatched:8-2*best.length};
}
export function toggle(mask,i,j){
 if(!valid(mask)||!Number.isInteger(i)||i<0||i>3||!Number.isInteger(j)||j<0||j>3)return null;
 return mask^(1<<(4*i+j));
}
export function commit(applied,draft,history){
 if(!valid(draft)||applied===draft)return {applied,history};
 return {applied:draft,history:[...history,applied].slice(-32)};
}
export function undo(applied,history){
 if(!history.length)return {applied,history};
 return {applied:history.at(-1),history:history.slice(0,-1)};
}
