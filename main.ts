import * as fs from 'node:fs';
import * as path from 'node:path';
const L=80,K=40,f=Array.from({length:K},()=>new Float64Array(L)),b=Array.from({length:K},()=>new Float64Array(L)),pf=new Int32Array(L),pe=new Int32Array(L),lb=new Int8Array(L),fc=new Float64Array(L),ec=new Float64Array(L),P=new Float64Array(L+2),rf=new Float64Array(L*L),re=new Float64Array(L*L),cf=new Float64Array(L*L),ce=new Float64Array(L*L);
let pickV=1;
function sL(c:Int8Array,cl:number[],n:number){
pf[0]=0;pe[0]=0;for(let i=0;i<n;i++){pf[i+1]=pf[i]+(c[i]===1?1:0);pe[i+1]=pe[i]+(c[i]===2?1:0);}
const k=cl.length;for(let j=0;j<=k;j++)for(let i=0;i<=n;i++){f[j][i]=0;b[j][i]=0;}
f[0][0]=1;for(let i=1;i<=n;i++)if(pf[i]===pf[0])f[0][i]=1;
for(let j=1;j<=k;j++){
const len=cl[j-1];
for(let i=1;i<=n;i++){
let w=0;if(c[i-1]!==1)w+=f[j][i-1];
const s=i-len;if(s>=0&&(s===0||c[s-1]!==1)&&pe[i]===pe[s])w+=s===0?(j===1?f[0][0]:0):f[j-1][s-1];
f[j][i]=w;
}
}
b[k][n]=1;for(let i=n-1;i>=0;i--)if(pf[n]===pf[i])b[k][i]=1;
for(let j=k-1;j>=0;j--){
const len=cl[j];
for(let i=n-1;i>=0;i--){
let w=0;if(c[i]!==1)w+=b[j][i+1];
const e=i+len;if(e<=n&&(e===n||c[e]!==1)&&pe[e]===pe[i])w+=e===n?(j===k-1?b[k][n]:0):b[j+1][e+1];
b[j][i]=w;
}
}
if((k===0?pf[n]===pf[0]?1:0:f[k][n])===0)return-1;
let ch=0;
for(let i=0;i<n;i++){
if(c[i]!==0)continue;
let av=0;for(let j=0;j<=k;j++)av+=f[j][i]*b[j][i+1];
ec[i]=av;
if(av===0){c[i]=1;ch++;}else fc[i]=0;
}
for(let j=0;j<k;j++){
const len=cl[j];
P[0]=0;
for(let s=0;s<=n;s++){
let v=0;
if(s+len<=n){
const e=s+len;
if((s===0?j===0:(f[j][s-1]>0&&c[s-1]!==1))&&pe[e]===pe[s]&&(e===n?j===k-1:(b[j+1][e+1]>0&&c[e]!==1)))v=(s===0?1:f[j][s-1])*(e===n?1:b[j+1][e+1]);
}
P[s+1]=P[s]+v;
}
for(let i=0;i<n;i++){
if(c[i]!==0)continue;
const lo=i-len+1<0?0:i-len+1,hi=i<n-len?i:n-len;
if(hi>=lo)fc[i]+=P[hi+1]-P[lo];
}
}
for(let i=0;i<n;i++)if(c[i]===0&&fc[i]===0){c[i]=2;ch++;}
return ch;
}
function prop(g:Int8Array,w:number,h:number,lim:number,rc:number[][],cc:number[][],dr:Int8Array,dc:Int8Array,wk:{c:number}):string{
while(true){
let ch=false,act=false;
for(let y=0;y<h;y++){
if(!dr[y])continue;act=true;if(wk.c>=lim)return'budget';wk.c++;
for(let x=0;x<w;x++)lb[x]=g[y*w+x];
const res=sL(lb,rc[y],w);if(res===-1)return'contradiction';
if(res>0){ch=true;dr[y]=1;for(let x=0;x<w;x++){const v=lb[x];if(g[y*w+x]!==v){g[y*w+x]=v;dc[x]=1;}}}else dr[y]=0;
}
for(let x=0;x<w;x++){
if(!dc[x])continue;act=true;if(wk.c>=lim)return'budget';wk.c++;
for(let y=0;y<h;y++)lb[y]=g[y*w+x];
const res=sL(lb,cc[x],h);if(res===-1)return'contradiction';
if(res>0){ch=true;dc[x]=1;for(let y=0;y<h;y++){const v=lb[y];if(g[y*w+x]!==v){g[y*w+x]=v;dr[y]=1;}}}else dc[x]=0;
}
if(!act)break;
let u=0;for(let i=0;i<g.length;i++)if(g[i]===0)u++;if(u===0)return'solved';
if(!ch)break;
}
let u=0;for(let i=0;i<g.length;i++)if(g[i]===0)u++;
return u===0?'solved':'stuck';
}
function probe(g:Int8Array,w:number,h:number,lim:number,rc:number[][],cc:number[][],wk:{c:number}):string{
let dr=new Int8Array(h),dc=new Int8Array(w);dr.fill(1);dc.fill(1);
const st=prop(g,w,h,lim,rc,cc,dr,dc,wk);if(st!=='stuck')return st;
for(let mv=true;mv;){
mv=false;
for(let i=0;i<g.length;i++){
if(g[i]!==0)continue;
const y=(i/w)|0,x=i%w;
const a=new Int8Array(g);a[i]=1;dr=new Int8Array(h);dc=new Int8Array(w);dr[y]=1;dc[x]=1;
const sa=prop(a,w,h,lim,rc,cc,dr,dc,wk);
if(sa==='budget')return'budget';
if(sa==='solved'){g.set(a);return'solved';}
const b=new Int8Array(g);b[i]=2;dr=new Int8Array(h);dc=new Int8Array(w);dr[y]=1;dc[x]=1;
const sb=prop(b,w,h,lim,rc,cc,dr,dc,wk);
if(sb==='budget')return'budget';
if(sb==='solved'&&sa==='contradiction'){g.set(b);return'solved';}
if(sa==='contradiction'&&sb==='contradiction')return'contradiction';
if(sa==='contradiction'){g.set(b);mv=true;}
else if(sb==='contradiction'){g.set(a);mv=true;}
else{
let ch=false;
for(let j=0;j<g.length;j++)if(g[j]===0&&a[j]!==0&&a[j]===b[j]){g[j]=a[j];ch=true;}
if(ch){
mv=true;dr=new Int8Array(h);dc=new Int8Array(w);dr.fill(1);dc.fill(1);
const s2=prop(g,w,h,lim,rc,cc,dr,dc,wk);
if(s2!=='stuck')return s2;
}
}
if(wk.c>=lim)return'budget';
}
}
return'stuck';
}
function cntL(c:Int8Array,cl:number[],n:number):number{
pf[0]=0;pe[0]=0;for(let i=0;i<n;i++){pf[i+1]=pf[i]+(c[i]===1?1:0);pe[i+1]=pe[i]+(c[i]===2?1:0);}
const k=cl.length;
for(let j=0;j<=k;j++)for(let i=0;i<=n;i++)f[j][i]=0;
f[0][0]=1;for(let i=1;i<=n;i++)if(pf[i]===pf[0])f[0][i]=1;
for(let j=1;j<=k;j++){
const len=cl[j-1];
for(let i=1;i<=n;i++){
let w=0;if(c[i-1]!==1)w+=f[j][i-1];
const s=i-len;if(s>=0&&(s===0||c[s-1]!==1)&&pe[i]===pe[s])w+=s===0?(j===1?f[0][0]:0):f[j-1][s-1];
f[j][i]=w>65?65:w;
}
}
return k===0?(pf[n]===pf[0]?1:0):f[k][n];
}
function enumL(c:Int8Array,cl:number[],n:number):number[][]{
const out:number[][]=[],cur:number[]=[];
function rec(j:number,pos:number){
if(out.length>64)return;
const k=cl.length;
if(j===k){
const st=k===0?0:pos-1;
for(let i=st;i<n;i++)if(c[i]===1)return;
out.push(cur.slice());return;
}
const len=cl[j];
if(pos>0&&c[pos-1]===1)return;
for(let s=pos;s+len<=n;s++){
let ok=true;
for(let i=pos;i<s;i++)if(c[i]===1){ok=false;break;}
if(!ok)break;
for(let i=s;i<s+len;i++)if(c[i]===2){ok=false;break;}
if(!ok)continue;
cur.push(s);rec(j+1,s+len+1);cur.pop();
if(out.length>64)return;
}
}
rec(0,0);
return out;
}
function bc(g:Int8Array,w:number,h:number):number{
let mu=999;
for(let y=0;y<h;y++){
let u=0;for(let x=0;x<w;x++)if(g[y*w+x]===0)u++;
if(u>0&&u<mu){mu=u;for(let x=0;x<w;x++)if(g[y*w+x]===0)return y*w+x;}
}
for(let x=0;x<w;x++){
let u=0;for(let y=0;y<h;y++)if(g[y*w+x]===0)u++;
if(u>0&&u<mu){mu=u;for(let y=0;y<h;y++)if(g[y*w+x]===0)return y*w+x;}
}
return-1;
}
function dfs(g:Int8Array,w:number,h:number,lim:number,rc:number[][],cc:number[][],wk:{c:number}):string{
const dr=new Int8Array(h),dc=new Int8Array(w);dr.fill(1);dc.fill(1);
let st=probe(g,w,h,lim,rc,cc,wk);if(st!=='stuck')return st;
if(wk.c>=lim)return'budget';
let br=true,bi=-1,bn=0;
for(let y=0;y<h;y++){
let has=false;for(let x=0;x<w;x++)if(g[y*w+x]===0){has=true;break;}
if(!has)continue;
for(let x=0;x<w;x++)lb[x]=g[y*w+x];
const n=cntL(lb,rc[y],w);
if(n>=2&&n<=64&&n<bn){bn=n;br=true;bi=y;}
}
for(let x=0;x<w;x++){
let has=false;for(let y=0;y<h;y++)if(g[y*w+x]===0){has=true;break;}
if(!has)continue;
for(let y=0;y<h;y++)lb[y]=g[y*w+x];
const n=cntL(lb,cc[x],h);
if(n>=2&&n<=64&&n<bn){bn=n;br=false;bi=x;}
}
if(bi>=0){
const isRow=br,idx=bi;
const c=new Int8Array(isRow?w:h);
if(isRow)for(let x=0;x<w;x++)c[x]=g[idx*w+x];
else for(let y=0;y<h;y++)c[y]=g[y*w+idx];
const cl=isRow?rc[idx]:cc[idx],n=isRow?w:h;
const ps=enumL(c,cl,n);
for(const starts of ps){
if(wk.c>=lim)return'budget';
const g2=new Int8Array(g);
if(isRow){
const base=idx*w;
for(let x=0;x<w;x++)g2[base+x]=2;
for(let j=0;j<cl.length;j++){const s=starts[j],e=s+cl[j];for(let k=s;k<e;k++)g2[base+k]=1;}
}else{
for(let y=0;y<h;y++)g2[y*w+idx]=2;
for(let j=0;j<cl.length;j++){const s=starts[j],e=s+cl[j];for(let k=s;k<e;k++)g2[k*w+idx]=1;}
}
const r2=new Int8Array(h),c2=new Int8Array(w);
if(isRow)r2[idx]=1;else c2[idx]=1;
const st2=prop(g2,w,h,lim,rc,cc,r2,c2,wk);
if(st2==='contradiction')continue;
if(st2==='solved'){g.set(g2);return'solved';}
if(st2==='budget')return'budget';
const res=dfs(g2,w,h,lim,rc,cc,wk);if(res==='solved'){g.set(g2);return'solved';}
if(res==='budget')return'budget';
}
return'contradiction';
}
const c=bc(g,w,h);if(c===-1)return'solved';
for(const v of [1,2]){
const g2=new Int8Array(g);g2[c]=v;
const r2=new Int8Array(h),c2=new Int8Array(w);r2[(c/w)|0]=1;c2[c%w]=1;
const st2=prop(g2,w,h,lim,rc,cc,r2,c2,wk);
if(st2==='contradiction')continue;
if(st2==='solved'){g.set(g2);return'solved';}
if(st2==='budget')return'budget';
const res=dfs(g2,w,h,lim,rc,cc,wk);if(res==='solved'){g.set(g2);return'solved';}
if(res==='budget')return'budget';
}
return'contradiction';
}
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const d=fs.readdirSync(I).filter(x=>fs.statSync(path.join(I,x)).isDirectory());
const a:any[]=[];
for(const id of d){
const lines=fs.readFileSync(path.join(I,id,'puzzle.txt'),'utf8').trim().split('\n');
const [w,h]=lines[0].trim().split(/\s+/).map(Number);
const rc:number[][]=[];for(let i=0;i<h;i++){const l=lines[1+i].trim();rc.push(l==='0'||l===''?[]:l.split(/\s+/).map(Number));}
const cc:number[][]=[];for(let i=0;i<w;i++){const l=lines[1+h+i].trim();cc.push(l==='0'||l===''?[]:l.split(/\s+/).map(Number));}
a.push({id,w,h,rc,cc,sz:w*h});
}
a.sort((x,y)=>x.sz-y.sz||(x.id<y.id?-1:1));
const TW=1e6,wk={c:0};
let ts=0;
for(let i=0;i<a.length;i++){
const inst=a[i];
const lim=wk.c+(((TW-wk.c)/(a.length-i))|0)*2;
const g=new Int8Array(inst.sz);
const st=dfs(g,inst.w,inst.h,lim,inst.rc,inst.cc,wk);
if(st==='solved')ts++;
const od=path.join(O,inst.id);fs.mkdirSync(od,{recursive:true});
let out='';
for(let y=0;y<inst.h;y++){
let r='';for(let x=0;x<inst.w;x++)r+=g[y*inst.w+x]===1?'#':'.';
out+=r+'\n';
}
fs.writeFileSync(path.join(od,'solution.txt'),out);
console.log(`${inst.id} ${inst.w}x${inst.h} ${st} w=${wk.c} rem=${TW-wk.c}`);
}
console.log(`TOT w=${wk.c} i=${ts}/${a.length}`);
