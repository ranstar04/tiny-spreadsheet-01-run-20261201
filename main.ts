import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const er=v=>v&&v.e,D0={e:'#DIV/0!'},VL={e:'#VALUE!'},RF={e:'#REF!'},NQ={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CC={e:'#CIRC!'};
const K=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const t=[],ds=[];let m,i=0;K.lastIndex=0;while(K.lastIndex<s.length&&(m=K.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v;
const b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{const u=t[i++];
if(u[1])return['l',+u[1]];
if(u[2])return['l',u[2].slice(1,-1)];
if(u[3]){const z=u[3].replaceAll('$','').split(':'),p=at(z[0]),q=at(z[1]||z[0]),g=['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];ds.push(g);return g}
if(u[4]){const w=u[4].toUpperCase();if(!o('('))return{TRUE:['l',true],FALSE:['l',false]}[w]||['x',w];const a=[];for(i++;!o(')');o(',')&&i++)a.push(cm());i++;return['f',w,a]}
const z=cm();return i++,z};
const un=()=>o('-')||o('+')?['n',t[i++][5],un()]:pr();const pc=()=>{let a=un();for(;o('%');i++)a=['p',a];return a};
const cm=b(b(b(b(b(pc,['^']),['*','/']),['+','-']),['&']),'= <> < > <= >='.split(' '));
const r=cm();r.d=ds;return r}
function wb(text){
const C=[],Q=[];
for(const L of text.split('\n')){if(!L)continue;const p=L.split('\t'),s=p[1],[c,r]=at(p[0]),x={c,r,ref:p[0]};
if(s[0]==='='){x.a=P(s.slice(1));Q.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:s&&!isNaN(+s)?+s:s;
C[r*32+c]=x}
const dp=x=>{const S=new Set();for(const g of x.a.d)for(let r=g[2],c;r<=g[4];r++)for(c=g[1];c<=g[3];c++){const y=C[r*32+c];if(y&&y.a)S.add(y)}return[...S]},ci=new Set();
for(const f of Q){const sn=new Set(),st=dp(f);
while(st.length){const x=st.pop();if(x===f){ci.add(f);break}if(sn.has(x))continue;sn.add(x);for(const y of dp(x))st.push(y)}}
const NT=/^\s*([+-]?\d*\.?\d+)\s*(%?)\s*$/;
const tn=v=>typeof v==='number'?v:v===null?0:er(v)?v:typeof v==='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:VL)(NT.exec(v));
const tt=v=>typeof v==='string'?v:v===null?'':er(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const tb=v=>typeof v==='boolean'?v:er(v)?v:v===null?false:typeof v==='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??VL;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const z=v=>typeof v==='number'?0:typeof v==='string'?'':false;
const od=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);
const x=rk(a)-rk(b);if(x)return x<0?-1:1;if(rk(a)===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const fin=x=>Number.isFinite(x)?x:NU;
const wn=n=>{const v=tn(ev(n));return er(v)?v:Math.trunc(v)};
const rc=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:null;
const gv=(c,r)=>{const x=C[r*32+c];return!x?null:!x.a?x.v:ci.has(x)?CC:x.v===undefined?x.v=ev(x.a)??0:x.v};
const al=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(gv(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of al(q)){if(er(v))return v;if(typeof v==='number')o.push(v)}}else o.push(tn(ev(n)))}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||er(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const sd=(a,l)=>{const t=tt(ev(a[0]));if(er(t))return t;const n=a.length===2?wn(a[1]):1;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{const n=tn(ev(a[0]));const d=new Date(((n|0)-25569)*864e5);return k?k-1?d.getUTCDate():d.getUTCMonth()+1:d.getUTCFullYear()};
const ag=(a,g)=>{const x=nm(a);return er(x)?x:g(x)},sm=x=>x.reduce((s,y)=>s+y,0);const lu=a=>{const v=ev(a[0]);if(er(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return VL;return[v,q]};
const FN={SUM:a=>ag(a,x=>fin(sm(x))),AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):D0),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of al(q))n+=typeof v==='number';else{const v=ev(x);n+=typeof v==='number'||typeof v==='boolean'||(typeof v==='string'&&!er(tn(v)))}}return n},IF:a=>{const c=tb(ev(a[0]));return er(c)?c:c?ev(a[1]):ev(a[2])},VLOOKUP:a=>{const z=lu(a);if(er(z))return z;const v=z[0],q=z[1],c=wn(a[2]),p=a.length===4?tb(ev(a[3])):true;if(c<1)return VL;if(c>q[2]-q[0]+1)return RF;const k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:gv(q[0]+c-1,q[1]+k)},INDEX:a=>{const q=rc(a[0]);if(!q)return VL;let r=wn(a[1]);if(er(r))return r;let c=1;if(a.length===3)c=wn(a[2]);if(r<1||c<1)return VL;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return gv(q[0]+c-1,q[1]+r-1)},MATCH:a=>{const z=lu(a);if(er(z))return z;const v=z[0],q=z[1];let t=1;if(a.length===3)t=Math.sign(wn(a[2]));const k=lk(v,al(q),t);return k<0?NA:k+1},CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?al(q):[ev(n)]){const t=tt(v);if(er(t))return t;s+=t}}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{const t=tt(ev(a[0]));return er(t)?t:t.length},DATE:a=>{const y=wn(a[0]),m=wn(a[1]),d=wn(a[2]);if(y<1900||y>9999)return NU;return Date.UTC(y,m-1,d)/864e5+25569},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[1]===n[3]&&n[2]===n[4]?gv(n[1],n[2]):VL;
if(k==='x')return NQ;
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return er(x)?x:-x||0}
if(k==='p'){const x=tn(ev(n[1]));return er(x)?x:x/100}
if(k==='f'){const f=FN[n[1]];return f?f(n[2]):NQ}
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o==='&'){const s=tt(a);if(er(s))return s;const t=tt(b);return er(t)?t:s+t}
if(o.length>1||o==='='||o==='<'||o==='>'){if(er(a))return a;if(er(b))return b;const d=od(a,b);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
const x=tn(a);if(er(x))return x;const y=tn(b);if(er(y))return y;
if(o==='/')return y?fin(x/y):D0;
if(o==='^'){if(x===0&&y===0)return NU;if(x===0&&y<0)return D0;return fin(Math.pow(x,y))}
return fin({'+':x+y,'-':x-y,'*':x*y}[o])}
const fm=v=>er(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):''+v;
return Q.map(x=>x.ref+'\t'+fm(gv(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
