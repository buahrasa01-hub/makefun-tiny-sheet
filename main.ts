const e=require("node:fs"),t=require("node:path"),r=Math,n=r.trunc,o=Date.UTC(1899,11,30),l=/^[+-]?(\d*\.?\d+)(e[+-]?\d+)?%?$/i,f=String.fromCharCode,i=e=>({e:e}),u=i("#VALUE!"),c=i("#REF!"),s=i("#CIRC!"),a=i("#NUM!"),h=i("#N/A"),w=i("#DIV/0!"),p=i("#NAME?"),k=isFinite,g=(e,t)=>e.charCodeAt(t),b=e=>{try{return H(e)}catch(e){return e}},d=e=>e&&"object"==typeof e,A=e=>"number"==typeof e,v=e=>"string"==typeof e,U=e=>"boolean"==typeof e,E=e=>"r"==e.k||"g"==e.k,C=e=>{if(!e)throw u};
function T(e){if(A(e))return e;if(null===e)return 0;if(U(e))return e?1:0;let t=e.trim();if(!l.test(t))throw u;let r=/%$/.test(t);return r&&(t=t.slice(0,-1)),+t/(r?100:1)}
function y(e){return v(e)?e:null===e?"":U(e)?e?"TRUE":"FALSE":e?+e.toPrecision(15)+"":"0"}
function M(e){if(U(e))return e;if(A(e))return 0!=e;if(null===e)return!1;if(/^true$/i.test(e))return!0;if(/^false$/i.test(e))return!1;throw u}
function N(e,t){if(null===e){if(null===t)return 0;e=A(t)?0:!!v(t)&&""}else null===t&&(t=A(e)?0:!!v(e)&&"");let r=typeof e,n=typeof t;if(r!=n){let e=e=>"number"==e?0:"string"==e?1:2;return e(r)<e(n)?-1:1}return"number"==r?t>e?-1:e>t?1:0:"boolean"==r?e===t?0:e?1:-1:(e=e.toLowerCase(),(t=t.toLowerCase())>e?-1:e>t?1:0)}let S,F;const m=e=>S[F]&&"o"==S[F].t&&S[F].v==e;
function D(){if(m("-")||m("+"))return{k:"u",o:S[F++].v,a:D()};let e=function(){let e=S[F++];if(!e)return{k:"x"};if("n"==e.t||"s"==e.t)return{k:e.t,v:e.v};if("r"==e.t){let t={k:"r",c:e.c,r:e.r};if(m(":")){F++;let r=S[F++];r&&"r"==r.t&&(t={k:"g",c:e.c,r:e.r,c2:r.c,r2:r.r})}return t}if("w"==e.t){if(m("(")){F++;let t=[];if(!m(")"))for(t.push(R(1));m(",");)F++,t.push(R(1));return m(")")&&F++,{k:"c",n:e.v,A:t}}return"TRUE"==e.v?{k:"b",v:!0}:"FALSE"==e.v?{k:"b",v:!1}:{k:"x"}}if("("==e.v){let e=R(1);return m(")")&&F++,e}return{k:"x"}}();for(;m("%");)F++,e={k:"u",o:"%",a:e};return e}const L={"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function R(e){let t=D();for(;;){let r=S[F];if(!r||"o"!=r.t)break;let n=L[r.v]||("=<>".includes(r.v[0])?1:0);if(e>n)break;F++,t={k:"o",o:r.v,a:t,b:R(n+1)}}return t}
function I(e){return S=function(e){let t=[];return e.replace(/"((?:[^"]|"")*)"|(\$?[A-Za-z]\$?\d+)|([A-Za-z]\w*)|(\d+(?:\.\d+)?)|(<>|<=|>=|[-+*/^%&<>=():,])/g,(e,r,n,o,l,f)=>{if(null!=r)t.push({t:"s",v:r.replace(/""/g,'"')});
else if(n){let r=+n.replace(/\D/g,"");t.push(r>0&&1e3>r?{t:"r",c:n.replace(/\W/g,"").toUpperCase(),r:r}:{t:"w",v:e.toUpperCase()})}else null!=o?t.push({t:"w",v:o.toUpperCase()}):null!=l?t.push({t:"n",v:+l}):f&&t.push({t:"o",v:f})}),t}(e),F=0,R(1)}
function O(e){let t=g(e.c,0)-65,n=e.c2?g(e.c2,0)-65:t,o=e.r,l=e.r2||e.r;return{c:r.min(t,n),r:r.min(o,l),w:r.abs(t-n)+1,h:r.abs(o-l)+1}}let x,$,j,P;
function V(e,t){let r,n=f(65+e)+t;return j.has(n)?j.get(n):(r=P.has(n)?s:x.has(n)?b(x.get(n)):$.has(n)?$.get(n):null,j.set(n,r),r)}
function Y(e,t){let r=V(e,t);if(d(r))throw r;return r}
function _(e){let t=O(e),r=[];for(let e=0;e<t.h;e++)for(let n=0;n<t.w;n++)r.push(V(t.c+n,t.r+e));return r}
function H(e){switch(e.k){
case"b":
case"n":
case"s":return e.v;
case"x":throw p;
case"g":throw u;
case"r":return Y(g(e.c,0)-65,e.r);
case"u":return function(e){if("+"==e.o)return H(e.a);let t=T(H(e.a));if(t="%"==e.o?t/100:-t,!k(t))throw a;return t||0}(e);
case"o":return function(e){let t=H(e.a);if("&"==e.o)return y(t)+y(H(e.b));if("=<>".includes(e.o[0])){let r=N(t,H(e.b));return{"=":0==r,"<>":0!=r,"<":0>r,">":r>0,"<=":0>=r,">=":r>=0}[e.o]}let n,o=T(t),l=T(H(e.b));switch(e.o){
case"+":n=o+l;break;
case"-":n=o-l;break;
case"*":n=o*l;break;
case"/":if(!l)throw w;n=o/l;break;default:if(!o&&!l)throw a;if(!o&&0>l)throw w;if(0>o&&l%1)throw a;n=r.pow(o,l)}if(!k(n))throw a;return n||0}(e);default:return function(e,t){let n=t.length,f=t[0],i=t[1],s=t[2],g=t[3];switch(e){
case"IF":return C(n>=2&&3>=n),M(H(f))?H(i):n>2&&H(s);
case"SUM":
case"AVERAGE":
case"MIN":
case"MAX":C(n);let p=0,N=[];for(let e of t){let t=E(e);for(let r of t?_(e):[H(e)]){if(d(r))throw r;if(t){if(!A(r))continue}else r=T(r);if(N.push(r),p+=r,!k(p))throw a}}return"S"==e[0]?p:"A"==e[0]?N.length?p/N.length:w:N.length?"N"==e[2]?r.min(...N):r.max(...N):0;
case"COUNT":C(n);let S=0;for(let e of t){let t=E(e),r=t?_(e):[b(e)];for(let e of r)d(e)||(t?A(e)&&S++:(A(e)||U(e)||v(e)&&l.test(e.trim()))&&S++)}return S;
case"CONCAT":C(n);let F="";for(let e of t)if(E(e))for(let t of _(e)){if(d(t))throw t;F+=y(t)}else F+=y(H(e));return F;
case"LEFT":
case"RIGHT":C(n>=1&&2>=n);let m=y(H(f)),D=n>1?q(i):1;if(0>D)throw u;return"L"==e[0]?m.slice(0,D):D?m.slice(-D):"";
case"LEN":return C(1==n),y(H(f)).length;
case"DATE":C(3==n);let L=q(f),R=q(i),I=q(s);if(1900>L||L>9999)throw a;let x=Date.UTC(L,R-1,I);if(!k(x))throw a;let $=r.round((x-o)/864e5);if(61>$||$>2958465)throw a;return $;
case"YEAR":
case"MONTH":
case"DAY":C(1==n);let j=r.floor(T(H(f)));if(61>j||j>2958465)throw a;let P=new Date(o+864e5*j);return"Y"==e[0]?P.getUTCFullYear():"O"==e[1]?P.getUTCMonth()+1:P.getUTCDate();
case"VLOOKUP":C(n>=3&&4>=n);let z=H(f);if(null===z)throw h;if(!E(i))throw u;let G=O(i),X=q(s),Z=3>=n||M(H(g));if(1>X)throw u;if(X>G.w)throw c;let J=[];for(let e=0;e<G.h;e++)J.push(V(G.c,G.r+e));let W=K(J,z,Z?1:0);if(0>W)throw h;return Y(G.c+X-1,G.r+W);
case"INDEX":if(C(n>=2&&3>=n),!E(f))throw u;let B=O(f),Q=q(i),ee=1;if(3>n?1==B.h&&B.w>1&&(ee=Q,Q=1):ee=q(s),1>Q||1>ee)throw u;if(Q>B.h||ee>B.w)throw c;return Y(B.c+ee-1,B.r+Q-1);
case"MATCH":C(n>=2&&3>=n);let te=H(f);if(null===te)throw h;if(!E(i))throw u;let re=1;n>2&&(re=q(s),re=re>0?1:0>re?-1:0);let ne=O(i);if(ne.h>1&&ne.w>1)throw h;let oe=K(_(i),te,re);if(0>oe)throw h;return oe+1}throw p}(e.n,e.A)}}
function K(e,t,r){let n=-1,o=typeof t;for(let l=0;l<e.length;l++){let f=e[l];if(null===f||d(f)||typeof f!=o)continue;let i=N(f,t);if(r){if(r>0?i>0:0>i)break;n=l}else if(!i)return l}return r?n:-1}const q=e=>n(T(H(e)));
function z(e,t){if("r"==e.k)t(g(e.c,0)-65,e.r);
else if("g"==e.k){let r=O(e);for(let e=0;e<r.h;e++)for(let n=0;n<r.w;n++)t(r.c+n,r.r+e)}else if("o"==e.k||"u"==e.k)z(e.a,t),e.b&&z(e.b,t);
else if("c"==e.k)for(let r of e.A)z(r,t)}
function G(r){x=new Map,$=new Map,j=new Map;for(let n of e.readFileSync(t.join(r,"workbook.txt"),"utf8").split("\n")){let e=n.indexOf("\t");if(0>e)continue;let t=n.slice(0,e),r=n.slice(e+1);"="==r[0]?x.set(t,I(r.slice(1))):$.set(t,"'"==r[0]?r.slice(1):"TRUE"==r||"FALSE"!=r&&(/^-?\d+(\.\d+)?$/.test(r)?+r:r))}P=function(){let e=new Set;for(let t of x.keys()){let r=[],n=new Set,o=(e,t)=>{let n=f(65+e)+t;x.has(n)&&r.push(n)};for(z(x.get(t),o);r.length;){let l=r.pop();if(l==t){e.add(t);break}n.has(l)||(n.add(l),z(x.get(l),o))}}return e}()}
function X(e){return null===e?"0":A(e)?""+e:U(e)?e?"TRUE":"FALSE":v(e)?JSON.stringify(e):e.e}let Z=process.env.MAKEFUN_INPUT_DIR||"/input",J=process.env.MAKEFUN_OUTPUT_DIR||"/output";for(let r of e.readdirSync(Z)){G(t.join(Z,r));let n="";for(let[e]of x)n+=e+"\t"+X(V(g(e,0)-65,+e.slice(1)))+"\n";e.mkdirSync(t.join(J,r),{recursive:!0}),e.writeFileSync(t.join(J,r,"values.txt"),n)}