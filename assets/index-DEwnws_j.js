(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function e(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}function t(e,t,n=0){let r=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(n,0x55fdc781)|0;return r=Math.imul(r^r>>>13,0x4bf19f61),((r^=r>>>16)>>>0)/4294967296}function n(e,n,r=0){let i=Math.floor(e),a=Math.floor(n),o=e-i,s=n-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=t(i,a,r),d=t(i+1,a,r),f=t(i,a+1,r),p=t(i+1,a+1,r);return u+(d-u)*c+(f-u)*l+(u-d-f+p)*c*l}function r(e,t,r=4,i=0){let a=0,o=.5,s=0,c=1;for(let l=0;l<r;l++)a+=n(e*c,t*c,i+l*17)*o,s+=o,o*=.5,c*=2.03;return a/s}function i(e,t,r=5,i=0){let a=0,o=.5,s=0,c=1,l=1;for(let u=0;u<r;u++){let r=1-Math.abs(n(e*c,t*c,i+u*31)*2-1);r*=r,r*=l,l=Math.min(1,r*1.6),a+=r*o,s+=o,o*=.5,c*=2.1}return a/s}function a(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function o(e,t,n){return e<t?t:e>n?n:e}var s=[{id:`coastal`,cx:-2600,cz:3650,elevationM:4,lengthM:2e3,widthM:45,headingDeg:90,flatHalfLengthM:1250,flatHalfWidthM:330,flatMarginM:180,apronSide:1,labels:[`09`,`27`]},{id:`highBase`,cx:-12e3,cz:6750,elevationM:1670,lengthM:1400,widthM:40,headingDeg:90,flatHalfLengthM:860,flatHalfWidthM:230,flatMarginM:450,apronSide:-1,labels:[`09`,`27`]}];function c(e){let t=e*Math.PI/180;return[Math.sin(t),-Math.cos(t)]}function l(e,t,n,r){let[i,a]=c(e.headingDeg),o=t-e.cx,s=n-e.cz;r.u=o*i+s*a,r.v=o*-a+s*i}var u={x:-650,z:-2500};function d(e){let t=-150+(1-.75*a(3500,1500,Math.abs(e- -2e3)))*(380*(r(e/3200,.37,3,11)*2-1)+110*(n(e/650,.71,12)*2-1)),i=e-5200;return t+=.33*(i+Math.sqrt(i*i+256e4))*.5}var f={zStart:-17500,zEnd:4300,inlets:[{z:-6600,halfWidthM:140},{z:1250,halfWidthM:120}]};function p(e){return 3550+230*Math.sin(e/3700+.6)+90*(n(e/1300,.2,21)*2-1)}function m(e){if(e<f.zStart||e>f.zEnd)return 0;let t=240+130*n(e/1600,.9,22);t*=a(f.zEnd,f.zEnd-900,e)*a(f.zStart,f.zStart+600,e);for(let n of f.inlets){let r=Math.abs(e-n.z);r<n.halfWidthM+120&&(t*=a(n.halfWidthM,n.halfWidthM+120,r))}return t}var h=[{x:1350,z:-700,rx:950,rz:230,rot:0,top:3,hill:0,p:6,slope:.08},{x:950,z:-2900,rx:95,rz:270,rot:0,top:2.6,hill:0,p:5,slope:.08},{x:1550,z:-2900,rx:95,rz:270,rot:0,top:2.6,hill:0,p:5,slope:.08},{x:2150,z:-2900,rx:95,rz:270,rot:0,top:2.6,hill:0,p:5,slope:.08},{x:2700,z:-2900,rx:95,rz:250,rot:0,top:2.6,hill:0,p:5,slope:.08},{x:4100,z:6900,rx:650,rz:1700,rot:.35,top:2.4,hill:0,p:2,slope:.025},{x:9200,z:-10600,rx:950,rz:520,rot:.4,top:2.6,hill:70,p:2,slope:.025},{x:13600,z:4300,rx:750,rz:1250,rot:-.3,top:3,hill:240,p:2,slope:.03},{x:6200,z:-13300,rx:420,rz:300,rot:1.1,top:2.4,hill:25,p:2,slope:.025},{x:5600,z:9100,rx:480,rz:160,rot:-.55,top:2.2,hill:0,p:2,slope:.03},{x:6800,z:10100,rx:420,rz:150,rot:-.6,top:2.2,hill:0,p:2,slope:.03},{x:8e3,z:10900,rx:520,rz:170,rot:-.5,top:2.2,hill:0,p:2,slope:.03},{x:9400,z:11500,rx:450,rz:150,rot:-.35,top:2.2,hill:0,p:2,slope:.03},{x:10800,z:11900,rx:380,rz:140,rot:-.25,top:2.2,hill:0,p:2,slope:.03}],g={minX:-7200,maxX:4500,minZ:-13200,maxZ:4400},_={halfExtentM:17408,cellM:32,bayDepthM:5.5,shoreSlope:.05,beachSlope:.025,beachWidthM:140,plainBaseM:2.6,mountainPeakM:2650,mountainWidthM:2600},v=_,y=NaN,b=0,x=0,S=0,C=0,w={u:0,v:0};function T(e,t,n){let i=e-(x+Math.max(S,60)),o=1.2+(v.bayDepthM-1.2)*a(0,700,-n);return o+=(r(e/900,t/900,2,41)-.5)*3,i>0&&(o+=30*a(0,1500,i)+190*a(1500,15e3,i)),-Math.max(.8,o)}function E(e,t,n){let o=v.plainBaseM+n*9e-4+r(e/1700,t/1700,3,51)*3.2,s=a(3200,8500,n);s>0&&(o+=s*(30+300*r(e/2600,t/2600,4,61)));let c=(n-C)/v.mountainWidthM;if(c>-2.6){let n=Math.exp(-c*c)+a(0,1.8,c)*.35;n>.002&&(o+=v.mountainPeakM*n*(.4+.6*i(e/3600,t/3600,5,71)))}return o}function D(e,t){let n=-1e9;for(let i of h){let a=Math.max(i.rx,i.rz)+250,o=e-i.x,s=t-i.z;if(o*o+s*s>a*a)continue;let c=Math.cos(i.rot),l=Math.sin(i.rot),u=(o*c-s*l)/i.rx,d=(o*l+s*c)/i.rz,f=(Math.abs(u)**+i.p+Math.abs(d)**+i.p)**(1/i.p),p=i.p<=2?(r(e/300,t/300,2,81)-.5)*.25:0,m=(1-f+p)*Math.min(i.rx,i.rz),h=m>=0?Math.min(i.top,.3+m*i.slope):.3+m*v.shoreSlope;i.hill>0&&f<1&&(h+=i.hill*(1-f)**1.6*(.6+.8*r(e/500,t/500,3,91))),h>n&&(n=h)}return n}function O(e,t){{let e=t;e!==y&&(y=e,b=d(e),x=p(e),S=m(e),C=function(e){return 11800+(r(e/6e3,4.2,3,31)-.5)*3200}(e))}let n=b-e,i;if(i=n>=0?Math.min(E(e,t,n),function(e){let t=v.beachWidthM;return e<t?.3+e*v.beachSlope:.3+t*v.beachSlope+(e-t)*.4}(n)):Math.max(T(e,t,n),.3+n*v.shoreSlope),S>0){let t=S-Math.abs(e-x),n=e>x?v.beachSlope:.06,r=t>=0?Math.min(2.6+1.2*a(.9,.4,t/S)*(e>x),.3+t*n):.3+t*v.shoreSlope;r>i&&(i=r)}if(e>b-300){let n=D(e,t);n>i&&(i=n)}for(let n of s){l(n,e,t,w);let r=Math.abs(w.u)-n.flatHalfLengthM,o=Math.abs(w.v)-n.flatHalfWidthM,s=Math.hypot(Math.max(r,0),Math.max(o,0));if(s<n.flatMarginM){let e=a(n.flatMarginM,0,s);i+=(n.elevationM-i)*e}}return i}var k=Math.round(v.halfExtentM*2/v.cellM)+1,A=null;function j(){let e=new Float32Array(k*k),t=-v.halfExtentM;for(let n=0;n<k;n++){let r=t+n*v.cellM,i=n*k;for(let n=0;n<k;n++)e[i+n]=O(t+n*v.cellM,r)}return e}function M(){return A||=j(),{data:A,n:k,cellM:v.cellM,originM:-v.halfExtentM}}function N(e,t){let n=A??=j(),r=(e+v.halfExtentM)/v.cellM,i=(t+v.halfExtentM)/v.cellM;if(r<0||i<0||r>=k-1||i>=k-1)return O(e,t);let a=r|0,o=i|0,s=r-a,c=i-o,l=o*k+a,u=n[l],d=n[l+1],f=n[l+k],p=n[l+k+1];return u+(d-u)*s+(f-u)*c+(u-d-f+p)*s*c}function ee(e,t,n){let r=v.cellM,i=(N(e+r,t)-N(e-r,t))/(2*r),a=(N(e,t+r)-N(e,t-r))/(2*r),o=Math.sqrt(i*i+1+a*a);n.x=-i/o,n.y=1/o,n.z=-a/o}var P={glass:0,condo:1,stucco:2,garage:3,deco:4,plain:5},F={helipad:1},te={points:[[-6300,-250],[-5300,-600],[-4400,-430],[-3500,-820],[-2700,-1010],[-1900,-1140],[-1e3,-1175],[400,-1160]],widthM:36},ne={x:7500,z:0,r:3500},re={x:-2750,halfWidthM:22,z0:-12800,z1:2950},ie={u:0,v:0};function ae(e,t){let n=1e9,r=te.points;for(let i=0;i<r.length-1;i++){let[a,s]=r[i],[c,l]=r[i+1],u=c-a,d=l-s,f=o(((e-a)*u+(t-s)*d)/(u*u+d*d),0,1),p=Math.hypot(e-a-u*f,t-s-d*f);p<n&&(n=p)}return n}function I(e,t,n){for(let r of s)if(l(r,e,t,ie),Math.abs(ie.u)<r.flatHalfLengthM+n&&Math.abs(ie.v)<r.flatHalfWidthM+n)return!0;return!1}function oe(e,t,n){return Math.abs(e-re.x)<re.halfWidthM+n&&t>re.z0&&t<re.z1||ae(e,t)<te.widthM/2+n?!1:!I(e,t,120+n)}function se(e,t,n,r,i=2.3){let a=(e+n)/2,o=(t+r)/2;return oe(a,o,Math.max(n-e,r-t)/2+8)?N(e,t)>i&&N(n,t)>i&&N(e,r)>i&&N(n,r)>i&&N(a,o)>i:!1}function ce(e,t,n,r){return Math.min(N(e,t),N(n,t),N(e,r),N(n,r))}function le(e,t){return e[Math.floor(t()*e.length)%e.length]}var ue={house:[0xf6f0e2,0xefe1c7,0xf2d8c2,0xe4eee8,0xfbf5e8,0xf7e7d4,0xe8e2d6,0xf3e3b3,0xe7d0c0,0xdde6ee,0xf0c9a8],barn:[0x9a3b2f,9211794,0xb7a58a,8210995]},de={x0:-4350,z0:-6900,pitch:1100},fe={minX:-7100,minZ:-12700,maxZ:2900},pe=8,me={local:5,arterial:9,rural:4};function he(e,t){return o(o(1.3-Math.hypot(e-u.x,(t-u.z)*.85)/7200,0,1)*(.55+.9*r(e/1900,t/1900,3,31)),0,1)}var ge=class{w;h;cells;constructor(){this.w=Math.ceil((g.maxX-g.minX)/pe),this.h=Math.ceil((g.maxZ-g.minZ)/pe),this.cells=new Uint8Array(this.w*this.h)}idx(e,t){let n=Math.floor((e-g.minX)/pe),r=Math.floor((t-g.minZ)/pe);return n<0||r<0||n>=this.w||r>=this.h?-1:r*this.w+n}free(e,t){let n=this.idx(e,t);return n>=0&&this.cells[n]===0}disc(e,t,n){for(let r=-n;r<=n;r+=pe*.5)for(let i=-n;i<=n;i+=pe*.5){if(i*i+r*r>n*n)continue;let a=this.idx(e+i,t+r);a>=0&&(this.cells[a]=1)}}segment(e,t,n,r,i){let a=Math.hypot(n-e,r-t),o=Math.max(1,Math.ceil(a/(pe*.5)));for(let a=0;a<=o;a++){let s=a/o;this.disc(e+(n-e)*s,t+(r-t)*s,i)}}};function _e(e,t,n,r){let i=1;for(;i<t.length-1&&t[i]<n;)i++;let[a,s]=e[i-1],[c,l]=e[i],u=t[i]-t[i-1]||1,d=o((n-t[i-1])/u,0,1);r.x=a+(c-a)*d,r.z=s+(l-s)*d,r.tx=(c-a)/u,r.tz=(l-s)/u}function ve(e){let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));return t}function ye(e,t){let n=new ge,r={x:0,z:0,tx:1,tz:0},i=(e,t,n)=>{if(e<fe.minX||t<fe.minZ||t>fe.maxZ||function(e,t){return t>-6900&&t<300&&e>-4340||t>330&&t<2850&&e>-3700}(e,t)||e>d(t)-60)return!1;let r=N(e,t);return r>2&&r<n},a=(t,r,i=0)=>{if(r.length<2)return;e.roads.push({kind:t,points:r,bulbM:i});let a=me[t]+3;for(let e=1;e<r.length;e++)n.segment(r[e-1][0],r[e-1][1],r[e][0],r[e][1],a);if(i>0){let[e,t]=r[r.length-1];n.disc(e,t,i+3)}},s=(e,t,n=90)=>{let r=[];for(let o of t)i(o[0],o[1],n)&&oe(o[0],o[1],6)?r.push(o):(r.length>1&&a(e,r),r=[]);r.length>1&&a(e,r)},c=(r,i,a)=>{if(!n.free(r,i))return;let o=N(r,i);o<1.5||e.trees.push({x:r,y:o,z:i,s:a,rot:t()*6.28})},l=(r,a,o,s,c,l,u)=>{let d=Math.cos(c),f=Math.sin(c),p=o/2,m=s/2,h=1/0;for(let[e,t]of[[0,0],[p,m],[-p,m],[p,-m],[-p,-m]]){let o=r+e*d+t*f,s=a-e*f+t*d;if(!n.free(o,s)||!i(o,s,70))return!1;h=Math.min(h,N(o,s))}if(h<2.2||!oe(r,a,Math.max(o,s)/2+8))return!1;let g=4.8+t()*(t()<.3?5:2.5);return e.houses.push({x:r,z:a,sx:o,sz:s,y:h-1,sy:g+1,rot:c,color:u??le(ue.house,t),core:l}),n.disc(r,a,Math.max(o,s)*.55+2),!0},f=(n,r,i,a,o,s,l,u,d)=>{if(t()<.12+.3*u){let c=l/2+5;e.pools.push({x:n+i*c+o*(t()-.5)*6,z:r+a*c+s*(t()-.5)*6,w:4+t()*3,d:3+t()*2,rot:d})}let f=t()<.75?1+Math.floor(t()*2.2):0;for(let e=0;e<f;e++){let e=l/2+9+t()*8,u=(t()-.5)*22;c(n+i*e+o*u,r+a*e+s*u,.7+t()*.6)}if(t()<.07*u){let i=n+o*9,a=r+s*9;e.palms.push({x:i,y:N(i,a),z:a,s:.7+t()*.4,rot:t()*6.28})}},p=(e,n,i,a=14,s=20)=>{let c=ve(e),d=c[c.length-1],p=o(1.25-Math.hypot(e[0][0]-u.x,e[0][1]-u.z)/6e3,.08,.6),m=a;for(;m<d-10;){_e(e,c,m,r);let{x:a,z:o,tx:u,tz:d}=r,h=Math.atan2(-d,u);for(let e of i){if(t()<.08)continue;let r=11+t()*7,i=10+t()*6,c=s+(t()-.5)*3,m=-d*e,g=u*e,_=a+m*c,v=o+g*c;l(_,v,r,i,h,t()<p)&&f(_,v,m,g,u,d,i,n,h)}m+=24+t()*10-n*4}},m=(e,n,r,i,a)=>{let o=i+19,s=Math.floor(2*Math.PI*o/26);for(let i=0;i<s;i++){let c=i/s*Math.PI*2,u=Math.abs(c-r)%(Math.PI*2);if(u>Math.PI&&(u=Math.PI*2-u),u<.7)continue;let d=Math.cos(c),p=Math.sin(c),m=e+d*o,h=n+p*o,g=Math.atan2(-d,-p),_=10+t()*5;l(m,h,11+t()*5,_,g,t()<.3)&&f(m,h,d,p,-p,d,_,a,g)}},h=[];for(let e=de.x0;e>fe.minX;e-=de.pitch)h.push(e);for(let e=de.x0+de.pitch;e<600;e+=de.pitch)h.push(e);let g=[];for(let e=de.z0;e>fe.minZ;e-=de.pitch)g.push(e);for(let e=de.z0+de.pitch;e<fe.maxZ;e+=de.pitch)g.push(e);let _=e=>{let t=[],n=null;for(let r of e){let e=he(r[0],r[1])>.16?`arterial`:`rural`;n&&e!==n?(t.push(r),s(n,t),t=[r]):t.push(r),n=e}n&&t.length>1&&s(n,t)};for(let e of h){let t=[];for(let n=fe.minZ;n<=fe.maxZ;n+=50)t.push([e,n]);_(t)}for(let e of g){let t=[];for(let n=fe.minX;n<=600;n+=50)t.push([n,e]);_(t)}let v=[];for(let e=-Math.ceil((de.x0-fe.minX)/de.pitch);de.x0+e*de.pitch<600;e++)for(let t=-Math.ceil((de.z0-fe.minZ)/de.pitch);de.z0+t*de.pitch<fe.maxZ;t++)v.push([de.x0+e*de.pitch,de.z0+t*de.pitch]);for(let[e,n]of v){let r=e+de.pitch,i=n+de.pitch,a=(e+r)/2,o=(n+i)/2,s=he(a,o),c=a>-6700&&a<-5100&&o>-9900&&o<-8100,l=t();c?C(e,n,r,i):s>.6?l<.75?y(e,n,r,i,s):b(e,n,r,i,s):s>.32?l<.62?b(e,n,r,i,s):l<.84?y(e,n,r,i,s):S(e,n,r,i):s>.15&&l<.45?b(e,n,r,i,s):w(e,n,r,i)}function y(n,r,i,a,o){let c=t()<.5,l=(c?r:n)+14,u=(c?a:i)-14,d=(c?n:r)+14,f=(c?i:a)-14,m=(e,t)=>c?[t,e]:[e,t];for(let e=d+260+t()*140;e<f-120;e+=260+t()*180){let t=[];for(let n=l-14;n<=u+14;n+=50)t.push(m(n,e));s(`local`,t,70)}let h=[];for(let n=l+45+t()*30;n<u-40;n+=95+t()*45){let t=[];for(let e=d-14;e<=f+14;e+=50)t.push(m(n,e));let r=e.roads.length;s(`local`,t,70);for(let t=r;t<e.roads.length;t++)h.push(e.roads[t].points)}t()<.5&&x(n+200+t()*(i-n-400),r+200+t()*(a-r-400),50+t()*40,40+t()*30);for(let e of h)p(e,o,[-1,1])}function b(o,l,u,d,f){let h=(o+u)/2+(t()-.5)*140,g=(l+d)/2+(t()-.5)*140;if(!i(h,g,70)){w(o,l,u,d);return}let _=230+t()*110,v=1+(t()-.5)*.4,y=t()*6.28,b=t()*6.28,S=e=>_*(1+.13*Math.sin(2*e+y)+.07*Math.sin(3*e+b)),C=e=>[h+Math.cos(e)*S(e)*v,g+Math.sin(e)*S(e)/v];if(t()<.55){let r=_*(.32+t()*.12)*v,i=_*(.3+t()*.12)/v;e.ellipses.push({kind:`water`,x:h,z:g,rx:r,rz:i,rot:t()*.6}),n.disc(h,g,Math.max(r,i)+6)}else x(h,g,_*.3,_*.25);let T=[];for(let e=0;e<=56;e++)T.push(C(e/56*Math.PI*2));let E=e.roads.length;s(`local`,T,70);let D=e.roads.slice(E).map(e=>e.points),O=[0,1,2,3].sort(()=>t()-.5).slice(0,2),k=[];for(let e of O){let n=[0,Math.PI/2,Math.PI,-Math.PI/2][e]+(t()-.5)*.5;k.push(n);let[r,i]=C(n),a=[],c=e===0?u:e===2?o:r,f=e===1?d:e===3?l:i,p=Math.hypot(c-r,f-i),m=Math.max(2,Math.ceil(p/50));for(let e=0;e<=m;e++)a.push([r+(c-r)*e/m,i+(f-i)*e/m]);s(`local`,a,70)}let A=5+Math.floor(t()*4),j=[];for(let e=0;e<A;e++){let n=e/A*Math.PI*2+t()*.5;if(k.some(e=>Math.abs(Math.atan2(Math.sin(n-e),Math.cos(n-e)))<.45))continue;let[r,s]=C(n),c=Math.cos(n),f=Math.sin(n),p=Math.min(c>0?(u-40-r)/c:c<0?(o+40-r)/c:1e9,f>0?(d-40-s)/f:f<0?(l+40-s)/f:1e9),m=Math.min(p-30,150+t()*110);if(m<80)continue;let h=(t()-.5)*m*.5,g=[];for(let e=0;e<=6;e++){let t=e/6,n=h*Math.sin(Math.PI*t)*.5+h*t*.5;g.push([r+c*m*t-f*n,s+f*m*t+c*n])}if(!g.every(e=>i(e[0],e[1],70)&&oe(e[0],e[1],6)))continue;let _=13+t()*4;a(`local`,g,_);let[v,y]=g[6],[b,x]=g[5];j.push({pts:g,bulb:_,inAngle:Math.atan2(x-y,b-v)})}for(let e of D)p(e,f,[-1,1]);for(let e of j)p(e.pts,f,[-1,1],30),m(e.pts[6][0],e.pts[6][1],e.inAngle,e.bulb,f);if(f>.45&&t()<.6){let e=h+(h>(o+u)/2?-1:1)*360,r=g+(g>(l+d)/2?-1:1)*360,s=[],c=70+t()*30;for(let t=0;t<=24;t++)s.push([e+Math.cos(t/24*6.283)*c,r+Math.sin(t/24*6.283)*c]);s.every(e=>n.free(e[0],e[1])&&i(e[0],e[1],70))&&(a(`local`,s),p(s,f,[-1,1],6,19))}let M=ve(T);for(let e=0;e<M[M.length-1];e+=30+t()*30){_e(T,M,e,r);let n=t()<.5?-1:1;c(r.x-r.tz*n*9,r.z+r.tx*n*9,.6+t()*.5)}}function x(r,a,o,s){if(!i(r,a,70))return;e.ellipses.push({kind:`park`,x:r,z:a,rx:o,rz:s,rot:t()*3});let l=Math.round(o*s/500);for(let e=0;e<l;e++){let e=t()*6.283,n=Math.sqrt(t())*.9;c(r+Math.cos(e)*o*n,a+Math.sin(e)*s*n,.8+t()*.6)}n.disc(r,a,Math.min(o,s))}function S(n,r,a,o){let s=(n+a)/2,c=(r+o)/2;x(s,c,300+t()*120,260+t()*120),t()<.6&&i(s,c,70)&&e.ellipses.push({kind:`water`,x:s+(t()-.5)*160,z:c+(t()-.5)*160,rx:70+t()*60,rz:50+t()*50,rot:t()*3})}function C(r,i,a,o){let l=(r+a)/2,u=(i+o)/2;for(let s=0;s<6;s++){let s=r+160+t()*(a-r-320),c=i+160+t()*(o-i-320),l=t()*3.14;e.ellipses.push({kind:`golf`,x:s,z:c,rx:160+t()*90,rz:28+t()*14,rot:l}),t()<.7&&e.ellipses.push({kind:`sand`,x:s+Math.cos(l)*120,z:c-Math.sin(l)*120,rx:9,rz:6,rot:l}),n.disc(s,c,40)}for(let s=0;s<3;s++){let s=r+200+t()*(a-r-400),c=i+200+t()*(o-i-400);e.ellipses.push({kind:`water`,x:s,z:c,rx:50+t()*50,rz:35+t()*30,rot:t()*3}),n.disc(s,c,60)}for(let e=0;e<160;e++)c(r+60+t()*(a-r-120),i+60+t()*(o-i-120),.8+t()*.6);let d=[];for(let e=0;e<=40;e++){let t=e/40*Math.PI*2;d.push([l+Math.cos(t)*470,u+Math.sin(t)*470])}let f=e.roads.length;s(`local`,d,70);for(let t of e.roads.slice(f))p(t.points,.7,[-1],14,22)}function w(e,n,r,i){for(let r=0;r<2;r++)for(let i=80+t()*200;i<de.pitch-80;i+=200+t()*260){if(t()<.4)continue;let a=t()<.5?1:-1,o=r===0?e+a*40:e+i,s=r===0?n+i:n+a*40,u=r===0?Math.PI/2:0;if(!l(o,s,14+t()*4,11+t()*3,u,t()<.25))continue;let d=r===0?o+a*38:o+(t()-.5)*30,f=r===0?s+(t()-.5)*30:s+a*38;l(d,f,24+t()*10,14+t()*4,u,!1,le(ue.barn,t));for(let e=0;e<4+t()*4;e++)c(o+(t()-.5)*70,s+(t()-.5)*70,.9+t()*.6)}}}var be={glass:[3828366,4163472,5211760,9073752,0xaab8c2,3031638,9418444,3109990,5930918,0xc2ccd2],condo:[0xf6f5f0,0xf2ede2,0xebe4d4,0xfbfbfb,0xe8edf0,0xdcd6ca,0xf3efe6],pastel:[0xf2c0c4,0xb4ded0,0xfbe0a4,0xc6d6f1,0xf6f2e6,0xf5cca6,0xd8c7ee,0xf3f1ea,0xe9f1f0,0xf9d9e3,0xe8d4a8,0xf4a28c],deco:[0xf7b7c4,9427147,0xffe29a,0xb9d3f7,0xf6a58d,0xd2c0f2,0xa8e6cf,0xfdf3e0],podium:[0xd9d4c8,0xcfcac0,0xe4e0d6,0xc4bfb5],house:ue.house,container:[0xb5452f,3104650,2914891,0xd4a234,9146260,0xc96a2a,8010603,0xe2e2e2]},xe={core:.66,bayfront:.42,beach:.18,ring:.5},L={z0:-3420,z1:-2620,widthM:190},Se={x:-1750,z:-3700,rx:115,rz:90},Ce=null;function we(){return Ce||=R()}function R(){let t={towers:[],midrise:[],houses:[],boxes:[],solidBoxes:[],cranes:[],palms:[],trees:[],boats:[],pools:[],paint:[],roads:[],ellipses:[],river:te},n=e(20261219),r=(e,n,r,i,a)=>t.paint.push({kind:e,x0:n,z0:r,x1:i,z1:a}),i=(e,t,n,r,i,a,o,s,c=0)=>{let l={x:(t+r)/2,z:(n+i)/2,sx:r-t,sz:i-n,y:ce(t,n,r,i)-1.5,sy:a+1.5,rot:0,color:o,style:s,flags:c};return e.push(l),l},a=(e,t,n,r,i,a,o,s=0)=>{let c={x:t.x,z:t.z,sx:t.sx*n,sz:t.sz*r,y:t.y+t.sy-.5,sy:i+.5,rot:0,color:a,style:o,flags:s};return e.push(c),c},s=(e,r)=>{for(let i=0;i<r;i++){let r=2.5+n()*4;t.boxes.push({x:e.x+(n()-.5)*e.sx*.55,z:e.z+(n()-.5)*e.sz*.55,y:e.y+e.sy,sx:r,sz:r*(.7+n()*.6),sy:1.4+n()*2.2,rot:0,color:le([0xb9bcbf,0xa9adb1,0xd0d2d4],n)})}},c=(e,r,i,a,o)=>{let s=e-i/2,c=r-a/2;if(!se(s,c,s+i,c+a,2.2))return!1;let l=5+n()*3.5;return t.houses.push({x:e,z:r,sx:i,sz:a,y:ce(s,c,s+i,c+a)-1,sy:l+1,rot:0,color:le(be.house,n),core:o}),!0},l=(e,r,o,c,l,u,d)=>{let f=o-e,p=c-r,m=f*(.6+n()*.35),h=p*(.6+n()*.35),g=e+(f-m)*n(),_=r+(p-h)*n();if(!se(g,_,g+m,_+h))return;let v=l+(u-l)*n()**1.5,y=d??(v>20&&n()<.3?P.condo:P.stucco),b=y===P.condo?le(be.condo,n):y===P.deco?le(be.deco,n):le(be.pastel,n),x=i(t.midrise,g,_,g+m,_+h,v,b,y);y===P.deco?(t.midrise.push({x:g+m-.6,z:x.z,sx:1.6,sz:Math.min(5,h*.2),y:x.y,sy:x.sy+4+n()*4,rot:0,color:0xfbfaf6,style:P.plain}),n()<.5&&a(t.midrise,x,.7,.6,3.2,0xfbfaf6,P.deco)):n()<.25&&v>14?a(t.midrise,x,.65+n()*.2,.65+n()*.2,3.4+n()*3.4,b,y):n()<.5&&s(x,1+Math.floor(n()*2))},f=(e,r,o,c,l,u)=>{if(!se(e,r,o,c))return;let d=n()<xe[u],f=d?P.glass:P.condo,p=le(d?be.glass:be.condo,n),m=o-e,h=c-r,g;if(n()<.5&&m>32&&h>32){i(t.midrise,e,r,o,c,10+n()*14,le(be.podium,n),n()<.6?P.garage:P.stucco);let a=m*(.55+n()*.25),s=h*(.55+n()*.25);e+=(m-a)*n(),r+=(h-s)*n(),o=e+a,c=r+s,m=a,h=s}else if(!d&&n()<.5){if(m>h){let e=h*.6;r+=(h-e)/2,c=r+e}else{let t=m*.6;e+=(m-t)/2,o=e+t}}if(l>130&&n()<.5){let s=i(t.towers,e,r,o,c,l*.62,p,f),u=.72+n()*.1,d=a(t.towers,s,u,u,l*.23,p,f);g=a(t.towers,d,.7,.7,l*.15,p,f)}else g=i(t.towers,e,r,o,c,l,p,f);let _=n();if(l>190&&_<.4){let e=a(t.towers,g,.6,.6,10+n()*14,d?0xdfe6ea:p,P.plain);a(t.towers,e,.08,.08,18+n()*30,0xd9dcdf,P.plain)}else l>90&&_<.65?g.flags=F.helipad:_<.85?(a(t.towers,g,.45,.4,4+n()*3,0xc9cbcd,P.plain),s(g,2)):s(g,3)},g=(e,r,i)=>{let a=N(e,r);a>1.5&&t.trees.push({x:e,y:a,z:r,s:i,rot:n()*6.28})},_=(e,r,i,a,o)=>{for(let s=0;s<o;s++){let o=e+n()*(i-e),s=r+n()*(a-r);n()<.4?t.palms.push({x:o,y:N(o,s),z:s,s:.8+n()*.4,rot:n()*6.28}):g(o,s,.7+n()*.6)}};r(`highway`,re.x-re.halfWidthM,re.z0,re.x+re.halfWidthM,re.z1);for(let e=0;e<18;e++){let n=(e+.5)/18*Math.PI*2,r=Math.cos(n),i=Math.sin(n),a=Se.x+r*Se.rx,o=Se.z+i*Se.rz,s=-i*Se.rx,c=r*Se.rz,l=2*Math.PI/18*Math.hypot(s,c)+3,u=N(a,o)-1.5;t.midrise.push({x:a,z:o,y:u,sx:l,sz:32,sy:26,rot:Math.atan2(-c,s),color:0xeeeeec,style:P.plain})}t.ellipses.push({kind:`park`,x:Se.x,z:Se.z,rx:Se.rx-14,rz:Se.rz-14,rot:0});let v=(e,t)=>Math.hypot((e-Se.x)/(Se.rx+90),(t-Se.z)/(Se.rz+90))<1,y=-3950;for(let e=y;e<250;e+=130)for(let t=-2450;t<600;t+=130){let i=t+65,a=e+65,s=d(a);if(i>s-40)continue;let c=a>-1150;if(c&&t<-1600)continue;if(v(i,a)){r(`plaza`,t+11,e+11,t+130-11,e+130-11);continue}if(a>L.z0&&a<L.z1&&i>s-L.widthM){r(`park`,t+11,e+11,s-30,e+130-11),_(t+22,e+22,s-50,e+130-22,14);continue}r(`urban`,t+11,e+11,t+130-11,e+130-11);let p=i-u.x,m=a-u.z,h=c?.8*Math.exp(-((i-(s-350))**2)/49e4):Math.exp(-(p*p+m*m)/1322500),g=o(1-(s-i)/600,0,1),y=c||g>.5?`bayfront`:`core`;if(n()<.05)r(`park`,t+11+2,e+11+2,t+130-11-2,e+130-11-2),_(t+22,e+22,t+130-22,e+130-22,8);else if(h>.55&&n()<.18)f(t+11+4,e+11+4,t+130-11-4,e+130-11-4,170+150*h*(.6+.4*n()),y);else for(let i=0;i<2;i++)for(let a=0;a<2;a++){let o=t+11+i*54,s=e+11+a*54,c=n();if(c<.12+.6*h+.25*g){let e=54*(.62+n()*.32),t=54*(.62+n()*.32),r=o+(54-e)*n(),i=s+(54-t)*n(),a=40+260*(h*(.4+.6*n()))**1.2+70*g*n();f(r,i,r+e,i+t,Math.min(a,320),y)}else c<.92?l(o,s,o+54,s+54,10,26+26*h):r(`parking`,o+3,s+3,o+54-3,s+54-3)}}for(let e=-3900;e<200;e+=18){let r=d(e)-58-n()*10,i=N(r,e);i>1.5&&ae(r,e)>30&&t.palms.push({x:r,y:i,z:e,s:.85+n()*.4,rot:n()*6.28})}for(let e=-6900;e<300;e+=150)for(let t=-4350;t<600;t+=150){let i=t+75,a=e+75;if(i>d(a)-60||a>y&&a<250&&i>(a>-1150?-1600:-2450)||v(i,a))continue;let s=Math.hypot(i-u.x,a-u.z);if(r(`urban`,t+9,e+9,t+150-9,e+150-9),n()<.07){r(`park`,t+12,e+12,t+150-12,e+150-12),_(t+20,e+20,t+150-20,e+150-20,10);continue}let p=o((s-2600)/2200,0,1);for(let i=0;i<2;i++)for(let a=0;a<2;a++){let o=t+9+i*66,u=e+9+a*66,d=n();if(d<.1)r(`parking`,o+3,u+3,o+66-3,u+66-3);else if(d<.1+.45*p){for(let[e,t]of[[o+18.48,u+18.48],[o+66*.72,u+18.48],[o+18.48,u+66*.72],[o+66*.72,u+66*.72]])n()<.8&&c(e,t,12+n()*5,11+n()*5,n()<.4);n()<.7&&g(o+66*(.3+n()*.4),u+66*(.3+n()*.4),.7+n()*.5)}else n()<.035&&s<3500?f(o+6,u+6,o+66-6,u+66-6,55+n()*70,`ring`):l(o,u,o+66,u+66,8,14+26*Math.exp(-s/2300))}n()<.5&&g(t+9+n()*132,e+6,.6+n()*.4)}for(let e=420;e<2700;e+=170){let i=d(e),a=-3700,o=i+40;r(`water`,a,e-10,o,e+10),r(`asphalt`,a,e+78,i-90,e+92);for(let r of[e+27,e-27-6])if(!(r<330||r>2850))for(let a=-3680;a<i-110;a+=32){let i=13+n()*5,o=13+n()*4;if(c(a,r,i,o,n()<.35)){if(n()<.55&&t.pools.push({x:a+(n()-.5)*8,z:r+(r>e?11:-11),w:4+n()*3,d:3+n()*2,rot:0}),n()<.45){let i=a+(n()-.5)*22,o=r+(r>e?1:-1)*(14+n()*4);t.trees.push({x:i,y:N(i,o),z:o,s:.6+n()*.5,rot:n()*6.28})}if(n()<.4){let i=r>e?e+4:e-4;t.boats.push({x:a+(n()-.5)*10,y:0,z:i,s:.7+n()*.5,rot:Math.PI/2+(n()<.5?0:Math.PI)})}if(n()<.25){let i=a+(n()-.5)*20,o=r+(r>e?-1:1)*(12+n()*4);t.palms.push({x:i,y:N(i,o),z:o,s:.7+n()*.4,rot:n()*6.28})}}}}ye(t,n);for(let e=-12600;e<1050;e+=0){let i=m(e),a=38+n()*30;if(i<150){e+=a;continue}let o=p(e),s=o+i,u=o-i,d=40+n()*22,h=a-8,g=s-105-n()*15,_=g-d;r(`urban`,_-30,e-4,g+6,e+a-4);let v=e>-3200;n()<(v?.12:.45)?f(_,e,g,e+h,45+n()*(v?50:110),`beach`):n()<.92&&l(_,e,g,e+h,10,v?20:32,v?P.deco:void 0);for(let r=e;r<e+a;r+=12+n()*8){let e=s-92+(n()-.5)*10,i=N(e,r);i>1.2&&t.palms.push({x:e,y:i,z:r,s:.8+n()*.45,rot:n()*6.28})}for(let t=u+70;t<_-60;t+=70)n()<.62?l(t,e,t+55,e+h,6,18):c(t+27,e+h/2,14+n()*5,14+n()*4,n()<.4);r(`urban`,u+60,e-4,_-30,e+a-4),e+=a}for(let e=-12600;e<1e3;e+=200){let t=m(e);if(t<150)continue;let n=p(e)-t+45;r(`asphalt`,n-7,e,n+7,e+200)}for(let e of h.slice(1,5)){for(let r=e.z-e.rz+40;r<e.z+e.rz-40;r+=30)for(let i of[-1,1]){let a=e.x+i*45;if(c(a,r,16+n()*5,15+n()*4,!0)&&(n()<.6&&t.pools.push({x:a+i*14,z:r,w:5,d:3.5,rot:0}),n()<.5&&t.boats.push({x:e.x+i*(e.rx+10),y:0,z:r,s:.9+n()*.8,rot:0})),n()<.35){let e=a+i*24;t.palms.push({x:e,y:N(e,r),z:r,s:.8+n()*.4,rot:n()*6.28})}}r(`asphalt`,e.x-6,e.z-e.rz+20,e.x+6,e.z+e.rz-20)}let b=h[0],x=b.x-b.rx+60,S=b.x+b.rx-60,C=b.z-b.rz+30,w=b.z+b.rz-30;r(`port`,x-40,C-20,S+40,w+20);for(let e=x+300;e<S-40;e+=16)for(let r=C+70;r<w-20;r+=30){if(n()<.15)continue;let i=1+Math.floor(n()*4);t.boxes.push({x:e,y:3,z:r,sx:2.5,sy:2.6*i,sz:12.2,rot:0,color:le(be.container,n)}),t.boxes.push({x:e+3,y:3,z:r,sx:2.5,sy:2.6*Math.max(1,i-+(n()<.5)),sz:12.2,rot:0,color:le(be.container,n)})}for(let e=0;e<7;e++)t.cranes.push({x:x+340+e*160,y:3,z:w+8,s:1,rot:0});for(let e=0;e<3;e++){let r=x+40+e*330,a=C-52,o={x:r+150,y:-6,z:a,sx:290,sy:20,sz:36,rot:0,color:0xf4f6f8},s={x:r+150,y:-6,z:a,sx:291,sy:8,sz:36.5,rot:0,color:1979728},c={x:r+140,y:14,z:a,sx:240,sy:22,sz:32,rot:0,color:0xffffff},l={x:r+130,y:36,z:a,sx:170,sy:9,sz:28,rot:0,color:0xf0f3f6},u={x:r+90,y:45,z:a,sx:18,sy:12,sz:12,rot:0,color:le([1929144,0xd23b3b,2071178],n)};t.boxes.push(o,s,c,l,u),t.solidBoxes.push(o,c,l),i(t.midrise,r+60,C+10,r+220,C+50,14,0xf2efe8,P.stucco)}let T=(e,n,r,i,a,o=22)=>{let s=Math.hypot(r-e,i-n),c=Math.atan2(-(i-n),r-e),l=Math.ceil(s/40);for(let u=0;u<l;u++){let d=(u/l+(u+1)/l)/2,f=e+(r-e)*d,p=n+(i-n)*d,m=Math.max(N(f,p),0),h=Math.max(m+.6,6+a*Math.sin(Math.PI*d)**6);t.boxes.push({x:f,y:h-1.6,z:p,sx:s/l+.6,sy:1.6,sz:o,rot:c,color:0xc9c6bf}),t.boxes.push({x:f,y:h,z:p,sx:s/l+.6,sy:.9,sz:o+.6,rot:c,color:0xe6e4df}),m<.2&&u%2==0&&t.boxes.push({x:f,y:-8,z:p,sx:3,sy:h-1.6+8,sz:o*.7,rot:c,color:0xb8b5ae})}},E=e=>d(e),D=e=>p(e)-m(e);T(E(-2900)-40,-2900,D(-2900)+40,-2900,14),T(E(-1500)-40,-1500,D(-1500)+40,-1500,22),T(E(-700)-40,-700,b.x-b.rx+40,-700,18,18),T(E(-6e3)-40,-6e3,D(-6e3)+40,-6e3,20),T(E(-9800)-40,-9800,D(-9800)+40,-9800,10),T(E(1800)-40,1800,3300,5400,24,20),T(p(1250),990,p(1250),1510,16,18);let O=(e,r,i,a,o)=>{for(let s=0;s<a;s++){let a=r+s*34,c=e+i*o/2;t.boxes.push({x:c,y:.2,z:a,sx:o,sy:1,sz:3,rot:0,color:0xcfc7b4});for(let r=0;r<o/13-1;r++)for(let o of[-1,1])n()<.2||t.boats.push({x:e+i*(14+r*13),y:0,z:a+o*7.5,s:.8+n()*.7,rot:i>0?0:Math.PI})}};O(d(-4300)+10,-4300,1,9,170),O(d(700)+10,700,1,6,150),O(D(-3650)-10,-3650,-1,8,150),O(D(-8200)-10,-8200,-1,7,140);for(let e=0;e<140;e++){let e=-12e3+n()*19e3,r=n()<.25,i=r?p(e)+900+n()*6e3:d(e)+200+n()*2600;N(i,e)>-1.2||Math.hypot(i-ne.x,e-ne.z)<ne.r||t.boats.push({x:i,y:0,z:e,s:r?1.6+n()*1.6:.8+n()*1.2,rot:n()*6.28})}for(let e of h.slice(5)){let r=Math.round(e.rx*e.rz/9e3);for(let i=0;i<r;i++){let r=n()*6.28,i=Math.sqrt(n())*.85,a=Math.cos(r)*e.rx*i,o=Math.sin(r)*e.rz*i,s=Math.cos(e.rot),c=Math.sin(e.rot),l=e.x+a*s+o*c,u=e.z-a*c+o*s,d=N(l,u);d>1.4&&d<40&&t.palms.push({x:l,y:d,z:u,s:.8+n()*.5,rot:n()*6.28})}}return t}function Te(e){let t=e.apronSide,n=e.lengthM/2,r=e.id===`coastal`,i=t*(r?110:82),a=t*(r?132:100),o=t*(r?250:178),s=[{kind:`shoulder`,u0:-n-40,u1:n+40,v0:-e.widthM/2-7,v1:e.widthM/2+7},{kind:`taxiway`,u0:-n+40,u1:n-40,v0:i-11,v1:i+11},{kind:`apron`,u0:r?-380:-230,u1:r?380:230,v0:Math.min(a,o),v1:Math.max(a,o)}];for(let e of r?[-n+60,-300,300,n-60]:[-n+50,0,n-50])s.push({kind:`taxiway`,u0:e-12,u1:e+12,v0:Math.min(0,i),v1:Math.max(0,i)});let c=[],l=t*(r?290:205),u=r?5:3;for(let e=0;e<u;e++){let t=(e-(u-1)/2)*(r?115:95);c.push({kind:`hangar`,u:t,v:l,su:r?70:58,sv:r?52:40,h:r?16:13})}c.push({kind:`tower`,u:r?470:300,v:t*(r?215:160),su:9,sv:9,h:r?26:18}),c.push({kind:`office`,u:r?470:300,v:t*(r?275:200),su:46,sv:24,h:9});for(let e=0;e<(r?4:2);e++)c.push({kind:`shelter`,u:-n+160+e*70,v:t*(r?205:150),su:34,sv:30,h:9});for(let e=0;e<3;e++)c.push({kind:`tank`,u:(r?620:380)+e*26,v:t*(r?300:210),su:20,sv:20,h:11});return{field:e,pavements:s,structures:c}}var z=null;function Ee(){return z||=s.map(Te)}function et(e,t,n,r){let[i,a]=c(e.headingDeg);r.x=e.cx+t*i-n*a,r.z=e.cz+t*a+n*i}function tt(e){let[t,n]=c(e.headingDeg);return Math.atan2(-n,t)}function nt(){let e=[],t={x:0,z:0};for(let n of Ee()){let r=tt(n.field);for(let i of n.structures)et(n.field,i.u,i.v,t),e.push({x:t.x,z:t.z,y:n.field.elevationM-1,sx:i.su,sz:i.sv,sy:i.h+1,rot:r,color:0})}return e}var rt=64;function it(e,t){let n=Math.ceil(t*2/rt),r=-t,i=e.length,a=new Float32Array(i*5);for(let t=0;t<i;t++){let n=e[t],r=Math.abs(Math.cos(n.rot)),i=Math.abs(Math.sin(n.rot)),o=(n.sx*r+n.sz*i)/2,s=(n.sx*i+n.sz*r)/2;a[t*5]=n.x-o,a[t*5+1]=n.z-s,a[t*5+2]=n.x+o,a[t*5+3]=n.z+s,a[t*5+4]=n.y+n.sy}let o=e=>Math.min(n-1,Math.max(0,Math.floor((e-r)/rt))),s=new Uint32Array(n*n+1),c=(e,t)=>{let r=o(a[e*5]),i=o(a[e*5+1]),s=o(a[e*5+2]),c=o(a[e*5+3]);for(let e=i;e<=c;e++)for(let i=r;i<=s;i++)t(e*n+i)};for(let e=0;e<i;e++)c(e,e=>s[e+1]++);for(let e=0;e<n*n;e++)s[e+1]+=s[e];let l=new Uint32Array(s[n*n]),u=s.slice(0,n*n);for(let e=0;e<i;e++)c(e,t=>l[u[t]++]=e);return{count:i,roofAt(e,t){let i=Math.floor((e-r)/rt),o=Math.floor((t-r)/rt);if(i<0||o<0||i>=n||o>=n)return-1/0;let c=o*n+i,u=-1/0;for(let n=s[c],r=s[c+1];n<r;n++){let r=l[n]*5;e>=a[r]&&e<=a[r+2]&&t>=a[r+1]&&t<=a[r+3]&&a[r+4]>u&&(u=a[r+4])}return u}}}_.halfExtentM;var at=null;function ot(){if(at)return;let e=we();at=it([...e.towers,...e.midrise,...e.houses,...e.solidBoxes,...nt()],_.halfExtentM)}function st(e,t){return N(e,t)}var ct={u:0,v:0};function lt(e,t){for(let n=0;n<s.length;n++){let r=s[n];if(l(r,e,t,ct),Math.abs(ct.u)<=r.lengthM/2&&Math.abs(ct.v)<=r.widthM/2)return!0}return!1}var ut={height:0,surface:`water`};function dt(e,t){at||ot();let n=N(e,t),r=at.roofAt(e,t);return r>n&&r>0?(ut.height=r,ut.surface=`ground`):n<=0?(ut.height=0,ut.surface=`water`):(ut.height=n,ut.surface=lt(e,t)?`runway`:`ground`),ut}var ft={worldHalfM:18e3,imagePx:360,rangeM:5e3,sizePx:150,sizeTouchPx:112};function pt(){let e=ft.imagePx,t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`),r=n.createImageData(e,e),i=ft.worldHalfM*2/e;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let a=-ft.worldHalfM+(n+.5)*i,o=-ft.worldHalfM+(t+.5)*i,s=st(a,o),c,l,u;if(s<0){let e=Math.min(1,-s/60);c=20+30*(1-e),l=70+90*(1-e),u=110+60*(1-e)}else if(dt(a,o).height-s>6)c=150,l=150,u=150;else{let e=Math.min(1,s/2400);c=70+120*e,l=120+60*e,u=60+120*e,s>2150&&(c=235,l=238,u=240)}let d=(t*e+n)*4;r.data[d]=c,r.data[d+1]=l,r.data[d+2]=u,r.data[d+3]=255}return n.putImageData(r,0,0),t}var mt=class{canvas;ctx;world=null;size=ft.sizePx;constructor(e){this.canvas=document.createElement(`canvas`),this.canvas.className=`minimap`,e.appendChild(this.canvas),this.ctx=this.canvas.getContext(`2d`),this.resize(),window.addEventListener(`resize`,()=>this.resize())}resize(){this.size=document.body.classList.contains(`touch-mode`)?ft.sizeTouchPx:ft.sizePx;let e=Math.min(2,window.devicePixelRatio||1);this.canvas.width=this.canvas.height=Math.round(this.size*e),this.canvas.style.width=this.canvas.style.height=`${this.size}px`,this.ctx.setTransform(e,0,0,e,0,0)}setVisible(e){this.canvas.style.display=e?``:`none`}update(e,t,n,r){if(this.canvas.style.display===`none`)return;this.world||=pt();let i=this.ctx,a=this.size,o=a/2,s=o/ft.rangeM,c=e.body.pos,l=e.body.vel.x,u=e.body.vel.z,d=Math.atan2(l,-u);i.clearRect(0,0,a,a),i.save(),i.beginPath(),i.arc(o,o,o-1,0,Math.PI*2),i.clip(),i.globalAlpha=.85,i.translate(o,o),i.rotate(-d);let f=ft.worldHalfM*2/ft.imagePx*s;i.drawImage(this.world,(-ft.worldHalfM-c.x)*s,(-ft.worldHalfM-c.z)*s,ft.imagePx*f,ft.imagePx*f),i.globalAlpha=1;let p=(e,t,n,r,a=`dot`)=>{let l=(e-c.x)*s,u=(t-c.z)*s,d=Math.hypot(l,u),f=o-r-2;d>f&&(l*=f/d,u*=f/d),i.fillStyle=n,i.strokeStyle=`rgba(0,0,0,.6)`,i.lineWidth=1,i.beginPath(),a===`diamond`?(i.moveTo(l,u-r),i.lineTo(l+r,u),i.lineTo(l,u+r),i.lineTo(l-r,u),i.closePath()):a===`square`?i.rect(l-r,u-r*.5,r*2,r):i.arc(l,u,r,0,Math.PI*2),i.fill(),i.stroke()};p(r.x,r.z,`#9fd3ff`,4,`square`),n.boss&&p(n.boss.objective.x,n.boss.objective.z,`#ff6b5b`,5,`diamond`);for(let e of t){if(e.aircraft.crashed)continue;let t=e.aircraft.body.pos;p(t.x,t.z,e.isBoss?`#ffc861`:`#ff5a4a`,e.isBoss?5.5:3)}i.restore(),i.fillStyle=`#86ffb4`,i.beginPath(),i.moveTo(o,o-7),i.lineTo(o+5,o+5),i.lineTo(o,o+2),i.lineTo(o-5,o+5),i.closePath(),i.fill(),i.strokeStyle=`rgba(134,255,180,.7)`,i.lineWidth=1.5,i.beginPath(),i.arc(o,o,o-1,0,Math.PI*2),i.stroke();let m=o+Math.sin(-d)*(o-9),h=o-Math.cos(-d)*(o-9);i.fillStyle=`#86ffb4`,i.font=`bold 10px system-ui, sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(`N`,m,h)}},ht=[`short`,`medium`,`long`],gt={short:.55,medium:1,long:1.6},_t=`aac.viewDistance`;function vt(){try{let e=localStorage.getItem(_t);if(e===`short`||e===`medium`||e===`long`)return e}catch{}return`medium`}function yt(e){try{localStorage.setItem(_t,e)}catch{}}var bt=`aac.quality`,xt=[`low`,`medium`,`high`];function St(e){return typeof window>`u`?null:new URLSearchParams(window.location.search).get(e)}function Ct(e){return e===`high`||e===`medium`||e===`low`?e:null}var wt=Ct(St(`quality`))!==null;function Tt(e){try{localStorage.setItem(bt,e)}catch{}}function Et(e){return xt[Math.max(0,xt.indexOf(e)-1)]}function en(){try{let e=document.createElement(`canvas`),t=e.getContext(`webgl2`)??e.getContext(`webgl`);if(!t)return``;let n=t.getExtension(`WEBGL_debug_renderer_info`),r=String(t.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER));return t.getExtension(`WEBGL_lose_context`)?.loseContext(),r}catch{return``}}function tn(){let e=`ontouchstart`in window||navigator.maxTouchPoints>0,t=window.matchMedia?.(`(pointer: coarse)`).matches??!1,n=Math.min(window.screen.width,window.screen.height)<600;if(e&&t||n)return`low`;let r=en().toLowerCase();if(/swiftshader|llvmpipe|software|mali|adreno|powervr|apple gpu/.test(r))return`low`;let i=navigator,a=(i.hardwareConcurrency??8)<=4||(i.deviceMemory??8)<=4;return/intel|iris|uhd graphics|hd graphics/.test(r)||a?`medium`:`high`}var nn=function(){if(typeof window>`u`)return`high`;let e=Ct(St(`quality`));if(e)return e;let t=tn();try{let e=Ct(localStorage.getItem(bt));if(e&&xt.indexOf(e)<xt.indexOf(t))return e}catch{}return t}(),rn=nn===`low`?`low`:`high`,an=typeof window>`u`?`standard`:function(){let e=St(`depth`);if(e===`log`||e===`standard`||e===`reversed`)return e;try{let e=document.createElement(`canvas`).getContext(`webgl2`),t=!!e?.getExtension(`EXT_clip_control`);return e?.getExtension(`WEBGL_lose_context`)?.loseContext(),t?`reversed`:`standard`}catch{return`standard`}}(),on=(e,t,n)=>nn===`high`?e:nn===`medium`?t:n,sn={tier:nn,antialias:nn!==`low`,depthMode:an,cameraNearM:an===`standard`?2:.5,cameraFarM:6e4,maxPixelRatio:on(1.5,1.25,1.25),minPixelRatio:on(.85,.7,.6),shadows:nn!==`low`,shadowMapSize:on(2048,1024,1024),shadowExtentM:on(110,80,80),cloudPuffs:on(1300,900,450),oceanDetail:nn!==`low`,islandSegments:nn===`low`?[60,130]:[120,260],trees:on(900,600,350)},cn={windowS:1.5,slowMs:1e3/48,fastMs:1e3/57,fastWindowsToRaise:4,raiseCooldownS:30,step:.1,dropShadowsFps:40,maxFrameS:.25,floorWindowsToDemote:6},ln=class{renderer;t=0;sum=0;frames=0;fastWindows=0;floorWindows=0;cooldown=0;raisedFrom=0;saved=!1;maxPr;minPr;constructor(e){this.renderer=e,this.maxPr=Math.min(window.devicePixelRatio||1,sn.maxPixelRatio),this.minPr=Math.min(this.maxPr,sn.minPixelRatio)}update(e,t){if(this.cooldown>0&&(this.cooldown-=e),!t||document.hidden||e>cn.maxFrameS||e<=0||(this.t+=e,this.sum+=e,this.frames++,this.t<cn.windowS))return null;let n=this.sum/this.frames*1e3;return this.t=0,this.sum=0,this.frames=0,this.decide(n)}setPixelRatio(e){this.renderer.setPixelRatio(e),this.renderer.setSize(window.innerWidth,window.innerHeight)}decide(e){let t=this.renderer.getPixelRatio();if(e>cn.slowMs){if(this.fastWindows=0,this.raisedFrom>0)return this.setPixelRatio(this.raisedFrom),this.raisedFrom=0,this.cooldown=cn.raiseCooldownS,null;if(t>this.minPr+.01){let n=e>cn.slowMs*1.5?2:1;return this.setPixelRatio(Math.max(this.minPr,t-cn.step*n)),null}return 1e3/e<cn.dropShadowsFps&&this.renderer.shadowMap.enabled?(this.renderer.shadowMap.enabled=!1,sn.shadows=!1,null):++this.floorWindows>=cn.floorWindowsToDemote&&!this.saved&&!wt&&nn!==`low`?(this.saved=!0,Tt(Et(nn)),`hud.qualityLowered`):null}return this.raisedFrom=0,this.floorWindows=0,e<cn.fastMs?++this.fastWindows>=cn.fastWindowsToRaise&&this.cooldown<=0&&t<this.maxPr-.01&&(this.fastWindows=0,this.raisedFrom=t,this.setPixelRatio(Math.min(this.maxPr,t+cn.step))):this.fastWindows=0,null}},un=1e3,dn=1001,fn=1002,pn=1003,mn=1004,hn=1005,gn=1006,_n=1007,vn=1008,yn=1009,bn=1010,xn=1011,Sn=1012,Cn=1013,wn=1014,Tn=1015,En=1016,er=1017,tr=1018,nr=1020,rr=35902,ir=35899,ar=1021,or=1022,sr=1023,cr=1026,lr=1027,ur=1028,dr=1029,fr=1030,pr=1031,mr=1033,hr=33776,gr=33777,_r=33778,vr=33779,yr=35840,br=35841,xr=35842,Sr=35843,Cr=36196,wr=37492,Tr=37496,Er=37488,ei=37489,ti=37490,ni=37491,ri=37808,ii=37809,ai=37810,oi=37811,si=37812,ci=37813,li=37814,ui=37815,di=37816,fi=37817,pi=37818,mi=37819,hi=37820,gi=37821,_i=36492,vi=36494,yi=36495,bi=36283,xi=36284,Si=36285,Ci=36286,wi=2300,Ti=2301,Ei=2302,ea=2303,ta=2400,na=2401,ra=2402,ia=3200,aa=`srgb`,oa=`srgb-linear`,sa=`linear`,ca=`srgb`,la=7680,ua=35044,da=35048,fa=2e3;function pa(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ma(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ha(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ga(){let e=ha(`canvas`);return e.style.display=`block`,e}var _a={};function va(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ya(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=ya(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function ba(...e){e=ya(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function xa(...e){let t=e.join(` `);t in _a||(_a[t]=!0,B(...e))}function Sa(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ca={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},wa=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Ta=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ea=Math.PI/180,eo=180/Math.PI;function to(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Ta[e&255]+Ta[e>>8&255]+Ta[e>>16&255]+Ta[e>>24&255]+`-`+Ta[t&255]+Ta[t>>8&255]+`-`+Ta[t>>16&15|64]+Ta[t>>24&255]+`-`+Ta[n&63|128]+Ta[n>>8&255]+`-`+Ta[n>>16&255]+Ta[n>>24&255]+Ta[r&255]+Ta[r>>8&255]+Ta[r>>16&255]+Ta[r>>24&255]).toLowerCase()}function no(e,t,n){return Math.max(t,Math.min(n,e))}function ro(e,t){return(e%t+t)%t}function io(e,t,n){return(1-n)*e+n*t}function ao(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function oo(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function so(e,t){if(t.constructor===Float32Array)return e;let n=oo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function co(e,t){if(t.constructor===Float32Array)return e;let n=oo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=no(this.x,e.x,t.x),this.y=no(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=no(this.x,e,t),this.y=no(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(no(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(no(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lo=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(no(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=no(this.x,e.x,t.x),this.y=no(this.y,e.y,t.y),this.z=no(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=no(this.x,e,t),this.y=no(this.y,e,t),this.z=no(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(no(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uo.copy(this).projectOnVector(e),this.sub(uo)}reflect(e){return this.sub(uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(no(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uo=new H,fo=new lo,po=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return xa(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mo.makeScale(e,t)),this}rotate(e){return xa(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mo.makeRotation(-e)),this}translate(e,t){return xa(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mo=new po,ho=new po().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),go=new po().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),_o=function(){let e={enabled:!0,workingColorSpace:oa,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vo(e.r),e.g=vo(e.g),e.b=vo(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yo(e.r),e.g=yo(e.g),e.b=yo(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?sa:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[oa]:{primaries:t,whitePoint:r,transfer:sa,toXYZ:ho,fromXYZ:go,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:aa},outputColorSpaceConfig:{drawingBufferColorSpace:aa}},[aa]:{primaries:t,whitePoint:r,transfer:ca,toXYZ:ho,fromXYZ:go,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:aa}}}),e}();function vo(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yo(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bo,xo=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bo===void 0&&(bo=ha(`canvas`)),bo.width=e.width,bo.height=e.height;let t=bo.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ha(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vo(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vo(t[e]/255)*255):t[e]=vo(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},So=0,Co=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=to(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wo(r[t].image)):e.push(wo(r[t]))}else e=wo(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wo(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var To=0,Eo=new H,es=class e extends wa{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=dn,i=dn,a=gn,o=vn,s=sr,c=yn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=to(),this.name=``,this.source=new Co(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new po,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x-=Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case fn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y-=Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case fn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};es.DEFAULT_IMAGE=null,es.DEFAULT_MAPPING=300,es.DEFAULT_ANISOTROPY=1;var ts=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=no(this.x,e.x,t.x),this.y=no(this.y,e.y,t.y),this.z=no(this.z,e.z,t.z),this.w=no(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=no(this.x,e,t),this.y=no(this.y,e,t),this.z=no(this.z,e,t),this.w=no(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(no(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ns=class extends wa{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ts(0,0,e,t),this.scissorTest=!1,this.viewport=new ts(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new es({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Co(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rs=class extends ns{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},is=class extends es{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},as=class extends es{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},os=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ss.setFromMatrixColumn(e,0).length(),i=1/ss.setFromMatrixColumn(e,1).length(),a=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ls,e,us)}lookAt(e,t,n){let r=this.elements;return ps.subVectors(e,t),ps.lengthSq()===0&&(ps.z=1),ps.normalize(),ds.crossVectors(n,ps),ds.lengthSq()===0&&(Math.abs(n.z)===1?ps.x+=1e-4:ps.z+=1e-4,ps.normalize(),ds.crossVectors(n,ps)),ds.normalize(),fs.crossVectors(ps,ds),r[0]=ds.x,r[4]=fs.x,r[8]=ps.x,r[1]=ds.y,r[5]=fs.y,r[9]=ps.y,r[2]=ds.z,r[6]=fs.z,r[10]=ps.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ss.set(r[0],r[1],r[2]).length(),o=ss.set(r[4],r[5],r[6]).length(),s=ss.set(r[8],r[9],r[10]).length();i<0&&(a=-a),cs.copy(this);let c=1/a,l=1/o,u=1/s;return cs.elements[0]*=c,cs.elements[1]*=c,cs.elements[2]*=c,cs.elements[4]*=l,cs.elements[5]*=l,cs.elements[6]*=l,cs.elements[8]*=u,cs.elements[9]*=u,cs.elements[10]*=u,t.setFromRotationMatrix(cs),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=fa,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=fa,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ss=new H,cs=new os,ls=new H(0,0,0),us=new H(1,1,1),ds=new H,fs=new H,ps=new H,ms=new os,hs=new lo,gs=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(no(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-no(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(no(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-no(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(no(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-no(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ms.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ms,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hs.setFromEuler(this),this.setFromQuaternion(hs,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gs.DEFAULT_ORDER=`XYZ`;var _s=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vs=0,ys=new H,bs=new lo,xs=new os,Ss=new H,Cs=new H,ws=new H,Ts=new lo,Es=new H(1,0,0),ec=new H(0,1,0),tc=new H(0,0,1),nc={type:`added`},rc={type:`removed`},ic={type:`childadded`,child:null},ac={type:`childremoved`,child:null},oc=class e extends wa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vs++}),this.uuid=to(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new gs,r=new lo,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new os},normalMatrix:{value:new po}}),this.matrix=new os,this.matrixWorld=new os,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(Es,e)}rotateY(e){return this.rotateOnAxis(ec,e)}rotateZ(e){return this.rotateOnAxis(tc,e)}translateOnAxis(e,t){return ys.copy(e).applyQuaternion(this.quaternion),this.position.add(ys.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Es,e)}translateY(e){return this.translateOnAxis(ec,e)}translateZ(e){return this.translateOnAxis(tc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ss.copy(e):Ss.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Cs,Ss,this.up):xs.lookAt(Ss,Cs,this.up),this.quaternion.setFromRotationMatrix(xs),r&&(xs.extractRotation(r.matrixWorld),bs.setFromRotationMatrix(xs),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(ba(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nc),ic.child=e,this.dispatchEvent(ic),ic.child=null):ba(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rc),ac.child=e,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nc),ic.child=e,this.dispatchEvent(ic),ic.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,ws),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Ts,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};oc.DEFAULT_UP=new H(0,1,0),oc.DEFAULT_MATRIX_AUTO_UPDATE=!0,oc.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sc=class extends oc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},cc={type:`move`},lc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new sc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},uc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},dc={h:0,s:0,l:0},fc={h:0,s:0,l:0};function pc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=aa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_o.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_o.workingColorSpace){return this.r=e,this.g=t,this.b=n,_o.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_o.workingColorSpace){if(e=ro(e,1),t=no(t,0,1),n=no(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pc(i,r,e+1/3),this.g=pc(i,r,e),this.b=pc(i,r,e-1/3)}return _o.colorSpaceToWorking(this,r),this}setStyle(e,t=aa){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=aa){let n=uc[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}copyLinearToSRGB(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=aa){return _o.workingToColorSpace(mc.copy(this),e),Math.round(no(mc.r*255,0,255))*65536+Math.round(no(mc.g*255,0,255))*256+Math.round(no(mc.b*255,0,255))}getHexString(e=aa){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_o.workingColorSpace){_o.workingToColorSpace(mc.copy(this),t);let n=mc.r,r=mc.g,i=mc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_o.workingColorSpace){return _o.workingToColorSpace(mc.copy(this),t),e.r=mc.r,e.g=mc.g,e.b=mc.b,e}getStyle(e=aa){_o.workingToColorSpace(mc.copy(this),e);let t=mc.r,n=mc.g,r=mc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(dc),this.setHSL(dc.h+e,dc.s+t,dc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dc),e.getHSL(fc);let n=io(dc.h,fc.h,t),r=io(dc.s,fc.s,t),i=io(dc.l,fc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mc=new U;U.NAMES=uc;var hc=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new U(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},gc=class extends oc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gs,this.environmentIntensity=1,this.environmentRotation=new gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_c=new H,vc=new H,yc=new H,bc=new H,xc=new H,Sc=new H,Cc=new H,wc=new H,Tc=new H,Ec=new H,el=new ts,tl=new ts,nl=new ts,rl=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_c.subVectors(e,t),r.cross(_c);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_c.subVectors(r,t),vc.subVectors(n,t),yc.subVectors(e,t);let a=_c.dot(_c),o=_c.dot(vc),s=_c.dot(yc),c=vc.dot(vc),l=vc.dot(yc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bc)!==null&&bc.x>=0&&bc.y>=0&&bc.x+bc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bc.x),s.addScaledVector(a,bc.y),s.addScaledVector(o,bc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return el.setScalar(0),tl.setScalar(0),nl.setScalar(0),el.fromBufferAttribute(e,t),tl.fromBufferAttribute(e,n),nl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(el,i.x),a.addScaledVector(tl,i.y),a.addScaledVector(nl,i.z),a}static isFrontFacing(e,t,n,r){return _c.subVectors(n,t),vc.subVectors(e,t),_c.cross(vc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _c.subVectors(this.c,this.b),vc.subVectors(this.a,this.b),_c.cross(vc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xc.subVectors(r,n),Sc.subVectors(i,n),wc.subVectors(e,n);let s=xc.dot(wc),c=Sc.dot(wc);if(s<=0&&c<=0)return t.copy(n);Tc.subVectors(e,r);let l=xc.dot(Tc),u=Sc.dot(Tc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xc,a);Ec.subVectors(e,i);let f=xc.dot(Ec),p=Sc.dot(Ec);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Sc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Cc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Cc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xc,a).addScaledVector(Sc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},il=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ol.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ol.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ol.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ol):ol.fromBufferAttribute(r,t),ol.applyMatrix4(e.matrixWorld),this.expandByPoint(ol);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ol),ol.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ml),hl.subVectors(this.max,ml),cl.subVectors(e.a,ml),ll.subVectors(e.b,ml),ul.subVectors(e.c,ml),dl.subVectors(ll,cl),fl.subVectors(ul,ll),pl.subVectors(cl,ul);let t=[0,-dl.z,dl.y,0,-fl.z,fl.y,0,-pl.z,pl.y,dl.z,0,-dl.x,fl.z,0,-fl.x,pl.z,0,-pl.x,-dl.y,dl.x,0,-fl.y,fl.x,0,-pl.y,pl.x,0];return!vl(t,cl,ll,ul,hl)||(t=[1,0,0,0,1,0,0,0,1],!vl(t,cl,ll,ul,hl))?!1:(gl.crossVectors(dl,fl),t=[gl.x,gl.y,gl.z],vl(t,cl,ll,ul,hl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ol).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ol).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(al[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),al[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),al[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),al[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),al[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),al[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),al[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),al[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(al)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},al=[new H,new H,new H,new H,new H,new H,new H,new H],ol=new H,sl=new il,cl=new H,ll=new H,ul=new H,dl=new H,fl=new H,pl=new H,ml=new H,hl=new H,gl=new H,_l=new H;function vl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_l.fromArray(e,a);let o=i.x*Math.abs(_l.x)+i.y*Math.abs(_l.y)+i.z*Math.abs(_l.z),s=t.dot(_l),c=n.dot(_l),l=r.dot(_l);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var yl=new H,bl=new V,xl=0,Sl=class extends wa{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ua,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=e===void 0?void 0:oo(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bl.fromBufferAttribute(this,t),bl.applyMatrix3(e),this.setXY(t,bl.x,bl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yl.fromBufferAttribute(this,t),yl.applyMatrix3(e),this.setXYZ(t,yl.x,yl.y,yl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yl.fromBufferAttribute(this,t),yl.applyMatrix4(e),this.setXYZ(t,yl.x,yl.y,yl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yl.fromBufferAttribute(this,t),yl.applyNormalMatrix(e),this.setXYZ(t,yl.x,yl.y,yl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yl.fromBufferAttribute(this,t),yl.transformDirection(e),this.setXYZ(t,yl.x,yl.y,yl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?so(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?co(e,this.array):Math.round(e*t)}},Cl=class extends Sl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wl=class extends Sl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends Sl{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tl=new il,El=new H,eu=new H,tu=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Tl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;El.subVectors(e,this.center);let t=El.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(El,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(El.copy(e.center).add(eu)),this.expandByPoint(El.copy(e.center).sub(eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nu=0,ru=new os,iu=new oc,au=new H,ou=new il,su=new il,cu=new H,lu=class e extends wa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=to(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(pa(e)?wl:Cl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new po().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ru.makeRotationFromQuaternion(e),this.applyMatrix4(ru),this}rotateX(e){return ru.makeRotationX(e),this.applyMatrix4(ru),this}rotateY(e){return ru.makeRotationY(e),this.applyMatrix4(ru),this}rotateZ(e){return ru.makeRotationZ(e),this.applyMatrix4(ru),this}translate(e,t,n){return ru.makeTranslation(e,t,n),this.applyMatrix4(ru),this}scale(e,t,n){return ru.makeScale(e,t,n),this.applyMatrix4(ru),this}lookAt(e){return iu.lookAt(e),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(au).negate(),this.translate(au.x,au.y,au.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new il);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ba(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ou.setFromBufferAttribute(n),this.morphTargetsRelative?(cu.addVectors(this.boundingBox.min,ou.min),this.boundingBox.expandByPoint(cu),cu.addVectors(this.boundingBox.max,ou.max),this.boundingBox.expandByPoint(cu)):(this.boundingBox.expandByPoint(ou.min),this.boundingBox.expandByPoint(ou.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ba(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ba(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(ou.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];su.setFromBufferAttribute(n),this.morphTargetsRelative?(cu.addVectors(ou.min,su.min),ou.expandByPoint(cu),cu.addVectors(ou.max,su.max),ou.expandByPoint(cu)):(ou.expandByPoint(su.min),ou.expandByPoint(su.max))}ou.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)cu.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(cu));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)cu.fromBufferAttribute(a,t),o&&(au.fromBufferAttribute(e,t),cu.add(au)),r=Math.max(r,n.distanceToSquared(cu))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ba(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ba(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Sl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Sl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cu.fromBufferAttribute(e,t),cu.normalize(),e.setXYZ(t,cu.x,cu.y,cu.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Sl(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},uu=new H,du=new H,fu=new po,pu=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=uu.subVectors(n,t).cross(du.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(uu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fu.getNormalMatrix(e),r=this.coplanarPoint(uu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mu=0,hu=class extends wa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=to(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new pu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},gu=new H,_u=new H,vu=new H,yu=new H,bu=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gu.copy(this.origin).addScaledVector(this.direction,t),gu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_u.copy(e).add(t).multiplyScalar(.5),vu.copy(t).sub(e).normalize(),yu.copy(this.origin).sub(_u);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vu),o=yu.dot(this.direction),s=-yu.dot(vu),c=yu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_u).addScaledVector(vu,d),f}intersectSphere(e,t){if(e.radius<0)return null;gu.subVectors(e.center,this.origin);let n=gu.dot(this.direction),r=gu.dot(gu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,F=1/w,te=T-ee*D,ne=E-P*D,re=O-ee*A,ie=k-P*A,ae=j-ee*N,I=M-P*N,oe=ae*ie-I*re,se=te*I-ne*ae,ce=re*ne-ie*te;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=F*(oe*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xu=class extends hu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Su=new os,Cu=new bu,wu=new tu,Tu=new H,Eu=new H,ed=new H,td=new H,nd=new H,rd=new H,id=new H,ad=new H,G=class extends oc{constructor(e=new lu,t=new xu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){rd.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(nd.fromBufferAttribute(s,e),a?rd.addScaledVector(nd,r):rd.addScaledVector(nd.sub(t),r))}t.add(rd)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wu.copy(n.boundingSphere),wu.applyMatrix4(i),Cu.copy(e.ray).recast(e.near),wu.containsPoint(Cu.origin)===!1&&(Cu.intersectSphere(wu,Tu)===null||Cu.origin.distanceToSquared(Tu)>(e.far-e.near)**2)||(Su.copy(i).invert(),Cu.copy(e.ray).applyMatrix4(Su),(n.boundingBox===null||Cu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Cu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=sd(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=sd(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=sd(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=sd(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function od(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ad.copy(s),ad.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ad);return c<n.near||c>n.far?null:{distance:c,point:ad.clone(),object:e}}function sd(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Eu),e.getVertexPosition(c,ed),e.getVertexPosition(l,td);let u=od(e,t,n,r,Eu,ed,td,id);if(u){let e=new H;rl.getBarycoord(id,Eu,ed,td,e),i&&(u.uv=rl.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=rl.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=rl.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};rl.getNormal(Eu,ed,td,t.normal),u.face=t,u.barycoord=e}return u}var cd=class extends es{constructor(e=null,t=1,n=1,r,i,a,o,s,c=pn,l=pn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ld=class extends Sl{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ud=new os,dd=new os,fd=[],pd=new il,md=new os,hd=new G,gd=new tu,_d=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ld(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,md)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new il),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ud),pd.copy(e.boundingBox).applyMatrix4(ud),this.boundingBox.union(pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tu),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ud),gd.copy(e.boundingSphere).applyMatrix4(ud),this.boundingSphere.union(gd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(hd.geometry=this.geometry,hd.material=this.material,hd.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gd.copy(this.boundingSphere),gd.applyMatrix4(n),e.ray.intersectsSphere(gd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ud),dd.multiplyMatrices(n,ud),hd.matrixWorld=dd,hd.raycast(e,fd);for(let e=0,n=fd.length;e<n;e++){let n=fd[e];n.instanceId=i,n.object=this,t.push(n)}fd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ld(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cd(new Float32Array(r*this.count),r,this.count,ur,Tn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vd=new tu,yd=new V(.5,.5),bd=new H,xd=class{constructor(e=new pu,t=new pu,n=new pu,r=new pu,i=new pu,a=new pu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fa,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vd)}intersectsSprite(e){return vd.center.set(0,0,0),vd.radius=.7071067811865476+yd.distanceTo(e.center),vd.applyMatrix4(e.matrixWorld),this.intersectsSphere(vd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(bd.x=r.normal.x>0?e.max.x:e.min.x,bd.y=r.normal.y>0?e.max.y:e.min.y,bd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sd=new os,Cd=class e{constructor(){this.coordinateSystem=fa,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new xd),n[e].setFromProjectionMatrix(Sd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new xd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},wd=class extends hu{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Td=new os,Ed=new bu,ef=new tu,tf=new H,nf=class extends oc{constructor(e=new lu,t=new wd){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ef.copy(n.boundingSphere),ef.applyMatrix4(r),ef.radius+=i,e.ray.intersectsSphere(ef)===!1)return;Td.copy(r).invert(),Ed.copy(e.ray).applyMatrix4(Td);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);tf.fromBufferAttribute(l,n),rf(tf,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)tf.fromBufferAttribute(l,a),rf(tf,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function rf(e,t,n,r,i,a,o){let s=Ed.distanceSqToPoint(e);if(s<n){let n=new H;Ed.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var af=class extends es{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},of=class extends es{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sf=class extends es{constructor(e,t,n=wn,r,i,a,o=pn,s=pn,c,l=cr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cf=class extends sf{constructor(e,t=wn,n=301,r,i,a=pn,o=pn,s,c=cr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lf=class extends es{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},K=class e extends lu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},uf=class e extends lu{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},df=class e extends lu{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ff=class e extends df{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pf=class e extends lu{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},mf=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new os;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(no(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(no(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hf=class extends mf{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gf=class extends hf{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function _f(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var vf=new H,yf=new H,bf=new _f,xf=new _f,Sf=new _f,Cf=class extends mf{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(yf.subVectors(r[0],r[1]).add(r[0]),c=yf);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(vf.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=vf),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),bf.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),xf.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Sf.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(bf.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),xf.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Sf.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(bf.calc(s),xf.calc(s),Sf.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wf(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Tf(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function Ef(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var ep=class extends mf{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ef(e,r.x,i.x,a.x,o.x),Ef(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tp=class extends mf{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ef(e,r.x,i.x,a.x,o.x),Ef(e,r.y,i.y,a.y,o.y),Ef(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},np=class extends mf{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rp=class extends mf{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ip=class extends mf{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Tf(e,r.x,i.x,a.x),Tf(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ap=class extends mf{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Tf(e,r.x,i.x,a.x),Tf(e,r.y,i.y,a.y),Tf(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},op=class extends mf{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(wf(o,s.x,c.x,l.x,u.x),wf(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},sp=Object.freeze({__proto__:null,ArcCurve:gf,CatmullRomCurve3:Cf,CubicBezierCurve:ep,CubicBezierCurve3:tp,EllipseCurve:hf,LineCurve:np,LineCurve3:rp,QuadraticBezierCurve:ip,QuadraticBezierCurve3:ap,SplineCurve:op}),cp=class extends mf{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new sp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new sp[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},lp=class extends cp{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new np(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ip(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ep(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new op([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new hf(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},up=class extends lp{constructor(e){super(e),this.uuid=to(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new lp().fromJSON(n))}return this}};function dp(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=fp(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=yp(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return mp(a,o,n,s,c,l,0),o}function fp(e,t,n,r,i){let a;if(i===gm(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=pm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=pm(i/r|0,e[i],e[i+1],a);return a&&am(a,a.next)&&(mm(a),a=a.next),a}function pp(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(am(n,n.next)||im(n.prev,n,n.next)===0)){if(mm(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function mp(e,t,n,r,i,a,o){if(!e)return;!o&&a&&wp(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?gp(e,r,i,a):hp(e))t.push(c.i,e.i,l.i),mm(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=_p(pp(e),t),mp(e,t,n,r,i,a,2)):o===2&&vp(e,t,n,r,i,a):mp(pp(e),t,n,r,i,a,1);break}}}function hp(e){let t=e.prev,n=e,r=e.next;if(im(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&nm(i,s,a,c,o,l,m.x,m.y)&&im(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gp(e,t,n,r){let i=e.prev,a=e,o=e.next;if(im(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ep(p,m,t,n,r),v=Ep(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&nm(s,u,c,d,l,f,y.x,y.y)&&im(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&nm(s,u,c,d,l,f,b.x,b.y)&&im(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&nm(s,u,c,d,l,f,y.x,y.y)&&im(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&nm(s,u,c,d,l,f,b.x,b.y)&&im(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function _p(e,t){let n=e;do{let r=n.prev,i=n.next.next;!am(r,i)&&om(r,n,n.next,i)&&um(r,i)&&um(i,r)&&(t.push(r.i,n.i,i.i),mm(n),mm(n.next),n=e=i),n=n.next}while(n!==e);return pp(n)}function vp(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&rm(o,e)){let s=fm(o,e);o=pp(o,o.next),s=pp(s,s.next),mp(o,t,n,r,i,a,0),mp(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function yp(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=fp(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(em(o))}i.sort(bp);for(let e=0;e<i.length;e++)n=xp(i[e],n);return n}function bp(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function xp(e,t){let n=Sp(e,t);if(!n)return t;let r=fm(n,e);return pp(r,r.next),pp(n,n.next)}function Sp(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(am(e,n))return n;do{if(am(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&tm(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);um(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Cp(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Cp(e,t){return im(e.prev,e,t.prev)<0&&im(t.next,e,e.next)<0}function wp(e,t,n,r){let i=e;do i.z===0&&(i.z=Ep(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Tp(i)}function Tp(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ep(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function em(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function tm(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function nm(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&tm(e,t,n,r,i,a,o,s)}function rm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!lm(e,t)&&(um(e,t)&&um(t,e)&&dm(e,t)&&(im(e.prev,e,t.prev)||im(e,t.prev,t))||am(e,t)&&im(e.prev,e,e.next)>0&&im(t.prev,t,t.next)>0)}function im(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function am(e,t){return e.x===t.x&&e.y===t.y}function om(e,t,n,r){let i=cm(im(e,t,n)),a=cm(im(e,t,r)),o=cm(im(n,r,e)),s=cm(im(n,r,t));return!!(i!==a&&o!==s||i===0&&sm(e,n,t)||a===0&&sm(e,r,t)||o===0&&sm(n,e,r)||s===0&&sm(n,t,r))}function sm(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function cm(e){return e>0?1:e<0?-1:0}function lm(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&om(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function um(e,t){return im(e.prev,e,e.next)<0?im(e,t,e.next)>=0&&im(e,e.prev,t)>=0:im(e,t,e.prev)<0||im(e,e.next,t)<0}function dm(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function fm(e,t){let n=hm(e.i,e.x,e.y),r=hm(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function pm(e,t,n,r){let i=hm(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function mm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function hm(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gm(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var _m=class{static triangulate(e,t,n=2){return dp(e,t,n)}},vm=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ym(e),bm(n,e);let a=e.length;t.forEach(ym);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,bm(n,t[e]);let o=_m.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ym(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function bm(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var xm=class e extends lu{constructor(e=new up([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new W(r,3)),this.setAttribute(`uv`,new W(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Sm:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!vm.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];vm.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||ba(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let P;if(p===0)P=vm.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=vm.triangulateShape(e,t)}let F=P.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=P[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=P[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=P[e];ie(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=P[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){I(e),I(t),I(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);oe(o[0]),oe(o[1]),oe(o[2])}function ae(e,t,i,a){I(e),I(t),I(a),I(t),I(i),I(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);oe(s[0]),oe(s[1]),oe(s[3]),oe(s[1]),oe(s[2]),oe(s[3])}function I(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function oe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Cm(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new sp[i.type]().fromJSON(i)),new e(r,t.options)}},Sm={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function Cm(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var wm=class e extends pf{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tm=class e extends lu{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=no(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`uv`,new W(o,2)),this.setAttribute(`normal`,new W(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Em=class e extends pf{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},eh=class e extends lu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},th=class e extends lu{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new W(s,3)),this.setAttribute(`normal`,new W(c,3)),this.setAttribute(`uv`,new W(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},nh=class e extends lu{constructor(e=new up([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new W(r,3)),this.setAttribute(`normal`,new W(i,3)),this.setAttribute(`uv`,new W(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;vm.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];vm.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=vm.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return rh(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function rh(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var ih=class e extends lu{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ah(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(sh(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(sh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function oh(e){let t={};for(let n=0;n<e.length;n++){let r=ah(e[n]);for(let e in r)t[e]=r[e]}return t}function sh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ch(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function lh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_o.workingColorSpace}var uh={clone:ah,merge:oh},dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ph=class extends hu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dh,this.fragmentShader=fh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ah(e.uniforms),this.uniformsGroups=ch(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ts().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new po().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new os().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mh=class extends ph{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},hh=class extends hu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gh=class extends hh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return no(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return xa(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){xa(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},_h=class extends hu{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vh=class extends hu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ia,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yh=class extends hu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Sh=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ch=class extends Sh{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ta,endingEnd:ta}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case na:i=e,o=2*t-n;break;case ra:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case na:a=e,s=2*n-t;break;case ra:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wh=class extends Sh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Th=class extends Sh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Eh=class extends Sh{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ng(n,t,g,y,r);i[p]=eg(x,o,_,b,m)}return i}};function eg(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function tg(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ng(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=eg(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=tg(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rg=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bh(t,this.TimeBufferType),this.values=bh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bh(e.times,Array),values:bh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xh(e.settings)&&(n.settings={inTangents:bh(e.settings.inTangents,Array),outTangents:bh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Eh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wi:t=this.InterpolantFactoryMethodDiscrete;break;case Ti:t=this.InterpolantFactoryMethodLinear;break;case Ei:t=this.InterpolantFactoryMethodSmooth;break;case ea:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wi;case this.InterpolantFactoryMethodLinear:return Ti;case this.InterpolantFactoryMethodSmooth:return Ei;case this.InterpolantFactoryMethodBezier:return ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xh(this.settings)&&(ig(this.settings.inTangents,e),ig(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xh(this.settings)&&(ag(this.settings.inTangents,e),ag(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ba(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(ba(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){ba(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){ba(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ma(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){ba(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ei,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ig(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ag(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rg.prototype.ValueTypeName=``,rg.prototype.TimeBufferType=Float32Array,rg.prototype.ValueBufferType=Float32Array,rg.prototype.DefaultInterpolation=Ti;var og=class extends rg{constructor(e,t,n){super(e,t,n)}};og.prototype.ValueTypeName=`bool`,og.prototype.ValueBufferType=Array,og.prototype.DefaultInterpolation=wi,og.prototype.InterpolantFactoryMethodLinear=void 0,og.prototype.InterpolantFactoryMethodSmooth=void 0;var sg=class extends rg{constructor(e,t,n,r){super(e,t,n,r)}};sg.prototype.ValueTypeName=`color`;var cg=class extends rg{constructor(e,t,n,r){super(e,t,n,r)}};cg.prototype.ValueTypeName=`number`;var lg=class extends Sh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)lo.slerpFlat(i,0,a,c-o,a,c,s);return i}},ug=class extends rg{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new lg(this.times,this.values,this.getValueSize(),e)}};ug.prototype.ValueTypeName=`quaternion`,ug.prototype.InterpolantFactoryMethodSmooth=void 0;var dg=class extends rg{constructor(e,t,n){super(e,t,n)}};dg.prototype.ValueTypeName=`string`,dg.prototype.ValueBufferType=Array,dg.prototype.DefaultInterpolation=wi,dg.prototype.InterpolantFactoryMethodLinear=void 0,dg.prototype.InterpolantFactoryMethodSmooth=void 0;var fg=class extends rg{constructor(e,t,n,r){super(e,t,n,r)}};fg.prototype.ValueTypeName=`vector`;var pg=class extends oc{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mg=class extends pg{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(oc.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hg=new os,gg=new H,_g=new H,vg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new os,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xd,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new ts(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gg.setFromMatrixPosition(e.matrixWorld),t.position.copy(gg),_g.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_g),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){hg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hg,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yg=new H,bg=new lo,xg=new H,Sg=class extends oc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new os,this.projectionMatrix=new os,this.projectionMatrixInverse=new os,this.coordinateSystem=fa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yg,bg,xg),xg.x===1&&xg.y===1&&xg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yg,bg,xg.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(yg,bg,xg),xg.x===1&&xg.y===1&&xg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yg,bg,xg.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cg=new H,wg=new V,Tg=new V,Eg=class extends Sg{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cg.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cg.x,Cg.y).multiplyScalar(-e/Cg.z),Cg.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cg.x,Cg.y).multiplyScalar(-e/Cg.z)}getViewSize(e,t){return this.getViewBounds(e,wg,Tg),t.subVectors(Tg,wg)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ea*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},e_=class extends vg{constructor(){super(new Eg(90,1,.5,500)),this.isPointLightShadow=!0}},t_=class extends pg{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new e_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},n_=class extends Sg{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},r_=class extends vg{constructor(){super(new n_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},i_=class extends pg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(oc.DEFAULT_UP),this.updateMatrix(),this.target=new oc,this.shadow=new r_}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},a_=-90,o_=1,s_=class extends oc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Eg(a_,o_,e,t);r.layers=this.layers,this.add(r);let i=new Eg(a_,o_,e,t);i.layers=this.layers,this.add(i);let a=new Eg(a_,o_,e,t);a.layers=this.layers,this.add(a);let o=new Eg(a_,o_,e,t);o.layers=this.layers,this.add(o);let s=new Eg(a_,o_,e,t);s.layers=this.layers,this.add(s);let c=new Eg(a_,o_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},c_=class extends Eg{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},l_=RegExp(`[\\[\\]\\.:\\/]`,`g`),u_=`[^\\[\\]\\.:\\/]`,d_=`((?:WC+[\\/:])*)`.replace(`WC`,u_),f_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,u_),p_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,u_),m_=RegExp(`^`+d_+`([^\\[\\]:\\/]+)?`+f_+p_+`$`),h_=[`material`,`materials`,`bones`,`map`],g_=class{constructor(e,t,n){let r=n||__.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},__=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(l_,``)}static parseTrackName(e){let t=m_.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);h_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){ba(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){ba(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){ba(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){ba(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){ba(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){ba(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){ba(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){ba(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){ba(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){ba(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};__.Composite=g_,__.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},__.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},__.prototype.GetterByBindingType=[__.prototype._getValue_direct,__.prototype._getValue_array,__.prototype._getValue_arrayElement,__.prototype._getValue_toArray],__.prototype.SetterByBindingTypeAndVersioning=[[__.prototype._setValue_direct,__.prototype._setValue_direct_setNeedsUpdate,__.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[__.prototype._setValue_array,__.prototype._setValue_array_setNeedsUpdate,__.prototype._setValue_array_setMatrixWorldNeedsUpdate],[__.prototype._setValue_arrayElement,__.prototype._setValue_arrayElement_setNeedsUpdate,__.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[__.prototype._setValue_fromArray,__.prototype._setValue_fromArray_setNeedsUpdate,__.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function v_(e,t,n,r){let i=y_(r);switch(n){case ar:return e*t;case ur:case dr:return e*t/i.components*i.byteLength;case fr:case pr:return e*t*2/i.components*i.byteLength;case or:return e*t*3/i.components*i.byteLength;case sr:case mr:return e*t*4/i.components*i.byteLength;case hr:case gr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _r:case vr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case br:case Sr:return Math.max(e,16)*Math.max(t,8)/4;case yr:case xr:return Math.max(e,8)*Math.max(t,8)/2;case Cr:case wr:case Er:case ei:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tr:case ti:case ni:case ri:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ii:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ai:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case oi:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case si:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ci:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case li:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ui:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case di:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case fi:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case pi:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case mi:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case hi:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gi:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _i:case vi:case yi:return Math.ceil(e/4)*Math.ceil(t/4)*16;case bi:case xi:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Si:case Ci:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function y_(e){switch(e){case yn:case bn:return{byteLength:1,components:1};case Sn:case xn:case En:return{byteLength:2,components:1};case er:case tr:return{byteLength:2,components:4};case wn:case Cn:case Tn:return{byteLength:4,components:1};case rr:case ir:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function b_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function x_(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var S_={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},q={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new po},alphaMap:{value:null},alphaMapTransform:{value:new po},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new po}},envmap:{envMap:{value:null},envMapRotation:{value:new po},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new po}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new po}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new po},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new po},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new po},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new po}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new po}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new po}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new po},alphaTest:{value:0},uvTransform:{value:new po}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new po},alphaMap:{value:null},alphaMapTransform:{value:new po},alphaTest:{value:0}}},C_={basic:{uniforms:oh([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:S_.meshbasic_vert,fragmentShader:S_.meshbasic_frag},lambert:{uniforms:oh([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:S_.meshlambert_vert,fragmentShader:S_.meshlambert_frag},phong:{uniforms:oh([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:S_.meshphong_vert,fragmentShader:S_.meshphong_frag},standard:{uniforms:oh([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:S_.meshphysical_vert,fragmentShader:S_.meshphysical_frag},toon:{uniforms:oh([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new U(0)}}]),vertexShader:S_.meshtoon_vert,fragmentShader:S_.meshtoon_frag},matcap:{uniforms:oh([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:S_.meshmatcap_vert,fragmentShader:S_.meshmatcap_frag},points:{uniforms:oh([q.points,q.fog]),vertexShader:S_.points_vert,fragmentShader:S_.points_frag},dashed:{uniforms:oh([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:S_.linedashed_vert,fragmentShader:S_.linedashed_frag},depth:{uniforms:oh([q.common,q.displacementmap]),vertexShader:S_.depth_vert,fragmentShader:S_.depth_frag},normal:{uniforms:oh([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:S_.meshnormal_vert,fragmentShader:S_.meshnormal_frag},sprite:{uniforms:oh([q.sprite,q.fog]),vertexShader:S_.sprite_vert,fragmentShader:S_.sprite_frag},background:{uniforms:{uvTransform:{value:new po},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:S_.background_vert,fragmentShader:S_.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new po}},vertexShader:S_.backgroundCube_vert,fragmentShader:S_.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:S_.cube_vert,fragmentShader:S_.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:S_.equirect_vert,fragmentShader:S_.equirect_frag},distance:{uniforms:oh([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:S_.distance_vert,fragmentShader:S_.distance_frag},shadow:{uniforms:oh([q.lights,q.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:S_.shadow_vert,fragmentShader:S_.shadow_frag}};C_.physical={uniforms:oh([C_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new po},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new po},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new po},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new po},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new po},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new po},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new po},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new po},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new po},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new po},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new po},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new po},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new po}}]),vertexShader:S_.meshphysical_vert,fragmentShader:S_.meshphysical_frag};var w_={r:0,b:0,g:0},T_=new os,E_=new po;E_.set(-1,0,0,0,1,0,0,0,1);function e1(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(w_,lh(e)),n.buffers.color.setClear(w_.r,w_.g,w_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new K(1,1,1),new ph({name:`BackgroundCubeMaterial`,uniforms:ah(C_.backgroundCube.uniforms),vertexShader:C_.backgroundCube.vertexShader,fragmentShader:C_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(T_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(E_),l.material.toneMapped=_o.getTransfer(i.colorSpace)!==ca,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new eh(2,2),new ph({name:`BackgroundMaterial`,uniforms:ah(C_.background.uniforms),vertexShader:C_.background.vertexShader,fragmentShader:C_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_o.getTransfer(i.colorSpace)!==ca,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function t1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function n1(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function r1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function i1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new pu,s=new po,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var a1=class extends rs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new af(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new K(5,5,5),i=new ph({name:`CubemapFromEquirect`,uniforms:ah(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=gn),new s_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},o1=256,s1=3,c1=20,l1=256,u1=16,d1=3,f1=new H,p1=new U,m1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new s_(1,10,null),this._boxMesh=new G(new K(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=f1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(p1));let h=new s_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(o1,ao(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?o1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=h1(e,!1,!1),n=Math.log2(e)-s1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=h1(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=x1()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=b1()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_1(),this._integrationMaterial=v1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/u1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-d1)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(l1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=y1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function h1(e,t,n){return new a1(e,{minFilter:vn,generateMipmaps:t,type:En,colorSpace:oa,depthBuffer:n})}function g1(e,t,n){return new ph({name:e,uniforms:t,vertexShader:S_.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _1(){return g1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function v1(){return g1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:u1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function y1(){return g1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function b1(){return g1(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function x1(){return g1(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function S1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new a1(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new m1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new m1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function C1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&xa(`WebGLRenderer: `+e+` extension not supported.`),t}}}function w1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?wl:Cl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function T1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function E1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ba(`WebGLInfo: Unknown draw mode:`,r)}}}}function e0(e,t,n){let r=new WeakMap,i=new ts;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new is(h,p,m,u);g.type=Tn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function t0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var n0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function r0(e,t,n,r,i,a){let o=new rs(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new lu;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new mh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new n_(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new rs(t,n,{type:En,depthBuffer:!1,stencilBuffer:!1}),c=new rs(t,n,{type:En,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sf(t,n),a===!0&&(l.format=lr,l.type=nr)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_o.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=n0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var i0=new es,a0=new sf(1,1),o0=new cf(1),s0=new is,c0=new as,l0=new af,u0=[],d0=[],f0=new Float32Array(16),p0=new Float32Array(9),m0=new Float32Array(4);function h0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=u0[i];if(a===void 0&&(a=new Float32Array(i),u0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function g0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function v0(e,t){let n=d0[t];n===void 0&&(n=new Int32Array(t),d0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function y0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function b0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g0(n,t))return;e.uniform2fv(this.addr,t),_0(n,t)}}function x0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(g0(n,t))return;e.uniform3fv(this.addr,t),_0(n,t)}}function S0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g0(n,t))return;e.uniform4fv(this.addr,t),_0(n,t)}}function C0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_0(n,t)}else{if(g0(n,r))return;m0.set(r),e.uniformMatrix2fv(this.addr,!1,m0),_0(n,r)}}function w0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_0(n,t)}else{if(g0(n,r))return;p0.set(r),e.uniformMatrix3fv(this.addr,!1,p0),_0(n,r)}}function T0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_0(n,t)}else{if(g0(n,r))return;f0.set(r),e.uniformMatrix4fv(this.addr,!1,f0),_0(n,r)}}function E0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ev(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g0(n,t))return;e.uniform2iv(this.addr,t),_0(n,t)}}function tv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g0(n,t))return;e.uniform3iv(this.addr,t),_0(n,t)}}function nv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g0(n,t))return;e.uniform4iv(this.addr,t),_0(n,t)}}function rv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function iv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g0(n,t))return;e.uniform2uiv(this.addr,t),_0(n,t)}}function av(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g0(n,t))return;e.uniform3uiv(this.addr,t),_0(n,t)}}function ov(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g0(n,t))return;e.uniform4uiv(this.addr,t),_0(n,t)}}function sv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function cv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?sv(a0):i0,n.setTexture2D(t||a,i)}function lv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||c0,i)}function uv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?sv(o0):l0,n.setTextureCube(t||a,i)}function dv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||s0,i)}function fv(e){switch(e){case 5126:return y0;case 35664:return b0;case 35665:return x0;case 35666:return S0;case 35674:return C0;case 35675:return w0;case 35676:return T0;case 5124:case 35670:return E0;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return rv;case 36294:return iv;case 36295:return av;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return dv}}function pv(e,t){e.uniform1fv(this.addr,t)}function mv(e,t){let n=h0(t,this.size,2);e.uniform2fv(this.addr,n)}function hv(e,t){let n=h0(t,this.size,3);e.uniform3fv(this.addr,n)}function gv(e,t){let n=h0(t,this.size,4);e.uniform4fv(this.addr,n)}function _v(e,t){let n=h0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vv(e,t){let n=h0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yv(e,t){let n=h0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bv(e,t){e.uniform1iv(this.addr,t)}function xv(e,t){e.uniform2iv(this.addr,t)}function Sv(e,t){e.uniform3iv(this.addr,t)}function Cv(e,t){e.uniform4iv(this.addr,t)}function wv(e,t){e.uniform1uiv(this.addr,t)}function Tv(e,t){e.uniform2uiv(this.addr,t)}function Ev(e,t){e.uniform3uiv(this.addr,t)}function ey(e,t){e.uniform4uiv(this.addr,t)}function ty(e,t,n){let r=this.cache,i=t.length,a=v0(n,i),o;g0(r,a)||(e.uniform1iv(this.addr,a),_0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?sv(a0):i0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ny(e,t,n){let r=this.cache,i=t.length,a=v0(n,i);g0(r,a)||(e.uniform1iv(this.addr,a),_0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||c0,a[e])}function ry(e,t,n){let r=this.cache,i=t.length,a=v0(n,i),o;g0(r,a)||(e.uniform1iv(this.addr,a),_0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?sv(o0):l0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function iy(e,t,n){let r=this.cache,i=t.length,a=v0(n,i);g0(r,a)||(e.uniform1iv(this.addr,a),_0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||s0,a[e])}function ay(e){switch(e){case 5126:return pv;case 35664:return mv;case 35665:return hv;case 35666:return gv;case 35674:return _v;case 35675:return vv;case 35676:return yv;case 5124:case 35670:return bv;case 35667:case 35671:return xv;case 35668:case 35672:return Sv;case 35669:case 35673:return Cv;case 5125:return wv;case 36294:return Tv;case 36295:return Ev;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return iy}}var oy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fv(t.type)}},sy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ay(t.type)}},cy=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ly=/(\w+)(\])?(\[|\.)?/g;function uy(e,t){e.seq.push(t),e.map[t.id]=t}function dy(e,t,n){let r=e.name,i=r.length;for(ly.lastIndex=0;;){let a=ly.exec(r),o=ly.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){uy(n,l===void 0?new oy(s,e,t):new sy(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new cy(s),uy(n,e)),n=e}}}var fy=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);dy(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function py(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var my=37297,hy=0;function gy(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var _y=new po;function vy(e){_o._getMatrix(_y,_o.workingColorSpace,e);let t=`mat3( ${_y.elements.map(e=>e.toFixed(4))} )`;switch(_o.getTransfer(e)){case sa:return[t,`LinearTransferOETF`];case ca:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function yy(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+gy(e.getShaderSource(t),r)}return i}var by={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},xy=new H;function Sy(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Cy(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function wy(e){return e!==``}function Ty(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ey(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e2=/^[ \t]*#include +<([\w\d./]+)>/gm;function t2(e){return e.replace(e2,n2)}function n2(e,t){let n=S_[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return t2(n)}var r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i2(e){return e.replace(r2,a2)}function a2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function o2(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var s2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},c2={302:`ENVMAP_MODE_REFRACTION`},l2={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function u2(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return s2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:c2[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:l2[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(wy).join(`
`),p=Sy(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(wy).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(wy).join(`
`)).length>0&&(g+=`
`)):(h=[o2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(wy).join(`
`),g=[o2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:S_.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=by[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,S_.colorspace_pars_fragment,function(e,t){let n=vy(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_o.getLuminanceCoefficients(xy),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${xy.x.toFixed(4)}, ${xy.y.toFixed(4)}, ${xy.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(wy).join(`
`)),o=t2(o),o=Ty(o,n),o=Ey(o,n),s=t2(s),s=Ty(s,n),s=Ey(s,n),o=i2(o),s=i2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=py(i,i.VERTEX_SHADER,v),x=py(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=yy(i,b,`vertex`),n=yy(i,x,`fragment`);ba(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new fy(i,m),w=Cy(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,my)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=hy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var d2=0,f2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new p2(e),t.set(e,n)),n}},p2=class{constructor(e){this.id=d2++,this.code=e,this.usedTimes=0}};function m2(e,t,n,r,i,a){let o=new _s,s=new f2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=C_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,L=fe&&!!i.diffuseRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,R=ge&&!!i.sheenRoughnessMap,Te=!!i.specularMap,z=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=_e&&!!i.transmissionMap,tt=_e&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:_o.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?ct.length-1:null,envMapSize:ne?ct[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:I,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:L,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:R,specularMap:Te,specularColorMap:z,specularIntensityMap:Ee,transmission:_e,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:R&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:z&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&_o.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&_o.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=C_[t];n=uh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new u2(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function h2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function g2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||g2),r.length>1&&r.sort(t||_2),i.length>1&&i.sort(t||_2)}}}function y2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new v2,e.set(t,[i])):n>=r.length?(i=new v2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function b2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new U};break;case`SpotLight`:n={position:new H,direction:new H,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function x2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var S2=0;function C2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w2(e){let t=new b2,n=x2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new os,o=new os;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(C2);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=S2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function T2(e){let t=new w2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function E2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T2(e),t.set(n,[a])):r>=i.length?(a=new T2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var e4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,n4=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],r4=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],i4=new os,a4=new H,o4=new H;function s4(e,t,n){let r=new xd,i=new V,a=new V,o=new ts,s=new vh,c=new yh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ph({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:e4,fragmentShader:t4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new lu;m.setAttribute(`position`,new Sl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new G(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new rs(i.x,i.y,{format:fr,type:En,minFilter:gn,magFilter:gn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new sf(i.x,i.y,Tn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=cr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=pn,d.map.depthTexture.magFilter=pn}else l.isPointLight?(d.map=new a1(i.x),d.map.depthTexture=new cf(i.x,wn)):(d.map=new rs(i.x,i.y),d.map.depthTexture=new sf(i.x,i.y,wn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=cr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=gn,d.map.depthTexture.magFilter=gn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=pn,d.map.depthTexture.magFilter=pn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),a4.setFromMatrixPosition(l.matrixWorld),e.position.copy(a4),o4.copy(e.position),o4.add(n4[t]),e.up.copy(r4[t]),e.lookAt(o4),e.updateMatrixWorld(),n.makeTranslation(-a4.x,-a4.y,-a4.z),i4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(i4,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new rs(i.x,i.y,{format:fr,type:En}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function c4(e,t){let n=new function(){let t=!1,n=new ts,r=null,i=new ts(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ca[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new ts().fromArray(P),ne=new ts().fromArray(F);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ae(e.CULL_FACE),ce(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ba(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ba(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ba(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ba(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?I(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:I,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){ba(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){ba(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){ba(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){ba(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){ba(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){ba(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){ba(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){ba(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ba(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ba(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function l4(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ha(`canvas`)}function v(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?sa:_o.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ee=0;function P(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ne={[un]:e.REPEAT,[dn]:e.CLAMP_TO_EDGE,[fn]:e.MIRRORED_REPEAT},re={[pn]:e.NEAREST,[mn]:e.NEAREST_MIPMAP_NEAREST,[hn]:e.NEAREST_MIPMAP_LINEAR,[gn]:e.LINEAR,[_n]:e.LINEAR_MIPMAP_NEAREST,[vn]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function I(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=P(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=I(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=_o.getPrimaries(_o.workingColorSpace),r=o.colorSpace===``?null:_o.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=_e(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===lr,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&se(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=v_(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=v_(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ve(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ve(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,o,s){if(o.image.length!==6)return;let c=I(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=_o.getPrimaries(_o.workingColorSpace),r=o.colorSpace===``?null:_o.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=_e(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===lr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=he(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_o.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ba(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ge(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),de(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),ue(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function u4(e,t){return{convert:function(n,r=``){let i,a=_o.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var d4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,p4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ph({vertexShader:d4,fragmentShader:f4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new eh(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},m4=class extends wa{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new p4,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new Eg;T.viewport=new ts;let E=new Eg;E.viewport=new ts;let D=[T,E],O=new c_,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new lc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new lc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new lc,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?lr:cr,a=_.stencil?nr:wn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new rs(d.textureWidth,d.textureHeight,{format:sr,type:yn,depthTexture:new sf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new rs(f.framebufferWidth,f.framebufferHeight,{format:sr,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),P(e,O,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=eo*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,te=new b_;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Eg,o.layers.enable(n),o.viewport=new ts,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new lf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},h4=new os,g4=new po;g4.set(-1,0,0,0,1,0,0,0,1);function _4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(h4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(g4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,lh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function v4(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var y4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),b4=null;function x4(){return b4===null&&(b4=new cd(y4,16,16,fr,En),b4.name=`DFG_LUT`,b4.minFilter=gn,b4.magFilter=gn,b4.wrapS=dn,b4.wrapT=dn,b4.generateMipmaps=!1,b4.needsUpdate=!0),b4}var S4=class{constructor(e={}){let{canvas:t=ga(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=yn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([mr,pr,dr]),g=new Set([yn,wn,Sn,nr,er,tr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=aa;let j=0,M=0,N=null,ee=-1,P=null,F=new ts,te=new ts,ne=null,re=new U(0),ie=0,ae=t.width,I=t.height,oe=1,se=null,ce=null,le=new ts(0,0,ae,I),ue=new ts(0,0,ae,I),de=!1,fe=new xd,pe=new Cd,me=!1,he=!1,ge=new os,_e=new H,ve=new ts,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return N===null?oe:1}let L=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,R,Te,z,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,yt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,xt,!1),L===null){let t=`webgl2`;if((L=Se(t,e))===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_t()}catch(e){throw t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),ba(`WebGLRenderer: `+e.message),e}function _t(){Ce=new C1(L),Ce.init(),mt=new u4(L,Ce),we=new r1(L,Ce,e,mt),R=new c4(L,Ce),we.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Te=new E1(L),z=new h2,Ee=new l4(L,Ce,R,z,we,mt,Te),et=new S1(T),tt=new x_(L),ht=new t1(L,tt),nt=new w1(L,tt,Te,ht),rt=new t0(L,nt,tt,ht,Te),dt=new e0(L,we,Ee),ct=new i1(z),it=new m2(T,et,Ce,we,ht,ct),at=new _4(T,z),ot=new y2,st=new E2(Ce),ut=new e1(T,et,R,rt,p,s),lt=new s4(T,rt,we),gt=new v4(L,Te,we,R),ft=new n1(L,Ce,Te),pt=new T1(L,Ce,Te),Te.programs=it.programs,T.capabilities=we,T.extensions=Ce,T.properties=z,T.renderLists=ot,T.shadowMap=lt,T.state=R,T.info=Te}m!==1009&&(w=new r0(m,t.width,t.height,o,r,i));let vt=new m4(T,L);this.xr=vt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&(oe=e,this.setSize(ae,I,!1))},this.getSize=function(e){return e.set(ae,I)},this.setSize=function(e,n,r=!0){vt.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,I=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*oe,I*oe).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,I=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)ba(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),R.viewport(F.copy(le).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.scissor(te.copy(ue).multiplyScalar(xe()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){R.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),ut.dispose(),ot.dispose(),st.dispose(),Ee.dispose(),z.dispose(),et.dispose(),rt.dispose(),nt.dispose(),ht.dispose(),gt.dispose(),it.dispose(),vt.dispose(),vt.removeEventListener(`sessionstart`,Tt),vt.removeEventListener(`sessionend`,Et),en.stop()};function yt(e){e.preventDefault(),va(`WebGLRenderer: Context Lost.`),E=!0}function bt(){va(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;_t(),Te.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function xt(e){ba(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function St(e){let t=e.target;t.removeEventListener(`dispose`,St),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){it.releaseProgram(e)}),e.isShaderMaterial&&it.releaseShaderCache(e))})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=fn(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ht.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=tt.get(c),(g=pt).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tt.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ct(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,cn(e,t,r),e.side=0,e.needsUpdate=!0,cn(e,t,r),e.side=2):cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=st.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,(me=ct.init(this.clippingPlanes,he))===!0&&ct.setGlobalState(this.clippingPlanes,t),D!==null&&lt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ct(o,n,t,e),r.add(o)}else Ct(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let wt=null;function Tt(){en.stop()}function Et(){en.start()}let en=new b_;en.setAnimationLoop(function(e){wt&&wt(e)}),typeof self<`u`&&en.setContext(self),this.setAnimationLoop=function(e){wt=e,vt.setAnimationLoop(e),e===null?en.stop():en.start()},vt.addEventListener(`sessionstart`,Tt),vt.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ba(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=vt.enabled===!0&&vt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(t),t=vt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=st.get(e,C.length),x.init(t),x.state.textureUnits=Ee.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(ge,fa,t.reversedDepth),he=this.localClippingEnabled,me=ct.init(this.clippingPlanes,he),b=ot.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&tn(e,t,-1/0,T.sortObjects)}tn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),(be=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1)&&ut.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&ct.beginShadows();let i=x.state.shadowsArray;if(lt.render(i,e,t),me===!0&&ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)rn(n,r,e,i[t]);be&&ut.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];nn(b,e,n,n.viewport)}}else r.length>0&&rn(n,r,e,t),be&&ut.render(e),nn(b,e,t)}N!==null&&M===0&&(Ee.updateMultisampleRenderTarget(N),Ee.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ht.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],Ee.setTextureUnits(x.state.textureUnits),me===!0&&ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function tn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=rt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=rt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)tn(i[e],t,n,r)}function nn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&ct.setGlobalState(T.clippingPlanes,n),r&&R.viewport(F.copy(r)),i.length>0&&an(i,t,n),a.length>0&&an(a,t,n),o.length>0&&an(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function rn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new rs(1,1,{generateMipmaps:!0,type:e?En:yn,minFilter:vn,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_o.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),be&&ut.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&ct.setGlobalState(T.clippingPlanes,r),an(e,n,r),Ee.updateMultisampleRenderTarget(a),Ee.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,on(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ee.updateMultisampleRenderTarget(a),Ee.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function an(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&on(o,t,n,s,l,c)}}function on(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function cn(e,t,n){t.isScene!==!0&&(t=ye);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=it.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=it.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=et.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,St),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return dn(e,s),d}else s.uniforms=it.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=it.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ct.uniform),dn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ln(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function un(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=fy.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function dn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function fn(e,t,n,r,i){t.isScene!==!0&&(t=ye),Ee.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:_o.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=et.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==P)){let t=e===P&&r.id===ee;ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ct.numPlanes||v.numIntersection!==ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?ln(r,t,i,s,h):cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||P!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,Ee),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,Ee),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,Ee),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,Ee)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,Ee))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,Ee),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,Ee),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,Ee));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&dt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=x4()),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&pn(j,k),a&&r.fog===!0&&at.refreshFogUniforms(j,a),at.refreshMaterialUniforms(j,r,oe,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}fy.upload(L,un(v),j,Ee)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(fy.upload(L,un(v),j,Ee),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];gt.update(n,w),gt.bind(n,w)}}return w}function pn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,R.viewport(F),R.scissor(te),R.setScissorTest(ne),ee=-1;return}if(o.__webglFramebuffer===void 0)Ee.setupRenderTarget(e);else if(o.__hasExternalTextures)Ee.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ee.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ee.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else F.copy(le).multiplyScalar(oe).floor(),te.copy(ue).multiplyScalar(oe).floor(),ne=de;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(F),R.scissor(te),R.setScissorTest(ne),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function mn(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ba(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=mn(o);if(u.__formatReadable===!1){ba(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ba(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,mt.convert(c),mt.convert(l),a)}finally{let e=N===null?null:z.get(N).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=mn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,mt.convert(l),mt.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=N===null?null:z.get(N).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Sa(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ee.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mt.convert(t.format),_=mt.convert(t.type),v;t.isData3DTexture?(Ee.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ee.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(Ee.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&Ee.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ee.setTextureCube(e,0):e.isData3DTexture?Ee.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ee.setTexture2DArray(e,0):Ee.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,R.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return fa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_o._getDrawingBufferColorSpace(e),t.unpackColorSpace=_o._getUnpackColorSpace()}},C4=[{name:`runway`,a:[-3500,3.5,3650],b:[-2100,70,3650],bankDeg:0},{name:`downtown`,a:[-700,420,-600],b:[-700,420,-3400],bankDeg:25},{name:`mountains`,a:[-8200,3100,3e3],b:[-10400,3100,4600],bankDeg:20},{name:`sea`,a:[4300,500,2500],b:[6e3,500,2500],bankDeg:15},{name:`carrier`,a:[7e3,220,2200],b:[7300,220,300],bankDeg:10},{name:`overview`,a:[2e3,5200,9e3],b:[1e3,5200,6500],bankDeg:0}],w4={warmupS:1.2,measureS:4,fixedDt:1/60,watchdogMs:100,pumpTickMs:16,probeFrames:24,probeWarmFrames:8},T4=new lo,E4=new gs(0,0,0,`YXZ`),e3=new H;function t3(e){return e.length?e.reduce((e,t)=>e+t,0)/e.length:0}function n3(e){if(!e.length)return 0;let t=[...e].sort((e,t)=>e-t);return t[Math.min(t.length-1,Math.floor(t.length*.95))]}var r3=class{host;gl;timer;pending=[];segIndex=0;segT=0;sample=null;lastRenderAt=performance.now();lastFrameAt=0;finished=!1;results=[];overlay;probe;probing=!1;watchdog;constructor(e,t){this.host=e,this.probe=t===`probe`,this.gl=e.renderer.getContext(),this.timer=this.gl.getExtension(`EXT_disjoint_timer_query_webgl2`),this.overlay=document.createElement(`div`),Object.assign(this.overlay.style,{position:`fixed`,left:`8px`,top:`8px`,zIndex:`9999`,font:`12px/1.35 monospace`,color:`#eaffea`,background:`rgba(0,0,0,0.72)`,padding:`8px 10px`,whiteSpace:`pre`,pointerEvents:`none`,borderRadius:`4px`}),document.body.appendChild(this.overlay),this.wrapRender(),this.watchdog=window.setInterval(()=>{!this.finished&&!this.probing&&performance.now()-this.lastRenderAt>w4.watchdogMs&&this.pump(w4.fixedDt)},w4.pumpTickMs),this.applyPose(),this.show(`bench: starting (${this.timer?`GPU timer ok`:`no GPU timer`})`)}pumping=!1;pump(e){this.pumping=!0;try{this.host.pump(e)}finally{this.pumping=!1}}get done(){return this.finished}wrapRender(){let e=this.host.renderer,t=e.render.bind(e),n=this.gl,r=new Uint8Array(4);e.render=(i,a)=>{this.pollQueries();let o=this.probing?null:this.sample,s=null;this.timer&&(s=n.createQuery())&&n.beginQuery(this.timer.TIME_ELAPSED_EXT,s),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,r);let c=performance.now();t(i,a),s&&this.timer&&(n.endQuery(this.timer.TIME_ELAPSED_EXT),this.pending.push({q:s,sample:o})),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,r);let l=performance.now()-c;this.lastSyncMs=l,this.pumping||(this.lastRenderAt=performance.now()),o&&(o.syncMs.push(l),o.calls+=e.info.render.calls,o.tris+=e.info.render.triangles,o.n++)}}lastSyncMs=0;lastGpuMs=null;pollQueries(){if(!this.timer)return;let e=this.gl,t=e.getParameter(this.timer.GPU_DISJOINT_EXT);for(;this.pending.length;){let n=this.pending[0];if(!e.getQueryParameter(n.q,e.QUERY_RESULT_AVAILABLE))break;let r=e.getQueryParameter(n.q,e.QUERY_RESULT);e.deleteQuery(n.q),this.pending.shift(),t||(this.lastGpuMs=r/1e6,n.sample?.gpuMs.push(r/1e6))}}update(){if(this.finished||this.probing)return;let e=performance.now(),t=C4[this.segIndex];this.sample&&this.lastFrameAt&&this.sample.frameMs.push(e-this.lastFrameAt),this.lastFrameAt=e,this.segT+=w4.fixedDt,!this.sample&&this.segT>=w4.warmupS&&(this.sample={frameMs:[],syncMs:[],gpuMs:[],calls:0,tris:0,n:0}),this.segT>=w4.warmupS+w4.measureS?this.endSegment(t):(this.probe&&this.sample&&!this.probing&&this.segT>=w4.warmupS+w4.measureS*.5&&!this.probedThis&&(this.probedThis=!0,this.runProbes(t)),this.applyPose(),this.show(`bench ${this.segIndex+1}/${C4.length} ${t.name} ${this.sample?`measuring`:`warm-up`}
sync ${this.lastSyncMs.toFixed(1)} ms  gpu ${this.lastGpuMs?.toFixed(1)??`-`} ms  calls ${this.host.renderer.info.render.calls}  tris ${(this.host.renderer.info.render.triangles/1e3).toFixed(0)}k
`+this.table()))}probedThis=!1;probeResults;applyPose(){let e=C4[this.segIndex],t=Math.min(1,this.segT/(w4.warmupS+w4.measureS)),n=this.host.aircraft,r=n.body.pos;r.set(e.a[0]+(e.b[0]-e.a[0])*t,e.a[1]+(e.b[1]-e.a[1])*t,e.a[2]+(e.b[2]-e.a[2])*t),e3.set(e.b[0]-e.a[0],e.b[1]-e.a[1],e.b[2]-e.a[2]);let i=e3.length(),a=i/(w4.warmupS+w4.measureS);e3.divideScalar(i);let o=Math.atan2(e3.x,-e3.z),s=Math.asin(e3.y),c=e.bankDeg*Math.PI/180*Math.sin(t*Math.PI*2);E4.set(s,-o,-c,`YXZ`),T4.setFromEuler(E4),n.body.quat.copy(T4),n.body.vel.copy(e3).multiplyScalar(a),n.prevPos.copy(r),n.prevQuat.copy(T4),n.tel.speed=a,n.crashed=null}endSegment(e){let t=this.sample;this.results.push({name:e.name,avgFrameMs:t3(t.frameMs),p95FrameMs:n3(t.frameMs),avgSyncMs:t3(t.syncMs),p95SyncMs:n3(t.syncMs),avgGpuMs:t.gpuMs.length?t3(t.gpuMs):null,calls:Math.round(t.calls/Math.max(1,t.n)),tris:Math.round(t.tris/Math.max(1,t.n)),probes:this.probeResults}),this.probeResults=void 0,this.probedThis=!1,this.sample=null,this.segT=0,this.segIndex++,this.segIndex>=C4.length?this.finish():this.applyPose()}async runProbes(e){this.probing=!0;let t=this.host.renderer,n={},r=async(e,t,r)=>{t();for(let e=0;e<w4.probeWarmFrames;e++)this.pump(0);await this.flushQueries();let i=[],a=[];for(let e=0;e<w4.probeFrames;e++)this.pump(0),i.push(this.lastSyncMs),await this.flushQueries(),this.lastGpuMs!==null&&a.push(this.lastGpuMs),this.lastGpuMs=null;n[e]={syncMs:i3(i),gpuMs:a.length?i3(a):null},r()},i=t.getPixelRatio(),a=t.shadowMap.enabled;await r(`base`,()=>{},()=>{}),a&&await r(`noShadows`,()=>{t.shadowMap.enabled=!1},()=>{t.shadowMap.enabled=!0}),await r(`pr1`,()=>{t.setPixelRatio(1),t.setSize(window.innerWidth,window.innerHeight)},()=>{t.setPixelRatio(i),t.setSize(window.innerWidth,window.innerHeight)});for(let[e,t]of Object.entries(this.host.layers)){let n=t.visible;await r(`no-${e}`,()=>{t.visible=!1},()=>{t.visible=n})}this.probeResults=n,console.log(`[bench] probe ${e.name}`,n),this.lastFrameAt=0,this.probing=!1}async flushQueries(){if(this.timer)for(let e=0;e<50&&this.pending.length;e++)await new Promise(e=>setTimeout(e,2)),this.pollQueries()}table(){return[`segment     frame avg/p95   sync avg/p95    gpu    calls   tris`,...this.results.map(e=>`${e.name.padEnd(11)} ${e.avgFrameMs.toFixed(1).padStart(5)}/${e.p95FrameMs.toFixed(1).padStart(5)}  ${e.avgSyncMs.toFixed(1).padStart(5)}/${e.p95SyncMs.toFixed(1).padStart(5)}  ${(e.avgGpuMs?.toFixed(1)??`-`).padStart(5)}  ${String(e.calls).padStart(5)}  ${(e.tris/1e3).toFixed(0).padStart(4)}k`)].join(`
`)}finish(){this.finished=!0,clearInterval(this.watchdog);let e=this.host.renderer,t=this.results,n={pixelRatio:e.getPixelRatio(),size:[e.domElement.width,e.domElement.height],shadows:e.shadowMap.enabled,gpuTimer:!!this.timer,renderer:a3(this.gl),meanSyncMs:t3(t.map(e=>e.avgSyncMs)),meanGpuMs:this.timer?t3(t.map(e=>e.avgGpuMs??0)):null,segments:t};window.__bench=n,console.log(`[bench] done`,JSON.stringify(n)),console.table(t.map(({probes:e,...t})=>t));let r=``;if(this.probe)for(let e of t){if(!e.probes)continue;let t=e.probes.base;r+=`
${e.name}: `+Object.entries(e.probes).map(([e,n])=>{let r=n.gpuMs??n.syncMs,i=t.gpuMs??t.syncMs;return e===`base`?`base ${r.toFixed(1)}`:`${e} ${(r-i).toFixed(1)}`}).join(`  `)}this.show(`bench done  ${n.size[0]}x${n.size[1]} pr ${n.pixelRatio} shadows ${n.shadows}
${n.renderer}
mean sync ${n.meanSyncMs.toFixed(1)} ms  mean gpu ${n.meanGpuMs?.toFixed(1)??`-`} ms
`+this.table()+r)}show(e){this.overlay.textContent=e}};function i3(e){if(!e.length)return 0;let t=[...e].sort((e,t)=>e-t);return t[Math.floor(t.length/2)]}function a3(e){let t=e.getExtension(`WEBGL_debug_renderer_info`);return String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER))}var J={physics:{stepHz:120,gravity:9.81,crashSweepSpacingM:2,crashSweepMaxSamples:4},atmosphere:{rho0:1.225,scaleHeightM:8500,thrustLapse:.7},aero:{liftSlope:5,cl0:.15,stallAoaDeg:17,stallWidthDeg:8,flatPlateLift:.9,cd0:.035,oswald:.8,flatPlateDrag:1.2,airbrakeCd:.08,gearCd:.015,sideForceSlope:4,sideForceDrag:.25},groundEffect:{maxHeightSpans:1,liftGain:.12,inducedMin:.35},stability:{cm0:.04,cmAlpha:-.8,cmq:-18,cmElevator:.35,clp:-.45,clBeta:-.05,clAileron:.05,cnBeta:.12,cnr:-.45,cnRudder:.02,minDampingSpeed:8,baseAngularDamping:.05},engine:{cruiseThrottle:.6,groundThrottle:0,spoolRate:.8},heat:{highThrottleStart:.85,highThrottleRate:.04,afterburnerRate:.1,coolRate:.05,ramGain:.4,ramRefSpeedMs:150,recoverBelow:.55,overheatThrustScale:.6,thrustScaleRate:2,afterburnerSpoolS:.3,afterburnerTrigger:.95},gLoad:{doseFullGS:9,blackoutExponent:2.5,authorityFadeStart:.8,minAuthority:.15},structure:{limiterMargin:.95,damagePerOverload:2.5},controls:{stickDeadZone:.12,triggerDeadZone:.05,stickExpo:.35,gamepadSmoothing:.04,keyboardRampUp:4,keyboardRampDown:6},assists:{stability:.7,pitchHold:1,autoLevelMaxBankDeg:45,autoLevelGain:.6,aoaLimiter:1,aoaLimitMarginDeg:1,gLimit:9,turnCoordination:.8,boundsReturn:1,carrierApproach:.5,approachSpeedFactor:1.3,approachLateralGain:.006,approachMaxInterceptDeg:15,approachMaxBankDeg:25,approachHeightGain:.004,approachMaxGlideCorrDeg:3,approachVsGain:.03,approachSpeedGain:.08},damage:{engineThrustLoss:.8,wingLiftLoss:.45,wingRollAsym:.03,wingYawAsym:.008,wingDrag:.02,tailControlLoss:.65,aileronLoss:.5},gear:{springK:12e4,damperC:15e3,rollingFriction:.02,brakeFriction:.7,lateralFriction:.9,slipSpeed:.5,steerMaxDeg:35,steerFadeSpeed:40,maxSinkRate:7,autoRetractHeightM:40},carrier:{speedMs:12,turnRateDegS:1,yawAccelDegS2:.1,turnHeelGain:1,patrolRadiusM:1200,patrolTurnUntilDeg:50,probeAheadM:1500,probeIntervalS:1,minDepthM:9,rollAmpDeg:.35,rollPeriodS:11,pitchAmpDeg:.15,pitchPeriodS:8,heaveAmpM:.25,heavePeriodS:9,hullDepthM:2,catapultSpeedMs:72,catapultStrokeS:2,catapultTrigger:.5,shuttleK:40,shuttleC:12,arrestDistanceM:95,arrestMaxG:3.5,arrestVelGain:3,hookEngageHeightM:.6,hookMinSpeedMs:8,parkedSpeedMs:3,respotDelayS:5,approachMaxDistM:4e3,approachMaxAngleDeg:25,glideSlopeDeg:3.5},playArea:{radiusM:16e3,returnRampM:1200,ceilingM:12e3,ceilingRampM:1e3},camera:{distance:16,height:4.5,lookAhead:12,followRate:9,rollFollow:.6,fovMin:62,fovMax:85,fovSpeed:230},respawn:{fadeS:1.2}},Y=Math.PI/180,X={ai:{fireConeDeg:3,fireRangeM:600,missileMinRangeM:700,minClearanceM:280,lookAheadS:[0,1.5,3,5,7],floorRefreshS:.1,diveWarnS:5,recoverExitM:220,aimAboveFloorM:120,playAreaFraction:.92,threatRangeM:700,threatConeDeg:15,evadeS:2.2,evadeBankDeg:70,evadeCooldownS:6,fineAimDeg:18,trackTauS:.9,trackKi:6,trackIMax:.3,rollGain:2.2,pitchGain:3,yawGain:4,headingGain:1.6,vsGain:.02,maxClimbMs:40,attackPull:1,breakPull:.6,catchUpThrust:1,catchUpFromM:300,catchUpRepositionFromM:1500,catchUpFullM:2500,maxLeadS:1.5,aimNoiseDeg:1.2,aimNoiseRerollS:.8,aimNoiseSmoothS:.4,reactionS:.8,burstS:.7,pauseS:1.8,attackCooldownS:7,attackStartMaxM:2800,interceptM:1100,interceptBankDeg:70,interceptLeadMaxS:5,pursuitThrottle:.7,pursuitClosingMs:15,pursuitThrottleGain:.05,attackMaxS:15,maxBehindS:4,passDistanceM:180,breakawayS:4,breakClimbM:250,orbitRadiusM:1500,orbitLeadS:2,orbitStepRad:.6,orbitBankDeg:60,orbitAltMinM:-150,orbitAltMaxM:400,practiceS:6,practiceBankDeg:18,practiceAheadM:1200,practiceCheckS:3,separationM:400,separationGain:1.5,avoidRangeM:220,avoidTimeS:2.5,holdFireHeat:.7,resumeFireHeat:.4},gunHeat:{idleCoolFactor:1.5,recoverBelow:.4,aimPenaltyStartG:2,aimPenaltyPerG:.5},encounter:{triggerAglM:80,firstWaveDelayS:3,waveSpawnDelayS:2,spawnStaggerS:1.5,spawnDistanceMinM:2500,spawnDistanceMaxM:3500,spawnSlotDeg:22,spawnArcDeg:70,spawnJitterDeg:6,spawnAreaFraction:.8,minSpawnAltitudeM:700,spawnAboveMinM:150,spawnAboveMaxM:500,spawnMinAglM:500,spawnSpeedMs:150,recycleDistanceM:3200,recycleFrontDot:.3,recycleAfterS:5},collision:{aircraftRadiusScale:.55},missiles:{lockMemoryS:3,playerLaunchCooldownS:.6,droneLaunchCooldownS:25,armDelayS:.5,decelAfterBurnMs2:18,minSpeedMs:180,flaresPerBurst:2,flareIntervalS:.25,flareBurstCooldownS:.9,flareLifeS:3.2,flareDrag:.9,flareDecoyWindowS:1.2,flareDecoyChance:.45,flareDecoyChanceVsDrones:.75,smokeIntervalS:.03,smokeLifeS:2.6,smokeAfterBurnS:.6,maxPuffs:900,droneMissile1Level:1,droneMissile2Level:99,droneFlares:4,droneFlareReactionS:.8},effects:{explosionPuffs:34,explosionScale:1,smokeThreshold:.25,fireThreshold:.7},escort:{aimAheadMinM:300,aimAheadS:4,pullScale:.6,speedGain:.08,maxCatchUpMs:45,maxSlowMs:20,throttleBias:.2,throttleGain:.08,brakeBelowMs:8},boss:{nameKey:`boss.name`,escortLabelKey:`enemy.escort`,phaseCount:3,route:{waypoints:[[14e3,2300,6500],[2500,2e3,5800]],base:[-2600,0,3650],releaseBeforeBaseM:2e3,releaseAltitudeM:1900,waypointLeadM:900},timerS:180,timerPerBossS:-5,timerMinS:140,phase2HullBelow:.6,phase2Approach:.45,phase3TimeLeftS:35,engineHp:150,engineHpPerLevel:.12,bayHp:210,bayHpPerLevel:.1,hullDurabilityPerLevel:.06,bayOpenS:4,bayVulnerableFrom:.5,rewards:{bay:2400,engines:1700,shotDown:1100,perBoss:.35},escorts:{phase1:2,phase1Later:2,phase2Extra:1,engageRangeM:2500,reinforceBehindM:1500,slots:[[-140,40,90],[140,40,90],[0,70,180],[-260,-20,200],[260,-20,200],[0,-60,260]]},autopilot:{headingGain:1.6,maxBankDeg:28,rollGain:1.6,rollDamp:.9,crossTrackGain:6e-4,maxInterceptDeg:25,altGain:.06,maxClimbMs:7,vsGain:.02,speedP:.05,speedI:.01,weaveBankDeg:24,weavePeriodS:13},turret:{fromPhase:2,rangeM:900,aimNoiseDeg:4,rerollS:.5,burstS:.9,pauseS:2,damagePerLevel:.04},flaresFromPhase:2,flareReactionS:.7,wreck:{towardM:[16e3,0,5e3],diveDeg:25,maxBankDeg:45,maxS:12}}},o3=class{stepHz;onFrame;onStep;onRender;acc=0;last=0;running=!1;constructor(e,t,n,r){this.stepHz=e,this.onFrame=t,this.onStep=n,this.onRender=r}simulate=!0;start(){this.running||(this.running=!0,this.last=performance.now(),requestAnimationFrame(this.tick))}tick=e=>{let t=Math.min(.1,Math.max(0,(e-this.last)/1e3));this.last=e;let n=1/this.stepHz;if(this.onFrame(t),this.simulate)for(this.acc+=t;this.acc>=n;)this.onStep(n),this.acc-=n;else this.acc=0;this.onRender(this.simulate?this.acc/n:1,t),requestAnimationFrame(this.tick)}},s3=class{pos=new H;vel=new H;quat=new lo;angVel=new H;mass=1e3;inertia=new H(1e3,1e3,1e3);force=new H;torque=new H;clearAccumulators(){this.force.set(0,0,0),this.torque.set(0,0,0)}integrate(e){this.vel.addScaledVector(this.force,e/this.mass),this.pos.addScaledVector(this.vel,e);let t=this.angVel,n=this.inertia,r=n.x*t.x,i=n.y*t.y,a=n.z*t.z,o=t.y*a-t.z*i,s=t.z*r-t.x*a,c=t.x*i-t.y*r;t.x+=(this.torque.x-o)/n.x*e,t.y+=(this.torque.y-s)/n.y*e,t.z+=(this.torque.z-c)/n.z*e;let l=this.quat,u=.5*e*t.x,d=.5*e*t.y,f=.5*e*t.z,p=l.x,m=l.y,h=l.z,g=l.w;l.set(p+g*u+m*f-h*d,m+g*d+h*u-p*f,h+g*f+p*d-m*u,g-p*u-m*d-h*f),l.normalize()}};function c3(e){let t=J.atmosphere;return t.rho0*Math.exp(-Math.max(0,e)/t.scaleHeightM)}function l3(){return{airspeed:0,rho:0,dynamicPressure:0,alpha:0,beta:0,cl:0,stall:0,liftN:0,dragN:0,thrustN:0}}var u3=[1];function d3(e,t){let n=J.groundEffect,r=Math.max(0,e)/Math.max(1,t);if(!(r<n.maxHeightSpans))return u3[0]=1,1;let i=1-r/n.maxHeightSpans;u3[0]=1+n.liftGain*i*i;let a=16*r;return Math.max(n.inducedMin,a*a/(1+a*a))}function f3(e){let t=J.aero,n=t.stallAoaDeg*Y,r=function(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}(n,n+t.stallWidthDeg*Y,Math.abs(e)),i=t.cl0+t.liftSlope*e;return{cl:i+(t.flatPlateLift*Math.sin(2*e)-i)*r,stall:r}}var p3=new lo,m3=new H,h3=new H,g3=new H,_3=new H,v3=new H(1,0,0);function y3(e,t,n,r,i){let a=J.aero,o=J.stability,s=J.atmosphere;p3.copy(e.quat).invert(),m3.copy(e.vel).applyQuaternion(p3);let c=m3.length(),l=c3(e.pos.y),u=.5*l*c*c,d=t.wingAreaM2,f=t.wingSpanM,p=d/f,m=f*f/d;_3.set(0,0,0);let h=J.damage,g=(n.throttle*t.maxThrustN+n.afterburner*(t.afterburnerThrustN??0))*n.thrustScale*(l/s.rho0)**+s.thrustLapse*(1-h.engineThrustLoss*(1-n.engineHealth)),_=n.wingLeftHealth,v=n.wingRightHealth,y=1-h.wingLiftLoss*(2-_-v)*.5,b=1-h.aileronLoss*(1-(_+v)*.5),x=1-h.tailControlLoss*(1-n.tailHealth);_3.z-=g;let S=0,C=0,w=0,T=0,E=0,D=0;if(c>.5){h3.copy(m3).divideScalar(c);let r=-m3.z;S=Math.atan2(-m3.y,r),C=Math.asin(Math.max(-1,Math.min(1,m3.x/c)));let i=f3(S),s=d3(n.heightAboveSurfaceM,f);w=i.cl*y*u3[0],T=i.stall;let l=Math.sin(S),g=-a.sideForceSlope*C,O=a.cd0*(t.cd0Scale??1)+s*w*w/(Math.PI*a.oswald*m)+a.flatPlateDrag*l*l+a.airbrakeCd*n.airbrake+a.gearCd*n.gear+a.sideForceDrag*g*g+h.wingDrag*(2-_-v);E=u*d*w,D=u*d*O,g3.crossVectors(v3,h3).normalize(),_3.addScaledVector(g3,E),_3.addScaledVector(h3,-D),_3.x+=u*d*g;let k=Math.max(c,o.minDampingSpeed),A=-e.angVel.z,j=e.angVel.x,M=-e.angVel.y,N=1-.6*T,ee=u*d*p*(o.cm0+o.cmAlpha*Math.sin(S)+o.cmElevator*n.elevator*N*x+o.cmq*(j*p/(2*k))),P=u*d*f*(o.clAileron*n.aileron*N*b+o.clBeta*C+o.clp*(A*f/(2*k))+h.wingRollAsym*(_-v)*Math.min(1,Math.abs(w))),F=u*d*f*(o.cnBeta*Math.sin(C)+o.cnRudder*n.rudder*x+o.cnr*(M*f/(2*k))+h.wingYawAsym*(_-v));e.torque.x+=ee,e.torque.y+=-F,e.torque.z+=-P}let O=o.baseAngularDamping;e.torque.x-=O*e.inertia.x*e.angVel.x,e.torque.y-=O*e.inertia.y*e.angVel.y,e.torque.z-=O*e.inertia.z*e.angVel.z,i.copy(_3),e.force.add(_3.applyQuaternion(e.quat)),r.airspeed=c,r.rho=l,r.dynamicPressure=u,r.alpha=S,r.beta=C,r.cl=w,r.stall=T,r.liftN=E,r.dragN=D,r.thrustN=g}var b3=[];function x3(e){b3.includes(e)||b3.push(e)}function S3(){return{height:0,surface:`water`,vel:new H,hull:!1}}function C3(e,t,n,r){let i=dt(e,n);r.height=i.height,r.surface=i.surface,r.vel.set(0,0,0),r.hull=!1;for(let i=0;i<b3.length;i++)b3[i].contact(e,t,n,r);return r}var w3=new H(0,1,0),T3=new H,E3=new H,e6=new H,t6=new H,n6=new H,r6=new H,i6=new H,a6=new H,o6=new H,s6=new lo,c6=new lo,l6=S3();function u6(e){return e<-1?-1:e>1?1:e}function d6(e,t,n,r,i){let a=J.gear;if(r.wheelsOnGround=0,r.maxSinkRate=0,r.touchedWater=!1,r.normalForceN=0,r.onDeck=!1,r.hitHull=!1,n.extension<.95)return;s6.copy(e.quat).invert(),n6.copy(e.angVel).applyQuaternion(e.quat);let o=e.vel.length(),s=-n.steer*a.steerMaxDeg*Y/(1+(o/a.steerFadeSpeed)**2);for(let o of t){T3.set(o.pos[0],o.pos[1],o.pos[2]),E3.copy(T3).applyQuaternion(e.quat),e6.copy(e.pos).add(E3);let t=C3(e6.x,e6.y,e6.z,l6),c=t.height-e6.y;if(c<=0)continue;if(t.surface===`water`){r.touchedWater=!0;continue}if(t.hull){r.hitHull=!0;continue}t.surface===`deck`&&(r.onDeck=!0),t6.crossVectors(n6,E3).add(e.vel).sub(t.vel);let l=-t6.y;l>r.maxSinkRate&&(r.maxSinkRate=l);let u=Math.max(0,a.springK*c+a.damperC*l);if(u<=0||(r.wheelsOnGround++,r.normalForceN+=u,r6.set(0,0,-1),o.steer&&s!==0&&(c6.setFromAxisAngle(w3,s),r6.applyQuaternion(c6)),r6.applyQuaternion(e.quat),r6.y=0,r6.lengthSq()<1e-6))continue;r6.normalize(),i6.crossVectors(r6,w3);let d=t6.dot(r6),f=t6.dot(i6),p=-(a.rollingFriction+a.brakeFriction*n.brake)*u*u6(d/a.slipSpeed),m=-a.lateralFriction*u*u6(f/a.slipSpeed);a6.set(0,u,0).addScaledVector(r6,p).addScaledVector(i6,m),e.force.add(a6),o6.crossVectors(E3,a6),e.torque.add(o6.applyQuaternion(s6)),i.add(a6.applyQuaternion(s6))}}var f6=[],p6=null;function m6(e){f6.includes(e)||f6.push(e)}function h6(e,t,n){for(let r=0;r<f6.length;r++)f6[r].applyForces(e,t,n)}function g6(e){p6=e}var _6=[`fuselage`,`engine`,`wingLeft`,`wingRight`,`tail`],v6=class{max;hp={};lastHit={};constructor(e){this.max=e,this.reset()}reset(){for(let e of _6)this.hp[e]=this.max[e],this.lastHit[e]=-1}health(e){return Math.max(0,this.hp[e]/this.max[e])}apply(e,t,n){this.hp[e]=Math.max(0,this.hp[e]-t),this.lastHit[e]=n}get destroyed(){return this.hp.fuselage<=0||this.hp.wingLeft<=0||this.hp.wingRight<=0||this.hp.tail<=0}get anyDamage(){return _6.some(e=>this.hp[e]<this.max[e])}},y6=2,b6=new H,x6=new H,S6=new H,C6=new H,w6=new H,T6=new H,E6=S3(),eb=class{spec;body=new s3;payloadMassKg=0;prevPos=new H;prevQuat=new lo;controls={elevator:0,aileron:0,rudder:0,throttle:0,afterburner:0,thrustScale:1,airbrake:0,gear:1,engineHealth:1,wingLeftHealth:1,wingRightHealth:1,tailHealth:1,heightAboveSurfaceM:1/0};damage;aeroTel=l3();gearResult={wheelsOnGround:0,maxSinkRate:0,touchedWater:!1,normalForceN:0,onDeck:!1,hitHull:!1};tel={speed:0,altitude:0,agl:0,verticalSpeed:0,alpha:0,beta:0,rollRate:0,pitchRate:0,yawRate:0,bank:0,pitch:0,heading:0,thrustN:0,dragN:0,liftN:0,gLoad:1,stall:0,throttle:0,onGround:!0,gearExtension:1,gearTargetDown:!0,dynamicPressure:0,engineHeat:0,overheated:!1,afterburner:0,blackout:0,structureLoad:0};gearDown=!0;crashed=null;gDose=0;simTime=0;wasAirborneHigh=!1;constructor(e){this.spec=e,this.damage=new v6(e.physics.durability),this.applySpec()}loadSpec(e){let t=structuredClone(e);Object.assign(this.spec,t),this.damage=new v6(this.spec.physics.durability),this.applySpec()}applySpec(){let e=this.spec.physics;this.body.mass=e.massEmptyKg,this.body.inertia.set(e.inertia.pitch,e.inertia.yaw,e.inertia.roll)}spawn(e){let t=this.body,n=e.headingDeg*Y;if(t.quat.setFromAxisAngle(new H(0,1,0),-n),t.angVel.set(0,0,0),this.crashed=null,this.wasAirborneHigh=e.airborne,this.damage.reset(),this.syncDamage(),this.resetSystems(),e.airborne){t.pos.set(e.position[0],e.position[1],e.position[2]);let n=e.speedMs??120;t.vel.set(0,0,-n).applyQuaternion(t.quat),this.gearDown=!1,this.controls.gear=0,this.controls.throttle=J.engine.cruiseThrottle}else{let n=Math.min(...this.spec.physics.gear.wheels.map(e=>e.pos[1])),r=dt(e.position[0],e.position[2]).height,i=t.mass*J.physics.gravity/(this.spec.physics.gear.wheels.length*J.gear.springK);t.pos.set(e.position[0],r-n-i,e.position[2]),t.vel.set(0,0,0),this.gearDown=!0,this.controls.gear=1,this.controls.throttle=0}this.prevPos.copy(t.pos),this.prevQuat.copy(t.quat),this.updateTelemetry()}placeOnDeck(e,t,n){let r=this.body,i=this.spec.physics.gear.wheels,a=i.length?Math.min(...i.map(e=>e.pos[1])):-1,o=r.mass*J.physics.gravity/(Math.max(1,i.length)*J.gear.springK);r.quat.copy(t),w6.set(0,1,0).applyQuaternion(t),r.pos.copy(e).addScaledVector(w6,-a-o),r.vel.copy(n),r.angVel.set(0,0,0),this.gearDown=!0,this.controls.gear=1,this.controls.throttle=0,this.controls.afterburner=0,this.wasAirborneHigh=!1,this.gearResult.wheelsOnGround=i.length,this.gearResult.onDeck=!0,this.prevPos.copy(r.pos),this.prevQuat.copy(r.quat),this.updateTelemetry()}syncDamage(){let e=this.damage,t=this.controls;t.engineHealth=e.health(`engine`),t.wingLeftHealth=e.health(`wingLeft`),t.wingRightHealth=e.health(`wingRight`),t.tailHealth=e.health(`tail`),e.destroyed&&!this.crashed&&(this.crashed=`shotDown`)}resetSystems(){let e=this.tel;e.engineHeat=0,e.overheated=!1,e.afterburner=0,e.blackout=0,e.structureLoad=0,this.gDose=0,this.controls.afterburner=0,this.controls.thrustScale=1}get stickAuthority(){let e=J.gLoad,t=this.tel.blackout;if(t<=e.authorityFadeStart)return 1;let n=Math.min(1,(t-e.authorityFadeStart)/Math.max(1e-6,1-e.authorityFadeStart));return 1-(1-e.minAuthority)*n*n*(3-2*n)}updateEngine(e,t){let n=J.heat,r=this.controls,i=this.tel,a=this.spec.physics,o=(a.afterburnerThrustN??0)>0&&!i.overheated&&r.engineHealth>0&&t.brake<.05&&t.throttleUp>=n.afterburnerTrigger&&r.throttle>=n.afterburnerTrigger,s=e/Math.max(.001,n.afterburnerSpoolS);r.afterburner=Math.max(0,Math.min(1,r.afterburner+(o?s:-s)));let c=(i.overheated?0:Math.max(0,(r.throttle-n.highThrottleStart)/(1-n.highThrottleStart)))*n.highThrottleRate+r.afterburner*n.afterburnerRate,l=1+n.ramGain*Math.min(1,i.speed/n.ramRefSpeedMs),u=n.coolRate*(a.coolingScale??1)*l;i.engineHeat=Math.max(0,i.engineHeat+(c-u*i.engineHeat)*e),!i.overheated&&i.engineHeat>=1?i.overheated=!0:i.overheated&&i.engineHeat<n.recoverBelow&&(i.overheated=!1);let d=i.overheated?n.overheatThrustScale:1,f=n.thrustScaleRate*e;r.thrustScale+=Math.max(-f,Math.min(f,d-r.thrustScale)),i.afterburner=r.afterburner}updatePilot(e){let t=this.spec.pilot,n=this.tel;if(!t){n.blackout=0;return}let r=J.gLoad,i=n.gLoad-t.gToleranceG;this.gDose=i>0?Math.min(r.doseFullGS,this.gDose+i*e):Math.max(0,this.gDose-t.recoveryPerS*r.doseFullGS*e),n.blackout=(this.gDose/r.doseFullGS)**+r.blackoutExponent}updateStructure(e,t){this.simTime+=e;let n=this.spec.physics.structuralLimitG??0,r=this.tel;if(n<=0){r.structureLoad=0;return}r.structureLoad=Math.max(0,t)/n;let i=r.structureLoad-1;if(i<=0)return;let a=J.structure.damagePerOverload*i*e,o=this.spec.physics.durability;this.damage.apply(`wingLeft`,a*o.wingLeft,this.simTime),this.damage.apply(`wingRight`,a*o.wingRight,this.simTime),this.syncDamage()}toggleGear(){this.spec.physics.gear.retractable&&(this.gearDown&&this.tel.onGround||(this.gearDown=!this.gearDown))}step(e,t){if(this.crashed)return;let n=this.body;this.prevPos.copy(n.pos),this.prevQuat.copy(n.quat),n.mass=this.spec.physics.massEmptyKg+this.payloadMassKg;let r=J.engine,i=this.tel.onGround,a=i?r.groundThrottle:r.cruiseThrottle,o=a+t.throttleUp*(1-a)-t.brake*a,s=this.controls,c=o-s.throttle,l=r.spoolRate*e;s.throttle+=Math.max(-l,Math.min(l,c)),s.elevator=t.elevator,s.aileron=t.aileron,s.rudder=t.rudder,s.airbrake=i?0:t.brake,this.updateEngine(e,t);let u=J.gear;this.spec.physics.gear.retractable&&this.gearDown&&!i&&this.tel.agl>u.autoRetractHeightM&&!this.wasAirborneHigh&&(this.gearDown=!1,this.wasAirborneHigh=!0),this.tel.agl<u.autoRetractHeightM*.5&&(this.wasAirborneHigh=!1),this.spec.physics.gear.wheels.length===0&&(this.gearDown=!1);let d=+!!this.gearDown;s.gear+=Math.max(-e/y6,Math.min(e/y6,d-s.gear)),n.clearAccumulators(),n.force.y-=n.mass*J.physics.gravity,s.heightAboveSurfaceM=this.tel.agl,y3(n,this.spec.physics,s,this.aeroTel,b6);let f=n.mass*J.physics.gravity,p=b6.y/f;d6(n,this.spec.physics.gear.wheels,{extension:s.gear,brake:i?t.brake:0,steer:t.rudder},this.gearResult,b6),h6(this,e,t),this.tel.gLoad=b6.y/f,this.updatePilot(e),this.updateStructure(e,p),n.integrate(e),this.checkCrash(),this.updateTelemetry()}checkCrash(){let e=this.gearResult;if(e.touchedWater){this.crashed=`water`;return}if(e.hitHull||e.maxSinkRate>J.gear.maxSinkRate&&e.wheelsOnGround>0){this.crashed=`impact`;return}let t=this.body,n=1/0;for(let e of this.spec.physics.crashPoints){x6.set(e[0],e[1],e[2]).applyQuaternion(t.quat),x6.y<n&&(n=x6.y,S6.copy(x6)),x6.add(t.pos);let r=C3(x6.x,x6.y,x6.z,E6);if(x6.y<r.height){this.crashed=r.surface===`water`?`water`:this.controls.gear<.95?`belly`:`impact`;return}}let r=J.physics,i=Math.min(r.crashSweepMaxSamples,Math.floor(t.pos.distanceTo(this.prevPos)/r.crashSweepSpacingM));for(let e=1;e<=i;e++){x6.lerpVectors(this.prevPos,t.pos,e/(i+1)).add(S6);let n=C3(x6.x,x6.y,x6.z,E6);if(x6.y<n.height){this.crashed=n.surface===`water`?`water`:`impact`;return}}}updateTelemetry(){let e=this.body,t=this.tel,n=this.aeroTel;t.speed=e.vel.length(),t.altitude=e.pos.y,t.verticalSpeed=e.vel.y,t.agl=e.pos.y-C3(e.pos.x,e.pos.y,e.pos.z,E6).height,t.alpha=n.alpha,t.beta=n.beta,t.rollRate=-e.angVel.z,t.pitchRate=e.angVel.x,t.yawRate=-e.angVel.y,t.thrustN=n.thrustN,t.dragN=n.dragN,t.liftN=n.liftN,t.stall=n.stall,t.throttle=this.controls.throttle,t.onGround=this.gearResult.wheelsOnGround>0,t.gearExtension=this.controls.gear,t.gearTargetDown=this.gearDown,t.dynamicPressure=n.dynamicPressure,C6.set(0,0,-1).applyQuaternion(e.quat),w6.set(0,1,0).applyQuaternion(e.quat),T6.set(1,0,0).applyQuaternion(e.quat),t.pitch=Math.asin(Math.max(-1,Math.min(1,C6.y))),t.heading=Math.atan2(C6.x,-C6.z),t.bank=Math.atan2(-T6.y,w6.y)}},tb={distanceM:0,lateralM:0,heightErrM:0,lateralErrDeg:0,glideErrDeg:0,axisHeadingRad:0,glideSlopeRad:0,surfaceVel:new H},nb=e=>Math.atan2(Math.sin(e),Math.cos(e));function rb(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var ib=e=>e<-1?-1:e>1?1:e,ab=(e,t,n)=>e+(t-e)*n;function ob(e){let t=J.stability;return-(t.cm0+t.cmAlpha*Math.sin(e))/t.cmElevator}function sb(e){let t=J.assists,n=e.spec.physics.structuralLimitG;return n&&n>0?Math.min(t.gLimit,n*J.structure.limiterMargin):t.gLimit}function cb(e,t,n,r){let i=J.assists,a=J.playArea,o=t.tel,s=!o.onGround&&o.speed>25,c=t.stickAuthority,l=e.pitch*c,u=e.roll*c,d=e.yaw,f=sb(t),p=t.body.pos,m=Math.hypot(p.x,p.z),h=s?rb(a.radiusM,a.radiusM+a.returnRampM,m)*i.boundsReturn:0;if(r.boundsOverride=h,h>0){let e=Math.atan2(-p.x,p.z)-o.heading;e=Math.atan2(Math.sin(e),Math.cos(e));let t=ib((Math.max(-60*Y,Math.min(60*Y,e*1.5))-o.bank)*2-o.rollRate*.3),n=ib(.25*Math.abs(Math.sin(o.bank))-o.pitch*.5);u=ab(u,t,h),l=ab(l,n,h)}let g=s?rb(a.ceilingM-a.ceilingRampM,a.ceilingM,p.y)*i.boundsReturn:0;if(r.ceilingOverride=g,g>0){let e=ib((-10*Y-o.pitch)*2);l=ab(l,Math.min(l,e),g)}let _=e.throttleUp,v=e.brake,y=0,b=p6;if(s&&i.carrierApproach>0&&t.gearDown&&h===0&&b&&b.guidance(t,tb)){y=i.carrierApproach;let e=t.body.vel,n=tb.surfaceVel,r=e.x-n.x,a=e.z-n.z,s=i.approachMaxInterceptDeg*Y,c=tb.axisHeadingRad-Math.max(-s,Math.min(s,tb.lateralM*i.approachLateralGain)),d=Math.atan2(r,-a),f=i.approachMaxBankDeg*Y,p=ib((Math.max(-f,Math.min(f,nb(c-d)*2))-o.bank)*2-o.rollRate*.3),m=Math.sin(tb.axisHeadingRad),h=Math.cos(tb.axisHeadingRad),g=Math.max(5,r*m-a*h),b=Math.max(-i.approachMaxGlideCorrDeg*Y,Math.min(i.approachMaxGlideCorrDeg*Y,tb.heightErrM*i.approachHeightGain)),x=ib((n.y+g*Math.tan(-tb.glideSlopeRad-b)-e.y)*i.approachVsGain);u=ab(u,p,y),l=ab(l,x,y);let S=J.aero,C=S.cl0+S.liftSlope*S.stallAoaDeg*Y,w=t.body.mass*J.physics.gravity,T=Math.sqrt(2*w/(c3(t.body.pos.y)*t.spec.physics.wingAreaM2*C)),E=Math.max(0,Math.min(1,t.controls.throttle+(i.approachSpeedFactor*T-o.speed)*i.approachSpeedGain)),D=J.engine.cruiseThrottle,O=E>D?(E-D)/(1-D):0,k=E<D?(D-E)/D:0;_=ab(_,O,y),v=ab(v,k,y)}if(r.approachOverride=y,s&&i.pitchHold>0&&o.dynamicPressure>50){let e=J.aero,n=t.body.mass*J.physics.gravity,r=o.dynamicPressure*t.spec.physics.wingAreaM2,a=Math.cos(o.pitch)*Math.cos(o.bank),s=-i.gLimit/3,c=l>=0?a+l*(f-a):a+-l*(s-a),u=(c*n/r-e.cl0)/e.liftSlope,d=Math.max(0,(c-a)*J.physics.gravity/Math.max(o.speed,1)),p=ob(u)+6*(u-o.alpha)-.35*(o.pitchRate-d);l=ab(l,ib(p),i.pitchHold)}if(s&&i.stability>0){if(Math.abs(e.roll)<.05&&h===0&&y===0){let e=J.stability,t=-o.rollRate*.35-e.clBeta*o.beta/e.clAileron;Math.abs(o.bank)<i.autoLevelMaxBankDeg*Y&&(t+=-o.bank*i.autoLevelGain),u+=ib(t)*i.stability}Math.abs(e.yaw)<.05&&(d+=-o.yawRate*.5*i.stability)}if(s&&i.turnCoordination>0&&Math.abs(e.yaw)<.05&&(d+=o.beta*3*i.turnCoordination),r.aoaLimited=!1,s&&i.aoaLimiter>0&&o.dynamicPressure>50){let e=J.aero,n=t.spec.physics,a=t.body.mass*J.physics.gravity,s=o.dynamicPressure*n.wingAreaM2,c=(e.stallAoaDeg-i.aoaLimitMarginDeg)*Y,u=(f*a/s-e.cl0)/e.liftSlope,d=(-Math.max(1,i.gLimit/3)*a/s-e.cl0)/e.liftSlope,p=Math.min(c,u),m=Math.max(-c,d),h=.35,g=Math.cos(o.pitch)*Math.cos(o.bank),_=Math.max(0,(f-g)*J.physics.gravity/Math.max(o.speed,1)),v=ob(p)+6*(p-o.alpha)-h*(o.pitchRate-_),y=ob(m)+6*(m-o.alpha)-h*o.pitchRate;l>v?(l=v,r.aoaLimited=!0):l<y&&(l=y,r.aoaLimited=!0)}n.elevator=ib(l),n.aileron=ib(u),n.rudder=ib(d),n.throttleUp=_,n.brake=v}var lb=[`pitchUp`,`pitchDown`,`rollLeft`,`rollRight`,`yawLeft`,`yawRight`,`throttle`,`brake`,`fire`,`missile`,`flare`,`gear`,`lookBack`],ub=new Set([`pitchUp`,`pitchDown`,`rollLeft`,`rollRight`]),db=`aac.bindings.v1`;function fb(){return{keys:{pitchUp:[`KeyS`,`ArrowDown`],pitchDown:[`KeyW`,`ArrowUp`],rollLeft:[`KeyA`,`ArrowLeft`],rollRight:[`KeyD`,`ArrowRight`],yawLeft:[`KeyQ`],yawRight:[`KeyE`],throttle:[`ShiftLeft`,`ShiftRight`],brake:[`KeyX`],fire:[`Space`],missile:[`KeyF`],flare:[`KeyC`],gear:[`KeyG`],lookBack:[`KeyV`]},pad:{yawLeft:4,yawRight:5,throttle:7,brake:6,fire:0,missile:2,flare:1,gear:3,lookBack:11}}}var pb=function(){let e=fb();try{let t=localStorage.getItem(db);if(t){let n=JSON.parse(t);for(let t of lb)Array.isArray(n.keys?.[t])&&n.keys[t].length&&(e.keys[t]=n.keys[t]),typeof n.pad?.[t]==`number`&&(e.pad[t]=n.pad[t])}}catch{}return e}();function mb(){try{localStorage.setItem(db,JSON.stringify(pb))}catch{}}function hb(){let e=fb();pb.keys=e.keys,pb.pad=e.pad,mb()}function gb(e,t){for(let e of lb)pb.keys[e]=pb.keys[e].filter(e=>e!==t);pb.keys[e]=[t],mb()}function _b(e,t){let n=pb.pad[e];for(let r of lb)r!==e&&pb.pad[r]===t&&(pb.pad[r]=n);pb.pad[e]=t,mb()}var vb=[`✕`,`○`,`◻`,`△`,`L1`,`R1`,`L2`,`R2`,`Select`,`Start`,`L3`,`R3`,`D↑`,`D↓`,`D←`,`D→`,`PS`];function yb(e){return e===void 0?`—`:vb[e]??`B${e}`}var bb={ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,Space:`␣`,ShiftLeft:`Shift`,ShiftRight:`Shift`,ControlLeft:`Ctrl`,ControlRight:`Ctrl`,AltLeft:`Alt`,AltRight:`Alt`},xb=null;navigator.keyboard?.getLayoutMap().then(e=>{xb=e}).catch(()=>{});function Sb(e){if(bb[e])return bb[e];let t=xb?.get(e);return t?t.toUpperCase():e.replace(/^Key|^Digit/,``)}var Cb=0,wb=9,Tb=12,Eb=13,e8=14,t8=15,n8=class{pilot={pitch:0,roll:0,yaw:0,throttleUp:0,brake:0,fire:0,missile:0,flare:0};padFire=0;padMissile=0;padFlare=0;padLook=0;actions={gear:!1,menu:!1,debug:!1,confirm:!1,navX:0,navY:0,lookBack:!1,lookX:0,lookY:0};gamepad={connected:!1,id:``};keys=new Set;pressedThisFrame=new Set;kb={pitch:0,roll:0,yaw:0,throttleUp:0,brake:0};gp={pitch:0,roll:0,yaw:0,throttleUp:0,brake:0};prevButtons=[];prevStickNav=0;prevStickNavY=0;touch=null;constructor(){window.addEventListener(`keydown`,e=>{e.repeat||this.pressedThisFrame.add(e.code),this.keys.add(e.code),(e.code.startsWith(`Arrow`)||e.code===`Space`||e.code===`F3`||e.code===`Tab`)&&e.preventDefault()}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>this.keys.clear())}key(...e){for(let t of e)if(this.keys.has(t))return 1;return 0}bk(e){return this.key(...pb.keys[e])}bkPressed(e){return pb.keys[e].some(e=>this.pressedThisFrame.has(e))}update(e){let t=J.controls,n={pitch:this.bk(`pitchUp`)-this.bk(`pitchDown`),roll:this.bk(`rollRight`)-this.bk(`rollLeft`),yaw:this.bk(`yawRight`)-this.bk(`yawLeft`),throttleUp:this.bk(`throttle`),brake:this.bk(`brake`)},r=this.touch?.active?this.touch:null;r&&(n.yaw=Math.max(-1,Math.min(1,n.yaw+r.yawRight-r.yawLeft)),n.throttleUp=Math.max(n.throttleUp,r.throttle),n.brake=Math.max(n.brake,r.brake));for(let r of Object.keys(n)){let i=n[r],a=this.kb[r],o=(Math.abs(i)>Math.abs(a)?t.keyboardRampUp:t.keyboardRampDown)*e;this.kb[r]=a+Math.max(-o,Math.min(o,i-a))}let i=this.findGamepad(),a=this.actions;if(a.gear=this.bkPressed(`gear`),a.menu=this.pressedThisFrame.has(`Escape`),a.debug=this.pressedThisFrame.has(`Backquote`)||this.pressedThisFrame.has(`F3`)||this.pressedThisFrame.has(`IntlBackslash`),a.confirm=this.pressedThisFrame.has(`Enter`)||this.pressedThisFrame.has(`Space`),a.lookX=a.lookY=0,a.navX=this.pressedThisFrame.has(`ArrowRight`)?1:this.pressedThisFrame.has(`ArrowLeft`)?-1:0,a.navY=this.pressedThisFrame.has(`ArrowDown`)?1:this.pressedThisFrame.has(`ArrowUp`)?-1:0,this.touch&&(a.gear||=this.touch.consumeGear(),a.menu||=this.touch.consumeMenu()),!!i!==this.gamepad.connected&&this.touch?.setGamepadConnected(!!i),i){this.gamepad.connected=!0,this.gamepad.id=i.id;let n=e=>i.buttons[e]?.pressed??!1,r=e=>i.buttons[e]?.value??0,o=e=>n(e)&&!this.prevButtons[e],s=pb.pad,c=e=>s[e]===void 0?0:r(s[e]),l=e=>s[e]!==void 0&&n(s[e]),u=i.axes[0]??0,d=i.axes[1]??0,f=Math.hypot(u,d);if(f<t.stickDeadZone)u=0,d=0;else{let e=Math.min(1,(f-t.stickDeadZone)/(1-t.stickDeadZone));u=u/f*e,d=d/f*e}let p=e=>e*(1-t.stickExpo)+e*e*e*t.stickExpo,m=e=>Math.abs(e)<t.stickDeadZone?0:Math.sign(e)*(Math.abs(e)-t.stickDeadZone)/(1-t.stickDeadZone),h=e=>e<t.triggerDeadZone?0:(e-t.triggerDeadZone)/(1-t.triggerDeadZone),g={pitch:p(d),roll:p(u),yaw:Math.max(-1,Math.min(1,c(`yawRight`)-c(`yawLeft`))),throttleUp:h(c(`throttle`)),brake:h(c(`brake`))},_=1-Math.exp(-e/Math.max(.001,t.gamepadSmoothing));for(let e of Object.keys(g))this.gp[e]+=(g[e]-this.gp[e])*_;this.padFire=+!!l(`fire`),this.padMissile=+!!l(`missile`),this.padFlare=+!!l(`flare`),this.padLook=+!!l(`lookBack`),a.lookX=m(i.axes[2]??0),a.lookY=m(i.axes[3]??0),s.gear!==void 0&&(a.gear||=o(s.gear)),a.menu||=o(wb),a.confirm||=o(Cb),o(t8)&&(a.navX=1),o(e8)&&(a.navX=-1),o(Eb)&&(a.navY=1),o(Tb)&&(a.navY=-1);let v=u>.6?1:u<-.6?-1:0;v!==0&&v!==this.prevStickNav&&(a.navX=v),this.prevStickNav=v;let y=d>.6?1:d<-.6?-1:0;y!==0&&y!==this.prevStickNavY&&(a.navY=y),this.prevStickNavY=y,this.prevButtons=i.buttons.map(e=>e.pressed)}else this.gamepad.connected=!1,this.gamepad.id=``,this.gp.pitch=this.gp.roll=this.gp.yaw=this.gp.throttleUp=this.gp.brake=0,this.padFire=this.padMissile=this.padFlare=this.padLook=0;let o=(e,t)=>Math.abs(e)>Math.abs(t)?e:t,s=0,c=0;if(r){let e=J.controls,t=t=>t*(1-e.stickExpo)+t*t*t*e.stickExpo,n=e=>Math.abs(e)<.08?0:Math.sign(e)*(Math.abs(e)-.08)/.92;s=t(n(r.stickY)),c=t(n(r.stickX))}this.pilot.pitch=o(o(this.gp.pitch,this.kb.pitch),s),this.pilot.roll=o(o(this.gp.roll,this.kb.roll),c),this.pilot.yaw=o(this.gp.yaw,this.kb.yaw),this.pilot.throttleUp=Math.max(this.gp.throttleUp,this.kb.throttleUp),this.pilot.brake=Math.max(this.gp.brake,this.kb.brake),this.pilot.fire=Math.max(this.padFire,this.bk(`fire`),r?r.fire:0),this.pilot.missile=Math.max(this.padMissile,this.bk(`missile`),r?r.missile:0),this.pilot.flare=Math.max(this.padFlare,this.bk(`flare`),r?r.flare:0),this.actions.lookBack=Math.max(this.padLook,this.bk(`lookBack`),r?r.lookBack:0)>0,this.pressedThisFrame.clear()}findGamepad(){let e=navigator.getGamepads?navigator.getGamepads():[];for(let t of e)if(t&&t.connected)return t;return null}},r8=Object.assign({"./en/combat.json":{"combat.drone":`DRONE`,"combat.kills":`Drones down`,"combat.incoming":`Drone incoming!`,"combat.killed":`Drone destroyed!`,"part.fuselage":`Fuselage`,"part.engine":`Engine`,"part.wingLeft":`Left wing`,"part.wingRight":`Right wing`,"part.tail":`Tail`,"wave.cleared":`Wave {n} cleared! +{bonus} $`,"wave.next":`Next wave in {s} s`,"wave.reinforcements":`Reinforcements incoming!`,"boss.name":`SPECTRE`,"enemy.escort":`ESCORT`,"boss.incoming":`Spectre bomber detected! Protect the airbase!`,"boss.phase2":`The Spectre is evading: tail turret active!`,"boss.phase3":`Final run: bomb bay open, hit it!`,"boss.engineDown":`Spectre engine destroyed!`,"boss.bayHit":`Bomb bay hit: the warhead fizzles out!`,"boss.method.engines":`All engines destroyed`,"boss.method.shotDown":`Spectre shot down`,"boss.method.bay":`Bomb bay hit`,"boss.defeated":`{method}! +{reward} $`,"boss.failed":`The pulse weapon went off over the airbase.`,"boss.timer":`Release in`,"boss.approach":`Approach`,"boss.phase":`Phase {n}/{total}`,"boss.hull":`Hull`,"boss.engines":`Engines`,"boss.bay":`Bomb bay`,"boss.bayClosed":`closed`,"boss.escorts":`Escorts`,"boss.objective":`BASE`},"./en/core.json":{"game.title":`Airbattle Royale`,"game.subtitle":`Arcade air combat`,"menu.chooseSpawn":`Choose your starting point`,"menu.start":`Take off`,"menu.resume":`Resume`,"menu.restart":`Restart here`,"menu.locked":`Locked`,"menu.lockedHint":`Coming soon`,"menu.controls.title":`Controls`,"menu.controls.keyboard":"Keyboard: W/S pitch · A/D roll · Q/E yaw · Shift throttle (full = AB) · X brake · Space guns · F missile (hold = lock) · C flare · V look behind · G gear · Esc menu · ` or F3 debug","menu.controls.gamepad":`Gamepad: left stick bank/pitch · L1/R1 flat turn · R2 throttle up · L2 slow down · A guns · X missile · B flare · Y gear · R3 look behind · right stick camera · Start menu`,"menu.pressStart":`Enter / A to take off`,"spawn.runway.name":`Coastal airbase`,"spawn.runway.desc":`Classic take-off by the bay, facing the city.`,"spawn.carrier.name":`Aircraft carrier`,"spawn.carrier.desc":`Moving deck, catapult and arresting wire.`,"spawn.highBase.name":`High-altitude base`,"spawn.highBase.desc":`Short mountain strip, thinner air.`,"spawn.airStart.name":`Air start`,"spawn.airStart.desc":`Straight into the air, right in the action.`,"hud.speed":`SPEED`,"hud.altitude":`ALTITUDE`,"hud.throttle":`THR`,"hud.gear":`GEAR`,"hud.gearDown":`DOWN`,"hud.gearUp":`UP`,"hud.gearMoving":`MOVING`,"hud.gamepad":`Gamepad: {name}`,"hud.noGamepad":`No gamepad — keyboard active`,"hud.warn.bounds":`OUT OF AREA — AUTO RETURN`,"hud.warn.ceiling":`CEILING REACHED`,"hud.warn.stall":`STALL`,"hud.warn.limiter":`AOA LIMITER`,"hud.warn.gearUpLow":`GEAR UP`,"hud.crash.water":`Ditched in the sea`,"hud.crash.impact":`Impact too hard`,"hud.crash.belly":`Belly landing`,"hud.crash.respawn":`Sortie over — back to the workshop…`,"debug.title":`Flight tuning (debug)`,"debug.copy":`Copy values (JSON)`,"debug.reset":`Defaults`,"debug.copied":`Copied!`,"debug.respawn":`Respawn`,"touch.throttle":`THR`,"touch.brake":`BRAKE`,"touch.yawLeft":`L1`,"touch.yawRight":`R1`,"touch.gear":`GEAR`,"menu.controls.touch":`Touch: drag left side to bank · FIRE, MISSILE, FLARE, THROTTLE, BRAKE on the right · L1/R1 flat turn`,"touch.fire":`FIRE`,"hud.crash.shotDown":`Shot down`,"hud.crash.collision":`Mid-air collision`,"menu.workshop":`Workshop`,"run.over":`Sortie over`,"hud.money":"${n}","hud.wave":`Wave {n}`,"hud.remaining":`{n} left`,"hud.nextWave":`Next wave in {n} s`,"hud.engineHeat":`ENGINE`,"hud.gunHeat":`GUNS`,"hud.afterburner":`AB`,"hud.warn.engineOverheat":`ENGINE OVERHEAT — THRUST REDUCED`,"hud.warn.engineHot":`ENGINE HOT`,"hud.warn.gunOverheat":`GUNS OVERHEATED`,"hud.warn.overstress":`STRUCTURAL OVERLOAD`,"hud.warn.structure":`STRUCTURAL LIMIT`,"menu.kicker":`Squadron ready`,"menu.pausedKicker":`Paused`,"touch.missile":`MISSILE`,"touch.flare":`FLARE`,"hud.ammo":`GUN`,"hud.missiles":`MSL`,"hud.flares":`FLR`,"hud.lock":`LOCK`,"hud.locking":`LOCKING`,"hud.warn.missile":`MISSILE! — FLARES`,"hud.rearmed":`Rearmed`,"hud.warn.noAmmo":`GUNS EMPTY`,"hud.qualityLowered":`Graphics quality lowered for smoother play (next launch)`,"menu.viewDistance":`View distance`,"menu.viewDistance.short":`short`,"menu.viewDistance.medium":`medium`,"menu.viewDistance.long":`long`,"hud.boss.phase":`phase {n}/{total}`,"hud.boss.objective":`BASE`,"hud.boss.hull":`Hull`,"hud.boss.engine":`Engine`,"hud.boss.bayOpen":`BAY OPEN`,"hud.boss.bayClosed":`Bay closed`,"boss.failed.title":`Pulse weapon triggered`,"boss.failed.sub":`The base is out of action. Sortie over.`,"touch.lookBack":`REAR`,"menu.bindings":`Controls`,"bind.title":`Controls`,"bind.keyboard":`Keyboard`,"bind.gamepad":`Gamepad`,"bind.press":`Press…`,"bind.stick":`Left stick`,"bind.reset":`Defaults`,"bind.close":`Close`,"bind.hint":`Click (or A) a cell, then press the new key. Esc / B to cancel.`,"bind.pitchUp":`Pitch up (nose up)`,"bind.pitchDown":`Pitch down (nose down)`,"bind.rollLeft":`Roll left`,"bind.rollRight":`Roll right`,"bind.yawLeft":`Flat turn left`,"bind.yawRight":`Flat turn right`,"bind.throttle":`Throttle up`,"bind.brake":`Slow down / brake`,"bind.fire":`Guns`,"bind.missile":`Missile`,"bind.flare":`Flare`,"bind.gear":`Landing gear`,"bind.lookBack":`Look behind`},"./en/progression.json":{"workshop.title":`Workshop`,"workshop.leave":`Back`,"workshop.money":"${amount}","workshop.lastRun":`Last sortie`,"workshop.run.waves":`Waves cleared: {n}`,"workshop.run.kills":`Drones down: {n}`,"workshop.run.money":"Earned: +${amount}","workshop.level":`Lv. {n}`,"workshop.buy":"Upgrade — ${cost}","workshop.notEnough":"${cost}","workshop.locked":`Locked — milestone {n}`,"workshop.hint":`↑↓ select · Enter / A upgrade · Esc / B back`,"workshop.stat.mass":`Mass`,"workshop.stat.drag":`Drag`,"workshop.stat.hullArmor":`Hull strength`,"workshop.stat.thrust":`Thrust`,"workshop.stat.engineArmor":`Engine strength`,"workshop.stat.wingArea":`Wing area`,"workshop.stat.wingSpan":`Wingspan`,"workshop.stat.wingArmor":`Wing strength`,"workshop.stat.fireRate":`Fire rate`,"workshop.stat.damage":`Damage`,"workshop.stat.muzzleVelocity":`Bullet speed`,"workshop.unit.kg":`kg`,"workshop.unit.kN":`kN`,"workshop.unit.m":`m`,"workshop.unit.m2":`m²`,"workshop.unit.ms":`m/s`,"workshop.unit.pct":`%`,"workshop.unit.hp":`HP`,"workshop.unit.perSec":`rds/s`,"workshop.unit.none":``,"upgrade.airframe.name":`Airframe`,"upgrade.airframe.desc":`Lighter, sleeker, tougher, holds more G, carries more flares. Changes the silhouette.`,"upgrade.engine.name":`Engine`,"upgrade.engine.desc":`More thrust, then afterburner (full throttle).`,"upgrade.wings.name":`Wings`,"upgrade.wings.desc":`Bigger: tighter turns, shorter take-off.`,"upgrade.weapons.name":`Weapons`,"upgrade.weapons.desc":`Fire rate, damage, bullet speed, ammo and missiles.`,"upgrade.cooling.name":`Cooling`,"upgrade.cooling.desc":`Longer afterburner, guns heat up slower. Bigger radiator = a bit more drag.`,"upgrade.pilot.name":`Pilot`,"upgrade.pilot.desc":`G tolerance, recovery after a hard turn, aim stability, faster missile lock.`,"workshop.badge":`⚠ advised`,"workshop.note.afterburner":`🔥 Afterburner unlocked at level {n}`,"workshop.note.generation":`✈ New silhouette (generation {g}) at level {n}`,"workshop.all.name":`Upgrade all`,"workshop.all.desc":`+1 level on every part in one purchase, with a cosmetic bonus.`,"workshop.all.trim":`Trim ×{n}`,"workshop.all.separate":`Separate purchases`,"workshop.all.bonus":`Decorative trim`,"workshop.imbalance.engineVsAirframe":`Engine limited by airframe`,"workshop.imbalance.engineVsAirframe.tip":`At top speed the airframe breaks past {g} G: upgrade the airframe.`,"workshop.imbalance.afterburnerVsCooling":`Afterburner limited by cooling`,"workshop.imbalance.afterburnerVsCooling.tip":`Overheats in ~{s} s: upgrade cooling.`,"workshop.imbalance.pilotVsAirframe":`Pilot limited`,"workshop.imbalance.pilotVsAirframe.tip":`Blackout from {g} G, long before the airframe limit: train the pilot.`,"workshop.imbalance.gunHeat":`Guns overheat fast`,"workshop.imbalance.gunHeat.tip":`Overheat after ~{s} s of fire: upgrade cooling.`,"workshop.stat.structure":`Structural limit`,"workshop.stat.afterburner":`Afterburner`,"workshop.stat.engineCooling":`Engine cooling`,"workshop.stat.gunCooling":`Gun cooling`,"workshop.stat.gTolerance":`G tolerance`,"workshop.stat.recovery":`Recovery`,"workshop.stat.aimStability":`Aim stability`,"workshop.unit.g":`G`,"workshop.unit.pctPerSec":`%/s`,"workshop.stat.ammo":`Gun ammo`,"workshop.stat.missiles":`Missiles`,"workshop.stat.missileDamage":`Missile damage`,"workshop.stat.lockTime":`Lock time`,"workshop.stat.flares":`Flares`,"workshop.unit.rounds":`rds`,"workshop.unit.s":`s`,"workshop.note.missile":`🚀 +1 missile at level {n}`,"workshop.imbalance.ammo":`Limited ammo`,"workshop.imbalance.ammo.tip":`Only ~{s} s of continuous fire: upgrade weapons.`,"unlock.section":`Starting points`,"unlock.status.unlocked":`Unlocked`,"unlock.status.locked":`Locked`,"unlock.requirement":`Requirement`,"unlock.best":`Your best`,"unlock.wave":`wave {n}`,"unlock.available":`Available`,"unlock.buy":"Unlock — ${cost}","unlock.needPrevious":`Unlock first: {prev}`,"unlock.hint.wave":"Clear wave {n} to unlock (or buy it in the workshop: ${price})","unlock.hint.blocked":`Clear wave {n} to unlock (buyable after: {prev})`,"unlock.hint.soon":`Coming soon`,"unlock.toast":`🔓 New starting point: {names}`},"./en/visuals.json":{"visuals.before":`Before`,"visuals.after":`After`},"./fr/combat.json":{"combat.drone":`DRONE`,"combat.kills":`Drones abattus`,"combat.incoming":`Drone en approche !`,"combat.killed":`Drone abattu !`,"part.fuselage":`Fuselage`,"part.engine":`Moteur`,"part.wingLeft":`Aile G`,"part.wingRight":`Aile D`,"part.tail":`Empennage`,"wave.cleared":`Vague {n} terminée ! +{bonus} $`,"wave.next":`Prochaine vague dans {s} s`,"wave.reinforcements":`Renforts en approche !`,"boss.name":`SPECTRE`,"enemy.escort":`ESCORTE`,"boss.incoming":`Bombardier Spectre détecté ! Protégez la base !`,"boss.phase2":`Le Spectre esquive : tourelle de queue active !`,"boss.phase3":`Passe finale : soute ouverte, visez-la !`,"boss.engineDown":`Réacteur du Spectre détruit !`,"boss.bayHit":`Soute touchée : l'ogive s'éteint !`,"boss.method.engines":`Tous les réacteurs détruits`,"boss.method.shotDown":`Spectre abattu`,"boss.method.bay":`Soute touchée`,"boss.defeated":`{method} ! +{reward} $`,"boss.failed":`L'arme à impulsion s'est déclenchée au-dessus de la base.`,"boss.timer":`Largage dans`,"boss.approach":`Approche`,"boss.phase":`Phase {n}/{total}`,"boss.hull":`Coque`,"boss.engines":`Réacteurs`,"boss.bay":`Soute`,"boss.bayClosed":`fermée`,"boss.escorts":`Escorte`,"boss.objective":`BASE`},"./fr/core.json":{"game.title":`Airbattle Royale`,"game.subtitle":`Combat aérien arcade`,"menu.chooseSpawn":`Choisis ton point de départ`,"menu.start":`Décoller`,"menu.resume":`Reprendre`,"menu.restart":`Recommencer ici`,"menu.locked":`Verrouillé`,"menu.lockedHint":`Bientôt disponible`,"menu.controls.title":`Commandes`,"menu.controls.keyboard":`Clavier : Z/S tangage · Q/D roulis · A/E lacet · Maj gaz (à fond = PC) · X frein · Espace canons · F missile (maintenir = verrouiller) · C leurre · V regarder derrière · G train · Échap menu · ² ou F3 debug`,"menu.controls.gamepad":`Manette : stick gauche inclinaison/tangage · L1/R1 tourner à plat · R2 accélérer · L2 ralentir · ✕ canons · ◻ missile · ○ leurre · △ train · R3 regarder derrière · stick droit caméra · Start menu`,"menu.pressStart":`Entrée / ✕ pour décoller`,"spawn.runway.name":`Base côtière`,"spawn.runway.desc":`Décollage classique au bord de la baie, face à la ville.`,"spawn.carrier.name":`Porte-avions`,"spawn.carrier.desc":`Pont mobile, catapulte et brin d'arrêt.`,"spawn.highBase.name":`Base d'altitude`,"spawn.highBase.desc":`Piste courte en montagne, air plus rare.`,"spawn.airStart.name":`Départ en vol`,"spawn.airStart.desc":`Directement en l'air, au cœur de l'action.`,"hud.speed":`VITESSE`,"hud.altitude":`ALTITUDE`,"hud.throttle":`GAZ`,"hud.gear":`TRAIN`,"hud.gearDown":`SORTI`,"hud.gearUp":`RENTRÉ`,"hud.gearMoving":`EN MOUVEMENT`,"hud.gamepad":`Manette : {name}`,"hud.noGamepad":`Aucune manette — clavier actif`,"hud.warn.bounds":`HORS ZONE — RETOUR AUTOMATIQUE`,"hud.warn.ceiling":`PLAFOND ATTEINT`,"hud.warn.stall":`DÉCROCHAGE`,"hud.warn.limiter":`LIMITEUR D'INCIDENCE`,"hud.warn.gearUpLow":`TRAIN RENTRÉ`,"hud.crash.water":`Amerrissage forcé`,"hud.crash.impact":`Impact trop violent`,"hud.crash.belly":`Atterrissage sur le ventre`,"hud.crash.respawn":`Fin de la sortie — retour à l'atelier…`,"debug.title":`Réglages de vol (debug)`,"debug.copy":`Copier les valeurs (JSON)`,"debug.reset":`Valeurs par défaut`,"debug.copied":`Copié !`,"debug.respawn":`Réapparaître`,"touch.throttle":`GAZ`,"touch.brake":`FREIN`,"touch.yawLeft":`L1`,"touch.yawRight":`R1`,"touch.gear":`TRAIN`,"menu.controls.touch":`Tactile : glisse à gauche pour incliner · FEU, MISSILE, LEURRE, GAZ, FREIN à droite · L1/R1 pour tourner à plat`,"touch.fire":`FEU`,"hud.crash.shotDown":`Abattu`,"hud.crash.collision":`Collision en vol`,"menu.workshop":`Atelier`,"run.over":`Fin de la sortie`,"hud.money":`{n} $`,"hud.wave":`Vague {n}`,"hud.remaining":`{n} restant(s)`,"hud.nextWave":`Prochaine vague dans {n} s`,"hud.engineHeat":`MOTEUR`,"hud.gunHeat":`CANONS`,"hud.afterburner":`PC`,"hud.warn.engineOverheat":`SURCHAUFFE MOTEUR — POUSSÉE RÉDUITE`,"hud.warn.engineHot":`MOTEUR CHAUD`,"hud.warn.gunOverheat":`CANONS EN SURCHAUFFE`,"hud.warn.overstress":`SURCHARGE STRUCTURELLE`,"hud.warn.structure":`LIMITE STRUCTURELLE`,"menu.kicker":`Escadrille prête`,"menu.pausedKicker":`Pause`,"touch.missile":`MISSILE`,"touch.flare":`LEURRE`,"hud.ammo":`OBUS`,"hud.missiles":`MSL`,"hud.flares":`LRR`,"hud.lock":`VERROUILLÉ`,"hud.locking":`ACQUISITION`,"hud.warn.missile":`MISSILE ! — LEURRES`,"hud.rearmed":`Réarmé`,"hud.warn.noAmmo":`PLUS D'OBUS`,"hud.qualityLowered":`Qualité graphique réduite pour plus de fluidité (prochain lancement)`,"menu.viewDistance":`Distance d'affichage`,"menu.viewDistance.short":`courte`,"menu.viewDistance.medium":`moyenne`,"menu.viewDistance.long":`longue`,"hud.boss.phase":`phase {n}/{total}`,"hud.boss.objective":`BASE`,"hud.boss.hull":`Coque`,"hud.boss.engine":`Moteur`,"hud.boss.bayOpen":`SOUTE OUVERTE`,"hud.boss.bayClosed":`Soute fermée`,"boss.failed.title":`Arme à impulsion déclenchée`,"boss.failed.sub":`La base est hors service. Fin de la sortie.`,"touch.lookBack":`ARR`,"menu.bindings":`Commandes`,"bind.title":`Commandes`,"bind.keyboard":`Clavier`,"bind.gamepad":`Manette`,"bind.press":`Appuie…`,"bind.stick":`Stick gauche`,"bind.reset":`Par défaut`,"bind.close":`Fermer`,"bind.hint":`Clique (ou ✕) sur une case puis appuie sur la nouvelle touche. Échap / ○ pour annuler.`,"bind.pitchUp":`Cabrer (nez haut)`,"bind.pitchDown":`Piquer (nez bas)`,"bind.rollLeft":`Incliner à gauche`,"bind.rollRight":`Incliner à droite`,"bind.yawLeft":`Virage à plat gauche`,"bind.yawRight":`Virage à plat droite`,"bind.throttle":`Accélérer`,"bind.brake":`Ralentir / freiner`,"bind.fire":`Canons`,"bind.missile":`Missile`,"bind.flare":`Leurre`,"bind.gear":`Train d'atterrissage`,"bind.lookBack":`Regarder derrière`},"./fr/progression.json":{"workshop.title":`Atelier`,"workshop.leave":`Retour`,"workshop.money":`{amount} $`,"workshop.lastRun":`Dernière sortie`,"workshop.run.waves":`Vagues franchies : {n}`,"workshop.run.kills":`Drones abattus : {n}`,"workshop.run.money":`Gains : +{amount} $`,"workshop.level":`Niv. {n}`,"workshop.buy":`Améliorer — {cost} $`,"workshop.notEnough":`{cost} $`,"workshop.locked":`Verrouillé — jalon {n}`,"workshop.hint":`↑↓ choisir · Entrée / ✕ améliorer · Échap / ○ retour`,"workshop.stat.mass":`Masse`,"workshop.stat.drag":`Traînée`,"workshop.stat.hullArmor":`Solidité fuselage`,"workshop.stat.thrust":`Poussée`,"workshop.stat.engineArmor":`Solidité moteur`,"workshop.stat.wingArea":`Surface alaire`,"workshop.stat.wingSpan":`Envergure`,"workshop.stat.wingArmor":`Solidité ailes`,"workshop.stat.fireRate":`Cadence`,"workshop.stat.damage":`Dégâts`,"workshop.stat.muzzleVelocity":`Vitesse balle`,"workshop.unit.kg":`kg`,"workshop.unit.kN":`kN`,"workshop.unit.m":`m`,"workshop.unit.m2":`m²`,"workshop.unit.ms":`m/s`,"workshop.unit.pct":`%`,"workshop.unit.hp":`PV`,"workshop.unit.perSec":`coups/s`,"workshop.unit.none":``,"upgrade.airframe.name":`Châssis`,"upgrade.airframe.desc":`Plus léger, plus fin, plus solide, supporte plus de G, plus de leurres. Change la silhouette.`,"upgrade.engine.name":`Moteur`,"upgrade.engine.desc":`Plus de poussée, puis post-combustion (gaz à fond).`,"upgrade.wings.name":`Ailes`,"upgrade.wings.desc":`Plus grandes : virages plus serrés, décollage plus court.`,"upgrade.weapons.name":`Armement`,"upgrade.weapons.desc":`Cadence, dégâts, vitesse des balles, munitions et missiles.`,"upgrade.cooling.name":`Refroidissement`,"upgrade.cooling.desc":`Post-combustion plus longue, canons moins vite chauds. Radiateur plus gros = un peu plus de traînée.`,"upgrade.pilot.name":`Pilote`,"upgrade.pilot.desc":`Tolérance aux G, récupération après un virage serré, stabilité de visée, verrouillage plus rapide.`,"workshop.badge":`⚠ conseillé`,"workshop.note.afterburner":`🔥 Post-combustion débloquée au niveau {n}`,"workshop.note.generation":`✈ Nouvelle silhouette (génération {g}) au niveau {n}`,"workshop.all.name":`Tout améliorer`,"workshop.all.desc":`+1 niveau sur toutes les pièces en un achat, avec un bonus cosmétique.`,"workshop.all.trim":`Liseré ×{n}`,"workshop.all.separate":`Achats séparés`,"workshop.all.bonus":`Liseré décoratif`,"workshop.imbalance.engineVsAirframe":`Moteur limité par le châssis`,"workshop.imbalance.engineVsAirframe.tip":`À pleine vitesse, la cellule casse au-delà de {g} G : améliorez le châssis.`,"workshop.imbalance.afterburnerVsCooling":`Post-combustion limitée par le refroidissement`,"workshop.imbalance.afterburnerVsCooling.tip":`Surchauffe en ~{s} s : améliorez le refroidissement.`,"workshop.imbalance.pilotVsAirframe":`Pilote limité`,"workshop.imbalance.pilotVsAirframe.tip":`Voile noir dès {g} G, bien avant la limite du châssis : entraînez le pilote.`,"workshop.imbalance.gunHeat":`Canons en surchauffe rapide`,"workshop.imbalance.gunHeat.tip":`Surchauffe après ~{s} s de tir : améliorez le refroidissement.`,"workshop.stat.structure":`Limite structurelle`,"workshop.stat.afterburner":`Post-combustion`,"workshop.stat.engineCooling":`Refroid. moteur`,"workshop.stat.gunCooling":`Refroid. canons`,"workshop.stat.gTolerance":`Tolérance aux G`,"workshop.stat.recovery":`Récupération`,"workshop.stat.aimStability":`Stabilité de visée`,"workshop.unit.g":`G`,"workshop.unit.pctPerSec":`%/s`,"workshop.stat.ammo":`Munitions canon`,"workshop.stat.missiles":`Missiles`,"workshop.stat.missileDamage":`Dégâts missile`,"workshop.stat.lockTime":`Temps de verrouillage`,"workshop.stat.flares":`Leurres`,"workshop.unit.rounds":`obus`,"workshop.unit.s":`s`,"workshop.note.missile":`🚀 +1 missile au niveau {n}`,"workshop.imbalance.ammo":`Munitions limitées`,"workshop.imbalance.ammo.tip":`Seulement ~{s} s de tir continu : améliorez l'armement.`,"unlock.section":`Points de départ`,"unlock.status.unlocked":`Débloqué`,"unlock.status.locked":`Verrouillé`,"unlock.requirement":`Condition`,"unlock.best":`Ton record`,"unlock.wave":`vague {n}`,"unlock.available":`Disponible`,"unlock.buy":`Débloquer — {cost} $`,"unlock.needPrevious":`Débloque d'abord : {prev}`,"unlock.hint.wave":`Franchis la vague {n} pour débloquer (ou achète-le à l'atelier : {price} $)`,"unlock.hint.blocked":`Franchis la vague {n} pour débloquer (achat après : {prev})`,"unlock.hint.soon":`Bientôt disponible`,"unlock.toast":`🔓 Nouveau point de départ : {names}`},"./fr/visuals.json":{"visuals.before":`Avant`,"visuals.after":`Après`}}),i8={};for(let[e,t]of Object.entries(r8)){let n=e.split(`/`)[1];i8[n]=Object.assign(i8[n]??{},t)}var a8=function(){let e=new URLSearchParams(location.search).get(`lang`);if(e&&i8[e])return e;for(let e of navigator.languages??[navigator.language]){let t=e.slice(0,2).toLowerCase();if(i8[t])return t}return`fr`}();document.documentElement.lang=a8;function Z(e,t){let n=i8[a8]?.[e]??i8.fr?.[e]??e;if(t)for(let[e,r]of Object.entries(t))n=n.split(`{${e}}`).join(String(r));return n}function o8(e,t){try{e.setPointerCapture(t)}catch{}}var s8=class{stickX=0;stickY=0;throttle=0;brake=0;yawLeft=0;yawRight=0;fire=0;missile=0;flare=0;lookBack=0;gearPressed=!1;menuPressed=!1;root;stickBase;stickKnob;stickPointer=null;stickOrigin={x:0,y:0};radius=60;enabled=!1;shown=!1;constructor(e){this.root=document.createElement(`div`),this.root.className=`touch`,this.root.innerHTML=`
      <div class="touch-stick-zone"></div>
      <div class="touch-stick-base"><div class="touch-stick-knob"></div></div>
      <div class="touch-right">
        <div class="touch-row">
          <div class="touch-btn small" data-k="yawLeft">⟲ ${Z(`touch.yawLeft`)}</div>
          <div class="touch-btn small look" data-k="lookBack">${Z(`touch.lookBack`)}</div>
          <div class="touch-btn small" data-k="yawRight">${Z(`touch.yawRight`)} ⟳</div>
        </div>
        <div class="touch-row">
          <div class="touch-btn small flare" data-k="flare">${Z(`touch.flare`)}</div>
          <div class="touch-btn small missile" data-k="missile">${Z(`touch.missile`)}</div>
          <div class="touch-btn fire" data-k="fire">${Z(`touch.fire`)}</div>
        </div>
        <div class="touch-row">
          <div class="touch-btn brake" data-k="brake">${Z(`touch.brake`)}</div>
          <div class="touch-btn throttle" data-k="throttle">${Z(`touch.throttle`)}</div>
        </div>
      </div>
      <div class="touch-btn tiny gear" data-k="gear">${Z(`touch.gear`)}</div>
      <div class="touch-btn tiny menu-btn" data-k="menu">☰</div>`,e.appendChild(this.root),this.stickBase=this.root.querySelector(`.touch-stick-base`),this.stickKnob=this.root.querySelector(`.touch-stick-knob`);let t=this.root.querySelector(`.touch-stick-zone`);t.addEventListener(`pointerdown`,e=>{this.stickPointer===null&&(e.preventDefault(),this.stickPointer=e.pointerId,o8(t,e.pointerId),this.stickOrigin={x:e.clientX,y:e.clientY},this.stickBase.style.left=`${e.clientX}px`,this.stickBase.style.top=`${e.clientY}px`,this.stickBase.classList.add(`active`),this.moveStick(e.clientX,e.clientY))}),t.addEventListener(`pointermove`,e=>{e.pointerId===this.stickPointer&&this.moveStick(e.clientX,e.clientY)});let n=e=>{e.pointerId===this.stickPointer&&(this.stickPointer=null,this.stickX=this.stickY=0,this.stickKnob.style.transform=``,this.stickBase.classList.remove(`active`))};t.addEventListener(`pointerup`,n),t.addEventListener(`pointercancel`,n);for(let e of Array.from(this.root.querySelectorAll(`.touch-btn`))){let t=e.dataset.k;e.addEventListener(`pointerdown`,n=>{n.preventDefault(),o8(e,n.pointerId),e.classList.add(`down`),t===`gear`?this.gearPressed=!0:t===`menu`?this.menuPressed=!0:this[t]=1});let n=()=>{e.classList.remove(`down`),t!==`gear`&&t!==`menu`&&(this[t]=0)};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n)}this.enabled=matchMedia(`(pointer: coarse)`).matches||navigator.maxTouchPoints>0,window.addEventListener(`touchstart`,()=>{this.enabled||(this.enabled=!0,this.setVisible(this.shown))},{passive:!0}),this.setVisible(!1)}moveStick(e,t){let n=e-this.stickOrigin.x,r=t-this.stickOrigin.y,i=Math.hypot(n,r);i>this.radius&&(n=n/i*this.radius,r=r/i*this.radius),this.stickKnob.style.transform=`translate(${n}px, ${r}px)`,this.stickX=n/this.radius,this.stickY=r/this.radius}padConnected=!1;get active(){return this.enabled&&this.shown&&!this.padConnected}setGamepadConnected(e){this.padConnected=e,this.setVisible(this.shown)}setVisible(e){this.shown=e;let t=e&&this.enabled&&!this.padConnected;this.root.style.display=t?``:`none`,document.body.classList.toggle(`touch-mode`,t),e||(this.stickX=this.stickY=this.throttle=this.brake=this.yawLeft=this.yawRight=this.fire=this.missile=this.flare=this.lookBack=0,this.stickPointer=null,this.stickBase.classList.remove(`active`))}consumeGear(){let e=this.gearPressed;return this.gearPressed=!1,e}consumeMenu(){let e=this.menuPressed;return this.menuPressed=!1,e}},c8={core:`#fff1c4`,outer:`#ffb347`,lengthM:2.4},l8={core:`#fff0d0`,outer:`#ff9a3c`,diamond:`#fff6e0`,lengthM:4.5,diamonds:3},u8={minSweepDeg:20,maxSweepDeg:68,startKmh:400,fullKmh:900,rateDegS:14},d8=[{style:`piston`,engine:`propeller`,nozzleRadiusR:null,palette:{primary:`#5a6a3c`,secondary:`#7a7f82`,accent:`#c7d1b0`,canopy:`#1d2a36`,dark:`#323b24`},sweepOffsetDeg:0,finSweepOffsetDeg:0,lengthK:1.04,spanK:.96,rootChordK:1.28,tipChordK:1.1,canopyLength:1,canopyHeight:.95,number:`07`,flame:c8,afterburner:l8},{style:`attacker`,engine:`jet`,nozzleRadiusR:.5,palette:{primary:`#6e7479`,secondary:`#5a5f64`,accent:`#8f969c`,canopy:`#1b2836`,dark:`#45494d`},sweepOffsetDeg:-3,finSweepOffsetDeg:-22,lengthK:1.05,spanK:1.05,rootChordK:.92,tipChordK:1,canopyLength:.85,canopyHeight:1.05,number:`17`,flame:{core:`#fff4cf`,outer:`#ffab40`,lengthM:1.8},afterburner:{core:`#fff0d0`,outer:`#ff9a3c`,diamond:`#fff6e0`,lengthM:3.2,diamonds:2}},{style:`swingWing`,engine:`afterburner`,nozzleRadiusR:.5,palette:{primary:`#b8bec4`,secondary:`#eef0f1`,accent:`#c8372b`,canopy:`#26303a`,dark:`#4a525a`},sweepOffsetDeg:0,finSweepOffsetDeg:18,lengthK:1.12,spanK:1,rootChordK:.9,tipChordK:.7,canopyLength:1.15,canopyHeight:.9,number:`21`,flame:{core:`#fff8e0`,outer:`#ffa040`,lengthM:2.8},afterburner:{core:`#a9d4ff`,outer:`#ff8a3a`,diamond:`#ffffff`,lengthM:6.5,diamonds:4}},{style:`highSpeed`,engine:`afterburner`,nozzleRadiusR:.55,palette:{primary:`#17181b`,secondary:`#24262a`,accent:`#d9d9d9`,canopy:`#2a2f36`,dark:`#0b0c0e`},sweepOffsetDeg:0,finSweepOffsetDeg:0,lengthK:1.45,spanK:.9,rootChordK:1,tipChordK:1,canopyLength:.8,canopyHeight:.6,number:`04`,flame:{core:`#e8f2ff`,outer:`#ff9a50`,lengthM:3.2},afterburner:{core:`#bfe0ff`,outer:`#ff7f3a`,diamond:`#ffffff`,lengthM:8.5,diamonds:6}}],f8={maxLevel:6,trimColor:`#e8b923`,armorColor:`#56606b`,radiatorFace:`#1a1f25`},p8=1e-5;function m8(e,t,n){let r=e.length,i=e[0].length,a=t?i+1:i,o=new Float32Array(r*a*3),s=new Float32Array(r*a*2);for(let t=0;t<r;t++)for(let r=0;r<a;r++){let c=e[t][r%i],l=t*a+r;o[l*3]=c.x,o[l*3+1]=c.y,o[l*3+2]=c.z;let[u,d]=n(t,r,a);s[l*2]=u,s[l*2+1]=d}let c=[];for(let e=0;e<r-1;e++)for(let t=0;t<a-1;t++){let n=e*a+t,r=n+1,i=n+a,o=i+1;c.push(n,r,i,r,o,i)}let l=new lu;l.setAttribute(`position`,new W(o,3)),l.setAttribute(`uv`,new W(s,2)),l.setIndex(c),l.computeVertexNormals();let u=l.getAttribute(`normal`);if(t)for(let e=0;e<r;e++){let t=e*a,n=t+a-1,r=u.getX(t)+u.getX(n),i=u.getY(t)+u.getY(n),o=u.getZ(t)+u.getZ(n),s=Math.hypot(r,i,o)||1;u.setXYZ(t,r/s,i/s,o/s),u.setXYZ(n,r/s,i/s,o/s)}for(let t=0;t<r;t++){let n=e[t][0];if(!e[t].every(e=>e.distanceToSquared(n)<p8*p8))continue;let i=t+1<r?t+1:t-1;if(!(i<0))for(let e=0;e<a;e++){let n=i*a+e;u.setXYZ(t*a+e,u.getX(n),u.getY(n),u.getZ(n))}}return l}function h8(e){let t=e.getIndex();if(t){for(let e=0;e<t.count;e+=3){let n=t.getX(e+1);t.setX(e+1,t.getX(e+2)),t.setX(e+2,n)}t.needsUpdate=!0}let n=e.getAttribute(`normal`);if(n)for(let e=0;e<n.count;e++)n.setXYZ(e,-n.getX(e),-n.getY(e),-n.getZ(e));return e}function g8(e,t,n){let r=e.getAttribute(`normal`);return r.getX(t)*n.x+r.getY(t)*n.y+r.getZ(t)*n.z<0?h8(e):e}function _8(e,t,n){let r=n??e.reduce((e,t)=>e.add(t),new H).multiplyScalar(1/e.length),i=t.clone().normalize(),a=[r.x,r.y,r.z],o=[i.x,i.y,i.z],s=[.5,.5];for(let t of e)a.push(t.x,t.y,t.z),o.push(i.x,i.y,i.z),s.push(.5,.5);let c=[],l=e.length,u=!1;for(let t=0;t<l;t++){let n=e[t].clone().sub(r),a=e[(t+1)%l].clone().sub(r),o=n.cross(a);if(o.lengthSq()>1e-10){u=o.dot(i)<0;break}}for(let e=0;e<l;e++){let t=1+e,n=1+(e+1)%l;u?c.push(0,n,t):c.push(0,t,n)}let d=new lu;return d.setAttribute(`position`,new W(a,3)),d.setAttribute(`normal`,new W(o,3)),d.setAttribute(`uv`,new W(s,2)),d.setIndex(c),d}function v8(e,t,n=!1){let r=new Tm(e,t);r.rotateX(Math.PI/2);let i=r.getAttribute(`position`),a=0,o=-1;for(let e=0;e<i.count;e++){let t=i.getX(e)**2+i.getY(e)**2;t>o&&(o=t,a=e)}let s=new H(i.getX(a),i.getY(a),0);return n&&s.negate(),g8(r,a,s)}function y8(e,t){let n=e.length,r=[];for(let i=0;i<n-1;i++)r.push((t[i+1]-t[i])/Math.max(e[i+1]-e[i],1e-9));let i=Array(n).fill(0);if(n<2)return i;i[0]=r[0],i[n-1]=r[n-2];for(let t=1;t<n-1;t++){if(r[t-1]*r[t]<=0)continue;let n=e[t]-e[t-1],a=e[t+1]-e[t],o=2*a+n,s=a+2*n;i[t]=(o+s)/(o/r[t-1]+s/r[t])}return i}function b8(e,t,n,r){let i=e.length;if(r<=e[0])return t[0];if(r>=e[i-1])return t[i-1];let a=0;for(;a<i-2&&r>e[a+1];)a++;let o=e[a+1]-e[a],s=(r-e[a])/o,c=s*s,l=c*s;return(2*l-3*c+1)*t[a]+(l-2*c+s)*o*n[a]+(-2*l+3*c)*t[a+1]+(l-c)*o*n[a+1]}var x8=[`w`,`top`,`bot`,`y`,`n`,`x`],S8=class{stations;z0;z1;fs;vals;ms;constructor(e,t,n){this.stations=e,this.z0=t,this.z1=n;let r=[...e].sort((e,t)=>e.f-t.f);this.fs=r.map(e=>e.f);let i={},a={};for(let e of x8)i[e]=r.map(t=>e===`x`?t.x??0:t[e]),a[e]=y8(this.fs,i[e]);this.vals=i,this.ms=a}fOf(e){return(e-this.z0)/(this.z1-this.z0)}zOf(e){return this.z0+e*(this.z1-this.z0)}at(e){let t=Math.min(Math.max(this.fOf(e),this.fs[0]),this.fs[this.fs.length-1]),n=e=>b8(this.fs,this.vals[e],this.ms[e],t);return{w:Math.max(n(`w`),0),top:Math.max(n(`top`),0),bot:Math.max(n(`bot`),0),y:n(`y`),n:Math.max(n(`n`),.8),x:n(`x`)}}point(e,t,n,r=1,i=0,a=new H){let o=Math.cos(n),s=Math.sin(n),c=2/e.n,l=Math.sign(o)*Math.abs(o)**c,u=Math.sign(s)*Math.abs(s)**c,d=u>0?e.top:e.bot,f=e.w*l*r,p=d*u*r,m=Math.hypot(f,p),h=m>1e-6?f/m*i:o*i,g=m>1e-6?p/m*i:s*i;return a.set(e.x+f+h,e.y+p+g,t)}ring(e,t,n={}){let r=this.at(e),i=n.th0??-Math.PI/2,a=n.th1??Math.PI*1.5,o=Math.abs(a-i-Math.PI*2)<1e-6?t:t+1,s=[];for(let c=0;c<o;c++)s.push(this.point(r,e,i+(a-i)*c/t,n.scale??1,n.pad??0));return s}samples(e,t,n){let r=[];for(let i=0;i<n;i++){let a=i/(n-1),o=.6*a+.4*(.5-.5*Math.cos(Math.PI*a));r.push(e+(t-e)*o)}for(let n of this.fs){let i=this.zOf(n);i>e+1e-4&&i<t-1e-4&&r.push(i)}r.sort((e,t)=>e-t);let i=(t-e)/n*.35,a=[e];for(let e=1;e<r.length-1;e++)r[e]-a[a.length-1]>=i&&a.push(r[e]);return t-a[a.length-1]<i&&a.length>1?a[a.length-1]=t:a.push(t),a}geometry(e){let t=e.zA??this.z0,n=e.zB??this.z1,r=e.th0??-Math.PI/2,i=e.th1??Math.PI*1.5,a=Math.abs(i-r-Math.PI*2)<1e-6,o=this.samples(t,n,Math.max(e.rings,2)),s=o.map(t=>this.ring(t,e.segs,e)),c=m8(s,a,(e,t,n)=>[this.fOf(o[e]),t/(n-1)]),l=Math.floor(s.length/2),u=e.segs+1,d=s[l][0],f=this.at(o[l]);return g8(c,l*u,new H(d.x-f.x,d.y-f.y,0))}bottomAt(e){let t=this.at(e);return t.y-t.bot}topAt(e){let t=this.at(e);return t.y+t.top}};function C8(e){return 5*(.2969*Math.sqrt(e)-.126*e-.3516*e*e+.2843*e**3-.1036*e**4)}function w8(e,t){let n=t.chordDir??new H(0,0,1),r=[...e];if(t.tip===`round`&&r.length>=2){let e=r[r.length-2],t=r[r.length-1],i=t.chordDir??n,a=t.le.clone().sub(e.le);a.addScaledVector(i,-a.dot(i)).normalize();let o=t.thick;r.push({...t,le:t.le.clone().addScaledVector(a,o*.45).addScaledVector(i,t.chord*.03),chord:t.chord*.94,thick:o*.62}),r.push({...t,le:t.le.clone().addScaledVector(a,o*.8).addScaledVector(i,t.chord*.1),chord:t.chord*.8,thick:o*.04})}let i=Math.max(t.np,3),a=[];for(let e=i-1;e>=0;e--)a.push(.5-.5*Math.cos(Math.PI*e/(i-1)));for(let e=1;e<i;e++)a.push(.5-.5*Math.cos(Math.PI*e/(i-1)));let o=t.camber??0,s=r.map(e=>{let r=e.chordDir??n,s=e.thickDir??t.thickDir,c=e.thick/Math.max(e.chord,1e-4),l=e.chordEnd??1;return a.map((t,n)=>{let a=t*l,u=n<i,d=C8(a)*c*e.chord*(u?1:-1),f=(e.camber??o)*e.chord*4*a*(1-a);return e.le.clone().addScaledVector(r,a*e.chord).addScaledVector(s,d+f)})}),c=t.uOffset??0,l=t.uScale??1,u=m8(s,!1,(e,t)=>[c+l*a[t]*(r[e].chordEnd??1),r[e].v]);g8(u,Math.floor((i-1)/2),r[0].thickDir??t.thickDir);let d=[];if(r.length>=2){let e=r[r.length-1].le.clone().sub(r[0].le).normalize();t.root&&d.push(_8(s[0],e.clone().negate())),t.tip===`flat`&&d.push(_8(s[s.length-1],e))}return{geometry:u,caps:d}}function T8(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new lu;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=E8(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=E8(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function E8(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Sl(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var ex=rn===`high`;function tx(e){let t=e.replace(`#`,``),n=parseInt(t.length===3?t.split(``).map(e=>e+e).join(``):t,16);return[n>>16&255,n>>8&255,n&255]}function nx([e,t,n],r=1){let i=e=>Math.round(Math.min(Math.max(e,0),255));return`rgba(${i(e)},${i(t)},${i(n)},${r})`}function rx(e,t,n=1){let[r,i,a]=tx(e);return nx([r*t,i*t,a*t],n)}function ix(e,t,n){let r=tx(e),i=tx(t);return nx([r[0]+(i[0]-r[0])*n,r[1]+(i[1]-r[1])*n,r[2]+(i[2]-r[2])*n])}function ax(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var ox=class{W;H;c;b;constructor(e,t,n){this.W=e,this.H=t;let r=document.createElement(`canvas`);if(r.width=e,r.height=t,this.c=r.getContext(`2d`),n){let n=document.createElement(`canvas`);n.width=e,n.height=t,this.b=n.getContext(`2d`),this.b.fillStyle=`#808080`,this.b.fillRect(0,0,e,t)}else this.b=null}X(e){return e*this.W}Y(e){return(1-e)*this.H}fill(e){this.c.fillStyle=e,this.c.fillRect(0,0,this.W,this.H)}rect(e,t,n,r,i){this.c.fillStyle=i;let a=this.X(Math.min(e,n)),o=this.Y(Math.max(t,r));this.c.fillRect(a,o,Math.abs(n-e)*this.W,Math.abs(r-t)*this.H)}poly(e,t){let n=this.c;n.fillStyle=t,n.beginPath(),e.forEach(([e,t],r)=>r?n.lineTo(this.X(e),this.Y(t)):n.moveTo(this.X(e),this.Y(t))),n.closePath(),n.fill()}line(e,t,n,r,i=.32,a=1.2){let o=this.W/1024;for(let[s,c,l]of[[this.c,`rgba(15,18,22,${i})`,a*Math.max(o,.6)],[this.b,`#303030`,a*1.6*Math.max(o,.6)]])s&&(s.strokeStyle=c,s.lineWidth=l,s.beginPath(),s.moveTo(this.X(e),this.Y(t)),s.lineTo(this.X(n),this.Y(r)),s.stroke())}box(e,t,n,r,i=.32){this.line(e,t,n,t,i),this.line(n,t,n,r,i),this.line(n,r,e,r,i),this.line(e,r,e,t,i)}rivets(e,t,n,r,i=7){if(!ex)return;let a=(n-e)*this.W,o=(r-t)*this.H,s=Math.max(1,Math.floor(Math.hypot(a,o)/i));for(let i=0;i<=s;i++){let a=e+(n-e)*i/s,o=t+(r-t)*i/s;this.c.fillStyle=`rgba(0,0,0,0.18)`,this.c.fillRect(this.X(a)-.6,this.Y(o)-.6,1.3,1.3),this.b&&(this.b.fillStyle=`#9a9a9a`,this.b.fillRect(this.X(a)-.8,this.Y(o)-.8,1.6,1.6))}}gradV(e,t,n,r){let i=this.c.createLinearGradient(0,this.Y(e),0,this.Y(t));i.addColorStop(0,n),i.addColorStop(1,r),this.c.fillStyle=i;let a=Math.min(this.Y(e),this.Y(t));this.c.fillRect(0,a,this.W,Math.abs(this.Y(t)-this.Y(e)))}gradU(e,t,n,r){let i=this.c.createLinearGradient(this.X(e),0,this.X(t),0);i.addColorStop(0,n),i.addColorStop(1,r),this.c.fillStyle=i,this.c.fillRect(Math.min(this.X(e),this.X(t)),0,Math.abs(this.X(t)-this.X(e)),this.H)}streaks(e,t,n,r){for(let i=0;i<t;i++){let t=e()*n;if(this.c.fillStyle=e()<.5?`rgba(0,0,0,${t})`:`rgba(255,255,255,${t*.6})`,r){let t=e(),n=e();this.c.fillRect(this.X(n),this.Y(t),(.05+e()*.25)*this.W,1+e()*1.5)}else{let t=e(),n=e();this.c.fillRect(this.X(t),this.Y(n),1+e()*1.5,(.05+e()*.2)*this.H)}}}camo(e,t,n,r){for(let i=0;i<n;i++){let n=e(),i=e(),a=[],o=5+Math.floor(e()*3);for(let t=0;t<o;t++){let s=t/o*Math.PI*2+e()*.5,c=r*(.5+e()*.8);a.push([n+Math.cos(s)*c*.6,i+Math.sin(s)*c])}this.poly(a,t)}}textures(){let e=new of(this.c.canvas);e.colorSpace=aa,e.wrapS=e.wrapT=dn,e.anisotropy=ex?4:1;let t=null;return this.b&&(t=new of(this.b.canvas),t.wrapS=t.wrapT=dn,t.anisotropy=ex?4:1),{map:e,bump:t}}};function sx(e){e(.25,1),e(.75,-1)}var cx={piston:.66,attacker:.33,swingWing:.13,highSpeed:.3,drone:0};function lx(e,t,n,r,i,a,o){if(!t)return;let s=e.c,c=r*e.H,l=Math.min(Math.max(i*(e.W/e.H)*.5,.15),3);sx((r,i)=>{s.save(),s.translate(e.X(n),e.Y(r-i*.04)),s.scale(i>0?-l:l,i>0?1:-1),s.font=`bold ${Math.round(c)}px "Arial Black", Arial, sans-serif`,s.textAlign=`center`,s.textBaseline=`middle`,o&&(s.lineWidth=Math.max(2,c*.08),s.strokeStyle=o,s.strokeText(t,0,0)),s.fillStyle=a,s.fillText(t,0,0),s.restore()})}function ux(e,t,n,r,i){for(let a=0;a<r;a++){let r=t()*.95,a=t();e.rect(r,a,r+.04+t()*.1,a+.05+t()*.12,rx(n,1-i/2+t()*i))}}function dx(e,t){return e===`drone`?{...t,primary:ix(t.primary,`#15171a`,.45)}:t}function fx(e,t,n,r){let i=dx(t,n),a=ax(11+t.length*7),o=t===`drone`;e.fill(i.primary);let s=r.aspect??.4;if(t===`piston`)ux(e,a,i.primary,40,.08),e.camo(a,i.secondary,30,.11),e.camo(a,rx(i.primary,.9),14,.06),e.rect(0,0,.035,1,i.accent),e.rect(.8,0,.835,1,i.accent);else if(t===`attacker`)e.camo(a,rx(i.primary,.84),24,.08),e.gradV(0,.2,rx(i.primary,1.05),`rgba(0,0,0,0)`),e.rect(.84,0,.88,1,i.secondary),e.rect(.885,0,.893,1,i.accent),e.rect(0,0,.025,1,rx(i.dark,.9));else if(t===`swingWing`){let t=ix(i.primary,`#ffffff`,.25);e.gradV(0,.2,t,i.primary),e.gradV(.8,1,i.primary,i.primary),e.rect(0,0,.1,1,ix(i.primary,`#7d8690`,.6)),e.line(.1,0,.1,1,.45,1.6),sx((t,n)=>{e.rect(.22,t+n*.085,.95,t+n*.095,i.secondary),e.rect(.22,t+n*.1,.95,t+n*.105,i.accent)})}else t===`highSpeed`?(ux(e,a,i.primary,36,.25),sx(t=>e.rect(.06,t-.004,.92,t+.004,rx(i.secondary,.85))),e.rect(0,0,.012,1,`#2a2d33`)):(ux(e,a,i.primary,18,.2),sx((t,n)=>e.rect(.1,t-n*.02,.14,t+n*.06,i.secondary)));if(!o&&r.canopyU1>r.canopyU0){let n=t===`piston`?i.dark:t===`highSpeed`?`#0b0c0e`:rx(i.dark,.75);e.rect(Math.max(.09,r.canopyU0-.12),.42,r.canopyU1,.58,n)}let c=o?[.12,.28,.45,.62,.8,.93]:[.06,.14,.22,.3,.52,.6,.68,.76,.84,.92],l=t===`highSpeed`?.5:.32;for(let n of c){let i=n>r.canopyU0-.01&&n<r.canopyU1+.01;if(o)for(let t=0;t<10;t++)e.line(n+(t%2?.012:0),t/10,n+(t%2?0:.012),(t+1)/10,.28);else i?(e.line(n,0,n,.38,l),e.line(n,.62,n,1,l)):e.line(n,0,n,1,l),e.rivets(n-.004,0,n-.004,1,t===`piston`?5:7)}for(let n of[.12,.38,.62,.88])e.line(.03,n,.97,n,.22),e.rivets(.03,n+.006,.97,n+.006,t===`piston`?6:9);for(let t=0;t<(ex?16:8);t++){let t=.05+a()*.85,n=.05+a()*.9;t>r.canopyU0-.02&&t<r.canopyU1&&n>.36&&n<.64||e.box(t,n,t+.015+a()*.035,n+.02+a()*.05,.28)}if(!o&&r.number){let n=t===`highSpeed`?`#e9e9e9`:t===`piston`?i.accent:`#1b1e22`,a=t===`piston`?null:t===`highSpeed`?rx(i.secondary,.9):null;lx(e,r.number,cx[t],t===`highSpeed`?.08:.13,s,n,a)}t===`piston`&&sx((t,n)=>{let r=e.c.createLinearGradient(e.X(.08),0,e.X(.34),0);r.addColorStop(0,`rgba(30,26,22,0.55)`),r.addColorStop(1,`rgba(30,26,22,0)`),e.c.fillStyle=r,e.c.fillRect(e.X(.08),e.Y(t+n*.14)-(n>0?0:.05*e.H),e.X(.34)-e.X(.08),.05*e.H)}),e.streaks(a,ex?260:120,t===`highSpeed`?.035:.05,!0),t!==`piston`&&e.gradU(.86,1,`rgba(20,18,16,0)`,`rgba(20,18,16,0.45)`),e.gradV(0,.1,`rgba(0,0,0,0.22)`,`rgba(0,0,0,0)`),e.gradV(1,.9,`rgba(0,0,0,0.22)`,`rgba(0,0,0,0)`)}function px(e,t,n,r,i){e.poly([[t,n],[t+r,n+r*.8],[t+r*1.5,n+r*.8],[t+r*.5,n],[t+r*1.5,n-r*.8],[t+r,n-r*.8]],i)}function mx(e,t,n){let r=dx(t,n),i=ax(29+t.length),a=t===`drone`;e.fill(r.primary),t===`piston`?(ux(e,i,r.primary,30,.08),e.camo(i,r.secondary,26,.12),e.camo(i,rx(r.primary,.9),12,.07),e.rect(0,.55,.035,1,`#d6ad3a`)):t===`attacker`?(e.camo(i,rx(r.primary,.84),16,.1),px(e,.25,.7,.12,r.accent),e.rect(0,.9,1,.93,r.secondary)):t===`swingWing`?(e.rect(0,.9,1,1,r.secondary),e.rect(0,.88,1,.895,r.accent),e.rect(0,0,.05,1,rx(r.primary,.92))):t===`highSpeed`?(ux(e,i,r.primary,24,.25),e.rect(.02,.04,.025,.96,rx(r.secondary,.8)),e.rect(.02,.955,.98,.96,rx(r.secondary,.8))):(ux(e,i,r.primary,10,.2),e.rect(0,.9,1,.94,r.secondary)),e.line(.76,.05,.76,.9,.42,1.6),e.line(.76,.5,1,.5,.42,1.6),e.line(.76,.05,1,.05,.42,1.6),e.line(.76,.9,1,.9,.42,1.6),t!==`piston`&&e.line(.1,.12,.1,.96,.3,1.2);for(let n of[.18,.62])e.line(n,.02,n,.98,.18),e.rivets(n,.02,n,.98,t===`piston`?5:8);for(let t of[.25,.45,.68])e.line(.18,t,.62,t,.2);for(let t=0;t<(ex?8:4);t++){let t=.22+i()*.35,n=.12+i()*.7;e.box(t,n,t+.05,n+.05,.25)}t===`piston`&&(e.rect(.2,0,.6,.07,rx(r.dark,1,.8)),e.rect(0,.33,.035,.37,r.accent)),e.streaks(i,ex?160:70,.05,!0),a||e.gradV(0,.08,`rgba(0,0,0,0.28)`,`rgba(0,0,0,0)`),e.gradU(.9,1,`rgba(0,0,0,0)`,`rgba(0,0,0,0.12)`)}function hx(e,t,n){let r=dx(t,n),i=ax(47+t.length);if(e.fill(r.primary),t===`piston`)ux(e,i,r.primary,8,.12),e.rect(0,.78,1,1,r.secondary),e.rect(0,.74,1,.765,r.accent),e.rect(0,0,1,.12,r.secondary);else if(t===`attacker`)e.camo(i,rx(r.primary,.84),8,.12),e.rect(0,.84,1,1,r.secondary),e.rect(0,.8,1,.825,r.accent),px(e,.3,.55,.12,r.accent);else if(t===`swingWing`){e.rect(0,.45,1,.82,r.secondary);for(let t=0;t<3;t++)px(e,.18+t*.2,.63,.1,r.accent);e.rect(0,.82,1,1,`#16181b`),e.rect(0,.42,1,.45,r.accent)}else t===`highSpeed`?(ux(e,i,r.primary,8,.25),e.rect(0,.88,1,.9,rx(r.secondary,.85)),px(e,.35,.5,.08,`#d8d8d8`)):e.rect(0,.84,1,.9,r.secondary);e.line(.7,.04,.7,.9,.42,1.6),e.line(.7,.9,1,.9,.42,1.6),e.line(.2,.05,.2,.95,.18),e.rivets(.2,.05,.2,.95,8),e.line(0,.5,.7,.5,.18),e.streaks(i,ex?60:30,.05,!0),e.gradV(0,.1,`rgba(0,0,0,0.25)`,`rgba(0,0,0,0)`)}function gx(e,t,n){let r=dx(t,n),i=ax(71+t.length);e.fill(r.primary),t===`attacker`&&e.camo(i,rx(r.primary,.84),10,.1),(t===`piston`||t===`highSpeed`)&&ux(e,i,r.primary,12,t===`piston`?.12:.25);for(let t of[.15,.35,.55,.75,.9])e.line(t,0,t,1,.26),e.rivets(t-.006,0,t-.006,1);for(let t of[.2,.5,.8])e.line(0,t,1,t,.18);e.streaks(i,ex?80:40,.05,!0),e.gradU(.85,1,`rgba(20,18,16,0)`,`rgba(20,18,16,0.35)`),e.gradV(0,.15,`rgba(0,0,0,0.2)`,`rgba(0,0,0,0)`)}var _x=new Map;function vx(e,t,n,r={canopyU0:0,canopyU1:0}){let i=`${e}|${n}|${JSON.stringify(t)}|${r.canopyU0.toFixed(3)}|${r.canopyU1.toFixed(3)}|${r.number??``}|${(r.aspect??0).toFixed(2)}|${rn}`,a=_x.get(i);if(a)return a;let o=ex?1:.5,[s,c]={fuse:[1024,512],wing:[512,512],fin:[256,256],plain:[512,256]}[n],l=new ox(Math.round(s*o),Math.round(c*o),ex);n===`fuse`?fx(l,e,t,r):n===`wing`?mx(l,e,t):n===`fin`?hx(l,e,t):gx(l,e,t);let u=l.textures();return _x.set(i,u),u}var yx=null;function bx(){if(yx)return yx;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(40,40,40,0)`),n.addColorStop(.25,`rgba(40,40,40,0.25)`),n.addColorStop(.8,`rgba(60,60,60,0.35)`),n.addColorStop(.86,`rgba(240,200,60,0.55)`),n.addColorStop(.97,`rgba(240,200,60,0.4)`),n.addColorStop(1,`rgba(240,200,60,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),yx=new of(e),yx.colorSpace=aa,yx}var xx=null;function Sx(){if(xx)return xx;let e=document.createElement(`canvas`);e.width=16,e.height=128;let t=e.getContext(`2d`),n=t.createLinearGradient(0,128,0,0);return n.addColorStop(0,`#8a8f96`),n.addColorStop(.35,`#a09078`),n.addColorStop(.6,`#7d6a8a`),n.addColorStop(.85,`#5d6b86`),n.addColorStop(1,`#3a3d44`),t.fillStyle=n,t.fillRect(0,0,16,128),xx=new of(e),xx.colorSpace=aa,xx}var Cx=rn===`high`,wx=new Map;function Tx(e,t){let n=wx.get(e);if(n)return n;let r=t();return wx.set(e,r),r}var Ex={piston:{rough:.62,metal:.08,clearcoat:.12},attacker:{rough:.62,metal:.05,clearcoat:.15},swingWing:{rough:.5,metal:.06,clearcoat:.35},highSpeed:{rough:.78,metal:.25,clearcoat:0},drone:{rough:.68,metal:.22,clearcoat:0}};function e5(e,t,n,r){return Tx(`paint|${e}|${n}|${JSON.stringify(t)}|${r?`${r.canopyU0.toFixed(3)},${r.canopyU1.toFixed(3)},${r.number??``},${r.aspect??0}`:``}`,()=>{let i=vx(e,t,n,r),a=Ex[e];return e===`drone`||e===`highSpeed`?new hh({map:i.map,bumpMap:i.bump,bumpScale:.6,roughness:a.rough,metalness:a.metal}):Cx?new gh({map:i.map,bumpMap:i.bump,bumpScale:.7,roughness:a.rough,metalness:a.metal,clearcoat:a.clearcoat,clearcoatRoughness:.2}):new hh({map:i.map,roughness:a.rough+.05,metalness:a.metal})})}function t5(e,t={}){return Tx(`solid|${e}|${t.metal??.1}|${t.rough??.6}|${t.clearcoat??0}|${+!!t.flat}|${t.side??0}`,()=>{let n={color:e,metalness:t.metal??.1,roughness:t.rough??.6,flatShading:!!t.flat,side:t.side??0};return Cx&&t.clearcoat?new gh({...n,clearcoat:t.clearcoat,clearcoatRoughness:.15}):new hh(n)})}function n5(e){return Tx(`basic|${e}`,()=>new xu({color:e,toneMapped:!1}))}var r5={tire:()=>t5(`#161718`,{rough:.92,metal:0}),hub:()=>t5(`#b9bec4`,{metal:.85,rough:.3}),chrome:()=>t5(`#d8dde2`,{metal:1,rough:.15}),gearLeg:()=>t5(`#c9ced3`,{metal:.5,rough:.4}),gunMetal:()=>t5(`#2b2e33`,{metal:.8,rough:.35}),intake:()=>t5(`#0c0e11`,{metal:0,rough:1,side:2}),interior:()=>t5(`#2a2e33`,{metal:.1,rough:.85}),seat:()=>t5(`#3b3f2e`,{metal:0,rough:.9}),helmet:()=>t5(`#e9e7df`,{metal:.1,rough:.35,clearcoat:.6}),visor:()=>t5(`#20242a`,{metal:.6,rough:.1}),frame:()=>t5(`#2c3036`,{metal:.4,rough:.45}),antenna:()=>t5(`#1e2125`,{metal:.2,rough:.6})},i5={aileron:{pitch:0,roll:-1,yaw:0},elevator:{pitch:-1,roll:0,yaw:0},rudder:{pitch:0,roll:0,yaw:1},elevon:{pitch:-.7,roll:-1,yaw:0},stabilator:{pitch:-1,roll:-.5,yaw:0}},a5=20,o5=.004,s5=.007;function c5(e,t,n){return e+(t-e)*n}function l5(e,t,n){let r=Math.min(Math.max((n-e.v)/Math.max(t.v-e.v,1e-9),0),1);return{le:e.le.clone().lerp(t.le,r),chord:c5(e.chord,t.chord,r),thick:c5(e.thick,t.thick,r),v:n,camber:e.camber===void 0&&t.camber===void 0?void 0:c5(e.camber??0,t.camber??0,r),chordDir:e.chordDir&&t.chordDir?e.chordDir.clone().lerp(t.chordDir,r).normalize():e.chordDir,thickDir:e.thickDir&&t.thickDir?e.thickDir.clone().lerp(t.thickDir,r).normalize():e.thickDir}}function u5(e,t){for(let n=0;n<e.length-1;n++)if(t<=e[n+1].v)return l5(e[n],e[n+1],t);return l5(e[e.length-2],e[e.length-1],t)}function d5(e,t,n){let r=e.chordDir??t.chordDir??new H(0,0,1),i=e.thickDir??t.thickDir,a=e.camber??t.camber??0;return{h:e.le.clone().addScaledVector(r,n*e.chord).addScaledVector(i,a*e.chord*4*n*(1-n)),te:e.le.clone().addScaledVector(r,e.chord),halfT:C8(n)*e.thick}}function f5(e,t,n,r,i,a,o){let s=e.controls&&r?r.filter(e=>e.v1-e.v0>.03&&e.hinge>.3&&e.hinge<.97):[];if(!s.length||t.length<2){let{geometry:e,caps:r}=w8(t,n);a.add(e,i);for(let e of r)a.add(e,i);return}let c=t[0].v,l=t[t.length-1].v,u=e=>s.find(t=>e>t.v0+1e-6&&e<t.v1-1e-6),d=e=>s.some(t=>Math.abs(e-t.v0)<o5*1.5||Math.abs(e-t.v1)<o5*1.5),f=[];t.forEach((e,n)=>{let r=n===0||n===t.length-1;if(!r&&d(e.v))return;let i=u(e.v)??(r&&s.find(t=>Math.abs(e.v-t.v0)<1e-6||Math.abs(e.v-t.v1)<1e-6));f.push(i?{...e,chordEnd:i.hinge}:e)});for(let e of s)e.v0>c+o5*2&&f.push(u5(t,e.v0-o5),{...u5(t,e.v0),chordEnd:e.hinge}),e.v1<l-o5*2&&f.push({...u5(t,e.v1),chordEnd:e.hinge},u5(t,e.v1+o5));f.sort((e,t)=>e.v-t.v||(e.chordEnd??1)-(t.chordEnd??1));let{geometry:p,caps:m}=w8(f,n);a.add(p,i);for(let e of m)a.add(e,i);let h=[],g=()=>{h.length>=2&&a.add(g8(m8(h,!1,(e,t)=>[.99,t]),0,function(e,t){return e.chordDir??t.chordDir??new H(0,0,1)}(f[0],n)),i),h=[]};for(let e of f){if(e.chordEnd===void 0||e.chordEnd>=1){g();continue}let{h:t,halfT:r}=d5(e,n,e.chordEnd),i=e.thickDir??n.thickDir;h.push([t.clone().addScaledVector(i,r),t.clone().addScaledVector(i,-r)])}g();for(let r of s){let a=Math.max(r.v0,c)+(r.gap??s5),s=Math.min(r.v1,l)-(r.gap??s5),u=[a,...t.map(e=>e.v).filter(e=>e>a+o5&&e<s-o5),s].map(e=>{let i=u5(t,e),{h:a,te:o,halfT:s}=d5(i,n,r.hinge);return{le:a,chord:Math.max(a.distanceTo(o),.02),thick:Math.max(s*1.9,.006),v:e,camber:0,chordDir:o.clone().sub(a).normalize(),thickDir:i.thickDir??n.thickDir}}),d=w8(u,{...n,np:Math.max(Math.round(n.np*.6),4),tip:`flat`,root:!0,camber:0,uOffset:r.hinge,uScale:1-r.hinge});p5(e,[d.geometry,...d.caps],i,u[0].le,u[u.length-1].le,r.mix,o,r.maxDeg)}}function p5(e,t,n,r,i,a,o,s=a5){let c=new sc;c.position.copy(r);let l=new y5(new os().makeTranslation(-r.x,-r.y,-r.z));for(let e of t)l.add(e,n);l.flush(c,e.owned),e.root.add(c);let u=i.clone().sub(r).normalize();return(Math.abs(u.y)>Math.abs(u.x)?u.y<0:u.x<0)&&u.negate(),e.surfaces.push({group:c,axis:u,mix:{...a,roll:a.roll*(o<0?-1:1)},maxRad:s*h5,angle:0}),c}function m5(e,t,n){if(!e.length)return;let r=Number.isFinite(n.pitch)?n.pitch:0,i=Number.isFinite(n.roll)?n.roll:0,a=Number.isFinite(n.yaw)?n.yaw:0,o=1-Math.exp(-12*Math.max(t,0));for(let t of e){let e=Math.min(Math.max(t.mix.pitch*r+t.mix.roll*i+t.mix.yaw*a,-1),1);t.angle+=(e*t.maxRad-t.angle)*o,t.group.quaternion.setFromAxisAngle(t.axis,t.angle)}}var h5=Math.PI/180;function g5(e){for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&t!==`uv`&&e.deleteAttribute(t);let t=e.getAttribute(`position`).count;return e.getAttribute(`uv`)||e.setAttribute(`uv`,new W(new Float32Array(t*2),2)),e.getAttribute(`normal`)||e.computeVertexNormals(),e.index||e.setIndex(Array.from({length:t},(e,t)=>t)),e.clearGroups(),e}var _5=new lo,v5=new H;function Q(e,t=[0,0,0],n=1){let r=Array.isArray(e)?new H(...e):e;return _5.setFromEuler(new gs(t[0],t[1],t[2])),typeof n==`number`?v5.setScalar(n):v5.set(n[0],n[1],n[2]),new os().compose(r,_5,v5)}var y5=class{offset;lists=new Map;constructor(e){this.offset=e}add(e,t,n){n&&e.applyMatrix4(n),this.offset&&e.applyMatrix4(this.offset);let r=this.lists.get(t);r||this.lists.set(t,r=[]),r.push(g5(e))}flush(e,t){for(let[n,r]of this.lists){let i=r.length===1?r[0]:T8(r,!1);if(i)i!==r[0]&&r.forEach(e=>e.dispose()),e.add(new G(i,n)),t.push(i);else for(let i of r)e.add(new G(i,n)),t.push(i)}this.lists.clear()}};function b5(e,t){return e.wingParts?e.wingParts[t<0?0:1]:e.parts}function $(e,t,n){return e.high?t:n}function x5(e,t,n){let r=Math.abs(t),i=e.body.at(n);if(r<=i.w*.92&&n>=e.body.z0&&n<=e.body.z1)return i.y-i.bot*.85;for(let t of e.pods){if(n<t.z0||n>t.z1)continue;let e=t.at(n);if(Math.abs(r-Math.abs(e.x))<=e.w*.9)return e.y-e.bot*.85}return null}function S5(e,t){let n=e.wing,r=Math.abs(t);if(r>n.halfSpan)return null;let i=r/n.halfSpan,a=n.thick*(1-.45*i);return n.y+Math.tan(n.dihedral)*r-a*.35}function C5(e,t){let n=e.wing,r=t.rootX??0,i=$(e,14,7);for(let a of[-1,1]){let o=r/n.halfSpan,s=n.rootChord+(n.tipChord-n.rootChord)*o,c=[{le:new H(a*r,n.y+Math.tan(n.dihedral)*r,n.rootLEz+Math.tan(n.sweep)*r),chord:s,thick:n.thick,v:o},{le:new H(a*n.halfSpan,n.tipY,n.tipLEz),chord:n.tipChord,thick:n.thick*.55,v:1}],l=b5(e,a);f5(e,c,{thickDir:new H(0,1,0),np:i,tip:t.tip,root:r>0,camber:t.camber??0},t.flaps,t.mat??e.mWing,l,a),e.style!==`drone`&&w5(e,a,new H(a*(n.halfSpan+(t.tip===`round`?n.thick*.3:.01)),n.tipY,n.tipLEz+n.tipChord*.25))}}function w5(e,t,n){b5(e,t).add(new ih(.055,8,6),n5(t<0?`#ff2a1e`:`#22ff6a`),Q(n))}function T5(e,t){let n=e.s.tail;if(n.spanM<=0)return;let r=t.chordScale??1,i=Math.max(n.spanM/2*(t.spanScale??1),t.rootX+.4),a=(n.sweepDeg+t.sweepAdd)*h5,o=n.rootChordM*r,s=n.tipChordM*r,c=n.posZ-o/2;for(let n of[-1,1]){let r=[{le:new H(n*t.rootX,t.y,c+Math.tan(a)*t.rootX*.2),chord:o,thick:o*.09,v:0},{le:new H(n*i,t.y,c+Math.tan(a)*i),chord:s,thick:s*.07,v:1}],l={thickDir:new H(0,1,0),np:$(e,10,6),tip:t.tip,root:t.rootX>.05};if(t.allMoving&&e.controls){let{geometry:i,caps:a}=w8(r,l),s=r[0].le.clone().setZ(r[0].le.z+o*t.allMoving.pivot);p5(e,[i,...a],e.mFin,s,s.clone().setX(s.x+n),t.allMoving.mix,n,t.allMoving.maxDeg)}else f5(e,r,l,t.flaps,e.mFin,e.parts,n)}}function E5(e,t){let n=e.s.fin,r=n.heightM*(t.heightScale??1),i=t.chordScale??1,a=n.rootChordM*i,o=n.tipChordM*i,s=n.posZ-a/2+(t.zShift??0),c=Math.min(n.sweepDeg+t.sweepAdd,65)*h5,l=new H(t.x,t.rootY,s),u=new H(t.x+Math.sin(t.cant)*r,t.rootY+Math.cos(t.cant)*r,s+Math.tan(c)*r),d=new H(Math.cos(t.cant),-Math.sin(t.cant),0);f5(e,[{le:l.clone().addScaledVector(new H(Math.sin(t.cant),Math.cos(t.cant),0),-.12),chord:a,thick:a*.09,v:0},{le:u,chord:o,thick:o*.07,v:1}],{thickDir:d,np:$(e,10,6),tip:t.tip,root:!1},t.flaps,e.mFin,e.parts,1),e.finTips.push({tip:u,chord:o})}function e7(e,t,n,r,i,a,o,s){e.parts.add(t7(t,n,r,i,a,o),s)}function t7(e,t,n,r,i,a){let{geometry:o}=w8([{le:e,chord:t,thick:i,v:0},{le:n,chord:r,thick:i*.6,v:1}],{thickDir:a,np:5,tip:`round`,root:!1});return o}function n7(e,t){let n=t.z1-t.z0,r=new S8(t.profile.map(([r,i,a])=>{let o=t.z0+r*n,s=e.body.at(o),c=e.body.point(s,o,t.sillTh),l=e.body.topAt(o);return{f:r,w:Math.max(c.x-s.x,.02)*i,top:Math.max(l-c.y+a*t.h,.01),bot:.01,y:c.y,n:2.3}}),t.z0,t.z1),i={th0:0,th1:Math.PI};e.parts.add(r.geometry({...i,segs:$(e,26,14),rings:$(e,20,10)}),function(e){return Tx(`glass|${e}`,()=>{let t=`#`+new U(e).lerp(new U(`#9fc2dc`),.45).getHexString();return Cx?new gh({color:t,metalness:.2,roughness:.03,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.32,envMapIntensity:1.6,specularIntensity:1}):new hh({color:t,metalness:.4,roughness:.08,transparent:!0,opacity:.4})})}(e.pal.canopy));for(let i of t.frames){let a=t.z0+i*n;e.parts.add(r.geometry({zA:a-.035,zB:a+.035,pad:.014,th0:0,th1:Math.PI,segs:$(e,16,8),rings:2}),r5.frame())}for(let i of[.06,Math.PI-.06])e.parts.add(r.geometry({zA:t.z0+n*.04,zB:t.z1-n*.03,pad:.012,th0:i-.07,th1:i+.07,segs:2,rings:$(e,10,6)}),r5.frame());e.parts.add(e.body.geometry({zA:t.z0+n*.05,zB:t.z1-n*.04,pad:.008,th0:t.sillTh,th1:Math.PI-t.sillTh,segs:10,rings:6}),r5.interior()),t.seats.forEach((r,i)=>{let a=t.z0+r*n,o=e.body.topAt(a)+(t.seatRise?.[i]??0)*.5,s=e.body.topAt(a)+t.h*.72-.13+(t.seatRise?.[i]??0)*.3;e.parts.add(new K(.34,Math.min(.5,t.h*.9),.14),r5.seat(),Q([0,o+t.h*.3,a+.26])),e.parts.add(new ih(.125,$(e,14,8),$(e,10,6)),r5.helmet(),Q([0,s,a+.06])),e.parts.add(new ih(.128,$(e,14,8),$(e,6,4),Math.PI*.6,Math.PI*.8,Math.PI*.35,Math.PI*.3),r5.visor(),Q([0,s,a+.06])),e.parts.add(new ih(.2,10,6),r5.interior(),Q([0,o+.12,a+.08],[0,0,0],[1,.7,1.1])),e.parts.add(new K(.44,.1,.2),r5.interior(),Q([0,o+.08,a-.42]))})}function r7(e,t,n,r,i,a,o=8){let s=n.clone().sub(t),c=s.length();if(c<1e-4)return;let l=new df(i,r,c,o,1,!1);l.translate(0,c/2,0);let u=new lo().setFromUnitVectors(new H(0,1,0),s.normalize());l.applyQuaternion(u),l.translate(t.x,t.y,t.z),e.parts.add(l,a)}function i7(e){let t=Math.min(Math.max(Math.floor(e.spec.weapons?.missiles?.count??0),0),6);if(t<=0)return;let n=e.wing,r=Math.min(2.7,e.L*.3),i=r*.026,a=t5(`#e9ecef`,{metal:.15,rough:.4,clearcoat:.5}),o=t5(`#e0b42a`,{rough:.5}),s=t5(`#3a3f47`,{metal:.7,rough:.12}),c=t5(`#c8ccd1`,{metal:.2,rough:.5}),l=[];if(e.missileSpots)l.push(...e.missileSpots.slice(0,t));else{let r=[.55,.35,.78];for(let i=0;i<Math.floor(t/2);i++){let t=n.halfSpan*r[i],a=n.rootChord+(n.tipChord-n.rootChord)*(t/n.halfSpan),o=n.rootLEz+Math.tan(n.sweep)*t,s=(S5(e,t)??n.y)+.02;for(let e of[1,-1])l.push({x:e*t,yTop:s,z:o+a*.45})}if(t%2==1){let t=e.s.wing.posZ;l.push({x:0,yTop:e.body.bottomAt(t)+.02,z:t})}}l.sort((e,t)=>Math.abs(e.x)-Math.abs(t.x)||t.x-e.x);let u=new Map,d=0,f={add(e,t,n){n&&e.applyMatrix4(n);let r=u.get(t);r||u.set(t,r=l.map(()=>[])),r[d].push(g5(e))}},p=(t,n,l,u)=>{let d=n-(u?.2:.03)-i,p=l-r*.5,m=v8([new V(0,0),new V(i*.5,r*.02),new V(i*.92,r*.06),new V(i,r*.1),new V(i,r*.97),new V(i*.8,r),new V(0,r)],$(e,12,8));f.add(m,a,Q([t,d,p])),f.add(new ih(i*.62,8,6),s,Q([t,d,p+r*.035]));let h=new df(i*1.01,i*1.01,r*.03,$(e,12,8),1,!0);h.rotateX(Math.PI/2),f.add(h,o,Q([t,d,p+r*.16]));for(let e=0;e<4;e++){let n=Math.PI/4+e*Math.PI/2,a=new H(Math.cos(n),Math.sin(n),0),o=new H(-Math.sin(n),Math.cos(n),0);for(let[e,n,s]of[[.18,i*1.7,r*.06],[.86,i*2.6,r*.12]]){let l=new H(t,d,p+r*e).addScaledVector(a,i*.9),u=l.clone().addScaledVector(a,n).add(new H(0,0,s*.6));f.add(t7(l,s,u,s*.35,.012,o),c)}}u&&(e.parts.add(new K(.06,.2,r*.42),e.mPlain,Q([t,n-.1,l-r*.02])),e.parts.add(new K(.05,.04,r*.6),r5.gunMetal(),Q([t,d+i+.02,l])))};l.forEach((e,t)=>{d=t,p(e.x,e.yTop,e.z,!0)});for(let[t,n]of u){let r=n.flat(),i=r.length===1?r[0]:T8(r,!1);if(!i)continue;i!==r[0]&&r.forEach(e=>e.dispose());let a=[0];for(let e of n)a.push(a[a.length-1]+e.reduce((e,t)=>e+(t.index?.count??0),0));let o=new G(i,t);o.userData.role=`missiles`,e.root.add(o),e.owned.push(i),e.missileRanges.push({geometry:i,counts:a})}}function a7(e,t,n,r,i){let a=$(e,24,12),o=t.z0,s=t.ring(o,a),c=t.ring(o,a,{scale:.82}),l=t.ring(o+n,a,{scale:.8}).map(e=>e.setZ(o+n)),u=m8([s,c],!0,()=>[.02,.5]);e.parts.add(g8(u,0,new H(0,0,-1)),r);let d=m8([c,l],!0,()=>[.5,.5]),f=t.at(o);e.parts.add(g8(d,0,new H(f.x-c[0].x,f.y-c[0].y,0)),r5.intake()),e.parts.add(_8(l,new H(0,0,-1)),i??r5.intake())}function o7(e,t,n,r,i,a){let o=i*(a?2.2:1.7),s=v8(a?[new V(i*1.12,0),new V(i*1.1,o*.45),new V(i*.98,o*.8),new V(i*.9,o),new V(i*.84,o),new V(i*.8,o*.5)]:[new V(i*1.1,0),new V(i*1.06,o*.6),new V(i*.96,o),new V(i*.9,o),new V(i*.86,o*.4)],a?$(e,18,12):$(e,24,12));e.parts.add(s,Tx(`nozzle`,()=>new hh({map:Sx(),metalness:.85,roughness:.38,flatShading:!0,side:2})),Q([t,n,r]));let c=new df(i*.82,i*.82,.04,$(e,18,10));return c.rotateX(Math.PI/2),e.parts.add(c,r5.gunMetal(),Q([t,n,r+o*.45])),{x:t,y:n,exitZ:r+o,r:i*.86}}function s7(e,t,n,r,i,a){let o=new sc;o.userData.role=`prop`,o.position.set(0,n,t);let s=new y5,c=a*2.1,l=v8([new V(a,0),new V(a*.97,-c*.18),new V(a*.82,-c*.45),new V(a*.52,-c*.75),new V(a*.18,-c*.95),new V(0,-c)],$(e,24,12));s.add(l,t5(e.pal.secondary,{metal:.2,rough:.3,clearcoat:.8}));let u=t5(`#1c1e21`,{metal:.1,rough:.55}),d=t5(`#f2c230`,{metal:.1,rough:.5}),f=a*.6,p=$(e,7,4),m=e=>{let t=(e-f)/(r-f),n=r*(.13+.09*Math.sin(Math.min(t*1.6,1)*Math.PI*.75)-.05*t),i=(52-38*t)*h5,a=new H(Math.cos(i),0,Math.sin(i)),o=new H(-Math.sin(i),0,Math.cos(i));return{le:new H(-n*.35*Math.cos(i),e,-c*.35-n*.35*Math.sin(i)),chord:n,thick:n*(.16-.1*t),v:t,chordDir:a,thickDir:o}},h=(e,t,n)=>Array.from({length:n+1},(r,i)=>e+(t-e)*i/n),g=w8(h(f,r*.9,$(e,6,3)).map(m),{thickDir:new H(0,0,1),np:p,tip:`none`,root:!1}).geometry,_=w8(h(r*.9,r,2).map(m),{thickDir:new H(0,0,1),np:p,tip:`round`,root:!1}).geometry;for(let e=0;e<i;e++){let t=e/i*Math.PI*2;s.add(g.clone(),u,Q([0,0,0],[0,0,t])),s.add(_.clone(),d,Q([0,0,0],[0,0,t]))}return g.dispose(),_.dispose(),s.flush(o,e.owned),e.root.add(o),o}function c7(e,t,n){let r=t*.58,i=(t+r)/2,a=(t-r)/2,o=n/2,s=$(e,14,8),c=[];for(let e=0;e<=s;e++){let t=e/s*Math.PI*2,n=Math.cos(t),r=Math.sin(t);c.push(new V(i+a*Math.sign(n)*Math.abs(n)**.55,o*Math.sign(r)*Math.abs(r)**.55))}let l=v8(c,$(e,22,12));return l.rotateY(Math.PI/2),l}function l7(e){for(let t of e.spec.physics.gear.wheels){let[n,r,i]=t.pos,a=t.steer||i<-1,o=a?.22:e.style===`swingWing`||e.style===`highSpeed`?.32:.3,s=a?.15:.2,c=a||Math.abs(n)<.3?n:n-Math.sign(n)*(s/2+.07),l=x5(e,c,i)??S5(e,c)??e.body.bottomAt(i),u=r+o;l=Math.max(l,u+.25);let d=l-u,f=new sc;f.userData.role=`gear`,f.userData.foldAxis=a?`x`:`z`,f.userData.foldSign=a?-1:n<0?1:-1,f.position.set(c,l,i);let p=new y5,m=a?.05:.065,h=a?d-o-.04:d,g=new df(m,m,h*.62,10);p.add(g,r5.gearLeg(),Q([0,-h*.31,0]));let _=new df(m*.68,m*.68,h*.45,10);p.add(_,r5.chrome(),Q([0,-h*.75,0])),p.add(new K(.03,h*.28,.08),r5.gearLeg(),Q([0,-h*.72,a?-m*1.6:m*1.6],[a?.25:-.25,0,0]));let v=n-c;if(a){for(let e of[-1,1])p.add(new K(.025,o+.06,.07),r5.gearLeg(),Q([e*(s/2+.03),-d+(o+.06)/2-.02,0]));p.add(new K(s+.1,.04,.08),r5.gearLeg(),Q([0,-h-.01,0]))}else{let e=new df(.035,.035,Math.abs(v)+.02,8);p.add(e,r5.gearLeg(),Q([v/2,-d,0],[0,0,Math.PI/2]))}p.add(c7(e,o,s),r5.tire(),Q([v,-d,0]));let y=new df(o*.56,o*.56,s*.82,$(e,16,8));p.add(y,r5.hub(),Q([v,-d,0],[0,0,Math.PI/2]));let b=Math.min(d*.55,.7),x=t=>p.add(new K(.02,b,a?.26:.42),t5(e.pal.primary,{rough:.5}),Q([t,-b/2+.02,0]));a?(x(-.16),x(.16)):x(-Math.sign(n)*.13),p.flush(f,e.owned),e.root.add(f)}}function u7(e){let t=e.wing,n=new df(.04,.05,1,8);n.rotateX(Math.PI/2);for(let[r,i,a]of e.spec.weapons?.gun?.mounts??[]){let o=e.body.at(a),s=r,c=Math.abs(s),l=t.rootLEz+Math.tan(t.sweep)*c,u=!1,d;c>o.w*.9&&(c>t.halfSpan||l>a+.4||e.wingParts)&&(s=Math.sign(r)*o.w*.8,c=Math.abs(s),u=!0),d=u?a+.3:c>o.w*.9&&c<=t.halfSpan?l:Math.min(a,e.noseEndZ);let f=Math.min(a-.5,d-.55),p=Math.max(a+.2,f+.5),m=p-f;e.parts.add(n.clone(),r5.gunMetal(),Q([s,i,(f+p)/2],[0,0,0],[1,1,m]));let h=new df(.07,.07,.14,8);h.rotateX(Math.PI/2),e.parts.add(h,r5.gunMetal(),Q([s,i,f+.07]));let g=new df(.09,.11,m*.55,10);g.rotateX(Math.PI/2),e.parts.add(g,e.mPlain,Q([s,i,p-m*.3]));let _=c<=o.w*.9?e.body.bottomAt(p-m*.3):null;if(_!==null&&_>i+.08){let t=p-m*.3;e7(e,new H(s,_+.05,t-m*.3),m*.6,new H(s,i,t-m*.25),m*.5,.14,new H(1,0,0),e.mPlain)}}n.dispose()}function d7(e){return Number.isFinite(e)?Math.min(Math.max(e,0),f8.maxLevel):0}function f7(e){let t=e.s.modules??{},n=e.wing,r=d7(t.radiator);if(r>0&&e.style===`piston`)p7(e,r);else if(r>0){let t=.7+.22*r,n=e.R*.6*Math.min(t,1.6),i=.2*t,a=1.1*t,o=e.s.wing.posZ+e.s.wing.rootChordM*.1,s=o-a/2,c=e.body.bottomAt(o)+.05,l=new S8([{f:0,w:n*.9,top:.06,bot:i,y:c,n:3.5},{f:.35,w:n,top:.06,bot:i*1.05,y:c,n:3.5},{f:1,w:n*.55,top:.04,bot:.03,y:c,n:3}],s,s+a);e.parts.add(l.geometry({segs:$(e,20,10),rings:$(e,10,5)}),e.mPlain),a7(e,l,.15,e.mPlain,t5(f8.radiatorFace,{rough:.9,metal:.3}))}let i=d7(t.winglets);if(i>0){let t=.22+.12*i,r=12*h5;for(let i of[-1,1]){let a=new H(i*n.halfSpan,n.tipY,n.tipLEz),o=new H(a.x+i*Math.sin(r)*t,a.y+Math.cos(r)*t,a.z+Math.tan(40*h5)*t+n.tipChord*.15),{geometry:s,caps:c}=w8([{le:a.clone().setY(a.y-.02),chord:n.tipChord,thick:.06,v:0},{le:o,chord:n.tipChord*.5,thick:.035,v:1}],{thickDir:new H(Math.cos(r),-i*Math.sin(r),0),np:$(e,8,5),tip:`flat`,root:!1}),l=b5(e,i);l.add(s,e.mFin);for(let t of c)l.add(t,e.mFin)}}let a=d7(t.armor);if(a>0){let t=t5(f8.armorColor,{metal:.45,rough:.5}),n=Math.min(1+Math.floor(a/2),4),r=e.noseEndZ-.2,i=(Math.max(r+.6,Math.min(e.body.zOf(.62),e.s.wing.posZ+e.s.wing.rootChordM*.5))-r)/n,o=.035+.015*a;for(let a=0;a<n;a++){let n=r+i*(a+.5),s=e.body.at(n);for(let r of[-1,1]){let a=e.body.point(s,n,r>0?-Math.PI/4:-3*Math.PI/4,1,o*.4),c=new K(o,Math.max(s.bot,s.w)*.75,i*.88);e.parts.add(c,t,Q(a,[0,0,-r*45*h5]))}}}let o=d7(t.trim);if(o>0){let t=t5(f8.trimColor,{metal:.8,rough:.25,clearcoat:.6}),n=Math.min(Math.ceil(o),4);for(let r=0;r<n;r++){let n=e.body.zOf(.84)-r*.3;e.parts.add(e.body.geometry({zA:n-.12,zB:n,pad:.012,segs:$(e,28,14),rings:2}),t)}for(let{tip:n,chord:r}of e.finTips)e.parts.add(new K(.1,.08,r*.95),t,Q([n.x,n.y-.03,n.z+r/2]))}}function p7(e,t){let n=.75+.15*t,r=e.body,i=r.zOf(.5),a=e.L*.24*Math.min(n,1.4),o=e.R*.42*Math.min(n,1.5),s=.3*n,c=e=>r.bottomAt(e)+.1,l=new S8([{f:0,w:o*.92,top:.04,bot:s,y:c(i)-.06,n:3},{f:.3,w:o,top:.08,bot:s*1.05,y:c(i+a*.3),n:3},{f:.75,w:o*.9,top:.08,bot:s*.85,y:c(i+a*.75),n:3},{f:1,w:o*.75,top:.06,bot:s*.55,y:c(i+a),n:3}],i,i+a);e.parts.add(l.geometry({segs:$(e,20,10),rings:$(e,10,5)}),e.mPlain),a7(e,l,.25,e.mPlain,t5(f8.radiatorFace,{rough:.9,metal:.3}));let u=l.ring(i+a,$(e,20,10),{scale:.85});e.parts.add(_8(u,new H(0,0,1)),r5.intake()),e.parts.add(new K(o*1.5,.02,.3),e.mPlain,Q([0,c(i+a)-s*.55-.02,i+a+.12],[-.25,0,0]))}function m7(e){switch(e){case`piston`:return[{f:0,w:.55,top:.56,bot:.6,y:-.02,n:2},{f:.04,w:.7,top:.72,bot:.78,y:-.02,n:2.1},{f:.15,w:.76,top:.8,bot:.95,y:0,n:2.2},{f:.3,w:.8,top:.86,bot:1.08,y:0,n:2.2},{f:.44,w:.8,top:.9,bot:1.1,y:0,n:2.2},{f:.58,w:.66,top:.86,bot:.96,y:.02,n:2.1},{f:.74,w:.44,top:.7,bot:.72,y:.06,n:2},{f:.9,w:.25,top:.52,bot:.46,y:.12,n:2},{f:1,w:.08,top:.3,bot:.14,y:.2,n:2}];case`attacker`:return[{f:0,w:.34,top:.36,bot:.4,y:-.12,n:2},{f:.03,w:.6,top:.62,bot:.66,y:-.1,n:2},{f:.1,w:.8,top:.86,bot:.86,y:-.05,n:2.2},{f:.22,w:.88,top:.98,bot:.95,y:0,n:2.4},{f:.42,w:.88,top:.9,bot:.95,y:0,n:2.5},{f:.62,w:.76,top:.76,bot:.85,y:.05,n:2.4},{f:.82,w:.52,top:.55,bot:.55,y:.12,n:2.2},{f:.95,w:.3,top:.34,bot:.3,y:.18,n:2},{f:1,w:.2,top:.22,bot:.2,y:.2,n:2}];case`swingWing`:return[{f:0,w:.02,top:.02,bot:.02,y:-.08,n:2},{f:.05,w:.3,top:.3,bot:.28,y:-.08,n:2},{f:.13,w:.52,top:.54,bot:.46,y:-.04,n:2.1},{f:.22,w:.64,top:.74,bot:.55,y:0,n:2.2},{f:.32,w:.74,top:.76,bot:.6,y:0,n:2.5},{f:.42,w:1.05,top:.6,bot:.52,y:0,n:3.2},{f:.55,w:1.45,top:.44,bot:.44,y:0,n:3.6},{f:.75,w:1.45,top:.38,bot:.4,y:0,n:3.8},{f:.9,w:1.2,top:.28,bot:.3,y:0,n:3.6},{f:1,w:.85,top:.1,bot:.12,y:0,n:3}];case`highSpeed`:return[{f:0,w:.02,top:.02,bot:.02,y:0,n:2},{f:.04,w:.26,top:.13,bot:.1,y:0,n:1.35},{f:.1,w:.56,top:.3,bot:.2,y:0,n:1.3},{f:.18,w:.86,top:.5,bot:.3,y:0,n:1.3},{f:.28,w:1.15,top:.56,bot:.36,y:0,n:1.3},{f:.4,w:1.35,top:.56,bot:.4,y:0,n:1.4},{f:.55,w:1.2,top:.56,bot:.45,y:0,n:1.6},{f:.72,w:.95,top:.5,bot:.45,y:0,n:1.9},{f:.88,w:.62,top:.4,bot:.38,y:0,n:2},{f:1,w:.3,top:.24,bot:.2,y:.05,n:2}];case`drone`:return[{f:0,w:.2,top:.1,bot:.1,y:0,n:2},{f:.3,w:1.6,top:.9,bot:.3,y:0,n:2},{f:.7,w:1.6,top:.7,bot:.25,y:0,n:2},{f:1,w:.6,top:.2,bot:.1,y:0,n:2}]}}var h7={piston:.15,attacker:.08,swingWing:.2,highSpeed:.2,drone:.05},g7={piston:[.41,.19],attacker:[.1,.17],swingWing:[.15,.2],highSpeed:[.14,.12],drone:[0,0]};function _7(e,t,n,r,i){if(!n.canopy||e===`drone`)return[0,0];let[a,o]=g7[e],s=t.zOf(a);return[s,s+Math.max(n.canopy.lengthM*r.canopyLength,i*o)]}var v7={prop:null,propRadius:0,propPlaneZ:0};function y7(e){return(e.s.canopy?.heightM??.5)*e.gen.canopyHeight}function b7(e,t){let n=e.body.z0,r=e.body.at(n).y;r7(e,new H(0,r,n+.05),new H(0,r,n-t),.03,.012,r5.chrome())}function x7(e,t,n,r){let i=Math.max(n[n.length-1].x,.001);f5(e,n.map(e=>({le:new H(t*e.x,e.y,e.le),chord:Math.max(e.chord,.02),thick:Math.max(e.thick,.004),v:e.x/i,camber:e.camber})),{thickDir:new H(0,1,0),np:r.np??$(e,14,7),tip:r.tip,root:!1},r.flaps,r.mat,r.parts??b5(e,t),t)}function S7(e,t,n){let r=n.high?[0,.25,.47,.64,.78,.88,.95,.985,1]:[0,.35,.6,.78,.9,.97,1],i=n.root.z+n.ref*n.rootChord,a=n.root.clone();return f5(e,r.map(e=>{let t=n.rootChord*Math.max(Math.sqrt(Math.max(1-e*e,0)),.08),r=n.root.clone().addScaledVector(n.spanDir,n.span*e);return r.z=i+Math.tan(n.sweep)*n.span*e-n.ref*t,e===1&&(a=r.clone().setZ(r.z+t*.5)),{le:r,chord:t,thick:t*n.thickRatio*(1-.35*e),v:e}}),{thickDir:n.thickDir,np:n.high?12:7,tip:`flat`,root:!1,camber:n.camber},n.flaps,t,e.parts,n.side??1),a}function C7(e,t,n,r,i,a=!1){let o=new S8(t,n,r);return e.parts.add(o.geometry({segs:$(e,22,12),rings:$(e,14,7)}),i),a&&e.pods.push(o),o}function w7(e){let t=e.body,n=e.R,r=e.wing,i=t.at(t.z0).y,a=t.at(t.z0).w*.98,o=Math.max(e.s.engine.blades,4),s=Math.min(Math.max(e.s.engine.propRadiusM,n*2),1.4),c=s7(e,t.z0,i,s,o,a),l=t5(`#3b2c24`,{metal:.55,rough:.55});for(let n=0;n<6;n++){let r=t.zOf(.035+n*.022),i=t.at(r);for(let n of[-1,1]){let a=t.point(i,r,n>0?.42:Math.PI-.42,1,.02);e.parts.add(new K(.1,.07,.12),l,Q(a,[0,0,n*.42]))}}let u=t.zOf(.1),d=new S8([{f:0,w:n*.2,top:n*.12,bot:n*.14,y:t.bottomAt(u)+n*.05,n:2.6},{f:.6,w:n*.2,top:n*.12,bot:n*.12,y:t.bottomAt(u+.6)+n*.06,n:2.6},{f:1,w:n*.08,top:n*.04,bot:n*.04,y:t.bottomAt(u+1)+n*.1,n:2.2}],u,u+1);e.parts.add(d.geometry({segs:$(e,16,8),rings:$(e,8,4)}),e.mPlain),a7(e,d,.1,e.mPlain);let[f,p]=_7(e.style,t,e.s,e.gen,e.L);n7(e,{z0:f,z1:p,h:y7(e),sillTh:.6,profile:[[0,.35,0],[.16,.8,.62],[.32,1,.95],[.6,1,1],[.82,.92,.8],[1,.5,.05]],seats:[.5],frames:[.17,.3]}),e.parts.add(new K(.12,.04,.02),r5.frame(),Q([0,t.topAt(f)+y7(e)*.75,f+(p-f)*.17]));let m=.28,h=r.rootLEz+m*r.rootChord,g=e.high?[0,.2,.4,.57,.71,.82,.9,.955,.985,1]:[0,.3,.55,.75,.88,.96,1],_=t=>{let n=g.map(e=>{let t=r.halfSpan*e,n=r.rootChord*Math.max(Math.sqrt(Math.max(1-e*e,0)),.1);return{x:t,y:r.y+Math.tan(r.dihedral)*t,le:h+Math.tan(r.sweep)*t-m*n,chord:n,thick:r.thick*(n/r.rootChord)*(1-.3*e),camber:.02}});x7(e,t,n,{mat:e.mWing,tip:`flat`,flaps:[{v0:.5,v1:.9,hinge:.76,mix:i5.aileron}]});let i=n[n.length-1];return w5(e,t,new H(t*(i.x+.02),i.y,i.le+i.chord*.3)),i};_(-1);let v=_(1);e.wing={...r,tipLEz:v.le,tipChord:v.chord};for(let n of[-1,1]){let i=t.at(h).w*.85;e7(e,new H(n*i,r.y-.02,r.rootLEz+.1),r.rootChord*1.08,new H(n*(i+.28),r.y-.02+.02,r.rootLEz+.3),r.rootChord*.8,.14,new H(0,1,0),e.mWing)}for(let t of[-1,1]){let n=t>0?1:.7,i=t*Math.min(r.halfSpan*.2,1.05),a=r.rootLEz+r.rootChord*.3,o=r.rootLEz+r.rootChord*.95,s=r.y+Math.tan(r.dihedral)*Math.abs(i)-r.thick*.3;a7(e,C7(e,[{f:0,w:.2*n,top:.04,bot:.15*n,y:s,n:t>0?3.5:2.2,x:i},{f:.4,w:.22*n,top:.04,bot:.17*n,y:s,n:t>0?3.5:2.2,x:i},{f:1,w:.16*n,top:.04,bot:.06*n,y:s,n:t>0?3:2,x:i}],a,o,e.mWing),.12,e.mWing,t5(`#1a1f25`,{rough:.9,metal:.3}))}let y=t5(`#2b2d30`,{metal:.7,rough:.4});for(let t of[-1,1]){let n=t*r.halfSpan*.34,i=Math.abs(n)/r.halfSpan,a=r.rootChord*Math.sqrt(1-i*i),o=h-m*a,s=r.y+Math.tan(r.dihedral)*Math.abs(n);r7(e,new H(n,s-.01,o+.3),new H(n,s-.01,o-.55),.06,.035,y),e.parts.add(new ih(.11,10,6),e.mWing,Q([n,s+r.thick*.35,o+a*.35],[0,0,0],[.8,.45,2.4]))}let b=e.s.tail;if(b.spanM>0){let n=b.posZ-b.rootChordM/2;for(let r of[-1,1])S7(e,e.mFin,{root:new H(0,b.posY+t.at(b.posZ).y,n),spanDir:new H(r,0,0),thickDir:new H(0,1,0),span:b.spanM/2,rootChord:b.rootChordM*1.05,ref:.4,sweep:0,thickRatio:.1,high:e.high,flaps:[{v0:.1,v1:.9,hinge:.66,mix:i5.elevator}],side:r})}let x=e.s.fin,S=x.posZ-x.rootChordM/2,C=t.topAt(S+x.rootChordM*.5)-.12,w=S7(e,e.mFin,{root:new H(0,C,S),spanDir:new H(0,1,0),thickDir:new H(1,0,0),span:x.heightM*.92,rootChord:x.rootChordM*1.05,ref:.72,sweep:0,thickRatio:.1,high:e.high,flaps:[{v0:.12,v1:.88,hinge:.7,mix:i5.rudder}]});e.finTips.push({tip:w.clone().setZ(w.z-x.rootChordM*.1),chord:x.rootChordM*.25});let T=t.zOf(.62);return e7(e,new H(0,t.topAt(T)-.02,T),.18,new H(0,t.topAt(T)+.3,T+.12),.08,.02,new H(1,0,0),r5.antenna()),r7(e,new H(0,t.topAt(T)+.28,T+.16),new H(0,C+x.heightM*.6,S+x.rootChordM*.45),.006,.006,r5.antenna(),4),r7(e,new H(-r.halfSpan*.7,r.tipY-.08,r.rootLEz+r.rootChord*.2),new H(-r.halfSpan*.7,r.tipY-.08,r.rootLEz-.15),.02,.01,r5.chrome()),{prop:c,propRadius:s,propPlaneZ:t.z0-a*2.1*.35}}function T7(e){let t=e.body,n=e.R,r=e.wing,i=t.at(t.z0).y-n*.12,a=t.z0,o=.75,s=r5.gunMetal();e.parts.add(new df(.12,.13,.3,$(e,14,8)).rotateX(Math.PI/2),s,Q([0,i,a-.05]));for(let t=0;t<7;t++){let n=t/7*Math.PI*2;e.parts.add(new df(.026,.026,o,6).rotateX(Math.PI/2),s,Q([Math.cos(n)*.075,i+Math.sin(n)*.075,a-o/2]))}e.parts.add(new df(.11,.11,.05,$(e,14,8)).rotateX(Math.PI/2),s,Q([0,i,a-o+.08]));let[c,l]=_7(e.style,t,e.s,e.gen,e.L);n7(e,{z0:c,z1:l,h:y7(e),sillTh:.5,profile:[[0,.32,0],[.16,.86,.7],[.38,1,1],[.72,1,.95],[1,.58,.12]],seats:[.5],frames:[.15]}),e.parts.add(new K(.18,.02,.3),r5.frame(),Q([0,t.topAt(c-.5)+.005,c-.5])),C5(e,{tip:`round`,camber:.025,flaps:[{v0:.56,v1:.93,hinge:.76,mix:i5.aileron}]});let u=e.spec.physics.gear.wheels.filter(e=>Math.abs(e.pos[0])>.3).map(e=>Math.abs(e.pos[0])),d=u.length?u[0]:r.halfSpan*.28;for(let t of[-1,1]){let n=t*d,i=r.y+Math.tan(r.dihedral)*d-r.thick*.25,a=r.rootLEz+Math.tan(r.sweep)*d-.75;C7(e,[{f:0,w:.04,top:.04,bot:.04,y:i,n:2,x:n},{f:.18,w:.2,top:.16,bot:.22,y:i,n:2.2,x:n},{f:.6,w:.22,top:.16,bot:.25,y:i,n:2.4,x:n},{f:1,w:.08,top:.06,bot:.06,y:i+.04,n:2,x:n}],a,a+r.rootChord+.55,e.mWing,!0)}let f=n*(e.gen.nozzleRadiusR??.5),p=Math.max(f/.76,n*.56),m=t.zOf(.56),h=t.zOf(.8),g=t.at(m).w+p+.12,_=t.topAt(m)+p*.55;for(let n of[-1,1]){let r=n*g;a7(e,C7(e,[{f:0,w:p*.92,top:p*.92,bot:p*.92,y:_,n:2,x:r},{f:.12,w:p,top:p,bot:p,y:_,n:2,x:r},{f:.55,w:+p,top:+p,bot:+p,y:_,n:2,x:r},{f:.85,w:p*.86,top:p*.86,bot:p*.86,y:_,n:2,x:r},{f:1,w:p*.74,top:p*.74,bot:p*.74,y:_,n:2,x:r}],m,h,e.mPlain),.35,e.mPlain,t5(`#4a4f56`,{metal:.7,rough:.35})),e.parts.add(new ih(p*.28,10,6),t5(`#2a2d31`,{metal:.6,rough:.3}),Q([r,_,m+.34])),e.nozzles.push(o7(e,r,_,h-f*.5,f,!1));let i=new H(n*t.at(m+.5).w*.45,t.topAt(m+.5)-.06,m+.35),a=new H(r-n*p*.35,_-p*.75,m+.3),o=a.clone().sub(i).normalize();e7(e,i,(h-m)*.7,a,(h-m)*.62,.14,new H(o.y,-o.x,0).normalize(),e.mPlain)}let v=e.s.tail,y=t.at(v.posZ).y+.05,b=Math.max(v.spanM/2,g+p+.25);T5(e,{rootX:0,y,sweepAdd:-v.sweepDeg,tip:`flat`,spanScale:b/Math.max(v.spanM/2,.01),flaps:[{v0:.12,v1:.88,hinge:.68,mix:i5.elevator}]});let x=e.s.fin;for(let t of[-1,1])E5(e,{x:t*b,rootY:y-x.heightM*.42,cant:0,heightScale:1.4,chordScale:.95,sweepAdd:e.gen.finSweepOffsetDeg,tip:`round`,zShift:v.posZ-x.posZ+.12,flaps:[{v0:.1,v1:.85,hinge:.68,mix:i5.rudder}]});let S=t.zOf(.4);return e7(e,new H(0,t.topAt(S)-.02,S),.25,new H(0,t.topAt(S)+.2,S+.12),.1,.02,new H(1,0,0),r5.antenna()),r7(e,new H(r.halfSpan*.8,r.tipY-.05,r.tipLEz+.1),new H(r.halfSpan*.8,r.tipY-.05,r.tipLEz-.5),.025,.012,r5.chrome()),v7}function E7(e){let t=e.body,n=e.R,r=e.wing,i=n*(e.gen.nozzleRadiusR??.5),a=Math.max(i/.82,n*.58),o=n*1.42,s=-n*.12,c=t.zOf(.29),l=t.zOf(.985);for(let t of[-1,1]){let n=t*o;a7(e,C7(e,[{f:0,w:a*.85,top:a*1.15,bot:a*1.1,y:s,n:5,x:n},{f:.18,w:a*.95,top:a*1.08,bot:a*1.05,y:s,n:3.6,x:n},{f:.5,w:a,top:a,bot:a,y:s,n:2.4,x:n},{f:.85,w:a*.95,top:a*.95,bot:a*.95,y:s,n:2,x:n},{f:1,w:a*.86,top:a*.86,bot:a*.86,y:s,n:2,x:n}],c,l,e.mPlain,!0),.55,e.mPlain),e.parts.add(new K(.025,a*2,.6),r5.frame(),Q([n-t*a*.95,s,c+.25])),e.nozzles.push(o7(e,n,s,l-i*.7,i,!0))}let u=Math.max(o+a+.45,r.halfSpan*.33),d=c+.15,f=r.rootChord,p=t.zOf(.47),m=p+f*.35,h=.04;for(let r of[-1,1])x7(e,r,[{x:n*.6,y:h,le:d,chord:t.zOf(.9)-d,thick:.34},{x:o,y:h,le:d+(p-d)*((o-n*.6)/(u+.3-n*.6)),chord:t.zOf(.86)-d-.6,thick:.28},{x:u+.3,y:h,le:p-.05,chord:f*1.08,thick:.18}],{mat:e.mPlain,tip:`flat`,parts:e.parts});let g=u8.minSweepDeg*h5,_=Math.max(r.halfSpan-u,1),v=r.tipChord,y=[],b=[new y5(new os().makeTranslation(u,-.04,-m)),new y5(new os().makeTranslation(-u,-.04,-m))];e.wing={...r,y:h,dihedral:0,sweep:g,rootLEz:p-Math.tan(g)*u,rootChord:f,tipChord:v,tipY:h,tipLEz:p+Math.tan(g)*_,thick:Math.min(r.thick,.16)},e.wingParts=b;for(let t of[-1,1]){let n=b[t<0?0:1],r=[{x:u-.15,y:h,le:p-Math.tan(g)*.15,chord:f,thick:e.wing.thick},{x:u+_,y:h,le:p+Math.tan(g)*_,chord:v,thick:e.wing.thick*.5}];x7(e,t,r,{mat:e.mWing,tip:`flat`,parts:n}),w5(e,t,new H(t*(u+_+.02),h,r[1].le+v*.3))}for(let e=0;e<2;e++){let t=new sc;t.position.set((e===0?-1:1)*u,h,m),y.push(t)}let[x,S]=_7(e.style,t,e.s,e.gen,e.L);n7(e,{z0:x,z1:S,h:y7(e),sillTh:.45,profile:[[0,.3,0],[.12,.8,.62],[.3,1,.95],[.55,1,1],[.8,.95,.85],[1,.5,.05]],seats:[.3,.7],seatRise:[0,.08],frames:[.11,.5]});let C=t.zOf(.08);e.parts.add(new ih(.1,10,8),t5(`#2c3036`,{metal:.5,rough:.2}),Q([0,t.bottomAt(C)+.02,C],[0,0,0],[1,.8,1.8]));let w=e.s.tail,T=o+a*.85;T5(e,{rootX:T,y:s,sweepAdd:36,tip:`flat`,chordScale:1.15,spanScale:(T+1.25)/Math.max(w.spanM/2,.01),allMoving:{pivot:.45,mix:i5.stabilator,maxDeg:15}});let E=e.s.fin;for(let n of[-1,1]){E5(e,{x:n*o,rootY:s+a*.9,cant:n*5*h5,heightScale:.95,chordScale:1.1,sweepAdd:e.gen.finSweepOffsetDeg,tip:`flat`,zShift:t.zOf(.7)-(E.posZ-E.rootChordM*1.1/2),flaps:[{v0:.15,v1:.9,hinge:.7,mix:i5.rudder}]});let r=t.zOf(.8),i=new H(n*o,s-a*.85,r);e7(e,i,.8,i.clone().add(new H(n*.08,-.32,.45)),.35,.04,new H(1,0,0),e.mFin)}b7(e,.5),e.missileSpots=[{x:-(o-a-.05)*.5,yTop:t.bottomAt(t.zOf(.5))+.02,z:t.zOf(.5)},{x:(o-a-.05)*.5,yTop:t.bottomAt(t.zOf(.5))+.02,z:t.zOf(.5)},{x:-(u-.25),yTop:-.07999999999999999,z:p-.4},{x:u-.25,yTop:-.07999999999999999,z:p-.4},{x:-(o-a-.05)*.5,yTop:t.bottomAt(t.zOf(.72))+.02,z:t.zOf(.72)},{x:(o-a-.05)*.5,yTop:t.bottomAt(t.zOf(.72))+.02,z:t.zOf(.72)}],y.forEach(t=>e.root.add(t)),e.wingGroups=y;let D=new H(_,0,Math.tan(g)*_+v*.5-f*.35),O=u8.minSweepDeg,k=!0;return{...v7,animate(e,t,n){let r=Math.max(t.speedMs,0)*3.6,i=Math.min(Math.max((r-u8.startKmh)/(u8.fullKmh-u8.startKmh),0),1),a=u8.minSweepDeg+(u8.maxSweepDeg-u8.minSweepDeg)*i*i*(3-2*i);if(k)O=a;else{let t=u8.rateDegS*Math.max(e,0);O+=Math.min(Math.max(a-O,-t),t)}k=!1;let o=(O-u8.minSweepDeg)*h5;for(let e=0;e<2;e++){let t=e===0?-1:1,r=y[e],i=-t*o;r.rotation.y=i;let a=t*D.x,s=Math.cos(i),c=Math.sin(i);n[e].set(r.position.x+a*s+D.z*c,r.position.y,r.position.z-a*c+D.z*s)}}}}function e9(e){let t=e.body,n=e.R,r=e.wing,i=r.halfSpan,a=-.04,o=n*(e.gen.nozzleRadiusR??.55),s=Math.max(o/.8,n*.66),c=i*.43,l=t.at(t.zOf(.5)).w*.6,u=t.zOf(.41),d=t.zOf(.86),f=Math.max(e.L*.045,.4),p=d+.25-f,m=e=>u+(p-u)*(e-l)/(i-l),h=e=>d+.25*(e-l)/(i-l),g=e.high?[l,1.2,2,2.8,3.6,i*.92,i]:[l,1.8,3,i];for(let t of[-1,1]){let n=g.map(e=>{let t=(e-l)/(i-l),n=h(e)-m(e);return{x:e,y:a-.06*t,le:m(e),chord:n,thick:Math.max(n*.045*(1-.4*t),.03),camber:-.01}}),r=(c-s*1.1)/i,o=(c+s*1.1)/i;x7(e,t,n,{mat:e.mWing,tip:`flat`,flaps:[{v0:Math.max(r-.22,l/i+.04),v1:r,hinge:.88,mix:i5.elevon},{v0:o,v1:.9,hinge:.82,mix:i5.elevon}]}),w5(e,t,new H(t*(i+.02),-.1,p+f*.3))}e.wing={...r,y:a,dihedral:Math.atan2(-.06,i),sweep:Math.atan2(p-u,i-l),rootLEz:u-l*(p-u)/(i-l),rootChord:d-u,tipChord:f,tipY:-.1,tipLEz:p,thick:.2};let _=m(c)-.35,v=t.zOf(.99),y=t5(`#3a3d42`,{metal:.85,rough:.3});for(let t of[-1,1]){let n=t*c;a7(e,C7(e,[{f:0,w:s*.88,top:s*.88,bot:s*.88,y:a,n:2,x:n},{f:.12,w:s,top:s,bot:s,y:a,n:2,x:n},{f:.55,w:s*1.05,top:s*1.05,bot:s*1.05,y:a,n:2,x:n},{f:.85,w:s*.98,top:s*.98,bot:s*.98,y:a,n:2,x:n},{f:1,w:s*.84,top:s*.84,bot:s*.84,y:a,n:2,x:n}],_,v,e.mPlain,!0),.5,e.mPlain);let r=s*3.2,i=v8([new V(0,0),new V(s*.08,r*.1),new V(s*.3,r*.45),new V(s*.55,r*.85),new V(s*.6,r)],$(e,18,10));e.parts.add(i,y,Q([n,a,_-r*.75])),e.nozzles.push(o7(e,n,a,v-o*.6,o,!0)),e7(e,new H(n+t*s*.7,a,_+.2),m(c+s)-_+.3,new H(n+t*(s+.35),a,m(c+s+.35)-.05),.5,.05,new H(0,1,0),e.mWing)}let b=e.s.fin;for(let n of[-1,1])E5(e,{x:n*c,rootY:a+s*.85,cant:-n*15*h5,heightScale:.85,chordScale:1.25,sweepAdd:e.gen.finSweepOffsetDeg+12,tip:`flat`,zShift:t.zOf(.74)-(b.posZ-b.rootChordM*1.25/2),flaps:[{v0:.12,v1:.88,hinge:.66,mix:i5.rudder}]});let[x,S]=_7(e.style,t,e.s,e.gen,e.L);n7(e,{z0:x,z1:S,h:y7(e),sillTh:.55,profile:[[0,.3,0],[.2,.75,.75],[.4,.85,1],[.6,.85,1],[.85,.75,.75],[1,.45,.1]],seats:[.3,.72],frames:[.18,.5]});let C=S-.1,w=t.zOf(.8),T=new S8([{f:0,w:n*.3,top:y7(e)*.7,bot:.05,y:t.topAt(C)-.05,n:2.2},{f:.5,w:n*.28,top:n*.2,bot:.05,y:t.topAt(C+(w-C)*.5)-.05,n:2.2},{f:1,w:n*.1,top:.02,bot:.05,y:t.topAt(w)-.06,n:2}],C,w);return e.parts.add(T.geometry({segs:$(e,16,8),rings:$(e,10,5)}),e.mFuse),b7(e,.9),e.missileSpots=[{x:-l-.5,yTop:-.1,z:t.zOf(.62)},{x:l+.5,yTop:-.1,z:t.zOf(.62)}],v7}function t9(e){let t=e.wing.halfSpan,n=e.body.z0+.3,r=e.wing.tipLEz-.9,i=(r-n)/t,a=Math.max(e.wing.tipChord*.75,.35),o=[],s=t,c=r+a,l=t*.59,u=c-(s-l)*i,d=t*.4,f=u+(l-d)*i,p=t*.22,m=f-(d-p)*i,h=m+p*i;o.push([0,h],[p,m],[d,f],[l,u],[s,c]);let g=e=>{for(let t=0;t<o.length-1;t++){let[n,r]=o[t],[i,a]=o[t+1];if(e<=i||t===o.length-2)return r+(a-r)*(e-n)/Math.max(i-n,1e-6)}return c},_=e=>n+i*e,v=Math.max(e.R*.95,.4);return{half:t,apexZ:n,tipLE:r,tipChord:a,te:o,teAt:g,leAt:_,thickAt:e=>.06+.16*(1-e/t)+v*Math.exp(-((e/(t*.2))**2)),camberAt:e=>.012+.05*Math.exp(-((e/(t*.2))**2)),xN3:p,xP2:d,xN1:l}}function n9(e){let t=e.R,n=t9(e),r=e.wing.y,i=Math.tan(e.wing.dihedral),a=[0,n.half*.05,n.half*.1,n.half*.15,n.xN3,n.half*.3,n.xP2,n.half*.5,n.xN1,n.half*.75,n.half*.9,n.half],o=[0,n.half*.1,n.xN3,n.xP2,n.xN1,n.half*.8,n.half],s=e.high?a:o,c=(e,t)=>{let a=n.teAt(e)-n.leAt(e),o=n.thickAt(e)/a,s=5*(.2969*Math.sqrt(t)-.126*t-.3516*t*t+.2843*t**3-.1036*t**4);return r+i*e+s*o*a+n.camberAt(e)*a*4*t*(1-t)};for(let t of[-1,1])x7(e,t,s.map(e=>({x:e,y:r+i*e,le:n.leAt(e),chord:n.teAt(e)-n.leAt(e),thick:n.thickAt(e),camber:n.camberAt(e)})),{mat:e.mWing,tip:`flat`,np:$(e,16,8),flaps:[{v0:n.xN1/n.half+.04,v1:.92,hinge:.74,mix:i5.elevon}]});e.wing={...e.wing,tipLEz:n.tipLE,tipChord:n.tipChord,tipY:r+i*n.half};let l=n.half*.2,u=n.leAt(l)+(n.teAt(l)-n.leAt(l))*.18,d=(n.teAt(l)-n.leAt(l))*.32;for(let r of[-1,1]){let i=r*l,a=e=>(e-n.leAt(l))/(n.teAt(l)-n.leAt(l)),o=e=>c(l,Math.min(Math.max(a(e),0),1))-.05,s=new S8([{f:0,w:t*.55,top:.17,bot:.04,y:o(u),n:3.2,x:i},{f:.35,w:t*.5,top:.12,bot:.04,y:o(u+d*.35),n:3,x:i},{f:1,w:t*.2,top:.01,bot:.04,y:o(u+d),n:2.4,x:i}],u,u+d);e.parts.add(s.geometry({segs:$(e,18,10),rings:$(e,8,4)}),e.mFuse),a7(e,s,.3,e.mFuse)}let f=t5(`#15100e`,{rough:.9,metal:.3}),p=n5(`#ff5a2a`),m=Math.max(e.s.engine.nozzleRadiusM??t*.4,.2)*.45;for(let t of[-1,1]){let r=t*(n.xN3+n.xP2)*.5,i=Math.abs(r),a=n.leAt(i),o=n.teAt(i)-a,s=n.teAt(i)-o*.42,l=n.teAt(i)-.12,u=c(i,(s-a)/o),d=c(i,(l-a)/o),h=Math.atan2(u-d,l-s),g=Math.hypot(l-s,u-d);e.parts.add(new K(m*3,.02,g),f,Q([r,(u+d)/2+.005,(s+l)/2],[h,0,0])),e.parts.add(new K(m*2.4,.012,.06),p,Q([r,u+.012,s+.08],[h,0,0])),e.nozzles.push({x:r,y:d+.02,exitZ:l+.1,r:m})}let h=n5(`#ff2a18`),g=n.leAt(0)+.9,_=(g-n.leAt(0))/(n.teAt(0)-n.leAt(0));e.parts.add(new K(t*.9,.05,.08),h,Q([0,c(0,_)+.01,g],[-.35,0,0])),e.parts.add(new ih(.1,12,8),h,Q([0,r-n.thickAt(0)*.12,n.leAt(0)+.8]));for(let t of[-1,1]){e.parts.add(new ih(.07,8,6),n5(`#ff3a22`),Q([t*(n.half-.03),r+i*n.half,n.tipLE+n.tipChord*.4]));let a=n.half*.82;e7(e,new H(t*a,r+i*a+.01,n.leAt(a)+.02),.06,new H(t*(n.half-.1),r+i*n.half+.01,n.leAt(n.half-.1)+.02),.05,.015,new H(0,1,0),h)}return v7}function r9(e){switch(e.style){case`piston`:return w7(e);case`attacker`:return T7(e);case`swingWing`:return E7(e);case`highSpeed`:return e9(e);case`drone`:return n9(e)}}var i9=null;function a9(){if(i9)return i9;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,0.8)`),n.addColorStop(.7,`rgba(255,255,255,0.3)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),i9=new of(e),i9.colorSpace=aa,i9}function o9(e,t,n){let r=e*t,i=new lu,a=new Float32Array(r*3),o=new Float32Array(r*4),s=new Float32Array(r);i.setAttribute(`position`,new Sl(a,3)),i.setAttribute(`color`,new Sl(o,4)),i.setAttribute(`aSize`,new Sl(s,1));let c=new nf(i,function(e){let t=new wd({size:1,sizeAttenuation:!0,map:a9(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:e?2:1,toneMapped:!e});return t.onBeforeCompile=e=>{e.vertexShader=`attribute float aSize;
`+e.vertexShader.replace(`gl_PointSize = size;`,`gl_PointSize = size * aSize;`)},t.customProgramCacheKey=()=>`aac-points-size`,t}(n));return c.frustumCulled=!1,c.renderOrder=n?4:3,{points:c,geo:i,pos:a,col:o,size:s,vel:new Float32Array(r*3),age:new Float32Array(r).fill(1e9),life:new Float32Array(r).fill(1),s0:new Float32Array(r),s1:new Float32Array(r),rgba:new Float32Array(r*4),perEngine:t,next:Array(e).fill(0)}}var s9=new H,c9=new H,l9=new H;function u9(e,t){let n=o9(e.length,t?220:80,!1),r=o9(e.length,t?24:12,!0),i=e.map(()=>new H),a=e.map(()=>0),o=e.map(()=>0),s=!1,c=0,l=null,u=(e,t,n,r,i,a,o,s,c,l,u,d,f=null)=>{let p=t*e.perEngine+e.next[t];e.next[t]=(e.next[t]+1)%e.perEngine,e.pos[p*3]=n.x+(Math.random()-.5)*u,e.pos[p*3+1]=n.y+(Math.random()-.5)*u,e.pos[p*3+2]=n.z+(Math.random()-.5)*u,e.vel[p*3]=(Math.random()-.5)*2+(f?.x??0),e.vel[p*3+1]=d+Math.random()+(f?.y??0),e.vel[p*3+2]=(Math.random()-.5)*2+(f?.z??0),e.age[p]=0,e.life[p]=r*(.8+Math.random()*.4),e.s0[p]=i,e.s1[p]=a,e.rgba.set([o,s,c,l],p*4)},d=(e,t,n)=>{let r=e.age.length;for(let i=0;i<r;i++){let r=(e.age[i]+=t)/e.life[i];r>=1?(e.col[i*4+3]=0,e.size[i]=0):(e.pos[i*3]+=e.vel[i*3]*t,e.pos[i*3+1]+=e.vel[i*3+1]*t,e.pos[i*3+2]+=e.vel[i*3+2]*t,e.size[i]=e.s0[i]+(e.s1[i]-e.s0[i])*Math.sqrt(r),e.col[i*4]=e.rgba[i*4],e.col[i*4+1]=e.rgba[i*4+1],e.col[i*4+2]=e.rgba[i*4+2],e.col[i*4+3]=e.rgba[i*4+3]*Math.min(r*30,1)*(1-r)**n)}e.geo.getAttribute(`position`).needsUpdate=!0,e.geo.getAttribute(`color`).needsUpdate=!0,e.geo.getAttribute(`aSize`).needsUpdate=!0};return{update(t,f,p,m){let h=f;for(;h.parent;)h=h.parent;if(h===f){n.points.visible=r.points.visible=!1;return}l!==h&&(l?.remove(n.points,r.points),h.add(n.points,r.points),l=h);let g=Math.min(Math.max(t,0),.1);f.updateWorldMatrix(!0,!1);let _=!1;for(let t=0;t<e.length;t++){s9.copy(e[t]).applyMatrix4(f.matrixWorld),s||i[t].copy(s9);let l=s9.distanceTo(i[t])+6*g,d=p?.[t]??1;if(m&&d<.5){_=!0;let e=d<=0,s=e?1:(.5-d)/.5;a[t]+=l;let f=e?3.6:2.6,p=Math.max(e?1.6:2.2,l/Math.max(g,.001)*f/(n.perEngine*.9)),m=0;for(;a[t]>=p&&m<6;){a[t]-=p;let r=a[t]/Math.max(l,.001),o=c9.copy(i[t]).lerp(s9,1-Math.min(r,1)),c=e?.1+Math.random()*.06:.38+.12*(1-s)+Math.random()*.06;u(n,t,o,f,e?7:5,e?32:22,c,c,c*1.03,e?.8:.35+.3*s,1.2,1.5),m++}if(a[t]>p*6&&(a[t]=0),e){l9.copy(s9).sub(i[t]).multiplyScalar(.85/Math.max(g,.001)),o[t]+=g;let e=0;for(;o[t]>=.025&&e<4;)o[t]-=.025,c=.5,u(r,t,s9,.3,5,2,1,.45+Math.random()*.25,.12,1,.5,0,l9),e++;o[t]>.2&&(o[t]=0)}}i[t].copy(s9)}s=!0,d(n,g,1.4),d(r,g,1),c=Math.max(c-g,0),r.points.visible=c>0,n.points.visible=_||n.points.visible},dispose(){l?.remove(n.points,r.points),l=null;for(let e of[n,r])e.geo.dispose(),e.points.material.dispose()}}}var d9=[[-8,-1.5,6.5],[-4,-3,6],[4,-3,6],[8,-1.5,6.5]];function f9(e){let t=Math.min(Math.max(e,0),1);return t*t*(3-2*t)}function p9(e){let t=e.s,n=e.wing.halfSpan,r=e.L,i=e.R,a=e.wing.y,o=-r/2,s=Math.tan(Math.min(Math.max(t.wing.sweepDeg,15),60)*h5),c=o+s*n,l=Math.max(t.wing.tipChordM,1),u=c+l,d=o+r,f=n*.21,p=d-s*f,m=n*.42,h=p+s*(m-f),g=Math.min(Math.max((h-u+s*(m+n))/(2*s),m+1),n-1),_=h-s*(g-m),v=[[0,d],[f,p],[m,h],[g,_],[n,u]],y=e=>{let t=Math.abs(e);for(let e=0;e<v.length-1;e++){let[n,r]=v[e],[i,a]=v[e+1];if(t<=i||e===v.length-2)return r+(a-r)*(t-n)/Math.max(i-n,1e-6)}return u},b=e=>o+s*Math.abs(e),x=[`engine1`,`engine2`,`engine3`,`engine4`].map((t,n)=>{let r=e.spec.physics.hitZones.find(e=>e.id===t);return r?{x:(r.a[0]+r.b[0])/2,z0:Math.min(r.a[2],r.b[2]),z1:Math.max(r.a[2],r.b[2]),y:(r.a[1]+r.b[1])/2,r:r.r}:{x:d9[n][0],z0:d9[n][1],z1:d9[n][2],y:1.3,r:1.15}}),S=x.reduce((e,t)=>Math.max(e,Math.abs(t.x)),0)||n*.3,C=l*.08,w=t.wing.thicknessM*.55,T=i*.95,E=e=>{let t=Math.abs(e),r=C+(w-C)*(1-t/n)**1.3+T*Math.exp(-((t/(n*.16))**2));return r+=.55*Math.exp(-(((t-S*.75)/(S*.45))**2))},D=e=>.012+.008*Math.exp(-((Math.abs(e)/(n*.2))**2)),O=(e,t)=>Math.min(Math.max((t-b(e))/Math.max(y(e)-b(e),.001),0),1),k=(e,t,n)=>{let r=y(e)-b(e),i=O(e,t);return a+n*C8(i)*E(e)+D(e)*r*4*i*(1-i)},A=(e,t)=>k(e,t,1),j=(e,t)=>k(e,t,-1),M=[0,1.2,2.4,3.6,4.6,f,6.8,8.2,9.6,m,13,15,17,g,21,23,24.8,n].filter((e,t,r)=>e<=n&&(t===0||e>r[t-1]+.3)),N=[0,2.4,f,8.2,m,15,g,(g+n)/2,n].filter((e,t,r)=>e<=n&&(t===0||e>r[t-1]+.3)),ee=e.high?M:N;ee[ee.length-1]<n&&ee.push(n);let P=e=>e/n;for(let t of[-1,1])x7(e,t,ee.map(e=>({x:e,y:a,le:b(e),chord:y(e)-b(e),thick:E(e),camber:D(e)})),{mat:e.mWing,tip:`flat`,np:$(e,22,10),flaps:[{v0:0,v1:P(f*.86),hinge:.88,mix:i5.elevator,maxDeg:15,gap:.002},{v0:P(m+.8),v1:P(g-.8),hinge:.84,mix:i5.elevon},{v0:P(g+.8),v1:.94,hinge:.8,mix:i5.elevon}]});e.wing={...e.wing,rootLEz:o,rootChord:d-o,sweep:Math.atan(s),dihedral:0,tipLEz:c,tipChord:l,tipY:a,thick:w};let F=(e,t,n,r,i,a,o=3,s=8)=>{let c=[];for(let l=0;l<=s;l++){let u=n+(r-n)*l/s,d=[];for(let n=0;n<o;n++){let r=e+(t-e)*n/(o-1);d.push(new H(r,k(r,u,i)+i*a,u))}c.push(d)}return g8(m8(c,!1,(e,t)=>[t/(o-1),e/s]),Math.floor(o/2),new H(0,i,0))},te=o+r*.17,ne=o+r*.66,re=e=>A(0,te+(ne-te)*e)-.12,ie=new S8([{f:0,w:i*.3,top:.08,bot:.1,y:re(0),n:2.2},{f:.18,w:i*.78,top:.42,bot:.1,y:re(.18),n:2.4},{f:.45,w:i*.95,top:.55,bot:.1,y:re(.45),n:2.6},{f:.75,w:i*.8,top:.32,bot:.1,y:re(.75),n:2.4},{f:1,w:i*.3,top:.03,bot:.1,y:re(1),n:2.2}],te,ne);e.parts.add(ie.geometry({segs:$(e,24,12),rings:$(e,16,8),th0:-.25,th1:Math.PI+.25}),e.mPlain);let ae=n5(`#ff2a18`),I=te+(ne-te)*.2;e.parts.add(new K(i*.9,.06,.1),ae,Q([0,ie.topAt(I)+.01,I],[-.45,0,0])),e.parts.add(new K(i*.6,.05,.12),t5(`#14171b`,{metal:.6,rough:.15}),Q([0,ie.topAt(I-.35)-.01,I-.35],[-.5,0,0]));for(let t of[-1,1])e.parts.add(new ih(.16,8,6),ae,Q([t*(n-.05),a,c+l*.45]));e.parts.add(new ih(.14,8,6),ae,Q([0,j(0,o+r*.25)-.05,o+r*.25]));let oe=t5(`#8b939d`,{metal:.55,rough:.4}),se=t5(`#120e0c`,{rough:.95,metal:.2}),ce=t5(`#30343a`,{rough:.8,metal:.3}),le=t5(`#33373d`,{rough:.6,metal:.5}),ue=n5(`#ff5a2a`),de=[],fe=[];for(let t of x){let n=Math.abs(t.x),r=t.z0-.4,i=Math.min(t.z1,y(n)-.8),a=e=>A(t.x,e)-.15,o=t.y+t.r*.95,s=i-r,c=(e,n,i,c)=>{let l=r+s*e;return{f:e,w:t.r*n,top:Math.max(o*i-a(l),.15),bot:.1,y:a(l),n:c,x:t.x}},l=new S8([c(0,.82,.88,3),c(.12,.95,.98,3),c(.45,1,1,3.2),c(.75,.95,.94,3.4),c(1,.86,.84,3.6)],r,i);e.parts.add(l.geometry({segs:$(e,22,12),rings:$(e,14,7),th0:-.35,th1:Math.PI+.35}),e.mPlain),a7(e,l,.8,oe);let u=l.at(i),d=l.ring(i,$(e,22,12),{th0:.05,th1:Math.PI-.05});e.parts.add(_8(d,new H(0,0,1)),le);let f=u.y+u.top*.42,p=Math.max(u.top*.42,.18);e.parts.add(new K(u.w*1.5,p,.06),se,Q([t.x,f,i+.01])),e.parts.add(F(t.x-.95,t.x+.95,i-.2,y(n)-.25,1,.012,3,5),ce);let m=new y5;m.add(new K(u.w*1.3,p*.35,.04),ue,Q([t.x,f,i+.05]));let h=l.topAt(r+.05);m.add(new K(t.r*1.1,.05,.1),ae,Q([t.x,h+.02,r+.35]));for(let e of[-1,1])m.add(new ih(.09,8,6),ae,Q([t.x+e*t.r*.95,a(r)+.35,r+.2]));let g=new sc;m.flush(g,e.owned),e.root.add(g),de.push(g),e.nozzles.push({x:t.x,y:f,exitZ:i+.02,r:Math.min(p*.6,.35)}),fe.push(new H(t.x,f+.2,i+.6))}let pe=e.spec.weapons?.gun?.mounts?.[0];if(pe&&pe[2]>0){let[t,n,r]=pe,i=A(t,r),a=Math.max(n-i+.25,.35);e.parts.add(new df(.75,.85,.3,$(e,20,10)),e.mPlain,Q([t,i+.05,r])),e.parts.add(new ih(.62,$(e,18,10),$(e,10,6),0,Math.PI*2,0,Math.PI/2),t5(`#2c3137`,{metal:.6,rough:.35}),Q([t,i+.18,r],[0,0,0],[1,a/.62,1])),e.parts.add(new ih(.12,8,6),ae,Q([t,n+.05,r+.55]));for(let i of[-1,1]){let a=new df(.05,.06,1.5,8);a.rotateX(Math.PI/2),e.parts.add(a,r5.gunMetal(),Q([t+i*.16,n,r+1.15]))}}let me=e.spec.physics.hitZones.find(e=>e.id===`bay`),he=me?Math.max(Math.abs(me.a[0]),Math.abs(me.b[0]),.8):1.6,ge=me?Math.min(me.a[2],me.b[2]):-2,_e=me?Math.max(me.a[2],me.b[2]):3,ve=(ge+_e)/2,ye=t5(`#0b0d10`,{rough:1,metal:0});e.parts.add(F(-he,he,ge,_e,-1,.02,5,6),ye);let be=[],xe=new xu({color:`#46e8ff`,transparent:!0,opacity:0,blending:2,depthWrite:!1,toneMapped:!1,side:2});be.push(xe);let L=F(-he*.95,he*.95,ge+.1,_e-.1,-1,.03,5,4);e.owned.push(L);let Se=new G(L,xe);Se.visible=!1,e.root.add(Se);let Ce=e=>{let t=0;for(let n=0;n<=8;n++){let r=ge+(_e-ge)*n/8,i=j(e,ge)+(j(e,_e)-j(e,ge))*(r-ge)/(_e-ge);t=Math.min(t,j(e,r)-i)}return t},we=Math.min(Ce(0),Ce(he)),R=(e,t)=>j(e,ge)+(j(e,_e)-j(e,ge))*(t-ge)/(_e-ge)+we-.05,Te=-Math.atan2(R(he,_e)-R(he,ge),_e-ge),z=Math.atan2(R(he,ve)-R(0,ve),he),Ee=[],et=t=>{let n=new sc;n.position.set(t*he,R(he,ve),ve),n.rotation.x=Te;let r=new sc,i=new y5,a=_e-ge-.08;i.add(new K(he-.03,.06,a),e.mPlain,Q([-t*(he/2+.015),-.03,0]));for(let e of[-.3,0,.3])i.add(new K(he*.9,.08,.08),r5.frame(),Q([-t*he*.5,.04,e*a]));i.flush(r,e.owned),n.add(r),e.root.add(n),Ee.push({inner:r,side:t})};et(-1),et(1);let tt=new sc,nt=Math.min(.5,he*.32),rt=Math.min(_e-ge-.9,3.8),it=new y5,at=new df(nt,nt,rt,$(e,20,10));at.rotateX(Math.PI/2),it.add(at,t5(`#2b3138`,{metal:.85,rough:.3}));for(let t of[-1,1])it.add(new ih(nt,$(e,20,10),$(e,10,6),0,Math.PI*2,0,Math.PI/2),t5(`#3a424c`,{metal:.8,rough:.25}),Q([0,0,t*rt/2],[t*Math.PI/2,0,0],[1,1,.5]));it.add(new K(nt*1.2,.12,rt*.8),r5.gunMetal(),Q([0,nt+.04,0])),it.flush(tt,e.owned);let ot=new xu({color:`#46f0ff`,toneMapped:!1}),st=new xu({color:`#46e8ff`,transparent:!0,opacity:0,blending:2,depthWrite:!1,toneMapped:!1});be.push(ot,st);let ct=new y5;for(let t of[-.32,0,.32]){let n=new df(nt*1.04,nt*1.04,rt*.06,$(e,20,10),1,!0);n.rotateX(Math.PI/2),ct.add(n,ot,Q([0,0,t*rt]))}for(let e of[-1,1])ct.add(new K(.05,.08,rt*.7),ot,Q([e*nt*.72,-nt*.7,0]));for(let e of[-1,1])ct.add(new ih(nt*.35,10,6),ot,Q([0,0,e*(rt/2+nt*.38)]));ct.flush(tt,e.owned);let lt=new ih(1,16,10);e.owned.push(lt);let ut=new G(lt,st);ut.scale.set(nt*2.2,nt*2.2,rt*.75),tt.add(ut);for(let e of tt.children)Object.defineProperty(e,"castShadow",{get:()=>!1,set:()=>void 0});let dt=j(0,ve)-.02+nt+.15,ft=R(0,ve)-nt-.45;tt.position.set(0,dt,ve),tt.visible=!1,e.root.add(tt);let pt=u9(fe,e.high),mt=e.root,ht=0,gt=0,_t=!0;return{...v7,animate(e,t){ht+=e;let n=Math.min(Math.max(Number.isFinite(t.bayOpen)?t.bayOpen:0,0),1);gt=_t?n:gt+(n-gt)*(1-Math.exp(-8*Math.max(e,0))),_t=!1;let r=z+(100*h5-z)*f9(gt/.7);for(let e of Ee)e.inner.rotation.z=e.side*r;let i=f9((gt-.35)/.65);tt.visible=gt>.02,tt.position.y=dt+(ft-dt)*i;let a=.5+.5*Math.sin(ht*5.5);ot.color.setRGB(.25+.55*a,.85+.15*a,1),st.opacity=(.08+.16*a)*i,Se.visible=gt>.02,xe.opacity=(.2+.25*a)*f9(gt/.6);let o=t.engineHealth;for(let e=0;e<de.length;e++){let t=o?.[e]??1;de[e].visible=t>0&&(t>.5||Math.sin(ht*23+e*1.7)>-.6)}pt.update(e,mt,o,mt.visible)},dispose(){pt.dispose(),be.forEach(e=>e.dispose())}}}function m9(e){let t=e.shape,n=(e,t)=>Number.isFinite(e)?Math.max(e,t):t,r=n(t.fuselageRadiusM,.1),i={...t.wing,spanM:n(t.wing.spanM,r*2.2),rootChordM:n(t.wing.rootChordM,.2),tipChordM:n(t.wing.tipChordM,.05),thicknessM:n(t.wing.thicknessM,.04)};return{...t,lengthM:n(t.lengthM,1),fuselageRadiusM:r,noseLengthM:Math.min(n(t.noseLengthM,.1),n(t.lengthM,1)*.45),tailRadiusM:Math.min(n(t.tailRadiusM,.02),r),wing:i,tail:{...t.tail,rootChordM:n(t.tail.rootChordM,.1),tipChordM:n(t.tail.tipChordM,.05)},fin:{...t.fin,heightM:n(t.fin.heightM,.1),rootChordM:n(t.fin.rootChordM,.1),tipChordM:n(t.fin.tipChordM,.05)}}}function h9(e,t){return new xu({color:new U(e),transparent:!0,opacity:0,depthWrite:!1,blending:t?2:1,toneMapped:!1,side:2})}function g9(e,t){let n=new ff(e,1,t,1,!0);return n.translate(0,.5,0),n.rotateX(Math.PI/2),n}var _9=.001;function v9(e){return Object.defineProperty(e,"castShadow",{get:()=>!1,set:()=>void 0}),e}function y9(e){var t;let n=m9(e),r=(t=e.generation,d8[Math.min(Math.max(Number.isFinite(t)?Math.round(t):1,1),d8.length)-1]),i=n.canopy?r.style:`drone`,a=i===`drone`?{...n.palette}:{...n.palette,...r.palette??{}},o=i===`drone`?n.engine.type:r.engine??n.engine.type,s=o!==`propeller`,c=new sc,l=[],u=[],d=i===`drone`,f=n.lengthM*(d?1:r.lengthK),p=n.fuselageRadiusM,m=f/2,h=new S8(function(e,t){return e.map(e=>({...e,w:e.w*t,top:e.top*t,bot:e.bot*t,y:e.y*t,x:(e.x??0)*t}))}(m7(i),p),-m,m),g=n.wing,_=g.spanM/2*(d?1:r.spanK),v=g.rootChordM*(d?1:r.rootChordK),y=g.tipChordM*(d?1:r.tipChordK),b=d?0:r.sweepOffsetDeg,x=(g.sweepDeg+b)*h5,S=g.posZ-v/2-Math.tan(b*h5)*_*.35,C=g.dihedralDeg*h5,w=g.posY+Math.tan(C)*_,T=S+Math.tan(x)*_,E=_7(i,h,n,r,f),D=h.at(h.zOf(.4)),O=Math.round(Math.PI*(D.w+(D.top+D.bot)/2)/f*50)/50,k={canopyU0:h.fOf(E[0]),canopyU1:h.fOf(E[1]),number:d?``:r.number,aspect:O},A={spec:e,s:n,gen:r,style:i,pal:a,high:rn===`high`,L:f,R:p,half:m,parts:new y5,root:c,owned:l,body:h,pods:[],mFuse:e5(i,a,`fuse`,k),mWing:e5(i,a,`wing`),mFin:e5(i,a,`fin`),mPlain:e5(i,a,`plain`),wing:{y:g.posY,dihedral:C,sweep:x,rootLEz:S,halfSpan:_,tipY:w,tipLEz:T,rootChord:v,tipChord:y,thick:g.thicknessM},nozzles:[],finTips:[],noseEndZ:h.zOf(h7[i]),wingParts:null,wingGroups:null,missileSpots:null,controls:rn===`high`||!d||n.role===`bomber`,surfaces:[],missileRanges:[]};d||A.parts.add(h.geometry({segs:A.high?36:18,rings:A.high?44:22}),A.mFuse);let j=n.role===`bomber`?p9(A):r9(A);A.spec.physics.gear.wheels.length&&l7(A),n.role!==`bomber`&&u7(A),i7(A),f7(A),A.parts.flush(c,l),A.wingParts&&A.wingGroups&&A.wingParts.forEach((e,t)=>e.flush(A.wingGroups[t],l));let M=j.prop,N=null;if(M){N=new xu({map:bx(),transparent:!0,opacity:0,depthWrite:!1,side:2,toneMapped:!1}),u.push(N);let e=new uf(j.propRadius,40);l.push(e);let t=v9(new G(e,N));t.position.z=j.propPlaneZ-M.position.z,t.renderOrder=2,M.add(t)}let ee=[],P=d?{...c8,lengthM:c8.lengthM*.5}:r.flame,F=d?o===`afterburner`?l8:null:r.afterburner,te=h9(P.outer,!1),ne=h9(P.core,!0),re=h9(P.outer,!0),ie=F?h9(F.outer,!1):null,ae=F?h9(F.core,!1):null,I=F?h9(F.diamond,!1):null;for(let e of[te,ne,re,ie,ae,I])e&&u.push(e);if(s)for(let e of A.nozzles){let t=e.r,n=new uf(t*.95,16),r=g9(t*.85,12),i=g9(t*.5,10),a=F?g9(t*1.05,12):null,o=F?g9(t*.7,10):null,s=F?new Em(1,0):null;for(let e of[n,r,i,a,o,s])e&&l.push(e);let u=v9(new G(n,re));u.position.set(e.x,e.y,e.exitZ-t*.6),c.add(u);let d=(t,n)=>{let r=v9(new G(t,n));return r.position.set(e.x,e.y,e.exitZ),r.scale.set(1,1,_9),r.visible=!1,c.add(r),r},f={glow:u,flameOuter:d(r,te),flameCore:d(i,ne),plume:null,plumeCore:null,diamonds:[],exitZ:e.exitZ,r:t};if(F&&a&&o&&s&&ie&&ae&&I){f.plume=d(a,ie),f.plume.renderOrder=1,f.plumeCore=d(o,ae),f.plumeCore.renderOrder=2;for(let t=0;t<F.diamonds;t++){let t=v9(new G(s,I));t.position.set(e.x,e.y,e.exitZ),t.scale.setScalar(_9),t.visible=!1,t.renderOrder=3,c.add(t),f.diamonds.push(t)}}ee.push(f)}let oe=c.children.filter(e=>e instanceof sc&&e.userData.role===`gear`),se=A.wing,ce=se.tipLEz+se.tipChord*.5,le=[new H(-se.halfSpan,se.tipY,ce),new H(se.halfSpan,se.tipY,ce)],ue=0;return{root:c,dispose(){let e=new Set(l);c.traverse(t=>{t instanceof G&&e.add(t.geometry)}),e.forEach(e=>e.dispose()),u.forEach(e=>e.dispose()),j.dispose?.()},wingtipsLocal:le,update(e,t){if(j.animate?.(e,t,le),m5(A.surfaces,e,t),A.missileRanges.length){let e=A.missileRanges[0].counts.length-1,n=Number.isFinite(t.missilesLeft)?Math.min(Math.max(Math.floor(t.missilesLeft),0),e):e;for(let e of A.missileRanges)e.geometry.setDrawRange(0,e.counts[n])}let n=Math.min(Math.max(t.throttle,0),1),r=F?Math.min(Math.max(t.afterburner||0,0),1):0;if(M&&(ue+=e*(6+34*n),M.rotation.z=ue,N&&(N.opacity=.25+.55*n)),ee.length){let e=n>.05||r>.02;re.opacity=.25+.6*Math.max(n,r),te.opacity=.75,ne.opacity=.9;let i=r>.02&&F!==null;F&&ie&&ae&&I&&(ie.opacity=.1+.35*r,ae.opacity=.75*r,I.opacity=r);let a=t.engineHealth;for(let t=0;t<ee.length;t++){let o=ee[t],s=!!a&&a.length===ee.length&&a[t]<=0,c=e&&!s,l=.85+Math.random()*.3,u=(.35+n*P.lengthM)*(1+.4*r)*l,d=o.exitZ;if(o.flameOuter.visible=o.flameCore.visible=c,o.glow.visible=!s,o.flameOuter.scale.z=c?u:_9,o.flameCore.scale.z=c?u*.55:_9,o.plume&&o.plumeCore&&F){let e=F.lengthM*r*(.92+Math.random()*.16),t=1+.15*r;o.plume.visible=o.plumeCore.visible=i&&c,o.plume.scale.set(t,t,i?e:_9),o.plumeCore.scale.set(1,1,i?e*.55:_9);let n=e*.5/Math.max(F.diamonds,1);for(let e=0;e<o.diamonds.length;e++){let t=o.diamonds[e];t.visible=i&&c;let a=1-e/o.diamonds.length,s=o.r*.55*(.45+.55*a)*(.6+.4*r);t.scale.set(i?s:_9,i?s:_9,i?s*1.6:_9),t.position.z=d+n*(e+.6)}}}}let i=(1-Math.min(Math.max(t.gearExtension,0),1))*(Math.PI/2);for(let e of oe){e.visible=t.gearExtension>.03;let n=i*e.userData.foldSign;e.userData.foldAxis===`x`?e.rotation.x=n:e.rotation.z=n}}}}var b9=rn===`high`,x9={terrainSteps:b9?[1,2,4,8]:[2,4,8,16],terrainLodDistM:b9?[0,2600,6e3,12500]:[0,3e3,7e3,13e3],terrainBuildsPerFrame:b9?3:2,farCellM:256,farHalfExtentM:39168,overlayMPerPx:b9?7:11,towerDistM:26e3,midriseDistM:b9?11e3:7e3,houseDistM:b9?4200:2400,allHouses:b9,detailDistM:b9?3500:2e3,palmDistM:b9?3200:1800,boatDistM:b9?6e3:3500,treeSpacingM:b9?34:55,treeDistM:b9?3200:2200,treeTilesPerFrame:b9?2:1,viewScale:1,windowGlow:.55},S9={zenith:`#2f6fc4`,horizon:`#c9dcec`,sunGlow:`#ffe2b0`,envGround:`#1d4766`,sunDir:new H(-.42,.55,-.72).normalize(),fogDensity:52e-6},C9=`
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uSunGlow;
  uniform vec3 uSunDir;
  vec3 skyRadiance(vec3 d) {
    float h = d.y;
    float hp = max(h, 0.0);
    // Rayleigh-like gradient: saturated zenith, pale horizon
    vec3 col = mix(uHorizon, uZenith, pow(hp, 0.42));
    // thin bright haze band right above the horizon
    col = mix(col, uHorizon * 1.04, exp(-hp * 28.0) * 0.6);
    // Mie forward scattering around the sun
    float c = max(dot(d, uSunDir), 0.0);
    float mie = pow(c, 6.0) * 0.22 + pow(c, 48.0) * 0.45 + pow(c, 400.0) * 0.9;
    col += uSunGlow * mie * (0.55 + 0.45 * (1.0 - hp));
    return col;
  }
  float fogFactor(float dist, float density) {
    float k = density * dist;
    return 1.0 - exp(-k * k);
  }
`;function w9(){return{uZenith:{value:new U(S9.zenith)},uHorizon:{value:new U(S9.horizon)},uSunGlow:{value:new U(S9.sunGlow)},uSunDir:{value:S9.sunDir}}}function T9(e,t){let n=new ph({side:1,depthWrite:!1,fog:!1,uniforms:{...w9(),uEnvMode:{value:+!!t},uEnvGround:{value:new U(S9.envGround)}},vertexShader:`
      varying vec3 vDir;
      #include <common>
      #include <logdepthbuf_pars_vertex>
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      ${C9}
      uniform float uEnvMode;
      uniform vec3 uEnvGround;
      varying vec3 vDir;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      void main() {
        #include <logdepthbuf_fragment>
        vec3 d = normalize(vDir);
        vec3 col = skyRadiance(d);
        float below = smoothstep(0.0, -0.06, d.y);
        if (uEnvMode > 0.5) {
          col = mix(col, uEnvGround, smoothstep(0.0, -0.25, d.y));
        } else {
          col = mix(col, uHorizon, below);
          // sun disc (~0.9 deg) with soft limb
          float c = dot(d, uSunDir);
          float disc = smoothstep(0.99986, 0.99992, c);
          col += vec3(1.0, 0.96, 0.88) * disc * 4.0;
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`}),r=new G(new ih(e,32,16),n);return r.renderOrder=-10,r.frustumCulled=!1,r}var E9={depthScale:8,shoreScaleM:4,exposureRadiusCells:40,exposureDepthM:[6,15]},eS=null;function tS(e,t){let n=new Float32Array(t*t);for(let r=0;r<t*t;r++)n[r]=e[r]>=0?0:1e9;let r=Math.SQRT2;for(let e=0;e<t;e++)for(let i=0;i<t;i++){let a=e*t+i,o=n[a];o!==0&&(i>0&&(o=Math.min(o,n[a-1]+1)),e>0&&(o=Math.min(o,n[a-t]+1),i>0&&(o=Math.min(o,n[a-t-1]+r)),i<t-1&&(o=Math.min(o,n[a-t+1]+r))),n[a]=o)}for(let e=t-1;e>=0;e--)for(let i=t-1;i>=0;i--){let a=e*t+i,o=n[a];o!==0&&(i<t-1&&(o=Math.min(o,n[a+1]+1)),e<t-1&&(o=Math.min(o,n[a+t]+1),i<t-1&&(o=Math.min(o,n[a+t+1]+r)),i>0&&(o=Math.min(o,n[a+t-1]+r))),n[a]=o)}return n}function nS(e,t,n){let r=new Float32Array(t*t),i=new Float32Array(t*t),a=2*n+1;for(let i=0;i<t;i++){let o=i*t,s=0;for(let r=-n;r<=n;r++)s+=e[o+Math.min(t-1,Math.max(0,r))];for(let i=0;i<t;i++)r[o+i]=s/a,s+=e[o+Math.min(t-1,i+n+1)]-e[o+Math.max(0,i-n)]}for(let e=0;e<t;e++){let o=0;for(let i=-n;i<=n;i++)o+=r[Math.min(t-1,Math.max(0,i))*t+e];for(let s=0;s<t;s++)i[s*t+e]=o/a,o+=r[Math.min(t-1,s+n+1)*t+e]-r[Math.max(0,s-n)*t+e]}return i}function rS(){if(eS)return eS;let e=M(),t=e.n,n=e.data,i=E9,o=tS(n,t),s=new Float32Array(t*t);for(let e=0;e<t*t;e++)s[e]=Math.min(40,Math.max(0,-n[e]));let c=nS(s,t,i.exposureRadiusCells),l=new Uint8Array(t*t*4);for(let n=0;n<t;n++){let u=e.originM+n*e.cellM;for(let d=0;d<t;d++){let f=n*t+d,p=e.originM+d*e.cellM,m=s[f],h=a(i.exposureDepthM[0],i.exposureDepthM[1],c[f]),g=0;if(m>.6&&m<16){let e=a(.56,.7,r(p/300,u/300,3,301))*(1-h)*.75,t=a(.55,.7,r(p/140,u/140,2,302))*h*a(14,4,m);g=Math.max(e,t)*a(.6,1.6,m)}l[f*4]=Math.min(255,Math.round(m*i.depthScale)),l[f*4+1]=Math.min(255,Math.round(o[f]*e.cellM/i.shoreScaleM)),l[f*4+2]=Math.round(g*255),l[f*4+3]=Math.round(h*255)}}return eS={data:l,n:t,cellM:e.cellM,originM:e.originM}}var iS={deep:`#062c4c`,sand:`#e6d6a6`,seagrass:`#6f7a4a`,absorbPerM:[.42,.085,.06],foam:`#f2f7f8`,sizeM:13e4,normalTexSize:256};function aS(){let e=iS.normalTexSize,t=function(e){let t=1234;return()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296}(1234),n=[];for(let e=0;e<40;e++){let e=t()*Math.PI*2,r=1+Math.floor(t()**1.6*22),i=Math.round(Math.cos(e)*r),a=Math.round(Math.sin(e)*r);if(i===0&&a===0)continue;let o=Math.hypot(i,a);n.push({kx:i,ky:a,a:1/o**1.5,ph:t()*Math.PI*2})}let r=new Uint8Array(e*e*4),i=Math.PI*2/e,a=2.2,o=0,s=new Float32Array(e*e);for(let t=0;t<e;t++)for(let c=0;c<e;c++){let l=0,u=0,d=0;for(let e of n){let n=(e.kx*c+e.ky*t)*i+e.ph,r=Math.sin(n),a=Math.cos(n);l+=e.a*r,u+=e.a*a*e.kx,d+=e.a*a*e.ky}let f=t*e+c;s[f]=l,o=Math.max(o,Math.abs(l));let p=-u*a*.25,m=-d*a*.25,h=1,g=Math.hypot(p,m,h);p/=g,m/=g,h/=g,r[f*4]=Math.round((p*.5+.5)*255),r[f*4+1]=Math.round((m*.5+.5)*255),r[f*4+2]=Math.round((h*.5+.5)*255)}for(let t=0;t<e*e;t++)r[t*4+3]=Math.round((s[t]/o*.5+.5)*255);let c=new cd(r,e,e,sr);return c.wrapS=c.wrapT=un,c.generateMipmaps=!0,c.minFilter=vn,c.magFilter=gn,c.anisotropy=4,c.needsUpdate=!0,c}function oS(){let e=rS(),t=new cd(e.data,e.n,e.n,sr);t.magFilter=gn,t.minFilter=gn,t.generateMipmaps=!1,t.needsUpdate=!0;let n=e.n*e.cellM;return{tex:t,rect:new ts(e.originM-e.cellM/2,e.originM-e.cellM/2,1/n,1/n)}}function sS(){let e=oS(),t=new eh(iS.sizeM,iS.sizeM,1,1);t.rotateX(-Math.PI/2);let n=iS,r=new ph({defines:sn.oceanDetail?{OCEAN_DETAIL:1}:{},uniforms:{...w9(),uTime:{value:0},uNormals:{value:aS()},uDeep:{value:new U(n.deep)},uSand:{value:new U(n.sand)},uGrass:{value:new U(n.seagrass)},uAbsorb:{value:new H(...n.absorbPerM)},uFoam:{value:new U(n.foam)},uFogDensity:{value:S9.fogDensity},uSeaTex:{value:e.tex},uSeaRect:{value:e.rect}},vertexShader:`
      varying vec3 vWorld;
      #include <common>
      #include <logdepthbuf_pars_vertex>
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      ${C9}
      uniform float uTime;
      uniform sampler2D uNormals;
      uniform vec3 uDeep; uniform vec3 uSand; uniform vec3 uGrass; uniform vec3 uAbsorb; uniform vec3 uFoam;
      uniform float uFogDensity;
      uniform sampler2D uSeaTex; uniform vec4 uSeaRect;
      varying vec3 vWorld;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      // Sea data from the height grid; open, deep, exposed ocean outside the grid.
      vec4 seaData(vec2 p) {
        vec2 uv = (p - uSeaRect.xy) * uSeaRect.zw;
        vec4 d = texture2D(uSeaTex, clamp(uv, 0.0, 1.0));
        float outside = max(max(-uv.x, uv.x - 1.0), max(-uv.y, uv.y - 1.0));
        return mix(d, vec4(1.0, 1.0, 0.0, 1.0), smoothstep(0.0, 0.05, outside));
      }
      vec2 slopeAt(vec2 uv) {
        vec3 n = texture2D(uNormals, uv).xyz * 2.0 - 1.0;
        return n.xy / n.z;
      }
      void main() {
        #include <logdepthbuf_fragment>
        vec2 p = vWorld.xz;
        vec3 toCam = cameraPosition - vWorld;
        float dist = length(toCam);
        vec3 v = toCam / dist;
        float t = uTime;

        vec4 sd = seaData(p);
        float depth = sd.r * 31.875;
        float shore = sd.g * 1020.0;
        float expo = sd.a;

        // Static breakup noise (sea bed patches, foam gaps); cheap analytic fallback on low quality.
        #ifdef OCEAN_DETAIL
        vec4 st = texture2D(uNormals, p / 310.0);
        float nA = st.a;
        float nB = st.r;
        #else
        float nA = 0.5 + 0.25 * sin(p.x * 0.021 + 2.0 * sin(p.y * 0.017)) + 0.25 * sin(p.y * 0.029 + 1.7 * sin(p.x * 0.013));
        float nB = 0.5 + 0.5 * sin(p.x * 0.011 - p.y * 0.008 + nA * 3.0);
        #endif

        // Wave slopes: two scrolling octaves (+ a close-range one), long ocean swell, calmer in the bay.
        float detail = 1.0 - 0.75 * smoothstep(150.0, 6000.0, dist);
        vec2 s = slopeAt(p / 210.0 + t * vec2(0.010, 0.006)) * 0.55;
        s += slopeAt(p / 1900.0 + t * vec2(-0.0016, 0.0011)) * 0.35;
        float fine = 0.5;
        #ifdef OCEAN_DETAIL
        if (dist < 2500.0) {
          vec4 hf = texture2D(uNormals, p / 47.0 + t * vec2(-0.021, 0.027));
          vec3 hn = hf.xyz * 2.0 - 1.0;
          s += hn.xy / hn.z * 0.45 * (1.0 - smoothstep(300.0, 2500.0, dist));
          fine = hf.a;
        }
        #endif
        s *= detail * 0.22 * mix(0.55, 1.1, expo);
        // swell from the east (two trains, ~230 m and ~150 m), only offshore
        float sw = 0.05 * expo * (1.0 - 0.6 * smoothstep(2000.0, 9000.0, dist));
        s += vec2(-0.027, 0.004) * cos(dot(p, vec2(-0.027, 0.004)) + t * 0.51) * sw / 0.027;
        s += vec2(-0.036, -0.018) * cos(dot(p, vec2(-0.036, -0.018)) + t * 0.63) * sw * 0.5 / 0.04;
        vec3 n = normalize(vec3(s.x, 1.0, s.y));

        // Fresnel sky reflection
        vec3 rd = reflect(-v, n);
        rd.y = abs(rd.y);
        vec3 refl = skyRadiance(rd);
        float ndv = max(dot(n, v), 0.0);
        float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);

        // Water body: sea bed (sand, seagrass / coral) seen through the water column (Beer-Lambert,
        // red absorbed first → turquoise shallows), in-scattered deep blue where it is deep.
        float grass = smoothstep(0.35, 0.65, sd.b + (nA - 0.5) * 0.5);
        vec3 bed = mix(uSand * (0.85 + 0.3 * nB), uGrass, grass);
        vec3 T = exp(-uAbsorb * depth * (1.6 - 0.6 * ndv));
        vec3 water = bed * T * 0.9 + uDeep * (1.0 - T);
        // light scattered through wave crests facing the sun
        float sss = max(dot(vec3(-uSunDir.x, 0.0, -uSunDir.z), v), 0.0) * max(s.x * uSunDir.x + s.y * uSunDir.z, 0.0);
        water += vec3(0.05, 0.35, 0.32) * sss * (0.4 + expo);

        vec3 col = mix(water, refl, fres * (0.55 + 0.45 * (1.0 - T.g)));

        // Sun specular: sharp glints near the camera, wider (energy-preserving) far away so they don't sparkle.
        vec3 h = normalize(uSunDir + v);
        float ndh = max(dot(n, h), 0.0);
        float e = mix(1400.0, 180.0, smoothstep(40.0, 3000.0, dist));
        col += vec3(1.0, 0.93, 0.8) * (min(pow(ndh, e) * (e * 0.0022 + 0.3), 3.2) + pow(ndh, 90.0) * 0.05);

        // Surf: breaking-wave lines travelling toward the shore (wide and spaced on ocean beaches,
        // small ripples in the bay), plus the swash fringe at the waterline.
        float surfW = mix(40.0, 260.0, expo);
        float lambda = mix(10.0, 34.0, expo);
        float ph = shore / lambda + t * mix(0.32, 0.16, expo) + nA * 1.8;
        float f = fract(ph);
        float crest = smoothstep(0.0, 0.025, f) * pow(1.0 - f, 5.0);
        float zone = 1.0 - smoothstep(surfW * 0.15, surfW, shore);
        float breakup = smoothstep(0.25, 0.6, nB * 0.8 + zone * 0.45 - 0.1);
        float lines = crest * zone * zone * breakup * (0.6 + 0.6 * expo);
        // far away the lines alias: replace them by their average brightness
        lines = mix(lines, zone * zone * breakup * 0.12 * (0.6 + 0.6 * expo), smoothstep(1500.0, 5000.0, dist));
        // churned, sandy water inside the surf zone
        col = mix(col, uSand * 0.75, zone * expo * 0.12);
        float swash = smoothstep(0.55, 0.05, depth) * (0.55 + 0.45 * sin(t * 0.9 + nA * 9.0));
        float foam = max(smoothstep(0.12, 0.45, lines * (0.55 + 0.9 * fine)), swash);
        col = mix(col, uFoam * (0.85 + 0.15 * max(uSunDir.y, 0.0)), foam * 0.9);

        col = mix(col, uHorizon, fogFactor(dist, uFogDensity));
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`}),i=new G(t,r);return i.frustumCulled=!1,i.receiveShadow=!1,{mesh:i,material:r}}function cS(t){let n=4096,r=document.createElement(`canvas`);r.width=256,r.height=n;let i=r.getContext(`2d`);i.fillStyle=`#3a3c3f`,i.fillRect(0,0,256,n);let a=e(3);for(let e=0;e<500;e++)i.fillStyle=`rgba(${a()<.55?`0,0,0`:`255,255,255`},${.025+a()*.03})`,i.fillRect(a()*256,a()*n,12+a()*70,20+a()*160);for(let e=0;e<2e4;e++){let e=Math.floor(40+a()*60);i.fillStyle=`rgba(${e},${e},${e},0.35)`,i.fillRect(a()*256,a()*n,1.5,1.5)}i.fillStyle=`rgba(0,0,0,0.25)`;for(let e of[64,127,192])i.fillRect(e,0,1,n);for(let[e,t]of[[300,1],[3796,-1]])for(let n=0;n<70;n++){let n=e+t*a()*700,r=128+(a()<.5?-1:1)*(18+a()*22);i.fillStyle=`rgba(10,10,10,${.08+a()*.15})`,i.fillRect(r,n,3+a()*4,60+a()*200)}i.fillStyle=`#ececec`,i.fillRect(8,0,5,n),i.fillRect(243,0,5,n);for(let e=420;e<3676;e+=104)i.fillRect(125,e,6,56);for(let e of[24,3952])for(let t=22;t<234;t+=26)Math.abs(t+7-128)>14&&i.fillRect(t,e,14,120);i.font=`bold 64px sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`;let o=(e,t,n)=>{i.save(),i.translate(128,t),n&&i.rotate(Math.PI),i.scale(1,1.5),i.fillText(e,0,0),i.restore()};o(t[0],3796,!1),o(t[1],300,!0);for(let[e,t]of[[560,1],[3536,-1]]){for(let n=0;n<3;n++){let r=e+t*n*150;i.fillRect(56,r,14,60),i.fillRect(78,r,14,60),i.fillRect(186,r,14,60),i.fillRect(164,r,14,60)}let n=e+t*520;i.fillRect(46,n,34,150),i.fillRect(176,n,34,150)}let s=new of(r);return s.colorSpace=aa,s.anisotropy=8,s}var lS={shoulder:`#5d6063`,taxiway:`#4f5255`,apron:`#6c6f72`};function uS(){let e=new sc,t=new hh({color:`#a7afb6`,roughness:.55,metalness:.3}),n=new hh({color:`#7b8a6a`,roughness:.7,metalness:.2}),r=new hh({color:`#3b4248`,roughness:.6,metalness:.4}),i=new hh({color:`#b9b5aa`,roughness:.9}),a=new hh({color:`#1f3442`,metalness:.9,roughness:.08}),o=new hh({color:`#e4e4e0`,roughness:.5,metalness:.2}),s=new Map;for(let e of Object.keys(lS))s.set(e,new hh({color:lS[e],roughness:.92,envMapIntensity:.5,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));for(let c of Ee()){let l=c.field,u=new sc;u.position.set(l.cx,l.elevationM,l.cz),u.rotation.y=tt(l);let d=new eh(l.widthM,l.lengthM);d.rotateX(-Math.PI/2),d.rotateY(-Math.PI/2);let f=new G(d,new hh({map:cS(l.labels),roughness:.85,envMapIntensity:.6,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));f.position.y=.03,f.receiveShadow=!0,u.add(f);for(let e of c.pavements){let t=new eh(e.u1-e.u0,e.v1-e.v0);t.rotateX(-Math.PI/2);let n=new G(t,s.get(e.kind));n.position.set((e.u0+e.u1)/2,e.kind===`shoulder`?.015:.02,(e.v0+e.v1)/2),n.receiveShadow=!0,u.add(n)}for(let e of c.structures){let s=[];if(e.kind===`hangar`){let i=new G(new K(e.su,e.h*.62,e.sv),t);i.position.set(e.u,e.h*.31,e.v);let a=new df(e.sv/2,e.sv/2,e.su,16,1,!1,-Math.PI/2,Math.PI);a.rotateZ(Math.PI/2),a.rotateX(-Math.PI/2),a.scale(1,e.h*.38/(e.sv/2),1);let o=new G(a,n);o.position.set(e.u,e.h*.62,e.v);let c=Math.sign(e.v)||1,l=new G(new K(e.su*.8,e.h*.55,.4),r);l.position.set(e.u,e.h*.28,e.v-c*(e.sv/2+.1)),s.push(i,o,l)}else if(e.kind===`tower`){let t=new G(new K(e.su*.7,e.h-5,e.sv*.7),i);t.position.set(e.u,(e.h-5)/2,e.v);let n=new G(new K(e.su*1.3,4,e.sv*1.3),a);n.position.set(e.u,e.h-3,e.v);let r=new G(new K(e.su*1.45,.8,e.sv*1.45),i);r.position.set(e.u,e.h-.6,e.v),s.push(t,n,r)}else if(e.kind===`shelter`){let t=new df(e.sv/2,e.sv/2,e.su,12,1,!1,-Math.PI/2,Math.PI);t.rotateZ(Math.PI/2),t.rotateX(-Math.PI/2),t.rotateY(Math.PI/2),t.scale(1,e.h/(e.sv/2),1);let n=new G(t,i);n.position.set(e.u,0,e.v),s.push(n)}else if(e.kind===`tank`){let t=new G(new df(e.su/2,e.su/2,e.h,18),o);t.position.set(e.u,e.h/2,e.v),s.push(t)}else{let t=new G(new K(e.su,e.h,e.sv),i);t.position.set(e.u,e.h/2,e.v),s.push(t)}for(let e of s)e.castShadow=!0,e.receiveShadow=!0,u.add(e)}e.add(u)}return e}var dS={treelineM:2150,snowlineM:2200,forestPeriodM:23e3,farmPeriodM:23e3,wetPeriodM:3e3,forestThreshold:.52,farmMaxM:420,wetlandMaxM:14},fS=dS,pS=null;function mS(e,n,r,i){let a=e/256*r,o=n/256*r,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=(e,n)=>t((e%r+r)%r,(n%r+r)%r,i),m=p(s,c),h=p(s+1,c),g=p(s,c+1),_=p(s+1,c+1);return m+(h-m)*d+(g-m)*f+(m-h-g+_)*d*f}function hS(e,t,n,r,i){let a=0,o=.5,s=0,c=n;for(let n=0;n<r;n++)a+=mS(e,t,c,i+n*13)*o,s+=o,o*=.5,c*=2;return a/s}function gS(){if(pS)return pS;let e=new Float32Array(262144);for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=(n*256+r)*4;e[i]=hS(r,n,8,5,1),e[i+1]=hS(r,n,8,5,101),e[i+2]=hS(r,n,32,3,201)*.6+t(r,n,7)*.4,e[i+3]=hS(r,n,16,4,301)}pS=new Uint8Array(262144);for(let t=0;t<4;t++){let n=1,r=0;for(let i=t;i<e.length;i+=4)n=Math.min(n,e[i]),r=Math.max(r,e[i]);for(let i=t;i<e.length;i+=4)pS[i]=Math.round((e[i]-n)/(r-n)*255)}return pS}function _S(e,t,n){let r=pS??gS(),i=e*256-.5,a=t*256-.5,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=(o%256+256)%256,d=(s%256+256)%256,f=(u+1)%256,p=(d+1)%256,m=r[(d*256+u)*4+n],h=r[(d*256+f)*4+n],g=r[(p*256+u)*4+n],_=r[(p*256+f)*4+n];return(m+(h-m)*c+(g-m)*l+(m-h-g+_)*c*l)/255}var vS={u:0,v:0};function yS(e,t,n=d(t),r={farm:0,wet:0,natural:1}){let i=n-e;r.farm=a(2600,4600,i)*a(12500,9500,i),r.wet=a(3500,6500,t)*a(1200,2600,i)*a(9e3,7e3,i);let o=1;for(let n of s){l(n,e,t,vS);let r=Math.abs(vS.u)-n.flatHalfLengthM,i=Math.abs(vS.v)-n.flatHalfWidthM;o=Math.min(o,a(0,n.flatMarginM*.5,Math.max(r,i)))}return r.natural=o,r}function bS(e,t,n,r,i){if(i.farm<=0)return 0;let o=_S(e/fS.farmPeriodM,t/fS.farmPeriodM,1);return i.farm*a(.42,.5,o)*a(.06,.03,r)*a(fS.farmMaxM,fS.farmMaxM-120,n)*i.natural}function xS(e,t,n,r,i){if(n<3.2||n>fS.treelineM||r>.45||i.natural<=0)return 0;let o=_S(e/fS.forestPeriodM,t/fS.forestPeriodM,0),s=fS.forestThreshold-.05*a(150,900,n),c=a(s,s+.07,o);return c*=a(fS.treelineM,fS.treelineM-250,n)*a(.45,.28,r)*a(3.2,6,n),c*=1-bS(e,t,n,r,i),(c*=1-a(.2,.6,i.wet))*i.natural}var SS=null;function CS(){if(SS)return SS;let e=new cd(gS(),256,256,sr);return e.wrapS=e.wrapT=un,e.magFilter=gn,e.minFilter=vn,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0,SS=e,e}var wS={grassLush:`#4f7d31`,grassDry:`#9a9a58`,meadow:`#6e9140`,scrub:`#626c3e`,heath:`#86784e`,alpine:`#8b8a5c`,mowed:`#6f9a46`,forestBroad:`#2d4f24`,forestBroadB:`#3d6430`,forestConifer:`#1f3526`,forestConiferB:`#2a432c`,rock:`#8a857c`,rockWarm:`#8e7c67`,rockDark:`#4c4945`,scree:`#a29c91`,snow:`#f3f6fa`,snowShade:`#cfdbea`,wheat:`#cbb26a`,wheatRipe:`#d8c283`,crop:`#6a9a3a`,cropDark:`#4a7631`,cropLight:`#a3bc5e`,plough:`#7c6047`,ploughDark:`#5d4936`,rapeseed:`#d3c84a`,fallow:`#958f5e`,hedge:`#2b4523`,track:`#a3967a`,marsh:`#738049`,reed:`#958a58`,pond:`#4a6b74`,sand:`#e6d6a8`,wetSand:`#b8a479`,seabed:`#a08d66`},TS={farm:0,wet:0,natural:1};function ES(){let e=M(),t=e.n,n=new Float32Array(t*t*4);for(let r=0;r<t;r++){let i=e.originM+r*e.cellM,a=d(i);for(let o=0;o<t;o++){let s=e.originM+o*e.cellM,c=(r*t+o)*4;yS(s,i,a,TS),n[c]=e.data[r*t+o],n[c+1]=TS.farm,n[c+2]=TS.wet,n[c+3]=TS.natural}}return{data:n,n:t,cellM:e.cellM,originM:e.originM}}var eC=null;function tC(e,t){if(eC&&eC.cellM===t&&eC.originM===-e)return eC;let n=Math.round(e*2/t)+1,r=new Float32Array(n*n*4);for(let i=0;i<n;i++){let a=-e+i*t,o=d(a);for(let s=0;s<n;s++){let c=-e+s*t,l=(i*n+s)*4;yS(c,a,o,TS),r[l]=O(c,a),r[l+1]=TS.farm,r[l+2]=TS.wet,r[l+3]=TS.natural}}return eC={data:r,n,cellM:t,originM:-e}}var nC=dS,rC=e=>e.toFixed(1),iC=`
  precision highp float;
  uniform sampler2D uSrc;
  uniform float uSrcN;
  uniform float uCell;
  uniform float uOrigin;
  uniform sampler2D uMask;
  uniform vec4 uRect;
  uniform vec3 uSunDir;
  uniform vec3 uSky;
  ${Object.keys(wS).map(e=>`uniform vec3 nc_${e};`).join(`
`)}
  varying vec2 vUv;

  float hsh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  vec2 hsh2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }

  // bilinear fetch of the float source (matches the CPU sampleHeight bilinear)
  vec4 src(vec2 xz) {
    vec2 f = (xz - uOrigin) / uCell;
    f = clamp(f, vec2(0.0), vec2(uSrcN - 1.001));
    vec2 i = floor(f);
    vec2 t = f - i;
    ivec2 a = ivec2(i);
    vec4 s00 = texelFetch(uSrc, a, 0);
    vec4 s10 = texelFetch(uSrc, a + ivec2(1, 0), 0);
    vec4 s01 = texelFetch(uSrc, a + ivec2(0, 1), 0);
    vec4 s11 = texelFetch(uSrc, a + ivec2(1, 1), 0);
    return mix(mix(s00, s10, t.x), mix(s01, s11, t.x), t.y);
  }
  float srcH(vec2 xz) { return src(xz).x; }
  float srcHNearest(vec2 xz) {
    vec2 f = clamp((xz - uOrigin) / uCell + 0.5, vec2(0.0), vec2(uSrcN - 1.0));
    return texelFetch(uSrc, ivec2(f), 0).x;
  }
  float mk(vec2 q, float period, int ch) { return texture2D(uMask, q / period)[ch]; }

  // --- farmland: estates (Voronoi cells) each with its own parcel grid orientation and size ---
  vec3 farmColor(vec2 q, vec3 base, out float hedgeOut) {
    vec2 gp = q / 1500.0;
    vec2 gi = floor(gp);
    float d1 = 9.0, d2 = 9.0;
    vec2 id = vec2(0.0);
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 c = gi + vec2(float(x), float(y));
        vec2 pt = c + 0.15 + 0.7 * hsh2(c);
        float d = length(gp - pt);
        if (d < d1) { d2 = d1; d1 = d; id = c; }
        else if (d < d2) { d2 = d; }
      }
    }
    float border = (d2 - d1) * 1500.0 * 0.5; // metres to the estate edge
    float r = hsh(id);
    float ang = (r < 0.5 ? r * 0.6 : (r - 0.5) * 0.6 + 1.5708) + (hsh(id + 3.1) - 0.5) * 0.35;
    vec2 cs = vec2(cos(ang), sin(ang));
    vec2 lq = vec2(cs.x * q.x + cs.y * q.y, -cs.y * q.x + cs.x * q.y);
    // gentle warp: field edges are not ruler-straight
    lq += (vec2(mk(q, 2300.0, 3), mk(q + 700.0, 2300.0, 3)) - 0.5) * 70.0;
    vec2 ps = vec2(mix(170.0, 430.0, hsh(id + 1.7)), mix(110.0, 280.0, hsh(id + 2.9)));
    vec2 pid = floor(lq / ps);
    vec2 f = fract(lq / ps);
    // split some parcels into 2-3 long strips
    float nS = 1.0 + floor(hsh(pid + id * 7.3) * 2.99);
    float sf = f.x * nS;
    float sid = floor(sf);
    float r2 = hsh(pid * 1.37 + sid * 3.1 + id * 0.71);
    vec3 crop =
      r2 < 0.16 ? nc_wheat :
      r2 < 0.26 ? nc_wheatRipe :
      r2 < 0.44 ? nc_crop :
      r2 < 0.56 ? nc_cropDark :
      r2 < 0.66 ? nc_cropLight :
      r2 < 0.76 ? nc_plough :
      r2 < 0.82 ? nc_ploughDark :
      r2 < 0.86 ? nc_rapeseed :
      nc_fallow;
    // in-field variation (soil moisture, uneven growth)
    crop *= 0.9 + 0.2 * hsh(pid + sid + 5.3);
    crop *= 0.92 + 0.16 * mk(q, 640.0, 3);
    crop = mix(base, crop, 0.82);
    // hedgerows on some parcel sides, tracks along estate borders
    vec2 e = min(f, 1.0 - f) * ps;
    float hedgeX = step(0.45, hsh(vec2(pid.x, id.y) + 11.3));
    float hedgeY = step(0.35, hsh(vec2(id.x, pid.y) + 17.9));
    float hedge = max((1.0 - smoothstep(2.5, 7.0, e.x)) * hedgeX, (1.0 - smoothstep(2.5, 7.0, e.y)) * hedgeY);
    float se = min(fract(sf), 1.0 - fract(sf)) * ps.x / nS;
    crop *= 1.0 - (1.0 - smoothstep(1.0, 4.0, se)) * 0.12 * step(1.5, nS);
    crop = mix(crop, nc_hedge * (0.85 + 0.3 * mk(q, 90.0, 2)), hedge * 0.85);
    float track = 1.0 - smoothstep(3.0, 6.0, abs(border - 9.0));
    crop = mix(crop, nc_track, track * 0.7);
    float estateHedge = (1.0 - smoothstep(4.0, 10.0, border)) * step(0.3, hsh(id + 23.0));
    crop = mix(crop, nc_hedge, estateHedge * 0.8);
    hedgeOut = max(hedge, estateHedge);
    return crop;
  }

  void main() {
    vec2 q = uRect.xy + vUv * uRect.zw;
    vec4 s = src(q);
    float h = s.x;
    vec3 zone = s.yzw;
    float c0 = uCell;
    float hx0 = srcH(q - vec2(c0, 0.0)), hx1 = srcH(q + vec2(c0, 0.0));
    float hz0 = srcH(q - vec2(0.0, c0)), hz1 = srcH(q + vec2(0.0, c0));
    vec3 n = normalize(vec3(-(hx1 - hx0) / (2.0 * c0), 1.0, -(hz1 - hz0) / (2.0 * c0)));
    float slope = 1.0 - n.y;
    // curvature at a wider scale: > 0 in valleys / gullies, < 0 on ridges
    float c3 = c0 * 4.0;
    float lap = (srcH(q - vec2(c3, 0.0)) + srcH(q + vec2(c3, 0.0)) + srcH(q - vec2(0.0, c3)) + srcH(q + vec2(0.0, c3)) - 4.0 * h) / (c3 * c3);
    float cav = clamp(lap * 900.0, -1.0, 1.0);

    vec4 big = texture2D(uMask, q / ${rC(nC.forestPeriodM)});
    vec4 mid = texture2D(uMask, q / 2400.0);
    vec4 sml = texture2D(uMask, q / 700.0);
    float fine = mk(q, 120.0, 2);

    // --- grassland: moisture from noise + valleys, dry sun-facing slopes ---
    float sunFacing = clamp(dot(n, uSunDir), 0.0, 1.0);
    float moist = clamp(mid.a * 0.75 + sml.a * 0.35 - 0.05 + cav * 0.35 - slope * 0.6 - (sunFacing - 0.55) * 0.5, 0.0, 1.0);
    vec3 c = mix(nc_grassDry, nc_grassLush, smoothstep(0.2, 0.75, moist));
    c = mix(c, nc_meadow, smoothstep(0.55, 0.8, sml.r) * 0.45);
    c = mix(c, nc_scrub, smoothstep(120.0, 650.0, h + (sml.g - 0.5) * 300.0) * 0.75);
    c = mix(c, nc_heath, smoothstep(1100.0, 1600.0, h + (mid.b - 0.5) * 300.0) * 0.8);
    c = mix(c, nc_alpine, smoothstep(1600.0, 2000.0, h) * 0.8);
    c *= 0.93 + 0.14 * fine;
    c = mix(c, nc_mowed * (0.95 + 0.1 * fine), 1.0 - zone.z);

    // --- farmland (twin of landcover.ts farmWeight) ---
    float farm = zone.x * smoothstep(0.42, 0.5, big.g) * smoothstep(0.06, 0.03, slope)
               * smoothstep(${rC(nC.farmMaxM)}, ${rC(nC.farmMaxM-120)}, h) * zone.z;
    if (farm > 0.001) {
      float hedge;
      vec3 fc = farmColor(q, c, hedge);
      c = mix(c, fc, farm);
    }

    // --- marshes: reeds, mud, ponds and channels reflecting the sky ---
    float wet = zone.y * smoothstep(${rC(nC.wetlandMaxM)}, ${rC(nC.wetlandMaxM-5)}, h) * smoothstep(1.2, 2.0, h);
    if (wet > 0.001) {
      float pondN = mk(q, ${rC(nC.wetPeriodM)}, 3);
      vec3 m = mix(nc_marsh, nc_reed, smoothstep(0.4, 0.7, sml.b));
      m *= 0.9 + 0.2 * fine;
      float pond = smoothstep(0.62, 0.66, pondN);
      float channel = 1.0 - smoothstep(0.0, 0.025, abs(mk(q, 1800.0, 0) - 0.5));
      float water = max(pond, channel * 0.85);
      vec3 w = mix(nc_pond, uSky, 0.35);
      m = mix(m, m * 0.75, smoothstep(0.55, 0.62, pondN)); // muddy rims
      c = mix(c, mix(m, w, water), wet);
    }

    // --- forest (twin of landcover.ts forestDensity) ---
    float t = ${nC.forestThreshold.toFixed(3)} - 0.05 * smoothstep(150.0, 900.0, h);
    float forest = smoothstep(t, t + 0.07, big.r) * smoothstep(${rC(nC.treelineM)}, ${rC(nC.treelineM-250)}, h)
                 * smoothstep(0.45, 0.28, slope) * smoothstep(3.2, 6.0, h) * (1.0 - farm) * (1.0 - smoothstep(0.2, 0.6, zone.y)) * zone.z;
    if (forest > 0.001) {
      // ragged edges and small clearings (trees are scattered with the same density)
      float edge = 4.0 * forest * (1.0 - forest);
      float vis = clamp(forest + (fine - 0.5) * 0.9 * edge + (sml.b - 0.5) * 0.25, 0.0, 1.0);
      vis = smoothstep(0.1, 0.75, vis);
      float pine = smoothstep(650.0, 1250.0, h + (sml.r - 0.5) * 500.0);
      vec3 broad = mix(nc_forestBroad, nc_forestBroadB, smoothstep(0.3, 0.7, mid.r));
      vec3 coni = mix(nc_forestConifer, nc_forestConiferB, smoothstep(0.3, 0.7, mid.g));
      vec3 fcol = mix(broad, coni, pine);
      // crowns: bright tops, dark gaps
      float crown = mk(q, 47.0, 2);
      fcol *= 0.78 + 0.42 * crown;
      fcol *= 1.0 + cav * 0.08;
      c = mix(c, fcol, vis);
    }

    // --- rock: steep slopes and high ground, strata bands, scree, darker gullies ---
    float slopeN = slope + (sml.g - 0.5) * 0.07;
    float rock = max(smoothstep(0.15, 0.3, slopeN), smoothstep(1950.0, 2350.0, h + (mid.b - 0.5) * 250.0) * 0.8);
    if (rock > 0.001) {
      float strata = sin(h * 0.09 + mk(q, 1600.0, 3) * 9.0) * 0.5 + 0.5;
      float strata2 = sin(h * 0.31 + fine * 3.0) * 0.5 + 0.5;
      vec3 rc = mix(nc_rock, nc_rockWarm, smoothstep(0.35, 0.7, mid.g));
      rc *= 0.82 + 0.18 * strata + 0.08 * strata2;
      rc = mix(rc, nc_rockDark, clamp(cav, 0.0, 1.0) * 0.55 + smoothstep(0.45, 0.7, slope) * 0.25);
      rc = mix(rc, nc_scree, smoothstep(0.0, -0.6, cav) * 0.35);
      rc *= 0.9 + 0.2 * fine;
      c = mix(c, rc, rock);
    }

    // --- snow: above the snow line, sheds off steep faces, collects in hollows ---
    float snowLine = ${rC(nC.snowlineM)} + (big.a - 0.5) * 220.0 + (sml.r - 0.5) * 120.0;
    float snowH = h + cav * 140.0;
    float snow = smoothstep(snowLine - 70.0, snowLine + 90.0, snowH) * smoothstep(0.5, 0.26, slope + (fine - 0.5) * 0.12);
    c = mix(c, mix(nc_snowShade, nc_snow, 0.55 + 0.45 * sunFacing), snow);

    // --- beaches, wet sand at the waterline, sea bed ---
    float sandK = smoothstep(2.4 + mid.b * 0.6, 1.5, h);
    vec3 sand = mix(nc_sand, nc_wetSand, smoothstep(0.9, 0.2, h)) * (0.95 + 0.1 * fine);
    sand = mix(sand, nc_seabed, smoothstep(0.0, -2.0, h));
    c = mix(c, sand, sandK);

    // --- cast sun shadows from the relief (soft, distance-dependent penumbra) ---
    vec2 dir = normalize(uSunDir.xz);
    float tanE = uSunDir.y / length(uSunDir.xz);
    float vis = 1.0;
    float dt = uCell * 1.5;
    float tt = dt;
    for (int i = 0; i < 30; i++) {
      float th = srcHNearest(q + dir * tt);
      float rayH = h + 3.0 + tt * tanE;
      vis = min(vis, smoothstep(-0.02, 0.02, (rayH - th) / tt));
      tt += dt;
      dt *= 1.13;
    }
    gl_FragColor = vec4(c, mix(0.0, 1.0, vis));
  }
`;function aC(e,t,n,r){let i=new rs(n,n,{depthBuffer:!1,generateMipmaps:!0,minFilter:vn,magFilter:gn,wrapS:dn,wrapT:dn,colorSpace:aa});i.texture.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy());let a=new cd(t.data,t.n,t.n,sr,Tn);a.minFilter=a.magFilter=pn,a.generateMipmaps=!1,a.needsUpdate=!0;let o={uSrc:{value:a},uSrcN:{value:t.n},uCell:{value:t.cellM},uOrigin:{value:t.originM},uMask:{value:CS()},uRect:{value:r},uSunDir:{value:S9.sunDir},uSky:{value:new U(S9.horizon)}};for(let[e,t]of Object.entries(wS))o[`nc_`+e]={value:new U(t)};let s=new ph({uniforms:o,vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:iC,depthTest:!1,depthWrite:!1}),c=new G(new eh(2,2),s);c.frustumCulled=!1;let l=new gc;l.add(c);let u=new n_(-1,1,1,-1,0,1),d=e.getRenderTarget(),f=e.autoClear,p=e.getScissorTest(),m=e.toneMapping;e.toneMapping=0,e.autoClear=!1,i.scissorTest=!0;let h=Math.max(1,n/512),g=n/h;for(let t=0;t<h;t++)i.scissor.set(0,t*g,n,g),e.setRenderTarget(i),e.render(l,u);return i.scissorTest=!1,e.setRenderTarget(d),e.autoClear=f,e.setScissorTest(p),e.toneMapping=m,a.dispose(),s.dispose(),c.geometry.dispose(),i}function oC(){let e=new U(wS.grassLush),t=new cd(new Uint8Array([Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255),255]),1,1,sr);return t.needsUpdate=!0,t}var sC=64,cC={nearPx:rn===`high`?4096:2048,farPx:rn===`high`?1024:512},lC=new U(`#9fb4cc`).multiplyScalar(.42);function uC(e,t,n){let r=new _h,i={...w9(),uBake:{value:oC()},uBakeRect:{value:n},uMask:{value:CS()},uOverlay:{value:e},uOverlayRect:{value:t},uAmbient:{value:lC}};return r.userData.uniforms=i,r.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        ${C9}
        uniform float fogDensity;
        varying vec3 vWPos;
        varying vec3 vHaze;`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        {
          // aerial perspective: bluish haze at mid range, melting into the horizon colour far away
          vec3 vd = normalize(vWPos - cameraPosition);
          float fk = fogDensity * length(vWPos - cameraPosition);
          float ff = 1.0 - exp(-fk * fk);
          vHaze = skyRadiance(normalize(vec3(vd.x, mix(0.11, 0.0, ff), vd.z)));
        }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D uBake;
        uniform vec4 uBakeRect;
        uniform sampler2D uMask;
        uniform sampler2D uOverlay;
        uniform vec4 uOverlayRect;
        uniform vec3 uAmbient;
        vec3 tAlbedo;
        float tSun;
        varying vec3 vWPos;
        varying vec3 vHaze;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        {
          vec4 bk = texture2D(uBake, (vWPos.xz - uBakeRect.xy) * uBakeRect.zw);
          vec3 c = bk.rgb;
          tSun = bk.a;
          float dist = distance(vWPos, cameraPosition);
          float fine = 1.0 - smoothstep(350.0, 2400.0, dist);
          float g1 = 0.5;
          if (fine > 0.0) {
            // close-up grain; forest canopy (dark green in the bake) gets crown-sized blotches
            g1 = texture2D(uMask, vWPos.xz / 53.0).b;
            float g2 = texture2D(uMask, vWPos.xz / 13.0).b;
            float lum = dot(c, vec3(0.3, 0.59, 0.11));
            float canopy = smoothstep(0.075, 0.04, lum) * step(c.r * 1.1, c.g);
            c *= 1.0 + ((g1 - 0.5) * 0.3 + (g2 - 0.5) * mix(0.16, 0.55, canopy)) * fine;
          }
          vec2 ouv = (vWPos.xz - uOverlayRect.xy) * uOverlayRect.zw;
          if (ouv.x > 0.0 && ouv.y > 0.0 && ouv.x < 1.0 && ouv.y < 1.0) {
            vec4 o = texture2D(uOverlay, ouv);
            c = mix(c, o.rgb * (1.0 + (g1 - 0.5) * 0.12 * fine), o.a);
            tSun = mix(tSun, 1.0, o.a * 0.5);
          }
          diffuseColor.rgb = c;
          tAlbedo = c;
        }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance += tAlbedo * uAmbient;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= tSun;`).replace(`#include <fog_fragment>`,`#ifdef USE_FOG
          float fogFactor = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, sRGBTransferOETF(vec4(vHaze, 1.0)).rgb, fogFactor);
        #endif`)},r.customProgramCacheKey=()=>`terrain-v2`,r}var dC=new Map;function fC(e){let t=dC.get(e);if(t)return t;let n=e+1,r=[];for(let t=0;t<e;t++)for(let i=0;i<e;i++){let e=t*n+i,a=e+1,o=e+n,s=o+1;r.push(e,o,a,a,o,s)}let i=n*n;[Array.from({length:n},(e,t)=>t),Array.from({length:n},(t,r)=>e*n+r),Array.from({length:n},(e,t)=>t*n),Array.from({length:n},(t,r)=>r*n+e)].forEach((t,a)=>{for(let o=0;o<e;o++){let e=t[o],s=t[o+1],c=i+a*n+o,l=c+1;r.push(e,c,s,s,c,l,e,s,c,s,l,c)}});let a=new wl(r,1);return dC.set(e,a),a}function pC(e,t,n){let r=M(),i=r.n,a=sC/n,o=a+1,s=o*o+4*o,c=new Float32Array(s*3),l=new Float32Array(s*3),u=(e,t)=>r.data[Math.min(i-1,Math.max(0,t))*i+Math.min(i-1,Math.max(0,e))],d=e*sC,f=t*sC;for(let e=0;e<o;e++){let t=f+e*n,i=r.originM+t*r.cellM;for(let a=0;a<o;a++){let s=d+a*n,f=r.originM+s*r.cellM,p=(e*o+a)*3;c[p]=f,c[p+1]=u(s,t),c[p+2]=i;let m=(u(s+1,t)-u(s-1,t))/(2*r.cellM),h=(u(s,t+1)-u(s,t-1))/(2*r.cellM),g=Math.sqrt(m*m+1+h*h);l[p]=-m/g,l[p+1]=1/g,l[p+2]=-h/g}}let p=8+.35*n*r.cellM,m=(e,t)=>e===0?t:e===1?a*o+t:e===2?t*o:t*o+a;for(let e=0;e<4;e++)for(let t=0;t<o;t++){let n=m(e,t)*3,r=(o*o+e*o+t)*3;c[r]=c[n],c[r+1]=c[n+1]-p,c[r+2]=c[n+2];for(let e=0;e<3;e++)l[r+e]=l[n+e]}let h=new lu;return h.setAttribute(`position`,new W(c,3)),h.setAttribute(`normal`,new W(l,3)),h.setIndex(fC(a)),h.computeBoundingSphere(),h}function mC(){let e=M().originM*-1,t=x9.farHalfExtentM,n=x9.farCellM,r=tC(t,n),i=4352,a=[],o=Math.round(i/n),s=o+1;for(let c=-t;c<t;c+=i)for(let l=-t;l<t;l+=i){if(l>=-e&&l+i<=e&&c>=-e&&c+i<=e)continue;let u=new Float32Array(s*s*3),d=-1e9;for(let i=0;i<s;i++){let a=c+i*n,o=Math.round((a+t)/n);for(let c=0;c<s;c++){let f=l+c*n,p=Math.round((f+t)/n),m=r.data[(o*r.n+p)*4],h=(i*s+c)*3;u[h]=f;let g=Math.max(Math.abs(f),Math.abs(a))-e;u[h+1]=m-(g<n?4:0),u[h+2]=a,m>d&&(d=m)}}if(d<-1.5)continue;let f=new lu;f.setAttribute(`position`,new W(u,3));let p=[];for(let e=0;e<o;e++)for(let t=0;t<o;t++){let n=e*s+t;p.push(n,n+s,n+1,n+1,n+s,n+s+1)}f.setIndex(p),f.computeVertexNormals(),a.push(f)}if(!a.length)return null;let c=T8(a,!1);for(let e of a)e.dispose();return c}var hC=new H,gC=class{group=new sc;chunks=[];firstUpdate=!0;material;farMaterial;bakes=[];constructor(e,t){let n=M(),r=-n.originM,i=x9.farHalfExtentM;this.material=uC(e,t,new ts(-r,-r,1/(2*r),1/(2*r))),this.farMaterial=uC(null,new ts(0,0,0,0),new ts(-i,-i,1/(2*i),1/(2*i)));let a=(n.n-1)/sC,o=sC*n.cellM;for(let e=0;e<a;e++)for(let t=0;t<a;t++){let r=-1e9,i=0;for(let a=e*sC;a<=(e+1)*sC;a+=2)for(let e=t*sC;e<=(t+1)*sC;e+=2){let t=n.data[a*n.n+e];t>r&&(r=t),i+=t}if(r<-1.5)continue;let a=new G(void 0,this.material);a.receiveShadow=!0,a.matrixAutoUpdate=!1,a.visible=!1,this.group.add(a),this.chunks.push({ci:t,cj:e,cx:n.originM+(t+.5)*o,cz:n.originM+(e+.5)*o,cy:Math.max(0,i/1089),mesh:a,geos:x9.terrainSteps.map(()=>null),level:-1})}let s=mC();if(s){let e=new G(s,this.farMaterial);e.matrixAutoUpdate=!1,e.receiveShadow=!1,this.group.add(e)}}bake(e){let t=-M().originM,n=x9.farHalfExtentM,r=aC(e,ES(),cC.nearPx,new ts(-t,-t,2*t,2*t)),i=aC(e,tC(n,x9.farCellM),cC.farPx,new ts(-n,-n,2*n,2*n));this.material.userData.uniforms.uBake.value=r.texture,this.farMaterial.userData.uniforms.uBake.value=i.texture,this.bakes.push(r,i)}get chunkCount(){return this.chunks.length}update(e){let t=x9.terrainLodDistM,n=this.firstUpdate?1/0:x9.terrainBuildsPerFrame;this.firstUpdate=!1,hC.copy(e);for(let e of this.chunks){let r=e.cx-hC.x,i=e.cz-hC.z,a=Math.max(0,hC.y-e.cy)*.6,o=Math.sqrt(r*r+i*i+a*a),s=0,c=o/x9.viewScale;for(let e=t.length-1;e>=0;e--)if(c>=t[e]){s=e;break}if(s!==e.level){if(!e.geos[s]){if(n<=0&&e.level>=0)continue;e.geos[s]=pC(e.ci,e.cj,x9.terrainSteps[s]),n--}e.mesh.geometry=e.geos[s],e.mesh.visible=!0,e.level=s}}}},_C={asphalt:`#55585b`,highway:`#4a4c4f`,urban:`#9a968e`,plaza:`#cfc6b4`,park:`#5e8d42`,golf:`#77a84e`,parking:`#6b6d70`,water:`#2f7d8a`,port:`#8f8a80`,yard:`#6f9150`,sand:`#e3d3a4`},vC=[`urban`,`port`,`yard`,`golf`,`park`,`plaza`,`parking`,`sand`,`asphalt`,`highway`,`water`];function yC(){let t=we(),n=g,r=x9.overlayMPerPx,i=Math.ceil((n.maxX-n.minX)/r),a=Math.ceil((n.maxZ-n.minZ)/r),o=document.createElement(`canvas`);o.width=i,o.height=a;let s=o.getContext(`2d`,{willReadFrequently:!0}),c=1/r;s.setTransform(c,0,0,c,-n.minX*c,-n.minZ*c),s.fillStyle=_C.asphalt;for(let e of t.paint)e.kind===`urban`&&s.fillRect(e.x0-12,e.z0-12,e.x1-e.x0+24,e.z1-e.z0+24);for(let e of vC){s.fillStyle=_C[e];for(let n of t.paint)n.kind===e&&s.fillRect(n.x0,n.z0,n.x1-n.x0,n.z1-n.z0)}s.strokeStyle=`rgba(190,186,178,0.3)`,s.lineWidth=3;for(let e of t.paint)e.kind===`urban`&&e.x1-e.x0>80&&s.strokeRect(e.x0+1.5,e.z0+1.5,e.x1-e.x0-3,e.z1-e.z0-3);s.fillStyle=`rgba(104,140,74,0.3)`;for(let e of t.houses)s.beginPath(),s.arc(e.x,e.z,Math.max(e.sx,e.sz)*1.1,0,Math.PI*2),s.fill();let l={water:_C.water,park:_C.park,golf:_C.golf,sand:_C.sand};for(let e of[`park`,`golf`,`sand`,`water`]){s.fillStyle=l[e];for(let n of t.ellipses)n.kind===e&&(s.beginPath(),s.ellipse(n.x,n.z,n.rx,n.rz,n.rot,0,Math.PI*2),s.fill())}let u={local:[`#6e7072`,9],arterial:[`#5d5f62`,16],rural:[`#857b6c`,7]};s.lineCap=`round`,s.lineJoin=`round`;for(let e of[`rural`,`local`,`arterial`]){s.strokeStyle=u[e][0],s.fillStyle=u[e][0],s.lineWidth=u[e][1];for(let n of t.roads)if(n.kind===e&&(s.beginPath(),n.points.forEach(([e,t],n)=>n?s.lineTo(e,t):s.moveTo(e,t)),s.stroke(),n.bulbM>0)){let[e,t]=n.points[n.points.length-1];s.beginPath(),s.arc(e,t,n.bulbM,0,Math.PI*2),s.fill()}}s.fillStyle=_C.highway;for(let e of t.paint)e.kind===`highway`&&s.fillRect(e.x0,e.z0,e.x1-e.x0,e.z1-e.z0);s.strokeStyle=_C.water,s.lineWidth=t.river.widthM,s.lineCap=`round`,s.lineJoin=`round`,s.beginPath(),t.river.points.forEach(([e,t],n)=>n?s.lineTo(e,t):s.moveTo(e,t)),s.stroke();let d=e(77),f=[`#d9d4c9`,`#c9c4ba`,`#b9b4aa`,`#e4e0d6`,`#a7a39b`];s.fillStyle=`rgba(40,40,40,0.35)`;for(let e of[t.towers,t.midrise])for(let t of e)s.fillRect(t.x-t.sx/2-2,t.z-t.sz/2-2,t.sx+6,t.sz+6);for(let e of[t.midrise,t.towers])for(let t of e)s.fillStyle=f[Math.floor(d()*f.length)],s.fillRect(t.x-t.sx/2,t.z-t.sz/2,t.sx,t.sz);let p=[`#b5634a`,`#c47a5a`,`#cfc9bf`,`#9a9da0`,`#d18f6b`,`#a8634f`],m=(e,t,n,r,i)=>{s.save(),s.translate(e,t),s.rotate(-i),s.fillRect(-n/2,-r/2,n,r),s.restore()};for(let e of t.houses)s.fillStyle=p[Math.floor(d()*p.length)],m(e.x,e.z,e.sx,e.sz,e.rot);s.fillStyle=`#3fc1d0`;for(let e of t.pools)m(e.x,e.z,e.w,e.d,e.rot);let h=s.getImageData(0,0,i,a).data,_=new of(o);return _.colorSpace=aa,_.flipY=!1,_.wrapS=_.wrapT=dn,_.magFilter=gn,_.minFilter=vn,_.anisotropy=8,_.generateMipmaps=!0,{texture:_,rect:new ts(n.minX,n.minZ,1/(i*r),1/(a*r)),coverage(e,t){let r=Math.floor((e-n.minX)*c),o=Math.floor((t-n.minZ)*c);return r<0||o<0||r>=i||o>=a?0:h[(o*i+r)*4+3]}}}var bC=new os,xC=new lo,SC=new H,CC=new H,wC=new H(0,1,0),TC=new U,EC=class{maxDistM;group=new sc;tiles=[];count=0;constructor(e,t,n,r,i=2048,a={}){this.maxDistM=r;let o=new Map;for(let t of e){let e=(Math.floor(t.x/i)+512)*4096+(Math.floor(t.z/i)+512),n=o.get(e);n||o.set(e,n=[]),n.push(t)}for(let e of o.values()){let r=t;if(e[0].aux!==void 0){r=new lu,r.setIndex(t.index);for(let e of Object.keys(t.attributes))r.setAttribute(e,t.attributes[e]);r.setAttribute(`aAux`,new ld(new Float32Array(e.map(e=>e.aux??0)),1))}let i=new _d(r,n,e.length),o=e[0].color!==void 0;e.forEach((e,t)=>{SC.set(e.x,e.y,e.z),xC.setFromAxisAngle(wC,e.rot),CC.set(e.sx,e.sy,e.sz),bC.compose(SC,xC,CC),i.setMatrixAt(t,bC),o&&i.setColorAt(t,TC.setHex(e.color??0xffffff))}),i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.computeBoundingSphere(),i.castShadow=a.castShadow??!1,i.receiveShadow=a.receiveShadow??!1,i.matrixAutoUpdate=!1;let s=i.boundingSphere;this.tiles.push({mesh:i,cx:s.center.x,cz:s.center.z,radius:s.radius}),this.group.add(i),this.count+=e.length}}get tileCount(){return this.tiles.length}update(e){for(let t of this.tiles){let n=Math.hypot(t.cx-e.x,t.cz-e.z)-t.radius;t.mesh.visible=n<this.maxDistM*x9.viewScale}}},ew={glassCellM:3,floorM:3.5,lobbyM:4.5};function tw(e){let t=new hh({roughness:.85,metalness:0,envMapIntensity:1});return t.onBeforeCompile=t=>{t.uniforms.uGlow={value:e},t.uniforms.uFloor={value:ew.floorM},t.uniforms.uLobby={value:ew.lobbyM},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
        attribute float aAux;
        varying vec3 vBWPos; varying vec3 vBWN; varying vec3 vBInfo; varying vec4 vBBox; varying float vAux;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          mat4 im = modelMatrix;
          #ifdef USE_INSTANCING
          im = modelMatrix * instanceMatrix;
          #endif
          vBWPos = (im * vec4(transformed, 1.0)).xyz;
          vBWN = normalize(mat3(im) * objectNormal);
          vBInfo = vec3(im[3].y, length(im[1].xyz), fract(sin(dot(im[3].xz, vec2(12.9898, 78.233))) * 43758.5453));
          vBBox = vec4(im[3].xz, 0.5 * length(im[0].xyz), 0.5 * length(im[2].xyz));
          vAux = aAux;
        }`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform float uGlow; uniform float uFloor; uniform float uLobby;
        varying vec3 vBWPos; varying vec3 vBWN; varying vec3 vBInfo; varying vec4 vBBox; varying float vAux;
        float bh(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 15731.743); }
        // rectangular window mask inside a cell (fr in 0..1), frame fractions f
        float winMask(vec2 fr, vec2 f) { return step(f.x, fr.x) * step(fr.x, 1.0 - f.x) * step(f.y, fr.y) * step(fr.y, 1.0 - f.y); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float bGlass = 0.0;
        float bLit = 0.0;
        {
          float style = mod(floor(vAux + 0.5), 8.0);
          float flags = floor((vAux + 0.5) / 8.0);
          bool stacked = mod(floor(flags / 2.0), 2.0) > 0.5;
          vec3 base = diffuseColor.rgb;
          vec3 n = normalize(vBWN);
          float localY = vBWPos.y - vBInfo.x;
          float seed = vBInfo.z;
          if (abs(n.y) < 0.5) {
            float hc = abs(n.x) > 0.5 ? vBWPos.z : vBWPos.x;
            vec2 g = vec2(hc / 3.0, vBWPos.y / uFloor);
            vec2 fw = fwidth(g);
            float aa = smoothstep(0.22, 0.55, max(fw.x, fw.y));
            float body = step(stacked ? 0.0 : uLobby, localY) * step(localY, vBInfo.y - 1.6);
            vec3 col = base;
            if (style < 0.5) {
              // glass curtain wall: tinted panes, light mullions, slight floor-to-floor variation
              vec2 gc = vec2(hc / 3.0, vBWPos.y / 3.8);
              vec2 id = floor(gc);
              float rnd = bh(id + seed * 97.0);
              float fl = bh(vec2(id.y, seed * 13.0));
              vec3 frameC = mix(base, vec3(0.82, 0.84, 0.86), 0.5);
              vec3 avg = mix(base * 0.78, frameC, 0.2);
              if (aa < 0.99) {
                float w = winMask(fract(gc), vec2(0.06, 0.12)) * body;
                vec3 pane = base * (0.58 + 0.22 * rnd + 0.14 * fl);
                col = mix(mix(frameC, pane, w), avg, aa);
                bGlass = mix(w, 0.75, aa);
                bLit = w * step(0.955, rnd) * step(0.3, fl) * (1.0 - aa);
              } else { col = avg; bGlass = 0.75; }
              bGlass *= body;
            } else if (style < 1.5) {
              // condo: white balcony slabs + glass railing over a dark glass band
              float fy = fract(vBWPos.y / 3.1);
              vec2 id = vec2(floor(hc / 1.8), floor(vBWPos.y / 3.1));
              float rnd = bh(id + seed * 31.0);
              vec3 glassC = vec3(0.16, 0.25, 0.3) * (0.85 + 0.3 * bh(vec2(floor(hc / 7.0), id.y) + seed));
              vec3 avg = mix(glassC * 1.25, base, 0.42);
              if (aa < 0.99) {
                float slab = step(fy, 0.22);
                float rail = step(0.22, fy) * step(fy, 0.42);
                float mull = step(fract(hc / 1.8), 0.07);
                vec3 c = mix(glassC, base * 0.9, mull);
                c = mix(c, mix(glassC * 1.4, base, 0.45), rail);
                c = mix(c, base, slab);
                col = mix(c, avg, aa);
                float gl = (1.0 - slab) * (1.0 - mull);
                bGlass = mix(gl, 0.6, aa);
                bLit = gl * (1.0 - rail) * step(0.965, rnd) * (1.0 - aa);
              } else { col = avg; bGlass = 0.6; }
              col = mix(base, col, body);
              bGlass *= body;
            } else if (style < 2.5 || style > 3.5 && style < 4.5) {
              // stucco (2) / art-deco (4): punched windows; deco adds white eyebrow bands
              bool deco = style > 3.5;
              vec2 gc = vec2(hc / (deco ? 2.6 : 3.4), vBWPos.y / uFloor);
              vec2 id = floor(gc);
              float rnd = bh(id + seed * 97.0);
              float fl = bh(vec2(id.y, seed * 13.0));
              vec2 fr = vec2(deco ? 0.18 : 0.27, deco ? 0.3 : 0.3);
              vec3 pane = (deco ? vec3(0.2, 0.32, 0.36) : vec3(0.16, 0.2, 0.25)) * (0.8 + 0.4 * rnd);
              float cov = (1.0 - 2.0 * fr.x) * (1.0 - 2.0 * fr.y);
              vec3 wall = base * (0.96 + 0.06 * fl);
              vec3 avg = mix(wall, pane, cov * 0.7);
              if (aa < 0.99) {
                float w = winMask(fract(gc), fr) * body;
                col = mix(wall, pane, w);
                if (deco) {
                  float fy = fract(gc.y);
                  col = mix(col, vec3(0.97, 0.96, 0.93), step(0.78, fy) * step(fy, 0.86) * body);
                  col *= 1.0 - 0.18 * step(0.72, fy) * step(fy, 0.78) * body;
                }
                col = mix(col, avg, aa);
                bGlass = mix(w, cov, aa) * 0.6;
                bLit = w * step(0.96, rnd) * step(0.25, fl) * (1.0 - aa);
              } else { col = avg; bGlass = cov * 0.6; }
              bGlass *= body;
            } else if (style < 3.5) {
              // parking podium: open horizontal bands between slabs, columns
              float fy = fract(vBWPos.y / 3.0);
              float open = step(0.34, fy) * step(fy, 0.86) * step(0.09, fract(hc / 8.0)) * step(localY, vBInfo.y - 1.2) * step(1.0, localY);
              col = mix(mix(base, vec3(0.16, 0.17, 0.18), open), mix(base, vec3(0.16, 0.17, 0.18), 0.43), aa);
            } else {
              // plain wall (crowns, fins, stands)
              col = base * (0.94 + 0.06 * bh(vec2(floor(vBWPos.y / 6.0), seed)));
            }
            // lobby: darker glazing at street level
            if (!stacked && localY < uLobby && style < 4.5 && style != 3.0) col *= 0.58;
            // contact darkening near the ground
            if (!stacked) col *= mix(0.74, 1.0, smoothstep(0.0, 9.0, localY));
            diffuseColor.rgb = col;
          } else {
            // roof: membrane (grey / white / dark by seed), light parapet rim, optional helipad
            vec2 d = vBWPos.xz - vBBox.xy;
            vec2 ad = abs(d);
            float edge = min(vBBox.z - ad.x, vBBox.w - ad.y);
            vec3 roof = seed < 0.4 ? vec3(0.46, 0.47, 0.48) : seed < 0.75 ? vec3(0.72, 0.72, 0.7) : vec3(0.3, 0.31, 0.32);
            vec3 col = mix(roof, base, 0.2);
            col = mix(col, base * 1.02, step(edge, 0.9));
            if (mod(flags, 2.0) > 0.5) {
              float R = 0.4 * min(vBBox.z, vBBox.w);
              float rr = length(d);
              col = mix(col, vec3(0.24, 0.25, 0.26), step(rr, R));
              col = mix(col, vec3(0.92, 0.8, 0.25), step(0.84 * R, rr) * step(rr, 0.93 * R));
              float hBar = step(ad.x, 0.3 * R) * step(ad.y, 0.07 * R);
              float hPost = step(abs(ad.x - 0.24 * R), 0.06 * R) * step(ad.y, 0.36 * R);
              col = mix(col, vec3(0.95), max(hBar, hPost));
            }
            diffuseColor.rgb = col;
          }
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(0.88, 0.14, bGlass);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
        metalnessFactor = bGlass * 0.6;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance += bLit * vec3(1.0, 0.78, 0.5) * uGlow;`)},t.customProgramCacheKey=()=>`city-facade-v2`,t}function nw(){let e=new K(1,1,1);e.translate(0,.5,0);let t=Array.from(e.index.array);return t.splice(18,6),e.setIndex(t),e.clearGroups(),e}function rw(){let e=new wm(1,0).toNonIndexed();e.scale(3.4,3,3.4),e.translate(0,5.6,0);let t=new df(.25,.35,3.2,3,1,!0).toNonIndexed();t.translate(0,1.6,0);let n=T8([ow(e,`#ffffff`),ow(t,`#5a4632`)]);return n.computeVertexNormals(),n}function iw(){let e=new K(1,.62,1).toNonIndexed();e.translate(0,.31,0);let t=new ff(.76,.38,4,1).toNonIndexed();t.rotateY(Math.PI/4),t.scale(1,1,1),t.translate(0,.81,0);let n=(e,t)=>e.setAttribute(`aRoof`,new W(new Float32Array(e.getAttribute(`position`).count).fill(t),1));n(e,0),n(t,1);for(let n of[e,t])n.deleteAttribute(`uv`);return T8([e,t])}function aw(){let e=new hh({roughness:.85,envMapIntensity:.5});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aRoof; varying float vRoof; varying float vSeed;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vRoof = aRoof;
        #ifdef USE_INSTANCING
        vSeed = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
        #else
        vSeed = 0.5;
        #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vRoof; varying float vSeed;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        {
          vec3 roof = vSeed < 0.45 ? vec3(0.55, 0.2, 0.12) : vSeed < 0.6 ? vec3(0.62, 0.3, 0.18) : vSeed < 0.8 ? vec3(0.85, 0.84, 0.8) : vec3(0.32, 0.34, 0.36);
          diffuseColor.rgb = mix(diffuseColor.rgb, roof, step(0.5, vRoof));
        }`)},e.customProgramCacheKey=()=>`house-v1`,e}function ow(e,t){let n=new U(t),r=e.getAttribute(`position`).count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i[e*3]=n.r,i[e*3+1]=n.g,i[e*3+2]=n.b;return e.setAttribute(`color`,new W(i,3)),e.getAttribute(`uv`)&&e.deleteAttribute(`uv`),e}function sw(){let e=[],t=new df(.18,.3,10,4,2,!0).toNonIndexed();t.translate(0,5,0);let n=t.getAttribute(`position`);for(let e=0;e<n.count;e++)n.setX(e,n.getX(e)+(n.getY(e)/10)**2*.9);e.push(ow(t,`#8a7357`));for(let t=0;t<6;t++){let n=new eh(4.6,.9,2,1).toNonIndexed(),r=n.getAttribute(`position`);for(let e=0;e<r.count;e++){let t=r.getX(e)+2.3,n=r.getY(e);r.setXYZ(e,t,-.09*t*t+.5*t*.2-Math.abs(n)*.4,n*(1-t/6))}n.rotateY(t/6*Math.PI*2+.3),n.translate(.9,10,0),e.push(ow(n,t%2?`#3f7a2e`:`#4e8a36`))}let r=T8(e);return r.computeVertexNormals(),r}function cw(){let e=new K(10,1.4,3.2).toNonIndexed(),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)t.getX(e)>0&&t.setZ(e,t.getZ(e)*(1-t.getX(e)/5*.85)),t.getY(e)<0&&t.setZ(e,t.getZ(e)*.6);e.translate(0,.3,0);let n=new K(3.6,1.2,2.2).toNonIndexed();n.translate(-1.2,1.6,0);let r=T8([ow(e,`#ffffff`),ow(n,`#2c3e50`)]);return r.computeVertexNormals(),r}function lw(){let e=[],t=(t,n,r,i,a,o,s)=>{let c=new K(t,n,r).toNonIndexed();c.translate(i,a,o),e.push(ow(c,s))};for(let e of[-9,9])for(let n of[-14,14])t(1.6,42,1.6,e,21,n,`#c8462f`);t(20,2.5,2,0,42,-14,`#c8462f`),t(20,2.5,2,0,42,14,`#c8462f`),t(3,2.2,95,0,46,22,`#d6553b`),t(8,5,8,0,48.5,-10,`#e8e8e8`),t(1,12,1,0,54,-14,`#c8462f`);let n=T8(e);return n.computeVertexNormals(),n}function uw(e,t=!1){return e.map(e=>({x:e.x,y:e.y,z:e.z,sx:e.sx,sy:e.sy,sz:e.sz,rot:e.rot,color:e.color,aux:t?(e.style??2)+8*(e.flags??0):void 0}))}function dw(e,t=1){return e.map(e=>({x:e.x,y:e.y,z:e.z,sx:e.s*t,sy:e.s*t,sz:e.s*t,rot:e.rot}))}var fw=class{group=new sc;layers=[];constructor(){let e=we(),t=x9,n=nw(),r=e=>{this.layers.push(e),this.group.add(e.group)},i=tw(t.windowGlow);r(new EC(uw(e.towers,!0),n,i,t.towerDistM,3e3)),r(new EC(uw(e.midrise,!0),n,i,t.midriseDistM,2048)),r(new EC(uw(t.allHouses?e.houses:e.houses.filter(e=>e.core)),iw(),aw(),t.houseDistM,2048));let a=new hh({roughness:.7,envMapIntensity:.6});r(new EC(uw(e.boxes.filter(e=>Math.max(e.sx,e.sz)>25)),n,a,t.midriseDistM,3e3));let o=uw(e.boxes.filter(e=>Math.max(e.sx,e.sz)<=25));for(let t of e.pools)o.push({x:t.x,y:N(t.x,t.z)+.15,z:t.z,sx:t.w,sy:.2,sz:t.d,rot:t.rot,color:4640992});r(new EC(o,n,a,t.detailDistM,2048));let s=new hh({vertexColors:!0,roughness:.8,envMapIntensity:.5,side:2});r(new EC(dw(e.palms),sw(),s,t.palmDistM,1500));let c=new hh({vertexColors:!0,roughness:.45,envMapIntensity:.8});r(new EC(dw(e.boats),cw(),c,t.boatDistM,2048)),r(new EC(dw(e.cranes),lw(),new hh({vertexColors:!0,roughness:.6,metalness:.3}),t.midriseDistM,4e3));let l=[4155952,4946486,3497515,5668922,6261308];r(new EC((t.allHouses?e.trees:e.trees.filter((e,t)=>t%2==0)).map((e,t)=>({x:e.x,y:e.y,z:e.z,sx:e.s,sy:e.s,sz:e.s,rot:e.rot,color:l[t%l.length]})),rw(),new hh({vertexColors:!0,roughness:.9,envMapIntensity:.5}),t.palmDistM*.5,2048))}get instanceCount(){return this.layers.reduce((e,t)=>e+t.count,0)}update(e){for(let t of this.layers)t.update(e)}},pw=2048;function mw(e,t){let n=new U(t),r=e.getAttribute(`position`).count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set([n.r,n.g,n.b],e*3);return e.setAttribute(`color`,new W(i,3)),e.deleteAttribute(`uv`),e}function hw(){let e=new wm(1,0).toNonIndexed();e.scale(4.2,3.6,4.2),e.translate(0,7.5,0);let t=new df(.35,.5,4.5,5).toNonIndexed();t.translate(0,2.25,0);let n=T8([mw(e,`#ffffff`),mw(t,`#4a3a2a`)]);return n.computeVertexNormals(),n}function gw(){let e=new ff(3.2,7,7).toNonIndexed();e.translate(0,6.5,0);let t=new ff(2.3,6,7).toNonIndexed();t.translate(0,10.5,0);let n=new df(.3,.4,3.5,5).toNonIndexed();n.translate(0,1.75,0);let r=T8([mw(e,`#ffffff`),mw(t,`#ffffff`),mw(n,`#4a3a2a`)]);return r.computeVertexNormals(),r}var _w=new lo,vw=new H,yw=new H,bw=new H(0,1,0),xw=new U,Sw={x:0,y:1,z:0},Cw={farm:0,wet:0,natural:1},ww=[`#3f6a30`,`#4b7a36`,`#355e2b`,`#56803a`].map(e=>new U(e)),Tw=[`#2c4d2c`,`#335a33`,`#27452a`].map(e=>new U(e)),Ew=class{excluded;group=new sc;tiles=new Map;geoLeaf=hw();geoPine=gw();mat=new hh({vertexColors:!0,roughness:.9,flatShading:!0,envMapIntensity:.35});treeCount=0;constructor(e){this.excluded=e}build(e){e.built=!0;let n=x9.treeSpacingM,r=[],i=[],a=[],o=[],s=Math.floor(pw/n);for(let c=0;c<s;c++)for(let l=0;l<s;l++){let s=Math.floor(e.tx/n)+l,u=Math.floor(e.tz/n)+c,d=t(s,u,501),f=(s+t(s,u,502))*n,p=(u+t(s,u,503))*n,m=N(f,p);if(m<3.2)continue;ee(f,p,Sw),yS(f,p,void 0,Cw);let h=xS(f,p,m,1-Sw.y,Cw);if(h<=0||d>h*.92||this.excluded(f,p))continue;let g=.75+t(s,u,504)*.7,_=m>700+t(s,u,505)*500;vw.set(f,m-.3,p),_w.setFromAxisAngle(bw,d*40),yw.set(g,g*(.85+t(s,u,506)*.4),g);let v=new os().compose(vw,_w,yw),y=_?Tw:ww,b=y[Math.floor(t(s,u,507)*y.length)%y.length];_?(i.push(v),o.push(b)):(r.push(v),a.push(b))}for(let[t,n,s]of[[r,a,this.geoLeaf],[i,o,this.geoPine]]){if(!t.length)continue;let r=new _d(s,this.mat,t.length);t.forEach((e,t)=>{r.setMatrixAt(t,e),r.setColorAt(t,xw.copy(n[t]))}),r.computeBoundingSphere(),r.matrixAutoUpdate=!1,r.castShadow=!1,e.meshes.push(r),this.group.add(r),this.treeCount+=t.length}}update(e){let t=x9.treeDistM*x9.viewScale,n=-M().originM,r=x9.treeTilesPerFrame,i=Math.floor((e.x-t)/pw),a=Math.floor((e.x+t)/pw),o=Math.floor((e.z-t)/pw),s=Math.floor((e.z+t)/pw),c=[];for(let e=o;e<=s;e++)for(let t=i;t<=a;t++){let r=t*pw,i=e*pw;if(r>=n||i>=n||r+pw<=-n||i+pw<=-n)continue;let a=(t+512)*4096+(e+512),o=this.tiles.get(a);o||this.tiles.set(a,o={key:a,tx:r,tz:i,meshes:[],built:!1}),o.built||c.push(o)}c.sort((t,n)=>eT(t,e)-eT(n,e));for(let n of c){if(r--<=0)break;eT(n,e)<t&&this.build(n)}for(let n of this.tiles.values()){let r=eT(n,e)<t;for(let e of n.meshes)e.visible=r}}};function eT(e,t){let n=Math.max(e.tx-t.x,0,t.x-(e.tx+pw)),r=Math.max(e.tz-t.z,0,t.z-(e.tz+pw));return Math.hypot(n,r)}var tT={spreadM:18e3,litColor:`#ffffff`,shadeColor:`#8d9aad`};function nT(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296}function rT(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=nT(99);for(let e=0;e<4;e++){let r=e%2*256,i=Math.floor(e/2)*256,a=r+128,o=i+128;for(let e=0;e<46;e++){let e=n()*Math.PI*2,r=n()**.7*256*.28,i=a+Math.cos(e)*r,s=o+Math.sin(e)*r*.75-5.12,c=256*(.09+n()*.13)*(1-r/115.2),l=t.createRadialGradient(i,s,0,i,s,c),u=Math.floor(225+n()*30);l.addColorStop(0,`rgba(${u},${u},${u},0.55)`),l.addColorStop(.6,`rgba(${u},${u},${u},0.25)`),l.addColorStop(1,`rgba(${u},${u},${u},0)`),t.fillStyle=l,t.fillRect(i-c,s-c,c*2,c*2)}}return new of(e)}function iT(){let e=sn.cloudPuffs,t=new eh(1,1),n=new Float32Array(e*4),r=new Float32Array(e),i=new ph({transparent:!0,depthWrite:!1,fog:!1,uniforms:{...w9(),uMap:{value:rT()},uLit:{value:new U(tT.litColor)},uShade:{value:new U(tT.shadeColor)},uFogDensity:{value:S9.fogDensity*.8}},vertexShader:`
      attribute vec4 aCloud;
      attribute float aSeed;
      varying vec2 vUv;
      varying vec3 vWorld;
      varying float vFade;
      varying float vShadeH;
      varying float vSun;
      varying float vDist;
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform vec3 uSunDir;
      void main() {
        vec3 center = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float sx = length(instanceMatrix[0].xyz);
        float sy = length(instanceMatrix[1].xyz);
        vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        // rotate the sprite around the view axis by its seed (variety)
        float a = aSeed * 6.2831;
        vec2 q = vec2(position.x * cos(a) - position.y * sin(a), position.x * sin(a) + position.y * cos(a));
        vec3 wp = center + right * q.x * sx + up * q.y * sy;
        vWorld = wp;
        // atlas cell from the seed
        float cellIdx = floor(fract(aSeed * 7.13) * 4.0);
        vUv = (uv + vec2(mod(cellIdx, 2.0), floor(cellIdx / 2.0))) * 0.5;
        float dist = length(cameraPosition - center);
        vDist = dist;
        // fade near the camera to fly through without popping
        vFade = smoothstep(sx * 0.25, sx * 0.9, dist);
        float base = aCloud.y - aCloud.w * 0.35;
        float top = aCloud.y + aCloud.w * 0.7;
        vShadeH = smoothstep(base, top, wp.y);
        vSun = dot(normalize(wp - aCloud.xyz + vec3(0.0, aCloud.w * 0.2, 0.0)), uSunDir);
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      ${C9}
      uniform sampler2D uMap;
      uniform vec3 uLit; uniform vec3 uShade;
      uniform float uFogDensity;
      varying vec2 vUv;
      varying vec3 vWorld;
      varying float vFade;
      varying float vShadeH;
      varying float vSun;
      varying float vDist;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      void main() {
        #include <logdepthbuf_fragment>
        vec4 tex = texture2D(uMap, vUv);
        float alpha = tex.a * vFade;
        if (alpha < 0.01) discard;
        float light = clamp(vShadeH * 0.75 + vSun * 0.3 + 0.15, 0.0, 1.0);
        vec3 col = mix(uShade, uLit, light) * tex.r;
        // silver lining when looking toward the sun
        vec3 v = normalize(vWorld - cameraPosition);
        float toward = pow(max(dot(v, uSunDir), 0.0), 8.0);
        col += uSunGlow * toward * (1.0 - tex.a) * 0.8;
        // aerial perspective
        float f = fogFactor(vDist, uFogDensity);
        col = mix(col, uHorizon, f);
        alpha *= 1.0 - f * 0.6;
        gl_FragColor = vec4(col, min(alpha, 1.0));
        #include <colorspace_fragment>
      }`}),a=new _d(t,i,e),o=nT(42),s=new os,c=new lo,l=new H,u=new H,d=tT.spreadM,f=0;for(;f<e;){let t=o(),i=(o()*2-1)*d,p=(o()*2-1)*d,m,h,g,_=1;t<.72?(m=1e3+o()*1500,h=140+o()*260,g=8+Math.floor(o()*10)):t<.93?(m=3200+o()*2200,h=250+o()*400,g=6+Math.floor(o()*8),_=.7):(m=7500+o()*1500,h=900+o()*900,g=5+Math.floor(o()*4),_=.25);let v=m-h*.35;for(let t=0;t<g&&f<e;t++){let e=o()*Math.PI*2,t=o()**.6*h,d=h*(.55+o()*.6)*(1-t/h*.35),g=i+Math.cos(e)*t*1.3,y=p+Math.sin(e)*t,b=Math.max(v+d*.3*_,m+(1-t/h)*h*.45*_+(o()-.5)*h*.2*_);u.set(g,b,y),l.set(d*1.6,d*(.9+.5*_),1),s.compose(u,c,l),a.setMatrixAt(f,s),n.set([i,m,p,h],f*4),r[f]=o(),f++}}return t.setAttribute(`aCloud`,new ld(n,4)),t.setAttribute(`aSeed`,new ld(r,1)),a.frustumCulled=!1,a.renderOrder=5,{mesh:a,material:i}}var aT={sunDir:S9.sunDir,sunColor:`#fff1dc`,sunIntensity:3,hemiSky:`#cfe3ff`,hemiGround:`#4a5a48`,hemiIntensity:.35,environmentIntensity:.85,oceanSnapM:500},oT=new H,sT=class{sky=T9(3e4,!1);ocean=sS();sun;quality=rn;clouds;scene;shadowTexel;terrain;city;vegetation;constructor(e){this.scene=e,e.background=new U(S9.horizon),e.fog=new hc(S9.horizon,S9.fogDensity),e.add(new mg(aT.hemiSky,aT.hemiGround,aT.hemiIntensity)),this.sun=new i_(aT.sunColor,aT.sunIntensity),this.sun.position.copy(aT.sunDir).multiplyScalar(1e3);let t=sn.shadowExtentM,n=this.sun.shadow;n.mapSize.set(sn.shadowMapSize,sn.shadowMapSize),n.camera.left=-t,n.camera.right=t,n.camera.top=t,n.camera.bottom=-t,n.camera.near=10,n.camera.far=1600,n.camera.updateProjectionMatrix(),n.bias=-4e-4,n.normalBias=.06,n.radius=3,this.sun.castShadow=sn.shadows,this.shadowTexel=t*2/sn.shadowMapSize,e.add(this.sun,this.sun.target),ot();let r=yC();this.terrain=new gC(r.texture,r.rect),this.city=new fw,this.vegetation=new Ew((e,t)=>r.coverage(e,t)>40),this.clouds=iT(),e.add(this.sky,this.ocean.mesh,this.terrain.group,uS(),this.city.group,this.vegetation.group,this.clouds.mesh)}applyToRenderer(e){e.shadowMap.enabled=sn.shadows,e.shadowMap.type=1,this.terrain.bake(e);let t=new m1(e),n=new gc,r=T9(50,!0);n.add(r);let i=t.fromScene(n,.02,.1,200);this.scene.environment=i.texture,this.scene.environmentIntensity=aT.environmentIntensity,r.geometry.dispose(),r.material.dispose(),t.dispose()}enableShadows(e,t=!0,n=!0){e.traverse(e=>{e.isMesh&&(e.castShadow=t,e.receiveShadow=n)})}setViewScale(e){x9.viewScale=e;let t=S9.fogDensity/e;this.scene.fog.density=t,this.ocean.material.uniforms.uFogDensity.value=t,this.clouds.material.uniforms.uFogDensity.value=t*.8}update(e,t){let n=t.position;this.sky.position.copy(n);let r=aT.oceanSnapM;if(this.ocean.mesh.position.set(Math.round(n.x/r)*r,0,Math.round(n.z/r)*r),this.ocean.material.uniforms.uTime.value+=e,this.terrain.update(n),this.city.update(n),this.vegetation.update(n),this.sun.castShadow){t.getWorldDirection(oT);let e=this.shadowTexel,r=Math.round((n.x+oT.x*20)/e)*e,i=Math.round((n.y+oT.y*20)/e)*e,a=Math.round((n.z+oT.z*20)/e)*e;this.sun.target.position.set(r,i,a),this.sun.position.set(r,i,a).addScaledVector(aT.sunDir,800)}}},cT=new H(0,1,0),lT=new H,uT=new H,dT=new H,fT=new H,pT={aheadM:14,upM:4.5,targetBehindM:160},mT={maxYawRad:2.6,maxPitchRad:1,rate:6},hT=new lo,gT=new H,_T=new H,vT=class{camera;offset=new H(0,4,16);smoothUp=new H(0,1,0);fov;constructor(e){this.fov=J.camera.fovMin,this.camera=new Eg(this.fov,e,sn.cameraNearM,sn.cameraFarM)}desiredOffset(e,t,n){let r=J.camera;lT.set(0,0,-1).applyQuaternion(e),uT.set(0,1,0).applyQuaternion(e),uT.lerp(cT,1-r.rollFollow).normalize();let i=r.distance+t*.012;n.copy(lT).multiplyScalar(-i).addScaledVector(uT,r.height)}snap(e,t){this.desiredOffset(t,0,this.offset),this.smoothUp.set(0,1,0).applyQuaternion(t).lerp(cT,1-J.camera.rollFollow).normalize(),this.update(0,e,t,0)}lookBack=!1;lookX=0;lookY=0;lookYaw=0;lookPitch=0;update(e,t,n,r){let i=J.camera;this.desiredOffset(n,r,dT);let a=e>0?1-Math.exp(-i.followRate*e):1;this.offset.lerp(dT,a),uT.set(0,1,0).applyQuaternion(n).lerp(cT,1-i.rollFollow).normalize(),this.smoothUp.lerp(uT,a).normalize();let o=this.camera;o.position.copy(t).add(this.offset);let s=dt(o.position.x,o.position.z).height+1.2;o.position.y<s&&(o.position.y=s),lT.set(0,0,-1).applyQuaternion(n),fT.copy(t).addScaledVector(lT,i.lookAhead),o.up.copy(this.smoothUp);let c=e>0?1-Math.exp(-mT.rate*e):1;if(this.lookYaw+=(-this.lookX*mT.maxYawRad-this.lookYaw)*c,this.lookPitch+=(-this.lookY*mT.maxPitchRad-this.lookPitch)*c,!this.lookBack&&(Math.abs(this.lookYaw)>.001||Math.abs(this.lookPitch)>.001)){hT.setFromAxisAngle(this.smoothUp,this.lookYaw),_T.subVectors(o.position,t).applyQuaternion(hT),gT.crossVectors(_T,this.smoothUp).normalize(),hT.setFromAxisAngle(gT,this.lookPitch),_T.applyQuaternion(hT),o.position.copy(t).add(_T);let e=dt(o.position.x,o.position.z).height+1.2;o.position.y<e&&(o.position.y=e),fT.copy(t)}this.lookBack&&(o.position.copy(t).addScaledVector(lT,pT.aheadM).addScaledVector(this.smoothUp,pT.upM),fT.copy(t).addScaledVector(lT,-pT.targetBehindM)),o.lookAt(fT);let l=Math.min(1,r/i.fovSpeed),u=i.fovMin+(i.fovMax-i.fovMin)*l*l;this.fov+=(u-this.fov)*(e>0?1-Math.exp(-2*e):1),Math.abs(o.fov-this.fov)>.01&&(o.fov=this.fov,o.updateProjectionMatrix())}},yT=new os,bT=new lo,xT=new H,ST=new U,CT=new H(0,0,1),wT=new H,TT=new H,ET=new H(.3,1,.2).normalize(),eE={gStart:4,gFull:7.5,speedStartMs:200,speedFullMs:300,speedBoost:.35,loadedG:2.5,lifeS:1.1,width:.28,grow:2.2,alpha:.55,cap:900,color:`#f4f8fc`};function tE(e,t){let n=e=>Math.min(Math.max(e,0),1),r=n((e-eE.gStart)/(eE.gFull-eE.gStart)),i=n((e-eE.loadedG)/(eE.gStart-eE.loadedG));return n(r+n((t-eE.speedStartMs)/(eE.speedFullMs-eE.speedStartMs))*eE.speedBoost*i)}var nE={fire:new U(`#e8560f`),fireHot:new U(`#ffc233`),smokeDark:new U(`#2a2a2a`),smoke:new U(`#8a8d91`),smokeLight:new U(`#c9ccd0`),spark:new U(`#ffe38a`),water:new U(`#e8f4fa`),dust:new U(`#9c8a6a`),debris:new U(`#30343a`)},rE=class{puffs;particles=[];cap=1400;tracers;flash;flashT=0;vaporMesh;vaporAlpha;vPos=new Float32Array(eE.cap*3);vQuat=new Float32Array(eE.cap*4);vLen=new Float32Array(eE.cap);vWidth=new Float32Array(eE.cap);vA0=new Float32Array(eE.cap);vLife=new Float32Array(eE.cap);vMaxLife=new Float32Array(eE.cap);vNext=0;constructor(e){this.puffs=new _d(new wm(1,0),new xu({color:`#ffffff`,toneMapped:!1}),this.cap),this.puffs.instanceMatrix.setUsage(da),this.puffs.setColorAt(0,new U),this.puffs.count=0,this.puffs.frustumCulled=!1,e.add(this.puffs);let t=new K(.14,.14,1);t.translate(0,0,.5),this.tracers=new _d(t,new xu({color:`#ffffff`,fog:!1,toneMapped:!1}),600),this.tracers.instanceMatrix.setUsage(da),this.tracers.setColorAt(0,new U),this.tracers.count=0,this.tracers.frustumCulled=!1,e.add(this.tracers),this.flash=new t_(`#ffb050`,0,400,1.5),e.add(this.flash);let n=new df(.5,.5,1,5,1,!0);n.translate(0,.5,0),n.rotateX(Math.PI/2),this.vaporAlpha=new ld(new Float32Array(eE.cap),1),this.vaporAlpha.setUsage(da),n.setAttribute(`instanceAlpha`,this.vaporAlpha);let r=new xu({color:eE.color,transparent:!0,depthWrite:!1,side:2});r.onBeforeCompile=e=>{e.vertexShader=`attribute float instanceAlpha;
varying float vInstAlpha;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vInstAlpha = instanceAlpha;`),e.fragmentShader=`varying float vInstAlpha;
`+e.fragmentShader.replace(`vec4 diffuseColor = vec4( diffuse, opacity );`,`vec4 diffuseColor = vec4( diffuse, opacity * vInstAlpha );`)},this.vaporMesh=new _d(n,r,eE.cap),this.vaporMesh.instanceMatrix.setUsage(da),this.vaporMesh.count=0,this.vaporMesh.frustumCulled=!1,this.vaporMesh.renderOrder=2,e.add(this.vaporMesh)}vapor(e,t,n,r){if(!(n>.01)||!(r>0))return;let i=Math.min(n,1),a=t.length();if(a<1)return;let o=this.vNext;this.vNext=(o+1)%eE.cap,wT.copy(t).multiplyScalar(-1/a),bT.setFromUnitVectors(CT,wT),this.vPos[o*3]=e.x,this.vPos[o*3+1]=e.y,this.vPos[o*3+2]=e.z,this.vQuat[o*4]=bT.x,this.vQuat[o*4+1]=bT.y,this.vQuat[o*4+2]=bT.z,this.vQuat[o*4+3]=bT.w,this.vLen[o]=Math.min(a*r*1.1,25),this.vWidth[o]=eE.width*(.5+.5*i),this.vA0[o]=eE.alpha*(.35+.65*i),this.vMaxLife[o]=this.vLife[o]=eE.lifeS*(.4+.6*i)}emit(e,t,n,r,i,a,o,s=1,c=0){this.particles.length>=this.cap&&this.particles.shift(),this.particles.push({life:n,maxLife:n,pos:e.clone(),vel:t.clone(),size0:r,size1:i,c0:a,c1:o,drag:s,gravity:c,spin:Math.random()*6})}rand(e){return new H(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(2*e)}explosion(e,t,n=1){let r=X.effects,i=n*r.explosionScale,a=Math.round(r.explosionPuffs*n);for(let n=0;n<a;n++){let n=this.rand(25*i).add(t.clone().multiplyScalar(.3));this.emit(e,n,.5+Math.random()*.6,1.5*i,7*i,nE.fireHot,nE.fire,2.5)}for(let n=0;n<a;n++){let n=this.rand(12*i).add(t.clone().multiplyScalar(.2));n.y+=4,this.emit(e,n,2+Math.random()*2,3*i,11*i,nE.smokeDark,nE.smoke,1.2,-2)}for(let n=0;n<12;n++){let n=this.rand(40*i).add(t.clone().multiplyScalar(.6));this.emit(e,n,2.5+Math.random(),.6,.4,nE.debris,nE.debris,.3,9.81)}this.flash.position.copy(e),this.flashT=.35}hitSpark(e){for(let t=0;t<5;t++)this.emit(e,this.rand(18),.18,.35,.05,nE.spark,nE.fireHot,3);this.emit(e,this.rand(2),.6,.6,2.2,nE.smoke,nE.smokeLight,2)}muzzle(e,t){this.emit(e,t,.05,.5,.2,nE.fireHot,nE.spark,0)}surfaceImpact(e,t){let n=t?nE.water:nE.dust;for(let t=0;t<4;t++){let t=this.rand(2);t.y=6+Math.random()*8,this.emit(e,t,.7,.5,1.6,n,n,1,9.81)}}damageTrail(e,t,n,r){let i=X.effects;if(n<i.smokeThreshold)return;let a=20+60*n;if(Math.random()>a*r)return;let o=n>.6;this.emit(e,t.clone().multiplyScalar(.1).add(this.rand(1)),1.6+n*1.5,.25,3+3*n,o?nE.smokeDark:nE.smoke,o?nE.smoke:nE.smokeLight,1.5,-1),n>i.fireThreshold&&this.emit(e,t.clone().multiplyScalar(.3),.2,.6,.2,nE.fireHot,nE.fire,2)}update(e,t){let n=0,r=this.particles;for(let t=r.length-1;t>=0;t--){let n=r[t];n.life-=e,n.life<=0&&r.splice(t,1)}for(let t of r){t.vel.multiplyScalar(Math.exp(-t.drag*e)),t.vel.y-=t.gravity*e,t.pos.addScaledVector(t.vel,e);let r=1-t.life/t.maxLife,i=(t.size0+(t.size1-t.size0)*r)*Math.min(1,t.life/t.maxLife*4);xT.set(i,i,i),bT.setFromAxisAngle(ET,t.spin+r*2),yT.compose(t.pos,bT,xT),this.puffs.setMatrixAt(n,yT),ST.copy(t.c0).lerp(t.c1,r),this.puffs.setColorAt(n,ST),n++}this.puffs.count=n,this.puffs.instanceMatrix.needsUpdate=!0,this.puffs.instanceColor&&(this.puffs.instanceColor.needsUpdate=!0);let i=0;for(let e of t){if(!e.active)continue;let t=e.vel.length();t<1||(wT.copy(e.vel).multiplyScalar(-1/t),bT.setFromUnitVectors(CT,wT),xT.set(1,1,Math.min(14,t*.016)),yT.compose(e.pos,bT,xT),this.tracers.setMatrixAt(i,yT),this.tracers.setColorAt(i,e.color),i++)}this.tracers.count=i,this.tracers.instanceMatrix.needsUpdate=!0,this.tracers.instanceColor&&(this.tracers.instanceColor.needsUpdate=!0);let a=0;for(let t=0;t<eE.cap;t++){if(this.vLife[t]<=0||(this.vLife[t]-=e,this.vLife[t]<=0))continue;let n=this.vLife[t]/this.vMaxLife[t],r=this.vWidth[t]*(1+(1-n)*eE.grow);TT.set(this.vPos[t*3],this.vPos[t*3+1],this.vPos[t*3+2]),bT.set(this.vQuat[t*4],this.vQuat[t*4+1],this.vQuat[t*4+2],this.vQuat[t*4+3]),xT.set(r,r,this.vLen[t]),yT.compose(TT,bT,xT),this.vaporMesh.setMatrixAt(a,yT),this.vaporAlpha.setX(a,this.vA0[t]*n*n),a++}this.vaporMesh.count=a,this.vaporMesh.instanceMatrix.needsUpdate=!0,this.vaporAlpha.needsUpdate=!0,this.flashT=Math.max(0,this.flashT-e),this.flash.intensity=this.flashT>0?4e4*(this.flashT/.35):0}},iE=`#86ffb4`,aE=`#ffc861`,oE=`#ff6b5b`,sE=Math.PI/180,cE=1e3,lE=new H,uE=new H,dE=new H,fE=new H,pE=new H,mE=new H;function hE(e,t,n){let r=document.createElement(e);return r.className=t,n.appendChild(r),r}var gE=class{root;canvas;ctx;pad;warn;crash;crashText;blackout;cache=new Map;w=0;h=0;dpr=1;gPeak=1;sa={x:0,y:0,ok:!1};sb={x:0,y:0,ok:!1};constructor(e){this.root=hE(`div`,`hud`,e),this.blackout=hE(`div`,`blackout`,this.root),this.canvas=hE(`canvas`,`hud-canvas`,this.root),this.ctx=this.canvas.getContext(`2d`),this.pad=hE(`div`,`pad`,this.root),this.warn=hE(`div`,`warn`,this.root),this.crash=hE(`div`,`crash`,this.root),this.crashText=hE(`div`,``,this.crash)}set(e,t){this.cache.get(e)!==t&&(this.cache.set(e,t),e.innerHTML=t)}setVisible(e){this.root.style.display=e?``:`none`}resize(){let e=Math.min(window.devicePixelRatio||1,2),t=window.innerWidth,n=window.innerHeight;(t!==this.w||n!==this.h||e!==this.dpr)&&(this.w=t,this.h=n,this.dpr=e,this.canvas.width=Math.round(t*e),this.canvas.height=Math.round(n*e),this.canvas.style.width=`${t}px`,this.canvas.style.height=`${n}px`)}project(e,t,n){return pE.copy(e).applyMatrix4(t.matrixWorldInverse),n.ok=pE.z<0,pE.applyMatrix4(t.projectionMatrix),n.x=(pE.x*.5+.5)*this.w,n.y=(-pE.y*.5+.5)*this.h,n}update(e,t,n,r,i,a,o,s,c){this.resize(),this.draw(e,a,o,r,i),this.drawWeapons(s,a),c&&this.drawApproach(c),this.set(this.pad,n.connected?Z(`hud.gamepad`,{name:n.id.split(`(`)[0].trim().slice(0,40)}):Z(`hud.noGamepad`)),this.blackout.style.opacity=Math.min(1,e.blackout*1.8).toFixed(3),this.blackout.style.background=e.blackout>.75?`rgba(0,0,0,${((e.blackout-.75)*4).toFixed(3)})`:``;let l=[];t.boundsOverride>0&&l.push(`<div class="danger">${Z(`hud.warn.bounds`)}</div>`),t.ceilingOverride>0&&l.push(`<div>${Z(`hud.warn.ceiling`)}</div>`),!e.onGround&&e.stall>.25?l.push(`<div class="danger">${Z(`hud.warn.stall`)}</div>`):t.aoaLimited&&l.push(`<div>${Z(`hud.warn.limiter`)}</div>`),s.incoming&&l.push(`<div class="danger">${Z(`hud.warn.missile`)}</div>`),s.gunRounds<=0&&s.gunRoundsMax>0&&l.push(`<div>${Z(`hud.warn.noAmmo`)}</div>`),e.overheated?l.push(`<div class="danger">${Z(`hud.warn.engineOverheat`)}</div>`):e.engineHeat>.8&&l.push(`<div>${Z(`hud.warn.engineHot`)}</div>`),i&&l.push(`<div>${Z(`hud.warn.gunOverheat`)}</div>`),e.structureLoad>=1?l.push(`<div class="danger">${Z(`hud.warn.overstress`)}</div>`):e.structureLoad>.9&&l.push(`<div>${Z(`hud.warn.structure`)}</div>`),!e.onGround&&e.gearExtension<.5&&e.agl<80&&e.speed<60&&e.verticalSpeed<-1&&l.push(`<div>${Z(`hud.warn.gearUpLow`)}</div>`),this.set(this.warn,l.join(``))}draw(e,t,n,r,i){let a=this.ctx,o=this.w,s=this.h;a.setTransform(this.dpr,0,0,this.dpr,0,0),a.clearRect(0,0,o,s);let c=Math.min(o,s)<500,l=Math.max(.75,Math.min(1.25,Math.min(o,s)/720)),u=(e,t=600)=>`${t} ${Math.round(e*l)}px "SF Mono", Menlo, Consolas, monospace`,d=e.blackout>.3||e.structureLoad>.9;a.lineWidth=1.6*l,a.strokeStyle=iE,a.fillStyle=iE,a.shadowColor=`rgba(70,255,150,.65)`,a.shadowBlur=6*l,a.lineJoin=`round`,a.lineCap=`round`;let f=Math.min(o*(c?.5:.42),560*l),p=Math.min(s*.56,460*l),m=o/2-f/2,h=s/2-p/2-s*.04,g=t.position,_=e.heading;mE.set(Math.sin(_),0,-Math.cos(_)),uE.set(Math.cos(_),0,Math.sin(_)),a.save(),a.beginPath(),a.rect(m,h,f,p),a.clip(),a.font=u(11),a.textBaseline=`middle`;let v=e.pitch/sE,y=Math.round(v/5)*5;for(let e=y-30;e<=y+30;e+=5){if(e<-90||e>90)continue;let n=e*sE;lE.copy(mE).multiplyScalar(Math.cos(n)).setY(Math.sin(n));let r=e===0?.42:e%10==0?.13:.06,i=e===0?.05:.035;for(let n of[-1,1]){dE.copy(lE).addScaledVector(uE,n*i).multiplyScalar(cE).add(g),fE.copy(lE).addScaledVector(uE,n*r).multiplyScalar(cE).add(g);let o=this.project(dE,t,this.sa),s=this.project(fE,t,this.sb);if(o.ok&&s.ok){if(a.beginPath(),e<0&&a.setLineDash([6*l,5*l]),a.moveTo(o.x,o.y),a.lineTo(s.x,s.y),e!==0){let t=-(s.y-o.y),r=s.x-o.x,i=Math.hypot(t,r)||1,c=(e>0?1:-1)*n*7*l;a.lineTo(s.x+t/i*c,s.y+r/i*c)}a.stroke(),a.setLineDash([]),e!==0&&e%10==0&&(a.textAlign=n>0?`left`:`right`,a.fillText(String(Math.abs(e)),s.x+n*6*l,s.y))}}}a.restore(),mE.set(0,0,-1).applyQuaternion(n.body.quat),dE.copy(mE).multiplyScalar(cE).add(g);let b=this.project(dE,t,this.sa);if(b.ok){let e=9*l;a.beginPath(),a.moveTo(b.x-e*2.2,b.y),a.lineTo(b.x-e,b.y),a.lineTo(b.x-e*.5,b.y+e*.6),a.lineTo(b.x,b.y),a.lineTo(b.x+e*.5,b.y+e*.6),a.lineTo(b.x+e,b.y),a.lineTo(b.x+e*2.2,b.y),a.stroke()}if(e.speed>15){lE.copy(n.body.vel).normalize(),dE.copy(lE).multiplyScalar(cE).add(g);let e=this.project(dE,t,this.sa);if(e.ok){let t=6.5*l;a.beginPath(),a.arc(e.x,e.y,t,0,Math.PI*2),a.moveTo(e.x-t,e.y),a.lineTo(e.x-t*2.6,e.y),a.moveTo(e.x+t,e.y),a.lineTo(e.x+t*2.6,e.y),a.moveTo(e.x,e.y-t),a.lineTo(e.x,e.y-t*2),a.stroke()}}let x=Math.min(p*.9,340*l),S=h+p/2,C=e.speed*3.6,w=(c?6:22)*l;this.tape(m-w,S,x,C,10,50,2.2*l,-1,String(Math.round(C)),`km/h`,l,u);let T=Math.max(0,e.altitude);this.tape(m+f+w,S,x,T,20,100,.9*l,1,String(Math.round(T)),`m`,l,u),this.headingTape(o/2,h-10*l,Math.min(f,300*l),_/sE,l,u),this.gPeak=e.onGround?1:Math.max(this.gPeak-1/60*.02,e.gLoad);let E=e.onGround?1:e.gLoad,D=m-w-60*l,O=h+p+20*l;a.textAlign=`left`,a.textBaseline=`alphabetic`,a.font=u(16,700),a.fillStyle=d?oE:iE,a.fillText(`${E.toFixed(1)} G`,D,O),a.fillStyle=iE,a.font=u(11),a.fillText(`MAX ${this.gPeak.toFixed(1)}`,D,O+16*l);let k=e.afterburner>.05;a.fillStyle=k?aE:iE,a.fillText(`${Z(`hud.throttle`)} ${Math.round(e.throttle*100)}${k?` ${Z(`hud.afterburner`)}`:``}`,D,O+32*l),a.fillStyle=iE;let A=e.gearExtension>.99?Z(`hud.gearDown`):e.gearExtension<.01?``:Z(`hud.gearMoving`);A&&a.fillText(`${Z(`hud.gear`)} ${A}`,D,O+48*l);let j=m+f+w+60*l;this.heatArc(j-56*l,O+4*l,15*l,e.engineHeat,e.overheated,Z(`hud.engineHeat`),l,u),this.heatArc(j-12*l,O+4*l,15*l,r,i,Z(`hud.gunHeat`),l,u),a.shadowBlur=0}drawWeapons(e,t){let n=this.ctx,r=this.w,i=this.h,a=Math.max(.75,Math.min(1.25,Math.min(r,i)/720));n.save(),n.setTransform(this.dpr,0,0,this.dpr,0,0),n.strokeStyle=iE,n.fillStyle=iE,n.shadowColor=`rgba(70,255,150,.65)`,n.shadowBlur=6*a,n.lineWidth=1.6*a,n.font=`700 ${Math.round(12*a)}px "SF Mono", Menlo, Consolas, monospace`,n.textAlign=`center`,n.textBaseline=`alphabetic`;let o=Number.isFinite(e.gunRounds)?String(Math.max(0,Math.round(e.gunRounds))):`∞`,s=[`${Z(`hud.ammo`)} ${o}`];if(e.missilesMax>0&&s.push(`${Z(`hud.missiles`)} ${e.missiles}`),e.flaresMax>0&&s.push(`${Z(`hud.flares`)} ${e.flares}`),n.fillText(s.join(`   `),r/2,i-22*a),e.lockTarget&&!e.lockTarget.crashed){let o=this.project(e.lockTarget.body.pos,t,this.sa);if(o.ok&&o.x>-50&&o.x<r+50&&o.y>-50&&o.y<i+50){let t=24*a;n.strokeStyle=e.locked?oE:aE,n.fillStyle=n.strokeStyle,n.beginPath(),n.arc(o.x,o.y,t,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,e.lockProgress)),n.stroke(),e.locked&&(n.beginPath(),n.moveTo(o.x,o.y-t*1.35),n.lineTo(o.x+t*1.35,o.y),n.lineTo(o.x,o.y+t*1.35),n.lineTo(o.x-t*1.35,o.y),n.closePath(),n.stroke()),n.font=`700 ${Math.round(11*a)}px "SF Mono", Menlo, Consolas, monospace`,n.fillText(e.locked?Z(`hud.lock`):Z(`hud.locking`),o.x,o.y-t*1.6)}}n.restore()}drawApproach(e){let t=this.ctx,n=Math.max(.75,Math.min(1.25,Math.min(this.w,this.h)/720)),r=this.w/2,i=this.h/2+70*n,a=40*n,o=a/3,s=e=>Math.max(-a,Math.min(a,e));t.save(),t.setTransform(this.dpr,0,0,this.dpr,0,0),t.strokeStyle=aE,t.fillStyle=aE,t.lineWidth=1.6*n,t.globalAlpha=.45,t.strokeRect(r-a,i-a,a*2,a*2),t.globalAlpha=1,t.lineWidth=2.4*n,t.beginPath();let c=i+s(e.glideErrDeg*o);t.moveTo(r-a,c),t.lineTo(r+a,c);let l=r-s(e.lateralErrDeg*o);t.moveTo(l,i-a),t.lineTo(l,i+a),t.stroke(),t.font=`700 ${Math.round(11*n)}px "SF Mono", Menlo, Consolas, monospace`,t.textAlign=`center`,t.fillText(`${(e.distanceM/1e3).toFixed(1)} km`,r,i+a+14*n),t.restore()}tape(e,t,n,r,i,a,o,s,c,l,u,d){let f=this.ctx,p=n/2;f.save(),f.beginPath(),f.rect(e-70*u,t-p,140*u,n),f.clip(),f.font=d(10),f.textBaseline=`middle`,f.textAlign=s<0?`right`:`left`;let m=p/o,h=Math.max(0,Math.ceil((r-m)/i)*i);f.beginPath(),f.moveTo(e,t-p),f.lineTo(e,t+p);for(let n=h;n<=r+m;n+=i){let i=t-(n-r)*o,c=Math.round(n)%a===0,l=(c?10:5)*u;f.moveTo(e,i),f.lineTo(e+s*l,i),c&&Math.abs(i-t)>16*u&&f.fillText(String(Math.round(n)),e+s*14*u,i)}f.stroke(),f.restore();let g=58*u,_=20*u,v=s<0?e-8*u-g:e+8*u;f.beginPath(),s<0?(f.moveTo(v,t-_/2),f.lineTo(v+g,t-_/2),f.lineTo(e-2*u,t),f.lineTo(v+g,t+_/2),f.lineTo(v,t+_/2)):(f.moveTo(v+g,t-_/2),f.lineTo(v,t-_/2),f.lineTo(e+2*u,t),f.lineTo(v,t+_/2),f.lineTo(v+g,t+_/2)),f.closePath(),f.fillStyle=`rgba(0,24,10,.45)`,f.fill(),f.stroke(),f.fillStyle=iE,f.font=d(14,700),f.textAlign=`center`,f.textBaseline=`middle`,f.fillText(c,v+g/2+(s<0?-3:3)*u,t+1),f.font=d(9),f.fillText(l,v+g/2,t+_/2+9*u)}headingTape(e,t,n,r,i,a){let o=this.ctx,s=(r%360+360)%360,c=3*i,l=n/2;o.save(),o.beginPath(),o.rect(e-l,t-30*i,n,40*i),o.clip(),o.font=a(10),o.textAlign=`center`,o.textBaseline=`alphabetic`,o.beginPath();let u=l/c;for(let n=Math.ceil((s-u)/5)*5;n<=s+u;n+=5){let r=e+(n-s)*c,a=n%10==0;if(o.moveTo(r,t),o.lineTo(r,t-(a?8:4)*i),a){let e=(n%360+360)%360,a=e===0?`N`:e===90?`E`:e===180?`S`:e===270?`W`:String(e/10).padStart(2,`0`);o.fillText(a,r,t-12*i)}}o.stroke(),o.restore(),o.beginPath(),o.moveTo(e,t+2*i),o.lineTo(e-5*i,t+9*i),o.lineTo(e+5*i,t+9*i),o.closePath(),o.stroke(),o.font=a(11,700),o.textAlign=`center`,o.fillText(String(Math.round(s)%360).padStart(3,`0`),e,t+22*i)}heatArc(e,t,n,r,i,a,o,s){let c=this.ctx,l=Math.PI*.8,u=Math.PI*1.4,d=Math.min(1,Math.max(0,r)),f=i?oE:d>.8?aE:iE;c.globalAlpha=.35,c.beginPath(),c.arc(e,t,n,l,l+u),c.stroke(),c.globalAlpha=1,c.strokeStyle=f,c.lineWidth=3*o,c.beginPath(),c.arc(e,t,n,l,l+u*d),c.stroke(),c.lineWidth=1.6*o,c.strokeStyle=iE,c.fillStyle=f,c.font=s(9,700),c.textAlign=`center`,c.textBaseline=`middle`,c.fillText(String(Math.round(d*100)),e,t),c.fillStyle=iE,c.fillText(a,e,t+n+8*o)}setCrash(e,t){this.crash.style.opacity=String(e),this.set(this.crashText,t?`${Z(`hud.crash.${t}`)}<br><small>${Z(`hud.crash.respawn`)}</small>`:``)}},_E=new H,vE=new H,yE=new H,bE=new H;function xE(e,t){let n=document.createElement(`div`);return n.className=e,t.appendChild(n),n}var SE=class{root;reticle;pipper;boxes=[];wave;money;arrow;hitMarker;vignette;toast;kills;boss;bossName;bossTimer;bossBar;bossHull;bossEngines=[];bossBay;objective;flashEl;endScreen;parts={};hitT=0;hurtT=0;toastT=0;constructor(e){this.root=xE(`combat-hud`,e),this.vignette=xE(`ch-vignette`,this.root),this.reticle=xE(`ch-reticle`,this.root),this.pipper=xE(`ch-pipper`,this.root),this.hitMarker=xE(`ch-hit`,this.reticle),this.wave=xE(`ch-wave`,this.root),this.money=xE(`ch-money`,this.root),this.arrow=xE(`ch-arrow`,this.root),this.toast=xE(`ch-toast`,this.root),this.kills=xE(`ch-kills`,this.root),this.boss=xE(`ch-boss`,this.root),this.bossName=xE(`ch-boss-name`,this.boss),this.bossTimer=xE(`ch-boss-timer`,this.boss);let t=xE(`ch-boss-track`,this.boss);this.bossBar=xE(`ch-boss-progress`,t),xE(`ch-boss-goal`,t).textContent=`◆`;let n=xE(`ch-boss-row`,this.boss);this.bossHull=xE(`ch-boss-hull`,n);let r=xE(`ch-boss-engines`,n);for(let e=0;e<4;e++)this.bossEngines.push(xE(`ch-boss-eng`,r));this.bossBay=xE(`ch-boss-bay`,n),this.boss.style.display=`none`,this.objective=xE(`ch-objective`,this.root),this.objective.textContent=Z(`hud.boss.objective`),this.objective.style.display=`none`,this.flashEl=xE(`ch-flash`,e),this.endScreen=xE(`ch-end`,e);let i=xE(`ch-damage`,this.root);i.innerHTML=`<svg viewBox="0 0 100 110" width="86" height="95">
      <path data-part="wingLeft" d="M44 42 L6 58 L6 66 L44 60 Z"/>
      <path data-part="wingRight" d="M56 42 L94 58 L94 66 L56 60 Z"/>
      <path data-part="tail" d="M46 88 L28 98 L28 103 L50 99 L72 103 L72 98 L54 88 Z"/>
      <path data-part="fuselage" d="M50 14 C56 20 57 30 57 44 L56 92 L44 92 L43 44 C43 30 44 20 50 14 Z"/>
      <circle data-part="engine" cx="50" cy="28" r="5.5"/>
    </svg>`;for(let e of _6)this.parts[e]=i.querySelector(`[data-part="${e}"]`)}setVisible(e){this.root.style.display=e?``:`none`}bossFailed(){this.flashEl.classList.remove(`on`),this.flashEl.offsetWidth,this.flashEl.classList.add(`on`),this.endScreen.innerHTML=`<div class="ch-end-title">${Z(`boss.failed.title`)}</div><div class="ch-end-sub">${Z(`boss.failed.sub`)}</div>`,this.endScreen.classList.add(`on`)}hideEndScreen(){this.endScreen.classList.remove(`on`),this.flashEl.classList.remove(`on`)}message(e){this.toast.textContent=e,this.toastT=2.5}hitConfirmed(){this.hitT=.15}playerHurt(){this.hurtT=.35}boxAt(e){for(;this.boxes.length<=e;){let e=xE(`ch-box`,this.root),t=xE(`ch-box-label`,e),n=xE(`ch-box-bar`,xE(`ch-box-barwrap`,e));this.boxes.push({box:e,label:t,bar:n})}return this.boxes[e]}project(e,t,n,r){_E.copy(e).applyMatrix4(t.matrixWorldInverse);let i=_E.z<0;return _E.applyMatrix4(t.projectionMatrix),{x:(_E.x*.5+.5)*n,y:(-_E.y*.5+.5)*r,inFront:i,onScreen:i&&Math.abs(_E.x)<=1&&Math.abs(_E.y)<=1}}update(e,t,n,r,i,a,o){let s=window.innerWidth,c=window.innerHeight,l=n.spec.weapons.gun;_E.set(0,0,-l.convergenceM).applyQuaternion(n.body.quat).add(n.body.pos);let u=this.project(_E,t,s,c);this.reticle.style.display=u.onScreen?``:`none`,this.reticle.style.transform=`translate(${u.x}px, ${u.y}px)`;let d=null,f=1/0,p=0;for(let e of r){let r=e.aircraft;if(r.crashed)continue;let i=r.body.pos.distanceTo(n.body.pos);i<f&&(f=i,d=r);let a=this.project(r.body.pos,t,s,c);if(!a.onScreen)continue;let o=this.boxAt(p++);o.box.style.display=``,o.box.style.transform=`translate(${a.x}px, ${a.y}px)`,o.box.classList.toggle(`boss`,!!e.isBoss),o.label.textContent=`${Z(e.labelKey)} ${i<1e3?`${Math.round(i)} m`:`${(i/1e3).toFixed(1)} km`}`;let l=0;for(let e of _6)l+=r.damage.health(e);o.bar.textContent=`${Math.round(l/_6.length*100)}%`}for(let e=p;e<this.boxes.length;e++)this.boxes[e].box.style.display=`none`;if(this.arrow.style.display=`none`,this.pipper.style.display=`none`,d){let e=d,r=f,i=this.project(e.body.pos,t,s,c);if(!i.onScreen){this.arrow.style.display=``;let e=i.x-s/2,t=i.y-c/2;i.inFront||(e=-e,t=-t);let n=Math.atan2(t,e),r=s*.42,a=c*.4;this.arrow.style.transform=`translate(${s/2+Math.cos(n)*r}px, ${c/2+Math.sin(n)*a}px) rotate(${n}rad)`}if(r<1500){yE.subVectors(e.body.pos,n.body.pos),bE.subVectors(e.body.vel,n.body.vel);let i=r/l.muzzleVelocityMs;for(let e=0;e<3;e++)vE.copy(yE).addScaledVector(bE,i),vE.y+=.5*J.physics.gravity*i*i,i=vE.length()/l.muzzleVelocityMs;vE.add(n.body.pos);let a=this.project(vE,t,s,c);a.onScreen&&(this.pipper.style.display=``,this.pipper.style.transform=`translate(${a.x}px, ${a.y}px)`)}}let m=a.intermissionS>0?Z(`hud.nextWave`,{n:Math.ceil(a.intermissionS)}):a.wave>0?`${Z(`hud.wave`,{n:a.wave})} — ${Z(`hud.remaining`,{n:a.remaining})}`:``;this.wave.textContent!==m&&(this.wave.textContent=m);let h=Z(`hud.money`,{n:o});this.money.textContent!==h&&(this.money.textContent=h);for(let e of _6){let t=n.damage.health(e),r=t>.6?`#86ffb4`:t>.3?`#ffc861`:t>0?`#ff6b5b`:`#552222`,i=this.parts[e];i.getAttribute(`stroke`)!==r&&(i.setAttribute(`stroke`,r),i.setAttribute(`fill`,t>.6?`rgba(134,255,180,.12)`:r+`55`))}this.updateBoss(a,t,s,c);let g=`${Z(`combat.kills`)} ${i}`;this.kills.textContent!==g&&(this.kills.textContent=g),this.hitT=Math.max(0,this.hitT-e),this.hitMarker.style.opacity=this.hitT>0?`1`:`0`,this.hurtT=Math.max(0,this.hurtT-e),this.vignette.style.opacity=String(Math.min(1,this.hurtT*2.5)),this.toastT=Math.max(0,this.toastT-e),this.toast.style.opacity=String(Math.min(1,this.toastT*2))}updateBoss(e,t,n,r){let i=e.boss;if(!i){this.boss.style.display!==`none`&&(this.boss.style.display=`none`),this.objective.style.display=`none`;return}this.boss.style.display=``;let a=`${Z(i.nameKey)} — ${Z(`hud.boss.phase`,{n:i.phase,total:i.phaseCount})}`;this.bossName.textContent!==a&&(this.bossName.textContent=a);let o=Math.max(0,Math.ceil(i.timeLeftS)),s=`${Math.floor(o/60)}:${String(o%60).padStart(2,`0`)}`;this.bossTimer.textContent!==s&&(this.bossTimer.textContent=s),this.bossTimer.classList.toggle(`urgent`,i.timeLeftS<30),this.bossBar.style.width=`${Math.round(Math.min(1,Math.max(0,i.approach))*100)}%`,this.bossHull.textContent=`${Z(`hud.boss.hull`)} ${Math.round(i.hull*100)}%`,i.engines.forEach((e,t)=>{let n=this.bossEngines[t];n&&(n.className=`ch-boss-eng ${e<=0?`dead`:e<.5?`hurt`:``}`,n.title=`${Z(`hud.boss.engine`)} ${t+1}`)});let c=i.bayOpen?`${Z(`hud.boss.bayOpen`)} ${Math.round(i.bay*100)}%`:Z(`hud.boss.bayClosed`);this.bossBay.textContent!==c&&(this.bossBay.textContent=c),this.bossBay.classList.toggle(`open`,i.bayOpen);let l=this.project(i.objective,t,n,r);this.objective.style.display=l.onScreen?``:`none`,l.onScreen&&(this.objective.style.transform=`translate(${l.x}px, ${l.y}px)`)}},CE=class{root=document.createElement(`div`);cells=[];capture=null;focus=0;prevButtons=[];waitRelease=!1;raf=0;isOpen=!1;constructor(e){this.root.className=`bind-screen`,this.root.style.display=`none`,e.appendChild(this.root),window.addEventListener(`keydown`,e=>{this.isOpen&&(e.preventDefault(),e.stopImmediatePropagation(),this.capture?(e.code!==`Escape`&&this.capture.kind===`key`&&gb(this.capture.action,e.code),this.capture=null,this.render()):e.code===`Escape`?this.close():e.code===`ArrowDown`||e.code===`ArrowUp`?this.move(e.code===`ArrowDown`?2:-2):e.code===`ArrowLeft`||e.code===`ArrowRight`?this.move(e.code===`ArrowRight`?1:-1):e.code===`Enter`&&this.cells[this.focus]?.click())},!0)}open(){this.isOpen=!0,this.root.style.display=``,this.waitRelease=!0,this.render();let e=()=>{this.pollPad(),this.isOpen&&(this.raf=requestAnimationFrame(e))};this.raf=requestAnimationFrame(e)}close(){this.isOpen=!1,this.capture=null,this.root.style.display=`none`,cancelAnimationFrame(this.raf)}move(e){this.focus=Math.max(0,Math.min(this.cells.length-1,this.focus+e)),this.render()}render(){let e=lb.map(e=>{let t=this.capture?.action===e&&this.capture.kind===`key`?Z(`bind.press`):[...new Set(pb.keys[e].map(Sb))].join(` / `),n=ub.has(e)?Z(`bind.stick`):this.capture?.action===e&&this.capture.kind===`pad`?Z(`bind.press`):yb(pb.pad[e]);return`<div class="bind-row"><span>${Z(`bind.`+e)}</span>
        <button data-a="${e}" data-k="key">${t}</button>
        <button data-a="${e}" data-k="pad" ${ub.has(e)?`disabled`:``}>${n}</button></div>`}).join(``);this.root.innerHTML=`<div class="bind-panel">
      <h2>${Z(`bind.title`)}</h2>
      <div class="bind-row bind-head"><span></span><span>${Z(`bind.keyboard`)}</span><span>${Z(`bind.gamepad`)}</span></div>
      ${e}
      <div class="bind-foot"><button class="secondary" data-k="reset">${Z(`bind.reset`)}</button>
      <button class="start" data-k="close">${Z(`bind.close`)}</button></div>
      <p class="bind-hint">${Z(`bind.hint`)}</p></div>`,this.cells=[...this.root.querySelectorAll(`button`)],this.cells.forEach((e,t)=>{e.classList.toggle(`focus`,t===this.focus),e.addEventListener(`click`,()=>{this.focus=t;let n=e.dataset.k;if(n===`close`)return this.close();if(n===`reset`)return hb(),this.render();e.disabled||(this.capture={action:e.dataset.a,kind:n},this.waitRelease=!0,this.render())})})}pollPad(){let e=[...navigator.getGamepads?.()??[]].find(e=>e&&e.connected);if(!e)return;let t=e.buttons.map(e=>e.pressed);if(this.waitRelease){t.some(Boolean)||(this.waitRelease=!1),this.prevButtons=t;return}let n=e=>t[e]&&!this.prevButtons[e];if(this.prevButtons=t,this.capture){let e=t.findIndex((e,t)=>e&&t!==9);n(9)?(this.capture=null,this.render()):e>=0&&n(e)&&(this.capture.kind===`pad`&&_b(this.capture.action,e),this.capture=null,this.waitRelease=!0,this.render())}else n(13)?this.move(2):n(12)?this.move(-2):n(15)?this.move(1):n(14)?this.move(-1):n(0)?this.cells[this.focus]?.click():(n(1)||n(9))&&this.close()}},wE={runway:`<svg viewBox="0 0 32 32"><path d="M11 30 L14 2 M21 30 L18 2"/><path d="M16 26v-3M16 19v-3M16 12v-3M16 6v-2"/></svg>`,carrier:`<svg viewBox="0 0 32 32"><path d="M2 18h28l-4 7H7z"/><path d="M19 18v-6h4v6M10 15h6"/></svg>`,highBase:`<svg viewBox="0 0 32 32"><path d="M2 27 L12 9 L18 19 L22 13 L30 27 Z"/><path d="M10 13l2-4 2 4"/></svg>`,air:`<svg viewBox="0 0 32 32"><path d="M16 4l3 10 10 4-10 2-3 8-3-8-10-2 10-4z"/></svg>`},TE=class{spawns;onStart;onWorkshop;viewDistance;onViewDistance;controlsMenu;root;cards=[];selected;startBtn;restartBtn;workshopBtn;viewBtn;kicker;paused=!1;constructor(e,t,n,r,i,a=`medium`,o=()=>{}){this.spawns=t,this.onStart=r,this.onWorkshop=i,this.viewDistance=a,this.onViewDistance=o,this.root=document.createElement(`div`),this.root.className=`menu`,this.root.innerHTML=`
      <div class="menu-panel">
        <div class="brand">
          <div class="kicker"></div>
          <h1>${Z(`game.title`)}</h1>
          <div class="subtitle">${Z(`game.subtitle`)}</div>
        </div>
        <div class="section">${Z(`menu.chooseSpawn`)}</div>
        <div class="spawns"></div>
        <div class="buttons">
          <button class="start"></button>
          <button class="secondary restart">${Z(`menu.restart`)}</button>
          <button class="secondary to-workshop">${Z(`menu.workshop`)}</button>
          <button class="secondary view-dist"></button>
          <button class="secondary bind-open">${Z(`menu.bindings`)}</button>
        </div>
        <details class="controls">
          <summary>${Z(`menu.controls.title`)}</summary>
          <p>${Z(`menu.controls.keyboard`)}</p>
          <p>${Z(`menu.controls.gamepad`)}</p>
          <p>${Z(`menu.controls.touch`)}</p>
        </details>
      </div>
      <div class="menu-hint">${Z(`menu.pressStart`)}</div>`,e.appendChild(this.root),this.kicker=this.root.querySelector(`.kicker`);let s=this.root.querySelector(`.spawns`);t.forEach((e,t)=>{let n=document.createElement(`div`);n.className=`card`+(e.locked?` locked`:``),n.innerHTML=`<div class="icon">${wE[e.type]}</div>
        <div class="text">
          <div class="name">${Z(`spawn.${e.id}.name`)}</div>
          <div class="desc">${Z(`spawn.${e.id}.desc`)}</div>
        </div>
        ${e.locked?`<div class="lock" title="${Z(`menu.lockedHint`)}">${Z(`menu.locked`)}</div>`:`<div class="chev">›</div>`}`,n.addEventListener(`click`,()=>{e.locked||(this.selected===t&&this.confirm(!this.paused),this.select(t))}),s.appendChild(n),this.cards.push(n)}),this.startBtn=this.root.querySelector(`.start`),this.restartBtn=this.root.querySelector(`.restart`),this.workshopBtn=this.root.querySelector(`.to-workshop`),this.startBtn.addEventListener(`click`,()=>this.confirm(!this.paused)),this.restartBtn.addEventListener(`click`,()=>this.confirm(!0)),this.viewBtn=this.root.querySelector(`.view-dist`),this.viewBtn.addEventListener(`click`,()=>this.cycleViewDistance()),this.controlsMenu=new CE(this.root),this.root.querySelector(`.bind-open`).addEventListener(`click`,()=>this.controlsMenu.open()),this.renderViewDistance(),this.workshopBtn.addEventListener(`click`,()=>{this.hide(),this.onWorkshop()});let c=t.findIndex(e=>e.id===n&&!e.locked);this.selected=c>=0?c:t.findIndex(e=>!e.locked),this.select(this.selected),this.setPaused(!1)}refreshLocks(e){if(this.spawns.forEach((t,n)=>{let r=this.cards[n];r.classList.toggle(`locked`,t.locked);let i=r.querySelector(`.lock, .chev`),a=t.locked?e(t.id):null,o=t.locked?`<div class="lock">${Z(`menu.locked`)}</div>`:`<div class="chev">›</div>`;i.outerHTML!==o&&(i.outerHTML=o,i=r.querySelector(`.lock, .chev`));let s=r.querySelector(`.desc`);s.textContent=a?Z(a.key,a.params):Z(`spawn.${t.id}.desc`)}),this.spawns[this.selected]?.locked){let e=this.spawns.findIndex(e=>!e.locked);e>=0&&this.select(e)}}get visible(){return!this.root.classList.contains(`hidden`)}setPaused(e){this.paused=e,this.startBtn.textContent=Z(e?`menu.resume`:`menu.start`),this.kicker.textContent=Z(e?`menu.pausedKicker`:`menu.kicker`),this.restartBtn.style.display=e?``:`none`,this.workshopBtn.style.display=e?`none`:``,this.root.classList.toggle(`paused`,e)}show(e){this.setPaused(e),this.root.classList.remove(`hidden`)}hide(){this.root.classList.add(`hidden`)}cycleViewDistance(){let e=ht.indexOf(this.viewDistance);this.viewDistance=ht[(e+1)%ht.length],this.renderViewDistance(),this.onViewDistance(this.viewDistance)}renderViewDistance(){this.viewBtn.textContent=`${Z(`menu.viewDistance`)} : ${Z(`menu.viewDistance.${this.viewDistance}`)}`}select(e){this.selected=e,this.cards.forEach((t,n)=>t.classList.toggle(`selected`,n===e))}confirm(e){this.hide(),this.onStart(this.spawns[this.selected],e)}handleInput(e){if(this.controlsMenu.isOpen)return;let t=e.navY||e.navX;if(t!==0){let e=this.selected;for(let n=0;n<this.spawns.length&&(e=(e+t+this.spawns.length)%this.spawns.length,this.spawns[e].locked);n++);this.select(e)}e.gear&&this.cycleViewDistance(),e.confirm?this.confirm(!this.paused):e.menu&&this.paused&&this.confirm(!1)}},EE=class e{constructor(t,n,r,i,a=`div`){this.parent=t,this.object=n,this.property=r,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(a),this.domElement.classList.add(`lil-controller`),this.domElement.classList.add(i),this.$name=document.createElement(`div`),this.$name.classList.add(`lil-name`),e.nextNameID=e.nextNameID||0,this.$name.id=`lil-gui-name-${++e.nextNameID}`,this.$widget=document.createElement(`div`),this.$widget.classList.add(`lil-widget`),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener(`keydown`,e=>e.stopPropagation()),this.domElement.addEventListener(`keyup`,e=>e.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(r)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled||(this._disabled=e,this.domElement.classList.toggle(`lil-disabled`,e),this.$disable.toggleAttribute(`disabled`,e)),this}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},eD=class extends EE{constructor(e,t,n){super(e,t,n,`lil-boolean`,`label`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`checkbox`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener(`change`,()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function tD(e){let t,n;return(t=e.match(/(#|0x)?([a-f0-9]{6})/i))?n=t[2]:(t=e.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?n=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=e.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(n=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),n?`#`+n:!1}var nD={isPrimitive:!0,match:e=>typeof e==`string`,fromHexString:tD,toHexString:tD},rD={isPrimitive:!0,match:e=>typeof e==`number`,fromHexString:e=>parseInt(e.substring(1),16),toHexString:e=>`#`+e.toString(16).padStart(6,0)},iD=[nD,rD,{isPrimitive:!1,match:e=>Array.isArray(e)||ArrayBuffer.isView(e),fromHexString(e,t,n=1){let r=rD.fromHexString(e);t[0]=(r>>16&255)/255*n,t[1]=(r>>8&255)/255*n,t[2]=(r&255)/255*n},toHexString([e,t,n],r=1){r=255/r;let i=e*r<<16^t*r<<8^n*r;return rD.toHexString(i)}},{isPrimitive:!1,match:e=>Object(e)===e,fromHexString(e,t,n=1){let r=rD.fromHexString(e);t.r=(r>>16&255)/255*n,t.g=(r>>8&255)/255*n,t.b=(r&255)/255*n},toHexString({r:e,g:t,b:n},r=1){r=255/r;let i=e*r<<16^t*r<<8^n*r;return rD.toHexString(i)}}];function aD(e){return iD.find(t=>t.match(e))}var oD=class extends EE{constructor(e,t,n,r){super(e,t,n,`lil-color`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`color`),this.$input.setAttribute(`tabindex`,-1),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$text=document.createElement(`input`),this.$text.setAttribute(`type`,`text`),this.$text.setAttribute(`spellcheck`,`false`),this.$text.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=aD(this.initialValue),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener(`input`,()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$text.addEventListener(`input`,()=>{let e=tD(this.$text.value);e&&this._setValueFromHexString(e)}),this.$text.addEventListener(`focus`,()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener(`blur`,()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},sD=class extends EE{constructor(e,t,n){super(e,t,n,`lil-function`),this.$button=document.createElement(`button`),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener(`click`,e=>{e.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$disable=this.$button}},cD=class extends EE{constructor(e,t,n,r,i,a){super(e,t,n,`lil-number`),this._initInput(),this.min(r),this.max(i);let o=a!==void 0;this.step(o?a:this._getImplicitStep(),o),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+`%`}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),window.matchMedia(`(pointer: coarse)`).matches&&(this.$input.setAttribute(`type`,`number`),this.$input.setAttribute(`step`,`any`)),this.$widget.appendChild(this.$input),this.$disable=this.$input;let e=()=>{let e=parseFloat(this.$input.value);isNaN(e)||(this._stepExplicit&&(e=this._snap(e)),this.setValue(this._clamp(e)))},t=e=>{let t=parseFloat(this.$input.value);isNaN(t)||(this._snapClampSetValue(t+e),this.$input.value=this.getValue())},n=e=>{e.key===`Enter`&&this.$input.blur(),e.code===`ArrowUp`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e))),e.code===`ArrowDown`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e)*-1))},r=e=>{this._inputFocused&&(e.preventDefault(),t(this._step*this._normalizeMouseWheel(e)))},i=!1,a,o,s,c,l,u=e=>{a=e.clientX,o=s=e.clientY,i=!0,c=this.getValue(),l=0,window.addEventListener(`mousemove`,d),window.addEventListener(`mouseup`,f)},d=e=>{if(i){let t=e.clientX-a,n=e.clientY-o;Math.abs(n)>5?(e.preventDefault(),this.$input.blur(),i=!1,this._setDraggingStyle(!0,`vertical`)):Math.abs(t)>5&&f()}if(!i){let t=e.clientY-s;l-=t*this._step*this._arrowKeyMultiplier(e),c+l>this._max?l=this._max-c:c+l<this._min&&(l=this._min-c),this._snapClampSetValue(c+l)}s=e.clientY},f=()=>{this._setDraggingStyle(!1,`vertical`),this._callOnFinishChange(),window.removeEventListener(`mousemove`,d),window.removeEventListener(`mouseup`,f)};this.$input.addEventListener(`input`,e),this.$input.addEventListener(`keydown`,n),this.$input.addEventListener(`wheel`,r,{passive:!1}),this.$input.addEventListener(`mousedown`,u),this.$input.addEventListener(`focus`,()=>{this._inputFocused=!0}),this.$input.addEventListener(`blur`,()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement(`div`),this.$slider.classList.add(`lil-slider`),this.$fill=document.createElement(`div`),this.$fill.classList.add(`lil-fill`),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add(`lil-has-slider`);let e=(e,t,n,r,i)=>(e-t)/(n-t)*(i-r)+r,t=t=>{let n=this.$slider.getBoundingClientRect(),r=e(t,n.left,n.right,this._min,this._max);this._snapClampSetValue(r)},n=e=>{this._setDraggingStyle(!0),t(e.clientX),window.addEventListener(`mousemove`,r),window.addEventListener(`mouseup`,i)},r=e=>{t(e.clientX)},i=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`mousemove`,r),window.removeEventListener(`mouseup`,i)},a=!1,o,s,c=e=>{e.preventDefault(),this._setDraggingStyle(!0),t(e.touches[0].clientX),a=!1},l=e=>{e.touches.length>1||(this._hasScrollBar?(o=e.touches[0].clientX,s=e.touches[0].clientY,a=!0):c(e),window.addEventListener(`touchmove`,u,{passive:!1}),window.addEventListener(`touchend`,d))},u=e=>{if(a){let t=e.touches[0].clientX-o,n=e.touches[0].clientY-s;Math.abs(t)>Math.abs(n)?c(e):(window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d))}else e.preventDefault(),t(e.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d)},f=this._callOnFinishChange.bind(this),p;this.$slider.addEventListener(`mousedown`,n),this.$slider.addEventListener(`touchstart`,l,{passive:!1}),this.$slider.addEventListener(`wheel`,e=>{if(Math.abs(e.deltaX)<Math.abs(e.deltaY)&&this._hasScrollBar)return;e.preventDefault();let t=this._normalizeMouseWheel(e)*this._step;this._snapClampSetValue(this.getValue()+t),this.$input.value=this.getValue(),clearTimeout(p),p=setTimeout(f,400)},{passive:!1})}_setDraggingStyle(e,t=`horizontal`){this.$slider&&this.$slider.classList.toggle(`lil-active`,e),document.body.classList.toggle(`lil-dragging`,e),document.body.classList.toggle(`lil-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15))}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},lD=class extends EE{constructor(e,t,n,r){super(e,t,n,`lil-option`),this.$select=document.createElement(`select`),this.$select.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$select.addEventListener(`change`,()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener(`focus`,()=>{this.$display.classList.add(`lil-focus`)}),this.$select.addEventListener(`blur`,()=>{this.$display.classList.remove(`lil-focus`)}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(r)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(e=>{let t=document.createElement(`option`);t.textContent=e,this.$select.appendChild(t)}),this.updateDisplay(),this}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}},uD=class extends EE{constructor(e,t,n){super(e,t,n,`lil-string`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`spellcheck`,`false`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$input.addEventListener(`input`,()=>{this.setValue(this.$input.value)}),this.$input.addEventListener(`keydown`,e=>{e.code===`Enter`&&this.$input.blur()}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},dD=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "▸";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;function fD(e){let t=document.createElement(`style`);t.innerHTML=e;let n=document.querySelector(`head link[rel=stylesheet], head style`);n?document.head.insertBefore(t,n):document.head.appendChild(t)}var pD=!1,mD=class e{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:i=`Controls`,closeFolders:a=!1,injectStyles:o=!0,touchStyles:s=!0}={}){this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement(`div`),this.domElement.classList.add(`lil-gui`),this.$title=document.createElement(`button`),this.$title.classList.add(`lil-title`),this.$title.setAttribute(`aria-expanded`,!0),this.$title.addEventListener(`click`,()=>this.openAnimated(this._closed)),this.$title.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$children=document.createElement(`div`),this.$children.classList.add(`lil-children`),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(i),this.parent?(this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement)):(this.domElement.classList.add(`lil-root`),s&&this.domElement.classList.add(`lil-allow-touch-styles`),!pD&&o&&(fD(dD),pD=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add(`lil-auto-place`,`autoPlace`),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty(`--width`,r+`px`),this._closeFolders=a)}add(e,t,n,r,i){if(Object(n)===n)return new lD(this,e,t,n);let a=e[t];switch(typeof a){case`number`:return new cD(this,e,t,n,r,i);case`boolean`:return new eD(this,e,t);case`string`:return new uD(this,e,t);case`function`:return new sD(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,a)}addColor(e,t,n=1){return new oD(this,e,t,n)}addFolder(t){let n=new e({parent:this,title:t});return this.root._closeFolders&&n.close(),n}load(e,t=!0){return e.controllers&&this.controllers.forEach(t=>{t instanceof sD||t._name in e.controllers&&t.load(e.controllers[t._name])}),t&&e.folders&&this.folders.forEach(t=>{t._title in e.folders&&t.load(e.folders[t._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(e=>{if(!(e instanceof sD)){if(e._name in t.controllers)throw Error(`Cannot save GUI with duplicate property "${e._name}"`);t.controllers[e._name]=e.save()}}),e&&this.folders.forEach(e=>{if(e._title in t.folders)throw Error(`Cannot save GUI with duplicate folder "${e._title}"`);t.folders[e._title]=e.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),this.domElement.classList.toggle(`lil-closed`,this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+`px`,this.domElement.classList.add(`lil-transition`);let n=e=>{e.target===this.$children&&(this.$children.style.height=``,this.domElement.classList.remove(`lil-transition`),this.$children.removeEventListener(`transitionend`,n))};this.$children.addEventListener(`transitionend`,n);let r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle(`lil-closed`,!e),requestAnimationFrame(()=>{this.$children.style.height=r+`px`})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(e=>e.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}},hD={"assists.stability":[0,1,.01],"assists.pitchHold":[0,1,.01],"assists.turnCoordination":[0,1,.01],"assists.boundsReturn":[0,1,.01],"assists.aoaLimiter":[0,1,1],"assists.gLimit":[2,15,.1],"camera.rollFollow":[0,1,.01],"engine.cruiseThrottle":[0,1,.01],"engine.groundThrottle":[0,1,.01],"controls.stickExpo":[0,1,.01],"controls.stickDeadZone":[0,.4,.01],"controls.triggerDeadZone":[0,.4,.01],"aero.oswald":[.3,1,.01]},gD=new Set([`physics.stepHz`]);function _D(e){return JSON.parse(JSON.stringify(e))}function vD(e){if(e===0)return[-1,1,.01];let t=Math.abs(e)*3;return[e>0?0:-t,e>0?t:0,10**(Math.floor(Math.log10(Math.abs(e)))-2)]}function yD(e,t,n){for(let[r,i]of Object.entries(t)){let a=n?`${n}.${r}`:r;if(!gD.has(a)){if(typeof i==`number`){let[n,o,s]=hD[a]??vD(i);e.add(t,r,n,o,s??.01)}else i&&typeof i==`object`&&!Array.isArray(i)&&!(`isVector3`in i)&&yD(e.addFolder(r).close(),i,a)}}}var bD=class{aircraft;gui;readout;visible=!1;acc=0;defaults=_D(J);combatDefaults=_D(X);specDefaults;constructor(e,t){this.aircraft=e,this.specDefaults=_D(e.spec.physics),this.gui=new mD({title:Z(`debug.title`),width:320});let n={copy:()=>{let t=JSON.stringify({flightTuning:J,combatTuning:X,aircraftPhysics:e.spec.physics},null,2);navigator.clipboard?.writeText(t).then(()=>r.name(Z(`debug.copied`))),console.info(t)},reset:()=>{Object.assign(J,_D(this.defaults)),Object.assign(X,_D(this.combatDefaults)),Object.assign(e.spec.physics,_D(this.specDefaults)),this.gui.destroy(),this.gui=new mD({title:Z(`debug.title`),width:320}),this.build(n),this.gui.show(this.visible),e.applySpec()},respawn:t},r=this.build(n);this.gui.show(!1),this.readout=document.createElement(`div`),this.readout.className=`debug-readout`,this.readout.style.display=`none`,document.body.appendChild(this.readout)}build(e){let t=this.gui.add(e,`copy`).name(Z(`debug.copy`));this.gui.add(e,`reset`).name(Z(`debug.reset`)),this.gui.add(e,`respawn`).name(Z(`debug.respawn`)),yD(this.gui,J,``),yD(this.gui.addFolder(`combat`).close(),X,`combat`);let n=this.gui.addFolder(`aircraft (JSON)`).close(),r=this.aircraft.spec.physics;n.add(r,`massEmptyKg`,500,2e4,10).onChange(()=>this.aircraft.applySpec()),n.add(r,`wingAreaM2`,5,80,.1),n.add(r,`wingSpanM`,4,30,.1),n.add(r,`maxThrustN`,0,15e4,100);let i=n.addFolder(`inertia`);for(let e of[`pitch`,`yaw`,`roll`])i.add(r.inertia,e,500,6e4,10).onChange(()=>this.aircraft.applySpec());return t}toggle(){this.visible=!this.visible,this.gui.show(this.visible),this.readout.style.display=this.visible?``:`none`}update(e){if(!this.visible||(this.acc+=e,this.acc<.1))return;this.acc=0;let t=this.aircraft.tel,n=(e,t=0)=>e.toFixed(t).padStart(7);this.readout.textContent=`speed     ${n(t.speed*3.6)} km/h  (${n(t.speed,1)} m/s)
altitude  ${n(t.altitude)} m    agl ${n(t.agl)} m
AoA       ${n(t.alpha/Y,1)} °    stall ${n(t.stall,2)}
sideslip  ${n(t.beta/Y,1)} °
roll rate ${n(t.rollRate/Y)} °/s
pitch rt  ${n(t.pitchRate/Y)} °/s
bank      ${n(t.bank/Y)} °    pitch ${n(t.pitch/Y)} °
G load    ${n(t.gLoad,2)}
thrust    ${n(t.thrustN/1e3,1)} kN   throttle ${n(t.throttle*100)} %
drag      ${n(t.dragN/1e3,1)} kN
lift      ${n(t.liftN/1e3,1)} kN
on ground ${t.onGround?`yes`:`no`}   gear ${n(t.gearExtension,2)}`}},xD=!1,SD={gameplayStart(){xD||=!0},gameplayStop(){xD&&=!1}},CD=new H,wD=new H,TD=new H,ED=new H,eO=new H;function tO(e,t,n,r,i){CD.subVectors(t,e),wD.subVectors(r,n),TD.subVectors(e,n);let a=CD.dot(CD),o=wD.dot(wD),s=wD.dot(TD),c=0,l=0,u=1e-9;if(a<=u&&o<=u)c=l=0;else if(a<=u)c=0,l=Math.min(1,Math.max(0,s/o));else{let e=CD.dot(TD);if(o<=u)l=0,c=Math.min(1,Math.max(0,-e/a));else{let t=CD.dot(wD),n=a*o-t*t;c=n===0?0:Math.min(1,Math.max(0,(t*s-e*o)/n)),(l=(t*c+s)/o)<0?(l=0,c=Math.min(1,Math.max(0,-e/a))):l>1&&(l=1,c=Math.min(1,Math.max(0,(t-e)/a)))}}return ED.copy(e).addScaledVector(CD,c),eO.copy(n).addScaledVector(wD,l),i.dist2=ED.distanceToSquared(eO),i.s=c,i}var nO=new H,rO=new H;function iO(e,t,n){nO.subVectors(n,t),rO.subVectors(e,t);let r=nO.lengthSq(),i=r>0?Math.min(1,Math.max(0,rO.dot(nO)/r)):0;return rO.addScaledVector(nO,-i).lengthSq()}var aO=new H,oO=new H,sO=new H,cO=new H,lO=new H,uO=new lo,dO=new lo,fO={dist2:0,s:0},pO=new H,mO=class{pool=[];constructor(e=600){for(let t=0;t<e;t++)this.pool.push({active:!1,pos:new H,prev:new H,vel:new H,life:0,damage:0,owner:null,color:new U})}spawn(e,t,n,r,i,a){let o=this.pool.find(e=>!e.active);o&&(o.active=!0,o.pos.copy(e),o.prev.copy(e),o.vel.copy(t),o.life=n,o.damage=r,o.owner=i,o.color.copy(a))}clear(){for(let e of this.pool)e.active=!1}step(e,t,n,r){let i=J.physics.gravity;for(let a of this.pool){if(!a.active)continue;if(a.prev.copy(a.pos),a.vel.y-=i*e,a.pos.addScaledVector(a.vel,e),a.life-=e,a.life<=0){a.active=!1;continue}let o=null;for(let e of t){if(e===a.owner||e.crashed)continue;oO.subVectors(a.prev,e.prevPos),sO.subVectors(a.pos,e.body.pos);let t=e.spec.physics.boundRadiusM;if(iO(aO,oO,sO)>t*t)continue;uO.copy(e.prevQuat).invert(),dO.copy(e.body.quat).invert(),oO.applyQuaternion(uO),sO.applyQuaternion(dO);let n=e.spec.physics.hitZones;for(let t=0;t<n.length;t++){let r=n[t];cO.set(r.a[0],r.a[1],r.a[2]),lO.set(r.b[0],r.b[1],r.b[2]),tO(oO,sO,cO,lO,fO),fO.dist2<=r.r*r.r&&(!o||fO.s<o.s)&&(o={t:e,part:r.part,zoneIndex:t,s:fO.s})}}if(o){pO.lerpVectors(a.prev,a.pos,o.s),n({target:o.t,part:o.part,zoneIndex:o.zoneIndex,point:pO,bullet:a}),a.active=!1;continue}let s=dt(a.pos.x,a.pos.z);a.pos.y<s.height&&(a.pos.y=s.height,r(a.pos,s.surface),a.active=!1)}}},hO=new H,gO=new H,_O=new H,vO=new H,yO=new H,bO=new lo,xO=class{aircraft;cooldown=0;nextMount=0;color;muzzlePool=[];firedAt=[];firing=!1;heat=0;overheated=!1;rounds=1/0;aimDir=null;constructor(e){this.aircraft=e,this.color=new U(e.spec.weapons.gun.tracerColor),this.reload()}get roundsMax(){return this.aircraft.spec.weapons.gun.ammo??1/0}reload(){this.rounds=this.roundsMax}reset(){this.cooldown=0,this.firing=!1,this.heat=0,this.overheated=!1,this.firedAt.length=0}dispersionDeg(){let e=this.aircraft,t=e.spec.weapons.gun.dispersionDeg,n=e.spec.pilot;if(!n)return t;let r=X.gunHeat,i=Math.max(0,Math.abs(e.tel.gLoad)-r.aimPenaltyStartG),a=1-Math.min(1,Math.max(0,n.aimStability));return t*(1+r.aimPenaltyPerG*i*a)}update(e,t,n){this.firedAt.length=0;let r=this.aircraft,i=r.spec.weapons.gun,a=X.gunHeat,o=i.heatPerShot??0,s=t&&!r.crashed;if(o>0){let t=(i.coolPerS??0)*(s&&!this.overheated?1:a.idleCoolFactor);this.heat=Math.max(0,this.heat-t*e),this.overheated&&this.heat<a.recoverBelow&&(this.overheated=!1)}else this.heat=0,this.overheated=!1;if(this.firing=s&&!this.overheated&&this.rounds>0,this.cooldown-=e,!this.firing){this.cooldown=Math.max(this.cooldown,0);return}let c=1/(i.rateHz*i.mounts.length),l=this.dispersionDeg()*Y;for(;this.cooldown<=0;){if(this.overheated||this.rounds<=0){this.cooldown=0;break}this.rounds--,this.cooldown+=c;let e=i.mounts[this.nextMount++%i.mounts.length];hO.set(e[0],e[1],e[2]),this.aimDir?gO.copy(this.aimDir).applyQuaternion(bO.copy(r.body.quat).invert()).normalize():gO.set(0,0,-i.convergenceM).sub(hO).normalize(),_O.set(1,0,0).cross(gO),_O.lengthSq()<1e-6&&_O.set(0,1,0).cross(gO),_O.normalize(),vO.crossVectors(gO,_O);let t=Math.sqrt(Math.random())*l,a=Math.random()*Math.PI*2;gO.addScaledVector(_O,Math.cos(a)*Math.tan(t)).addScaledVector(vO,Math.sin(a)*Math.tan(t)).normalize(),gO.applyQuaternion(r.body.quat);let s=this.firedAt.length;s>=this.muzzlePool.length&&this.muzzlePool.push(new H);let u=this.muzzlePool[s];u.copy(hO).applyQuaternion(r.body.quat).add(r.body.pos),yO.copy(r.body.vel).addScaledVector(gO,i.muzzleVelocityMs),n.spawn(u,yO,i.lifeS,i.damage,r,this.color),this.firedAt.push(u),o>0&&(this.heat+=o,this.heat>=1&&(this.heat=1,this.overheated=!0,this.firing=!1))}}},SO={maxSimultaneous:4,waves:[{count:1,level:-3,reward:110,bonus:60,intermissionS:8},{count:2,level:-2.6,reward:110,bonus:100,intermissionS:8},{count:2,level:-2.2,reward:120,bonus:150,intermissionS:8},{count:3,level:-1.8,reward:130,bonus:200,intermissionS:9},{count:2,level:-1.4,reward:150,bonus:260,intermissionS:9},{count:3,level:-1,reward:160,bonus:320,intermissionS:9},{count:3,level:-.6,reward:170,bonus:380,intermissionS:9}],formula:{count:{base:1,perWave:.3,max:8},level:{base:-2.8,perWave:.35},reward:{base:110,growthPerWave:.12},bonus:{base:0,perWave:60},intermissionS:10},scaling:{_doc:`Levels above levelCap behave like levelCap (difficulty stops growing around wave 13).`,levelCap:1.8,thrustPerLevel:.05,durabilityPerLevel:.08,gunDamagePerLevel:.05,afterburnerFromLevel:1,afterburnerPerLevel:.12,afterburnerMaxFraction:.25},skill:{_doc:`aim noise = max(min, ai.aimNoiseDeg * exp(-decay * level)); [first wave, cap] ranges are interpolated`,aimNoiseMinDeg:.75,aimNoiseDecayPerLevel:.3,reactionMinS:.4,reactionDecayPerLevel:.2,gainBoostMax:.25,evadeChance:[.25,.6],evadePull:[.45,.75],burstS:[.6,1.2],pauseS:[1.8,1],attackCooldownS:[8,4],practiceChance:[.6,.3]},rookie:{_doc:`Extra reductions for negative levels (first waves): multiplier = max(min, 1 + perLevel * level)`,thrustPerLevel:.14,durabilityPerLevel:.22,gunDamagePerLevel:.2,minMultiplier:.3},boss:{_doc:"M6: boss waves = firstWave, then every `every` waves; bossIncoming is sent warningS before the wave starts.",firstWave:5,every:4,warningS:6},tokens:{_doc:`Max drones attacking at once: 1, 2 from this wave`,secondAttackerFromWave:8}},CO=(e,t,n)=>e<t?t:e>n?n:e,wO=e=>CO(e,-1,1),TO=e=>Math.atan2(Math.sin(e),Math.cos(e)),EO=(e,t)=>e+Math.random()*(t-e),ek=new H,tk=new H,nk=new H,rk=new lo,ik=new H,ak=new H,ok=new H,sk=new H,ck=new H,lk=new H,uk=new H(0,1,0),dk=new H,fk=new H,pk=new H,mk=new H,hk=new H,gk=new H,_k=class{max;holders=new Map;constructor(e=1){this.max=e}tryAcquire(e,t){if(this.holders.has(e))return!0;for(let[e,t]of this.holders)t.crashed&&this.holders.delete(e);return this.holders.size>=this.max?!1:(this.holders.set(e,t),!0)}release(e){this.holders.delete(e)}clear(){this.holders.clear()}},vk=new H,yk=new H,bk=new H,xk=class{self;input={pitch:0,roll:0,yaw:0,throttleUp:0,brake:0,fire:0,missile:0,flare:0};state=`reposition`;arsenal=null;skill;engaged=!0;incomingT=0;stateT=0;stateAge=0;attackCooldown=0;evadeCooldown=0;evadeDir=1;threatT=0;behindT=0;noiseT=0;burstT=0;pauseT=0;holdFire=!1;floorT=0;floorY=0;prevAim=new H;hasPrevAim=!1;iPitch=0;iYaw=0;prevAimAge=0;lastDt=1/120;noise=new H;noiseGoal=new H;practicePoint=new H;breakPoint=new H;avoidDir=new H;baseThrustN;altOffsetM;orbitRadiusM;orbitDir;peers;guns;tokens;escort;constructor(e,t={}){this.self=e;let n=X.ai;this.skill={aimNoiseDeg:n.aimNoiseDeg,reactionS:n.reactionS,gainScale:1,evadeChance:.5,evadePull:.6,burstS:n.burstS,pauseS:n.pauseS,attackCooldownS:n.attackCooldownS,practiceChance:.4,...t.skill},this.peers=t.peers??[],this.guns=t.guns??null,this.tokens=t.tokens??null,this.escort=t.escort??null,this.engaged=!this.escort,this.orbitDir=t.offsetSide&&t.offsetSide<0?-1:1,this.altOffsetM=EO(n.orbitAltMinM,n.orbitAltMaxM),this.orbitRadiusM=n.orbitRadiusM*EO(.85,1.2),this.attackCooldown=EO(0,2),this.baseThrustN=e.spec.physics.maxThrustN}engage(){this.engaged=!0}reset(){this.setState(`reposition`,0),this.threatT=0,this.noiseT=0,this.holdFire=!1}update(e,t){let n=X.ai,r=this.self,i=r.tel,a=this.input;if(a.fire=0,a.brake=0,a.yaw=0,a.missile=0,a.flare=0,r.crashed){this.tokens?.release(this);return}this.lastDt=e,r.spec.physics.maxThrustN=this.baseThrustN,this.arsenal?.status.incoming?(this.incomingT+=e,this.incomingT>X.missiles.droneFlareReactionS*(.5+this.skill.reactionS)&&(a.flare=1)):this.incomingT=0,this.stateT-=e,this.stateAge+=e,this.attackCooldown-=e,this.evadeCooldown-=e,ik.set(0,0,-1).applyQuaternion(r.body.quat),this.updateFloor(e);let o=r.body.pos.y,s=i.verticalSpeed,c=s<-1?(o-this.floorY)/-s:1/0;if(this.state===`recover`?o>this.floorY+n.recoverExitM&&s>-2&&this.setState(`reposition`,0):(o<this.floorY||c<n.diveWarnS)&&this.setState(`recover`,0),this.state===`recover`){this.flyRecover();return}if(this.checkPeerCollision(t)){this.steerTo(ek.copy(r.body.pos).addScaledVector(this.avoidDir,600),1),a.throttleUp=1;return}if(this.state===`avoid`&&this.setState(`reposition`,0),!this.engaged&&this.updateEscort(t))return;if(!t||t.crashed){this.tokens?.release(this),ik.setY(0),ik.lengthSq()<1e-4&&ik.set(0,0,-1),this.flyLevel(ek.copy(r.body.pos).addScaledVector(ik.normalize(),2e3).setY(Math.max(o,this.floorY+400)),n.orbitBankDeg*Y),a.throttleUp=.6;return}tk.subVectors(t.body.pos,r.body.pos);let l=tk.length();ak.set(0,0,-1).applyQuaternion(t.body.quat);let u=ak.dot(tk)/Math.max(l,1);switch(this.updateThreat(e,l),this.selectState(e,t,l,u),this.rubberBand(l),this.state){case`evade`:this.flyEvade();return;case`breakaway`:this.steerTo(this.clampAim(ek.copy(this.breakPoint)),n.breakPull),a.throttleUp=1;return;case`practice`:this.flyLevel(this.clampAim(ek.copy(this.practicePoint)),n.practiceBankDeg*Y),a.throttleUp=.55;return;case`attack`:this.flyAttack(e,t,l);return;default:this.flyOrbit(t)}}rubberBand(e){let t=X.ai;if(this.state!==`attack`&&this.state!==`reposition`)return;let n=this.state===`attack`?t.catchUpFromM:t.catchUpRepositionFromM,r=CO((e-n)/Math.max(1,t.catchUpFullM-n),0,1);this.self.spec.physics.maxThrustN=this.baseThrustN*(1+t.catchUpThrust*r)}setState(e,t){this.state===`attack`&&e!==`attack`&&(this.tokens?.release(this),this.attackCooldown=this.skill.attackCooldownS*EO(.8,1.3)),this.state=e,this.stateT=t,this.stateAge=0,this.behindT=0}updateThreat(e,t){let n=X.ai;if(this.state===`evade`||this.state===`practice`)return;let r=-ik.dot(tk)/Math.max(t,1),i=-ak.dot(tk)/Math.max(t,1),a=t<n.threatRangeM&&i>Math.cos(n.threatConeDeg*Y)&&r>.3;this.threatT=a?this.threatT+e:0,this.threatT<this.skill.reactionS||this.evadeCooldown>0||(this.threatT=0,this.evadeCooldown=n.evadeCooldownS*EO(.8,1.3),Math.random()>this.skill.evadeChance||(this.evadeDir=Math.random()<.5?-1:1,this.setState(`evade`,n.evadeS*EO(.8,1.2))))}selectState(e,t,n,r){let i=X.ai;switch(this.state){case`evade`:case`breakaway`:case`practice`:this.stateT<=0&&this.setState(`reposition`,0);return;case`attack`:{r>.5&&n<i.fireRangeM*1.2&&(this.behindT+=e);let a=n<i.passDistanceM||n<i.fireRangeM&&ik.dot(tk)<0;(this.behindT>i.maxBehindS||this.stateAge>i.attackMaxS||a)&&this.startBreakaway(t);return}default:if(this.attackCooldown<=0&&this.stateAge>1&&n<i.attackStartMaxM&&(!this.tokens||this.tokens.tryAcquire(this,this.self))){this.setState(`attack`,0);return}this.stateAge>i.practiceCheckS&&n<i.attackStartMaxM&&Math.random()<this.skill.practiceChance*e/i.practiceCheckS&&this.startPractice(t)}}startBreakaway(e){let t=X.ai,n=this.self;ok.subVectors(n.body.pos,e.body.pos).setY(0),ok.lengthSq()<1&&ok.copy(ik).setY(0),ok.normalize();let r=Math.sign(n.tel.bank)||this.orbitDir;ok.applyAxisAngle(uk,-r*50*Y),this.breakPoint.copy(n.body.pos).addScaledVector(ok,3e3),this.breakPoint.y=n.body.pos.y+t.breakClimbM,this.setState(`breakaway`,t.breakawayS*EO(.85,1.25))}startPractice(e){let t=X.ai,n=this.self;sk.copy(e.body.vel).setY(0),sk.lengthSq()<1&&sk.set(0,0,-1).applyQuaternion(e.body.quat).setY(0),sk.normalize(),lk.copy(e.body.pos).addScaledVector(sk,t.practiceAheadM),sk.cross(uk);let r=sk.dot(ok.subVectors(n.body.pos,e.body.pos))>0;this.practicePoint.copy(lk).addScaledVector(sk,r?-3e3:3e3),this.practicePoint.y=e.body.pos.y+this.altOffsetM*.5,this.setState(`practice`,t.practiceS*EO(.8,1.3))}flyOrbit(e){let t=X.ai,n=this.self;sk.copy(e.body.vel).setY(0),lk.copy(e.body.pos).addScaledVector(sk,t.orbitLeadS),ok.subVectors(n.body.pos,lk).setY(0),ok.lengthSq()<1&&ok.set(1,0,0);let r=Math.atan2(ok.z,ok.x)+this.orbitDir*t.orbitStepRad;ek.set(lk.x+Math.cos(r)*this.orbitRadiusM,e.body.pos.y+this.altOffsetM,lk.z+Math.sin(r)*this.orbitRadiusM),this.applySeparation(ek),this.clampAim(ek),this.flyLevel(ek,t.orbitBankDeg*Y);let i=ek.distanceTo(n.body.pos);this.input.throttleUp=i>1500?1:i>600?.75:.5}flyAttack(e,t,n){let r=X.ai,i=this.self,a=this.input;if(n>r.interceptM){ck.subVectors(t.body.vel,i.body.vel);let e=Math.max(50,-ck.dot(tk)/Math.max(n,1));ek.copy(t.body.pos).addScaledVector(t.body.vel,Math.min(r.interceptLeadMaxS,n/e)),this.applySeparation(ek),this.flyLevel(this.clampAim(ek),r.interceptBankDeg*Y),a.throttleUp=1;return}let o=i.spec.weapons.gun,s=Math.min(r.maxLeadS,n/o.muzzleVelocityMs);ek.copy(t.body.pos).addScaledVector(t.body.vel,s).addScaledVector(i.body.vel,-s),ek.y+=4.905*s*s,this.noiseT-=e,this.noiseT<=0&&(this.noiseT=r.aimNoiseRerollS,this.noiseGoal.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(2*Math.tan(this.skill.aimNoiseDeg*Y))),this.noise.lerp(this.noiseGoal,Math.min(1,e/r.aimNoiseSmoothS)),ek.addScaledVector(this.noise,n),this.applySeparation(ek),this.clampAim(ek);let c=this.steerTo(ek,r.attackPull);ck.subVectors(t.body.vel,i.body.vel);let l=-ck.dot(tk)/Math.max(n,1);a.throttleUp=CO(r.pursuitThrottle+(r.pursuitClosingMs-l)*r.pursuitThrottleGain,0,1),a.brake=+(n<350&&l>45),this.pauseT-=e;let u=c<r.fireConeDeg*Y&&n<r.fireRangeM;u&&this.pauseT<=0&&this.gunsReady()?(a.fire=1,this.burstT+=e,this.burstT>=this.skill.burstS&&(this.burstT=0,this.pauseT=this.skill.pauseS*EO(.8,1.3))):this.burstT>0&&!u&&(this.burstT=0,this.pauseT=this.skill.pauseS*.5);let d=i.spec.weapons.missiles;this.arsenal&&d&&this.arsenal.status.missiles>0&&n>r.missileMinRangeM&&n<d.lockRangeM&&c<d.lockConeDeg*Y&&(a.missile=1)}flyEvade(){let e=X.ai,t=this.self.tel,n=this.input,r=this.evadeDir*e.evadeBankDeg*Y;n.roll=wO((r-t.bank)*e.rollGain*this.skill.gainScale-t.rollRate*.25),n.pitch=Math.abs(r-t.bank)<30*Y?this.skill.evadePull:.2,n.throttleUp=1}flyRecover(){let e=this.self;ik.setY(0),ik.lengthSq()<1e-4&&ik.set(0,0,-1),ek.copy(e.body.pos).addScaledVector(ik.normalize(),800),ek.y=this.floorY+800,this.steerTo(ek,1),this.input.throttleUp=1,this.input.fire=0}updateFloor(e){if(this.floorT-=e,this.floorT>0)return;let t=X.ai;this.floorT=t.floorRefreshS;let n=this.self.body.pos,r=this.self.body.vel,i=0;for(let e of t.lookAheadS){let t=n.x+r.x*e,a=n.z+r.z*e;i=Math.max(i,dt(t,a).height)}this.floorY=i+t.minClearanceM}clampAim(e){let t=X.ai,n=J.playArea;e.y=CO(e.y,this.floorY+t.aimAboveFloorM,n.ceilingM-n.ceilingRampM-500);let r=Math.hypot(e.x,e.z),i=n.radiusM*t.playAreaFraction;return r>i&&(e.x*=i/r,e.z*=i/r),e}checkPeerCollision(e){let t=X.ai,n=this.self,r=1/0,i=this.peers.length;for(let a=0;a<=i;a++){let o=a<i?this.peers[a]:e;if(!o||o===n||o.crashed)continue;ok.subVectors(n.body.pos,o.body.pos);let s=ok.length();if(s>t.avoidRangeM||s<.001)continue;ck.subVectors(n.body.vel,o.body.vel);let c=-ck.dot(ok)/s,l=c>0?s/c:1/0;(l<t.avoidTimeS||s<t.avoidRangeM*.5)&&l<r&&(r=l,this.avoidDir.copy(ok).normalize(),this.avoidDir.y+=n.body.pos.y>=o.body.pos.y?.5:-.5,this.avoidDir.normalize())}return r!==1/0&&(this.state!==`avoid`&&this.setState(`avoid`,0),!0)}updateEscort(e){let t=X.escort,n=this.escort,r=this.self,i=this.input;if(!n||n.leader.crashed||r.damage.anyDamage)return this.engaged=!0,!1;let a=n.leader;if(e&&!e.crashed){let t=n.engageRangeM;if(e.body.pos.distanceToSquared(a.body.pos)<t*t||e.body.pos.distanceToSquared(r.body.pos)<t*t)return this.engaged=!0,!1}yk.copy(a.body.vel).setY(0),yk.lengthSq()<1&&yk.set(0,0,-1).applyQuaternion(a.body.quat).setY(0),yk.normalize(),bk.set(-yk.z,0,yk.x),vk.copy(a.body.pos).addScaledVector(bk,n.slot[0]).addScaledVector(yk,-n.slot[2]),vk.y+=n.slot[1],tk.subVectors(vk,r.body.pos);let o=tk.dot(yk);ek.copy(vk).addScaledVector(yk,Math.max(t.aimAheadMinM,a.tel.speed*t.aimAheadS)),this.steerTo(ek,t.pullScale);let s=a.tel.speed+Math.max(-t.maxSlowMs,Math.min(t.maxCatchUpMs,o*t.speedGain))-r.tel.speed;return i.throttleUp=Math.max(0,Math.min(1,t.throttleBias+s*t.throttleGain)),i.brake=s<-t.brakeBelowMs?Math.min(1,(-s-t.brakeBelowMs)*t.throttleGain):0,!0}gunsReady(){let e=this.guns;if(!e)return!0;let t=X.ai;return e.overheated||e.rounds<=0?!1:(e.heat>=t.holdFireHeat?this.holdFire=!0:e.heat<=t.resumeFireHeat&&(this.holdFire=!1),!this.holdFire)}applySeparation(e){let t=X.ai,n=this.self;for(let r of this.peers){if(r===n||r.crashed)continue;ok.subVectors(n.body.pos,r.body.pos);let i=ok.length();i>=t.separationM||i<.001||e.addScaledVector(ok,(t.separationM-i)*t.separationGain/i)}}flyLevel(e,t){let n=X.ai,r=this.self,i=r.tel,a=this.input,o=e.x-r.body.pos.x,s=e.z-r.body.pos.z;a.roll=wO((CO(TO(Math.atan2(o,-s)-i.heading)*n.headingGain,-t,t)-i.bank)*n.rollGain*this.skill.gainScale-i.rollRate*.3);let c=Math.max(300,Math.hypot(o,s)),l=CO((e.y-r.body.pos.y)/c*i.speed,-n.maxClimbMs,n.maxClimbMs);if(Math.abs(i.bank)>100*Y){a.pitch=0;return}let u=Math.max(.2,Math.cos(i.bank)),d=sb(r);a.pitch=CO((1/u-u)/Math.max(1,d-u)+(l-i.verticalSpeed)*n.vsGain,-.4,.7)}steerTo(e,t){let n=X.ai,r=this.skill.gainScale,i=this.self,a=i.tel;rk.copy(i.body.quat).invert(),nk.subVectors(e,i.body.pos).applyQuaternion(rk);let o=-nk.z,s=Math.atan2(Math.hypot(nk.x,nk.y),o),c=this.input;if(this.prevAimAge++>1&&(this.hasPrevAim=!1),s>n.fineAimDeg*Y){this.iPitch=0,this.iYaw=0;let e=Math.atan2(nk.x,nk.y);c.roll=wO(e*n.rollGain*r-a.rollRate*.25),c.pitch=wO((Math.abs(e)<50*Y?s*n.pitchGain*r:.15)*t),nk.y<0&&Math.abs(e)>120*Y&&(c.pitch=0)}else{dk.subVectors(e,i.body.pos).normalize();let s=Math.max(a.speed,30);fk.set(0,0,-1).applyQuaternion(i.body.quat),pk.subVectors(dk,fk).multiplyScalar(s/n.trackTauS),this.hasPrevAim&&pk.addScaledVector(mk.subVectors(dk,this.prevAim),s/Math.max(this.lastDt,.001)),pk.y+=J.physics.gravity,hk.set(1,0,0).applyQuaternion(i.body.quat),gk.set(0,1,0).applyQuaternion(i.body.quat);let l=pk.dot(hk),u=pk.dot(gk);c.roll=wO(Math.atan2(l,Math.abs(u))*n.rollGain*r-a.rollRate*.25);let d=sb(i),f=Math.cos(a.pitch)*Math.cos(a.bank),p=CO(u/J.physics.gravity,-1,d);c.pitch=wO(p>=f?(p-f)/Math.max(.5,d-f):(p-f)/Math.max(.5,f+d/3))*Math.max(t,.5);let m=Math.atan2(nk.x,o),h=Math.atan2(nk.y,o);this.iPitch=CO(this.iPitch+h*n.trackKi*this.lastDt,-n.trackIMax,n.trackIMax),this.iYaw=CO(this.iYaw+m*n.trackKi*this.lastDt,-n.trackIMax,n.trackIMax),c.pitch=wO(c.pitch+this.iPitch),c.yaw=wO(m*n.yawGain*r+this.iYaw),this.prevAim.copy(dk),this.hasPrevAim=!0,this.prevAimAge=0}return s}},Sk=null,Ck={id:`boss`,generation:1,physics:{massEmptyKg:6e4,wingAreaM2:420,wingSpanM:52,maxThrustN:168e3,inertia:{pitch:2e6,yaw:45e5,roll:3e6},gear:{retractable:!1,wheels:[]},crashPoints:[[0,0,-10.5],[0,0,8],[-26,-.3,10],[26,-.3,10]],boundRadiusM:27,durability:{fuselage:1300,engine:600,wingLeft:1200,wingRight:1200,tail:1200},hitZones:[{part:`fuselage`,a:[0,.6,-10],b:[0,.4,6],r:2.4},{part:`fuselage`,id:`bay`,a:[-1.6,-1.6,-2],b:[1.6,-1.6,3],r:1.2},{part:`engine`,id:`engine1`,a:[-8,1.4,-1.5],b:[-8,1.3,6.5],r:1.15},{part:`engine`,id:`engine2`,a:[-4,1.5,-3],b:[-4,1.4,6],r:1.15},{part:`engine`,id:`engine3`,a:[4,1.5,-3],b:[4,1.4,6],r:1.15},{part:`engine`,id:`engine4`,a:[8,1.4,-1.5],b:[8,1.3,6.5],r:1.15},{part:`wingLeft`,a:[-3,0,0],b:[-25,-.3,9],r:2.2},{part:`wingRight`,a:[3,0,0],b:[25,-.3,9],r:2.2},{part:`tail`,a:[-12,-.3,8.5],b:[12,-.3,8.5],r:.9}],afterburnerThrustN:0},weapons:{gun:{mounts:[[0,1.1,8.5]],rateHz:7,muzzleVelocityMs:800,damage:4,dispersionDeg:1.1,convergenceM:350,lifeS:2,tracerColor:`#ff6a55`,heatPerShot:.02,coolPerS:.1},missiles:{count:0,massKg:70,lockRangeM:1800,lockConeDeg:10,lockTimeS:2.6,burnS:2.2,boostSpeedMs:360,maxG:18,lifeS:10,damage:55,fuseRadiusM:8,seekerFovDeg:35},flares:16},shape:{role:`bomber`,lengthM:21,fuselageRadiusM:2.4,noseLengthM:6,tailRadiusM:1,wing:{spanM:52,rootChordM:20,tipChordM:3.2,sweepDeg:33,dihedralDeg:0,posZ:0,posY:0,thicknessM:2.2},tail:{spanM:0,rootChordM:0,tipChordM:0,sweepDeg:0,posZ:0,posY:0},fin:{heightM:0,rootChordM:0,tipChordM:0,sweepDeg:0,posZ:0,count:0,spacingM:0,cantDeg:0},canopy:null,engine:{type:`jet`,count:4,propRadiusM:0,blades:0,nozzleRadiusM:.9},palette:{primary:`#3a3f46`,secondary:`#b8322a`,accent:`#ff5a3c`,canopy:`#111418`,dark:`#1d2126`}},_doc:`M6 boss bomber (fictional stealth flying wing). Physics/weapons owned by combat; shape by aircraft visuals. Hit zone ids engine1..4 and bay are weak points.`},wk=(e,t,n)=>e<t?t:e>n?n:e,Tk=e=>Math.atan2(Math.sin(e),Math.cos(e)),Ek=(e,t)=>Math.atan2(e,-t),eA=new H,tA=new H,nA=new H,rA=new H;function iA(){let e=X.boss.route,t=e.waypoints.map(e=>new H(e[0],e[1],e[2])),n=t[t.length-1],r=new H(e.base[0],0,e.base[2]),i=new H(r.x-n.x,0,r.z-n.z).normalize();t.push(new H(r.x-i.x*e.releaseBeforeBaseM,e.releaseAltitudeM,r.z-i.z*e.releaseBeforeBaseM));let a=Array(t.length).fill(0);for(let e=t.length-2;e>=0;e--)a[e]=a[e+1]+Math.hypot(t[e+1].x-t[e].x,t[e+1].z-t[e].z);return{points:t,remainingAfter:a,length:a[0]}}function aA(e,t){let n=X.boss,r=structuredClone(Ck),i=1+n.hullDurabilityPerLevel*Math.max(0,e);for(let e of _6)r.physics.durability[e]*=i;return r.physics.durability.engine=t*4,r.weapons.gun.damage*=1+n.turret.damagePerLevel*Math.max(0,e),r}var oA=class{o;unit;aircraft;route=iA();state=`active`;phase=1;leg=0;nominalSpeedMs;timeTotalS;remainingM;engineHp;engineMax;bayHp;bayMax;bayOpen=0;wreckT=0;escorts=[];visualState;hud;brain;engineZone;bayZone;constructor(e){this.o=e;let t=X.boss,n=Math.max(0,e.level);this.engineMax=t.engineHp*(1+t.engineHpPerLevel*n),this.engineHp=[this.engineMax,this.engineMax,this.engineMax,this.engineMax],this.bayMax=t.bayHp*(1+t.bayHpPerLevel*n),this.bayHp=this.bayMax,this.timeTotalS=Math.max(t.timerMinS,t.timerS+t.timerPerBossS*e.bossIndex),this.nominalSpeedMs=this.route.length/this.timeTotalS,this.remainingM=this.route.length;let r=aA(e.level,this.engineMax);this.engineZone=r.physics.hitZones.map(e=>{let t=/^engine(\d+)$/.exec(e.id??``);return t?Number(t[1])-1:-1}),this.bayZone=r.physics.hitZones.findIndex(e=>e.id===`bay`);let i=new eb(r);this.aircraft=i;let a=this.route.points[0],o=this.route.points[1];i.spawn({id:`boss`,type:`air`,locked:!1,position:[a.x,a.y,a.z],headingDeg:Ek(o.x-a.x,o.z-a.z)/Y,airborne:!0,speedMs:this.nominalSpeedMs});let s=new xO(i);this.brain=new sA(this,s);let c=Sk?.createArsenal(i,!1,s);this.brain.arsenal=c??null,this.visualState={bayOpen:0,engineHealth:[1,1,1,1]},this.unit={id:e.id,aircraft:i,guns:s,brain:this.brain,arsenal:c,reward:0,labelKey:t.nameKey,isBoss:!0,visualState:this.visualState},this.hud={nameKey:t.nameKey,timeLeftS:this.timeTotalS,timeTotalS:this.timeTotalS,approach:0,phase:1,phaseCount:t.phaseCount,hull:1,engines:[1,1,1,1],bayOpen:!1,bay:1,objective:this.route.points[this.route.points.length-1].clone(),escortsAlive:0};let l=e.bossIndex>0?t.escorts.phase1Later:t.escorts.phase1;for(let e=0;e<l;e++)this.addEscort(0)}get timeLeftS(){return this.remainingM/this.nominalSpeedMs}get approach(){return wk(1-this.remainingM/this.route.length,0,1)}get hull(){let e=this.aircraft.damage;return Math.min(e.health(`fuselage`),e.health(`wingLeft`),e.health(`wingRight`),e.health(`tail`))}enginesAlive(){return this.engineHp.reduce((e,t)=>e+ +(t>0),0)}update(e){let t=this.aircraft;if(this.state===`defeated`){this.wreckT+=e,this.wreckT>X.boss.wreck.maxS&&!t.crashed&&(t.crashed=`shotDown`);return}if(this.state!==`active`||t.crashed)return;if(this.updateProgress(),this.remainingM<=0){this.state=`failed`,this.o.sink({type:`bossFailed`});return}this.updatePhase();let n=+(this.phase>=3),r=e/X.boss.bayOpenS;this.bayOpen=wk(this.bayOpen+(n?r:-r),0,1),this.visualState.bayOpen=this.bayOpen}updateProgress(){let e=X.boss.route,t=this.route.points,n=this.aircraft.body.pos;for(;;){let r=t[this.leg],i=t[this.leg+1],a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o),c=((n.x-r.x)*a+(n.z-r.z)*o)/s,l=Math.hypot(i.x-n.x,i.z-n.z);if(this.leg+2>=t.length){let e=c>=s?0:l+this.route.remainingAfter[this.leg+1];this.remainingM=Math.min(this.remainingM,e);return}if(l<e.waypointLeadM||c>=s)this.leg++;else{this.remainingM=Math.min(this.remainingM,l+this.route.remainingAfter[this.leg+1]);return}}}updatePhase(){let e=X.boss,t=this.phase;for(t<2&&(this.hull<e.phase2HullBelow||this.enginesAlive()<4||this.approach>=e.phase2Approach)&&(t=2),this.timeLeftS<=e.phase3TimeLeftS&&(t=3);this.phase<t;){if(this.phase++,this.phase===2)for(let t=0;t<e.escorts.phase2Extra;t++)this.addEscort(e.escorts.reinforceBehindM);this.o.sink({type:`bossPhase`,phase:this.phase})}}addEscort(e){let t=X.boss.escorts.slots,n=t[this.escorts.length%t.length],r=this.aircraft,i=r.tel.heading,a=Math.sin(i),o=-Math.cos(i);eA.set(r.body.pos.x-o*n[0]-a*(n[2]+e),r.body.pos.y+n[1],r.body.pos.z+a*n[0]-o*(n[2]+e));let s=this.o.spawnEscort(n,eA,i/Y,r);this.escorts.push(s)}onHit(e,t){if(this.state!==`active`||e<0)return;let n=this.engineZone[e]??-1;if(n>=0&&n<this.engineHp.length){if(this.engineHp[n]<=0)return;this.engineHp[n]=Math.max(0,this.engineHp[n]-t),this.syncEngines(),this.engineHp[n]<=0&&(this.o.sink({type:`bossWeakPoint`,id:`engine${n+1}`}),this.enginesAlive()===0&&this.defeat(`engines`))}else e===this.bayZone&&this.bayOpen>=X.boss.bayVulnerableFrom&&this.bayHp>0&&(this.bayHp=Math.max(0,this.bayHp-t),this.bayHp<=0&&(this.o.sink({type:`bossWeakPoint`,id:`bay`}),this.defeat(`bay`)))}syncEngines(){let e=this.visualState.engineHealth,t=0;for(let n=0;n<this.engineHp.length;n++)e[n]=this.engineHp[n]/this.engineMax,t+=e[n];let n=this.aircraft.damage;n.hp.engine=this.aircraft.spec.physics.durability.engine*(t/this.engineHp.length),this.aircraft.syncDamage()}onDestroyed(){this.state===`active`&&this.defeat(`shotDown`)}defeat(e){let t=X.boss.rewards;this.state=`defeated`,this.wreckT=0;for(let e of this.escorts)e.brain.engage?.();this.aircraft.damage.hp.engine=0,this.aircraft.syncDamage();let n=Math.round(t[e]*(1+t.perBoss*this.o.bossIndex));this.o.sink({type:`bossDefeated`,method:e,reward:n})}escortsAlive(e){let t=0;for(let n of this.escorts)e.includes(n)&&!n.aircraft.crashed&&t++;return t}hudInfo(e){if(this.state!==`active`)return null;let t=this.hud;t.timeLeftS=this.timeLeftS,t.approach=this.approach,t.phase=this.phase,t.hull=this.hull;for(let e=0;e<this.engineHp.length;e++)t.engines[e]=this.engineHp[e]/this.engineMax;return t.bayOpen=this.bayOpen>=X.boss.bayVulnerableFrom,t.bay=this.bayHp/this.bayMax,t.escortsAlive=this.escortsAlive(e),t}skipAhead(e){let t=this.aircraft,n=e*this.nominalSpeedMs;eA.copy(t.body.vel).setY(0).normalize(),t.body.pos.addScaledVector(eA,n),t.prevPos.copy(t.body.pos)}},sA=class{enc;guns;input={pitch:0,roll:0,yaw:0,throttleUp:0,brake:0,fire:0,missile:0,flare:0};arsenal=null;thrI=0;weaveT=0;burstT=0;noiseT=0;incomingT=0;constructor(e,t){this.enc=e,this.guns=t}update(e,t){let n=this.enc,r=n.aircraft,i=r.tel,a=X.boss.autopilot,o=this.input;o.yaw=0,o.missile=0,o.fire=0,o.flare=0;let s,c,l=0,u=r.body.pos;if(n.state===`defeated`){let e=X.boss.wreck;s=Ek(e.towardM[0]-u.x,e.towardM[2]-u.z),c=-i.speed*Math.sin(e.diveDeg*Y)}else{let t=n.route.points,r=t[n.leg],i=t[Math.min(n.leg+1,t.length-1)],o=i.x-r.x,d=i.z-r.z,f=Math.max(1,Math.hypot(o,d)),p=((u.x-r.x)*-d+(u.z-r.z)*o)/f,m=a.maxInterceptDeg*Y;s=Ek(o,d)-wk(p*a.crossTrackGain,-m,m);let h=wk(((u.x-r.x)*o+(u.z-r.z)*d)/(f*f),0,1);c=wk((r.y+(i.y-r.y)*h-u.y)*a.altGain,-a.maxClimbMs,a.maxClimbMs),n.phase===2&&(this.weaveT+=e,l=a.weaveBankDeg*Y*Math.sin(2*Math.PI*this.weaveT/a.weavePeriodS))}let d=Ek(r.body.vel.x,r.body.vel.z),f=(n.state===`defeated`?X.boss.wreck.maxBankDeg:a.maxBankDeg)*Y;o.roll=wk((wk(Tk(s-d)*a.headingGain,-f,f)+l-i.bank)*a.rollGain-i.rollRate*a.rollDamp,-1,1);let p=sb(r),m=Math.cos(i.pitch)*Math.cos(i.bank);if(o.pitch=wk((1/Math.max(.5,Math.cos(i.bank))-m)/Math.max(.5,p-m)+(c-i.verticalSpeed)*a.vsGain,-.3,.4),n.state===`defeated`||n.enginesAlive()===0)o.throttleUp=0,o.brake=1;else{let t=n.nominalSpeedMs-i.speed;this.thrI=wk(this.thrI+t*e,-.6/a.speedI,.6/a.speedI);let r=.6,s=wk(r+t*a.speedP+this.thrI*a.speedI,0,1);o.throttleUp=s>r?(s-r)/.4:0,o.brake=s<r?(r-s)/r:0}this.updateDefense(e,t)}updateDefense(e,t){let n=this.enc,r=n.aircraft,i=X.boss,a=i.turret,o=this.input;if(n.state!==`active`||(this.arsenal?.status.incoming&&n.phase>=i.flaresFromPhase?(this.incomingT+=e,this.incomingT>i.flareReactionS&&(o.flare=1)):this.incomingT=0,!t||t.crashed||n.phase<a.fromPhase))return;let s=r.spec.weapons.gun.mounts[0];tA.set(s[0],s[1],s[2]).applyQuaternion(r.body.quat).add(r.body.pos),nA.subVectors(t.body.pos,tA);let c=nA.length();if(c>a.rangeM){this.burstT=0;return}let l=c/r.spec.weapons.gun.muzzleVelocityMs;eA.subVectors(t.body.vel,r.body.vel),nA.addScaledVector(eA,l),nA.y+=4.905*l*l,this.noiseT-=e,this.noiseT<=0&&(this.noiseT=a.rerollS,rA.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(2*Math.tan(a.aimNoiseDeg*Y))),nA.normalize().add(rA).normalize(),this.guns.aimDir=nA,this.burstT=(this.burstT+e)%(a.burstS+a.pauseS),this.burstT<a.burstS&&!this.guns.overheated&&(o.fire=1)}},cA=SO;function lA(e){let t=cA.waves;if(e>=1&&e<=t.length)return{...t[e-1]};let n=cA.formula;return{count:Math.min(n.count.max,Math.max(1,Math.round(n.count.base+n.count.perWave*e))),level:Math.max(t[t.length-1].level,n.level.base+n.level.perWave*e),reward:Math.round(n.reward.base*(1+n.reward.growthPerWave*(e-1))),bonus:Math.round(n.bonus.base+n.bonus.perWave*e),intermissionS:n.intermissionS}}function uA(e){let t=cA.boss;return e>=t.firstWave&&(e-t.firstWave)%t.every===0}function dA(e,t){let n=cA.scaling,r=Math.min(t,n.levelCap),i=structuredClone(e);i.physics.maxThrustN*=1+n.thrustPerLevel*r;let a=1+n.durabilityPerLevel*r;for(let e of _6)i.physics.durability[e]*=a;if(i.weapons.gun.damage*=1+n.gunDamagePerLevel*r,r<0){let e=cA.rookie,t=t=>Math.max(e.minMultiplier,1+t*r);i.physics.maxThrustN*=t(e.thrustPerLevel);for(let n of _6)i.physics.durability[n]*=t(e.durabilityPerLevel);i.weapons.gun.damage*=t(e.gunDamagePerLevel)}let o=Math.min(n.afterburnerMaxFraction,n.afterburnerPerLevel*(r-n.afterburnerFromLevel));i.physics.afterburnerThrustN=o>0?o*i.physics.maxThrustN:0;let s=X.missiles;return i.weapons.missiles&&(i.weapons.missiles.count=r>=s.droneMissile2Level?2:+(r>=s.droneMissile1Level)),i.weapons.flares=r>=s.droneMissile1Level?s.droneFlares:0,i}function fA(e){let t=cA.skill,n=X.ai,r=cA.scaling.levelCap,i=Math.min(e,r),a=cA.waves[0].level,o=Math.min(1,Math.max(0,(i-a)/Math.max(.1,r-a))),s=e=>e[0]+(e[1]-e[0])*o;return{aimNoiseDeg:Math.max(t.aimNoiseMinDeg,n.aimNoiseDeg*Math.exp(-t.aimNoiseDecayPerLevel*i)),reactionS:Math.max(t.reactionMinS,n.reactionS*Math.exp(-t.reactionDecayPerLevel*i)),gainScale:1+t.gainBoostMax*o,evadeChance:s(t.evadeChance),evadePull:s(t.evadePull),burstS:s(t.burstS),pauseS:s(t.pauseS),attackCooldownS:s(t.attackCooldownS),practiceChance:s(t.practiceChance)}}function pA(e){return e>=cA.tokens.secondAttackerFromWave?2:1}var mA=new H,hA=new H,gA=new H,_A=new H(0,1,0),vA=class{baseSpec;sink;enemies=[];peers=[];phase=`idle`;wave=0;def=lA(1);pending=0;spawnedInWave=0;timer=0;nextId=1;info={wave:0,remaining:0,intermissionS:0,boss:null};boss=null;bossCount=0;bossWarned=!1;tokens=new _k(1);farT=new Map;constructor(e,t){this.baseSpec=e,this.sink=t}reset(){this.enemies.length=0,this.peers.length=0,this.phase=`idle`,this.wave=0,this.pending=0,this.spawnedInWave=0,this.timer=0,this.boss=null,this.bossCount=0,this.bossWarned=!1,this.tokens.clear()}update(e,t){let n=X.encounter;switch(this.phase){case`idle`:!t.crashed&&!t.tel.onGround&&t.tel.agl>n.triggerAglM&&(this.phase=`countdown`,this.timer=n.firstWaveDelayS);break;case`countdown`:case`intermission`:this.timer-=e,!this.bossWarned&&uA(this.wave+1)&&this.timer<=cA.boss.warningS&&(this.bossWarned=!0,this.sink({type:`bossIncoming`,wave:this.wave+1})),this.timer<=0&&this.startWave();break;case`active`:this.updateActive(e,t)}this.updateBoss(e)}updateBoss(e){let t=this.boss;if(!t)return;let n=t.state;t.update(e),n===`active`&&t.state===`failed`&&(this.phase=`failed`)}onEnemyHit(e,t,n){let r=this.boss;if(!r||e!==r.unit)return;let i=r.state;r.onHit(t,n),i===`active`&&r.state===`defeated`&&this.bossWaveWon()}bossWaveWon(){this.phase===`active`&&(this.pending=0,this.sink({type:`waveCleared`,wave:this.wave,bonus:this.def.bonus}),this.phase=`intermission`,this.timer=this.def.intermissionS,this.bossWarned=!1)}jumpToWave(e){this.wave=Math.max(0,e-1),this.bossWarned=!1,uA(e)&&(this.bossWarned=!0,this.sink({type:`bossIncoming`,wave:e})),this.startWave()}onUnitDestroyed(e){let t=this.enemies.indexOf(e);if(t<0)return;this.enemies.splice(t,1),this.farT.delete(e);let n=this.peers.indexOf(e.aircraft);n>=0&&this.peers.splice(n,1);let r=this.boss;if(r&&e===r.unit){let e=r.state;r.onDestroyed(),e===`active`&&r.state===`defeated`&&this.bossWaveWon(),this.boss=null}else this.sink({type:`enemyDown`,unit:e,reward:e.reward})}hudInfo(){let e=this.info;return e.wave=this.wave,e.remaining=this.phase===`active`?this.enemies.length+this.pending:0,e.intermissionS=this.phase===`countdown`||this.phase===`intermission`?Math.max(0,this.timer):0,e.boss=this.boss?this.boss.hudInfo(this.enemies):null,e}startWave(){this.wave++,this.def=lA(this.wave),this.tokens.max=pA(this.wave),this.pending=this.def.count,this.spawnedInWave=0,this.timer=X.encounter.waveSpawnDelayS,this.phase=`active`,this.bossWarned=!1,uA(this.wave)?(this.pending=0,this.startBoss(),this.sink({type:`waveStart`,wave:this.wave,enemies:this.enemies.length})):this.sink({type:`waveStart`,wave:this.wave,enemies:this.def.count})}startBoss(){let e=this.def.level,t=new oA({id:this.nextId++,wave:this.wave,level:e,bossIndex:this.bossCount++,sink:this.sink,spawnEscort:(t,n,r,i)=>this.spawnEscort(e,t,n,r,i)});this.boss=t,this.enemies.push(t.unit),this.peers.push(t.aircraft)}spawnEscort(e,t,n,r,i){let a=new eb(dA(this.baseSpec,e));a.spawn({id:`escort`,type:`air`,locked:!1,position:[n.x,n.y,n.z],headingDeg:r,airborne:!0,speedMs:i.tel.speed});let o=new xO(a),s=new xk(a,{skill:fA(e),guns:o,peers:this.peers,tokens:this.tokens,escort:{leader:i,slot:t,engageRangeM:X.boss.escorts.engageRangeM}}),c=Sk?.createArsenal(a,!1,o);s.arsenal=c??null;let l={id:this.nextId++,aircraft:a,guns:o,brain:s,arsenal:c,reward:this.def.reward,labelKey:X.boss.escortLabelKey};return this.enemies.push(l),this.peers.push(a),l}updateActive(e,t){this.timer-=e,t.crashed||this.recycleStragglers(e,t),this.pending>0&&this.timer<=0&&!t.crashed&&this.enemies.length<cA.maxSimultaneous&&(this.spawnUnit(t),this.pending--,this.timer=X.encounter.spawnStaggerS),this.boss?.state!==`active`&&this.pending===0&&this.enemies.length===0&&(this.sink({type:`waveCleared`,wave:this.wave,bonus:this.def.bonus}),this.phase=`intermission`,this.timer=this.def.intermissionS)}spawnAngle(e){let t=X.encounter,n=Math.max(1,Math.floor(t.spawnArcDeg/t.spawnSlotDeg)),r=e+1>>1;r>0&&(r=(r-1)%n+1);let i=e%2==1?1:-1,a=(Math.random()*2-1)*t.spawnJitterDeg;return(i*r*t.spawnSlotDeg+a)*Y}spawnPoint(e,t){let n=X.encounter,r=J.playArea,i=this.spawnAngle(t),a=r.radiusM*n.spawnAreaFraction,o=n.spawnDistanceMinM+Math.random()*(n.spawnDistanceMaxM-n.spawnDistanceMinM);mA.set(0,0,-1).applyQuaternion(e.body.quat).setY(0),mA.lengthSq()<1e-4&&mA.set(0,0,-1),mA.normalize(),hA.copy(e.body.pos).addScaledVector(mA,o),Math.hypot(hA.x,hA.z)>a&&(mA.set(-e.body.pos.x,0,-e.body.pos.z),mA.lengthSq()<1e-4&&mA.set(0,0,-1),mA.normalize()),mA.applyAxisAngle(_A,i),hA.copy(e.body.pos).addScaledVector(mA,o);let s=Math.hypot(hA.x,hA.z);s>a&&(hA.x*=a/s,hA.z*=a/s);let c=n.spawnAboveMinM+Math.random()*(n.spawnAboveMaxM-n.spawnAboveMinM);return hA.y=Math.max(n.minSpawnAltitudeM,e.body.pos.y+c,dt(hA.x,hA.z).height+n.spawnMinAglM),hA.y=Math.min(hA.y,r.ceilingM-r.ceilingRampM),{angle:i,headingDeg:Math.atan2(e.body.pos.x-hA.x,-(e.body.pos.z-hA.z))/Y}}recycleStragglers(e,t){let n=X.encounter;mA.set(0,0,-1).applyQuaternion(t.body.quat);for(let r of this.enemies){let i=r.aircraft;if(r.isBoss||i.crashed||!(r.brain instanceof xk)||!r.brain.engaged)continue;gA.subVectors(i.body.pos,t.body.pos);let a=gA.length(),o=mA.dot(gA)<n.recycleFrontDot*a,s=a>n.recycleDistanceM&&o?(this.farT.get(r)??0)+e:0;if(s<n.recycleAfterS){this.farT.set(r,s);continue}this.farT.delete(r);let c={...i.damage.hp},{headingDeg:l}=this.spawnPoint(t,this.spawnedInWave++);i.spawn({id:`drone`,type:`air`,locked:!1,position:[hA.x,hA.y,hA.z],headingDeg:l,airborne:!0,speedMs:Math.max(n.spawnSpeedMs,t.tel.speed)}),Object.assign(i.damage.hp,c),i.syncDamage(),r.brain.reset()}}spawnUnit(e){let t=X.encounter,n=this.spawnedInWave++,{headingDeg:r}=this.spawnPoint(e,n),i={id:`drone`,type:`air`,locked:!1,position:[hA.x,hA.y,hA.z],headingDeg:r,airborne:!0,speedMs:t.spawnSpeedMs},a=this.def.level,o=new eb(dA(this.baseSpec,a));o.spawn(i);let s=n%2==0?-1:1,c=new xO(o),l=new xk(o,{skill:fA(a),guns:c,peers:this.peers,offsetSide:s,tokens:this.tokens}),u=Sk?.createArsenal(o,!1,c);l.arsenal=u??null;let d={id:this.nextId++,aircraft:o,guns:c,brain:l,arsenal:u,reward:this.def.reward,labelKey:`combat.drone`};this.enemies.push(d),this.peers.push(o),n===0&&this.sink({type:`incoming`})}},yA=()=>X.missiles,bA=new H,xA=new H,SA=new H,CA=new H,wA=new H,TA=new H,EA=new H,ej=new lo,tj=new os,nj=new H,rj=new H(0,0,-1),ij=new lo,aj=null;function oj(){if(aj)return aj;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.45,`rgba(255,255,255,.6)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),aj=new of(e)}var sj=class{pos=new H;vel=new H;prev=new H;alive=!1;fromPlayer=!1;owner=null;target=null;flare=null;spec;age=0;speed=0;smokeT=0},cj=class{pos=new H;vel=new H;life=0;alive=!1;owner=null;age=0;rolled=new Set},lj=class{owner;isPlayer;guns;world;status={gunRounds:1/0,gunRoundsMax:1/0,missiles:0,missilesMax:0,flares:0,flaresMax:0,lockTarget:null,lockProgress:0,locked:!1,incoming:!1,incomingEtaS:1/0};prevTrigger=!1;flareTimer=0;flareBurstLeft=0;launchCooldown=0;lockHoldT=0;constructor(e,t,n,r){this.owner=e,this.isPlayer=t,this.guns=n,this.world=r,this.rearm()}rearm(){let e=this.owner.spec.weapons;this.guns.reload(),this.status.missilesMax=e.missiles?.count??0,this.status.missiles=this.status.missilesMax,this.status.flaresMax=e.flares??0,this.status.flares=this.status.flaresMax,this.status.lockTarget=null,this.status.lockProgress=0,this.status.locked=!1,this.launchCooldown=0,this.syncMass()}syncMass(){let e=this.owner.spec.weapons,t=Number.isFinite(this.guns.rounds)?this.guns.rounds:0;this.owner.payloadMassKg=t*(e.gun.roundMassKg??0)+this.status.missiles*(e.missiles?.massKg??0)}update(e,t,n,r){let i=this.status,a=this.owner;i.gunRounds=this.guns.rounds,i.gunRoundsMax=this.guns.roundsMax,this.launchCooldown=Math.max(0,this.launchCooldown-e);let o=a.spec.weapons.missiles;if(a.crashed||!o||i.missiles<=0)i.lockTarget=null,i.lockProgress=0,i.locked=!1;else{let n=this.bestCandidate(o,r);if(t){if(n&&n===i.lockTarget){let t=o.lockTimeS*(a.spec.pilot?.lockTimeScale??1);i.lockProgress=Math.min(1,i.lockProgress+e/Math.max(.05,t))}else i.lockTarget=n,i.lockProgress=0;i.locked=i.lockProgress>=1,this.lockHoldT=yA().lockMemoryS}else i.locked&&n===i.lockTarget?this.lockHoldT=yA().lockMemoryS:(this.lockHoldT-=e,(this.lockHoldT<=0||n!==i.lockTarget)&&(i.lockTarget=null,i.lockProgress=0,i.locked=!1));let s=t&&!this.prevTrigger;(this.isPlayer?s&&i.locked:t&&i.locked)&&i.lockTarget&&this.launchCooldown<=0&&(this.world.launch(a,i.lockTarget,o,this.isPlayer),i.missiles--,this.launchCooldown=this.isPlayer?yA().playerLaunchCooldownS:yA().droneLaunchCooldownS,i.lockProgress=0,i.locked=!1,this.syncMass())}this.prevTrigger=t,this.flareTimer-=e,n&&this.flareBurstLeft===0&&this.flareTimer<=0&&i.flares>0&&!a.crashed&&(this.flareBurstLeft=yA().flaresPerBurst),this.flareBurstLeft>0&&this.flareTimer<=0&&i.flares>0&&(this.world.dropFlare(a),i.flares--,this.flareBurstLeft--,this.flareTimer=this.flareBurstLeft>0?yA().flareIntervalS:yA().flareBurstCooldownS),i.flares<=0&&(this.flareBurstLeft=0),i.incomingEtaS=this.world.etaOn(a),i.incoming=Number.isFinite(i.incomingEtaS),Number.isFinite(this.guns.rounds)&&!(this.guns.rounds&15)&&this.syncMass()}bestCandidate(e,t){let n=this.owner;CA.set(0,0,-1).applyQuaternion(n.body.quat);let r=Math.cos(e.lockConeDeg*Y),i=null,a=r;for(let r of t){if(r===n||r.crashed)continue;TA.subVectors(r.body.pos,n.body.pos);let t=TA.length();if(t>e.lockRangeM||t<1)continue;let o=TA.dot(CA)/t,s=r===this.status.lockTarget?.002:0;o+s>a&&(a=o+s,i=r)}return i}},uj=class{pool=[];flarePool=[];puffs=[];missiles=[];flares=[];scene=null;missileMeshes=[];smoke=null;flareMesh=null;smokeColor=new U(`#d9dde2`);createArsenal(e,t,n){return new lj(e,t,n,this)}clear(){for(let e of this.missiles)e.alive=!1;for(let e of this.flares)e.alive=!1;this.pool.push(...this.missiles),this.flarePool.push(...this.flares),this.missiles.length=0,this.flares.length=0,this.puffs.length=0}launch(e,t,n,r){let i=this.pool.pop()??new sj;i.alive=!0,i.owner=e,i.target=t,i.flare=null,i.spec=n,i.fromPlayer=r,i.age=0,i.smokeT=0,bA.set(0,-1.2,0).applyQuaternion(e.body.quat),i.pos.copy(e.body.pos).add(bA),i.prev.copy(i.pos),i.vel.copy(e.body.vel),i.speed=i.vel.length(),this.missiles.push(i)}dropFlare(e){let t=this.flarePool.pop()??new cj;t.alive=!0,t.owner=e,t.age=0,t.life=1,t.rolled.clear(),bA.set((Math.random()-.5)*2,-1,1.5).applyQuaternion(e.body.quat),t.pos.copy(e.body.pos).add(bA),bA.set((Math.random()-.5)*30,-18,12).applyQuaternion(e.body.quat),t.vel.copy(e.body.vel).multiplyScalar(.85).add(bA),this.flares.push(t)}etaOn(e){let t=1/0;for(let n of this.missiles){if(!n.alive||n.target!==e||n.flare)continue;TA.subVectors(e.body.pos,n.pos),bA.subVectors(n.vel,e.body.vel);let r=bA.dot(TA)/Math.max(1,TA.length());r<=0||(t=Math.min(t,TA.length()/r))}return t}step(e,t,n){let r=yA(),i=J.physics.gravity;for(let t=this.flares.length-1;t>=0;t--){let n=this.flares[t];n.age+=e,n.life=Math.max(0,1-n.age/r.flareLifeS),n.vel.y-=i*e*.6,n.vel.multiplyScalar(Math.exp(-r.flareDrag*e)),n.pos.addScaledVector(n.vel,e),n.life<=0&&(n.alive=!1,this.flares.splice(t,1),this.flarePool.push(n),this.scene&&this.puff(n.pos,2.5,1.2))}for(let a=this.missiles.length-1;a>=0;a--){let o=this.missiles[a],s=o.spec;o.age+=e,o.prev.copy(o.pos),o.target&&(o.target.crashed||!t.includes(o.target))&&(o.target=null);let c=o.flare&&o.flare.alive?o.flare:o.target?o.target.body:null;if(o.flare&&!o.flare.alive&&(o.flare=null),o.target&&!o.flare){for(let e of this.flares)if(!(e.owner!==o.target||e.rolled.has(o)||e.age>r.flareDecoyWindowS)&&(e.rolled.add(o),Math.random()<(o.fromPlayer?r.flareDecoyChance:r.flareDecoyChanceVsDrones))){o.flare=e;break}}let l=o.owner?o.owner.body.vel.length():o.speed;if(o.speed=o.age<s.burnS?Math.max(o.speed,l)+s.boostSpeedMs/s.burnS*e:Math.max(r.minSpeedMs,o.speed-r.decelAfterBurnMs2*e),CA.copy(o.vel).normalize(),CA.lengthSq()<.5&&CA.set(0,0,-1),c&&o.age>r.armDelayS*.5){SA.subVectors(c.pos,o.pos);let t=SA.length(),n=t/Math.max(50,o.speed);if(wA.copy(c.pos).addScaledVector(c.vel,Math.min(n,3)).sub(o.pos).normalize(),Math.acos(Math.min(1,Math.max(-1,CA.dot(SA.divideScalar(Math.max(t,.001))))))>s.seekerFovDeg*Y/2)o.target=null,o.flare=null;else{let t=s.maxG*i/Math.max(50,o.speed)*e,n=Math.acos(Math.min(1,Math.max(-1,CA.dot(wA))));n>1e-4&&(EA.crossVectors(CA,wA).normalize(),ej.setFromAxisAngle(EA,Math.min(n,t)),CA.applyQuaternion(ej))}}o.vel.copy(CA).multiplyScalar(o.speed),o.pos.addScaledVector(o.vel,e);let u=!1;if(o.age>r.armDelayS){for(let e of t)if(!(e===o.owner||e.crashed)&&dj(o.prev,o.pos,e.body.pos)<s.fuseRadiusM){n(e,s.damage,o.pos,o.owner??e),u=!0;break}!u&&o.flare&&o.pos.distanceTo(o.flare.pos)<s.fuseRadiusM&&(u=!0)}let d=dt(o.pos.x,o.pos.z).height;if(u||o.age>s.lifeS||o.pos.y<d){if(o.alive=!1,this.missiles.splice(a,1),this.pool.push(o),this.scene)for(let e=0;e<6;e++)this.puff(o.pos,5+Math.random()*4,2.2)}else if(this.scene&&o.age<s.burnS+r.smokeAfterBurnS)for(o.smokeT-=e;o.smokeT<=0;)o.smokeT+=r.smokeIntervalS,this.puff(o.pos,2.4,r.smokeLifeS)}}puff(e,t,n){this.puffs.length>=yA().maxPuffs&&this.puffs.shift(),this.puffs.push({pos:e.clone(),age:0,life:n,size:t})}attachTo(e){this.scene=e;let t=new eh(2,2),n=new xu({color:this.smokeColor,map:oj(),transparent:!0,opacity:.7,depthWrite:!1});this.smoke=new _d(t,n,yA().maxPuffs),this.smoke.instanceMatrix.setUsage(da),this.smoke.frustumCulled=!1,this.smoke.count=0,this.smoke.onBeforeRender=(e,t,n)=>{ij.copy(n.quaternion)},e.add(this.smoke);let r=new xu({color:new U(`#fff2c0`),toneMapped:!1});this.flareMesh=new _d(new wm(1,1),r,64),this.flareMesh.instanceMatrix.setUsage(da),this.flareMesh.frustumCulled=!1,this.flareMesh.count=0,e.add(this.flareMesh)}missileMesh(e){for(;this.missileMeshes.length<=e;){let e=new sc,t=new hh({color:`#eef0f2`,metalness:.3,roughness:.4}),n=new G(new df(.09,.09,2.8,8),t);n.rotation.x=Math.PI/2,e.add(n);let r=new G(new ff(.09,.35,8),new hh({color:`#3a3f46`,roughness:.6}));r.rotation.x=-Math.PI/2,r.position.z=-1.57,e.add(r);for(let n=0;n<4;n++){let r=new G(new df(.01,.01,.5,3),t);r.scale.set(1,1,18),r.rotation.z=n*Math.PI/2,r.position.z=1.2,e.add(r)}let i=new G(new ff(.13,1.4,8),new xu({color:`#ffd27a`,toneMapped:!1}));i.rotation.x=-Math.PI/2,i.position.z=2.1,i.name=`flame`,e.add(i),this.scene?.add(e),this.missileMeshes.push(e)}return this.missileMeshes[e]}render(e){if(!this.scene||!this.smoke||!this.flareMesh)return;for(let e=0;e<this.missiles.length;e++){let t=this.missiles[e],n=this.missileMesh(e);n.visible=!0,n.position.copy(t.pos),xA.copy(t.vel).normalize(),xA.lengthSq()>.5&&n.quaternion.setFromUnitVectors(rj,xA);let r=n.getObjectByName(`flame`);r&&(r.visible=t.age<t.spec.burnS)}for(let e=this.missiles.length;e<this.missileMeshes.length;e++)this.missileMeshes[e].visible=!1;let t=0;for(let n=this.puffs.length-1;n>=0;n--){let r=this.puffs[n];if(r.age+=e,r.age>=r.life){this.puffs.splice(n,1);continue}let i=r.age/r.life,a=r.size*(1+2.5*i)*(1-i*i);nj.setScalar(Math.max(.01,a)),tj.compose(r.pos,ij,nj),this.smoke.setMatrixAt(t++,tj)}this.smoke.count=t,this.smoke.instanceMatrix.needsUpdate=!0;let n=0;for(let t of this.flares){if(n>=64)break;nj.setScalar((.9+Math.random()*.5)*(.4+t.life)),tj.compose(t.pos,ej.identity(),nj),this.flareMesh.setMatrixAt(n++,tj),Math.random()<e*20&&this.puff(t.pos,1.4,1.6)}this.flareMesh.count=n,this.flareMesh.instanceMatrix.needsUpdate=!0}};function dj(e,t,n){bA.subVectors(t,e);let r=bA.lengthSq(),i=r>0?xA.subVectors(n,e).dot(bA)/r:0;return i=Math.max(0,Math.min(1,i)),xA.copy(e).addScaledVector(bA,i),xA.distanceTo(n)}function fj(e,t){let n=new vA(e,t);return{get enemies(){return n.enemies},reset:()=>n.reset(),update:(e,t)=>n.update(e,t),onUnitDestroyed:e=>n.onUnitDestroyed(e),onEnemyHit:(e,t,r)=>n.onEnemyHit(e,t,r),jumpToWave:e=>n.jumpToWave(e),get bossEncounter(){return n.boss},hudInfo:()=>n.hudInfo()}}function pj(){let e=new uj;return function(e){Sk=e}(e),e}var mj=Math.PI/180,hj={deckY:19,deckThicknessM:1.4,draftM:11,waterlineHalfBeamM:19,bowZ:-172,sternZ:160,deckOutline:[-6,-172,-16,-158,-24,-128,-31,-92,-44,-62,-45,-30,-39,18,-26,96,-21,140,-17,160,24,160,30,148,31,60,30,-40,26,-112,18,-150,6,-172],landing:{startX:4,startZ:160,angleDeg:9,halfWidthM:13,lengthM:215,wiresS:[52,64,76,88],aimS:70},catapults:[{x:9,z0:-62,z1:-165},{x:-11,z0:-70,z1:-160}],island:{x0:21,x1:30,z0:-6,z1:44,heightM:26},elevators:[[22,-96,31,-76],[22,-62,31,-42],[22,54,31,74],[-45,-50,-36,-30]]},gj={x:-Math.sin(hj.landing.angleDeg*mj),z:-Math.cos(hj.landing.angleDeg*mj)};function _j(e){return{x:hj.landing.startX+gj.x*e,z:hj.landing.startZ+gj.z*e}}function vj(e,t,n){let r=!1,i=e.length/2;for(let a=0,o=i-1;a<i;o=a++){let i=e[2*a],s=e[2*a+1],c=e[2*o],l=e[2*o+1];s>n!=l>n&&t<(c-i)*(n-s)/(l-s)+i&&(r=!r)}return r}var yj=rn===`low`;function bj(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296}function xj(e){let t=hj.deckOutline,n=t.length/2,r=1/0,i=-1/0;for(let a=0,o=n-1;a<n;o=a++){let n=t[2*a],s=t[2*a+1],c=t[2*o],l=t[2*o+1];if(s>e!=l>e){let t=n+(e-s)/(l-s)*(c-n);r=Math.min(r,t),i=Math.max(i,t)}}return r<=i?[r,i]:[0,0]}function Sj(e){let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}var Cj=2.4,wj=new U(5974566),Tj=new U(1974307),Ej=new U(8357517);function eM(){let e=hj,t=yj?26:44,n=e.deckY-Cj,r=[{y:-e.draftM,col:wj},{y:-e.draftM*.55,col:wj},{y:-1,col:wj},{y:-.4,col:Tj},{y:1.1,col:Tj},{y:1.5,col:Ej},{y:n*.45,col:Ej},{y:n*.8,col:Ej},{y:n,col:Ej}],i=r.length,a=2*i,o=[],s=[],c=[],l=e.sternZ-.5,u=e.bowZ+.5;for(let c=0;c<=t;c++){let d=c/t,f=l+(u-l)*d,[p,m]=xj(f),h=Math.max(.4,Math.min(-p,m)-1),g=Sj((d-.5)/.5),_=e.waterlineHalfBeamM*(.82+.18*Sj(d/.25))*(1-.97*g**1.4),v=_*(.45-.35*g);for(let t=0;t<i;t++){let i=r[t].y,a;if(i<=-e.draftM*.55)a=v+(_*.92-v)*((i+e.draftM)/(e.draftM*.45));else if(i<=0)a=_*.92+_*.08*((i+e.draftM*.55)/(e.draftM*.55));else{let e=i/n;a=_+(Math.max(_,h)-_)*(1-(1-e)*(1-e))}let c=i<0?i*(1-.6*g**3):i,l=r[t].col;o.push(-a,c,f),s.push(l.r,l.g,l.b)}for(let e=i-1;e>=0;e--){let t=(c*a+e)*3;o.push(-o[t],o[t+1],f);let n=r[e].col;s.push(n.r,n.g,n.b)}}for(let e=0;e<t;e++){for(let t=0;t<a-1;t++){let n=e*a+t,r=n+a;c.push(n,n+1,r,n+1,r+1,r)}let t=e*a,n=e*a+a-1;c.push(n,t,n+a,t,t+a,n+a)}let d=(e,t)=>{for(let n=0;n<i-1;n++){let r=e*a+n,i=r+1,o=e*a+(a-1-n),s=o-1;t?c.push(r,i,s,r,s,o):c.push(r,s,i,r,o,s)}};d(0,!1),d(t,!0);let f=new lu;return f.setAttribute(`position`,new W(o,3)),f.setAttribute(`color`,new W(s,3)),f.setIndex(c),f.computeVertexNormals(),f}function tM(e=0){let t=hj.deckOutline,n=new up;for(let r=0;r<t.length;r+=2){let i=t[r]*(1-e/50),a=t[r+1];r===0?n.moveTo(i,-a):n.lineTo(i,-a)}return n.closePath(),n}function nM(){let e=hj.deckOutline,t={minX:1/0,maxX:-1/0,minZ:1/0,maxZ:-1/0};for(let n=0;n<e.length;n+=2)t.minX=Math.min(t.minX,e[n]),t.maxX=Math.max(t.maxX,e[n]),t.minZ=Math.min(t.minZ,e[n+1]),t.maxZ=Math.max(t.maxZ,e[n+1]);return t}function rM(e){let t=yj?384:768,n=yj?1536:3072,r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`),a=t/(e.maxX-e.minX),o=n/(e.maxZ-e.minZ);i.fillStyle=`#3a3d41`,i.fillRect(0,0,t,n);let s=bj(7);for(let e=0;e<(yj?5e3:16e3);e++){let e=50+Math.floor(s()*22);i.fillStyle=`rgba(${e},${e+2},${e+5},0.35)`,i.fillRect(s()*t,s()*n,1+s()*3,1+s()*3)}i.setTransform(a,0,0,o,-e.minX*a,-e.minZ*o);for(let t=0;t<60;t++)i.fillStyle=`rgba(${s()<.5?`20,22,24`:`80,84,88`},0.06)`,i.fillRect(e.minX+s()*(e.maxX-e.minX),e.minZ+s()*(e.maxZ-e.minZ),6+s()*20,10+s()*40);let c=hj.landing,l=Math.atan2(gj.x,gj.z);i.save(),i.translate(c.startX,c.startZ),i.rotate(-l);for(let e=0;e<90;e++){i.fillStyle=`rgba(18,18,20,0.10)`;let e=.4+s()*.5;i.fillRect((s()-.5)*10,40+s()*70,e,8+s()*40)}i.fillStyle=`#e8e8e2`;for(let e=0;e<c.lengthM;e+=6)i.fillRect(-c.halfWidthM-.25,e,.5,3.5),i.fillRect(c.halfWidthM-.25,e,.5,3.5);i.fillStyle=`#e8e8e2`;for(let e=4;e<c.lengthM;e+=9)i.fillRect(-.2,e,.4,5);for(let e=0;e<10;e++)i.fillStyle=e%2?`#e8e8e2`:`#b0302a`,i.fillRect(-c.halfWidthM+e*2*c.halfWidthM/10,.5,2*c.halfWidthM/10,2);i.fillStyle=`#e8e8e2`,i.fillRect(-6.5,c.aimS-3,1.6,6),i.fillRect(4.9,c.aimS-3,1.6,6);for(let e of c.wiresS)i.fillStyle=`#e8e8e2`,i.fillRect(-c.halfWidthM,e-.45,2*c.halfWidthM,.9),i.fillStyle=`#16181a`,i.fillRect(-c.halfWidthM,e-.2,2*c.halfWidthM,.4),i.fillStyle=`#e0b52a`,i.fillRect(-c.halfWidthM-1.6,e-.7,1.4,1.4),i.fillRect(c.halfWidthM+.2,e-.7,1.4,1.4);i.restore();for(let e of hj.catapults){let t=e.z0-e.z1;i.fillStyle=`#1b1d1f`,i.fillRect(e.x-.35,e.z1,.7,t),i.fillStyle=`#d8b030`,i.fillRect(e.x-1.6,e.z1,.25,t),i.fillRect(e.x+1.35,e.z1,.25,t),i.fillStyle=`#e8e8e2`,i.fillRect(e.x-3,e.z0-.3,6,.6),i.fillRect(e.x-.3,e.z1,.6,3),i.fillStyle=`#4a4c4a`,i.fillRect(e.x-6,e.z0+6,12,5),i.fillStyle=`#d8b030`;for(let t=0;t<6;t++)i.fillRect(e.x-6+t*2,e.z0+6,1,5)}for(let e of hj.elevators){let[t,n,r,a]=e;i.fillStyle=`#34373a`,i.fillRect(t,n,r-t,a-n),i.strokeStyle=`#d8b030`,i.lineWidth=.5,i.setLineDash([1.5,1.5]),i.strokeRect(t+.4,n+.4,r-t-.8,a-n-.8)}i.setLineDash([]),i.strokeStyle=`#b0302a`,i.lineWidth=.4;let u=_j(0),d=_j(c.lengthM);i.beginPath(),i.moveTo(u.x+c.halfWidthM+2,u.z),i.lineTo(d.x+(c.halfWidthM+2)*Math.cos(c.angleDeg*mj),d.z-(c.halfWidthM+2)*Math.sin(c.angleDeg*mj)),i.stroke(),i.strokeStyle=`#c9a42a`,i.lineWidth=.25;for(let e=-150;e<150;e+=26)i.beginPath(),i.moveTo(19,e),i.lineTo(28,e+6),i.stroke();i.strokeStyle=`rgba(232,232,226,0.85)`,i.lineWidth=.35,i.setLineDash([3,3]),i.beginPath();let f=hj.deckOutline;for(let e=0;e<f.length;e+=2){let t=f[e]*.96,n=f[e+1]*.985;e===0?i.moveTo(t,n):i.lineTo(t,n)}i.closePath(),i.stroke(),i.setLineDash([]);let p=new of(r);return p.colorSpace=aa,p.anisotropy=yj?2:8,p}function iM(e,t){let n=hj,r=nM(),i=new xm(tM(),{depth:3,bevelEnabled:!1,curveSegments:1});i.rotateX(-Math.PI/2),i.translate(0,n.deckY-3,0);let a=new G(i,new hh({color:7304828,roughness:.7,metalness:.25}));a.castShadow=t,a.receiveShadow=t,e.add(a);let o=new nh(tM(),1);o.rotateX(-Math.PI/2),o.translate(0,n.deckY+.03,0);let s=o.getAttribute(`position`),c=o.getAttribute(`uv`);for(let e=0;e<s.count;e++)c.setXY(e,(s.getX(e)-r.minX)/(r.maxX-r.minX),1-(s.getZ(e)-r.minZ)/(r.maxZ-r.minZ));c.needsUpdate=!0;let l=new G(o,new hh({map:rM(r),roughness:.9,metalness:.05}));l.receiveShadow=t,e.add(l)}function aM(e,t,n,r,i,a,o,s){let c=new G(new K(e,t,n),o);return c.position.set(r,i,a),s.add(c),c}function oM(e,t){let n=hj.island,r=hj.deckY,i=new hh({color:8752275,roughness:.65,metalness:.3}),a=new hh({color:2764339,roughness:.6,metalness:.4}),o=new hh({color:857112,roughness:.08,metalness:.9}),s=new sc,c=(n.x0+n.x1)/2,l=n.x1-n.x0,u=n.z1-n.z0,d=(n.z0+n.z1)/2;aM(l,8,u,c,r+4,d,i,s),aM(l-1,6,u-8,c,r+11,d-2,i,s),aM(l+.6,3.2,u*.45,c-.3,r+15.6,d-6,i,s),aM(l+.7,1.1,u*.45+.1,c-.3,r+16.2,d-6,o,s),aM(l-1.2,2.8,u*.34,c,r+18.6,d-7,i,s),aM(l-1.1,.9,u*.34+.1,c,r+19,d-7,o,s);let f=(e,t,n)=>{let i=aM(5,5,.4,e,r+11.5,t,a,s);i.rotation.y=n,i.rotation.x=-12*mj};f(n.x0-.1,d-13,-Math.PI/2),f(n.x0-.1,d+9,-Math.PI/2),f(c,n.z0+3.9,0),yj||f(c,n.z1-7.9,Math.PI);let p=c,m=d-4,h=new G(new df(.35,.6,16,6),i);if(h.position.set(p,r+28,m),s.add(h),aM(9,.3,.3,p,r+30,m,i,s),!yj){aM(6,.25,.25,p,r+33,m,i,s);let e=new G(new df(.18,.25,9,5),i);e.position.set(p,r+24.5,m+3),e.rotation.x=-.35,s.add(e);for(let e=0;e<4;e++){let t=new G(new df(.06,.06,3+e,4),a);t.position.set(n.x0+1+e*2,r+22+(3+e)/2,n.z1-4),s.add(t)}}let g=new sc;g.position.set(p,r+36.4,m);let _=new G(new K(5.5,1.2,.35),a);return _.position.z=.4,g.add(_),g.add(new G(new df(.4,.4,.8,6),i)),s.add(g),s.traverse(e=>{e.isMesh&&(e.castShadow=t,e.receiveShadow=t)}),e.add(s),g}function sM(e,t){let n=new hh({color:1382427,roughness:.9,metalness:.1}),r=new hh({color:8028552,roughness:.7,metalness:.3});for(let t of hj.elevators){let[r,i,a,o]=t,s=(i+o)/2,[c,l]=xj(s),u=r>0?1:-1,d=Math.min(Math.abs(u>0?Math.min(l,r):Math.max(c,a)),Math.abs(u>0?l:c))-3.2;aM(1,7,o-i-3,u*d,hj.deckY-7,s,n,e)}for(let n of[-70,-40,-10,20,60]){let[i]=xj(n),a=aM(Math.max(2,-i-22),3,6,(i-22)/2+1,hj.deckY-4,n,r,e);a.castShadow=t}for(let[n,i]of[[-18,150],[22,150],[-12,-150],[14,-140]])aM(3,2,3,n,hj.deckY-3.5,i,r,e).castShadow=t}function cM(e,t){let n=new hh({color:9344411,roughness:.55,metalness:.35}),r=new hh({color:1712680,roughness:.1,metalness:.8}),i=(()=>{let e=new sc,t=new G(new df(.7,.9,14,6),n);t.rotation.x=Math.PI/2,e.add(t);let i=new G(new df(.05,.7,3,6),n);i.rotation.x=-Math.PI/2,i.position.z=-8.5,e.add(i);let a=new up;a.moveTo(0,-2),a.lineTo(4.2,2.6),a.lineTo(4.2,4),a.lineTo(0,4),a.lineTo(-4.2,4),a.lineTo(-4.2,2.6),a.closePath();let o=new nh(a);o.rotateX(-Math.PI/2);let s=new G(o,n);s.position.set(0,0,.5),s.material.side=2,e.add(s);for(let t of[-1,1]){let r=new G(new K(.15,2.4,2.4),n);r.position.set(t*1.2,1.4,5.8),r.rotation.z=t*.3,e.add(r)}let c=new G(new K(.9,.6,2.4),r);return c.position.set(0,.8,-4.5),e.add(c),e})(),a=yj?[[25.5,92,-40],[25.5,112,-40]]:[[25.5,84,-40],[25.5,102,-40],[25.5,120,-40],[25,138,-35],[22,-128,30]];for(let[n,r,o]of a){let a=i.clone();a.position.set(n,hj.deckY+1.6,r),a.rotation.y=o*mj,a.scale.setScalar(.85),a.traverse(e=>{e.isMesh&&(e.castShadow=t)}),e.add(a)}}function lM(){let e=document.createElement(`canvas`);e.width=128,e.height=512;let t=e.getContext(`2d`),n=t.createImageData(128,512),r=bj(3),i=new Float32Array(128);for(let e=0;e<128;e++)i[e]=.5+.5*r();for(let e=0;e<512;e++)for(let t=0;t<128;t++){let a=Math.abs(t/127-.5)*2,o=r(),s=Math.exp(-a*a*5),c=Math.exp(-((a-.85)*(a-.85))*120),l=Math.min(1,(s*1.3+c*1)*(.6+.4*i[t])*(.7+.3*o)),u=(e*128+t)*4;n.data[u]=n.data[u+1]=n.data[u+2]=255,n.data[u+3]=Math.floor(l*255)}t.putImageData(n,0,0);let a=new of(e);return a.wrapT=un,a.colorSpace=aa,a}function uM(e){let t=lM(),n=yj?450:700,r=[],i=[],a=[],o=[];for(let e=0;e<=24;e++){let t=e/24,s=hj.sternZ-6+t*n,c=22+70*t**.8,l=(1-t)**1.6*Sj(t*12+.3);for(let e of[-1,1])r.push(e*c,.12,s),i.push(e<0?0:1,t*3),a.push(1,1,1,l);if(e<24){let t=e*2;o.push(t,t+2,t+1,t+1,t+2,t+3)}}for(let e of[-1,1]){let t=r.length/3;for(let n=0;n<=10;n++){let s=n/10,c=hj.bowZ+6+s*230,l=e*(2+s*30+Math.min(hj.waterlineHalfBeamM,s*160)),u=3+s*10,d=(1-s)*Sj(s*8+.2);if(r.push(l-e*u*.3,.14,c,l+e*u,.14,c),i.push(.35,s*2,.9,s*2),a.push(1,1,1,d,1,1,1,d*.4),n<10){let r=t+n*2;e>0?o.push(r,r+2,r+1,r+1,r+2,r+3):o.push(r,r+1,r+2,r+1,r+3,r+2)}}}let s=new lu;s.setAttribute(`position`,new W(r,3)),s.setAttribute(`uv`,new W(i,2)),s.setAttribute(`color`,new W(a,4)),s.setIndex(o);let c=new G(s,new xu({map:t,vertexColors:!0,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return c.renderOrder=1,c.frustumCulled=!1,e.add(c),t}function dM(){let e=!yj,t=new sc;t.name=`carrier`;let n=new G(eM(),new hh({vertexColors:!0,roughness:.62,metalness:.3,side:2}));n.castShadow=e,n.receiveShadow=e,t.add(n),iM(t,e);let r=oM(t,e);sM(t,e),cM(t,e);let i=new sc;t.add(i);let a=uM(i);return{root:t,wake:i,animate(e){r.rotation.y=e*1.4,a.offset.y=-e*.02}}}var fM={default:`runway`,spawns:[{id:`runway`,type:`runway`,locked:!1,position:[-3530,4,3650],headingDeg:90,airborne:!1},{id:`carrier`,type:`carrier`,locked:!0,unlockMilestone:5,position:[7500,0,0],headingDeg:0,airborne:!1},{id:`highBase`,type:`highBase`,locked:!0,unlockMilestone:5,position:[-12650,1670,6750],headingDeg:90,airborne:!1},{id:`airStart`,type:`air`,locked:!0,unlockMilestone:5,position:[1500,1500,6500],headingDeg:0,airborne:!0,speedMs:140}]},pM=Math.PI*2,mM=400,hM=new H(0,1,0),gM=new H(1,0,0),_M=new H(0,0,1),vM=e=>Math.atan2(Math.sin(e),Math.cos(e)),yM=new H,bM=new H,xM=new H,SM=new H,CM=new lo,wM=new lo,TM=new lo;function EM(){let e=fM.spawns.find(e=>e.type===`carrier`),t=e?.headingDeg??0,n=e?.position[0]??7500,r=e?.position[2]??0;if(st(n,r)<-J.carrier.minDepthM)return{x:n,z:r,headingDeg:t};for(let e=1e3;e<=12e3;e+=1e3)for(let i=0;i<16;i++){let a=i/16*pM,o=n+Math.cos(a)*e,s=r+Math.sin(a)*e;if(Math.hypot(o,s)<J.playArea.radiusM*.8&&st(o,s)<-J.carrier.minDepthM)return{x:o,z:s,headingDeg:t}}return{x:n,z:r,headingDeg:t}}var eN=class{root=new sc;pos=new H;quat=new lo;vel=new H;angVel=new H;prevPos=new H;prevQuat=new lo;qInv=new lo;deckP0=new H;deckN=new H(0,1,0);heading=0;yawRate=0;turnDir=0;time=0;home=new H;states=new Map;model=dM();guide={distanceM:0,lateralM:0,heightErrM:0,lateralErrDeg:0,glideErrDeg:0,axisHeadingRad:0,glideSlopeRad:0,surfaceVel:new H};hud={distanceM:0,lateralErrDeg:0,glideErrDeg:0};constructor(){this.root.add(this.model.root);let e=EM();this.pos.set(e.x,0,e.z),this.home.set(e.x,0,e.z),this.heading=e.headingDeg*Y,this.applyPose(0),this.prevPos.copy(this.pos),this.prevQuat.copy(this.quat),this.render(1),x3(this),m6(this),g6(this)}blocked(e,t){let n=J.carrier,r=J.playArea.radiusM;return Math.max(0,st(e,t)+n.minDepthM)+Math.max(0,Math.hypot(e,t)-r*.85)}probeT=0;aheadBlocked=0;steer(e){let t=J.carrier,n=this.heading,r=t.probeAheadM;this.probeT-=e,this.probeT<=0&&(this.probeT=t.probeIntervalS,this.aheadBlocked=this.blocked(this.pos.x+Math.sin(n)*r,this.pos.z-Math.cos(n)*r));let i=this.pos.x-this.home.x,a=this.pos.z-this.home.z,o=Math.hypot(i,a),s=vM(Math.atan2(-i,a)-n),c=o>t.patrolRadiusM&&Math.abs(s)>t.patrolTurnUntilDeg*Y;if(this.aheadBlocked>0){if(this.turnDir===0){let e=35*Y,t=this.blocked(this.pos.x+Math.sin(n-e)*r,this.pos.z-Math.cos(n-e)*r),i=this.blocked(this.pos.x+Math.sin(n+e)*r,this.pos.z-Math.cos(n+e)*r);this.turnDir=i<=t?1:-1}}else c?this.turnDir===0&&(this.turnDir=s>=0?1:-1):this.turnDir=0;let l=this.turnDir*t.turnRateDegS*Y,u=t.yawAccelDegS2*Y*e;this.yawRate+=Math.max(-u,Math.min(u,l-this.yawRate)),this.heading=vM(this.heading+this.yawRate*e)}applyPose(e){let t=J.carrier,n=this.time,r=pM/t.rollPeriodS,i=pM/t.pitchPeriodS,a=pM/t.heavePeriodS,o=t.rollAmpDeg*Y*Math.sin(r*n)-this.yawRate*t.turnHeelGain,s=t.pitchAmpDeg*Y*Math.sin(i*n+1.1),c=t.rollAmpDeg*Y*r*Math.cos(r*n),l=t.pitchAmpDeg*Y*i*Math.cos(i*n+1.1);CM.setFromAxisAngle(hM,-this.heading),wM.setFromAxisAngle(gM,s),TM.setFromAxisAngle(_M,o),this.quat.copy(CM).multiply(wM).multiply(TM),this.qInv.copy(this.quat).invert();let u=Math.sin(this.heading),d=Math.cos(this.heading);this.vel.set(u*t.speedMs,t.heaveAmpM*a*Math.cos(a*n),-d*t.speedMs),e>0&&this.pos.addScaledVector(this.vel,e),this.pos.y=t.heaveAmpM*Math.sin(a*n),yM.set(l,0,c).applyQuaternion(CM),this.angVel.set(yM.x,-this.yawRate,yM.z),this.deckN.set(0,1,0).applyQuaternion(this.quat),this.deckP0.set(0,hj.deckY,0).applyQuaternion(this.quat).add(this.pos)}update(e){this.prevPos.copy(this.pos),this.prevQuat.copy(this.quat),this.time+=e,this.steer(e),this.applyPose(e);for(let[e,t]of this.states)t.respotPending?(t.respotPending=!1,e.crashed||this.spawnOnDeck(e)):t.phase===`none`&&(e.crashed||e.body.pos.distanceToSquared(this.pos)>mM*mM)&&this.states.delete(e)}render(e){this.root.position.lerpVectors(this.prevPos,this.pos,e),this.root.quaternion.slerpQuaternions(this.prevQuat,this.quat,e);let t=this.root.quaternion;yM.set(0,0,-1).applyQuaternion(t),CM.setFromAxisAngle(hM,Math.atan2(-yM.x,-yM.z)),TM.copy(t).invert(),this.model.wake.quaternion.copy(TM).multiply(CM),this.model.wake.position.set(0,-this.root.position.y,0).applyQuaternion(TM),this.model.animate(this.time)}toLocal(e,t){return t.copy(e).sub(this.pos).applyQuaternion(this.qInv)}toWorld(e,t,n,r){return r.set(e,t,n).applyQuaternion(this.quat).add(this.pos)}pointVel(e,t,n,r){return SM.set(e-this.pos.x,t-this.pos.y,n-this.pos.z),r.crossVectors(this.angVel,SM).add(this.vel)}dirWorld(e,t,n){return n.set(e,0,t).applyQuaternion(this.quat)}contact(e,t,n,r){let i=e-this.pos.x,a=n-this.pos.z;if(i*i+a*a>4e4||(yM.set(i,t-this.pos.y,a).applyQuaternion(this.qInv),yM.y<-hj.draftM)||!vj(hj.deckOutline,yM.x,yM.z))return!1;let o=this.deckN,s=hj.island;if(yM.x>s.x0&&yM.x<s.x1&&yM.z>s.z0&&yM.z<s.z1&&yM.y<hj.deckY+s.heightM)return r.height=t+1,r.surface=`deck`,r.hull=!0,this.pointVel(e,t,n,r.vel),!0;let c=this.deckP0.y-(o.x*(e-this.deckP0.x)+o.z*(n-this.deckP0.z))/o.y;return c<=r.height?!1:(r.height=c,r.surface=`deck`,r.hull=t<c-J.carrier.hullDepthM,this.pointVel(e,t,n,r.vel),!0)}stateOf(e){let t=this.states.get(e);return t||(t={phase:`none`,t:0,v0:0,parkedT:0,respotPending:!1,throttleReleased:!1},this.states.set(e,t)),t}spawnOnDeck(e){let t=hj.catapults[0],n=this.toWorld(t.x,hj.deckY,t.z0,bM),r=this.pointVel(n.x,n.y,n.z,xM);e.placeOnDeck(n,this.quat,r);let i=this.stateOf(e);i.phase=`hold`,i.t=0,i.parkedT=0,i.respotPending=!1}relVel(e,t){let n=e.body.pos;return this.pointVel(n.x,n.y,n.z,t),t.subVectors(e.body.vel,t)}isParkedOnDeck(e){return e.crashed||!e.gearResult.onDeck?!1:this.relVel(e,yM).length()<J.carrier.parkedSpeedMs}applyForces(e,t,n){let r=this.states.get(e);if(!(e.body.pos.distanceToSquared(this.pos)<mM*mM)){r&&(r.phase=`none`);return}let i=r??this.stateOf(e),a=J.carrier,o=e.body,s=o.mass,c=this.relVel(e,yM);if(i.phase===`hold`||i.phase===`launch`){let r=hj.catapults[0],l=this.toLocal(o.pos,bM),u=this.dirWorld(0,-1,xM),d=-(l.z-r.z0),f=l.x-r.x,p=c.dot(u),m=this.dirWorld(1,0,SM),h=c.dot(m),g;if(i.phase===`hold`)g=s*(-a.shuttleK*d-a.shuttleC*p),n.throttleUp>a.catapultTrigger&&(i.phase=`launch`,i.t=0);else{i.t+=t;let e=this.vel.dot(u),n=Math.max(0,a.catapultSpeedMs-e)/a.catapultStrokeS,r=Math.min(i.t,a.catapultStrokeS),o=.5*n*r*r,c=n*r;g=s*(n+a.shuttleK*(o-d)+a.shuttleC*(c-p)),g=Math.max(0,g),i.t>=a.catapultStrokeS&&(i.phase=`none`)}let _=s*(-a.shuttleK*f-a.shuttleC*h);o.force.addScaledVector(u,g).addScaledVector(m,_),!e.gearResult.onDeck&&i.phase===`hold`&&(i.phase=`none`)}else{if(i.phase===`none`&&e.controls.gear>.95&&e.spec.physics.gear.wheels.length>0){let t=nN(e);bM.copy(t).applyQuaternion(o.quat).add(o.pos);let r=this.toLocal(bM,bM),s=r.y-hj.deckY;if(s<a.hookEngageHeightM&&s>-a.hullDepthM){let e=hj.landing,t=r.x-e.startX,o=r.z-e.startZ,s=t*gj.x+o*gj.z,l=-t*gj.z+o*gj.x,u=e.wiresS;if(s>u[0]-4&&s<u[u.length-1]+4&&Math.abs(l)<e.halfWidthM){let e=this.dirWorld(gj.x,gj.z,xM);c.dot(e)>a.hookMinSpeedMs&&(i.phase=`arrest`,i.t=0,i.v0=Math.hypot(c.x,c.z),i.throttleReleased=n.throttleUp<a.catapultTrigger*.5)}}}if(i.phase===`arrest`){i.t+=t;let r=Math.hypot(c.x,c.z),l=i.v0*i.v0/(2*a.arrestDistanceM),u=Math.max(0,i.v0-l*i.t),d=u>0?s*(l+a.arrestVelGain*(r-u)):s*a.arrestVelGain*r*4;u===0&&(d+=Math.max(0,e.aeroTel.thrustN)),d=Math.max(0,Math.min(s*a.arrestMaxG*J.physics.gravity,d)),r>.001&&(o.force.x-=c.x/r*d,o.force.z-=c.z/r*d),n.throttleUp<a.catapultTrigger*.5&&(i.throttleReleased=!0),u===0&&r<1&&i.throttleReleased&&n.throttleUp>a.catapultTrigger&&(i.phase=`none`),!e.gearResult.onDeck&&i.t>1.5&&(i.phase=`none`)}i.parkedT=e.gearResult.onDeck&&Math.hypot(c.x,c.z)<a.parkedSpeedMs&&n.throttleUp<.05?i.parkedT+t:0,i.parkedT>a.respotDelayS&&(i.parkedT=0,i.respotPending=!0)}}guidance(e,t){if(e.crashed||e.tel.onGround)return!1;let n=J.carrier,r=hj.landing,i=e.spec.physics.gear.wheels,a=0;for(let e=0;e<i.length;e++)a=Math.min(a,i[e].pos[1]);let o=_j(r.aimS),s=this.toWorld(o.x,hj.deckY-a,o.z,bM),c=this.dirWorld(gj.x,gj.z,xM);c.y=0,c.normalize();let l=e.body.pos.x-s.x,u=e.body.pos.y-s.y,d=e.body.pos.z-s.z,f=-(l*c.x+d*c.z);if(f<-20||f>n.approachMaxDistM)return!1;let p=l*-c.z+d*c.x,m=n.approachMaxAngleDeg*Y,h=Math.max(f,40),g=Math.atan2(p,h),_=Math.atan2(c.x,-c.z),v=n.glideSlopeDeg*Y,y=Math.atan2(u,h)-v;return f>60&&(Math.abs(g)>m||Math.abs(y)>m)||Math.abs(vM(e.tel.heading-_))>m?!1:(t.distanceM=f,t.lateralM=p,t.heightErrM=u-f*Math.tan(v),t.lateralErrDeg=g/Y,t.glideErrDeg=y/Y,t.axisHeadingRad=_,t.glideSlopeRad=v,this.pointVel(s.x,s.y,s.z,t.surfaceVel),!0)}approach(e){return this.guidance(e,this.guide)?(this.hud.distanceM=this.guide.distanceM,this.hud.lateralErrDeg=this.guide.lateralErrDeg,this.hud.glideErrDeg=this.guide.glideErrDeg,this.hud):null}},tN=new H;function nN(e){let t=e.spec.physics,n=0;for(let e of t.gear.wheels)n=Math.min(n,e.pos[1]);let r=0;for(let e of t.crashPoints)r=Math.max(r,e[2]);return tN.set(0,n-.1,r*.8)}function rN(){return new eN}var iN={_doc:`Upgradable parts. No level cap. cost(L→L+1) = round(baseCost * costGrowth^L / costRound) * costRound. Effects are applied in order, part by part (PART_IDS order). With g(L) = 1 + gain * L^exponent (exponent < 1 = diminishing returns, still unbounded): 'mul' multiplies the value by g, 'div' divides it by g, 'add' sets value = (spec value or default) + gain * L^exponent, 'approach' moves the value toward 'target' without ever reaching it: target - (target - v) / g, 'steps' adds 'amount' at each level of 'levels' then every 'every' levels after the last one (no cap), 'fractionOf' sets value = spec[of] * (base + gain * (L - unlockLevel)^exponent) once L >= unlockLevel (unchanged below), 'wingScale' scales the wing area by g, the span by g^spanShare and the chords by g^(1-spanShare), keeping shape, hit zones and crash points in sync. 'round': true rounds the result (counts); 'skipIfMissing': true leaves an absent optional field alone (e.g. no missiles). Display 'unit' is an id translated with workshop.unit.<id>; optional 'mulPath' multiplies the shown value by a second field (lock time = lockTimeS * lockTimeScale). Display 'unit' is an id translated with workshop.unit.<id>. 'notes' are shown on the card while the level is below 'untilLevel'.`,version:3,costRound:10,generations:{_doc:`Visual generation tier = 1 + number of thresholds <= the part level (extensible: add thresholds for tiers 4-6).`,part:`airframe`,thresholds:[3,6,9]},upgradeAll:{_doc:`One purchase = +1 level on every part. Price = sum of the separate prices * costFactor. Each purchase adds 1 to the cosmetic trim counter (shape.modules.trim).`,costFactor:1.15},hints:{_doc:`Imbalance hints (rough physics estimates on the built spec). At most maxShown, most severe first.`,maxShown:3,topSpeedAltitudeM:1500,engineVsAirframe:{_doc:`(estimated top speed / structuralLimitG) relative to the unupgraded aircraft, above this ratio.`,maxRatio:1.3},afterburnerVsCooling:{_doc:`Afterburner endurance ~ refEnduranceS * coolingScale * refThrustN / afterburnerThrustN, hint below minEnduranceS.`,refEnduranceS:12,refThrustN:5e3,minEnduranceS:8},pilotVsAirframe:{_doc:`structuralLimitG / pilot gToleranceG above this ratio.`,maxRatio:1.85},gunHeat:{_doc:`Continuous fire time to overheat = 1 / (mounts*rateHz*heatPerShot - coolPerS), hint below minFireS.`,minFireS:6},ammo:{_doc:`Seconds of continuous fire in the magazine = ammo / (mounts*rateHz), hint below minFireS.`,minFireS:25}},spawnUnlocks:{_doc:`Spawn unlocks (M5). A spawn is unlocked for good once a sortie clears 'wave' (best record), or bought early for 'price'. Buying needs the previous spawn of 'order' unlocked. 'free' spawns are always available. Reference income: clearing waves 1-3 pays ~860 $, 1-6 ~3300 $, 1-9 ~7000 $.`,free:[`runway`],order:[`carrier`,`highBase`,`airStart`],spawns:{carrier:{wave:3,price:600},highBase:{wave:6,price:1750},airStart:{wave:9,price:3500}}},parts:{airframe:{available:!0,icon:`🛩️`,baseCost:80,costGrowth:1.25,effects:[{op:`div`,path:`physics.massEmptyKg`,gain:.07,exponent:.85},{op:`div`,path:`physics.inertia.pitch`,gain:.07,exponent:.85},{op:`div`,path:`physics.inertia.yaw`,gain:.07,exponent:.85},{op:`div`,path:`physics.inertia.roll`,gain:.07,exponent:.85},{op:`div`,path:`physics.cd0Scale`,gain:.07,exponent:.85,default:1},{op:`mul`,path:`physics.structuralLimitG`,gain:.06,exponent:.85,default:7.5},{op:`mul`,path:`physics.durability.fuselage`,gain:.2,exponent:.85},{op:`mul`,path:`physics.durability.tail`,gain:.2,exponent:.85},{op:`add`,path:`shape.modules.armor`,gain:1,exponent:1,default:0},{op:`add`,path:`weapons.flares`,gain:1,exponent:1,round:!0,skipIfMissing:!0}],display:[{label:`workshop.stat.mass`,path:`physics.massEmptyKg`,unit:`kg`,scale:1,decimals:0},{label:`workshop.stat.drag`,path:`physics.cd0Scale`,unit:`pct`,scale:100,decimals:0,default:1},{label:`workshop.stat.structure`,path:`physics.structuralLimitG`,unit:`g`,scale:1,decimals:1,default:7.5},{label:`workshop.stat.hullArmor`,path:`physics.durability.fuselage`,unit:`hp`,scale:1,decimals:0},{label:`workshop.stat.flares`,path:`weapons.flares`,unit:`none`,scale:1,decimals:0,default:0}]},engine:{available:!0,icon:`⚙️`,baseCost:75,costGrowth:1.25,effects:[{op:`mul`,path:`physics.maxThrustN`,gain:.13,exponent:.85},{op:`fractionOf`,path:`physics.afterburnerThrustN`,of:`physics.maxThrustN`,unlockLevel:2,base:.3,gain:.04,exponent:.85},{op:`mul`,path:`physics.durability.engine`,gain:.1,exponent:.85}],display:[{label:`workshop.stat.thrust`,path:`physics.maxThrustN`,unit:`kN`,scale:.001,decimals:1},{label:`workshop.stat.afterburner`,path:`physics.afterburnerThrustN`,unit:`kN`,scale:.001,decimals:1,default:0},{label:`workshop.stat.engineArmor`,path:`physics.durability.engine`,unit:`hp`,scale:1,decimals:0}],notes:[{key:`workshop.note.afterburner`,untilLevel:2}]},wings:{available:!0,icon:`🪽`,baseCost:70,costGrowth:1.25,effects:[{op:`wingScale`,gain:.09,exponent:.85,spanShare:.65},{op:`mul`,path:`physics.durability.wingLeft`,gain:.2,exponent:.85},{op:`mul`,path:`physics.durability.wingRight`,gain:.2,exponent:.85},{op:`add`,path:`shape.modules.winglets`,gain:1,exponent:1,default:0}],display:[{label:`workshop.stat.wingArea`,path:`physics.wingAreaM2`,unit:`m2`,scale:1,decimals:1},{label:`workshop.stat.wingSpan`,path:`physics.wingSpanM`,unit:`m`,scale:1,decimals:1},{label:`workshop.stat.wingArmor`,path:`physics.durability.wingLeft`,unit:`hp`,scale:1,decimals:0}]},weapons:{available:!0,icon:`🎯`,baseCost:65,costGrowth:1.25,effects:[{op:`mul`,path:`weapons.gun.rateHz`,gain:.12,exponent:.85},{op:`mul`,path:`weapons.gun.damage`,gain:.15,exponent:.85},{op:`mul`,path:`weapons.gun.muzzleVelocityMs`,gain:.05,exponent:.85},{op:`div`,path:`weapons.gun.dispersionDeg`,gain:.1,exponent:.85},{op:`mul`,path:`weapons.gun.ammo`,gain:.15,exponent:.85,round:!0,skipIfMissing:!0},{op:`steps`,path:`weapons.missiles.count`,levels:[3,6,10],every:4,amount:1,skipIfMissing:!0},{op:`mul`,path:`weapons.missiles.damage`,gain:.05,exponent:.85,skipIfMissing:!0}],display:[{label:`workshop.stat.fireRate`,path:`weapons.gun.rateHz`,unit:`perSec`,scale:1,decimals:1},{label:`workshop.stat.damage`,path:`weapons.gun.damage`,unit:`none`,scale:1,decimals:1},{label:`workshop.stat.muzzleVelocity`,path:`weapons.gun.muzzleVelocityMs`,unit:`ms`,scale:1,decimals:0},{label:`workshop.stat.ammo`,path:`weapons.gun.ammo`,unit:`rounds`,scale:1,decimals:0},{label:`workshop.stat.missiles`,path:`weapons.missiles.count`,unit:`none`,scale:1,decimals:0},{label:`workshop.stat.missileDamage`,path:`weapons.missiles.damage`,unit:`none`,scale:1,decimals:0}]},cooling:{available:!0,icon:`❄️`,baseCost:70,costGrowth:1.25,effects:[{op:`mul`,path:`physics.coolingScale`,gain:.15,exponent:.85,default:1},{op:`mul`,path:`weapons.gun.coolPerS`,gain:.08,exponent:.85,default:0},{op:`div`,path:`weapons.gun.heatPerShot`,gain:.03,exponent:.85,default:0},{op:`mul`,path:`physics.cd0Scale`,gain:.012,exponent:.85,default:1},{op:`add`,path:`shape.modules.radiator`,gain:1,exponent:1,default:0}],display:[{label:`workshop.stat.engineCooling`,path:`physics.coolingScale`,unit:`pct`,scale:100,decimals:0,default:1},{label:`workshop.stat.gunCooling`,path:`weapons.gun.coolPerS`,unit:`pctPerSec`,scale:100,decimals:1,default:0},{label:`workshop.stat.drag`,path:`physics.cd0Scale`,unit:`pct`,scale:100,decimals:0,default:1}]},pilot:{available:!0,icon:`🧑‍✈️`,baseCost:75,costGrowth:1.25,effects:[{op:`mul`,path:`pilot.gToleranceG`,gain:.08,exponent:.85,default:4.5},{op:`mul`,path:`pilot.recoveryPerS`,gain:.15,exponent:.85,default:.5},{op:`approach`,path:`pilot.aimStability`,target:.95,gain:.25,exponent:.85,default:.3},{op:`approach`,path:`pilot.lockTimeScale`,target:.4,gain:.2,exponent:.85,default:1}],display:[{label:`workshop.stat.gTolerance`,path:`pilot.gToleranceG`,unit:`g`,scale:1,decimals:1,default:4.5},{label:`workshop.stat.recovery`,path:`pilot.recoveryPerS`,unit:`pctPerSec`,scale:100,decimals:0,default:.5},{label:`workshop.stat.aimStability`,path:`pilot.aimStability`,unit:`pct`,scale:100,decimals:0,default:.3},{label:`workshop.stat.lockTime`,path:`weapons.missiles.lockTimeS`,mulPath:`pilot.lockTimeScale`,mulDefault:1,unit:`s`,scale:1,decimals:2}]}}},aN=[`airframe`,`engine`,`wings`,`weapons`,`cooling`,`pilot`],oN=iN,sN=oN.hints,cN=oN.spawnUnlocks;function lN(e){return oN.parts[e]}var uN=e=>{let t=oN.costRound;return Math.max(t,Math.round(e/t)*t)};function dN(e,t){let n=oN.parts[e];return uN(n.baseCost*n.costGrowth**+t)}var fN=()=>aN.filter(e=>oN.parts[e].available);function pN(e){let t=0;for(let n of fN())t+=dN(n,e[n]??0);return uN(t*oN.upgradeAll.costFactor)}function mN(e){let t=1;for(let n of oN.generations.thresholds)e>=n&&t++;return t}var hN=(e,t)=>e.gain*Math.max(0,t)**+e.exponent;function gN(e,t,n=0){let r=e;for(let e of t.split(`.`)){if(typeof r!=`object`||!r)return n;r=r[e]}return typeof r==`number`&&Number.isFinite(r)?r:n}function _N(e,t,n){let r=t.split(`.`),i=e;for(let e=0;e<r.length-1;e++){let t=i[r[e]];if(t===void 0&&(t={},i[r[e]]=t),typeof t!=`object`||!t)return;i=t}i[r[r.length-1]]=n}function vN(e,t,n){let r=t**+n,i=t**(1-n),a=e.physics,o=a.wingSpanM/2;a.wingAreaM2*=t,a.wingSpanM*=r;let s=e.shape.wing;s.spanM*=r,s.rootChordM*=i,s.tipChordM*=i;let c=o/2,l=e=>{Math.abs(e[0])>c&&(e[0]*=r)};for(let e of a.hitZones)(e.part===`wingLeft`||e.part===`wingRight`)&&(l(e.a),l(e.b),e.r*=i);for(let e of a.crashPoints)l(e);a.boundRadiusM=Math.max(a.boundRadiusM,a.boundRadiusM*r)}function yN(e,t){let n=0;for(let r of e.levels)t>=r&&n++;let r=e.levels[e.levels.length-1]??0;return e.every>0&&t>r&&(n+=Math.floor((t-r)/e.every)),n}function bN(e,t,n){if(`skipIfMissing`in t&&t.skipIfMissing&&!function(e,t){return Number.isFinite(gN(e,t,NaN))}(e,t.path))return;let r=t.op===`steps`?0:hN(t,n);switch(t.op){case`wingScale`:vN(e,1+r,t.spanShare);return;case`mul`:case`div`:case`add`:{let n=gN(e,t.path,t.default??0),i=t.op===`mul`?n*(1+r):t.op===`div`?n/(1+r):n+r;_N(e,t.path,t.round?Math.round(i):i);return}case`steps`:_N(e,t.path,gN(e,t.path,t.default??0)+t.amount*yN(t,n));return;case`approach`:{let n=gN(e,t.path,t.default??0);_N(e,t.path,t.target-(t.target-n)/(1+r));return}case`fractionOf`:{if(n<t.unlockLevel)return;let r=t.base+hN(t,n-t.unlockLevel);_N(e,t.path,gN(e,t.of,0)*r)}}}function xN(e,t,n=0){let r=structuredClone(e);for(let e of aN){let n=t[e]??0;if(!(n<=0))for(let t of oN.parts[e].effects)bN(r,t,n)}return r.generation=Math.max(e.generation??1,mN(t[oN.generations.part]??0)),n>0&&_N(r,`shape.modules.trim`,n),r}var SN=class extends gc{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new K;e.deleteAttribute(`uv`);let t=new hh({side:1}),n=new hh,r=new t_(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new G(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new _d(e,n,6),o=new oc;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new G(e,CN(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new G(e,CN(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new G(e,CN(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new G(e,CN(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new G(e,CN(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new G(e,CN(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function CN(e){return new _h({color:0,emissive:0xffffff,emissiveIntensity:e})}var wN={throttle:.35,gearExtension:0,afterburner:0,gLoad:1,speedMs:0},TN=6,EN=.45,eP=32,tP=new H(0,.42,1).normalize(),nP=.62,rP=`#9aa7b4`,iP=`#4fd18b`,aP=e=>{let t=document.createElement(`div`);t.style.cssText=`position:relative;width:100%;height:100%;min-height:120px;overflow:hidden;`;let n=new S4({antialias:!0,alpha:!0,powerPreference:`low-power`});n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.setClearColor(0,0),n.outputColorSpace=aa,n.toneMapping=4;let r=n.domElement;r.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;`,t.appendChild(r);let i=(e,n)=>{let r=document.createElement(`div`);return r.textContent=e,r.style.cssText=`position:absolute;left:0;top:0;transform:translate(-50%,0);pointer-events:none;white-space:nowrap;font:600 12px/1.2 system-ui,sans-serif;letter-spacing:0.06em;text-transform:uppercase;padding:3px 9px;border-radius:999px;color:${n};border:1px solid ${n};background:rgba(10,16,24,0.55);display:none;`,t.appendChild(r),r},a=i(Z(`visuals.before`),rP),o=i(Z(`visuals.after`),iP);e.appendChild(t);let s=new gc,c=new m1(n),l=c.fromScene(new SN,.04);c.dispose(),s.environment=l.texture,s.environmentIntensity=.55,s.add(new mg(`#cfe6ff`,`#3d5a40`,.8));let u=new i_(`#fff3df`,2.4);u.position.set(6,10,8),s.add(u);let d=new Eg(eP,1,.1,500),f=new th(.92,1,48);f.rotateX(-Math.PI/2);let p=new xu({color:rP,transparent:!0,opacity:.35,depthWrite:!1}),m=new xu({color:iP,transparent:!0,opacity:.7,depthWrite:!1}),h=new G(f,p),g=new G(f,m);s.add(h,g);let _=new Map,v=e=>{let t=JSON.stringify(e),n=_.get(t);if(n)return _.delete(t),_.set(t,n),n;let r=y9(e);r.update(0,wN);let i=new il().setFromObject(r.root).getBoundingSphere(new tu);r.root.position.copy(i.center).negate();let a=new sc;a.add(r.root);let o={visual:r,pivot:a,radius:Math.max(i.radius,.5)};return _.set(t,o),o},y=e=>{for(let[t,n]of _){if(_.size<=TN)break;e.has(n)||(_.delete(t),n.visual.dispose())}},b=null,x=null,S=-.6,C=0,w=0,T=!1,E=0,D=0,O=!0,k=!0,A=()=>{let e=t.clientWidth,r=t.clientHeight;if(e===0||r===0)return!1;if((e!==C||r!==w)&&(C=e,w=r,n.setSize(e,r,!1),k=!0),!k)return!0;k=!1;let i=e/r;d.aspect=i;let a=Math.tan(eP*Math.PI/360),o=a*i,s=new H(1,0,0),c=new H().crossVectors(tP,s).normalize(),l=Math.max(b?.radius??1,x?.radius??0),u;if(b&&x){let e=i>=1,t=e?l*1.05:l*nP*1.25,n=e?s:c;b.pivot.position.copy(n).multiplyScalar(e?-t:t),x.pivot.position.copy(n).multiplyScalar(e?t:-t);let r=e?t+l:l,d=(e?0:t)+l*nP*1.2;u=Math.max(r/o,d/a)+l*.5}else b&&b.pivot.position.set(0,0,0),u=Math.max(l/o,l*nP/a)+l*.5;u*=1.06,d.position.copy(tP).multiplyScalar(u),d.near=Math.max(.05,u-l*4),d.far=u+l*4,d.lookAt(0,0,0),d.updateProjectionMatrix();for(let[e,t]of[[h,b],[g,x]])e.visible=!!t,t&&(e.position.set(t.pivot.position.x,t.pivot.position.y-t.radius*.38,t.pivot.position.z),e.scale.setScalar(t.radius*.95));return h.visible=!!b&&!!x,!0},j=new H,M=(e,t)=>{if(!t||!x){e.style.display=`none`;return}j.set(t.pivot.position.x,t.pivot.position.y-t.radius*.62,t.pivot.position.z).project(d);let n=(j.x*.5+.5)*C,r=Math.min((-j.y*.5+.5)*w,w-24);e.style.display=`block`,e.style.left=`${n.toFixed(1)}px`,e.style.top=`${r.toFixed(1)}px`},N=e=>{if(E=0,T)return;let t=D?Math.min((e-D)/1e3,.1):0;if(D=e,A()&&b){S+=t*EN;for(let e of[b,x])e&&(e.pivot.rotation.y=S,e.visual.update(t,wN));n.render(s,d),M(a,b),M(o,x)}P()},ee=()=>O&&!document.hidden&&t.isConnected;function P(){T||E||!ee()?ee()||(D=0):E=requestAnimationFrame(N)}let F=new ResizeObserver(()=>{k=!0,P()});F.observe(t);let te=new IntersectionObserver(e=>{O=e.some(e=>e.isIntersecting),P()});te.observe(t);let ne=()=>P();return document.addEventListener(`visibilitychange`,ne),{show(e,t){if(T)return;let n=v(e),r=t?v(t):null,i=new Set([n]);r&&r!==n&&i.add(r);for(let e of[b,x])e&&!i.has(e)&&s.remove(e.pivot);b=n,x=r&&r!==n?r:null,s.add(n.pivot),x&&s.add(x.pivot),y(i),k=!0,P()},dispose(){if(!T){T=!0,E&&cancelAnimationFrame(E),E=0,F.disconnect(),te.disconnect(),document.removeEventListener(`visibilitychange`,ne);for(let e of _.values())e.visual.dispose();_.clear(),f.dispose(),p.dispose(),m.dispose(),l.dispose(),n.dispose(),n.forceContextLoss(),t.remove()}}}};function oP(e,t){let{atmosphere:n,aero:r,physics:i}=J,a=e.physics,o=n.rho0*Math.exp(-t/n.scaleHeightM),s=(a.maxThrustN+(a.afterburnerThrustN??0))*(o/n.rho0)**+n.thrustLapse,c=a.massEmptyKg*i.gravity,l=a.wingSpanM*a.wingSpanM/a.wingAreaM2,u=r.cd0*(a.cd0Scale??1),d=e=>{let t=.5*o*e*e*a.wingAreaM2,n=c/t;return t*(u+n*n/(Math.PI*r.oswald*l))},f=60,p=600;if(d(p)<s)return{speedMs:p,rho:o};for(let e=0;e<40;e++){let e=(f+p)/2;d(e)>s?p=e:f=e}return{speedMs:f,rho:o}}function sP(e){let t=e.physics.afterburnerThrustN??0;if(t<=0)return 1/0;let n=sN.afterburnerVsCooling;return n.refEnduranceS*(e.physics.coolingScale??1)*n.refThrustN/t}function cP(e,t){return oP(e,sN.topSpeedAltitudeM).speedMs/t}function lP(e,t){let n=sN,r=[],i=e.physics.structuralLimitG,a=t.physics.structuralLimitG;if(i&&i>0&&a&&a>0){let o=cP(e,i)/cP(t,a)/n.engineVsAirframe.maxRatio;if(o>1&&r.push({id:`engineVsAirframe`,severity:o,suggest:`airframe`,params:{g:Math.round(i*10)/10}}),e.pilot){let t=i/e.pilot.gToleranceG/n.pilotVsAirframe.maxRatio;t>1&&r.push({id:`pilotVsAirframe`,severity:t,suggest:`pilot`,params:{g:Math.round(e.pilot.gToleranceG*10)/10}})}}let o=sP(e);o<n.afterburnerVsCooling.minEnduranceS&&r.push({id:`afterburnerVsCooling`,severity:n.afterburnerVsCooling.minEnduranceS/o,suggest:`cooling`,params:{s:Math.round(o)}});let s=function(e){let t=e.weapons.gun,n=t.mounts.length*t.rateHz*(t.heatPerShot??0)-(t.coolPerS??0);return n>0?1/n:1/0}(e);s<n.gunHeat.minFireS&&r.push({id:`gunHeat`,severity:n.gunHeat.minFireS/s,suggest:`cooling`,params:{s:Math.round(s)}});let c=function(e){let t=e.weapons.gun,n=t.mounts.length*t.rateHz;return t.ammo===void 0||n<=0?1/0:t.ammo/n}(e);return c<n.ammo.minFireS&&r.push({id:`ammo`,severity:n.ammo.minFireS/c,suggest:`weapons`,params:{s:Math.round(c)}}),r.sort((e,t)=>t.severity-e.severity),r.slice(0,n.maxShown)}var uP={stickThreshold:.5,repeatDelayS:.35,repeatIntervalS:.12,flashMs:450},dP={a:0,b:1,start:9,up:12,down:13};function fP(e){return typeof e.buy==`function`}var pP=new Map;function mP(e,t){let n=pP.get(t);return n||(n=new Intl.NumberFormat(a8,{minimumFractionDigits:t,maximumFractionDigits:t}),pP.set(t,n)),n.format(e)}var hP=e=>mP(e,0),gP=(e,t)=>gN(t,e.path,e.default??0)*(e.mulPath?gN(t,e.mulPath,e.mulDefault??1):1)*e.scale,_P=(e,t)=>e.default!==void 0||Number.isFinite(gN(t,e.path,NaN));function vP(e,t,n){if(!_P(e,t))return``;let r=gP(e,t),i=gP(e,n),a=Z(`workshop.unit.${e.unit}`);return`<div class="ws-stat"><span class="ws-stat-label">${Z(e.label)}</span>
    <span class="ws-stat-val">${mP(r,e.decimals)} → <b>${mP(i,e.decimals)}</b>${a?` `+a:``}</span></div>`}var yP=12,bP=({container:e,progression:t,baseSpec:n,lastRun:r,onClose:i})=>{let a=r&&fP(t)?t.newlyUnlocked:[],o=a.length?`<span class="ws-unlocked">${Z(`unlock.toast`,{names:a.map(e=>Z(`spawn.${e}.name`)).join(`, `)})}</span>`:``,s=document.createElement(`div`);s.className=`workshop`,s.innerHTML=`
    <div class="ws-header">
      <h1>${Z(`workshop.title`)}</h1>
      <div class="ws-money"></div>
    </div>
    ${r?`<div class="ws-run"><span class="ws-run-title">${Z(`workshop.lastRun`)}</span>
            <span>${Z(`workshop.run.waves`,{n:r.wavesCleared})}</span>
            <span>${Z(`workshop.run.kills`,{n:r.kills})}</span>
            <span class="ws-gain">${Z(`workshop.run.money`,{amount:hP(r.moneyEarned)})}</span>
            ${o}</div>`:``}
    <div class="ws-body">
      <div class="ws-preview"></div>
      <div class="ws-side">
        <div class="ws-hints"></div>
        <div class="ws-list"></div>
        <div class="ws-footer">
          <button class="ws-back">${Z(`workshop.leave`)}</button>
          <span class="ws-hint">${Z(`workshop.hint`)}</span>
        </div>
      </div>
    </div>`,e.appendChild(s);let c=s.querySelector(`.ws-money`),l=s.querySelector(`.ws-list`),u=s.querySelector(`.ws-back`),d=aP(s.querySelector(`.ws-preview`)),f=fP(t),p=s.querySelector(`.ws-hints`),m=()=>fP(t)?t.trim:0,h=(e,r)=>fP(t)?t.previewSpec(n,e,r):xN(n,e,r),g=[],_=(e,t)=>{g.push(e),e.button.addEventListener(`click`,n=>{n.stopPropagation(),O(g.indexOf(e)),t()}),e.el.addEventListener(`pointerenter`,t=>{t.pointerType===`mouse`&&O(g.indexOf(e))}),e.el.addEventListener(`click`,()=>O(g.indexOf(e)))};if(f){let e=document.createElement(`div`);e.className=`ws-part ws-all`,e.innerHTML=`
      <div class="ws-part-head">
        <span class="ws-icon">⭐</span>
        <span class="ws-name">${Z(`workshop.all.name`)}</span>
        <span class="ws-level"></span>
      </div>
      <div class="ws-desc">${Z(`workshop.all.desc`)}</div>
      <div class="ws-stats"></div>
      <button class="ws-buy"></button>`,l.appendChild(e),_({el:e,kind:`all`,part:null,button:e.querySelector(`.ws-buy`)},()=>j())}let v=aN.filter(e=>lN(e).available||lN(e).unlockMilestone!==void 0);for(let e of v){let t=lN(e),n=document.createElement(`div`);n.className=`ws-part`+(t.available?``:` locked`),n.innerHTML=`
      <div class="ws-part-head">
        <span class="ws-icon">${t.icon}</span>
        <span class="ws-name">${Z(`upgrade.${e}.name`)}</span>
        <span class="ws-level"></span>
        <span class="ws-badge" hidden>${Z(`workshop.badge`)}</span>
      </div>
      <div class="ws-desc">${Z(`upgrade.${e}.desc`)}</div>
      <div class="ws-stats"></div>
      <button class="ws-buy"></button>`,l.appendChild(n);let r=n.querySelector(`.ws-buy`),i={el:n,kind:`part`,part:e,button:r};t.available?_(i,()=>A(e)):(r.disabled=!0,r.textContent=`🔒 ${Z(`workshop.locked`,{n:t.unlockMilestone??0})}`)}if(f&&cN.order.length){let e=document.createElement(`div`);e.className=`ws-section`,e.textContent=Z(`unlock.section`),l.appendChild(e);for(let e of cN.order){let t=document.createElement(`div`);t.className=`ws-part ws-spawn`,t.innerHTML=`
        <div class="ws-part-head">
          <span class="ws-icon">📍</span>
          <span class="ws-name">${Z(`spawn.${e}.name`)}</span>
          <span class="ws-level"></span>
        </div>
        <div class="ws-desc">${Z(`spawn.${e}.desc`)}</div>
        <div class="ws-stats"></div>
        <button class="ws-buy"></button>`,l.appendChild(t),_({el:t,kind:`spawn`,part:null,spawn:e,button:t.querySelector(`.ws-buy`)},()=>M(e))}}let y={el:u,kind:`back`,part:null,button:u};g.push(y),u.addEventListener(`click`,()=>se()),u.addEventListener(`pointerenter`,e=>{e.pointerType===`mouse`&&O(g.length-1)});let b=t.buildSpec(n),x=0,S=``,C=e=>({...t.levels,[e]:t.levels[e]+1}),w=()=>{let e={...t.levels};for(let t of fN())e[t]+=1;return e};function T(e,n){let r=[];for(let t of lN(e).notes??[])n<t.untilLevel&&r.push(Z(t.key,{n:t.untilLevel}));if(e===`weapons`){let e=e=>h({...t.levels,weapons:e},0).weapons.missiles?.count??0,i=e(n);for(let t=n+2;t<=n+yP&&!(e(t-1)>i);t++)if(e(t)>i){r.push(Z(`workshop.note.missile`,{n:t}));break}}let i=function(e){let t=oN.generations.thresholds.find(t=>t>e);return t===void 0?null:{part:oN.generations.part,level:t,generation:mN(t)}}(n);return i&&i.part===e&&r.push(Z(`workshop.note.generation`,{g:i.generation,n:i.level})),r.map(e=>`<div class="ws-note">${e}</div>`).join(``)}function E(){b=t.buildSpec(n),c.textContent=Z(`workshop.money`,{amount:hP(t.money)});let e=lP(b,n);p.innerHTML=e.map(e=>`<div class="ws-hint-item"><span class="ws-hint-icon">⚠</span><span><b>${Z(`workshop.imbalance.${e.id}`,e.params)}</b>
          <span class="ws-hint-tip">${Z(`workshop.imbalance.${e.id}.tip`,e.params)}</span></span></div>`).join(``),p.hidden=e.length===0;let r=new Set(e.map(e=>e.suggest));for(let e of g){let n=e.el.querySelector(`.ws-stats`),i=e.el.querySelector(`.ws-level`);if(e.kind===`all`&&fP(t)){let r=t.upgradeAllCost(),a=fN().reduce((e,n)=>e+dN(n,t.levels[n]),0);i&&(i.textContent=Z(`workshop.all.trim`,{n:t.trim})),n&&(n.innerHTML=`<div class="ws-stat"><span class="ws-stat-label">${Z(`workshop.all.separate`)}</span>
            <span class="ws-stat-val">${Z(`workshop.money`,{amount:hP(a)})}</span></div>
            <div class="ws-stat"><span class="ws-stat-label">${Z(`workshop.all.bonus`)}</span>
            <span class="ws-stat-val">${t.trim} → <b>${t.trim+1}</b></span></div>`);let o=t.canBuyAll();e.button.disabled=!o,e.button.textContent=Z(o?`workshop.buy`:`workshop.notEnough`,{cost:hP(r)});continue}if(e.kind===`spawn`&&e.spawn&&fP(t)){let r=t.spawnState(e.spawn);if(e.el.classList.toggle(`unlocked`,r.status===`unlocked`),i&&(i.textContent=r.status===`unlocked`?Z(`unlock.status.unlocked`):Z(`unlock.status.locked`)),n&&(n.innerHTML=r.status===`unlocked`?``:`<div class="ws-stat"><span class="ws-stat-label">${Z(`unlock.requirement`)}</span>
                  <span class="ws-stat-val">${Z(`unlock.wave`,{n:r.wave})}</span></div>
                <div class="ws-stat"><span class="ws-stat-label">${Z(`unlock.best`)}</span>
                  <span class="ws-stat-val">${Z(`unlock.wave`,{n:t.bestWave})}</span></div>`+(r.status===`blocked`?`<div class="ws-note">${Z(`unlock.needPrevious`,{prev:Z(`spawn.${r.previous}.name`)})}</div>`:``)),r.status===`unlocked`)e.button.disabled=!0,e.button.textContent=`✓ ${Z(`unlock.available`)}`;else{let n=t.canBuySpawn(e.spawn);e.button.disabled=!n;let i=hP(r.price);e.button.textContent=n?Z(`unlock.buy`,{cost:i}):`🔒 ${Z(`workshop.notEnough`,{cost:i})}`}continue}if(e.kind!==`part`||!e.part)continue;let a=e.part,o=t.levels[a],s=dN(a,o),c=h(C(a),m());i&&(i.textContent=Z(`workshop.level`,{n:o})),n&&(n.innerHTML=lN(a).display.map(e=>vP(e,b,c)).join(``)+T(a,o));let l=e.el.querySelector(`.ws-badge`);l&&(l.hidden=!r.has(a));let u=f&&t.money>=s;e.button.disabled=!u,e.button.textContent=Z(u?`workshop.buy`:`workshop.notEnough`,{cost:hP(s)})}D(!0)}function D(e){let n=g[x],r=`${n?.kind}|${n?.part}|${JSON.stringify(t.levels)}|${m()}`;(e||r!==S)&&(S=r,n?.kind===`part`&&n.part?d.show(b,h(C(n.part),m())):n?.kind===`all`?d.show(b,h(w(),m()+1)):d.show(b))}function O(e){e<0||e>=g.length||(x=e,g.forEach((t,n)=>t.el.classList.toggle(`focused`,n===e)),g[e].el.scrollIntoView({block:`nearest`}),D(!1))}function k(e){e.el.classList.remove(`flash`),e.el.offsetWidth,e.el.classList.add(`flash`),window.setTimeout(()=>e.el.classList.remove(`flash`),uP.flashMs)}function A(e){if(!fP(t)||!t.buy(e))return;let n=g.find(t=>t.part===e);n&&k(n),E()}function j(){if(fP(t)&&t.buyAll()){for(let e of g)(e.kind===`part`||e.kind===`all`)&&k(e);E()}}function M(e){if(!fP(t)||!t.buySpawn(e))return;let n=g.find(t=>t.spawn===e);n&&k(n),E()}function N(){let e=g[x];e&&(e.kind===`part`&&e.part?A(e.part):e.kind===`spawn`&&e.spawn?M(e.spawn):e.kind===`all`?j():se())}let ee=e=>{let t=!0;switch(e.code){case`ArrowUp`:case`KeyW`:O(x-1);break;case`ArrowDown`:case`KeyS`:O(x+1);break;case`Enter`:case`NumpadEnter`:case`Space`:e.repeat||N();break;case`Escape`:case`Backspace`:se();break;default:t=!1}t&&(e.preventDefault(),e.stopPropagation())};window.addEventListener(`keydown`,ee,!0);let P=[],F=!1,te=0,ne=0,re=performance.now(),ie=0,ae=e=>{ie=requestAnimationFrame(ae);let t=Math.min(.1,(e-re)/1e3);re=e;let n=navigator.getGamepads?navigator.getGamepads():[],r=Array.from(n).find(e=>!!e&&e.connected);if(!r)return;let i=e=>r.buttons[e]?.pressed??!1,a=e=>F&&i(e)&&!P[e];if(a(dP.a))N();else if(a(dP.b)||a(dP.start)){se();return}let o=r.axes[1]??0,s=i(dP.up)||o<-uP.stickThreshold?-1:i(dP.down)||o>uP.stickThreshold?1:0;s===te?s&&(ne-=t)<=0&&(ne=uP.repeatIntervalS,O(x+s)):(te=s,ne=uP.repeatDelayS,s&&F&&O(x+s));for(let e=0;e<r.buttons.length;e++)P[e]=i(e);F=!0};ie=requestAnimationFrame(ae);let I=!1;function oe(){I||(I=!0,cancelAnimationFrame(ie),window.removeEventListener(`keydown`,ee,!0),t.save(),d.dispose(),s.remove())}function se(){I||(oe(),i())}return E(),O(0),{close:oe}},xP=`aac.progression.v1`,SP=3,CP=new Intl.NumberFormat(a8,{maximumFractionDigits:0}),wP=e=>CP.format(e),TP=e=>typeof e==`number`&&Number.isFinite(e)&&e>0?Math.floor(e):0;function EP(){let e={version:SP,money:0,levels:Object.fromEntries(aN.map(e=>[e,0])),trim:0,bestWave:0,totalKills:0,totalRuns:0,boughtSpawns:[]};try{let t=localStorage.getItem(xP);if(!t)return e;let n=JSON.parse(t);if(!n||typeof n!=`object`)return e;let r=n;if(e.money=TP(r.money),r.levels&&typeof r.levels==`object`)for(let t of aN)e.levels[t]=TP(r.levels[t]);e.trim=TP(r.trim),e.bestWave=TP(r.bestWave),e.totalKills=TP(r.totalKills),e.totalRuns=TP(r.totalRuns),Array.isArray(r.boughtSpawns)&&(e.boughtSpawns=r.boughtSpawns.filter(e=>typeof e==`string`&&e in cN.spawns))}catch{}return e}function eF(){let e=EP(),t=[],n=()=>{try{let{version:t,...n}=e;localStorage.setItem(xP,JSON.stringify({...n,version:SP}))}catch{}},r=t=>lN(t).available&&e.money>=dN(t,e.levels[t]),i=()=>pN(e.levels),a=()=>e.money>=i(),o=t=>{if(cN.free.includes(t))return!0;let n=cN.spawns[t];return n?e.boughtSpawns.includes(t)||e.bestWave>=n.wave:!1},s=e=>{let t=cN.spawns[e];if(!t||o(e))return{status:`unlocked`};let n=cN.order.indexOf(e),r=n>0?cN.order[n-1]:null;return r&&!o(r)?{status:`blocked`,price:t.price,wave:t.wave,previous:r}:{status:`buyable`,price:t.price,wave:t.wave}},c=t=>{let n=s(t);return n.status===`buyable`&&e.money>=n.price},l=()=>cN.order.filter(o);return{isSpawnUnlocked:o,spawnUnlockHint(e){let t=s(e);return t.status===`unlocked`?cN.spawns[e]||cN.free.includes(e)?null:{key:`unlock.hint.soon`}:t.status===`blocked`?{key:`unlock.hint.blocked`,params:{n:t.wave,prev:Z(`spawn.${t.previous}.name`)}}:{key:`unlock.hint.wave`,params:{n:t.wave,price:wP(t.price)}}},recordRun(r){let i=new Set(l());e.totalRuns+=1,e.totalKills+=TP(r.kills),e.bestWave=Math.max(e.bestWave,TP(r.wavesCleared)),t=l().filter(e=>!i.has(e)),n()},get bestWave(){return e.bestWave},get newlyUnlocked(){return t},spawnState:s,canBuySpawn:c,buySpawn(t){if(!c(t))return!1;let r=s(t);return r.status===`buyable`&&(e.money-=r.price,e.boughtSpawns.push(t),n(),!0)},get money(){return e.money},get trim(){return e.trim},levels:e.levels,addMoney(t){Number.isFinite(t)&&(e.money=Math.max(0,Math.round(e.money+t)),n())},buildSpec(t){return xN(t,e.levels,e.trim)},previewSpec(e,t,n){return xN(e,t,n)},save:n,canBuy:r,buy(t){return r(t)?(e.money-=dN(t,e.levels[t]),e.levels[t]+=1,n(),!0):!1},upgradeAllCost:i,canBuyAll:a,buyAll(){if(!a())return!1;e.money-=i();for(let t of fN())e.levels[t]+=1;return e.trim+=1,n(),!0}}}var tF=new H,nF=new H,rF=new H,iF=new H,aF=new H,oF={throttle:0,gearExtension:0,afterburner:0,gLoad:1,speedMs:0},sF=1.5,cF=5;function lF(e,t,n){return oF.throttle=e.controls.throttle,oF.gearExtension=e.controls.gear,oF.afterburner=e.tel.afterburner,oF.gLoad=e.tel.gLoad,oF.speedMs=e.tel.speed,oF.pitch=e.controls.elevator,oF.roll=e.controls.aileron,oF.yaw=e.controls.rudder,oF.missilesLeft=t,oF.bayOpen=n?.bayOpen,oF.engineHealth=n?.engineHealth,oF}var uF=class{container;baseSpec;renderer;scene=new gc;env;chase;input=new n8;aircraft;visual;hud;combatHud;touch;menu;debug;loop;projectiles=new mO;guns;effects;director;missiles;arsenal;carrier;rearmedOnDeck=!1;spawns;slots=new Map;progression;run={wavesCleared:0,kills:0,moneyEarned:0};mode=`menu`;spawn;crashTimer=0;fade=0;time=0;menuOrbit=.8;menuCam=!1;cmd={elevator:0,aileron:0,rudder:0,throttleUp:0,brake:0};assistStatus={boundsOverride:0,ceilingOverride:0,aoaLimited:!1};renderPos=new H;renderQuat=new lo;perf;minimap;bench=null;constructor(e,t,n,r,i,a){this.container=e,this.baseSpec=t,this.renderer=new S4({antialias:sn.antialias,logarithmicDepthBuffer:sn.depthMode===`log`,reversedDepthBuffer:sn.depthMode===`reversed`,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,sn.maxPixelRatio)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=aa,this.renderer.toneMapping=4,e.appendChild(this.renderer.domElement),this.perf=new ln(this.renderer),this.env=new sT(this.scene),this.env.applyToRenderer(this.renderer);let o=vt();this.env.setViewScale(gt[o]),this.chase=new vT(window.innerWidth/window.innerHeight),this.effects=new rE(this.scene),this.progression=eF(),this.aircraft=new eb(this.progression.buildSpec(t)),this.visual=y9(this.aircraft.spec),this.env.enableShadows(this.visual.root),this.scene.add(this.visual.root),this.guns=new xO(this.aircraft),this.director=fj(n,e=>this.onCombatEvent(e)),this.missiles=pj(),this.missiles.attachTo(this.scene),this.arsenal=this.missiles.createArsenal(this.aircraft,!0,this.guns),this.carrier=rN(),this.scene.add(this.carrier.root),this.spawns=r,this.spawn=r.find(e=>e.id===i)??r[0],this.hud=new gE(e),this.combatHud=new SE(e),this.minimap=new mt(e),this.touch=new s8(e),this.input.touch=this.touch,this.menu=new TE(e,r,i,(e,t)=>this.startFrom(e,t),()=>this.showWorkshop(null),o,e=>{yt(e),this.env.setViewScale(gt[e])}),this.refreshSpawnLocks(),this.debug=new bD(this.aircraft,()=>this.respawn()),this.respawn(),window.addEventListener(`resize`,()=>this.onResize()),this.loop=new o3(J.physics.stepHz,e=>this.frame(e),e=>this.step(e),(e,t)=>this.render(e,t));let s=new URLSearchParams(location.search).get(`bench`);if(a||s!==null?this.startFrom(this.spawn,!0):this.enterMenu(!1),s!==null){let e=this.env;this.bench=new r3({renderer:this.renderer,aircraft:this.aircraft,layers:{terrain:this.env.terrain.group,city:this.env.city.group,trees:this.env.vegetation.group,ocean:this.env.ocean.mesh,sky:this.env.sky,clouds:e.clouds.mesh},pump:e=>{this.frame(e),this.render(1,e)}},s)}this.loop.start()}respawn(){this.aircraft.spawn(this.spawn),this.spawn.type===`carrier`&&this.carrier.spawnOnDeck(this.aircraft),this.missiles.clear(),this.arsenal.rearm(),this.rearmedOnDeck=!0,this.chase.snap(this.aircraft.body.pos,this.aircraft.body.quat),this.crashTimer=0,this.guns.reset(),this.projectiles.clear(),this.director.reset(),this.clearSlots()}newRun(){this.aircraft.loadSpec(this.progression.buildSpec(this.baseSpec)),this.scene.remove(this.visual.root),this.visual.dispose(),this.visual=y9(this.aircraft.spec),this.env.enableShadows(this.visual.root),this.scene.add(this.visual.root),this.run={wavesCleared:0,kills:0,moneyEarned:0},this.respawn()}startFrom(e,t){e.locked||((t||e.id!==this.spawn.id||this.mode===`crashed`)&&(this.spawn=e,this.newRun()),this.menu.hide(),this.mode=`flying`,this.setGameplayUi(!0),SD.gameplayStart())}refreshSpawnLocks(){for(let e of this.spawns)e.locked=!this.progression.isSpawnUnlocked(e.id);this.menu.refreshLocks(e=>this.progression.spawnUnlockHint(e))}enterMenu(e){this.refreshSpawnLocks(),this.mode=`menu`,this.menu.show(e),this.setGameplayUi(!1),SD.gameplayStop()}showWorkshop(e){this.mode=`workshop`,this.menu.hide(),this.setGameplayUi(!1),SD.gameplayStop(),bP({container:this.container,progression:this.progression,baseSpec:this.baseSpec,lastRun:e,onClose:()=>{this.newRun(),this.enterMenu(!1)}})}endRun(){this.progression.recordRun({...this.run}),this.progression.save(),this.refreshSpawnLocks(),this.showWorkshop({...this.run})}setGameplayUi(e){this.hud.setVisible(e),this.combatHud.setVisible(e),this.minimap.setVisible(e),this.touch.setVisible(e)}onCombatEvent(e){switch(e.type){case`incoming`:this.combatHud.message(Z(`combat.incoming`));break;case`waveStart`:this.combatHud.message(Z(`hud.wave`,{n:e.wave}));break;case`waveCleared`:this.run.wavesCleared=Math.max(this.run.wavesCleared,e.wave),this.combatHud.message(Z(`wave.cleared`,{n:e.wave,bonus:this.earn(e.bonus)}));break;case`bossIncoming`:this.combatHud.message(Z(`boss.incoming`));break;case`bossPhase`:e.phase>=2&&this.combatHud.message(Z(`boss.phase${e.phase}`));break;case`bossWeakPoint`:this.combatHud.message(Z(e.id===`bay`?`boss.bayHit`:`boss.engineDown`));break;case`bossDefeated`:this.run.kills++,this.combatHud.message(Z(`boss.defeated`,{method:Z(`boss.method.${e.method}`),reward:this.earn(e.reward)}));break;case`bossFailed`:if(this.mode!==`flying`)break;this.mode=`bossFailed`,this.crashTimer=0,this.combatHud.bossFailed();break;case`enemyDown`:this.run.kills++,this.combatHud.message(`${Z(`combat.killed`)} +${this.earn(e.reward)} $`)}}earn(e){return e<=0?0:(e=Math.round(e*sF),this.progression.addMoney(e),this.run.moneyEarned+=e,e)}frame(e){this.input.update(e);let t=this.input.actions;t.debug&&this.debug.toggle(),this.mode===`menu`?this.menu.handleInput(t):(this.mode===`flying`||this.mode===`crashed`)&&(t.menu?this.enterMenu(!0):t.gear&&this.mode===`flying`&&this.aircraft.toggleGear()),this.bench?.update();let n=this.bench?null:this.perf.update(e,this.mode===`flying`);n&&this.combatHud.message(Z(n)),this.mode===`crashed`?(this.crashTimer+=e,this.crashTimer>J.respawn.fadeS*1.6&&this.endRun()):this.mode===`bossFailed`&&(this.crashTimer+=e,this.crashTimer>cF&&(this.combatHud.hideEndScreen(),this.endRun())),this.loop.simulate=this.mode===`flying`&&!this.bench}slotFor(e){let t=this.slots.get(e.id);if(!t){let n=y9(e.aircraft.spec);this.env.enableShadows(n.root),this.scene.add(n.root),t={cmd:{elevator:0,aileron:0,rudder:0,throttleUp:0,brake:0},assist:{boundsOverride:0,ceilingOverride:0,aoaLimited:!1},visual:n,renderPos:new H,renderQuat:new lo},this.slots.set(e.id,t)}return t}clearSlots(){for(let e of this.slots.values())this.scene.remove(e.visual.root),e.visual.dispose();this.slots.clear()}syncSlots(){let e=new Set(this.director.enemies.map(e=>e.id));for(let[t,n]of this.slots)e.has(t)||(this.scene.remove(n.visual.root),n.visual.dispose(),this.slots.delete(t))}step(e){this.time+=e;let t=this.aircraft;this.carrier.update(e),cb(this.input.pilot,t,this.cmd,this.assistStatus),t.step(e,this.cmd),this.guns.update(e,this.input.pilot.fire>.5,this.projectiles);for(let e of this.guns.firedAt)this.effects.muzzle(e,t.body.vel);this.director.update(e,t);let n=this.input.pilot;this.arsenal.update(e,n.missile>.5,n.flare>.5,this.director.enemies.map(e=>e.aircraft));let r=this.director.enemies;for(let n of r){let r=this.slotFor(n);n.brain.update(e,t.crashed?null:t),cb(n.brain.input,n.aircraft,r.cmd,r.assist),n.aircraft.step(e,r.cmd),n.guns.update(e,n.brain.input.fire>.5,this.projectiles),n.arsenal?.update(e,n.brain.input.missile>.5,n.brain.input.flare>.5,t.crashed?[]:[t]);for(let e of n.guns.firedAt)this.effects.muzzle(e,n.aircraft.body.vel)}let i=[t,...r.map(e=>e.aircraft)];this.projectiles.step(e,i,e=>this.onBulletHit(e),(e,t)=>this.effects.surfaceImpact(e,t===`water`)),this.missiles.step(e,i,(e,t,n,r)=>this.onMissileHit(e,t,n,r)),this.carrier.isParkedOnDeck(t)?this.rearmedOnDeck||(this.arsenal.rearm(),this.rearmedOnDeck=!0,this.combatHud.message(Z(`hud.rearmed`))):t.tel.onGround||(this.rearmedOnDeck=!1);let a=X.collision.aircraftRadiusScale;for(let e of r){let n=e.aircraft;if(n.crashed||t.crashed)continue;nF.subVectors(t.prevPos,n.prevPos),rF.subVectors(t.body.pos,n.body.pos);let r=(t.spec.physics.boundRadiusM+n.spec.physics.boundRadiusM)*a;iO(tF,nF,rF)<r*r&&(t.crashed=`collision`,n.crashed=`collision`)}for(let e of[...r])e.aircraft.crashed&&(this.effects.explosion(e.aircraft.body.pos,e.aircraft.body.vel,1),this.director.onUnitDestroyed(e));this.syncSlots(),t.crashed&&this.mode===`flying`&&(this.mode=`crashed`,this.crashTimer=0,t.crashed===`water`&&this.effects.surfaceImpact(t.body.pos,!0),this.effects.explosion(t.body.pos,t.body.vel,t.crashed===`water`?.6:1))}onMissileHit(e,t,n,r){e.damage.apply(`fuselage`,t*.5,this.time);let i=`engine`,a=1/0,o=-1;for(let[t,r]of e.spec.physics.hitZones.entries()){nF.set((r.a[0]+r.b[0])/2,(r.a[1]+r.b[1])/2,(r.a[2]+r.b[2])/2).applyQuaternion(e.body.quat).add(e.body.pos);let s=nF.distanceToSquared(n);s<a&&(a=s,i=r.part,o=t)}e.damage.apply(i,t*.5,this.time),e.syncDamage(),this.forwardEnemyHit(e,o,t),this.effects.explosion(n,e.body.vel,.45),e===this.aircraft?this.combatHud.playerHurt():r===this.aircraft&&this.combatHud.hitConfirmed()}forwardEnemyHit(e,t,n){if(this.director.onEnemyHit&&e!==this.aircraft){for(let r of this.director.enemies)if(r.aircraft===e){this.director.onEnemyHit(r,t,n);return}}}onBulletHit(e){e.target.damage.apply(e.part,e.bullet.damage,this.time),e.target.syncDamage(),this.forwardEnemyHit(e.target,e.zoneIndex??-1,e.bullet.damage),this.effects.hitSpark(e.point),e.target===this.aircraft?this.combatHud.playerHurt():e.bullet.owner===this.aircraft&&this.combatHud.hitConfirmed()}render(e,t){let n=this.aircraft;this.renderPos.lerpVectors(n.prevPos,n.body.pos,e),this.renderQuat.slerpQuaternions(n.prevQuat,n.body.quat,e),this.visual.root.position.copy(this.renderPos),this.visual.root.quaternion.copy(this.renderQuat),this.visual.root.visible=!n.crashed,this.visual.update(t,lF(n,this.arsenal.status.missiles));let r=this.director.enemies;for(let n of r){let r=this.slotFor(n),i=n.aircraft;r.renderPos.lerpVectors(i.prevPos,i.body.pos,e),r.renderQuat.slerpQuaternions(i.prevQuat,i.body.quat,e),r.visual.root.position.copy(r.renderPos),r.visual.root.quaternion.copy(r.renderQuat),r.visual.root.visible=!i.crashed,r.visual.update(t,lF(i,n.arsenal?.status.missiles,n.visualState))}let i=this.mode===`flying`||this.mode===`crashed`;if(i){let e=[[n,this.renderPos,this.renderQuat,this.visual]];for(let t of r){if(t.isBoss)continue;let n=this.slotFor(t);e.push([t.aircraft,n.renderPos,n.renderQuat,n.visual])}for(let[n,r,i,a]of e){if(n.crashed)continue;let e=tE(n.tel.gLoad,n.tel.speed);if(e>.01)for(let o of a.wingtipsLocal)iF.copy(o).applyQuaternion(i).add(r),this.effects.vapor(iF,n.body.vel,e,t);let o=n.spec.physics.hitZones.find(e=>e.part===`engine`);o&&(iF.set((o.a[0]+o.b[0])/2,(o.a[1]+o.b[1])/2+.4,(o.a[2]+o.b[2])/2),iF.applyQuaternion(i).add(r),this.effects.damageTrail(iF,n.body.vel,1-n.damage.health(`engine`),t))}}if(this.effects.update(i?t:0,this.projectiles.pool),this.carrier.render(e),this.missiles.render(i?t:0),this.mode===`menu`||this.mode===`workshop`){this.menuOrbit+=t*.12;let e=this.chase.camera;e.position.set(this.renderPos.x+Math.sin(this.menuOrbit)*17,this.renderPos.y+3.2+Math.sin(this.menuOrbit*.7)*1.2,this.renderPos.z+Math.cos(this.menuOrbit)*17),aF.set(Math.cos(this.menuOrbit)*-3.5,.8,-Math.sin(this.menuOrbit)*-3.5).add(this.renderPos),e.lookAt(aF),this.menuCam=!0}else this.menuCam&&=(this.chase.snap(this.renderPos,this.renderQuat),!1),this.chase.lookBack=this.mode===`flying`&&this.input.actions.lookBack,this.chase.lookX=this.mode===`flying`?this.input.actions.lookX:0,this.chase.lookY=this.mode===`flying`?this.input.actions.lookY:0,this.chase.update(t,this.renderPos,this.renderQuat,n.tel.speed);this.env.update(t,this.chase.camera),this.chase.camera.updateMatrixWorld(),this.hud.update(n.tel,this.assistStatus,this.input.gamepad,this.guns.heat,this.guns.overheated,this.chase.camera,n,this.arsenal.status,this.carrier.approach(n));let a=this.director.hudInfo();this.combatHud.update(t,this.chase.camera,n,r,this.run.kills,a,this.progression.money),this.minimap.update(n,r,a,this.carrier.pos);let o=J.respawn.fadeS;this.fade=this.mode===`crashed`?Math.min(1,this.crashTimer/o):Math.max(0,this.fade-t/.6),this.hud.setCrash(this.fade,this.mode===`crashed`?n.crashed:null),this.debug.update(t),this.renderer.render(this.scene,this.chase.camera)}onResize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t),this.chase.camera.aspect=e/t,this.chase.camera.updateProjectionMatrix()}},dF={id:`starter`,generation:1,pilot:{gToleranceG:4.5,recoveryPerS:.5,aimStability:.3},physics:{massEmptyKg:3500,wingAreaM2:22,wingSpanM:11,maxThrustN:15e3,inertia:{pitch:9e3,yaw:14e3,roll:6e3},gear:{retractable:!0,wheels:[{name:`nose`,pos:[0,-1.55,-3],steer:!0},{name:`left`,pos:[-1.5,-1.55,.35],steer:!1},{name:`right`,pos:[1.5,-1.55,.35],steer:!1}]},crashPoints:[[0,-.1,-4.9],[0,-.55,0],[0,-.3,4.6],[-5.5,-.2,.6],[5.5,-.2,.6],[0,1.6,4.4]],boundRadiusM:6.5,durability:{fuselage:120,engine:70,wingLeft:80,wingRight:80,tail:60},hitZones:[{part:`engine`,a:[0,0,-4.9],b:[0,0,-3],r:.8},{part:`fuselage`,a:[0,0,-3],b:[0,0,3.9],r:.7},{part:`wingLeft`,a:[-.7,-.3,.1],b:[-5.4,.05,.5],r:.8},{part:`wingRight`,a:[.7,-.3,.1],b:[5.4,.05,.5],r:.8},{part:`tail`,a:[-1.9,.05,4.3],b:[1.9,.05,4.3],r:.5},{part:`tail`,a:[0,.4,4.2],b:[0,2.2,4.9],r:.45}],afterburnerThrustN:0,structuralLimitG:7.5,coolingScale:1},shape:{lengthM:9.6,fuselageRadiusM:.62,noseLengthM:1.6,tailRadiusM:.18,wing:{spanM:11,rootChordM:2.5,tipChordM:1.2,sweepDeg:6,dihedralDeg:4,posZ:.1,posY:-.3,thicknessM:.22},tail:{spanM:3.8,rootChordM:1.3,tipChordM:.7,sweepDeg:12,posZ:4.1,posY:.05},fin:{heightM:1.7,rootChordM:1.5,tipChordM:.7,sweepDeg:30,posZ:3.9},canopy:{posZ:-.9,lengthM:1.9,heightM:.5},engine:{type:`propeller`,count:1,propRadiusM:1.15,blades:3},palette:{primary:`#d9dee4`,secondary:`#2f6fb3`,accent:`#f2b632`,canopy:`#1b2836`,dark:`#30363d`}},weapons:{gun:{mounts:[[-1.9,-.35,-.6],[1.9,-.35,-.6]],rateHz:10,muzzleVelocityMs:850,damage:9,dispersionDeg:.35,convergenceM:400,lifeS:2.4,tracerColor:`#ffd76a`,heatPerShot:.012,coolPerS:.12,ammo:800,roundMassKg:.25},missiles:{count:2,massKg:85,lockRangeM:2500,lockConeDeg:12,lockTimeS:1.6,burnS:2.5,boostSpeedMs:420,maxG:25,lifeS:12,damage:90,fuseRadiusM:9,seekerFovDeg:40},flares:8}},fF={id:`drone`,generation:1,physics:{massEmptyKg:2300,wingAreaM2:16,wingSpanM:8.5,maxThrustN:9500,inertia:{pitch:4500,yaw:7e3,roll:2500},gear:{retractable:!1,wheels:[]},crashPoints:[[0,0,-3.45],[0,0,1.6],[-4.25,-.05,2.2],[4.25,-.05,2.2]],boundRadiusM:5,durability:{fuselage:52,engine:35,wingLeft:38,wingRight:38,tail:30},hitZones:[{part:`fuselage`,a:[0,.1,-3.4],b:[0,.1,1.3],r:.6},{part:`engine`,a:[-.9,.15,-1.8],b:[-1.3,.1,.9],r:.45},{part:`engine`,a:[.9,.15,-1.8],b:[1.3,.1,.9],r:.45},{part:`wingLeft`,a:[-.6,0,.4],b:[-4.2,-.05,2.2],r:.75},{part:`wingRight`,a:[.6,0,.4],b:[4.2,-.05,2.2],r:.75},{part:`tail`,a:[-1.7,0,1.2],b:[1.7,0,1.2],r:.35}]},weapons:{gun:{mounts:[[0,-.35,-3.4]],rateHz:7,muzzleVelocityMs:800,damage:4,dispersionDeg:.5,convergenceM:350,lifeS:2,tracerColor:`#ff6a55`,heatPerShot:.035,coolPerS:.08},missiles:{count:0,massKg:70,lockRangeM:1800,lockConeDeg:10,lockTimeS:4.5,burnS:2.2,boostSpeedMs:290,maxG:11,lifeS:10,damage:35,fuseRadiusM:8,seekerFovDeg:35},flares:0},shape:{lengthM:7.5,fuselageRadiusM:.55,noseLengthM:1.9,tailRadiusM:.32,wing:{spanM:8.5,rootChordM:3.3,tipChordM:.8,sweepDeg:40,dihedralDeg:-2,posZ:.9,posY:0,thicknessM:.26},tail:{spanM:0,rootChordM:0,tipChordM:0,sweepDeg:0,posZ:0,posY:0},fin:{heightM:1.25,rootChordM:1.3,tipChordM:.5,sweepDeg:40,posZ:3,count:2,spacingM:1,cantDeg:25},canopy:null,engine:{type:`jet`,count:1,propRadiusM:0,blades:0,nozzleRadiusM:.36},palette:{primary:`#4b5159`,secondary:`#b8322a`,accent:`#ff5a3c`,canopy:`#111418`,dark:`#23272c`}}};(function(){if(window.self!==window.top)return;let e=document.documentElement,t=()=>{if(!document.fullscreenElement)try{(e.requestFullscreen?.({navigationUI:`hide`})??e.webkitRequestFullscreen?.())?.catch?.(()=>{})}catch{}};window.addEventListener(`pointerup`,t),window.addEventListener(`keydown`,e=>{e.code!==`Escape`&&t()})})();var pF=new URLSearchParams(location.search);new uF(document.getElementById(`app`),structuredClone(dF),structuredClone(fF),fM.spawns,fM.default,pF.has(`autostart`));