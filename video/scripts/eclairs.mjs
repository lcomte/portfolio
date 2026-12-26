// Éclairs lumineux (WCAG 2.3.1), zone par zone : node scripts/eclairs.mjs <vidéo ou out/images/en-16x9/%04d.png> 96 54 [début] [fin]
// (64 80 en 4:5 ; temps en secondes). Limite : 3 par seconde. À passer sur les quatre versions après tout changement de mouvement.
// Une transition = au moins 25 % d'un champ de 10° (341×256 px pour 1024 px de large) a varié de ≥ 10 % de luminance dans le même sens
// depuis la transition précédente, côté sombre < 0,80. Échec si plus de 6 transitions (3 éclairs) dans une seconde glissante.
import {spawn} from 'child_process';
const [,,f,W0,H0,de='0',a='48']=process.argv,GW=+W0,GH=+H0,n=GW*GH*3,N=GW*GH;
const lin=Array.from({length:256},(_,i)=>{const c=i/255;return c<=.03928?c/12.92:((c+.055)/1.055)**2.4});
const ff=spawn('ffmpeg',['-v','error',...(f.includes('%')?['-framerate','60']:[]),'-ss',de,'-t',String(a-de),'-i',f,'-vf',`scale=${GW}:${GH}:flags=area`,'-r','60','-f','rawvideo','-pix_fmt','rgb24','-']);
const ww=Math.max(1,Math.round(GW*341/1024)),wh=Math.max(1,Math.round(ww*256/341)),A=ww*wh,Z=[];
for(let y=0;y+wh<=GH;y+=3)for(let x=0;x+ww<=GW;x+=3){const id=[];for(let r=0;r<wh;r++)for(let c=0;c<ww;c++)id.push((y+r)*GW+x+c);Z.push({x,y,id,mi:null,ma:null,s:0,tr:[]})}
let buf=Buffer.alloc(0),k=0;
const pas=b=>{const L=new Float32Array(N);for(let i=0;i<N;i++)L[i]=.2126*lin[b[i*3]]+.7152*lin[b[i*3+1]]+.0722*lin[b[i*3+2]];
 for(const z of Z){if(!z.mi){z.mi=Float32Array.from(z.id,i=>L[i]);z.ma=Float32Array.from(z.mi);continue}
  let u=0,d=0;for(let j=0;j<A;j++){const l=L[z.id[j]];if(l<z.mi[j])z.mi[j]=l;if(l>z.ma[j])z.ma[j]=l;if(l-z.mi[j]>=.1&&z.mi[j]<.8)u++;if(z.ma[j]-l>=.1&&l<.8)d++}
  const t=u>=A*.25&&z.s!==1?1:d>=A*.25&&z.s!==-1?-1:0;if(t){z.s=t;z.tr.push(k);for(let j=0;j<A;j++)z.mi[j]=z.ma[j]=L[z.id[j]]}}
 k++};
ff.stdout.on('data',d=>{buf=buf.length?Buffer.concat([buf,d]):d;let o=0;while(buf.length-o>=n){pas(buf.subarray(o,o+n));o+=n}buf=buf.subarray(o)});
ff.on('close',()=>{const S=[];for(let t=0;t<k;t+=6){let m=0,zz=null;for(const z of Z){let c=0;for(const x of z.tr)if(x>=t&&x<t+60)c++;if(c>m){m=c;zz=z}}S.push([t,m,zz])}
 const m=S.filter(x=>x[1]>6),pl=[];for(const x of m){const s=+de+x[0]/60;const p=pl[pl.length-1];if(p&&s-p.f<.25){p.f=s;p.m=Math.max(p.m,x[1])}else pl.push({d:s,f:s,m:x[1],z:x[2]})}
 if(process.env.DETAIL)for(const p of pl)console.log('   ',p.z.tr.filter(x=>+de*60+x>=p.d*60&&+de*60+x<p.f*60+60).map(x=>+de*60+x).join(' '));
 console.log(f.replace('/%04d.png','').split('/').pop(),'| max',Math.max(...S.map(x=>x[1]))/2,'éclairs/s (limite 3) |',pl.length?'À CORRIGER : '+pl.map(p=>`${p.d.toFixed(1)}→${(p.f+1).toFixed(1)} s (${p.m/2}/s, zone ${Math.round(p.z.x/GW*100)}%,${Math.round(p.z.y/GH*100)}%)`).join(' ; '):'CONFORME')});
