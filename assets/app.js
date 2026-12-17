(()=>{var bv=Object.defineProperty;var Tv=(s,t,e)=>t in s?bv(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Bt=(s,t,e)=>Tv(s,typeof t!="symbol"?t+"":t,e);function ws(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Zm(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var an={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ha={duration:.5,overwrite:!1,delay:0},od,Ti,Be,Pn=1e8,Ce=1/Pn,Qf=Math.PI*2,wv=Qf/4,Ev=0,Jm=Math.sqrt,Av=Math.cos,Cv=Math.sin,ui=function(t){return typeof t=="string"},Ze=function(t){return typeof t=="function"},As=function(t){return typeof t=="number"},Jc=function(t){return typeof t=="undefined"},hs=function(t){return typeof t=="object"},on=function(t){return t!==!1},ad=function(){return typeof window!="undefined"},kc=function(t){return Ze(t)||ui(t)},Km=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Di=Array.isArray,Rv=/random\([^)]+\)/g,Pv=/,\s*/g,Hm=/(?:-?\.?\d|\.)+/gi,ld=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Or=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Xf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,cd=/[+-]=-?[.\d]+/,Iv=/[^,'"\[\]\s]+/gi,Lv=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ve,ls,jf,hd,mn={},Vc={},Qm,jm=function(t){return(Vc=yo(t,mn))&&Ni},Kc=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Ga=function(t,e){return!e&&console.warn(t)},tg=function(t,e){return t&&(mn[t]=e)&&Vc&&(Vc[t]=e)||mn},Va=function(){return 0},Dv={suppressEvents:!0,isStart:!0,kill:!1},zc={suppressEvents:!0,kill:!1},Nv={suppressEvents:!0},ud={},sr=[],td={},eg,sn={},$f={},Gm=30,Hc=[],fd="",dd=function(t){var e=t[0],i,n;if(hs(e)||Ze(e)||(t=[t]),!(i=(e._gsap||{}).harness)){for(n=Hc.length;n--&&!Hc[n].targetTest(e););i=Hc[n]}for(n=t.length;n--;)t[n]&&(t[n]._gsap||(t[n]._gsap=new _d(t[n],i)))||t.splice(n,1);return t},rr=function(t){return t._gsap||dd(In(t))[0]._gsap},pd=function(t,e,i){return(i=t[e])&&Ze(i)?t[e]():Jc(i)&&t.getAttribute&&t.getAttribute(e)||i},Vi=function(t,e){return(t=t.split(",")).forEach(e)||t},Je=function(t){return Math.round(t*1e5)/1e5||0},Ge=function(t){return Math.round(t*1e7)/1e7||0},Br=function(t,e){var i=e.charAt(0),n=parseFloat(e.substr(2));return t=parseFloat(t),i==="+"?t+n:i==="-"?t-n:i==="*"?t*n:t/n},Fv=function(t,e){for(var i=e.length,n=0;t.indexOf(e[n])<0&&++n<i;);return n<i},Wc=function(){var t=sr.length,e=sr.slice(0),i,n;for(td={},sr.length=0,i=0;i<t;i++)n=e[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},md=function(t){return!!(t._initted||t._startAt||t.add)},ig=function(t,e,i,n){sr.length&&!Ti&&Wc(),t.render(e,i,n||!!(Ti&&e<0&&md(t))),sr.length&&!Ti&&Wc()},ng=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Iv).length<2?e:ui(t)?t.trim():t},sg=function(t){return t},gn=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},Uv=function(t){return function(e,i){for(var n in i)n in e||n==="duration"&&t||n==="ease"||(e[n]=i[n])}},yo=function(t,e){for(var i in e)t[i]=e[i];return t},Vm=function s(t,e){for(var i in e)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(t[i]=hs(e[i])?s(t[i]||(t[i]={}),e[i]):e[i]);return t},Xc=function(t,e){var i={},n;for(n in t)n in e||(i[n]=t[n]);return i},Ba=function(t){var e=t.parent||Ve,i=t.keyframes?Uv(Di(t.keyframes)):gn;if(on(t.inherit))for(;e;)i(t,e.vars.defaults),e=e.parent||e._dp;return t},Ov=function(t,e){for(var i=t.length,n=i===e.length;n&&i--&&t[i]===e[i];);return i<0},rg=function(t,e,i,n,r){i===void 0&&(i="_first"),n===void 0&&(n="_last");var o=t[n],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[i],t[i]=e),e._next?e._next._prev=e:t[n]=e,e._prev=o,e.parent=e._dp=t,e},Qc=function(t,e,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var r=e._prev,o=e._next;r?r._next=o:t[i]===e&&(t[i]=o),o?o._prev=r:t[n]===e&&(t[n]=r),e._next=e._prev=e.parent=null},or=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Nr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var i=t;i;)i._dirty=1,i=i.parent;return t},Bv=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},ed=function(t,e,i,n){return t._startAt&&(Ti?t._startAt.revert(zc):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,n))},kv=function s(t){return!t||t._ts&&s(t.parent)},Wm=function(t){return t._repeat?So(t._tTime,t=t.duration()+t._rDelay)*t:0},So=function(t,e){var i=Math.floor(t=Ge(t/e));return t&&i===t?i-1:i},$c=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},jc=function(t){return t._end=Ge(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ce)||0))},th=function(t,e){var i=t._dp;return i&&i.smoothChildTiming&&t._ts&&(t._start=Ge(i._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),jc(t),i._dirty||Nr(i,t)),t},og=function(t,e){var i;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(i=$c(t.rawTime(),e),(!e._dur||qa(0,e.totalDuration(),i)-e._tTime>Ce)&&e.render(i,!0)),Nr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(i=t;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;t._zTime=-Ce}},cs=function(t,e,i,n){return e.parent&&or(e),e._start=Ge((As(i)?i:!i&&qc(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:i||t!==Ve?Rn(t,i,e):t._time)+e._delay),e._end=Ge(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),rg(t,e,"_first","_last",t._sort?"_start":0),qc(e)||(t._recent=e),n||og(t,e),t._ts<0&&th(t,t._tTime),t},ag=function(t,e){return(mn.ScrollTrigger||Kc("scrollTrigger",e))&&mn.ScrollTrigger.create(e,t)},lg=function(t,e,i,n,r){if(yd(t,e,r),!t._initted)return 1;if(!i&&t._pt&&!Ti&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&eg!==rn.frame)return sr.push(t),t._lazy=[r,n],1},zv=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},qc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Hv=function(t,e,i,n){var r=t.ratio,o=e<0||!e&&(!t._start&&zv(t)&&!(!t._initted&&qc(t))||(t._ts<0||t._dp._ts<0)&&!qc(t))?0:1,a=t._rDelay,l=0,c,u,d;if(a&&t._repeat&&(l=qa(0,t._tDur,e),u=So(l,a),t._yoyo&&u&1&&(o=1-o),u!==So(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||Ti||n||t._zTime===Ce||!e&&t._zTime){if(!t._initted&&lg(t,e,n,i,l))return;for(d=t._zTime,t._zTime=e||(i?Ce:0),i||(i=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&ed(t,e,i,!0),t._onUpdate&&!i&&pn(t,"onUpdate"),l&&t._repeat&&!i&&t.parent&&pn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&or(t,1),!i&&!Ti&&(pn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Gv=function(t,e,i){var n;if(i>e)for(n=t._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>e)return n;n=n._next}else for(n=t._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<e)return n;n=n._prev}},Mo=function(t,e,i,n){var r=t._repeat,o=Ge(e)||0,a=t._tTime/t._tDur;return a&&!n&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Ge(o*(r+1)+t._rDelay*r):o,a>0&&!n&&th(t,t._tTime=t._tDur*a),t.parent&&jc(t),i||Nr(t.parent,t),t},Xm=function(t){return t instanceof Li?Nr(t):Mo(t,t._dur)},Vv={_start:0,endTime:Va,totalDuration:Va},Rn=function s(t,e,i){var n=t.labels,r=t._recent||Vv,o=t.duration()>=Pn?r.endTime(!1):t._dur,a,l,c;return ui(e)&&(isNaN(e)||e in n)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:i).totalDuration()/100:1)):a<0?(e in n||(n[e]=o),n[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&i&&(l=l/100*(Di(i)?i[0]:i).totalDuration()),a>1?s(t,e.substr(0,a-1),i)+l:o+l)):e==null?o:+e},ka=function(t,e,i){var n=As(e[1]),r=(n?2:1)+(t<2?0:1),o=e[r],a,l;if(n&&(o.duration=e[1]),o.parent=i,t){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=on(l.vars.inherit)&&l.parent;o.immediateRender=on(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new je(e[0],o,e[r+1])},ar=function(t,e){return t||t===0?e(t):e},qa=function(t,e,i){return i<t?t:i>e?e:i},wi=function(t,e){return!ui(t)||!(e=Lv.exec(t))?"":e[1]},Wv=function(t,e,i){return ar(i,function(n){return qa(t,e,n)})},id=[].slice,cg=function(t,e){return t&&hs(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&hs(t[0]))&&!t.nodeType&&t!==ls},Xv=function(t,e,i){return i===void 0&&(i=[]),t.forEach(function(n){var r;return ui(n)&&!e||cg(n,1)?(r=i).push.apply(r,In(n)):i.push(n)})||i},In=function(t,e,i){return Be&&!e&&Be.selector?Be.selector(t):ui(t)&&!i&&(jf||!bo())?id.call((e||hd).querySelectorAll(t),0):Di(t)?Xv(t,i):cg(t)?id.call(t,0):t?[t]:[]},nd=function(t){return t=In(t)[0]||Ga("Invalid scope")||{},function(e){var i=t.current||t.nativeElement||t;return In(e,i.querySelectorAll?i:i===t?Ga("Invalid scope")||hd.createElement("div"):t)}},hg=function(t){return t.sort(function(){return .5-Math.random()})},ug=function(t){if(Ze(t))return t;var e=hs(t)?t:{each:t},i=Fr(e.ease),n=e.from||0,r=parseFloat(e.base)||0,o={},a=n>0&&n<1,l=isNaN(n)||a,c=e.axis,u=n,d=n;return ui(n)?u=d={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(u=n[0],d=n[1]),function(f,h,g){var _=(g||e).length,m=o[_],p,v,S,y,b,T,x,M,C;if(!m){if(C=e.grid==="auto"?0:(e.grid||[1,Pn])[1],!C){for(x=-Pn;x<(x=g[C++].getBoundingClientRect().left)&&C<_;);C<_&&C--}for(m=o[_]=[],p=l?Math.min(C,_)*u-.5:n%C,v=C===Pn?0:l?_*d/C-.5:n/C|0,x=0,M=Pn,T=0;T<_;T++)S=T%C-p,y=v-(T/C|0),m[T]=b=c?Math.abs(c==="y"?y:S):Jm(S*S+y*y),b>x&&(x=b),b<M&&(M=b);n==="random"&&hg(m),m.max=x-M,m.min=M,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(C>_?_-1:c?c==="y"?_/C:C:Math.max(C,_/C))||0)*(n==="edges"?-1:1),m.b=_<0?r-_:r,m.u=wi(e.amount||e.each)||0,i=i&&_<0?sy(i):i}return _=(m[f]-m.min)/m.max||0,Ge(m.b+(i?i(_):_)*m.v)+m.u}},sd=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(i){var n=Ge(Math.round(parseFloat(i)/t)*t*e);return(n-n%1)/e+(As(i)?0:wi(i))}},fg=function(t,e){var i=Di(t),n,r;return!i&&hs(t)&&(n=i=t.radius||Pn,t.values?(t=In(t.values),(r=!As(t[0]))&&(n*=n)):t=sd(t.increment)),ar(e,i?Ze(t)?function(o){return r=t(o),Math.abs(r-o)<=n?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Pn,u=0,d=t.length,f,h;d--;)r?(f=t[d].x-a,h=t[d].y-l,f=f*f+h*h):f=Math.abs(t[d]-a),f<c&&(c=f,u=d);return u=!n||c<=n?t[u]:o,r||u===o||As(o)?u:u+wi(o)}:sd(t))},dg=function(t,e,i,n){return ar(Di(t)?!e:i===!0?!!(i=0):!n,function(){return Di(t)?t[~~(Math.random()*t.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((t-i/2+Math.random()*(e-t+i*.99))/i)*i*n)/n})},$v=function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];return function(n){return e.reduce(function(r,o){return o(r)},n)}},qv=function(t,e){return function(i){return t(parseFloat(i))+(e||wi(i))}},Yv=function(t,e,i){return mg(t,e,0,1,i)},pg=function(t,e,i){return ar(i,function(n){return t[~~e(n)]})},Zv=function s(t,e,i){var n=e-t;return Di(t)?pg(t,s(0,t.length),e):ar(i,function(r){return(n+(r-t)%n)%n+t})},Jv=function s(t,e,i){var n=e-t,r=n*2;return Di(t)?pg(t,s(0,t.length-1),e):ar(i,function(o){return o=(r+(o-t)%r)%r||0,t+(o>n?r-o:o)})},To=function(t){return t.replace(Rv,function(e){var i=e.indexOf("[")+1,n=e.substring(i||7,i?e.indexOf("]"):e.length-1).split(Pv);return dg(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},mg=function(t,e,i,n,r){var o=e-t,a=n-i;return ar(r,function(l){return i+((l-t)/o*a||0)})},Kv=function s(t,e,i,n){var r=isNaN(t+e)?0:function(h){return(1-h)*t+h*e};if(!r){var o=ui(t),a={},l,c,u,d,f;if(i===!0&&(n=1)&&(i=null),o)t={p:t},e={p:e};else if(Di(t)&&!Di(e)){for(u=[],d=t.length,f=d-2,c=1;c<d;c++)u.push(s(t[c-1],t[c]));d--,r=function(g){g*=d;var _=Math.min(f,~~g);return u[_](g-_)},i=e}else n||(t=yo(Di(t)?[]:{},t));if(!u){for(l in e)xd.call(a,t,l,"get",e[l]);r=function(g){return bd(g,a)||(o?t.p:t)}}}return ar(i,r)},$m=function(t,e,i){var n=t.labels,r=Pn,o,a,l;for(o in n)a=n[o]-e,a<0==!!i&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},pn=function(t,e,i){var n=t.vars,r=n[e],o=Be,a=t._ctx,l,c,u;if(r)return l=n[e+"Params"],c=n.callbackScope||t,i&&sr.length&&Wc(),a&&(Be=a),u=l?r.apply(c,l):r.call(c),Be=o,u},Ua=function(t){return or(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Ti),t.progress()<1&&pn(t,"onInterrupt"),t},vo,gg=[],_g=function(t){if(t)if(t=!t.name&&t.default||t,ad()||t.headless){var e=t.name,i=Ze(t),n=e&&!i&&t.init?function(){this._props=[]}:t,r={init:Va,render:bd,add:xd,kill:py,modifier:dy,rawVars:0},o={targetTest:0,get:0,getSetter:eh,aliases:{},register:0};if(bo(),t!==n){if(sn[e])return;gn(n,gn(Xc(t,r),o)),yo(n.prototype,yo(r,Xc(t,o))),sn[n.prop=e]=n,t.targetTest&&(Hc.push(n),ud[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}tg(e,n),t.register&&t.register(Ni,n,Wi)}else gg.push(t)},Le=255,Oa={aqua:[0,Le,Le],lime:[0,Le,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Le],navy:[0,0,128],white:[Le,Le,Le],olive:[128,128,0],yellow:[Le,Le,0],orange:[Le,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Le,0,0],pink:[Le,192,203],cyan:[0,Le,Le],transparent:[Le,Le,Le,0]},qf=function(t,e,i){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(i-e)*t*6:t<.5?i:t*3<2?e+(i-e)*(2/3-t)*6:e)*Le+.5|0},xg=function(t,e,i){var n=t?As(t)?[t>>16,t>>8&Le,t&Le]:0:Oa.black,r,o,a,l,c,u,d,f,h,g;if(!n){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Oa[t])n=Oa[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return n=parseInt(t.substr(1,6),16),[n>>16,n>>8&Le,n&Le,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),n=[t>>16,t>>8&Le,t&Le]}else if(t.substr(0,3)==="hsl"){if(n=g=t.match(Hm),!e)l=+n[0]%360/360,c=+n[1]/100,u=+n[2]/100,o=u<=.5?u*(c+1):u+c-u*c,r=u*2-o,n.length>3&&(n[3]*=1),n[0]=qf(l+1/3,r,o),n[1]=qf(l,r,o),n[2]=qf(l-1/3,r,o);else if(~t.indexOf("="))return n=t.match(ld),i&&n.length<4&&(n[3]=1),n}else n=t.match(Hm)||Oa.transparent;n=n.map(Number)}return e&&!g&&(r=n[0]/Le,o=n[1]/Le,a=n[2]/Le,d=Math.max(r,o,a),f=Math.min(r,o,a),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===r?(o-a)/h+(o<a?6:0):d===o?(a-r)/h+2:(r-o)/h+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(u*100+.5)),i&&n.length<4&&(n[3]=1),n},vg=function(t){var e=[],i=[],n=-1;return t.split(Es).forEach(function(r){var o=r.match(Or)||[];e.push.apply(e,o),i.push(n+=o.length+1)}),e.c=i,e},qm=function(t,e,i){var n="",r=(t+n).match(Es),o=e?"hsla(":"rgba(",a=0,l,c,u,d;if(!r)return t;if(r=r.map(function(f){return(f=xg(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(u=vg(t),l=i.c,l.join(n)!==u.c.join(n)))for(c=t.replace(Es,"1").split(Or),d=c.length-1;a<d;a++)n+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:i).shift());if(!c)for(c=t.split(Es),d=c.length-1;a<d;a++)n+=c[a]+r[a];return n+c[d]},Es=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Oa)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),Qv=/hsl[a]?\(/,gd=function(t){var e=t.join(" "),i;if(Es.lastIndex=0,Es.test(e))return i=Qv.test(e),t[1]=qm(t[1],i),t[0]=qm(t[0],i,vg(t[1])),!0},Wa,rn=(function(){var s=Date.now,t=500,e=33,i=s(),n=i,r=1e3/240,o=r,a=[],l,c,u,d,f,h,g=function _(m){var p=s()-n,v=m===!0,S,y,b,T;if((p>t||p<0)&&(i+=p-e),n+=p,b=n-i,S=b-o,(S>0||v)&&(T=++d.frame,f=b-d.time*1e3,d.time=b=b/1e3,o+=S+(S>=r?0:r-S),y=1),v||(l=c(_)),y)for(h=0;h<a.length;h++)a[h](b,f,T,m)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){Qm&&(!jf&&ad()&&(ls=jf=window,hd=ls.document||{},mn.gsap=Ni,(ls.gsapVersions||(ls.gsapVersions=[])).push(Ni.version),jm(Vc||ls.GreenSockGlobals||!ls.gsap&&ls||{}),gg.forEach(_g)),u=typeof requestAnimationFrame!="undefined"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,o-d.time*1e3+1|0)},Wa=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Wa=0,c=Va},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){r=1e3/(m||240),o=d.time*1e3+r},add:function(m,p,v){var S=p?function(y,b,T,x){m(y,b,T,x),d.remove(S)}:m;return d.remove(m),a[v?"unshift":"push"](S),bo(),S},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&h>=p&&h--},_listeners:a},d})(),bo=function(){return!Wa&&rn.wake()},ve={},jv=/^[\d.\-M][\d.\-,\s]/,ty=/["']/g,ey=function(t){for(var e={},i=t.substr(1,t.length-3).split(":"),n=i[0],r=1,o=i.length,a,l,c;r<o;r++)l=i[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[n]=isNaN(c)?c.replace(ty,"").trim():+c,n=l.substr(a+1).trim();return e},iy=function(t){var e=t.indexOf("(")+1,i=t.indexOf(")"),n=t.indexOf("(",e);return t.substring(e,~n&&n<i?t.indexOf(")",i+1):i)},ny=function(t){var e=(t+"").split("("),i=ve[e[0]];return i&&e.length>1&&i.config?i.config.apply(null,~t.indexOf("{")?[ey(e[1])]:iy(t).split(",").map(ng)):ve._CE&&jv.test(t)?ve._CE("",t):i},sy=function(t){return function(e){return 1-t(1-e)}},Fr=function(t,e){return t&&(Ze(t)?t:ve[t]||ny(t))||e},kr=function(t,e,i,n){i===void 0&&(i=function(l){return 1-e(1-l)}),n===void 0&&(n=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:i,easeInOut:n},o;return Vi(t,function(a){ve[a]=mn[a]=r,ve[o=a.toLowerCase()]=i;for(var l in r)ve[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ve[a+"."+l]=r[l]}),r},yg=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Yf=function s(t,e,i){var n=e>=1?e:1,r=(i||(t?.3:.45))/(e<1?e:1),o=r/Qf*(Math.asin(1/n)||0),a=function(u){return u===1?1:n*Math.pow(2,-10*u)*Cv((u-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:yg(a);return r=Qf/r,l.config=function(c,u){return s(t,c,u)},l},Zf=function s(t,e){e===void 0&&(e=1.70158);var i=function(o){return o?--o*o*((e+1)*o+e)+1:0},n=t==="out"?i:t==="in"?function(r){return 1-i(1-r)}:yg(i);return n.config=function(r){return s(t,r)},n};Vi("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;kr(s+",Power"+(e-1),t?function(i){return Math.pow(i,e)}:function(i){return i},function(i){return 1-Math.pow(1-i,e)},function(i){return i<.5?Math.pow(i*2,e)/2:1-Math.pow((1-i)*2,e)/2})});ve.Linear.easeNone=ve.none=ve.Linear.easeIn;kr("Elastic",Yf("in"),Yf("out"),Yf());(function(s,t){var e=1/t,i=2*e,n=2.5*e,r=function(a){return a<e?s*a*a:a<i?s*Math.pow(a-1.5/t,2)+.75:a<n?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};kr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);kr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});kr("Circ",function(s){return-(Jm(1-s*s)-1)});kr("Sine",function(s){return s===1?1:-Av(s*wv)+1});kr("Back",Zf("in"),Zf("out"),Zf());ve.SteppedEase=ve.steps=mn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var i=1/t,n=t+(e?0:1),r=e?1:0,o=1-Ce;return function(a){return((n*qa(0,o,a)|0)+r)*i}}};Ha.ease=ve["quad.out"];Vi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return fd+=s+","+s+"Params,"});var _d=function(t,e){this.id=Ev++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:pd,this.set=e?e.getSetter:eh},Xa=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Mo(this,+e.duration,1,1),this.data=e.data,Be&&(this._ctx=Be,Be.data.push(this)),Wa||rn.wake()}var t=s.prototype;return t.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},t.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},t.totalDuration=function(i){return arguments.length?(this._dirty=0,Mo(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(i,n){if(bo(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(th(this,i),!r._dp||r.parent||og(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&cs(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===Ce||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),ig(this,i,n)),this},t.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Wm(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},t.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Wm(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(i,n){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,n):this._repeat?So(this._tTime,r)+1:1},t.timeScale=function(i,n){if(!arguments.length)return this._rts===-Ce?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?$c(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Ce?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(qa(-Math.abs(this._delay),a,r),n!==!1),jc(this),Bv(this)},t.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{bo(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Ce,o;if(r)for(this._tTime-=Ce,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=n+Ce){r=!1;break}o=o._next}this.totalTime(n,r)}return this},t.startTime=function(i){if(arguments.length){this._start=Ge(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&cs(n,this,this._start-this._delay),this}return this._start},t.endTime=function(i){return this._start+(on(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?$c(n.rawTime(i),this):this._tTime:this._tTime},t.revert=function(i){i===void 0&&(i=Nv);var n=Ti;return Ti=i,md(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Ti=n,this},t.globalTime=function(i){for(var n=this,r=arguments.length?i:n.rawTime();n;)r=n._start+r/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},t.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Xm(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,Xm(this),n?this.time(n):this}return this._rDelay},t.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},t.seek=function(i,n){return this.totalTime(Rn(this,i),on(n))},t.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,on(n)),this._dur||(this._zTime=-Ce),this},t.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},t.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},t.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Ce:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ce,this},t.isActive=function(){var i=this.parent||this._dp,n=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=n&&r<this.endTime(!0)-Ce)},t.eventCallback=function(i,n,r){var o=this.vars;return arguments.length>1?(n?(o[i]=n,r&&(o[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=n)):delete o[i],this):o[i]},t.then=function(i){var n=this,r=n._prom;return new Promise(function(o){var a=Ze(i)?i:sg,l=function(){var u=n.then;n.then=null,r&&r(),Ze(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=u),o(a),n.then=u};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},t.kill=function(){Ua(this)},s})();gn(Xa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ce,_prom:0,_ps:!1,_rts:1});var Li=(function(s){Zm(t,s);function t(i,n){var r;return i===void 0&&(i={}),r=s.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=on(i.sortChildren),Ve&&cs(i.parent||Ve,ws(r),n),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&ag(ws(r),i.scrollTrigger),r}var e=t.prototype;return e.to=function(n,r,o){return ka(0,arguments,this),this},e.from=function(n,r,o){return ka(1,arguments,this),this},e.fromTo=function(n,r,o,a){return ka(2,arguments,this),this},e.set=function(n,r,o){return r.duration=0,r.parent=this,Ba(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new je(n,r,Rn(this,o),1),this},e.call=function(n,r,o){return cs(this,je.delayedCall(0,n,r),o)},e.staggerTo=function(n,r,o,a,l,c,u){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new je(n,o,Rn(this,l)),this},e.staggerFrom=function(n,r,o,a,l,c,u){return o.runBackwards=1,Ba(o).immediateRender=on(o.immediateRender),this.staggerTo(n,r,o,a,l,c,u)},e.staggerFromTo=function(n,r,o,a,l,c,u,d){return a.startAt=o,Ba(a).immediateRender=on(a.immediateRender),this.staggerTo(n,r,a,l,c,u,d)},e.render=function(n,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=n<=0?0:Ge(n),d=this._zTime<0!=n<0&&(this._initted||!c),f,h,g,_,m,p,v,S,y,b,T,x;if(this!==Ve&&u>l&&n>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,n+=this._time-a),f=u,y=this._start,S=this._ts,p=!S,d&&(c||(a=this._zTime),(n||!r)&&(this._zTime=n)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(m*100+n,r,o);if(f=Ge(u%m),u===l?(_=this._repeat,f=c):(b=Ge(u/m),_=~~b,_&&_===b&&(f=c,_--),f>c&&(f=c)),b=So(this._tTime,m),!a&&this._tTime&&b!==_&&this._tTime-b*m-this._dur<=0&&(b=_),T&&_&1&&(f=c-f,x=1),_!==b&&!this._lock){var M=T&&b&1,C=M===(T&&_&1);if(_<b&&(M=!M),a=M?0:u%c?c:u,this._lock=1,this.render(a||(x?0:Ge(_*m)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&pn(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,b=_),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=Gv(this,Ge(a),Ge(f)),v&&(u-=f-(f=v._start))),this._tTime=u,this._time=f,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&u&&c&&!r&&!b&&(pn(this,"onStart"),this._tTime!==u))return this;if(f>=a&&n>=0)for(h=this._first;h;){if(g=h._next,(h._act||f>=h._start)&&h._ts&&v!==h){if(h.parent!==this)return this.render(n,r,o);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,r,o),f!==this._time||!this._ts&&!p){v=0,g&&(u+=this._zTime=-Ce);break}}h=g}else{h=this._last;for(var A=n<0?n:f;h;){if(g=h._prev,(h._act||A<=h._end)&&h._ts&&v!==h){if(h.parent!==this)return this.render(n,r,o);if(h.render(h._ts>0?(A-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(A-h._start)*h._ts,r,o||Ti&&md(h)),f!==this._time||!this._ts&&!p){v=0,g&&(u+=this._zTime=A?-Ce:Ce);break}}h=g}}if(v&&!r&&(this.pause(),v.render(f>=a?0:-Ce)._zTime=f>=a?1:-1,this._ts))return this._start=y,jc(this),this.render(n,r,o);this._onUpdate&&!r&&pn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&or(this,1),!r&&!(n<0&&!a)&&(u||a||!l)&&(pn(this,u===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(n,r){var o=this;if(As(r)||(r=Rn(this,r,n)),!(n instanceof Xa)){if(Di(n))return n.forEach(function(a){return o.add(a,r)}),this;if(ui(n))return this.addLabel(n,r);if(Ze(n))n=je.delayedCall(0,n);else return this}return this!==n?cs(this,n,r):this},e.getChildren=function(n,r,o,a){n===void 0&&(n=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Pn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof je?r&&l.push(c):(o&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(n){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===n)return r[o]},e.remove=function(n){return ui(n)?this.removeLabel(n):Ze(n)?this.killTweensOf(n):(n.parent===this&&Qc(this,n),n===this._recent&&(this._recent=this._last),Nr(this))},e.totalTime=function(n,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ge(rn.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),s.prototype.totalTime.call(this,n,r),this._forcing=0,this):this._tTime},e.addLabel=function(n,r){return this.labels[n]=Rn(this,r),this},e.removeLabel=function(n){return delete this.labels[n],this},e.addPause=function(n,r,o){var a=je.delayedCall(0,r||Va,o);return a.data="isPause",this._hasPause=1,cs(this,a,Rn(this,n))},e.removePause=function(n){var r=this._first;for(n=Rn(this,n);r;)r._start===n&&r.data==="isPause"&&or(r),r=r._next},e.killTweensOf=function(n,r,o){for(var a=this.getTweensOf(n,o),l=a.length;l--;)nr!==a[l]&&a[l].kill(n,r);return this},e.getTweensOf=function(n,r){for(var o=[],a=In(n),l=this._first,c=As(r),u;l;)l instanceof je?Fv(l._targets,a)&&(c?(!nr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(u=l.getTweensOf(a,r)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(n,r){r=r||{};var o=this,a=Rn(o,n),l=r,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,g=je.to(o,gn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ce,onStart:function(){if(o.pause(),!h){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==m&&Mo(g,m,0,1).render(g._time,!0,!0),h=1}u&&u.apply(g,d||[])}},r));return f?g.render(0):g},e.tweenFromTo=function(n,r,o){return this.tweenTo(r,gn({startAt:{time:Rn(this,n)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(n){return n===void 0&&(n=this._time),$m(this,Rn(this,n))},e.previousLabel=function(n){return n===void 0&&(n=this._time),$m(this,Rn(this,n),1)},e.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+Ce)},e.shiftChildren=function(n,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(n=Ge(n);a;)a._start>=o&&(a._start+=n,a._end+=n),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=n);return Nr(this)},e.invalidate=function(n){var r=this._first;for(this._lock=0;r;)r.invalidate(n),r=r._next;return s.prototype.invalidate.call(this,n)},e.clear=function(n){n===void 0&&(n=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),Nr(this)},e.totalDuration=function(n){var r=0,o=this,a=o._last,l=Pn,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-n:n));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,cs(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(r-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=Ge(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Mo(o,o===Ve&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(n){if(Ve._ts&&(ig(Ve,$c(n,Ve)),eg=rn.frame),rn.frame>=Gm){Gm+=an.autoSleep||120;var r=Ve._first;if((!r||!r._ts)&&an.autoSleep&&rn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||rn.sleep()}}},t})(Xa);gn(Li.prototype,{_lock:0,_hasPause:0,_forcing:0});var ry=function(t,e,i,n,r,o,a){var l=new Wi(this._pt,t,e,0,1,Md,null,r),c=0,u=0,d,f,h,g,_,m,p,v;for(l.b=i,l.e=n,i+="",n+="",(p=~n.indexOf("random("))&&(n=To(n)),o&&(v=[i,n],o(v,t,e),i=v[0],n=v[1]),f=i.match(Xf)||[];d=Xf.exec(n);)g=d[0],_=n.substring(c,d.index),h?h=(h+1)%5:_.substr(-5)==="rgba("&&(h=1),g!==f[u++]&&(m=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:m,c:g.charAt(1)==="="?Br(m,g)-m:parseFloat(g)-m,m:h&&h<4?Math.round:0},c=Xf.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=a,(cd.test(n)||p)&&(l.e=0),this._pt=l,l},xd=function(t,e,i,n,r,o,a,l,c,u){Ze(n)&&(n=n(r||0,t,o));var d=t[e],f=i!=="get"?i:Ze(d)?c?t[e.indexOf("set")||!Ze(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,h=Ze(d)?c?hy:Mg:Sd,g;if(ui(n)&&(~n.indexOf("random(")&&(n=To(n)),n.charAt(1)==="="&&(g=Br(f,n)+(wi(f)||0),(g||g===0)&&(n=g))),!u||f!==n||rd)return!isNaN(f*n)&&n!==""?(g=new Wi(this._pt,t,e,+f||0,n-(f||0),typeof d=="boolean"?fy:bg,0,h),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!d&&!(e in t)&&Kc(e,n),ry.call(this,t,e,f,n,h,l||an.stringFilter,c))},oy=function(t,e,i,n,r){if(Ze(t)&&(t=za(t,r,e,i,n)),!hs(t)||t.style&&t.nodeType||Di(t)||Km(t))return ui(t)?za(t,r,e,i,n):t;var o={},a;for(a in t)o[a]=za(t[a],r,e,i,n);return o},vd=function(t,e,i,n,r,o){var a,l,c,u;if(sn[t]&&(a=new sn[t]).init(r,a.rawVars?e[t]:oy(e[t],n,r,o,i),i,n,o)!==!1&&(i._pt=l=new Wi(i._pt,r,t,0,1,a.render,a,0,a.priority),i!==vo))for(c=i._ptLookup[i._targets.indexOf(r)],u=a._props.length;u--;)c[a._props[u]]=l;return a},nr,rd,yd=function s(t,e,i){var n=t.vars,r=n.ease,o=n.startAt,a=n.immediateRender,l=n.lazy,c=n.onUpdate,u=n.runBackwards,d=n.yoyoEase,f=n.keyframes,h=n.autoRevert,g=t._dur,_=t._startAt,m=t._targets,p=t.parent,v=p&&p.data==="nested"?p.vars.targets:m,S=t._overwrite==="auto"&&!od,y=t.timeline,b=n.easeReverse||d,T,x,M,C,A,D,N,H,L,z,G,k,et;if(y&&(!f||!r)&&(r="none"),t._ease=Fr(r,Ha.ease),t._rEase=b&&(Fr(b)||t._ease),t._from=!y&&!!n.runBackwards,t._from&&(t.ratio=1),!y||f&&!n.stagger){if(H=m[0]?rr(m[0]).harness:0,k=H&&n[H.prop],T=Xc(n,ud),_&&(_._zTime<0&&_.progress(1),e<0&&u&&a&&!h?_.render(-1,!0):_.revert(u&&g?zc:Dv),_._lazy=0),o){if(or(t._startAt=je.set(m,gn({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&on(l),startAt:null,delay:0,onUpdate:c&&function(){return pn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ti||!a&&!h)&&t._startAt.revert(zc),a&&g&&e<=0&&i<=0){e&&(t._zTime=e);return}}else if(u&&g&&!_){if(e&&(a=!1),M=gn({overwrite:!1,data:"isFromStart",lazy:a&&!_&&on(l),immediateRender:a,stagger:0,parent:p},T),k&&(M[H.prop]=k),or(t._startAt=je.set(m,M)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ti?t._startAt.revert(zc):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,Ce,Ce);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&on(l)||l&&!g,x=0;x<m.length;x++){if(A=m[x],N=A._gsap||dd(m)[x]._gsap,t._ptLookup[x]=z={},td[N.id]&&sr.length&&Wc(),G=v===m?x:v.indexOf(A),H&&(L=new H).init(A,k||T,t,G,v)!==!1&&(t._pt=C=new Wi(t._pt,A,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(X){z[X]=C}),L.priority&&(D=1)),!H||k)for(M in T)sn[M]&&(L=vd(M,T,t,G,A,v))?L.priority&&(D=1):z[M]=C=xd.call(t,A,M,"get",T[M],G,v,0,n.stringFilter);t._op&&t._op[x]&&t.kill(A,t._op[x]),S&&t._pt&&(nr=t,Ve.killTweensOf(A,z,t.globalTime(e)),et=!t.parent,nr=0),t._pt&&l&&(td[N.id]=1)}D&&Td(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!et,f&&e<=0&&y.render(Pn,!0,!0)},ay=function(t,e,i,n,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,d,f,h;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,h=t._targets.length;h--;){if(u=f[h][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return rd=1,t.vars[e]="+=0",yd(t,a),rd=0,l?Ga(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(n||n===0)&&!r?n:u.s+(n||0)+o*u.c,u.c=i-u.s,d.e&&(d.e=Je(i)+wi(d.e)),d.b&&(d.b=u.s+wi(d.b))},ly=function(t,e){var i=t[0]?rr(t[0]).harness:0,n=i&&i.aliases,r,o,a,l;if(!n)return e;r=yo({},e);for(o in n)if(o in r)for(l=n[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},cy=function(t,e,i,n){var r=e.ease||n||"power1.inOut",o,a;if(Di(e))a=i[t]||(i[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},za=function(t,e,i,n,r){return Ze(t)?t.call(e,i,n,r):ui(t)&&~t.indexOf("random(")?To(t):t},Yc=fd+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Sg={};Vi(Yc+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Sg[s]=1});Yc=Yc.split(",");var je=(function(s){Zm(t,s);function t(i,n,r,o){var a;typeof n=="number"&&(r.duration=n,n=r,r=null),a=s.call(this,o?n:Ba(n))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,g=l.keyframes,_=l.defaults,m=l.scrollTrigger,p=n.parent||Ve,v=(Di(i)||Km(i)?As(i[0]):"length"in n)?[i]:In(i),S,y,b,T,x,M,C,A;if(a._targets=v.length?dd(v):Ga("GSAP target "+i+" not found. https://gsap.com",!an.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,g||f||kc(c)||kc(u)){n=a.vars;var D=n.easeReverse||n.yoyoEase;if(S=a.timeline=new Li({data:"nested",defaults:_||{},targets:p&&p.data==="nested"?p.vars.targets:v}),S.kill(),S.parent=S._dp=ws(a),S._start=0,f||kc(c)||kc(u)){if(T=v.length,C=f&&ug(f),hs(f))for(x in f)~Yc.indexOf(x)&&(A||(A={}),A[x]=f[x]);for(y=0;y<T;y++)b=Xc(n,Sg),b.stagger=0,D&&(b.easeReverse=D),A&&yo(b,A),M=v[y],b.duration=+za(c,ws(a),y,M,v),b.delay=(+za(u,ws(a),y,M,v)||0)-a._delay,!f&&T===1&&b.delay&&(a._delay=u=b.delay,a._start+=u,b.delay=0),S.to(M,b,C?C(y,M,v):0),S._ease=ve.none;S.duration()?c=u=0:a.timeline=0}else if(g){Ba(gn(S.vars.defaults,{ease:"none"})),S._ease=Fr(g.ease||n.ease||"none");var N=0,H,L,z;if(Di(g))g.forEach(function(G){return S.to(v,G,">")}),S.duration();else{b={};for(x in g)x==="ease"||x==="easeEach"||cy(x,g[x],b,g.easeEach);for(x in b)for(H=b[x].sort(function(G,k){return G.t-k.t}),N=0,y=0;y<H.length;y++)L=H[y],z={ease:L.e,duration:(L.t-(y?H[y-1].t:0))/100*c},z[x]=L.v,S.to(v,z,N),N+=z.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return h===!0&&!od&&(nr=ws(a),Ve.killTweensOf(v),nr=0),cs(p,ws(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(d||!c&&!g&&a._start===Ge(p._time)&&on(d)&&kv(ws(a))&&p.data!=="nested")&&(a._tTime=-Ce,a.render(Math.max(0,-u)||0)),m&&ag(ws(a),m),a}var e=t.prototype;return e.render=function(n,r,o){var a=this._time,l=this._tDur,c=this._dur,u=n<0,d=n>l-Ce&&!u?l:n<Ce?0:n,f,h,g,_,m,p,v,S;if(!c)Hv(this,n,r,o);else if(d!==this._tTime||!n||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=d,S=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+n,r,o);if(f=Ge(d%_),d===l?(g=this._repeat,f=c):(m=Ge(d/_),g=~~m,g&&g===m?(f=c,g--):f>c&&(f=c)),p=this._yoyo&&g&1,p&&(f=c-f),m=So(this._tTime,_),f===a&&!o&&this._initted&&g===m)return this._tTime=d,this;g!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&f!==_&&this._initted&&(this._lock=o=1,this.render(Ge(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(lg(this,u?n:f,o,r,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(n,r,o)}if(this._rEase){var y=f<a;if(y!==this._inv){var b=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(y?-1:1)/b:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!r&&!m&&(pn(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(v,h.d),h=h._next;S&&S.render(n<0?n:S._dur*S._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=n),this._onUpdate&&!r&&(u&&ed(this,n,r,o),pn(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!r&&this.parent&&pn(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&ed(this,n,!0,!0),(n||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&or(this,1),!r&&!(u&&!a)&&(d||a||p)&&(pn(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),s.prototype.invalidate.call(this,n)},e.resetTo=function(n,r,o,a,l){Wa||rn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||yd(this,c),u=this._ease(c/this._dur),ay(this,n,r,o,a,u,c,l)?this.resetTo(n,r,o,a,1):(th(this,0),this.parent||rg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(n,r){if(r===void 0&&(r="all"),!n&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Ua(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ti),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(n,r,nr&&nr.vars.overwrite!==!0)._first||Ua(this),this.parent&&o!==this.timeline.totalDuration()&&Mo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=n?In(n):a,c=this._ptLookup,u=this._pt,d,f,h,g,_,m,p;if((!r||r==="all")&&Ov(a,l))return r==="all"&&(this._pt=0),Ua(this);for(d=this._op=this._op||[],r!=="all"&&(ui(r)&&(_={},Vi(r,function(v){return _[v]=1}),r=_),r=ly(a,r)),p=a.length;p--;)if(~l.indexOf(a[p])){f=c[p],r==="all"?(d[p]=r,g=f,h={}):(h=d[p]=d[p]||{},g=r);for(_ in g)m=f&&f[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Qc(this,m,"_pt"),delete f[_]),h!=="all"&&(h[_]=1)}return this._initted&&!this._pt&&u&&Ua(this),this},t.to=function(n,r){return new t(n,r,arguments[2])},t.from=function(n,r){return ka(1,arguments)},t.delayedCall=function(n,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(n,r,o){return ka(2,arguments)},t.set=function(n,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(n,r)},t.killTweensOf=function(n,r,o){return Ve.killTweensOf(n,r,o)},t})(Xa);gn(je.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Vi("staggerTo,staggerFrom,staggerFromTo",function(s){je[s]=function(){var t=new Li,e=id.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var Sd=function(t,e,i){return t[e]=i},Mg=function(t,e,i){return t[e](i)},hy=function(t,e,i,n){return t[e](n.fp,i)},uy=function(t,e,i){return t.setAttribute(e,i)},eh=function(t,e){return Ze(t[e])?Mg:Jc(t[e])&&t.setAttribute?uy:Sd},bg=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},fy=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Md=function(t,e){var i=e._pt,n="";if(!t&&e.b)n=e.b;else if(t===1&&e.e)n=e.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*t):Math.round((i.s+i.c*t)*1e4)/1e4)+n,i=i._next;n+=e.c}e.set(e.t,e.p,n,e)},bd=function(t,e){for(var i=e._pt;i;)i.r(t,i.d),i=i._next},dy=function(t,e,i,n){for(var r=this._pt,o;r;)o=r._next,r.p===n&&r.modifier(t,e,i),r=o},py=function(t){for(var e=this._pt,i,n;e;)n=e._next,e.p===t&&!e.op||e.op===t?Qc(this,e,"_pt"):e.dep||(i=1),e=n;return!i},my=function(t,e,i,n){n.mSet(t,e,n.m.call(n.tween,i,n.mt),n)},Td=function(t){for(var e=t._pt,i,n,r,o;e;){for(i=e._next,n=r;n&&n.pr>e.pr;)n=n._next;(e._prev=n?n._prev:o)?e._prev._next=e:r=e,(e._next=n)?n._prev=e:o=e,e=i}t._pt=r},Wi=(function(){function s(e,i,n,r,o,a,l,c,u){this.t=i,this.s=r,this.c=o,this.p=n,this.r=a||bg,this.d=l||this,this.set=c||Sd,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(i,n,r){this.mSet=this.mSet||this.set,this.set=my,this.m=i,this.mt=r,this.tween=n},s})();Vi(fd+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return ud[s]=1});mn.TweenMax=mn.TweenLite=je;mn.TimelineLite=mn.TimelineMax=Li;Ve=new Li({sortChildren:!1,defaults:Ha,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});an.stringFilter=gd;var Ur=[],Gc={},gy=[],Ym=0,_y=0,Jf=function(t){return(Gc[t]||gy).map(function(e){return e()})},$a=function(){var t=Date.now(),e=[];t-Ym>2&&(Jf("matchMediaInit"),Ur.forEach(function(i){var n=i.queries,r=i.conditions,o,a,l,c;for(a in n)o=ls.matchMedia(n[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(i.revert(),l&&e.push(i))}),Jf("matchMediaRevert"),e.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),Ym=t,Jf("matchMedia"))},Tg=(function(){function s(e,i){this.selector=i&&nd(i),this.data=[],this._r=[],this.isReverted=!1,this.id=_y++,e&&this.add(e)}var t=s.prototype;return t.add=function(i,n,r){Ze(i)&&(r=n,n=i,i=Ze);var o=this,a=function(){var c=Be,u=o.selector,d;return c&&c!==o&&c.data.push(o),r&&(o.selector=nd(r)),Be=o,d=n.apply(o,arguments),Ze(d)&&o._r.push(d),Be=c,o.selector=u,o.isReverted=!1,d};return o.last=a,i===Ze?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},t.ignore=function(i){var n=Be;Be=null,i(this),Be=n},t.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof s?i.push.apply(i,n.getTweens()):n instanceof je&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(i,n){var r=this;if(i?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=r.data.length;l--;)c=r.data[l],c instanceof Li?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof je)&&c.revert&&c.revert(i);r._r.forEach(function(u){return u(i,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var o=Ur.length;o--;)Ur[o].id===this.id&&Ur.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener($a):a.removeEventListener("change",$a)}),this._mqs=null}},t.revert=function(i){this.kill(i||{})},s})(),xy=(function(){function s(e){this.contexts=[],this.scope=e,Be&&Be.data.push(this)}var t=s.prototype;return t.add=function(i,n,r){hs(i)||(i={matches:i});var o=new Tg(0,r||this.scope),a=o.conditions={},l,c,u;Be&&!o.selector&&(o.selector=Be.selector),this.contexts.push(o),n=o.add("onMatch",n),o.queries=i;for(c in i)c==="all"?u=1:(l=ls.matchMedia(i[c]),l&&(Ur.indexOf(o)<0&&Ur.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener($a):l.addEventListener("change",$a),(o._mqs||(o._mqs=[])).push(l)));return u&&n(o,function(d){return o.add(null,d)}),this},t.revert=function(i){this.kill(i||{})},t.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},s})(),Zc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];e.forEach(function(n){return _g(n)})},timeline:function(t){return new Li(t)},getTweensOf:function(t,e){return Ve.getTweensOf(t,e)},getProperty:function(t,e,i,n){ui(t)&&(t=In(t)[0]);var r=rr(t||{}).get,o=i?sg:ng;return i==="native"&&(i=""),t&&(e?o((sn[e]&&sn[e].get||r)(t,e,i,n)):function(a,l,c){return o((sn[a]&&sn[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,i){if(t=In(t),t.length>1){var n=t.map(function(u){return Ni.quickSetter(u,e,i)}),r=n.length;return function(u){for(var d=r;d--;)n[d](u)}}t=t[0]||{};var o=sn[e],a=rr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var d=new o;vo._pt=0,d.init(t,i?u+i:u,vo,0,[t]),d.render(1,d),vo._pt&&bd(1,vo)}:a.set(t,l);return o?c:function(u){return c(t,l,i?u+i:u,a,1)}},quickTo:function(t,e,i){var n,r=Ni.to(t,gn((n={},n[e]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),o=function(l,c,u){return r.resetTo(e,l,c,u)};return o.tween=r,o},isTweening:function(t){return Ve.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Fr(t.ease,Ha.ease)),Vm(Ha,t||{})},config:function(t){return Vm(an,t||{})},registerEffect:function(t){var e=t.name,i=t.effect,n=t.plugins,r=t.defaults,o=t.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!sn[a]&&!mn[a]&&Ga(e+" effect requires "+a+" plugin.")}),$f[e]=function(a,l,c){return i(In(a),gn(l||{},r),c)},o&&(Li.prototype[e]=function(a,l,c){return this.add($f[e](a,hs(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ve[t]=Fr(e)},parseEase:function(t,e){return arguments.length?Fr(t,e):ve},getById:function(t){return Ve.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var i=new Li(t),n,r;for(i.smoothChildTiming=on(t.smoothChildTiming),Ve.remove(i),i._dp=0,i._time=i._tTime=Ve._time,n=Ve._first;n;)r=n._next,(e||!(!n._dur&&n instanceof je&&n.vars.onComplete===n._targets[0]))&&cs(i,n,n._start-n._delay),n=r;return cs(Ve,i,0),i},context:function(t,e){return t?new Tg(t,e):Be},matchMedia:function(t){return new xy(t)},matchMediaRefresh:function(){return Ur.forEach(function(t){var e=t.conditions,i,n;for(n in e)e[n]&&(e[n]=!1,i=1);i&&t.revert()})||$a()},addEventListener:function(t,e){var i=Gc[t]||(Gc[t]=[]);~i.indexOf(e)||i.push(e)},removeEventListener:function(t,e){var i=Gc[t],n=i&&i.indexOf(e);n>=0&&i.splice(n,1)},utils:{wrap:Zv,wrapYoyo:Jv,distribute:ug,random:dg,snap:fg,normalize:Yv,getUnit:wi,clamp:Wv,splitColor:xg,toArray:In,selector:nd,mapRange:mg,pipe:$v,unitize:qv,interpolate:Kv,shuffle:hg},install:jm,effects:$f,ticker:rn,updateRoot:Li.updateRoot,plugins:sn,globalTimeline:Ve,core:{PropTween:Wi,globals:tg,Tween:je,Timeline:Li,Animation:Xa,getCache:rr,_removeLinkedListItem:Qc,reverting:function(){return Ti},context:function(t){return t&&Be&&(Be.data.push(t),t._ctx=Be),Be},suppressOverwrites:function(t){return od=t}}};Vi("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Zc[s]=je[s]});rn.add(Li.updateRoot);vo=Zc.to({},{duration:0});var vy=function(t,e){for(var i=t._pt;i&&i.p!==e&&i.op!==e&&i.fp!==e;)i=i._next;return i},yy=function(t,e){var i=t._targets,n,r,o;for(n in e)for(r=i.length;r--;)o=t._ptLookup[r][n],o&&(o=o.d)&&(o._pt&&(o=vy(o,n)),o&&o.modifier&&o.modifier(e[n],t,i[r],n))},Kf=function(t,e){return{name:t,headless:1,rawVars:1,init:function(n,r,o){o._onInit=function(a){var l,c;if(ui(r)&&(l={},Vi(r,function(u){return l[u]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}yy(a,r)}}}},Ni=Zc.registerPlugin({name:"attr",init:function(t,e,i,n,r){var o,a,l;this.tween=i;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],n,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var i=e._pt;i;)Ti?i.set(i.t,i.p,i.b,i):i.r(t,i.d),i=i._next}},{name:"endArray",headless:1,init:function(t,e){for(var i=e.length;i--;)this.add(t,i,t[i]||0,e[i],0,0,0,0,0,1)}},Kf("roundProps",sd),Kf("modifiers"),Kf("snap",fg))||Zc;je.version=Li.version=Ni.version="3.15.1";Qm=1;ad()&&bo();var Sy=ve.Power0,My=ve.Power1,by=ve.Power2,Ty=ve.Power3,wy=ve.Power4,Ey=ve.Linear,Ay=ve.Quad,Cy=ve.Cubic,Ry=ve.Quart,Py=ve.Quint,Iy=ve.Strong,Ly=ve.Elastic,Dy=ve.Back,Ny=ve.SteppedEase,Fy=ve.Bounce,Uy=ve.Sine,Oy=ve.Expo,By=ve.Circ;var wg,lr,Eo,Pd,Vr,ky,Eg,Id,zy=function(){return typeof window!="undefined"},Rs={},Gr=180/Math.PI,Ao=Math.PI/180,wo=Math.atan2,Ag=1e8,Ld=/([A-Z])/g,Hy=/(left|right|width|margin|padding|x)/i,Gy=/[\s,\(]\S/,us={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ed=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Vy=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Wy=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Xy=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},$y=function(t,e){var i=e.s+e.c*t;e.set(e.t,e.p,~~(i+(i<0?-.5:.5))+e.u,e)},Fg=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Ug=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},qy=function(t,e,i){return t.style[e]=i},Yy=function(t,e,i){return t.style.setProperty(e,i)},Zy=function(t,e,i){return t._gsap[e]=i},Jy=function(t,e,i){return t._gsap.scaleX=t._gsap.scaleY=i},Ky=function(t,e,i,n,r){var o=t._gsap;o.scaleX=o.scaleY=i,o.renderTransform(r,o)},Qy=function(t,e,i,n,r){var o=t._gsap;o[e]=i,o.renderTransform(r,o)},We="transform",ln=We+"Origin",jy=function s(t,e){var i=this,n=this.target,r=n.style,o=n._gsap;if(t in Rs&&r){if(this.tfm=this.tfm||{},t!=="transform")t=us[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return i.tfm[a]=Cs(n,a)}):this.tfm[t]=o.x?o[t]:Cs(n,t),t===ln&&(this.tfm.zOrigin=o.zOrigin);else return us.transform.split(",").forEach(function(a){return s.call(i,a,e)});if(this.props.indexOf(We)>=0)return;o.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(ln,e,"")),t=We}(r||e)&&this.props.push(t,e,r[t])},Og=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},tS=function(){var t=this.props,e=this.target,i=e.style,n=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?i[t[r]]=t[r+2]:i.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Ld,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)n[o]=this.tfm[o];n.svg&&(n.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=Id(),(!r||!r.isStart)&&!i[We]&&(Og(i),n.zOrigin&&i[ln]&&(i[ln]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},Bg=function(t,e){var i={target:t,props:[],revert:tS,save:jy};return t._gsap||Ni.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(n){return i.save(n)}),i},kg,Ad=function(t,e){var i=lr.createElementNS?lr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):lr.createElement(t);return i&&i.style?i:lr.createElement(t)},_n=function s(t,e,i){var n=getComputedStyle(t);return n[e]||n.getPropertyValue(e.replace(Ld,"-$1").toLowerCase())||n.getPropertyValue(e)||!i&&s(t,Co(e)||e,1)||""},Cg="O,Moz,ms,Ms,Webkit".split(","),Co=function(t,e,i){var n=e||Vr,r=n.style,o=5;if(t in r&&!i)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Cg[o]+t in r););return o<0?null:(o===3?"ms":o>=0?Cg[o]:"")+t},Cd=function(){zy()&&window.document&&(wg=window,lr=wg.document,Eo=lr.documentElement,Vr=Ad("div")||{style:{}},ky=Ad("div"),We=Co(We),ln=We+"Origin",Vr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",kg=!!Co("perspective"),Id=Ni.core.reverting,Pd=1)},Rg=function(t){var e=t.ownerSVGElement,i=Ad("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=t.cloneNode(!0),r;n.style.display="block",i.appendChild(n),Eo.appendChild(i);try{r=n.getBBox()}catch{}return i.removeChild(n),Eo.removeChild(i),r},Pg=function(t,e){for(var i=e.length;i--;)if(t.hasAttribute(e[i]))return t.getAttribute(e[i])},zg=function(t){var e,i;try{e=t.getBBox()}catch{e=Rg(t),i=1}return e&&(e.width||e.height)||i||(e=Rg(t)),e&&!e.width&&!e.x&&!e.y?{x:+Pg(t,["x","cx","x1"])||0,y:+Pg(t,["y","cy","y1"])||0,width:0,height:0}:e},Hg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&zg(t))},hr=function(t,e){if(e){var i=t.style,n;e in Rs&&e!==ln&&(e=We),i.removeProperty?(n=e.substr(0,2),(n==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),i.removeProperty(n==="--"?e:e.replace(Ld,"-$1").toLowerCase())):i.removeAttribute(e)}},cr=function(t,e,i,n,r,o){var a=new Wi(t._pt,e,i,0,1,o?Ug:Fg);return t._pt=a,a.b=n,a.e=r,t._props.push(i),a},Ig={deg:1,rad:1,turn:1},eS={grid:1,flex:1},ur=function s(t,e,i,n){var r=parseFloat(i)||0,o=(i+"").trim().substr((r+"").length)||"px",a=Vr.style,l=Hy.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=n==="px",h=n==="%",g,_,m,p;if(n===o||!r||Ig[n]||Ig[o])return r;if(o!=="px"&&!f&&(r=s(t,e,i,"px")),p=t.getCTM&&Hg(t),(h||o==="%")&&(Rs[e]||~e.indexOf("adius")))return g=p?t.getBBox()[l?"width":"height"]:t[u],Je(h?r/g*d:r/100*g);if(a[l?"width":"height"]=d+(f?o:n),_=n!=="rem"&&~e.indexOf("adius")||n==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===lr||!_.appendChild)&&(_=lr.body),m=_._gsap,m&&h&&m.width&&l&&m.time===rn.time&&!m.uncache)return Je(r/m.width*d);if(h&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=d+n,g=t[u],v?t.style[e]=v:hr(t,e)}else(h||o==="%")&&!eS[_n(_,"display")]&&(a.position=_n(t,"position")),_===t&&(a.position="static"),_.appendChild(Vr),g=Vr[u],_.removeChild(Vr),a.position="absolute";return l&&h&&(m=rr(_),m.time=rn.time,m.width=_[u]),Je(f?g*r/d:g&&r?d/g*r:0)},Cs=function(t,e,i,n){var r;return Pd||Cd(),e in us&&e!=="transform"&&(e=us[e],~e.indexOf(",")&&(e=e.split(",")[0])),Rs[e]&&e!=="transform"?(r=Ja(t,n),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:nh(_n(t,ln))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||n||~(r+"").indexOf("calc("))&&(r=ih[e]&&ih[e](t,e,i)||_n(t,e)||pd(t,e)||(e==="opacity"?1:0))),i&&!~(r+"").trim().indexOf(" ")?ur(t,e,r,i)+i:r},iS=function(t,e,i,n){if(!i||i==="none"){var r=Co(e,t,1),o=r&&_n(t,r,1);o&&o!==i?(e=r,i=o):e==="borderColor"&&(i=_n(t,"borderTopColor"))}var a=new Wi(this._pt,t.style,e,0,1,Md),l=0,c=0,u,d,f,h,g,_,m,p,v,S,y,b;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=_n(t,n.substring(4,n.indexOf(")")))),n==="auto"&&(_=t.style[e],t.style[e]=n,n=_n(t,e)||n,_?t.style[e]=_:hr(t,e)),u=[i,n],gd(u),i=u[0],n=u[1],f=i.match(Or)||[],b=n.match(Or)||[],b.length){for(;d=Or.exec(n);)m=d[0],v=n.substring(l,d.index),g?g=(g+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(g=1),m!==(_=f[c++]||"")&&(h=parseFloat(_)||0,y=_.substr((h+"").length),m.charAt(1)==="="&&(m=Br(h,m)+y),p=parseFloat(m),S=m.substr((p+"").length),l=Or.lastIndex-S.length,S||(S=S||an.units[e]||y,l===n.length&&(n+=S,a.e+=S)),y!==S&&(h=ur(t,e,_,S)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:h,c:p-h,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=e==="display"&&n==="none"?Ug:Fg;return cd.test(n)&&(a.e=0),this._pt=a,a},Lg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},nS=function(t){var e=t.split(" "),i=e[0],n=e[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(t=i,i=n,n=t),e[0]=Lg[i]||i,e[1]=Lg[n]||n,e.join(" ")},sS=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var i=e.t,n=i.style,r=e.u,o=i._gsap,a,l,c;if(r==="all"||r===!0)n.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Rs[a]&&(l=1,a=a==="transformOrigin"?ln:We),hr(i,a);l&&(hr(i,We),o&&(o.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",Ja(i,1),o.uncache=1,Og(n)))}},ih={clearProps:function(t,e,i,n,r){if(r.data!=="isFromStart"){var o=t._pt=new Wi(t._pt,e,i,0,0,sS);return o.u=n,o.pr=-10,o.tween=r,t._props.push(i),1}}},Za=[1,0,0,1,0,0],Gg={},Vg=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Dg=function(t){var e=_n(t,We);return Vg(e)?Za:e.substr(7).match(ld).map(Je)},Dd=function(t,e){var i=t._gsap||rr(t),n=t.style,r=Dg(t),o,a,l,c;return i.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Za:r):(r===Za&&!t.offsetParent&&t!==Eo&&!i.svg&&(l=n.display,n.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Eo.appendChild(t)),r=Dg(t),l?n.display=l:hr(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Eo.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Rd=function(t,e,i,n,r,o){var a=t._gsap,l=r||Dd(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,h=l[0],g=l[1],_=l[2],m=l[3],p=l[4],v=l[5],S=e.split(" "),y=parseFloat(S[0])||0,b=parseFloat(S[1])||0,T,x,M,C;i?l!==Za&&(x=h*m-g*_)&&(M=y*(m/x)+b*(-_/x)+(_*v-m*p)/x,C=y*(-g/x)+b*(h/x)-(h*v-g*p)/x,y=M,b=C):(T=zg(t),y=T.x+(~S[0].indexOf("%")?y/100*T.width:y),b=T.y+(~(S[1]||S[0]).indexOf("%")?b/100*T.height:b)),n||n!==!1&&a.smooth?(p=y-c,v=b-u,a.xOffset=d+(p*h+v*_)-p,a.yOffset=f+(p*g+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=b,a.smooth=!!n,a.origin=e,a.originIsAbsolute=!!i,t.style[ln]="0px 0px",o&&(cr(o,a,"xOrigin",c,y),cr(o,a,"yOrigin",u,b),cr(o,a,"xOffset",d,a.xOffset),cr(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",y+" "+b)},Ja=function(t,e){var i=t._gsap||new _d(t);if("x"in i&&!e&&!i.uncache)return i;var n=t.style,r=i.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=_n(t,ln)||"0",u,d,f,h,g,_,m,p,v,S,y,b,T,x,M,C,A,D,N,H,L,z,G,k,et,X,P,K,wt,kt,Y,ft;return u=d=f=_=m=p=v=S=y=0,h=g=1,i.svg=!!(t.getCTM&&Hg(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[We]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[We]!=="none"?l[We]:"")),n.scale=n.rotate=n.translate="none"),x=Dd(t,i.svg),i.svg&&(i.uncache?(et=t.getBBox(),c=i.xOrigin-et.x+"px "+(i.yOrigin-et.y)+"px",k=""):k=!e&&t.getAttribute("data-svg-origin"),Rd(t,k||c,!!k||i.originIsAbsolute,i.smooth!==!1,x)),b=i.xOrigin||0,T=i.yOrigin||0,x!==Za&&(D=x[0],N=x[1],H=x[2],L=x[3],u=z=x[4],d=G=x[5],x.length===6?(h=Math.sqrt(D*D+N*N),g=Math.sqrt(L*L+H*H),_=D||N?wo(N,D)*Gr:0,v=H||L?wo(H,L)*Gr+_:0,v&&(g*=Math.abs(Math.cos(v*Ao))),i.svg&&(u-=b-(b*D+T*H),d-=T-(b*N+T*L))):(ft=x[6],kt=x[7],P=x[8],K=x[9],wt=x[10],Y=x[11],u=x[12],d=x[13],f=x[14],M=wo(ft,wt),m=M*Gr,M&&(C=Math.cos(-M),A=Math.sin(-M),k=z*C+P*A,et=G*C+K*A,X=ft*C+wt*A,P=z*-A+P*C,K=G*-A+K*C,wt=ft*-A+wt*C,Y=kt*-A+Y*C,z=k,G=et,ft=X),M=wo(-H,wt),p=M*Gr,M&&(C=Math.cos(-M),A=Math.sin(-M),k=D*C-P*A,et=N*C-K*A,X=H*C-wt*A,Y=L*A+Y*C,D=k,N=et,H=X),M=wo(N,D),_=M*Gr,M&&(C=Math.cos(M),A=Math.sin(M),k=D*C+N*A,et=z*C+G*A,N=N*C-D*A,G=G*C-z*A,D=k,z=et),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,p=180-p),h=Je(Math.sqrt(D*D+N*N+H*H)),g=Je(Math.sqrt(G*G+ft*ft)),M=wo(z,G),v=Math.abs(M)>2e-4?M*Gr:0,y=Y?1/(Y<0?-Y:Y):0),i.svg&&(k=t.getAttribute("transform"),i.forceCSS=t.setAttribute("transform","")||!Vg(_n(t,We)),k&&t.setAttribute("transform",k))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(h*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,v+=v<=0?180:-180)),e=e||i.uncache,i.x=u-((i.xPercent=u&&(!e&&i.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*i.xPercent/100:0)+o,i.y=d-((i.yPercent=d&&(!e&&i.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*i.yPercent/100:0)+o,i.z=f+o,i.scaleX=Je(h),i.scaleY=Je(g),i.rotation=Je(_)+a,i.rotationX=Je(m)+a,i.rotationY=Je(p)+a,i.skewX=v+a,i.skewY=S+a,i.transformPerspective=y+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!e&&i.zOrigin||0)&&(n[ln]=nh(c)),i.xOffset=i.yOffset=0,i.force3D=an.force3D,i.renderTransform=i.svg?oS:kg?Wg:rS,i.uncache=0,i},nh=function(t){return(t=t.split(" "))[0]+" "+t[1]},wd=function(t,e,i){var n=wi(e);return Je(parseFloat(e)+parseFloat(ur(t,"x",i+"px",n)))+n},rS=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Wg(t,e)},zr="0deg",Ya="0px",Hr=") ",Wg=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,u=i.rotationY,d=i.rotationX,f=i.skewX,h=i.skewY,g=i.scaleX,_=i.scaleY,m=i.transformPerspective,p=i.force3D,v=i.target,S=i.zOrigin,y="",b=p==="auto"&&t&&t!==1||p===!0;if(S&&(d!==zr||u!==zr)){var T=parseFloat(u)*Ao,x=Math.sin(T),M=Math.cos(T),C;T=parseFloat(d)*Ao,C=Math.cos(T),o=wd(v,o,x*C*-S),a=wd(v,a,-Math.sin(T)*-S),l=wd(v,l,M*C*-S+S)}m!==Ya&&(y+="perspective("+m+Hr),(n||r)&&(y+="translate("+n+"%, "+r+"%) "),(b||o!==Ya||a!==Ya||l!==Ya)&&(y+=l!==Ya||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Hr),c!==zr&&(y+="rotate("+c+Hr),u!==zr&&(y+="rotateY("+u+Hr),d!==zr&&(y+="rotateX("+d+Hr),(f!==zr||h!==zr)&&(y+="skew("+f+", "+h+Hr),(g!==1||_!==1)&&(y+="scale("+g+", "+_+Hr),v.style[We]=y||"translate(0, 0)"},oS=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,u=i.skewY,d=i.scaleX,f=i.scaleY,h=i.target,g=i.xOrigin,_=i.yOrigin,m=i.xOffset,p=i.yOffset,v=i.forceCSS,S=parseFloat(o),y=parseFloat(a),b,T,x,M,C;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Ao,c*=Ao,b=Math.cos(l)*d,T=Math.sin(l)*d,x=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(u*=Ao,C=Math.tan(c-u),C=Math.sqrt(1+C*C),x*=C,M*=C,u&&(C=Math.tan(u),C=Math.sqrt(1+C*C),b*=C,T*=C)),b=Je(b),T=Je(T),x=Je(x),M=Je(M)):(b=d,M=f,T=x=0),(S&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(S=ur(h,"x",o,"px"),y=ur(h,"y",a,"px")),(g||_||m||p)&&(S=Je(S+g-(g*b+_*x)+m),y=Je(y+_-(g*T+_*M)+p)),(n||r)&&(C=h.getBBox(),S=Je(S+n/100*C.width),y=Je(y+r/100*C.height)),C="matrix("+b+","+T+","+x+","+M+","+S+","+y+")",h.setAttribute("transform",C),v&&(h.style[We]=C)},aS=function(t,e,i,n,r){var o=360,a=ui(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Gr:1),c=l-n,u=n+c+"deg",d,f;return a&&(d=r.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*Ag)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*Ag)%o-~~(c/o)*o)),t._pt=f=new Wi(t._pt,e,i,n,c,Vy),f.e=u,f.u="deg",t._props.push(i),f},Ng=function(t,e){for(var i in e)t[i]=e[i];return t},lS=function(t,e,i){var n=Ng({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,u,d,f,h,g;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[We]=e,a=Ja(i,1),hr(i,We),i.setAttribute("transform",c)):(c=getComputedStyle(i)[We],o[We]=e,a=Ja(i,1),o[We]=c);for(l in Rs)c=n[l],u=a[l],c!==u&&r.indexOf(l)<0&&(h=wi(c),g=wi(u),d=h!==g?ur(i,l,c,g):parseFloat(c),f=parseFloat(u),t._pt=new Wi(t._pt,a,l,d,f-d,Ed),t._pt.u=g||0,t._props.push(l));Ng(a,n)};Vi("padding,margin,Width,Radius",function(s,t){var e="Top",i="Right",n="Bottom",r="Left",o=(t<3?[e,i,n,r]:[e+r,e+i,n+i,n+r]).map(function(a){return t<2?s+a:"border"+a+s});ih[t>1?"border"+s:s]=function(a,l,c,u,d){var f,h;if(arguments.length<4)return f=o.map(function(g){return Cs(a,g,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},o.forEach(function(g,_){return h[g]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,h,d)}});var Nd={name:"css",register:Cd,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,i,n,r){var o=this._props,a=t.style,l=i.vars.startAt,c,u,d,f,h,g,_,m,p,v,S,y,b,T,x,M,C;Pd||Cd(),this.styles=this.styles||Bg(t),M=this.styles.props,this.tween=i;for(_ in e)if(_!=="autoRound"&&(u=e[_],!(sn[_]&&vd(_,e,i,n,t,r)))){if(h=typeof u,g=ih[_],h==="function"&&(u=u.call(i,n,t,r),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=To(u)),g)g(this,t,_,u,i)&&(x=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),u+="",Es.lastIndex=0,Es.test(c)||(m=wi(c),p=wi(u),p?m!==p&&(c=ur(t,_,c,p)+p):m&&(u+=m)),this.add(a,"setProperty",c,u,n,r,0,0,_),o.push(_),M.push(_,0,a[_]);else if(h!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(i,n,t,r):l[_],ui(c)&&~c.indexOf("random(")&&(c=To(c)),wi(c+"")||c==="auto"||(c+=an.units[_]||wi(Cs(t,_))||""),(c+"").charAt(1)==="="&&(c=Cs(t,_))):c=Cs(t,_),f=parseFloat(c),v=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),_ in us&&(_==="autoAlpha"&&(f===1&&Cs(t,"visibility")==="hidden"&&d&&(f=0),M.push("visibility",0,a.visibility),cr(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=us[_],~_.indexOf(",")&&(_=_.split(",")[0]))),S=_ in Rs,S){if(this.styles.save(_),C=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=_n(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=t.style.perspective;t.style.perspective=u,u=_n(t,"perspective"),A?t.style.perspective=A:hr(t,"perspective")}d=parseFloat(u)}if(y||(b=t._gsap,b.renderTransform&&!e.parseTransform||Ja(t,e.parseTransform),T=e.smoothOrigin!==!1&&b.smooth,y=this._pt=new Wi(this._pt,a,We,0,1,b.renderTransform,b,0,-1),y.dep=1),_==="scale")this._pt=new Wi(this._pt,b,"scaleY",b.scaleY,(v?Br(b.scaleY,v+d):d)-b.scaleY||0,Ed),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){M.push(ln,0,a[ln]),u=nS(u),b.svg?Rd(t,u,0,T,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==b.zOrigin&&cr(this,b,"zOrigin",b.zOrigin,p),cr(this,a,_,nh(c),nh(u)));continue}else if(_==="svgOrigin"){Rd(t,u,1,T,0,this);continue}else if(_ in Gg){aS(this,b,_,f,v?Br(f,v+u):u);continue}else if(_==="smoothOrigin"){cr(this,b,"smooth",b.smooth,u);continue}else if(_==="force3D"){b[_]=u;continue}else if(_==="transform"){lS(this,u,t);continue}}else _ in a||(_=Co(_)||_);if(S||(d||d===0)&&(f||f===0)&&!Gy.test(u)&&_ in a)m=(c+"").substr((f+"").length),d||(d=0),p=wi(u)||(_ in an.units?an.units[_]:m),m!==p&&(f=ur(t,_,c,p)),this._pt=new Wi(this._pt,S?b:a,_,f,(v?Br(f,v+d):d)-f,!S&&(p==="px"||_==="zIndex")&&e.autoRound!==!1?$y:Ed),this._pt.u=p||0,S&&C!==u?(this._pt.b=c,this._pt.e=C,this._pt.r=Xy):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=Wy);else if(_ in a)iS.call(this,t,_,c,v?v+u:u);else if(_ in t)this.add(t,_,c||t[_],v?v+u:u,n,r);else if(_!=="parseTransform"){Kc(_,u);continue}S||(_ in a?M.push(_,0,a[_]):typeof t[_]=="function"?M.push(_,2,t[_]()):M.push(_,1,c||t[_])),o.push(_)}}x&&Td(this)},render:function(t,e){if(e.tween._time||!Id())for(var i=e._pt;i;)i.r(t,i.d),i=i._next;else e.styles.revert()},get:Cs,aliases:us,getSetter:function(t,e,i){var n=us[e];return n&&n.indexOf(",")<0&&(e=n),e in Rs&&e!==ln&&(t._gsap.x||Cs(t,"x"))?i&&Eg===i?e==="scale"?Jy:Zy:(Eg=i||{})&&(e==="scale"?Ky:Qy):t.style&&!Jc(t.style[e])?qy:~e.indexOf("-")?Yy:eh(t,e)},core:{_removeProperty:hr,_getMatrix:Dd}};Ni.utils.checkPrefix=Co;Ni.core.getStyleSaver=Bg;(function(s,t,e,i){var n=Vi(s+","+t+","+e,function(r){Rs[r]=1});Vi(t,function(r){an.units[r]="deg",Gg[r]=1}),us[n[13]]=s+","+t,Vi(i,function(r){var o=r.split(":");us[o[1]]=n[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Vi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){an.units[s]="px"});Ni.registerPlugin(Nd);var oe=Ni.registerPlugin(Nd)||Ni,TA=oe.core.Tween;function Xg(s,t){for(var e=0;e<t.length;e++){var i=t[e];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(s,i.key,i)}}function cS(s,t,e){return t&&Xg(s.prototype,t),e&&Xg(s,e),s}var Ei,oh,hS,cn,fr,dr,Po,qg,Wr,Io,Yg,Ps,Yn,Zg,Jg=function(){return Ei||typeof window!="undefined"&&(Ei=window.gsap)&&Ei.registerPlugin&&Ei},Kg=1,Ro=[],ae=[],Zn=[],Qa=Date.now,Fd=function(t,e){return e},uS=function(){var t=Io.core,e=t.bridge||{},i=t._scrollers,n=t._proxies;i.push.apply(i,ae),n.push.apply(n,Zn),ae=i,Zn=n,Fd=function(o,a){return e[o](a)}},Ls=function(t,e){return~Zn.indexOf(t)&&Zn[Zn.indexOf(t)+1][e]},ja=function(t){return!!~Yg.indexOf(t)},$i=function(t,e,i,n,r){return t.addEventListener(e,i,{passive:n!==!1,capture:!!r})},Xi=function(t,e,i,n){return t.removeEventListener(e,i,!!n)},sh="scrollLeft",rh="scrollTop",Ud=function(){return Ps&&Ps.isPressed||ae.cache++},ah=function(t,e){var i=function n(r){if(r||r===0){Kg&&cn.history.scrollRestoration!=="manual"&&(cn.history.scrollRestoration="manual");var o=Ps&&Ps.isPressed;r=n.v=Math.round(r)||(Ps&&Ps.iOS?1:0),t(r),n.cacheID=ae.cache,o&&Fd("ss",r)}else(e||ae.cache!==n.cacheID||Fd("ref"))&&(n.cacheID=ae.cache,n.v=t());return n.v+n.offset};return i.offset=0,t&&i},Fi={s:sh,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:ah(function(s){return arguments.length?cn.scrollTo(s,ni.sc()):cn.pageXOffset||fr[sh]||dr[sh]||Po[sh]||0})},ni={s:rh,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Fi,sc:ah(function(s){return arguments.length?cn.scrollTo(Fi.sc(),s):cn.pageYOffset||fr[rh]||dr[rh]||Po[rh]||0})},qi=function(t,e){return(e&&e._ctx&&e._ctx.selector||Ei.utils.toArray)(t)[0]||(typeof t=="string"&&Ei.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},fS=function(t,e){for(var i=e.length;i--;)if(e[i]===t||e[i].contains(t))return!0;return!1},Is=function(t,e){var i=e.s,n=e.sc;ja(t)&&(t=fr.scrollingElement||dr);var r=ae.indexOf(t),o=n===ni.sc?1:2;!~r&&(r=ae.push(t)-1),ae[r+o]||$i(t,"scroll",Ud);var a=ae[r+o],l=a||(ae[r+o]=ah(Ls(t,i),!0)||(ja(t)?n:ah(function(c){return arguments.length?t[i]=c:t[i]})));return l.target=t,a||(l.smooth=Ei.getProperty(t,"scrollBehavior")==="smooth"),l},lh=function(t,e,i){var n=t,r=t,o=Qa(),a=o,l=e||50,c=Math.max(500,l*3),u=function(g,_){var m=Qa();_||m-o>l?(r=n,n=g,a=o,o=m):i?n+=g:n=r+(g-r)/(m-a)*(o-a)},d=function(){r=n=i?0:n,a=o=0},f=function(g){var _=a,m=r,p=Qa();return(g||g===0)&&g!==n&&u(g),o===a||p-a>c?0:(n+(i?m:-m))/((i?p:o)-_)*1e3};return{update:u,reset:d,getVelocity:f}},Ka=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},$g=function(t){var e=Math.max.apply(Math,t),i=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(i)?e:i},Qg=function(){Io=Ei.core.globals().ScrollTrigger,Io&&Io.core&&uS()},jg=function(t){return Ei=t||Jg(),!oh&&Ei&&typeof document!="undefined"&&document.body&&(cn=window,fr=document,dr=fr.documentElement,Po=fr.body,Yg=[cn,fr,dr,Po],hS=Ei.utils.clamp,Zg=Ei.core.context||function(){},Wr="onpointerenter"in Po?"pointer":"mouse",qg=Ke.isTouch=cn.matchMedia&&cn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in cn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Yn=Ke.eventTypes=("ontouchstart"in dr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in dr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Kg=0},500),oh=1),Io||Qg(),oh};Fi.op=ni;ae.cache=0;var Ke=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(i){oh||jg(Ei)||console.warn("Please gsap.registerPlugin(Observer)"),Io||Qg();var n=i.tolerance,r=i.dragMinimum,o=i.type,a=i.target,l=i.lineHeight,c=i.debounce,u=i.preventDefault,d=i.onStop,f=i.onStopDelay,h=i.ignore,g=i.wheelSpeed,_=i.event,m=i.onDragStart,p=i.onDragEnd,v=i.onDrag,S=i.onPress,y=i.onRelease,b=i.onRight,T=i.onLeft,x=i.onUp,M=i.onDown,C=i.onChangeX,A=i.onChangeY,D=i.onChange,N=i.onToggleX,H=i.onToggleY,L=i.onHover,z=i.onHoverEnd,G=i.onMove,k=i.ignoreCheck,et=i.isNormalizer,X=i.onGestureStart,P=i.onGestureEnd,K=i.onWheel,wt=i.onEnable,kt=i.onDisable,Y=i.onClick,ft=i.scrollSpeed,vt=i.capture,At=i.allowClicks,_t=i.lockAxis,Pt=i.onLockAxis;this.target=a=qi(a)||dr,this.vars=i,h&&(h=Ei.utils.toArray(h)),n=n||1e-9,r=r||0,g=g||1,ft=ft||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(cn.getComputedStyle(Po).lineHeight)||22);var pe,Ft,Yt,It,Q,ht,dt,I=this,tt=0,Ut=0,ct=i.passive||!u&&i.passive!==!1,Rt=Is(a,Fi),Ot=Is(a,ni),$t=Rt(),U=Ot(),re=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Yn[0]==="pointerdown",jt=ja(a),Jt=a.ownerDocument||fr,at=[0,0,0],me=[0,0,0],zt=0,Kt=function(){return zt=Qa()},R=function(Mt,ot){return(I.event=Mt)&&h&&fS(Mt.target,h)||ot&&re&&Mt.pointerType!=="touch"||k&&k(Mt,ot)},w=function(){I._vx.reset(),I._vy.reset(),Ft.pause(),d&&d(I)},W=function(){var Mt=I.deltaX=$g(at),ot=I.deltaY=$g(me),nt=Math.abs(Mt)>=n,Tt=Math.abs(ot)>=n;D&&(nt||Tt)&&D(I,Mt,ot,at,me),nt&&(b&&I.deltaX>0&&b(I),T&&I.deltaX<0&&T(I),C&&C(I),N&&I.deltaX<0!=tt<0&&N(I),tt=I.deltaX,at[0]=at[1]=at[2]=0),Tt&&(M&&I.deltaY>0&&M(I),x&&I.deltaY<0&&x(I),A&&A(I),H&&I.deltaY<0!=Ut<0&&H(I),Ut=I.deltaY,me[0]=me[1]=me[2]=0),(It||Yt)&&(G&&G(I),Yt&&(m&&Yt===1&&m(I),v&&v(I),Yt=0),It=!1),ht&&!(ht=!1)&&Pt&&Pt(I),Q&&(K(I),Q=!1),pe=0},ut=function(Mt,ot,nt){at[nt]+=Mt,me[nt]+=ot,I._vx.update(Mt),I._vy.update(ot),c?pe||(pe=requestAnimationFrame(W)):W()},rt=function(Mt,ot){_t&&!dt&&(I.axis=dt=Math.abs(Mt)>Math.abs(ot)?"x":"y",ht=!0),dt!=="y"&&(at[2]+=Mt,I._vx.update(Mt,!0)),dt!=="x"&&(me[2]+=ot,I._vy.update(ot,!0)),c?pe||(pe=requestAnimationFrame(W)):W()},xt=function(Mt){if(!R(Mt,1)){Mt=Ka(Mt,u);var ot=Mt.clientX,nt=Mt.clientY,Tt=ot-I.x,st=nt-I.y,Dt=I.isDragging;I.x=ot,I.y=nt,(Dt||(Tt||st)&&(Math.abs(I.startX-ot)>=r||Math.abs(I.startY-nt)>=r))&&(Yt||(Yt=Dt?2:1),Dt||(I.isDragging=!0),rt(Tt,st))}},bt=I.onPress=function(pt){R(pt,1)||pt&&pt.button||(I.axis=dt=null,Ft.pause(),I.isPressed=!0,pt=Ka(pt),tt=Ut=0,I.startX=I.x=pt.clientX,I.startY=I.y=pt.clientY,I._vx.reset(),I._vy.reset(),$i(et?a:Jt,Yn[1],xt,ct,!0),I.deltaX=I.deltaY=0,S&&S(I))},$=I.onRelease=function(pt){if(!R(pt,1)){Xi(et?a:Jt,Yn[1],xt,!0);var Mt=!isNaN(I.y-I.startY),ot=I.isDragging,nt=ot&&(Math.abs(I.x-I.startX)>3||Math.abs(I.y-I.startY)>3),Tt=Ka(pt);!nt&&Mt&&(I._vx.reset(),I._vy.reset(),u&&At&&Ei.delayedCall(.08,function(){if(Qa()-zt>300&&!pt.defaultPrevented){if(pt.target.click)pt.target.click();else if(Jt.createEvent){var st=Jt.createEvent("MouseEvents");st.initMouseEvent("click",!0,!0,cn,1,Tt.screenX,Tt.screenY,Tt.clientX,Tt.clientY,!1,!1,!1,!1,0,null),pt.target.dispatchEvent(st)}}})),I.isDragging=I.isGesturing=I.isPressed=!1,d&&ot&&!et&&Ft.restart(!0),Yt&&W(),p&&ot&&p(I),y&&y(I,nt)}},it=function(Mt){return Mt.touches&&Mt.touches.length>1&&(I.isGesturing=!0)&&X(Mt,I.isDragging)},gt=function(){return(I.isGesturing=!1)||P(I)},F=function(Mt){if(!R(Mt)){var ot=Rt(),nt=Ot();ut((ot-$t)*ft,(nt-U)*ft,1),$t=ot,U=nt,d&&Ft.restart(!0)}},j=function(Mt){if(!R(Mt)){Mt=Ka(Mt,u),K&&(Q=!0);var ot=(Mt.deltaMode===1?l:Mt.deltaMode===2?cn.innerHeight:1)*g;ut(Mt.deltaX*ot,Mt.deltaY*ot,0),d&&!et&&Ft.restart(!0)}},J=function(Mt){if(!R(Mt)){var ot=Mt.clientX,nt=Mt.clientY,Tt=ot-I.x,st=nt-I.y;I.x=ot,I.y=nt,It=!0,d&&Ft.restart(!0),(Tt||st)&&rt(Tt,st)}},yt=function(Mt){I.event=Mt,L(I)},mt=function(Mt){I.event=Mt,z(I)},St=function(Mt){return R(Mt)||Ka(Mt,u)&&Y(I)};Ft=I._dc=Ei.delayedCall(f||.25,w).pause(),I.deltaX=I.deltaY=0,I._vx=lh(0,50,!0),I._vy=lh(0,50,!0),I.scrollX=Rt,I.scrollY=Ot,I.isDragging=I.isGesturing=I.isPressed=!1,Zg(this),I.enable=function(pt){return I.isEnabled||($i(jt?Jt:a,"scroll",Ud),o.indexOf("scroll")>=0&&$i(jt?Jt:a,"scroll",F,ct,vt),o.indexOf("wheel")>=0&&$i(a,"wheel",j,ct,vt),(o.indexOf("touch")>=0&&qg||o.indexOf("pointer")>=0)&&($i(a,Yn[0],bt,ct,vt),$i(Jt,Yn[2],$),$i(Jt,Yn[3],$),At&&$i(a,"click",Kt,!0,!0),Y&&$i(a,"click",St),X&&$i(Jt,"gesturestart",it),P&&$i(Jt,"gestureend",gt),L&&$i(a,Wr+"enter",yt),z&&$i(a,Wr+"leave",mt),G&&$i(a,Wr+"move",J)),I.isEnabled=!0,I.isDragging=I.isGesturing=I.isPressed=It=Yt=!1,I._vx.reset(),I._vy.reset(),$t=Rt(),U=Ot(),pt&&pt.type&&bt(pt),wt&&wt(I)),I},I.disable=function(){I.isEnabled&&(Ro.filter(function(pt){return pt!==I&&ja(pt.target)}).length||Xi(jt?Jt:a,"scroll",Ud),I.isPressed&&(I._vx.reset(),I._vy.reset(),Xi(et?a:Jt,Yn[1],xt,!0)),Xi(jt?Jt:a,"scroll",F,vt),Xi(a,"wheel",j,vt),Xi(a,Yn[0],bt,vt),Xi(Jt,Yn[2],$),Xi(Jt,Yn[3],$),Xi(a,"click",Kt,!0),Xi(a,"click",St),Xi(Jt,"gesturestart",it),Xi(Jt,"gestureend",gt),Xi(a,Wr+"enter",yt),Xi(a,Wr+"leave",mt),Xi(a,Wr+"move",J),I.isEnabled=I.isPressed=I.isDragging=!1,kt&&kt(I))},I.kill=I.revert=function(){I.disable();var pt=Ro.indexOf(I);pt>=0&&Ro.splice(pt,1),Ps===I&&(Ps=0)},Ro.push(I),et&&ja(a)&&(Ps=I),I.enable(_)},cS(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();Ke.version="3.15.1";Ke.create=function(s){return new Ke(s)};Ke.register=jg;Ke.getAll=function(){return Ro.slice()};Ke.getById=function(s){return Ro.filter(function(t){return t.vars.id===s})[0]};Jg()&&Ei.registerPlugin(Ke);var Ht,Fo,ue,Ae,yn,Ee,Jd,Th,fl,ol,el,ch,Ui,Ah,Vd,Zi,t0,e0,Uo,_0,Od,x0,Yi,Wd,v0,y0,pr,Xd,Kd,Oo,Qd,mr,$d,Bd,hh=1,Oi=Date.now,kd=Oi(),Nn=0,il=0,i0=function(t,e,i){var n=vn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return i["_"+e+"Clamp"]=n,n?t.substr(6,t.length-7):t},n0=function(t,e){return e&&(!vn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},dS=function s(){return il&&requestAnimationFrame(s)},s0=function(){return Ah=1},r0=function(){return Ah=0},fs=function(t){return t},nl=function(t){return Math.round(t*1e5)/1e5||0},S0=function(){return typeof window!="undefined"},M0=function(){return Ht||S0()&&(Ht=window.gsap)&&Ht.registerPlugin&&Ht},Jr=function(t){return!!~Jd.indexOf(t)},b0=function(t){return(t==="Height"?Qd:ue["inner"+t])||yn["client"+t]||Ee["client"+t]},T0=function(t){return Ls(t,"getBoundingClientRect")||(Jr(t)?function(){return bh.width=ue.innerWidth,bh.height=Qd,bh}:function(){return Ds(t)})},pS=function(t,e,i){var n=i.d,r=i.d2,o=i.a;return(o=Ls(t,"getBoundingClientRect"))?function(){return o()[n]}:function(){return(e?b0(r):t["client"+r])||0}},mS=function(t,e){return!e||~Zn.indexOf(t)?T0(t):function(){return bh}},ds=function(t,e){var i=e.s,n=e.d2,r=e.d,o=e.a;return Math.max(0,(i="scroll"+n)&&(o=Ls(t,i))?o()-T0(t)()[r]:Jr(t)?(yn[i]||Ee[i])-b0(n):t[i]-t["offset"+n])},uh=function(t,e){for(var i=0;i<Uo.length;i+=3)(!e||~e.indexOf(Uo[i+1]))&&t(Uo[i],Uo[i+1],Uo[i+2])},vn=function(t){return typeof t=="string"},Bi=function(t){return typeof t=="function"},sl=function(t){return typeof t=="number"},Xr=function(t){return typeof t=="object"},tl=function(t,e,i){return t&&t.progress(e?0:1)&&i&&t.pause()},Lo=function(t,e,i){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t,i)}):e(t,i);n&&n.totalTime&&(t.callbackAnimation=n)}},Do=Math.abs,w0="left",E0="top",jd="right",tp="bottom",qr="width",Yr="height",al="Right",ll="Left",cl="Top",hl="Bottom",si="padding",Ln="margin",ko="Width",ep="Height",fi="px",Dn=function(t){return ue.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},gS=function(t){var e=Dn(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},o0=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},Ds=function(t,e){var i=e&&Dn(t)[Vd]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ht.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),n},wh=function(t,e){var i=e.d2;return t["offset"+i]||t["client"+i]||0},A0=function(t){var e=[],i=t.labels,n=t.duration(),r;for(r in i)e.push(i[r]/n);return e},_S=function(t){return function(e){return Ht.utils.snap(A0(t),e)}},ip=function(t){var e=Ht.utils.snap(t),i=Array.isArray(t)&&t.slice(0).sort(function(n,r){return n-r});return i?function(n,r,o){o===void 0&&(o=.001);var a;if(!r)return e(n);if(r>0){for(n-=o,a=0;a<i.length;a++)if(i[a]>=n)return i[a];return i[a-1]}else for(a=i.length,n+=o;a--;)if(i[a]<=n)return i[a];return i[0]}:function(n,r,o){o===void 0&&(o=.001);var a=e(n);return!r||Math.abs(a-n)<o||a-n<0==r<0?a:e(r<0?n-t:n+t)}},xS=function(t){return function(e,i){return ip(A0(t))(e,i.direction)}},fh=function(t,e,i,n){return i.split(",").forEach(function(r){return t(e,r,n)})},yi=function(t,e,i,n,r){return t.addEventListener(e,i,{passive:!n,capture:!!r})},vi=function(t,e,i,n){return t.removeEventListener(e,i,!!n)},dh=function(t,e,i){i=i&&i.wheelHandler,i&&(t(e,"wheel",i),t(e,"touchmove",i))},a0={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ph={toggleActions:"play",anticipatePin:0},Eh={top:0,left:0,center:.5,bottom:1,right:1},vh=function(t,e){if(vn(t)){var i=t.indexOf("="),n=~i?+(t.charAt(i-1)+1)*parseFloat(t.substr(i+1)):0;~i&&(t.indexOf("%")>i&&(n*=e/100),t=t.substr(0,i-1)),t=n+(t in Eh?Eh[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},mh=function(t,e,i,n,r,o,a,l){var c=r.startColor,u=r.endColor,d=r.fontSize,f=r.indent,h=r.fontWeight,g=Ae.createElement("div"),_=Jr(i)||Ls(i,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,p=_?Ee:i.tagName==="IFRAME"?i.contentDocument.body:i,v=t.indexOf("start")!==-1,S=v?c:u,y="border-color:"+S+";font-size:"+d+";color:"+S+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(y+=(n===ni?jd:tp)+":"+(o+parseFloat(f))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=v,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=y,g.innerText=e||e===0?t+"-"+e:t,p.children[0]?p.insertBefore(g,p.children[0]):p.appendChild(g),g._offset=g["offset"+n.op.d2],yh(g,0,n,v),g},yh=function(t,e,i,n){var r={display:"block"},o=i[n?"os2":"p2"],a=i[n?"p2":"os2"];t._isFlipped=n,r[i.a+"Percent"]=n?-100:0,r[i.a]=n?"1px":0,r["border"+o+ko]=1,r["border"+a+ko]=0,r[i.p]=e+"px",Ht.set(t,r)},he=[],qd={},dl,l0=function(){return Oi()-Nn>34&&(dl||(dl=requestAnimationFrame(Ns)))},No=function(){(!Yi||!Yi.isPressed||Yi.startX>Ee.clientWidth)&&(ae.cache++,Yi?dl||(dl=requestAnimationFrame(Ns)):Ns(),Nn||Qr("scrollStart"),Nn=Oi())},zd=function(){y0=ue.innerWidth,v0=ue.innerHeight},rl=function(t){ae.cache++,(t===!0||!Ui&&!x0&&!Ae.fullscreenElement&&!Ae.webkitFullscreenElement&&(!Wd||y0!==ue.innerWidth||Math.abs(ue.innerHeight-v0)>ue.innerHeight*.25))&&Th.restart(!0)},Kr={},vS=[],C0=function s(){return vi(ee,"scrollEnd",s)||$r(!0)},Qr=function(t){return Kr[t]&&Kr[t].map(function(e){return e()})||vS},xn=[],R0=function(t){for(var e=0;e<xn.length;e+=5)(!t||xn[e+4]&&xn[e+4].query===t)&&(xn[e].style.cssText=xn[e+1],xn[e].getBBox&&xn[e].setAttribute("transform",xn[e+2]||""),xn[e+3].uncache=1)},P0=function(){ae.cache++,ae.forEach(function(t){return Bi(t)&&(t.rec=t())})},np=function(t,e){var i;for(Zi=0;Zi<he.length;Zi++)i=he[Zi],i&&(!e||i._ctx===e)&&(t?i.kill(1):i.revert(!0,!0));mr=!0,e&&R0(e),e||Qr("revert")},I0=function(t,e){ae.cache++,(e||!Ji)&&ae.forEach(function(i){return Bi(i)&&i.cacheID++&&(i.rec=0)}),vn(t)&&(Kd=t,ue.history.scrollRestoration!==t&&(ue.history.scrollRestoration=t))},Ji,Zr=0,c0,yS=function(){if(c0!==Zr){var t=c0=Zr;requestAnimationFrame(function(){return t===Zr&&$r(!0)})}},L0=function(){Ee.appendChild(Oo),Qd=!Yi&&Oo.offsetHeight||ue.innerHeight,Ee.removeChild(Oo)},h0=function(t){return fl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},$r=function(t,e){if(yn=Ae.documentElement,Ee=Ae.body,Jd=[ue,Ae,yn,Ee],Nn&&!t&&!mr){yi(ee,"scrollEnd",C0);return}L0(),Ji=ee.isRefreshing=!0,mr||P0();var i=Qr("refreshInit");_0&&ee.sort(),e||np(),ae.forEach(function(n){Bi(n)&&(n.smooth&&(n.target.style.scrollBehavior="auto"),n(0))}),he.slice(0).forEach(function(n){return n.refresh()}),mr=!1,he.forEach(function(n){if(n._subPinOffset&&n.pin){var r=n.vars.horizontal?"offsetWidth":"offsetHeight",o=n.pin[r];n.revert(!0,1),n.adjustPinSpacing(n.pin[r]-o),n.refresh()}}),$d=1,h0(!0),he.forEach(function(n){var r=ds(n.scroller,n._dir),o=n.vars.end==="max"||n._endClamp&&n.end>r,a=n._startClamp&&n.start>=r;(o||a)&&n.setPositions(a?r-1:n.start,o?Math.max(a?r:n.start+1,r):n.end,!0)}),h0(!1),$d=0,i.forEach(function(n){return n&&n.render&&n.render(-1)}),ae.forEach(function(n){Bi(n)&&(n.smooth&&requestAnimationFrame(function(){return n.target.style.scrollBehavior="smooth"}),n.rec&&n(n.rec))}),I0(Kd,1),Th.pause(),Zr++,Ji=2,Ns(2),he.forEach(function(n){return Bi(n.vars.onRefresh)&&n.vars.onRefresh(n)}),Ji=ee.isRefreshing=!1,Qr("refresh")},Yd=0,Sh=1,ul,Ns=function(t){if(t===2||!Ji&&!mr){ee.isUpdating=!0,ul&&ul.update(0);var e=he.length,i=Oi(),n=i-kd>=50,r=e&&he[0].scroll();if(Sh=Yd>r?-1:1,Ji||(Yd=r),n&&(Nn&&!Ah&&i-Nn>200&&(Nn=0,Qr("scrollEnd")),el=kd,kd=i),Sh<0){for(Zi=e;Zi-- >0;)he[Zi]&&he[Zi].update(0,n);Sh=1}else for(Zi=0;Zi<e;Zi++)he[Zi]&&he[Zi].update(0,n);ee.isUpdating=!1}dl=0},Zd=[w0,E0,tp,jd,Ln+hl,Ln+al,Ln+cl,Ln+ll,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Mh=Zd.concat([qr,Yr,"boxSizing","max"+ko,"max"+ep,"position",Ln,si,si+cl,si+al,si+hl,si+ll]),SS=function(t,e,i){Bo(i);var n=t._gsap;if(n.spacerIsNative)Bo(n.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},Hd=function(t,e,i,n){if(!t._gsap.swappedIn){for(var r=Zd.length,o=e.style,a=t.style,l;r--;)l=Zd[r],o[l]=i[l];o.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(o.display="inline-block"),a[tp]=a[jd]="auto",o.flexBasis=i.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[qr]=wh(t,Fi)+fi,o[Yr]=wh(t,ni)+fi,o[si]=a[Ln]=a[E0]=a[w0]="0",Bo(n),a[qr]=a["max"+ko]=i[qr],a[Yr]=a["max"+ep]=i[Yr],a[si]=i[si],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},MS=/([A-Z])/g,Bo=function(t){if(t){var e=t.t.style,i=t.length,n=0,r,o;for((t.t._gsap||Ht.core.getCache(t.t)).uncache=1;n<i;n+=2)o=t[n+1],r=t[n],o?e[r]=o:e[r]&&e.removeProperty(r.replace(MS,"-$1").toLowerCase())}},gh=function(t){for(var e=Mh.length,i=t.style,n=[],r=0;r<e;r++)n.push(Mh[r],i[Mh[r]]);return n.t=t,n},bS=function(t,e,i){for(var n=[],r=t.length,o=i?8:0,a;o<r;o+=2)a=t[o],n.push(a,a in e?e[a]:t[o+1]);return n.t=t.t,n},bh={left:0,top:0},u0=function(t,e,i,n,r,o,a,l,c,u,d,f,h,g){Bi(t)&&(t=t(l)),vn(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?vh("0"+t.substr(3),i):0));var _=h?h.time():0,m,p,v;if(h&&h.seek(0),isNaN(t)||(t=+t),sl(t))h&&(t=Ht.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,t)),a&&yh(a,i,n,!0);else{Bi(e)&&(e=e(l));var S=(t||"0").split(" "),y,b,T,x;v=qi(e,l)||Ee,y=Ds(v)||{},(!y||!y.left&&!y.top)&&Dn(v).display==="none"&&(x=v.style.display,v.style.display="block",y=Ds(v),x?v.style.display=x:v.style.removeProperty("display")),b=vh(S[0],y[n.d]),T=vh(S[1]||"0",i),t=y[n.p]-c[n.p]-u+b+r-T,a&&yh(a,T,n,i-T<20||a._isStart&&T>20),i-=i-T}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var M=t+i,C=o._isStart;m="scroll"+n.d2,yh(o,M,n,C&&M>20||!C&&(d?Math.max(Ee[m],yn[m]):o.parentNode[m])<=M+1),d&&(c=Ds(a),d&&(o.style[n.op.p]=c[n.op.p]-n.op.m-o._offset+fi))}return h&&v&&(m=Ds(v),h.seek(f),p=Ds(v),h._caScrollDist=m[n.p]-p[n.p],t=t/h._caScrollDist*f),h&&h.seek(_),h?t:Math.round(t)},TS=/(webkit|moz|length|cssText|inset)/i,f0=function(t,e,i,n){if(t.parentNode!==e){var r=t.style,o,a;if(e===Ee){t._stOrig=r.cssText,a=Dn(t);for(o in a)!+o&&!TS.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=i,r.left=n}else r.cssText=t._stOrig;Ht.core.getCache(t).uncache=1,e.appendChild(t)}},D0=function(t,e,i){var n=e,r=n;return function(o){var a=Math.round(t());return a!==n&&a!==r&&Math.abs(a-n)>3&&Math.abs(a-r)>3&&(o=a,i&&i()),r=n,n=Math.round(o),n}},_h=function(t,e,i){var n={};n[e.p]="+="+i,Ht.set(t,n)},d0=function(t,e){var i=Is(t,e),n="_scroll"+e.p2,r=function o(a,l,c,u,d){var f=o.tween,h=l.onComplete,g={};c=c||i();var _=D0(i,c,function(){f.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,f&&f.kill(),l[n]=a,l.inherit=!1,l.modifiers=g,g[n]=function(){return _(c+u*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){ae.cache++,o.tween&&Ns()},l.onComplete=function(){o.tween=0,h&&h.call(f)},f=o.tween=Ht.to(t,l),f};return t[n]=i,i.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},yi(t,"wheel",i.wheelHandler),ee.isTouch&&yi(t,"touchmove",i.wheelHandler),r},ee=(function(){function s(e,i){Fo||s.register(Ht)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Xd(this),this.init(e,i)}var t=s.prototype;return t.init=function(i,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!il){this.update=this.refresh=this.kill=fs;return}i=o0(vn(i)||sl(i)||i.nodeType?{trigger:i}:i,ph);var r=i,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,u=r.onRefresh,d=r.scrub,f=r.trigger,h=r.pin,g=r.pinSpacing,_=r.invalidateOnRefresh,m=r.anticipatePin,p=r.onScrubComplete,v=r.onSnapComplete,S=r.once,y=r.snap,b=r.pinReparent,T=r.pinSpacer,x=r.containerAnimation,M=r.fastScrollEnd,C=r.preventOverlaps,A=i.horizontal||i.containerAnimation&&i.horizontal!==!1?Fi:ni,D=!d&&d!==0,N=qi(i.scroller||ue),H=Ht.core.getCache(N),L=Jr(N),z=("pinType"in i?i.pinType:Ls(N,"pinType")||L&&"fixed")==="fixed",G=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],k=D&&i.toggleActions.split(" "),et="markers"in i?i.markers:ph.markers,X=L?0:parseFloat(Dn(N)["border"+A.p2+ko])||0,P=this,K=i.onRefreshInit&&function(){return i.onRefreshInit(P)},wt=pS(N,L,A),kt=mS(N,L),Y=0,ft=0,vt=0,At=Is(N,A),_t,Pt,pe,Ft,Yt,It,Q,ht,dt,I,tt,Ut,ct,Rt,Ot,$t,U,re,jt,Jt,at,me,zt,Kt,R,w,W,ut,rt,xt,bt,$,it,gt,F,j,J,yt,mt;if(P._startClamp=P._endClamp=!1,P._dir=A,m*=45,P.scroller=N,P.scroll=x?x.time.bind(x):At,Ft=At(),mr&&At.rec==null&&(At.rec=Ft),P.vars=i,n=n||i.animation,"refreshPriority"in i&&(_0=1,i.refreshPriority===-9999&&(ul=P)),H.tweenScroll=H.tweenScroll||{top:d0(N,ni),left:d0(N,Fi)},P.tweenTo=_t=H.tweenScroll[A.p],P.scrubDuration=function(nt){it=sl(nt)&&nt,it?$?$.duration(nt):$=Ht.to(n,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:it,paused:!0,onComplete:function(){return p&&p(P)}}):($&&$.progress(1).kill(),$=0)},n&&(n.vars.lazy=!1,n._initted&&!P.isReverted||n.vars.immediateRender!==!1&&i.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),P.animation=n.pause(),n.scrollTrigger=P,P.scrubDuration(d),xt=0,l||(l=n.vars.id)),y&&((!Xr(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Ee.style&&Ht.set(L?[Ee,yn]:N,{scrollBehavior:"auto"}),ae.forEach(function(nt){return Bi(nt)&&nt.target===(L?Ae.scrollingElement||yn:N)&&(nt.smooth=!1)}),pe=Bi(y.snapTo)?y.snapTo:y.snapTo==="labels"?_S(n):y.snapTo==="labelsDirectional"?xS(n):y.directional!==!1?function(nt,Tt){return ip(y.snapTo)(nt,Oi()-ft<500?0:Tt.direction)}:Ht.utils.snap(y.snapTo),gt=y.duration||{min:.1,max:2},gt=Xr(gt)?ol(gt.min,gt.max):ol(gt,gt),F=Ht.delayedCall(y.delay||it/2||.1,function(){var nt=At(),Tt=Oi()-ft<500,st=_t.tween;if((Tt||Math.abs(P.getVelocity())<10)&&!st&&!Ah&&Y!==nt){var Dt=(nt-It)/Rt,ge=n&&!D?n.totalProgress():Dt,ne=Tt?0:(ge-bt)/(Oi()-el)*1e3||0,Ue=Ht.utils.clamp(-Dt,1-Dt,Do(ne/2)*ne/.185),ti=Dt+(y.inertia===!1?0:Ue),Oe,Re,we=y,li=we.onStart,Pe=we.onInterrupt,Ri=we.onComplete;if(Oe=pe(ti,P),sl(Oe)||(Oe=ti),Re=Math.max(0,Math.round(It+Oe*Rt)),nt<=Q&&nt>=It&&Re!==nt){if(st&&!st._initted&&st.data<=Do(Re-nt))return;y.inertia===!1&&(Ue=Oe-Dt),_t(Re,{duration:gt(Do(Math.max(Do(ti-ge),Do(Oe-ge))*.185/ne/.05||0)),ease:y.ease||"power3",data:Do(Re-nt),onInterrupt:function(){return F.restart(!0)&&Pe&&Lo(P,Pe)},onComplete:function(){P.update(),Y=At(),n&&!D&&($?$.resetTo("totalProgress",Oe,n._tTime/n._tDur):n.progress(Oe)),xt=bt=n&&!D?n.totalProgress():P.progress,v&&v(P),Ri&&Lo(P,Ri)}},nt,Ue*Rt,Re-nt-Ue*Rt),li&&Lo(P,li,_t.tween)}}else P.isActive&&Y!==nt&&F.restart(!0)}).pause()),l&&(qd[l]=P),f=P.trigger=qi(f||h!==!0&&h),mt=f&&f._gsap&&f._gsap.stRevert,mt&&(mt=mt(P)),h=h===!0?f:qi(h),vn(a)&&(a={targets:f,className:a}),h&&(g===!1||g===Ln||(g=!g&&h.parentNode&&h.parentNode.style&&Dn(h.parentNode).display==="flex"?!1:si),P.pin=h,Pt=Ht.core.getCache(h),Pt.spacer?Ot=Pt.pinState:(T&&(T=qi(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),Pt.spacerIsNative=!!T,T&&(Pt.spacerState=gh(T))),Pt.spacer=re=T||Ae.createElement("div"),re.classList.add("pin-spacer"),l&&re.classList.add("pin-spacer-"+l),Pt.pinState=Ot=gh(h)),i.force3D!==!1&&Ht.set(h,{force3D:!0}),P.spacer=re=Pt.spacer,rt=Dn(h),Kt=rt[g+A.os2],Jt=Ht.getProperty(h),at=Ht.quickSetter(h,A.a,fi),Hd(h,re,rt),U=gh(h)),et){Ut=Xr(et)?o0(et,a0):a0,I=mh("scroller-start",l,N,A,Ut,0),tt=mh("scroller-end",l,N,A,Ut,0,I),jt=I["offset"+A.op.d2];var St=qi(Ls(N,"content")||N);ht=this.markerStart=mh("start",l,St,A,Ut,jt,0,x),dt=this.markerEnd=mh("end",l,St,A,Ut,jt,0,x),x&&(yt=Ht.quickSetter([ht,dt],A.a,fi)),!z&&!(Zn.length&&Ls(N,"fixedMarkers")===!0)&&(gS(L?Ee:N),Ht.set([I,tt],{force3D:!0}),w=Ht.quickSetter(I,A.a,fi),ut=Ht.quickSetter(tt,A.a,fi))}if(x){var pt=x.vars.onUpdate,Mt=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){P.update(0,0,1),pt&&pt.apply(x,Mt||[])})}if(P.previous=function(){return he[he.indexOf(P)-1]},P.next=function(){return he[he.indexOf(P)+1]},P.revert=function(nt,Tt){if(!Tt)return P.kill(!0);var st=nt!==!1||!P.enabled,Dt=Ui;st!==P.isReverted&&(st&&(j=Math.max(At(),P.scroll.rec||0),vt=P.progress,J=n&&n.progress()),ht&&[ht,dt,I,tt].forEach(function(ge){return ge.style.display=st?"none":"block"}),st&&(Ui=P,P.update(st)),h&&(!b||!P.isActive)&&(st?SS(h,re,Ot):Hd(h,re,Dn(h),R)),st||P.update(st),Ui=Dt,P.isReverted=st)},P.refresh=function(nt,Tt,st,Dt){if(!((Ui||!P.enabled)&&!Tt)){if(h&&nt&&Nn){yi(s,"scrollEnd",C0);return}!Ji&&K&&K(P),Ui=P,_t.tween&&!st&&(_t.tween.kill(),_t.tween=0),$&&$.pause(),_&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(V){return V.vars.immediateRender&&V.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var ge=wt(),ne=kt(),Ue=x?x.duration():ds(N,A),ti=Rt<=.01||!Rt,Oe=0,Re=Dt||0,we=Xr(st)?st.end:i.end,li=i.endTrigger||f,Pe=Xr(st)?st.start:i.start||(i.start===0||!f?0:h?"0 0":"0 100%"),Ri=P.pinnedContainer=i.pinnedContainer&&qi(i.pinnedContainer,P),fn=f&&Math.max(0,he.indexOf(P))||0,qe=fn,ei,ci,dn,xo,hi,Ye,Cn,Fa,Oc,er,E,O,Z;for(et&&Xr(st)&&(O=Ht.getProperty(I,A.p),Z=Ht.getProperty(tt,A.p));qe-- >0;)Ye=he[qe],Ye.end||Ye.refresh(0,1)||(Ui=P),Cn=Ye.pin,Cn&&(Cn===f||Cn===h||Cn===Ri)&&!Ye.isReverted&&(er||(er=[]),er.unshift(Ye),Ye.revert(!0,!0)),Ye!==he[qe]&&(fn--,qe--);for(Bi(Pe)&&(Pe=Pe(P)),Pe=i0(Pe,"start",P),It=u0(Pe,f,ge,A,At(),ht,I,P,ne,X,z,Ue,x,P._startClamp&&"_startClamp")||(h?-.001:0),Bi(we)&&(we=we(P)),vn(we)&&!we.indexOf("+=")&&(~we.indexOf(" ")?we=(vn(Pe)?Pe.split(" ")[0]:"")+we:(Oe=vh(we.substr(2),ge),we=vn(Pe)?Pe:(x?Ht.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,It):It)+Oe,li=f)),we=i0(we,"end",P),Q=Math.max(It,u0(we||(li?"100% 0":Ue),li,ge,A,At()+Oe,dt,tt,P,ne,X,z,Ue,x,P._endClamp&&"_endClamp"))||-.001,Oe=0,qe=fn;qe--;)Ye=he[qe]||{},Cn=Ye.pin,Cn&&Ye.start-Ye._pinPush<=It&&!x&&Ye.end>0&&(ei=Ye.end-(P._startClamp?Math.max(0,Ye.start):Ye.start),(Cn===f&&Ye.start-Ye._pinPush<It||Cn===Ri)&&isNaN(Pe)&&(Oe+=ei*(1-Ye.progress)),Cn===h&&(Re+=ei));if(It+=Oe,Q+=Oe,P._startClamp&&(P._startClamp+=Oe),P._endClamp&&!Ji&&(P._endClamp=Q||-.001,Q=Math.min(Q,ds(N,A))),Rt=Q-It||(It-=.01)&&.001,ti&&(vt=Ht.utils.clamp(0,1,Ht.utils.normalize(It,Q,j))),P._pinPush=Re,ht&&Oe&&(ei={},ei[A.a]="+="+Oe,Ri&&(ei[A.p]="-="+At()),Ht.set([ht,dt],ei)),h&&!($d&&P.end>=ds(N,A)))ei=Dn(h),xo=A===ni,dn=At(),me=parseFloat(Jt(A.a))+Re,!Ue&&Q>1&&(E=(L?Ae.scrollingElement||yn:N).style,E={style:E,value:E["overflow"+A.a.toUpperCase()]},L&&Dn(Ee)["overflow"+A.a.toUpperCase()]!=="scroll"&&(E.style["overflow"+A.a.toUpperCase()]="scroll")),Hd(h,re,ei),U=gh(h),ci=Ds(h,!0),Fa=z&&Is(N,xo?Fi:ni)(),g?(R=[g+A.os2,Rt+Re+fi],R.t=re,qe=g===si?wh(h,A)+Rt+Re:0,qe&&(R.push(A.d,qe+fi),re.style.flexBasis!=="auto"&&(re.style.flexBasis=qe+fi)),Bo(R),Ri&&he.forEach(function(V){V.pin===Ri&&V.vars.pinSpacing!==!1&&(V._subPinOffset=!0)}),z&&At(j)):(qe=wh(h,A),qe&&re.style.flexBasis!=="auto"&&(re.style.flexBasis=qe+fi)),z&&(hi={top:ci.top+(xo?dn-It:Fa)+fi,left:ci.left+(xo?Fa:dn-It)+fi,boxSizing:"border-box",position:"fixed"},hi[qr]=hi["max"+ko]=Math.ceil(ci.width)+fi,hi[Yr]=hi["max"+ep]=Math.ceil(ci.height)+fi,hi[Ln]=hi[Ln+cl]=hi[Ln+al]=hi[Ln+hl]=hi[Ln+ll]="0",hi[si]=ei[si],hi[si+cl]=ei[si+cl],hi[si+al]=ei[si+al],hi[si+hl]=ei[si+hl],hi[si+ll]=ei[si+ll],$t=bS(Ot,hi,b),Ji&&At(0)),n?(Oc=n._initted,Od(1),n.render(n.duration(),!0,!0),zt=Jt(A.a)-me+Rt+Re,W=Math.abs(Rt-zt)>1,z&&W&&$t.splice($t.length-2,2),n.render(0,!0,!0),Oc||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),Od(0)):zt=Rt,E&&(E.value?E.style["overflow"+A.a.toUpperCase()]=E.value:E.style.removeProperty("overflow-"+A.a));else if(f&&At()&&!x)for(ci=f.parentNode;ci&&ci!==Ee;)ci._pinOffset&&(It-=ci._pinOffset,Q-=ci._pinOffset),ci=ci.parentNode;er&&er.forEach(function(V){return V.revert(!1,!0)}),P.start=It,P.end=Q,Ft=Yt=Ji?j:At(),!x&&!Ji&&!mr&&(Ft<j&&At(j),P.scroll.rec=0),P.revert(!1,!0),ft=Oi(),F&&(Y=-1,F.restart(!0)),Ui=0,n&&D&&(n._initted||J)&&n.progress()!==J&&n.progress(J||0,!0).render(n.time(),!0,!0),(ti||vt!==P.progress||x||_||n&&!n._initted)&&(n&&!D&&(n._initted||vt||n.vars.immediateRender!==!1)&&n.totalProgress(x&&It<-.001&&!vt?Ht.utils.normalize(It,Q,0):vt,!0),P.progress=ti||(Ft-It)/Rt===vt?0:vt),h&&g&&(re._pinOffset=Math.round(P.progress*zt)),$&&$.invalidate(),isNaN(O)||(O-=Ht.getProperty(I,A.p),Z-=Ht.getProperty(tt,A.p),_h(I,A,O),_h(ht,A,O-(Dt||0)),_h(tt,A,Z),_h(dt,A,Z-(Dt||0))),ti&&!Ji&&P.update(),u&&!Ji&&!ct&&(ct=!0,u(P),ct=!1)}},P.getVelocity=function(){return(At()-Yt)/(Oi()-el)*1e3||0},P.endAnimation=function(){tl(P.callbackAnimation),n&&($?$.progress(1):n.paused()?D||tl(n,P.direction<0,1):tl(n,n.reversed()))},P.labelToScroll=function(nt){return n&&n.labels&&(It||P.refresh()||It)+n.labels[nt]/n.duration()*Rt||0},P.getTrailing=function(nt){var Tt=he.indexOf(P),st=P.direction>0?he.slice(0,Tt).reverse():he.slice(Tt+1);return(vn(nt)?st.filter(function(Dt){return Dt.vars.preventOverlaps===nt}):st).filter(function(Dt){return P.direction>0?Dt.end<=It:Dt.start>=Q})},P.update=function(nt,Tt,st){if(!(x&&!st&&!nt)){var Dt=Ji===!0?j:P.scroll(),ge=nt?0:(Dt-It)/Rt,ne=ge<0?0:ge>1?1:ge||0,Ue=P.progress,ti,Oe,Re,we,li,Pe,Ri,fn;if(Tt&&(Yt=Ft,Ft=x?At():Dt,y&&(bt=xt,xt=n&&!D?n.totalProgress():ne)),m&&h&&!Ui&&!hh&&Nn&&(!ne&&It<Dt+(Dt-Yt)/(Oi()-el)*m?ne=1e-4:ne===1&&Q>Dt+(Dt-Yt)/(Oi()-el)*m&&(ne=.9999)),ne!==Ue&&P.enabled){if(ti=P.isActive=!!ne&&ne<1,Oe=!!Ue&&Ue<1,Pe=ti!==Oe,li=Pe||!!ne!=!!Ue,P.direction=ne>Ue?1:-1,P.progress=ne,li&&!Ui&&(Re=ne&&!Ue?0:ne===1?1:Ue===1?2:3,D&&(we=!Pe&&k[Re+1]!=="none"&&k[Re+1]||k[Re],fn=n&&(we==="complete"||we==="reset"||we in n))),C&&(Pe||fn)&&(fn||d||!n)&&(Bi(C)?C(P):P.getTrailing(C).forEach(function(dn){return dn.endAnimation()})),D||($&&!Ui&&!hh?($._dp._time-$._start!==$._time&&$.render($._dp._time-$._start),$.resetTo?$.resetTo("totalProgress",ne,n._tTime/n._tDur):($.vars.totalProgress=ne,$.invalidate().restart())):n&&n.totalProgress(ne,!!(Ui&&(ft||nt)))),h){if(nt&&g&&(re.style[g+A.os2]=Kt),!z)at(nl(me+zt*ne));else if(li){if(Ri=!nt&&ne>Ue&&Q+1>Dt&&Dt+1>=ds(N,A),b)if(!nt&&(ti||Ri)){var qe=Ds(h,!0),ei=Dt-It;f0(h,Ee,qe.top+(A===ni?ei:0)+fi,qe.left+(A===ni?0:ei)+fi)}else f0(h,re);Bo(ti||Ri?$t:U),W&&ne<1&&ti||at(me+(ne===1&&!Ri?zt:0))}}y&&!_t.tween&&!Ui&&!hh&&F.restart(!0),a&&(Pe||S&&ne&&(ne<1||!Bd))&&fl(a.targets).forEach(function(dn){return dn.classList[ti||S?"add":"remove"](a.className)}),o&&!D&&!nt&&o(P),li&&!Ui?(D&&(fn&&(we==="complete"?n.pause().totalProgress(1):we==="reset"?n.restart(!0).pause():we==="restart"?n.restart(!0):n[we]()),o&&o(P)),(Pe||!Bd)&&(c&&Pe&&Lo(P,c),G[Re]&&Lo(P,G[Re]),S&&(ne===1?P.kill(!1,1):G[Re]=0),Pe||(Re=ne===1?1:3,G[Re]&&Lo(P,G[Re]))),M&&!ti&&Math.abs(P.getVelocity())>(sl(M)?M:2500)&&(tl(P.callbackAnimation),$?$.progress(1):tl(n,we==="reverse"?1:!ne,1))):D&&o&&!Ui&&o(P)}if(ut){var ci=x?Dt/x.duration()*(x._caScrollDist||0):Dt;w(ci+(I._isFlipped?1:0)),ut(ci)}yt&&yt(-Dt/x.duration()*(x._caScrollDist||0))}},P.enable=function(nt,Tt){P.enabled||(P.enabled=!0,yi(N,"resize",rl),L||yi(N,"scroll",No),K&&yi(s,"refreshInit",K),nt!==!1&&(P.progress=vt=0,Ft=Yt=Y=At()),Tt!==!1&&P.refresh())},P.getTween=function(nt){return nt&&_t?_t.tween:$},P.setPositions=function(nt,Tt,st,Dt){if(x){var ge=x.scrollTrigger,ne=x.duration(),Ue=ge.end-ge.start;nt=ge.start+Ue*nt/ne,Tt=ge.start+Ue*Tt/ne}P.refresh(!1,!1,{start:n0(nt,st&&!!P._startClamp),end:n0(Tt,st&&!!P._endClamp)},Dt),P.update()},P.adjustPinSpacing=function(nt){if(R&&nt){var Tt=R.indexOf(A.d)+1;R[Tt]=parseFloat(R[Tt])+nt+fi,R[1]=parseFloat(R[1])+nt+fi,Bo(R)}},P.disable=function(nt,Tt){if(nt!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,Tt||$&&$.pause(),j=0,Pt&&(Pt.uncache=1),K&&vi(s,"refreshInit",K),F&&(F.pause(),_t.tween&&_t.tween.kill()&&(_t.tween=0)),!L)){for(var st=he.length;st--;)if(he[st].scroller===N&&he[st]!==P)return;vi(N,"resize",rl),L||vi(N,"scroll",No)}},P.kill=function(nt,Tt){P.disable(nt,Tt),$&&!Tt&&$.kill(),l&&delete qd[l];var st=he.indexOf(P);st>=0&&he.splice(st,1),st===Zi&&Sh>0&&Zi--,st=0,he.forEach(function(Dt){return Dt.scroller===P.scroller&&(st=1)}),st||Ji||mr||(P.scroll.rec=0),n&&(n.scrollTrigger=null,nt&&n.revert({kill:!1}),Tt||n.kill()),ht&&[ht,dt,I,tt].forEach(function(Dt){return Dt.parentNode&&Dt.parentNode.removeChild(Dt)}),ul===P&&(ul=0),h&&(Pt&&(Pt.uncache=1),st=0,he.forEach(function(Dt){return Dt.pin===h&&st++}),st||(Pt.spacer=0)),i.onKill&&i.onKill(P)},he.push(P),P.enable(!1,!1),mt&&mt(P),n&&n.add&&!Rt){var ot=P.update;P.update=function(){P.update=ot,ae.cache++,It||Q||P.refresh()},Ht.delayedCall(.01,P.update),Rt=.01,It=Q=0}else P.refresh();h&&yS()},s.register=function(i){return Fo||(Ht=i||M0(),S0()&&window.document&&s.enable(),Fo=il),Fo},s.defaults=function(i){if(i)for(var n in i)ph[n]=i[n];return ph},s.disable=function(i,n){il=0,he.forEach(function(o){return o[n?"kill":"disable"](i)}),vi(ue,"wheel",No),vi(Ae,"scroll",No),clearInterval(ch),vi(Ae,"touchcancel",fs),vi(Ee,"touchstart",fs),fh(vi,Ae,"pointerdown,touchstart,mousedown",s0),fh(vi,Ae,"pointerup,touchend,mouseup",r0),Th.kill(),uh(vi);for(var r=0;r<ae.length;r+=3)dh(vi,ae[r],ae[r+1]),dh(vi,ae[r],ae[r+2])},s.enable=function(){if(ue=window,Ae=document,yn=Ae.documentElement,Ee=Ae.body,Ht){if(fl=Ht.utils.toArray,ol=Ht.utils.clamp,Xd=Ht.core.context||fs,Od=Ht.core.suppressOverwrites||fs,Kd=ue.history.scrollRestoration||"auto",Yd=ue.pageYOffset||0,Ht.core.globals("ScrollTrigger",s),Ee){il=1,Oo=document.createElement("div"),Oo.style.height="100vh",Oo.style.position="absolute",L0(),dS(),Ke.register(Ht),s.isTouch=Ke.isTouch,pr=Ke.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Wd=Ke.isTouch===1,yi(ue,"wheel",No),Jd=[ue,Ae,yn,Ee],Ht.matchMedia?(s.matchMedia=function(u){var d=Ht.matchMedia(),f;for(f in u)d.add(f,u[f]);return d},Ht.addEventListener("matchMediaInit",function(){P0(),np()}),Ht.addEventListener("matchMediaRevert",function(){return R0()}),Ht.addEventListener("matchMedia",function(){$r(0,1),Qr("matchMedia")}),Ht.matchMedia().add("(orientation: portrait)",function(){return zd(),zd})):console.warn("Requires GSAP 3.11.0 or later"),zd(),yi(Ae,"scroll",No);var i=Ee.hasAttribute("style"),n=Ee.style,r=n.borderTopStyle,o=Ht.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",a=Ds(Ee),ni.m=Math.round(a.top+ni.sc())||0,Fi.m=Math.round(a.left+Fi.sc())||0,r?n.borderTopStyle=r:n.removeProperty("border-top-style"),i||(Ee.setAttribute("style",""),Ee.removeAttribute("style")),ch=setInterval(l0,250),Ht.delayedCall(.5,function(){return hh=0}),yi(Ae,"touchcancel",fs),yi(Ee,"touchstart",fs),fh(yi,Ae,"pointerdown,touchstart,mousedown",s0),fh(yi,Ae,"pointerup,touchend,mouseup",r0),Vd=Ht.utils.checkPrefix("transform"),Mh.push(Vd),Fo=Oi(),Th=Ht.delayedCall(.2,$r).pause(),Uo=[Ae,"visibilitychange",function(){var u=ue.innerWidth,d=ue.innerHeight;Ae.hidden?(t0=u,e0=d):(t0!==u||e0!==d)&&rl()},Ae,"DOMContentLoaded",$r,ue,"load",$r,ue,"resize",rl],uh(yi),he.forEach(function(u){return u.enable(0,1)}),l=0;l<ae.length;l+=3)dh(vi,ae[l],ae[l+1]),dh(vi,ae[l],ae[l+2])}else if(Ae){var c=function u(){s.enable(),Ae.removeEventListener("DOMContentLoaded",u)};Ae.addEventListener("DOMContentLoaded",c)}}},s.config=function(i){"limitCallbacks"in i&&(Bd=!!i.limitCallbacks);var n=i.syncInterval;n&&clearInterval(ch)||(ch=n)&&setInterval(l0,n),"ignoreMobileResize"in i&&(Wd=s.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(uh(vi)||uh(yi,i.autoRefreshEvents||"none"),x0=(i.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(i,n){var r=qi(i),o=ae.indexOf(r),a=Jr(r);~o&&ae.splice(o,a?6:2),n&&(a?Zn.unshift(ue,n,Ee,n,yn,n):Zn.unshift(r,n))},s.clearMatchMedia=function(i){he.forEach(function(n){return n._ctx&&n._ctx.query===i&&n._ctx.kill(!0,!0)})},s.isInViewport=function(i,n,r){var o=(vn(i)?qi(i):i).getBoundingClientRect(),a=o[r?qr:Yr]*n||0;return r?o.right-a>0&&o.left+a<ue.innerWidth:o.bottom-a>0&&o.top+a<ue.innerHeight},s.positionInViewport=function(i,n,r){vn(i)&&(i=qi(i));var o=i.getBoundingClientRect(),a=o[r?qr:Yr],l=n==null?a/2:n in Eh?Eh[n]*a:~n.indexOf("%")?parseFloat(n)*a/100:parseFloat(n)||0;return r?(o.left+l)/ue.innerWidth:(o.top+l)/ue.innerHeight},s.killAll=function(i){if(he.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),i!==!0){var n=Kr.killAll||[];Kr={},n.forEach(function(r){return r()})}},s})();ee.version="3.15.1";ee.saveStyles=function(s){return s?fl(s).forEach(function(t){if(t&&t.style){var e=xn.indexOf(t);e>=0&&xn.splice(e,5),xn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ht.core.getCache(t),Xd())}}):xn};ee.revert=function(s,t){return np(!s,t)};ee.create=function(s,t){return new ee(s,t)};ee.refresh=function(s){return s?rl(!0):(Fo||ee.register())&&$r(!0)};ee.update=function(s){return++ae.cache&&Ns(s===!0?2:0)};ee.clearScrollMemory=I0;ee.maxScroll=function(s,t){return ds(s,t?Fi:ni)};ee.getScrollFunc=function(s,t){return Is(qi(s),t?Fi:ni)};ee.getById=function(s){return qd[s]};ee.getAll=function(){return he.filter(function(s){return s.vars.id!=="ScrollSmoother"})};ee.isScrolling=function(){return!!Nn};ee.snapDirectional=ip;ee.addEventListener=function(s,t){var e=Kr[s]||(Kr[s]=[]);~e.indexOf(t)||e.push(t)};ee.removeEventListener=function(s,t){var e=Kr[s],i=e&&e.indexOf(t);i>=0&&e.splice(i,1)};ee.batch=function(s,t){var e=[],i={},n=t.interval||.016,r=t.batchMax||1e9,o=function(c,u){var d=[],f=[],h=Ht.delayedCall(n,function(){u(d,f),d=[],f=[]}).pause();return function(g){d.length||h.restart(!0),d.push(g.trigger),f.push(g),r<=d.length&&h.progress(1)}},a;for(a in t)i[a]=a.substr(0,2)==="on"&&Bi(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Bi(r)&&(r=r(),yi(ee,"refresh",function(){return r=t.batchMax()})),fl(s).forEach(function(l){var c={};for(a in i)c[a]=i[a];c.trigger=l,e.push(ee.create(c))}),e};var p0=function(t,e,i,n){return e>n?t(n):e<0&&t(0),i>n?(n-e)/(i-e):i<0?e/(e-i):1},Gd=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Ke.isTouch?" pinch-zoom":""):"none",t===yn&&s(Ee,e)},xh={auto:1,scroll:1},wS=function(t){var e=t.event,i=t.target,n=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||Ht.core.getCache(r),a=Oi(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==Ee&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(xh[(l=Dn(r)).overflowY]||xh[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==i&&!Jr(r)&&(xh[(l=Dn(r)).overflowY]||xh[l.overflowX]),o._isScrollT=a}(o._isScroll||n==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},N0=function(t,e,i,n){return Ke.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:n=n&&wS,onPress:n,onDrag:n,onScroll:n,onEnable:function(){return i&&yi(Ae,Ke.eventTypes[0],g0,!1,!0)},onDisable:function(){return vi(Ae,Ke.eventTypes[0],g0,!0)}})},ES=/(input|label|select|textarea)/i,m0,g0=function(t){var e=ES.test(t.target.tagName);(e||m0)&&(t._gsapAllow=!0,m0=e)},AS=function(t){Xr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,i=e.normalizeScrollX,n=e.momentum,r=e.allowNestedScroll,o=e.onRelease,a,l,c=qi(t.target)||yn,u=Ht.core.globals().ScrollSmoother,d=u&&u.get(),f=pr&&(t.content&&qi(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),h=Is(c,ni),g=Is(c,Fi),_=1,m=(Ke.isTouch&&ue.visualViewport?ue.visualViewport.scale*ue.visualViewport.width:ue.outerWidth)/ue.innerWidth,p=0,v=Bi(n)?function(){return n(a)}:function(){return n||2.8},S,y,b=N0(c,t.type,!0,r),T=function(){return y=!1},x=fs,M=fs,C=function(){l=ds(c,ni),M=ol(pr?1:0,l),i&&(x=ol(0,ds(c,Fi))),S=Zr},A=function(){f._gsap.y=nl(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},D=function(){if(y){requestAnimationFrame(T);var et=nl(a.deltaY/2),X=M(h.v-et);if(f&&X!==h.v+h.offset){h.offset=X-h.v;var P=nl((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",f._gsap.y=P+"px",h.cacheID=ae.cache,Ns()}return!0}h.offset&&A(),y=!0},N,H,L,z,G=function(){C(),N.isActive()&&N.vars.scrollY>l&&(h()>l?N.progress(1)&&h(l):N.resetTo("scrollY",l))};return f&&Ht.set(f,{y:"+=0"}),t.ignoreCheck=function(k){return pr&&k.type==="touchmove"&&D(k)||_>1.05&&k.type!=="touchstart"||a.isGesturing||k.touches&&k.touches.length>1},t.onPress=function(){y=!1;var k=_;_=nl((ue.visualViewport&&ue.visualViewport.scale||1)/m),N.pause(),k!==_&&Gd(c,_>1.01?!0:i?!1:"x"),H=g(),L=h(),C(),S=Zr},t.onRelease=t.onGestureStart=function(k,et){if(h.offset&&A(),!et)z.restart(!0);else{ae.cache++;var X=v(),P,K;i&&(P=g(),K=P+X*.05*-k.velocityX/.227,X*=p0(g,P,K,ds(c,Fi)),N.vars.scrollX=x(K)),P=h(),K=P+X*.05*-k.velocityY/.227,X*=p0(h,P,K,ds(c,ni)),N.vars.scrollY=M(K),N.invalidate().duration(X).play(.01),(pr&&N.vars.scrollY>=l||P>=l-1)&&Ht.to({},{onUpdate:G,duration:X})}o&&o(k)},t.onWheel=function(){N._ts&&N.pause(),Oi()-p>1e3&&(S=0,p=Oi())},t.onChange=function(k,et,X,P,K){if(Zr!==S&&C(),et&&i&&g(x(P[2]===et?H+(k.startX-k.x):g()+et-P[1])),X){h.offset&&A();var wt=K[2]===X,kt=wt?L+k.startY-k.y:h()+X-K[1],Y=M(kt);wt&&kt!==Y&&(L+=Y-kt),h(Y)}(X||et)&&Ns()},t.onEnable=function(){Gd(c,i?!1:"x"),ee.addEventListener("refresh",G),yi(ue,"resize",G),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=g.smooth=!1),b.enable()},t.onDisable=function(){Gd(c,!0),vi(ue,"resize",G),ee.removeEventListener("refresh",G),b.kill()},t.lockAxis=t.lockAxis!==!1,a=new Ke(t),a.iOS=pr,pr&&!h()&&h(1),pr&&Ht.ticker.add(fs),z=a._dc,N=Ht.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:D0(h,h(),function(){return N.pause()})},onUpdate:Ns,onComplete:z.vars.onComplete}),a};ee.sort=function(s){if(Bi(s))return he.sort(s);var t=ue.pageYOffset||0;return ee.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ue.innerHeight}),he.sort(s||function(e,i){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};ee.observe=function(s){return new Ke(s)};ee.normalizeScroll=function(s){if(typeof s=="undefined")return Yi;if(s===!0&&Yi)return Yi.enable();if(s===!1){Yi&&Yi.kill(),Yi=s;return}var t=s instanceof Ke?s:AS(s);return Yi&&Yi.target===t.target&&Yi.kill(),Jr(t.target)&&(Yi=t),t};ee.core={_getVelocityProp:lh,_inputObserver:N0,_scrollers:ae,_proxies:Zn,bridge:{ss:function(){Nn||Qr("scrollStart"),Nn=Oi()},ref:function(){return Ui}}};M0()&&Ht.registerPlugin(ee);var F0="1.3.30";function B0(s,t,e){return Math.max(s,Math.min(t,e))}function CS(s,t,e){return(1-e)*s+e*t}function RS(s,t,e,i){return CS(s,t,1-Math.exp(-e*i))}function PS(s,t){return(s%t+t)%t}var IS=.05,LS=class{constructor(){Bt(this,"isRunning",!1);Bt(this,"value",0);Bt(this,"from",0);Bt(this,"to",0);Bt(this,"currentTime",0);Bt(this,"lerp");Bt(this,"duration");Bt(this,"easing");Bt(this,"onUpdate")}advance(s){var e;if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=s;let i=B0(0,this.currentTime/this.duration,1);t=i>=1;let n=t?1:this.easing(i);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=RS(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<IS&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),(e=this.onUpdate)==null||e.call(this,this.value,t)}stop(){this.isRunning=!1}fromTo(s,t,{lerp:e,duration:i,easing:n,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=t,this.lerp=e,this.duration=i,this.easing=n,this.currentTime=0,this.isRunning=!0,r==null||r(),this.onUpdate=o}};function DS(s,t){let e;return function(...i){clearTimeout(e),e=setTimeout(()=>{e=void 0,s.apply(this,i)},t)}}var NS=class{constructor(s,t,{autoResize:e=!0,debounce:i=250}={}){Bt(this,"wrapper");Bt(this,"content");Bt(this,"width",0);Bt(this,"height",0);Bt(this,"scrollHeight",0);Bt(this,"scrollWidth",0);Bt(this,"debouncedResize");Bt(this,"wrapperResizeObserver");Bt(this,"contentResizeObserver");Bt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Bt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Bt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=t,e&&(this.debouncedResize=DS(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var s,t;(s=this.wrapperResizeObserver)==null||s.disconnect(),(t=this.contentResizeObserver)==null||t.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},k0=class{constructor(){Bt(this,"events",{})}emit(s,...t){var i;let e=this.events[s]||[];for(let n=0,r=e.length;n<r;n++)(i=e[n])==null||i.call(e,...t)}on(s,t){return this.events[s]?this.events[s].push(t):this.events[s]=[t],()=>{var e;this.events[s]=(e=this.events[s])==null?void 0:e.filter(i=>t!==i)}}off(s,t){var e;this.events[s]=(e=this.events[s])==null?void 0:e.filter(i=>t!==i)}destroy(){this.events={}}},FS=100/6,gr={passive:!1};function U0(s,t){return s===1?FS:s===2?t:1}var US=class{constructor(s,t={wheelMultiplier:1,touchMultiplier:1}){Bt(this,"element");Bt(this,"options");Bt(this,"touchStart",{x:0,y:0});Bt(this,"lastDelta",{x:0,y:0});Bt(this,"window",{width:0,height:0});Bt(this,"emitter",new k0);Bt(this,"onTouchStart",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});Bt(this,"onTouchMove",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s,i=-(t-this.touchStart.x)*this.options.touchMultiplier,n=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:i,y:n},this.emitter.emit("scroll",{deltaX:i,deltaY:n,event:s})});Bt(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});Bt(this,"onWheel",s=>{let{deltaX:t,deltaY:e,deltaMode:i}=s,n=U0(i,this.window.width),r=U0(i,this.window.height);t*=n,e*=r,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:s})});Bt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,gr),this.element.addEventListener("touchstart",this.onTouchStart,gr),this.element.addEventListener("touchmove",this.onTouchMove,gr),this.element.addEventListener("touchend",this.onTouchEnd,gr)}on(s,t){return this.emitter.on(s,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,gr),this.element.removeEventListener("touchstart",this.onTouchStart,gr),this.element.removeEventListener("touchmove",this.onTouchMove,gr),this.element.removeEventListener("touchend",this.onTouchEnd,gr)}},O0=s=>Math.min(1,1.001-2**(-10*s)),pl=new WeakMap,z0=class H0{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:i=t,smoothWheel:n=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:u=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:h=f==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:_=1,autoResize:m=!0,prevent:p,virtualScroll:v,overscroll:S=!0,autoRaf:y=!1,anchors:b=!1,autoToggle:T=!1,allowNestedScroll:x=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:C=M,stopInertiaOnNavigate:A=!1,respectReducedMotion:D=!0}={}){Bt(this,"_isScrolling",!1);Bt(this,"_isStopped",!1);Bt(this,"_isLocked",!1);Bt(this,"_isManuallyLocked",!1);Bt(this,"_preventNextNativeScrollEvent",!1);Bt(this,"_resetVelocityTimeout",null);Bt(this,"_rafId",null);Bt(this,"_isDraggingSelection",!1);Bt(this,"nestedInstances",new Set);Bt(this,"_nestedSweepFrame",0);Bt(this,"_adopter",null);Bt(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Bt(this,"isTouching");Bt(this,"isIos");Bt(this,"time",0);Bt(this,"userData",{});Bt(this,"lastVelocity",0);Bt(this,"velocity",0);Bt(this,"direction",0);Bt(this,"options");Bt(this,"targetScroll");Bt(this,"animatedScroll");Bt(this,"animate",new LS);Bt(this,"emitter",new k0);Bt(this,"dimensions");Bt(this,"virtualScroll");Bt(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});Bt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Bt(this,"onTransitionEnd",t=>{var e;(e=t.propertyName)!=null&&e.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});Bt(this,"onClick",t=>{let e=t.composedPath().filter(n=>n instanceof HTMLAnchorElement&&n.href).map(n=>new URL(n.href)),i=new URL(window.location.href);if(this.options.anchors){let n=e.find(r=>i.host===r.host&&i.pathname===r.pathname&&r.hash);if(n){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(n.hash);this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(n=>i.host===n.host&&i.pathname!==n.pathname)){this.internalReset();return}});Bt(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});Bt(this,"onVirtualScroll",t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:i,event:n}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:i,event:n}),n.ctrlKey||n.lenisStopPropagation)return;let r=n.type.includes("touch"),o=n.type.includes("wheel");if(r&&this.isIos&&(n.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(n)),this._isDraggingSelection)){n.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=n.type==="touchstart"||n.type==="touchmove";let a=e===0&&i===0;if(this.options.syncTouch&&r&&n.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&e===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;let u=Math.abs(e)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&u!==(this.isHorizontal?"horizontal":"vertical"))return;let d=n.composedPath();d=d.slice(0,d.indexOf(this.rootElement));let f=this.options.prevent,h=y=>{var b,T,x,M,C;return typeof f=="function"&&(f==null?void 0:f(y))||((b=y.hasAttribute)==null?void 0:b.call(y,"data-lenis-prevent"))||u==="vertical"&&((T=y.hasAttribute)==null?void 0:T.call(y,"data-lenis-prevent-vertical"))||u==="horizontal"&&((x=y.hasAttribute)==null?void 0:x.call(y,"data-lenis-prevent-horizontal"))||r&&((M=y.hasAttribute)==null?void 0:M.call(y,"data-lenis-prevent-touch"))||o&&((C=y.hasAttribute)==null?void 0:C.call(y,"data-lenis-prevent-wheel"))},g=d.find(y=>y instanceof HTMLElement&&(h(y)||this.options.allowNestedScroll&&this.hasNestedScroll(y,{deltaX:e,deltaY:i})));if(g){c&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!d.slice(d.indexOf(g)).some(y=>y instanceof HTMLElement&&h(y))&&this.isNestedAdoptable(g)&&this.adoptNestedScroller(g,t);return}if(l)return;let _=this.options.syncTouch&&r||this.options.smoothWheel&&o,m=!_&&n.type==="touchmove"&&!n.cancelable;if(this.isStopped||this.isLocked&&!m){n.cancelable&&n.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),n.lenisStopPropagation=!0;return}let p=i;this.options.gestureOrientation==="both"?p=Math.abs(i)>Math.abs(e)?i:e:this.options.gestureOrientation==="horizontal"&&(p=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?p:i)>0||this.animatedScroll===this.limit&&(this._adopter?p:i)<0))&&(n.lenisStopPropagation=!0),n.cancelable&&n.preventDefault();let v=r&&this.options.syncTouch,S=r&&n.type==="touchend";S&&(p=Math.sign(p)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+p,{programmatic:!1,...v?{lerp:S?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Bt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Bt(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=e,i.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=F0,window.lenis||(window.lenis={}),window.lenis.version=F0,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=O0:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:i,smoothWheel:n,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:u,infinite:d,gestureOrientation:h,orientation:f,touchMultiplier:g,wheelMultiplier:_,autoResize:m,prevent:p,virtualScroll:v,overscroll:S,autoRaf:y,anchors:b,autoToggle:T,allowNestedScroll:x,naiveDimensions:C,stopInertiaOnNavigate:A,respectReducedMotion:D},this.dimensions=new NS(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new US(i,{touchMultiplier:g,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),pl.set(this.rootElement,this)}static get(t){return pl.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),pl.get(this.rootElement)===this&&pl.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){var u;let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let i=(u=t.targetTouches[0])!=null?u:t.changedTouches[0];if(!i)return!1;let n=e.getRangeAt(0).getClientRects();if(n.length===0)return!1;let r=n[0],o=n[n.length-1],a=40,l=Math.hypot(i.clientX-r.left,i.clientY-r.top)<=a,c=Math.hypot(i.clientX-o.right,i.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:i=!1,lock:n=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:u,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?i=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let h=t,g=e;if(typeof h=="string"&&["top","left","start","#"].includes(h))h=0;else if(typeof h=="string"&&["bottom","right","end"].includes(h))h=this.limit;else{let _=null;if(typeof h=="string"?(_=h.startsWith("#")?document.getElementById(h.slice(1)):document.querySelector(h),_||(h==="#top"?h=0:console.warn("Lenis: Target not found",h))):h instanceof Element&&(_=h),_){if(this.options.wrapper!==window){let b=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?b.left:b.top}let m=_.getBoundingClientRect(),p=getComputedStyle(_),v=this.isHorizontal?Number.parseFloat(p.scrollMarginLeft):Number.parseFloat(p.scrollMarginTop),S=getComputedStyle(this.rootElement),y=this.isHorizontal?Number.parseFloat(S.scrollPaddingLeft):Number.parseFloat(S.scrollPaddingTop);h=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(y)?0:y)}}if(typeof h=="number"){if(h+=g,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let _=h-this.animatedScroll;_>this.limit/2?h-=this.limit:_<-this.limit/2&&(h+=this.limit)}}else h=B0(0,h,this.limit);if(h===this.targetScroll){c==null||c(this),u==null||u(this);return}if(this.userData=f!=null?f:{},i){this.animatedScroll=this.targetScroll=h,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=h),typeof a=="number"&&typeof l!="function"?l=O0:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,h,{duration:a,easing:l,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",c==null||c(this)},onUpdate:(_,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),r&&(this.targetScroll=_),m||this.emit(),m&&(this.internalReset(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(pl.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){var c,u;let i=getComputedStyle(t),n=["auto","overlay","scroll"].includes(i.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(i.overflowY)&&t.scrollHeight>t.clientHeight,o=n&&!r?"horizontal":"vertical",a=(c=window.lenis)==null?void 0:c.horizontal,l=new H0({wrapper:t,content:(u=t.firstElementChild)!=null?u:t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:i}){var x;let n=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,u,d,f,h,g,_;if(n-((x=r.time)!=null?x:0)>2e3){r.time=Date.now();let M=window.getComputedStyle(t);if(r.computedStyle=M,o=["auto","overlay","scroll"].includes(M.overflowX),a=["auto","overlay","scroll"].includes(M.overflowY),u=["auto"].includes(M.overscrollBehaviorX),d=["auto"].includes(M.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=t.scrollWidth,h=t.scrollHeight,g=t.clientWidth,_=t.clientHeight,l=f>g,c=h>_,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=h,r.clientWidth=g,r.clientHeight=_,r.hasOverscrollBehaviorX=u,r.hasOverscrollBehaviorY=d}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,h=r.scrollHeight,g=r.clientWidth,_=r.clientHeight,u=r.hasOverscrollBehaviorX,d=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(e)>=Math.abs(i)?"horizontal":"vertical",p,v,S,y,b,T;if(m==="horizontal")p=Math.round(t.scrollLeft),v=f-g,S=e,y=o,b=l,T=u;else if(m==="vertical")p=Math.round(t.scrollTop),v=h-_,S=i,y=a,b=c,T=d;else return!1;return!T&&(p>=v||p<=0)?!0:(S>0?p<v:p>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){var e,i;let t=this.options.wrapper;return this.isHorizontal?(e=t.scrollX)!=null?e:t.scrollLeft:(i=t.scrollY)!=null?i:t.scrollTop}get scroll(){return this.options.infinite?PS(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var w_=0,Gp=1,E_=2;var hc=1,A_=2,ya=3,Cr=0,Ai=1,tn=2,Ys=0,Sa=1,hn=2,Vp=3,Wp=4,C_=5;var co=100,R_=101,P_=102,I_=103,L_=104,D_=200,N_=201,F_=202,U_=203,Xp=204,$p=205,O_=206,B_=207,k_=208,z_=209,H_=210,G_=211,V_=212,W_=213,X_=214,su=0,ru=1,ou=2,ra=3,au=4,lu=5,cu=6,hu=7,ku=0,$_=1,q_=2,Ss=0,uc=1,fc=2,dc=3,ho=4,pc=5,mc=6,gc=7;var qp=300,uo=301,Ma=302,zu=303,Hu=304,xs=1e3,ms=1001,uu=1002,Mi=1003,Y_=1004;var _c=1005;var Qi=1006,Gu=1007;var Zs=1008;var un=1009,Yp=1010,Zp=1011,ba=1012,Vu=1013,ns=1014,Gn=1015,Ci=1016,Wu=1017,Xu=1018,fo=1020,Jp=35902,Kp=35899,Qp=1021,jp=1022,ss=1023,Gs=1026,Js=1027,$u=1028,qu=1029,Rr=1030,Yu=1031;var Zu=1033,xc=33776,vc=33777,yc=33778,Sc=33779,Ju=35840,Ku=35841,Qu=35842,ju=35843,tf=36196,ef=37492,nf=37496,sf=37488,rf=37489,Mc=37490,of=37491,af=37808,lf=37809,cf=37810,hf=37811,uf=37812,ff=37813,df=37814,pf=37815,mf=37816,gf=37817,_f=37818,xf=37819,vf=37820,yf=37821,Sf=36492,Mf=36494,bf=36495,Tf=36283,wf=36284,bc=36285,Ef=36286;var Pl=2300,fu=2301,iu=2302,Cp=2303,Rp=2400,Pp=2401,Ip=2402;var Z_=3200;var Tc=0,J_=1,Ks="",di="srgb",Il="srgb-linear",Ll="linear",be="srgb";var nu=7680;var K_=519,Q_=512,j_=513,tx=514,tm=515,ex=516,ix=517,em=518,im=519,nm=35044;var sm="300 es",Un=2e3,oa=2001;function OS(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function BS(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Dl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nx(){let s=Dl("canvas");return s.style.display="block",s}var G0={},aa=null;function Nl(...s){let t="THREE."+s.shift();aa?aa("log",t,...s):console.log(t,...s)}function sx(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Qt(...s){s=sx(s);let t="THREE."+s.shift();if(aa)aa("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function te(...s){s=sx(s);let t="THREE."+s.shift();if(aa)aa("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function wl(...s){let t=s.join(" ");t in G0||(G0[t]=!0,Qt(...s))}function rx(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ox={[su]:su,[ou]:cu,[au]:au,[ra]:lu,[ru]:ru,[cu]:ou,[hu]:hu,[lu]:ra},vs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},ki=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],V0=1234567,El=Math.PI/180,no=180/Math.PI;function Qs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ki[s&255]+ki[s>>8&255]+ki[s>>16&255]+ki[s>>24&255]+"-"+ki[t&255]+ki[t>>8&255]+"-"+ki[t>>16&15|64]+ki[t>>24&255]+"-"+ki[e&63|128]+ki[e>>8&255]+"-"+ki[e>>16&255]+ki[e>>24&255]+ki[i&255]+ki[i>>8&255]+ki[i>>16&255]+ki[i>>24&255]).toLowerCase()}function fe(s,t,e){return Math.max(t,Math.min(e,s))}function rm(s,t){return(s%t+t)%t}function kS(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function zS(s,t,e){return s!==t?(e-s)/(t-s):0}function Al(s,t,e){return(1-e)*s+e*t}function HS(s,t,e,i){return Al(s,t,1-Math.exp(-e*i))}function GS(s,t=1){return t-Math.abs(rm(s,t*2)-t)}function VS(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function WS(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function XS(s,t){return s+Math.floor(Math.random()*(t-s+1))}function $S(s,t){return s+Math.random()*(t-s)}function qS(s){return s*(.5-Math.random())}function YS(s){s!==void 0&&(V0=s);let t=V0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ZS(s){return s*El}function JS(s){return s*no}function KS(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function QS(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function om(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function jS(s,t,e,i,n){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),d=r((t-i)/2),f=o((t-i)/2),h=r((i-t)/2),g=o((i-t)/2);switch(n){case"XYX":s.set(a*u,l*d,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*h,a*c);break;case"YXY":s.set(l*h,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*h,a*u,a*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Af(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function am(s,t){if(t.constructor===Float32Array)return s;let e=Af(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function lm(s,t){if(t.constructor===Float32Array)return s;let e=Af(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var wc={DEG2RAD:El,RAD2DEG:no,generateUUID:Qs,clamp:fe,euclideanModulo:rm,mapLinear:kS,inverseLerp:zS,lerp:Al,damp:HS,pingpong:GS,smoothstep:VS,smootherstep:WS,randInt:XS,randFloat:$S,randFloatSpread:qS,seededRandom:YS,degToRad:ZS,radToDeg:JS,isPowerOfTwo:KS,ceilPowerOfTwo:QS,floorPowerOfTwo:om,setQuaternionFromProperEuler:jS,normalize:lm,denormalize:am},pm=class pm{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pm.prototype.isVector2=!0;var lt=pm,On=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],u=i[n+2],d=i[n+3],f=r[o+0],h=r[o+1],g=r[o+2],_=r[o+3];if(d!==_||l!==f||c!==h||u!==g){let m=l*f+c*h+u*g+d*_;m<0&&(f=-f,h=-h,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);p=Math.sin(p*v)/S,a=Math.sin(a*v)/S,l=l*p+f*a,c=c*p+h*a,u=u*p+g*a,d=d*p+_*a}else{l=l*p+f*a,c=c*p+h*a,u=u*p+g*a,d=d*p+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],u=i[n+3],d=r[o],f=r[o+1],h=r[o+2],g=r[o+3];return t[e]=a*g+u*d+l*h-c*f,t[e+1]=l*g+u*f+c*d-a*h,t[e+2]=c*g+u*h+a*f-l*d,t[e+3]=u*g-a*d-l*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(n/2),d=a(r/2),f=l(i/2),h=l(n/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"YXZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"ZXY":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"ZYX":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"YZX":this._x=f*u*d+c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d-f*h*g;break;case"XZY":this._x=f*u*d-c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d+f*h*g;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=i+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-n)*h}else if(i>a&&i>d){let h=2*Math.sqrt(1+i-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(n+o)/h,this._z=(r+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-i-d);this._w=(r-c)/h,this._x=(n+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-a);this._w=(o-n)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+n*c-r*l,this._y=n*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-n*a,this._w=o*u-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mm=class mm{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(W0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(W0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),u=2*(a*e-r*n),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=n+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return sp.copy(this).projectOnVector(t),this.sub(sp)}reflect(t){return this.sub(sp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mm.prototype.isVector3=!0;var B=mm,sp=new B,W0=new On,gm=class gm{constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=n,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],g=i[8],_=n[0],m=n[3],p=n[6],v=n[1],S=n[4],y=n[7],b=n[2],T=n[5],x=n[8];return r[0]=o*_+a*v+l*b,r[3]=o*m+a*S+l*T,r[6]=o*p+a*y+l*x,r[1]=c*_+u*v+d*b,r[4]=c*m+u*S+d*T,r[7]=c*p+u*y+d*x,r[2]=f*_+h*v+g*b,r[5]=f*m+h*S+g*T,r[8]=f*p+h*y+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,f=a*l-u*r,h=c*r-o*l,g=e*d+i*f+n*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(n*c-u*i)*_,t[2]=(a*i-n*o)*_,t[3]=f*_,t[4]=(u*e-n*l)*_,t[5]=(n*r-a*e)*_,t[6]=h*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return wl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rp.makeScale(t,e)),this}rotate(t){return wl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rp.makeRotation(-t)),this}translate(t,e){return wl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rp.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};gm.prototype.isMatrix3=!0;var ie=gm,rp=new ie,X0=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$0=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tM(){let s={enabled:!0,workingColorSpace:Il,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(n.r=Hs(n.r),n.g=Hs(n.g),n.b=Hs(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(n.r=sa(n.r),n.g=sa(n.g),n.b=sa(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ks?Ll:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Il]:{primaries:t,whitePoint:i,transfer:Ll,toXYZ:X0,fromXYZ:$0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:t,whitePoint:i,transfer:be,toXYZ:X0,fromXYZ:$0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),s}var de=tM();function Hs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function sa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var zo,du=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{zo===void 0&&(zo=Dl("canvas")),zo.width=t.width,zo.height=t.height;let n=zo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=zo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Dl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hs(e[i]/255)*255):e[i]=Hs(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},eM=0,la=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eM++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(op(n[o].image)):r.push(op(n[o]))}else r=op(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function op(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?du.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var iM=0,ap=new B,ji=class s extends vs{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=ms,n=ms,r=Qi,o=Zs,a=ss,l=un,c=s.DEFAULT_ANISOTROPY,u=Ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iM++}),this.uuid=Qs(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ap).x}get height(){return this.source.getSize(ap).y}get depth(){return this.source.getSize(ap).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case uu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case uu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ji.DEFAULT_IMAGE=null;ji.DEFAULT_MAPPING=qp;ji.DEFAULT_ANISOTROPY=1;var _m=class _m{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(h+1)/2,b=(p+1)/2,T=(u+f)/4,x=(d+_)/4,M=(g+m)/4;return S>y&&S>b?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=T/i,r=x/i):y>b?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=T/n,r=M/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=x/r,n=M/r),this.set(i,n,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-_)/v,this.z=(f-u)/v,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_m.prototype.isVector4=!0;var ke=_m,pu=class extends vs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ji({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new la(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends pu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fl=class extends ji{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mu=class extends ji{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bu=class Bu{constructor(t,e,i,n,r,o,a,l,c,u,d,f,h,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,u,d,f,h,g,_,m)}set(t,e,i,n,r,o,a,l,c,u,d,f,h,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bu().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Ho.setFromMatrixColumn(t,0).length(),r=1/Ho.setFromMatrixColumn(t,1).length(),o=1/Ho.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*u,h=o*d,g=a*u,_=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=h+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+h*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,h=l*d,g=c*u,_=c*d;e[0]=f+_*a,e[4]=g*a-h,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,h=l*d,g=c*u,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,h=o*d,g=a*u,_=a*d;e[0]=l*u,e[4]=g*c-h,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=h*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,h=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-f*d,e[8]=g*d+h,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*d+g,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*l,h=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+_,e[5]=o*u,e[9]=h*d-g,e[2]=g*d-h,e[6]=a*u,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nM,t,sM)}lookAt(t,e,i){let n=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),_r.crossVectors(i,Sn),_r.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),_r.crossVectors(i,Sn)),_r.normalize(),Ch.crossVectors(Sn,_r),n[0]=_r.x,n[4]=Ch.x,n[8]=Sn.x,n[1]=_r.y,n[5]=Ch.y,n[9]=Sn.y,n[2]=_r.z,n[6]=Ch.z,n[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],S=i[7],y=i[11],b=i[15],T=n[0],x=n[4],M=n[8],C=n[12],A=n[1],D=n[5],N=n[9],H=n[13],L=n[2],z=n[6],G=n[10],k=n[14],et=n[3],X=n[7],P=n[11],K=n[15];return r[0]=o*T+a*A+l*L+c*et,r[4]=o*x+a*D+l*z+c*X,r[8]=o*M+a*N+l*G+c*P,r[12]=o*C+a*H+l*k+c*K,r[1]=u*T+d*A+f*L+h*et,r[5]=u*x+d*D+f*z+h*X,r[9]=u*M+d*N+f*G+h*P,r[13]=u*C+d*H+f*k+h*K,r[2]=g*T+_*A+m*L+p*et,r[6]=g*x+_*D+m*z+p*X,r[10]=g*M+_*N+m*G+p*P,r[14]=g*C+_*H+m*k+p*K,r[3]=v*T+S*A+y*L+b*et,r[7]=v*x+S*D+y*z+b*X,r[11]=v*M+S*N+y*G+b*P,r[15]=v*C+S*H+y*k+b*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],h=t[14],g=t[3],_=t[7],m=t[11],p=t[15],v=l*h-c*f,S=a*h-c*d,y=a*f-l*d,b=o*h-c*u,T=o*f-l*u,x=o*d-a*u;return e*(_*v-m*S+p*y)-i*(g*v-m*b+p*T)+n*(g*S-_*b+p*x)-r*(g*y-_*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],h=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=e*a-i*o,S=e*l-n*o,y=e*c-r*o,b=i*l-n*a,T=i*c-r*a,x=n*c-r*l,M=u*_-d*g,C=u*m-f*g,A=u*p-h*g,D=d*m-f*_,N=d*p-h*_,H=f*p-h*m,L=v*H-S*N+y*D+b*A-T*C+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=(a*H-l*N+c*D)*z,t[1]=(n*N-i*H-r*D)*z,t[2]=(_*x-m*T+p*b)*z,t[3]=(f*T-d*x-h*b)*z,t[4]=(l*A-o*H-c*C)*z,t[5]=(e*H-n*A+r*C)*z,t[6]=(m*y-g*x-p*S)*z,t[7]=(u*x-f*y+h*S)*z,t[8]=(o*N-a*A+c*M)*z,t[9]=(i*A-e*N-r*M)*z,t[10]=(g*T-_*y+p*v)*z,t[11]=(d*y-u*T-h*v)*z,t[12]=(a*C-o*D-l*M)*z,t[13]=(e*D-i*C+n*M)*z,t[14]=(_*S-g*b-m*v)*z,t[15]=(u*b-d*S+f*v)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,u*a+i,u*l-n*o,0,c*l-n*a,u*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,f=r*c,h=r*u,g=r*d,_=o*u,m=o*d,p=a*d,v=l*c,S=l*u,y=l*d,b=i.x,T=i.y,x=i.z;return n[0]=(1-(_+p))*b,n[1]=(h+y)*b,n[2]=(g-S)*b,n[3]=0,n[4]=(h-y)*T,n[5]=(1-(f+p))*T,n[6]=(m+v)*T,n[7]=0,n[8]=(g+S)*x,n[9]=(m-v)*x,n[10]=(1-(f+_))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ho.set(n[0],n[1],n[2]).length(),a=Ho.set(n[4],n[5],n[6]).length(),l=Ho.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Jn.copy(this);let c=1/o,u=1/a,d=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,e.setFromRotationMatrix(Jn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Un,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-n),f=(e+t)/(e-t),h=(i+n)/(i-n),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Un)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===oa)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Un,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-n),f=-(e+t)/(e-t),h=-(i+n)/(i-n),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Un)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===oa)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Bu.prototype.isMatrix4=!0;var ye=Bu,Ho=new B,Jn=new ye,nM=new B(0,0,0),sM=new B(1,1,1),_r=new B,Ch=new B,Sn=new B,q0=new ye,Y0=new On,Bn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],u=n[9],d=n[2],f=n[6],h=n[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return q0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(q0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Y0.setFromEuler(this),this.setFromQuaternion(Y0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Ul=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rM=0,Z0=new B,Go=new On,Fs=new ye,Rh=new B,ml=new B,oM=new B,aM=new On,J0=new B(1,0,0),K0=new B(0,1,0),Q0=new B(0,0,1),j0={type:"added"},lM={type:"removed"},Vo={type:"childadded",child:null},lp={type:"childremoved",child:null},Qe=class s extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rM++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new B,e=new Bn,i=new On,n=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ye},normalMatrix:{value:new ie}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ul,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Go.setFromAxisAngle(t,e),this.quaternion.multiply(Go),this}rotateOnWorldAxis(t,e){return Go.setFromAxisAngle(t,e),this.quaternion.premultiply(Go),this}rotateX(t){return this.rotateOnAxis(J0,t)}rotateY(t){return this.rotateOnAxis(K0,t)}rotateZ(t){return this.rotateOnAxis(Q0,t)}translateOnAxis(t,e){return Z0.copy(t).applyQuaternion(this.quaternion),this.position.add(Z0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(J0,t)}translateY(t){return this.translateOnAxis(K0,t)}translateZ(t){return this.translateOnAxis(Q0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Rh.copy(t):Rh.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt(ml,Rh,this.up):Fs.lookAt(Rh,ml,this.up),this.quaternion.setFromRotationMatrix(Fs),n&&(Fs.extractRotation(n.matrixWorld),Go.setFromRotationMatrix(Fs),this.quaternion.premultiply(Go.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(j0),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lM),lp.child=t,this.dispatchEvent(lp),lp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(j0),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,t,oM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,aM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),f=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qe.DEFAULT_UP=new B(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gs=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},cM={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,g=.005;c.inputState.pinching&&f>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cM)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new gs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ax={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},Ph={h:0,s:0,l:0};function cp(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=de.workingColorSpace){if(t=rm(t,1),e=fe(e,0,1),i=fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=cp(o,r,t+1/3),this.g=cp(o,r,t),this.b=cp(o,r,t-1/3)}return de.colorSpaceToWorking(this,n),this}setStyle(t,e=di){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=di){let i=ax[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}copyLinearToSRGB(t){return this.r=sa(t.r),this.g=sa(t.g),this.b=sa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=di){return de.workingToColorSpace(zi.copy(this),t),Math.round(fe(zi.r*255,0,255))*65536+Math.round(fe(zi.g*255,0,255))*256+Math.round(fe(zi.b*255,0,255))}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(zi.copy(this),e);let i=zi.r,n=zi.g,r=zi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(zi.copy(this),e),t.r=zi.r,t.g=zi.g,t.b=zi.b,t}getStyle(t=di){de.workingToColorSpace(zi.copy(this),t);let e=zi.r,i=zi.g,n=zi.b;return t!==di?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(xr),this.setHSL(xr.h+t,xr.s+e,xr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xr),t.getHSL(Ph);let i=Al(xr.h,Ph.h,e),n=Al(xr.s,Ph.s,e),r=Al(xr.l,Ph.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zi=new Zt;Zt.NAMES=ax;var Ol=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vs=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new B,Us=new B,hp=new B,Os=new B,Wo=new B,Xo=new B,t_=new B,up=new B,fp=new B,dp=new B,pp=new ke,mp=new ke,gp=new ke,zs=class s{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Kn.subVectors(t,e),n.cross(Kn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Kn.subVectors(n,e),Us.subVectors(i,e),hp.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(Us),l=Kn.dot(hp),c=Us.dot(Us),u=Us.dot(hp),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-h-g,g,h)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Os)===null?!1:Os.x>=0&&Os.y>=0&&Os.x+Os.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Os.x),l.addScaledVector(o,Os.y),l.addScaledVector(a,Os.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return pp.setScalar(0),mp.setScalar(0),gp.setScalar(0),pp.fromBufferAttribute(t,e),mp.fromBufferAttribute(t,i),gp.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(pp,r.x),o.addScaledVector(mp,r.y),o.addScaledVector(gp,r.z),o}static isFrontFacing(t,e,i,n){return Kn.subVectors(i,e),Us.subVectors(t,e),Kn.cross(Us).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Us.subVectors(this.a,this.b),Kn.cross(Us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Wo.subVectors(n,i),Xo.subVectors(r,i),up.subVectors(t,i);let l=Wo.dot(up),c=Xo.dot(up);if(l<=0&&c<=0)return e.copy(i);fp.subVectors(t,n);let u=Wo.dot(fp),d=Xo.dot(fp);if(u>=0&&d<=u)return e.copy(n);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(Wo,o);dp.subVectors(t,r);let h=Wo.dot(dp),g=Xo.dot(dp);if(g>=0&&h<=g)return e.copy(r);let _=h*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Xo,a);let m=u*g-h*d;if(m<=0&&d-u>=0&&h-g>=0)return t_.subVectors(r,n),a=(d-u)/(d-u+(h-g)),e.copy(n).addScaledVector(t_,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(Wo,o).addScaledVector(Xo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ys=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ih.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ih.copy(i.boundingBox)),Ih.applyMatrix4(t.matrixWorld),this.union(Ih)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gl),Lh.subVectors(this.max,gl),$o.subVectors(t.a,gl),qo.subVectors(t.b,gl),Yo.subVectors(t.c,gl),vr.subVectors(qo,$o),yr.subVectors(Yo,qo),jr.subVectors($o,Yo);let e=[0,-vr.z,vr.y,0,-yr.z,yr.y,0,-jr.z,jr.y,vr.z,0,-vr.x,yr.z,0,-yr.x,jr.z,0,-jr.x,-vr.y,vr.x,0,-yr.y,yr.x,0,-jr.y,jr.x,0];return!_p(e,$o,qo,Yo,Lh)||(e=[1,0,0,0,1,0,0,0,1],!_p(e,$o,qo,Yo,Lh))?!1:(Dh.crossVectors(vr,yr),e=[Dh.x,Dh.y,Dh.z],_p(e,$o,qo,Yo,Lh))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bs=[new B,new B,new B,new B,new B,new B,new B,new B],Qn=new B,Ih=new ys,$o=new B,qo=new B,Yo=new B,vr=new B,yr=new B,jr=new B,gl=new B,Lh=new B,Dh=new B,to=new B;function _p(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){to.fromArray(s,r);let a=n.x*Math.abs(to.x)+n.y*Math.abs(to.y)+n.z*Math.abs(to.z),l=t.dot(to),c=e.dot(to),u=i.dot(to);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ri=new B,Nh=new lt,hM=0,oi=class extends vs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hM++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nm,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?Af(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Nh.fromBufferAttribute(this,e),Nh.applyMatrix3(t),this.setXY(e,Nh.x,Nh.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix3(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):am(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lm(t,this.array)}};var Bl=class extends oi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var kl=class extends oi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Se=class extends oi{constructor(t,e,i){super(new Float32Array(t),e,i)}},uM=new ys,_l=new B,xp=new B,Ws=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):uM.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_l.subVectors(t,this.center);let e=_l.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(_l,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_l.copy(t.center).add(xp)),this.expandByPoint(_l.copy(t.center).sub(xp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fM=0,Fn=new ye,vp=new Qe,Zo=new B,Mn=new ys,xl=new ys,Si=new B,Fe=class s extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fM++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(OS(t)?kl:Bl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return vp.lookAt(t),vp.updateMatrix(),this.applyMatrix4(vp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zo).negate(),this.translate(Zo.x,Zo.y,Zo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Si.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Si),Si.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Si)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];xl.setFromBufferAttribute(a),this.morphTargetsRelative?(Si.addVectors(Mn.min,xl.min),Mn.expandByPoint(Si),Si.addVectors(Mn.max,xl.max),Mn.expandByPoint(Si)):(Mn.expandByPoint(xl.min),Mn.expandByPoint(xl.max))}Mn.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Si.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Si));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Si.fromBufferAttribute(a,c),l&&(Zo.fromBufferAttribute(t,c),Si.add(Zo)),n=Math.max(n,i.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new oi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new B,l[C]=new B;let u=new B,d=new B,f=new B,h=new lt,g=new lt,_=new lt,m=new B,p=new B;function v(C,A,D){c[C]=c[A]=c[D]=1,u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,A),f.fromBufferAttribute(i,D),h.fromBufferAttribute(r,C),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,D),d.sub(u),f.sub(u),g.sub(h),_.sub(h);let N=1/(g.x*_.y-_.x*g.y);isFinite(N)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(N),p.copy(f).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(N),a[C].add(m),a[A].add(m),a[D].add(m),l[C].add(p),l[A].add(p),l[D].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,A=S.length;C<A;++C){let D=S[C],N=D.start,H=D.count;for(let L=N,z=N+H;L<z;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new B,b=new B,T=new B,x=new B;function M(C){T.fromBufferAttribute(n,C),x.copy(T);let A=a[C];y.copy(A),y.sub(T.multiplyScalar(T.dot(A))).normalize(),b.crossVectors(x,A);let N=b.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,N)}for(let C=0,A=i.count;C<A;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new oi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let n=new B,r=new B,o=new B,a=new B,l=new B,c=new B,u=new B,d=new B;if(t)for(let f=0,h=t.count;f<h;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),d.subVectors(n,r),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=e.count;f<h;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),d.subVectors(n,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Si.fromBufferAttribute(t,e),Si.normalize(),t.setXYZ(e,Si.x,Si.y,Si.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),h=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let p=0;p<u;p++)f[g++]=c[h++]}return new oi(f,u,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=t(f,i);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(t.data))}u.length>0&&(n[l]=u,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let u=n[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},gu=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nm,this.updateRanges=[],this.version=0,this.uuid=Qs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=e_(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=e_(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function e_(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Qs()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Ki=new B,zl=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Af(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ki.fromBufferAttribute(this,e),Ki.applyMatrix4(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ki.fromBufferAttribute(this,e),Ki.applyNormalMatrix(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ki.fromBufferAttribute(this,e),Ki.transformDirection(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Nl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new oi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Nl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):am(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lm(t,this.data.array)}},yp=new B,dM=new B,pM=new ie,jn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=yp.subVectors(i,e).cross(dM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(yp),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pM.getNormalMatrix(t),n=this.coplanarPoint(yp).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mM=0,ts=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mM++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Sa,this.side=Cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xp,this.blendDst=$p,this.blendEquation=co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=K_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nu,this.stencilZFail=nu,this.stencilZPass=nu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new jn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new lt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},bn=class extends ts{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jo,vl=new B,Ko=new B,Qo=new B,jo=new lt,yl=new lt,lx=new ye,Fh=new B,Sl=new B,Uh=new B,i_=new lt,Sp=new lt,n_=new lt,kn=class extends Qe{constructor(t=new bn){if(super(),this.isSprite=!0,this.type="Sprite",Jo===void 0){Jo=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new gu(e,5);Jo.setIndex([0,1,2,0,2,3]),Jo.setAttribute("position",new zl(i,3,0,!1)),Jo.setAttribute("uv",new zl(i,2,3,!1))}this.geometry=Jo,this.material=t,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ko.setFromMatrixScale(this.matrixWorld),lx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ko.multiplyScalar(-Qo.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;Oh(Fh.set(-.5,-.5,0),Qo,o,Ko,n,r),Oh(Sl.set(.5,-.5,0),Qo,o,Ko,n,r),Oh(Uh.set(.5,.5,0),Qo,o,Ko,n,r),i_.set(0,0),Sp.set(1,0),n_.set(1,1);let a=t.ray.intersectTriangle(Fh,Sl,Uh,!1,vl);if(a===null&&(Oh(Sl.set(-.5,.5,0),Qo,o,Ko,n,r),Sp.set(0,1),a=t.ray.intersectTriangle(Fh,Uh,Sl,!1,vl),a===null))return;let l=t.ray.origin.distanceTo(vl);l<t.near||l>t.far||e.push({distance:l,point:vl.clone(),uv:zs.getInterpolation(vl,Fh,Sl,Uh,i_,Sp,n_,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Oh(s,t,e,i,n,r){jo.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(yl.x=r*jo.x-n*jo.y,yl.y=n*jo.x+r*jo.y):yl.copy(jo),s.copy(t),s.x+=yl.x,s.y+=yl.y,s.applyMatrix4(lx)}var ks=new B,Mp=new B,Bh=new B,kh=new B,Hl=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ks)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ks.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ks.copy(this.origin).addScaledVector(this.direction,e),ks.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Mp.copy(t).add(e).multiplyScalar(.5),Bh.copy(e).sub(t).normalize(),kh.copy(this.origin).sub(Mp);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bh),a=kh.dot(this.direction),l=-kh.dot(Bh),c=kh.lengthSq(),u=Math.abs(1-o*o),d,f,h,g;if(u>0)if(d=o*l-a,f=o*a-l,g=r*u,d>=0)if(f>=-g)if(f<=g){let _=1/u;d*=_,f*=_,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Mp).addScaledVector(Bh,f),h}intersectSphere(t,e){if(t.radius<0)return null;ks.subVectors(t.center,this.origin);let i=ks.dot(this.direction),n=ks.dot(ks)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ks)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,f=t.y-o.y,h=t.z-o.z,g=e.x-o.x,_=e.y-o.y,m=e.z-o.z,p=i.x-o.x,v=i.y-o.y,S=i.z-o.z,y=Math.abs(l),b=Math.abs(c),T=Math.abs(u),x,M,C,A,D,N,H,L,z,G,k,et;if(y>=b&&y>=T?(C=l,N=d,z=g,et=p,l>=0?(x=c,M=u,A=f,D=h,H=_,L=m,G=v,k=S):(x=u,M=c,A=h,D=f,H=m,L=_,G=S,k=v)):b>=T?(C=c,N=f,z=_,et=v,c>=0?(x=u,M=l,A=h,D=d,H=m,L=g,G=S,k=p):(x=l,M=u,A=d,D=h,H=g,L=m,G=p,k=S)):(C=u,N=h,z=m,et=S,u>=0?(x=l,M=c,A=d,D=f,H=g,L=_,G=p,k=v):(x=c,M=l,A=f,D=d,H=_,L=g,G=v,k=p)),C===0)return null;let X=x/C,P=M/C,K=1/C,wt=A-X*N,kt=D-P*N,Y=H-X*z,ft=L-P*z,vt=G-X*et,At=k-P*et,_t=vt*ft-At*Y,Pt=wt*At-kt*vt,pe=Y*kt-ft*wt;if(n){if(_t<0||Pt<0||pe<0)return null}else if((_t<0||Pt<0||pe<0)&&(_t>0||Pt>0||pe>0))return null;let Ft=_t+Pt+pe;if(Ft===0)return null;let Yt=K*(_t*N+Pt*z+pe*et);return(Ft>0?Yt<0:Yt>0)?null:this.at(Yt/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mr=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},s_=new ye,eo=new Hl,zh=new Ws,r_=new B,Hh=new B,Gh=new B,Vh=new B,bp=new B,Wh=new B,o_=new B,Xh=new B,le=class extends Qe{constructor(t=new Fe,e=new Mr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){Wh.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(bp.fromBufferAttribute(d,t),o?Wh.addScaledVector(bp,u):Wh.addScaledVector(bp.sub(e),u))}e.add(Wh)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zh.copy(i.boundingSphere),zh.applyMatrix4(r),eo.copy(t.ray).recast(t.near),!(zh.containsPoint(eo.origin)===!1&&(eo.intersectSphere(zh,r_)===null||eo.origin.distanceToSquared(r_)>(t.far-t.near)**2))&&(s_.copy(r).invert(),eo.copy(t.ray).applyMatrix4(s_),!(i.boundingBox!==null&&eo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,eo)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,h.start),S=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let y=v,b=S;y<b;y+=3){let T=a.getX(y),x=a.getX(y+1),M=a.getX(y+2);n=$h(this,p,t,i,c,u,d,T,x,M),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){let v=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);n=$h(this,o,t,i,c,u,d,v,S,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,h.start),S=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=v,b=S;y<b;y+=3){let T=y,x=y+1,M=y+2;n=$h(this,p,t,i,c,u,d,T,x,M),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){let v=m,S=m+1,y=m+2;n=$h(this,o,t,i,c,u,d,v,S,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function gM(s,t,e,i,n,r,o,a){let l;if(t.side===Ai?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===Cr,a),l===null)return null;Xh.copy(a),Xh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Xh);return c<e.near||c>e.far?null:{distance:c,point:Xh.clone(),object:s}}function $h(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,Hh),s.getVertexPosition(l,Gh),s.getVertexPosition(c,Vh);let u=gM(s,t,e,i,Hh,Gh,Vh,o_);if(u){let d=new B;zs.getBarycoord(o_,Hh,Gh,Vh,d),n&&(u.uv=zs.getInterpolatedAttribute(n,a,l,c,d,new lt)),r&&(u.uv1=zs.getInterpolatedAttribute(r,a,l,c,d,new lt)),o&&(u.normal=zs.getInterpolatedAttribute(o,a,l,c,d,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};zs.getNormal(Hh,Gh,Vh,f.normal),u.face=f,u.barycoord=d}return u}var Gl=class extends ji{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Mi,u=Mi,d,f){super(null,o,a,l,c,u,n,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vl=class extends oi{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ta=new ye,a_=new ye,qh=[],l_=new ys,_M=new ye,Ml=new le,bl=new Ws,es=class extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,_M)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ys),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ta),l_.copy(t.boundingBox).applyMatrix4(ta),this.boundingBox.union(l_)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ta),bl.copy(t.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(bl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Ml.geometry=this.geometry,Ml.material=this.material,Ml.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(i),t.ray.intersectsSphere(bl)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ta),a_.multiplyMatrices(i,ta),Ml.matrixWorld=a_,Ml.raycast(t,qh);for(let o=0,a=qh.length;o<a;o++){let l=qh[o];l.instanceId=r,l.object=this,e.push(l)}qh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gl(new Float32Array(n*this.count),n,this.count,$u,Gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},io=new Ws,xM=new lt(.5,.5),Yh=new B,br=class{constructor(t=new jn,e=new jn,i=new jn,n=new jn,r=new jn,o=new jn){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Un,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],h=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],S=r[13],y=r[14],b=r[15];if(n[0].setComponents(c-o,h-u,p-g,b-v).normalize(),n[1].setComponents(c+o,h+u,p+g,b+v).normalize(),n[2].setComponents(c+a,h+d,p+_,b+S).normalize(),n[3].setComponents(c-a,h-d,p-_,b-S).normalize(),i)n[4].setComponents(l,f,m,y).normalize(),n[5].setComponents(c-l,h-f,p-m,b-y).normalize();else if(n[4].setComponents(c-l,h-f,p-m,b-y).normalize(),e===Un)n[5].setComponents(c+l,h+f,p+m,b+y).normalize();else if(e===oa)n[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),io.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),io.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(io)}intersectsSprite(t){io.center.set(0,0,0);let e=xM.distanceTo(t.center);return io.radius=.7071067811865476+e,io.applyMatrix4(t.matrixWorld),this.intersectsSphere(io)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Yh.x=n.normal.x>0?t.max.x:t.min.x,Yh.y=n.normal.y>0?t.max.y:t.min.y,Yh.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Yh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},c_=new ye,_u=class s{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];c_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new br),i[n].setFromProjectionMatrix(c_,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new br),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Xs=class extends ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},h_=new ye,Lp=new Hl,Zh=new Ws,Jh=new B,$s=class extends Qe{constructor(t=new Fe,e=new Xs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zh.copy(i.boundingSphere),Zh.applyMatrix4(n),Zh.radius+=r,t.ray.intersectsSphere(Zh)===!1)return;h_.copy(n).invert(),Lp.copy(t.ray).applyMatrix4(h_);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=f,_=h;g<_;g++){let m=c.getX(g);Jh.fromBufferAttribute(d,m),u_(Jh,m,l,n,t,e,this)}}else{let f=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let g=f,_=h;g<_;g++)Jh.fromBufferAttribute(d,g),u_(Jh,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function u_(s,t,e,i,n,r,o){let a=Lp.distanceSqToPoint(s);if(a<e){let l=new B;Lp.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Wl=class extends ji{constructor(t=[],e=uo,i,n,r,o,a,l,c,u){super(t,e,i,n,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xl=class extends ji{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qs=class extends ji{constructor(t,e,i=ns,n,r,o,a=Mi,l=Mi,c,u=Gs,d=1){if(u!==Gs&&u!==Js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,n,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new la(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$l=class extends qs{constructor(t,e=ns,i=uo,n,r,o=Mi,a=Mi,l,c=Gs){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,n,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ql=class extends ji{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zn=class s extends Fe{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,h=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(d,2));function g(_,m,p,v,S,y,b,T,x,M,C){let A=y/x,D=b/M,N=y/2,H=b/2,L=T/2,z=x+1,G=M+1,k=0,et=0,X=new B;for(let P=0;P<G;P++){let K=P*D-H;for(let wt=0;wt<z;wt++){let kt=wt*A-N;X[_]=kt*v,X[m]=K*S,X[p]=L,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[p]=T>0?1:-1,u.push(X.x,X.y,X.z),d.push(wt/x),d.push(1-P/M),k+=1}}for(let P=0;P<M;P++)for(let K=0;K<x;K++){let wt=f+K+z*P,kt=f+K+z*(P+1),Y=f+(K+1)+z*(P+1),ft=f+(K+1)+z*P;l.push(wt,kt,ft),l.push(kt,Y,ft),et+=6}a.addGroup(h,et,C),h+=et,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ha=class s extends Fe{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let u=[],d=[],f=[],h=[],g=0,_=[],m=i/2,p=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Se(d,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(h,2));function v(){let y=new B,b=new B,T=0,x=(e-t)/i;for(let M=0;M<=r;M++){let C=[],A=M/r,D=A*(e-t)+t;for(let N=0;N<=n;N++){let H=N/n,L=H*l+a,z=Math.sin(L),G=Math.cos(L);b.x=D*z,b.y=-A*i+m,b.z=D*G,d.push(b.x,b.y,b.z),y.set(z,x,G).normalize(),f.push(y.x,y.y,y.z),h.push(H,1-A),C.push(g++)}_.push(C)}for(let M=0;M<n;M++)for(let C=0;C<r;C++){let A=_[C][M],D=_[C+1][M],N=_[C+1][M+1],H=_[C][M+1];(t>0||C!==0)&&(u.push(A,D,H),T+=3),(e>0||C!==r-1)&&(u.push(D,N,H),T+=3)}c.addGroup(p,T,0),p+=T}function S(y){let b=g,T=new lt,x=new B,M=0,C=y===!0?t:e,A=y===!0?1:-1;for(let N=1;N<=n;N++)d.push(0,m*A,0),f.push(0,A,0),h.push(.5,.5),g++;let D=g;for(let N=0;N<=n;N++){let L=N/n*l+a,z=Math.cos(L),G=Math.sin(L);x.x=C*G,x.y=m*A,x.z=C*z,d.push(x.x,x.y,x.z),f.push(0,A,0),T.x=z*.5+.5,T.y=G*.5*A+.5,h.push(T.x,T.y),g++}for(let N=0;N<n;N++){let H=b+N,L=D+N;y===!0?u.push(L,L+1,H):u.push(L+1,L,H),M+=3}c.addGroup(p,M,y===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xu=class s extends Fe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),u(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new B,y=new B,b=new B;for(let T=0;T<e.length;T+=3)h(e[T+0],S),h(e[T+1],y),h(e[T+2],b),l(S,y,b,v)}function l(v,S,y,b){let T=b+1,x=[];for(let M=0;M<=T;M++){x[M]=[];let C=v.clone().lerp(y,M/T),A=S.clone().lerp(y,M/T),D=T-M;for(let N=0;N<=D;N++)N===0&&M===T?x[M][N]=C:x[M][N]=C.clone().lerp(A,N/D)}for(let M=0;M<T;M++)for(let C=0;C<2*(T-M)-1;C++){let A=Math.floor(C/2);C%2===0?(f(x[M][A+1]),f(x[M+1][A]),f(x[M][A])):(f(x[M][A+1]),f(x[M+1][A+1]),f(x[M+1][A]))}}function c(v){let S=new B;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){let v=new B;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=m(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(y,1-b)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){let S=o[v+0],y=o[v+2],b=o[v+4],T=Math.max(S,y,b),x=Math.min(S,y,b);T>.9&&x<.1&&(S<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function h(v,S){let y=v*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function g(){let v=new B,S=new B,y=new B,b=new B,T=new lt,x=new lt,M=new lt;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),T.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),b.copy(v).add(S).add(y).divideScalar(3);let D=m(b);_(T,A+0,v,D),_(x,A+2,S,D),_(M,A+4,y,D)}}function _(v,S,y,b){b<0&&v.x===1&&(o[S]=v.x-1),y.x===0&&y.z===0&&(o[S]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let u=i[n],f=i[n+1]-u,h=(o-u)/f;return(n+h)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new lt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,n=[],r=[],o=[],a=new B,l=new ye;for(let h=0;h<=t;h++){let g=h/t;n[h]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(n[0].x),d=Math.abs(n[0].y),f=Math.abs(n[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(n[h-1],n[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(fe(n[h-1].dot(n[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(n[h],r[h])}if(e===!0){let h=Math.acos(fe(r[0].dot(r[t]),-1,1));h/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],h*g)),o[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ua=class extends Tn{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vu=class extends ua{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cm(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,n(o,a,f,h)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var f_=new B,d_=new B,Tp=new cm,wp=new cm,Ep=new cm,yu=class extends Tn{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new B){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=n[(a-1)%r]:(d_.subVectors(n[0],n[1]).add(n[0]),c=d_);let d=n[a%r],f=n[(a+1)%r];if(this.closed||a+2<r?u=n[(a+2)%r]:(f_.subVectors(n[r-1],n[r-2]).add(n[r-1]),u=f_),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Tp.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,_,m),wp.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,_,m),Ep.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Tp.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),wp.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Ep.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(Tp.calc(l),wp.calc(l),Ep.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new B().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function p_(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function vM(s,t){let e=1-s;return e*e*t}function yM(s,t){return 2*(1-s)*s*t}function SM(s,t){return s*s*t}function Cl(s,t,e,i){return vM(s,t)+yM(s,e)+SM(s,i)}function MM(s,t){let e=1-s;return e*e*e*t}function bM(s,t){let e=1-s;return 3*e*e*s*t}function TM(s,t){return 3*(1-s)*s*s*t}function wM(s,t){return s*s*s*t}function Rl(s,t,e,i,n){return MM(s,t)+bM(s,e)+TM(s,i)+wM(s,n)}var Yl=class extends Tn{constructor(t=new lt,e=new lt,i=new lt,n=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new lt){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Rl(t,n.x,r.x,o.x,a.x),Rl(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Su=class extends Tn{constructor(t=new B,e=new B,i=new B,n=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new B){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Rl(t,n.x,r.x,o.x,a.x),Rl(t,n.y,r.y,o.y,a.y),Rl(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zl=class extends Tn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mu=class extends Tn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jl=class extends Tn{constructor(t=new lt,e=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new lt){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Cl(t,n.x,r.x,o.x),Cl(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bu=class extends Tn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Cl(t,n.x,r.x,o.x),Cl(t,n.y,r.y,o.y),Cl(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kl=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],u=n[o>n.length-2?n.length-1:o+1],d=n[o>n.length-3?n.length-1:o+2];return i.set(p_(a,l.x,c.x,u.x,d.x),p_(a,l.y,c.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new lt().fromArray(n))}return this}},Dp=Object.freeze({__proto__:null,ArcCurve:vu,CatmullRomCurve3:yu,CubicBezierCurve:Yl,CubicBezierCurve3:Su,EllipseCurve:ua,LineCurve:Zl,LineCurve3:Mu,QuadraticBezierCurve:Jl,QuadraticBezierCurve3:bu,SplineCurve:Kl}),Tu=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dp[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Dp[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},so=class extends Tu{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Zl(this.currentPoint.clone(),new lt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Jl(this.currentPoint.clone(),new lt(t,e),new lt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){let a=new Yl(this.currentPoint.clone(),new lt(t,e),new lt(i,n),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Kl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,n,r,o,a,l),this}absellipse(t,e,i,n,r,o,a,l){let c=new ua(t,e,i,n,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},is=class extends so{constructor(t){super(t),this.uuid=Qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new so().fromJSON(n))}return this}};function EM(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=cx(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=IM(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let u=a,d=l;for(let f=e;f<n;f+=e){let h=s[f],g=s[f+1];h<a&&(a=h),g<l&&(l=g),h>u&&(u=h),g>d&&(d=g)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Ql(r,o,e,a,l,c,0),o}function cx(s,t,e,i,n){let r;if(n===GM(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=m_(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=m_(o/i|0,s[o],s[o+1],r);return r&&fa(r,r.next)&&(tc(r),r=r.next),r}function ro(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(fa(e,e.next)||Xe(e.prev,e,e.next)===0)){if(tc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ql(s,t,e,i,n,r,o){if(!s)return;!o&&r&&UM(s,i,n,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?CM(s,i,n,r):AM(s)){t.push(l.i,s.i,c.i),tc(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=RM(ro(s),t),Ql(s,t,e,i,n,r,2)):o===2&&PM(s,t,e,i,n,r):Ql(ro(s),t,e,i,n,r,1);break}}}function AM(s){let t=s.prev,e=s,i=s.next;if(Xe(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(n,r,o),d=Math.min(a,l,c),f=Math.max(n,r,o),h=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=d&&g.y<=h&&Tl(n,a,r,l,o,c,g.x,g.y)&&Xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function CM(s,t,e,i){let n=s.prev,r=s,o=s.next;if(Xe(n,r,o)>=0)return!1;let a=n.x,l=r.x,c=o.x,u=n.y,d=r.y,f=o.y,h=Math.min(a,l,c),g=Math.min(u,d,f),_=Math.max(a,l,c),m=Math.max(u,d,f),p=Np(h,g,t,e,i),v=Np(_,m,t,e,i),S=s.prevZ,y=s.nextZ;for(;S&&S.z>=p&&y&&y.z<=v;){if(S.x>=h&&S.x<=_&&S.y>=g&&S.y<=m&&S!==n&&S!==o&&Tl(a,u,l,d,c,f,S.x,S.y)&&Xe(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=h&&y.x<=_&&y.y>=g&&y.y<=m&&y!==n&&y!==o&&Tl(a,u,l,d,c,f,y.x,y.y)&&Xe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=p;){if(S.x>=h&&S.x<=_&&S.y>=g&&S.y<=m&&S!==n&&S!==o&&Tl(a,u,l,d,c,f,S.x,S.y)&&Xe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=h&&y.x<=_&&y.y>=g&&y.y<=m&&y!==n&&y!==o&&Tl(a,u,l,d,c,f,y.x,y.y)&&Xe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function RM(s,t){let e=s;do{let i=e.prev,n=e.next.next;!fa(i,n)&&ux(i,e,e.next,n)&&jl(i,n)&&jl(n,i)&&(t.push(i.i,e.i,n.i),tc(e),tc(e.next),e=s=n),e=e.next}while(e!==s);return ro(e)}function PM(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kM(o,a)){let l=fx(o,a);o=ro(o,o.next),l=ro(l,l.next),Ql(o,t,e,i,n,r,0),Ql(l,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function IM(s,t,e,i){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:s.length,c=cx(s,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(BM(c))}n.sort(LM);for(let r=0;r<n.length;r++)e=DM(n[r],e);return e}function LM(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function DM(s,t){let e=NM(s,t);if(!e)return t;let i=fx(e,s);return ro(i,i.next),ro(e,e.next)}function NM(s,t){let e=t,i=s.x,n=s.y,r=-1/0,o;if(fa(s,e))return e;do{if(fa(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let d=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&hx(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let d=Math.abs(n-e.y)/(i-e.x);jl(e,s)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&FM(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function FM(s,t){return Xe(s.prev,s,t.prev)<0&&Xe(t.next,s,s.next)<0}function UM(s,t,e,i){let n=s;do n.z===0&&(n.z=Np(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,OM(n)}function OM(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function Np(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function BM(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function hx(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function Tl(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&hx(s,t,e,i,n,r,o,a)}function kM(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!zM(s,t)&&(jl(s,t)&&jl(t,s)&&HM(s,t)&&(Xe(s.prev,s,t.prev)||Xe(s,t.prev,t))||fa(s,t)&&Xe(s.prev,s,s.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function fa(s,t){return s.x===t.x&&s.y===t.y}function ux(s,t,e,i){let n=Qh(Xe(s,t,e)),r=Qh(Xe(s,t,i)),o=Qh(Xe(e,i,s)),a=Qh(Xe(e,i,t));return!!(n!==r&&o!==a||n===0&&Kh(s,e,t)||r===0&&Kh(s,i,t)||o===0&&Kh(e,s,i)||a===0&&Kh(e,t,i))}function Kh(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Qh(s){return s>0?1:s<0?-1:0}function zM(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ux(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function jl(s,t){return Xe(s.prev,s,s.next)<0?Xe(s,t,s.next)>=0&&Xe(s,s.prev,t)>=0:Xe(s,t,s.prev)<0||Xe(s,s.next,t)<0}function HM(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function fx(s,t){let e=Fp(s.i,s.x,s.y),i=Fp(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function m_(s,t,e,i){let n=Fp(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function tc(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Fp(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function GM(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}var Up=class{static triangulate(t,e,i=2){return EM(t,e,i)}},_s=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];g_(t),__(i,t);let o=t.length;e.forEach(g_);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,__(i,e[l]);let a=Up.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function g_(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function __(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var oo=class s extends Fe{constructor(t=new is([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Se(n,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:h-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:VM,S,y=!1,b,T,x,M;if(p){S=p.getSpacedPoints(u),y=!0,f=!1;let Q=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(u,Q),T=new B,x=new B,M=new B}f||(m=0,h=0,g=0,_=0);let C=a.extractPoints(c),A=C.shape,D=C.holes;if(!_s.isClockWise(A)){A=A.reverse();for(let Q=0,ht=D.length;Q<ht;Q++){let dt=D[Q];_s.isClockWise(dt)&&(D[Q]=dt.reverse())}}function H(Q){let dt=10000000000000001e-36,I=Q[0];for(let tt=1;tt<=Q.length;tt++){let Ut=tt%Q.length,ct=Q[Ut],Rt=ct.x-I.x,Ot=ct.y-I.y,$t=Rt*Rt+Ot*Ot,U=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(I.x),Math.abs(I.y)),re=dt*U*U;if($t<=re){Q.splice(Ut,1),tt--;continue}I=ct}}H(A),D.forEach(H);let L=D.length,z=A;for(let Q=0;Q<L;Q++){let ht=D[Q];A=A.concat(ht)}function G(Q,ht,dt){return ht||te("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ht,dt)}let k=A.length;function et(Q,ht,dt){let I,tt,Ut,ct=Q.x-ht.x,Rt=Q.y-ht.y,Ot=dt.x-Q.x,$t=dt.y-Q.y,U=ct*ct+Rt*Rt,re=ct*$t-Rt*Ot;if(Math.abs(re)>Number.EPSILON){let jt=Math.sqrt(U),Jt=Math.sqrt(Ot*Ot+$t*$t),at=ht.x-Rt/jt,me=ht.y+ct/jt,zt=dt.x-$t/Jt,Kt=dt.y+Ot/Jt,R=((zt-at)*$t-(Kt-me)*Ot)/(ct*$t-Rt*Ot);I=at+ct*R-Q.x,tt=me+Rt*R-Q.y;let w=I*I+tt*tt;if(w<=2)return new lt(I,tt);Ut=Math.sqrt(w/2)}else{let jt=!1;ct>Number.EPSILON?Ot>Number.EPSILON&&(jt=!0):ct<-Number.EPSILON?Ot<-Number.EPSILON&&(jt=!0):Math.sign(Rt)===Math.sign($t)&&(jt=!0),jt?(I=-Rt,tt=ct,Ut=Math.sqrt(U)):(I=ct,tt=Rt,Ut=Math.sqrt(U/2))}return new lt(I/Ut,tt/Ut)}let X=[];for(let Q=0,ht=z.length,dt=ht-1,I=Q+1;Q<ht;Q++,dt++,I++)dt===ht&&(dt=0),I===ht&&(I=0),X[Q]=et(z[Q],z[dt],z[I]);let P=[],K,wt=X.concat();for(let Q=0,ht=L;Q<ht;Q++){let dt=D[Q];K=[];for(let I=0,tt=dt.length,Ut=tt-1,ct=I+1;I<tt;I++,Ut++,ct++)Ut===tt&&(Ut=0),ct===tt&&(ct=0),K[I]=et(dt[I],dt[Ut],dt[ct]);P.push(K),wt=wt.concat(K)}let kt;if(m===0)kt=_s.triangulateShape(z,D);else{let Q=[],ht=[];for(let dt=0;dt<m;dt++){let I=dt/m,tt=h*Math.cos(I*Math.PI/2),Ut=g*Math.sin(I*Math.PI/2)+_;for(let ct=0,Rt=z.length;ct<Rt;ct++){let Ot=G(z[ct],X[ct],Ut);Pt(Ot.x,Ot.y,-tt),I===0&&Q.push(Ot)}for(let ct=0,Rt=L;ct<Rt;ct++){let Ot=D[ct];K=P[ct];let $t=[];for(let U=0,re=Ot.length;U<re;U++){let jt=G(Ot[U],K[U],Ut);Pt(jt.x,jt.y,-tt),I===0&&$t.push(jt)}I===0&&ht.push($t)}}kt=_s.triangulateShape(Q,ht)}let Y=kt.length,ft=g+_;for(let Q=0;Q<k;Q++){let ht=f?G(A[Q],wt[Q],ft):A[Q];y?(x.copy(b.normals[0]).multiplyScalar(ht.x),T.copy(b.binormals[0]).multiplyScalar(ht.y),M.copy(S[0]).add(x).add(T),Pt(M.x,M.y,M.z)):Pt(ht.x,ht.y,0)}for(let Q=1;Q<=u;Q++)for(let ht=0;ht<k;ht++){let dt=f?G(A[ht],wt[ht],ft):A[ht];y?(x.copy(b.normals[Q]).multiplyScalar(dt.x),T.copy(b.binormals[Q]).multiplyScalar(dt.y),M.copy(S[Q]).add(x).add(T),Pt(M.x,M.y,M.z)):Pt(dt.x,dt.y,d/u*Q)}for(let Q=m-1;Q>=0;Q--){let ht=Q/m,dt=h*Math.cos(ht*Math.PI/2),I=g*Math.sin(ht*Math.PI/2)+_;for(let tt=0,Ut=z.length;tt<Ut;tt++){let ct=G(z[tt],X[tt],I);Pt(ct.x,ct.y,d+dt)}for(let tt=0,Ut=D.length;tt<Ut;tt++){let ct=D[tt];K=P[tt];for(let Rt=0,Ot=ct.length;Rt<Ot;Rt++){let $t=G(ct[Rt],K[Rt],I);y?Pt($t.x,$t.y+S[u-1].y,S[u-1].x+dt):Pt($t.x,$t.y,d+dt)}}}vt(),At();function vt(){let Q=n.length/3;if(f){let ht=0,dt=k*ht;for(let I=0;I<Y;I++){let tt=kt[I];pe(tt[2]+dt,tt[1]+dt,tt[0]+dt)}ht=u+m*2,dt=k*ht;for(let I=0;I<Y;I++){let tt=kt[I];pe(tt[0]+dt,tt[1]+dt,tt[2]+dt)}}else{for(let ht=0;ht<Y;ht++){let dt=kt[ht];pe(dt[2],dt[1],dt[0])}for(let ht=0;ht<Y;ht++){let dt=kt[ht];pe(dt[0]+k*u,dt[1]+k*u,dt[2]+k*u)}}i.addGroup(Q,n.length/3-Q,0)}function At(){let Q=n.length/3,ht=0;_t(z,ht),ht+=z.length;for(let dt=0,I=D.length;dt<I;dt++){let tt=D[dt];_t(tt,ht),ht+=tt.length}i.addGroup(Q,n.length/3-Q,1)}function _t(Q,ht){let dt=Q.length;for(;--dt>=0;){let I=dt,tt=dt-1;tt<0&&(tt=Q.length-1);for(let Ut=0,ct=u+m*2;Ut<ct;Ut++){let Rt=k*Ut,Ot=k*(Ut+1),$t=ht+I+Rt,U=ht+tt+Rt,re=ht+tt+Ot,jt=ht+I+Ot;Ft($t,U,re,jt)}}}function Pt(Q,ht,dt){l.push(Q),l.push(ht),l.push(dt)}function pe(Q,ht,dt){Yt(Q),Yt(ht),Yt(dt);let I=n.length/3,tt=v.generateTopUV(i,n,I-3,I-2,I-1);It(tt[0]),It(tt[1]),It(tt[2])}function Ft(Q,ht,dt,I){Yt(Q),Yt(ht),Yt(I),Yt(ht),Yt(dt),Yt(I);let tt=n.length/3,Ut=v.generateSideWallUV(i,n,tt-6,tt-3,tt-2,tt-1);It(Ut[0]),It(Ut[1]),It(Ut[3]),It(Ut[1]),It(Ut[2]),It(Ut[3])}function Yt(Q){n.push(l[Q*3+0]),n.push(l[Q*3+1]),n.push(l[Q*3+2])}function It(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return WM(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Dp[n.type]().fromJSON(n)),new s(i,t.options)}},VM={generateTopUV:function(s,t,e,i,n){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],u=t[n*3+1];return[new lt(r,o),new lt(a,l),new lt(c,u)]},generateSideWallUV:function(s,t,e,i,n,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],d=t[i*3+2],f=t[n*3],h=t[n*3+1],g=t[n*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new lt(o,1-l),new lt(c,1-d),new lt(f,1-g),new lt(_,1-p)]:[new lt(a,1-l),new lt(u,1-d),new lt(h,1-g),new lt(m,1-p)]}};function WM(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ec=class s extends xu{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},da=class s extends Fe{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=fe(n,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,d=new B,f=new lt,h=new B,g=new B,_=new B,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,h.x=p*1,h.y=-m,h.z=p*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(g)}for(let v=0;v<=e;v++){let S=i+v*u*n,y=Math.sin(S),b=Math.cos(S);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*y,d.y=t[T].y,d.z=t[T].x*b,o.push(d.x,d.y,d.z),f.x=v/e,f.y=T/(t.length-1),a.push(f.x,f.y);let x=l[3*T+0]*y,M=l[3*T+1],C=l[3*T+0]*b;c.push(x,M,C)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let y=S+v*t.length,b=y,T=y+t.length,x=y+t.length+1,M=y+1;r.push(b,T,M),r.push(x,M,T)}this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("uv",new Se(a,2)),this.setAttribute("normal",new Se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Hn=class s extends Fe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,u=l+1,d=t/a,f=e/l,h=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let S=0;S<c;S++){let y=S*d-r;g.push(y,-v,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let S=v+c*p,y=v+c*(p+1),b=v+1+c*(p+1),T=v+1+c*p;h.push(S,y,T),h.push(y,b,T)}this.setIndex(h),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ic=class s extends Fe{constructor(t=new is([new lt(0,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Se(n,3)),this.setAttribute("normal",new Se(r,3)),this.setAttribute("uv",new Se(o,2));function c(u){let d=n.length/3,f=u.extractPoints(e),h=f.shape,g=f.holes;_s.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];_s.isClockWise(v)===!0&&(g[m]=v.reverse())}let _=_s.triangulateShape(h,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];h=h.concat(v)}for(let m=0,p=h.length;m<p;m++){let v=h[m];n.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=_.length;m<p;m++){let v=_[m],S=v[0]+d,y=v[1]+d,b=v[2]+d;i.push(S,y,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return XM(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let o=e[t.shapes[n]];i.push(o)}return new s(i,t.curveSegments)}};function XM(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}var pa=class s extends Fe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new B,f=new B,h=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let v=[],S=p/i,y=o+S*a,b=t*Math.cos(y),T=Math.sqrt(t*t-b*b),x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let C=M/e,A=n+C*r;d.x=-T*Math.cos(A),d.y=b,d.z=T*Math.sin(A),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(C+x,1-S),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let S=u[p][v+1],y=u[p][v],b=u[p+1][v],T=u[p+1][v+1];(p!==0||o>0)&&h.push(S,y,T),(p!==i-1||l<Math.PI)&&h.push(y,b,T)}this.setIndex(h),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ma=class s extends Fe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],u=[],d=[],f=new B,h=new B,g=new B;for(let _=0;_<=i;_++){let m=o+_/i*a;for(let p=0;p<=n;p++){let v=p/n*r;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),c.push(h.x,h.y,h.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),g.subVectors(h,f).normalize(),u.push(g.x,g.y,g.z),d.push(p/n),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=n;m++){let p=(n+1)*_+m-1,v=(n+1)*(_-1)+m-1,S=(n+1)*(_-1)+m,y=(n+1)*_+m;l.push(p,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function po(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(x_(n))n.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(x_(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Hi(s){let t={};for(let e=0;e<s.length;e++){let i=po(s[e]);for(let n in i)t[n]=i[n]}return t}function x_(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function $M(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function hm(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var js={clone:po,merge:Hi},qM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,YM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qM,this.fragmentShader=YM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=po(t.uniforms),this.uniformsGroups=$M(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Zt().setHex(n.value);break;case"v2":this.uniforms[i].value=new lt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new B().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ke().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ye().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ga=class extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ai=class extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var nc=class extends ts{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=ku,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wu=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Z_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Eu=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ea(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function jh(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Tr=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Au=class extends Tr{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rp,endingEnd:Rp}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pp:r=t,a=2*e-i;break;case Ip:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pp:o=t,l=2*i-e;break;case Ip:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,g=(i-e)/(n-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,S=(-1-h)*m+(1.5+h)*_+.5*g,y=h*m-h*_;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+v*o[c+b]+S*o[l+b]+y*o[d+b];return r}},Cu=class extends Tr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(n-e),d=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*u;return r}},Ru=class extends Tr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Pu=class extends Tr{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-e)/(n-e),_=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*g;return r}let f=a*2,h=t-1;for(let g=0;g!==a;++g){let _=o[c+g],m=o[l+g],p=h*f+g*2,v=d[p],S=d[p+1],y=t*f+g*2,b=u[y],T=u[y+1],x=JM(i,e,v,b,n);r[g]=dx(x,_,S,T,m)}return r}};function dx(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function ZM(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function JM(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=dx(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=ZM(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var wn=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ea(e,this.TimeBufferType),this.values=ea(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ea(t.times,Array),values:ea(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),jh(t.settings)&&(i.settings={inTangents:ea(t.settings.inTangents,Array),outTangents:ea(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ru(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Au(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pl:e=this.InterpolantFactoryMethodDiscrete;break;case fu:e=this.InterpolantFactoryMethodLinear;break;case iu:e=this.InterpolantFactoryMethodSmooth;break;case Cp:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pl;case this.InterpolantFactoryMethodLinear:return fu;case this.InterpolantFactoryMethodSmooth:return iu;case this.InterpolantFactoryMethodBezier:return Cp}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;jh(this.settings)&&(v_(this.settings.inTangents,t),v_(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;jh(this.settings)&&(y_(this.settings.inTangents,t),y_(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&BS(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===iu,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(n)l=!0;else{let d=a*i,f=d-i,h=d+i;for(let g=0;g!==i;++g){let _=e[d+g];if(_!==e[f+g]||_!==e[h+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,f=o*i;for(let h=0;h!==i;++h)e[f+h]=e[d+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,jh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function v_(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function y_(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=fu;var wr=class extends wn{constructor(t,e,i){super(t,e,i)}};wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Pl;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Iu=class extends wn{constructor(t,e,i,n){super(t,e,i,n)}};Iu.prototype.ValueTypeName="color";var Lu=class extends wn{constructor(t,e,i,n){super(t,e,i,n)}};Lu.prototype.ValueTypeName="number";var Du=class extends Tr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let u=c+a;c!==u;c+=4)On.slerpFlat(r,0,o,c-a,o,c,l);return r}},sc=class extends wn{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Du(this.times,this.values,this.getValueSize(),t)}};sc.prototype.ValueTypeName="quaternion";sc.prototype.InterpolantFactoryMethodSmooth=void 0;var Er=class extends wn{constructor(t,e,i){super(t,e,i)}};Er.prototype.ValueTypeName="string";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=Pl;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;var Nu=class extends wn{constructor(t,e,i,n){super(t,e,i,n)}};Nu.prototype.ValueTypeName="vector";var Fu=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&n.onStart!==void 0&&n.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,n.onProgress!==void 0&&n.onProgress(u,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],g=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},px=new Fu,Uu=class{constructor(t){this.manager=t!==void 0?t:px,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Uu.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},_a=class extends ao{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ap=new ye,S_=new B,M_=new B,xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;S_.setFromMatrixPosition(t.matrixWorld),e.position.copy(S_),M_.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(M_),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Ap.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ap,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===oa||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ap)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tu=new B,eu=new On,ps=new B,rc=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tu,eu,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tu,eu,ps.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(tu,eu,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tu,eu,ps.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sr=new B,b_=new lt,T_=new lt,pi=class extends rc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=no*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return no*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Sr.x,Sr.y).multiplyScalar(-t/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sr.x,Sr.y).multiplyScalar(-t/Sr.z)}getViewSize(t,e){return this.getViewBounds(t,b_,T_),e.subVectors(T_,b_)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(El*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Op=class extends xa{constructor(){super(new pi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=no*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},oc=class extends ao{constructor(t,e,i=0,n=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.distance=i,this.angle=n,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Op}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Bp=class extends xa{constructor(){super(new pi(90,1,.5,500)),this.isPointLightShadow=!0}},Ar=class extends ao{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Bp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},lo=class extends rc{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kp=class extends xa{constructor(){super(new lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ac=class extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new kp}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ia=-90,na=1,va=class extends Qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new pi(ia,na,t,e);n.layers=this.layers,this.add(n);let r=new pi(ia,na,t,e);r.layers=this.layers,this.add(r);let o=new pi(ia,na,t,e);o.layers=this.layers,this.add(o);let a=new pi(ia,na,t,e);a.layers=this.layers,this.add(a);let l=new pi(ia,na,t,e);l.layers=this.layers,this.add(l);let c=new pi(ia,na,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Un)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ou=class extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},lc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=KM.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function KM(){this._document.hidden===!1&&this.reset()}var um="\\[\\]\\.:\\/",QM=new RegExp("["+um+"]","g"),fm="[^"+um+"]",jM="[^"+um.replace("\\.","")+"]",t1=/((?:WC+[\/:])*)/.source.replace("WC",fm),e1=/(WCOD+)?/.source.replace("WCOD",jM),i1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fm),n1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fm),s1=new RegExp("^"+t1+e1+i1+n1+"$"),r1=["material","materials","bones","map"],zp=class{constructor(t,e,i){let n=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(QM,"")}static parseTrackName(t){let e=s1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);r1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=zp;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FA=new Float32Array(1);var cc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Qt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var xm=class xm{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};xm.prototype.isMatrix2=!0;var Hp=xm;function dm(s,t,e,i){let n=o1(i);switch(e){case Qp:return s*t;case $u:return s*t/n.components*n.byteLength;case qu:return s*t/n.components*n.byteLength;case Rr:return s*t*2/n.components*n.byteLength;case Yu:return s*t*2/n.components*n.byteLength;case jp:return s*t*3/n.components*n.byteLength;case ss:return s*t*4/n.components*n.byteLength;case Zu:return s*t*4/n.components*n.byteLength;case xc:case vc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yc:case Sc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ku:case ju:return Math.max(s,16)*Math.max(t,8)/4;case Ju:case Qu:return Math.max(s,8)*Math.max(t,8)/2;case tf:case ef:case sf:case rf:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case nf:case Mc:case of:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case af:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case lf:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case cf:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case hf:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case uf:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ff:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case df:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case pf:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case mf:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case gf:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case _f:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case xf:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case vf:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case yf:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Sf:case Mf:case bf:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Tf:case wf:return Math.ceil(s/4)*Math.ceil(t/4)*8;case bc:case Ef:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o1(s){switch(s){case un:case Yp:return{byteLength:1,components:1};case ba:case Zp:case Ci:return{byteLength:2,components:1};case Wu:case Xu:return{byteLength:2,components:4};case ns:case Vu:case Gn:return{byteLength:4,components:1};case Jp:case Kp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ux(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function l1(s){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=s.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)h=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=s.SHORT;else if(c instanceof Uint32Array)h=s.UNSIGNED_INT;else if(c instanceof Int32Array)h=s.INT;else if(c instanceof Int8Array)h=s.BYTE;else if(c instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,u);else{d.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<d.length;h++){let g=d[f],_=d[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let h=0,g=d.length;h<g;h++){let _=d[h];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var c1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h1=`#ifdef USE_ALPHAHASH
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
#endif`,u1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m1=`#ifdef USE_AOMAP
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
#endif`,g1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_1=`#ifdef USE_BATCHING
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
#endif`,x1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M1=`#ifdef USE_IRIDESCENCE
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
#endif`,b1=`#ifdef USE_BUMPMAP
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
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,L1=`#define PI 3.141592653589793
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
} // validated`,D1=`vec3 transformedNormal = objectNormal;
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
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B1="gl_FragColor = linearToOutputTexel( gl_FragColor );",k1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z1=`#ifdef USE_GRADIENTMAP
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
}`,J1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tb=`#ifdef USE_ENVMAP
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
#endif`,eb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rb=`PhysicalMaterial material;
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
#endif`,ob=`uniform sampler2D dfgLUT;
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
}`,ab=`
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
#endif`,lb=`#if defined( RE_IndirectDiffuse )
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
#endif`,cb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ub=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,db=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_b=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xb=`#if defined( USE_POINTS_UV )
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
#endif`,vb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mb=`#if defined( USE_MORPHCOLORS )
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
#endif`,bb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tb=`#ifdef USE_MORPHTARGETS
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
#endif`,wb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ab=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ib=`#ifdef USE_NORMALMAP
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
#endif`,Lb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Db=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ub=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ob=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$b=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qb=`float getShadowMask() {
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
}`,Yb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zb=`#ifdef USE_SKINNING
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
#endif`,Jb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kb=`#ifdef USE_SKINNING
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
#endif`,Qb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iT=`#ifdef USE_TRANSMISSION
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
#endif`,nT=`#ifdef USE_TRANSMISSION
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
#endif`,sT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cT=`uniform sampler2D t2D;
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
}`,hT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uT=`uniform float backgroundBlurriness;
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
}`,fT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pT=`#include <common>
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
}`,mT=`#if DEPTH_PACKING == 3200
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
}`,gT=`#define DISTANCE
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
}`,_T=`#define DISTANCE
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
}`,xT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yT=`uniform float scale;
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
}`,ST=`uniform vec3 diffuse;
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
}`,MT=`#include <common>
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
}`,bT=`uniform vec3 diffuse;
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
}`,TT=`#define LAMBERT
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
}`,wT=`#define LAMBERT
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
}`,ET=`#define MATCAP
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
}`,AT=`#define MATCAP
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
}`,CT=`#define NORMAL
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
}`,RT=`#define NORMAL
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
}`,PT=`#define PHONG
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
}`,IT=`#define PHONG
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
}`,LT=`#define STANDARD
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
}`,DT=`#define STANDARD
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
}`,NT=`#define TOON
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
}`,FT=`#define TOON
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
}`,UT=`uniform float size;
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
}`,OT=`uniform vec3 diffuse;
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
}`,BT=`#include <common>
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
}`,kT=`uniform vec3 color;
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
}`,zT=`uniform float rotation;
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
}`,HT=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:c1,alphahash_pars_fragment:h1,alphamap_fragment:u1,alphamap_pars_fragment:f1,alphatest_fragment:d1,alphatest_pars_fragment:p1,aomap_fragment:m1,aomap_pars_fragment:g1,batching_pars_vertex:_1,batching_vertex:x1,begin_vertex:v1,beginnormal_vertex:y1,bsdfs:S1,iridescence_fragment:M1,bumpmap_pars_fragment:b1,clipping_planes_fragment:T1,clipping_planes_pars_fragment:w1,clipping_planes_pars_vertex:E1,clipping_planes_vertex:A1,color_fragment:C1,color_pars_fragment:R1,color_pars_vertex:P1,color_vertex:I1,common:L1,defaultnormal_vertex:D1,displacementmap_pars_vertex:N1,displacementmap_vertex:F1,emissivemap_fragment:U1,emissivemap_pars_fragment:O1,colorspace_fragment:B1,colorspace_pars_fragment:k1,envmap_fragment:z1,envmap_common_pars_fragment:H1,envmap_pars_fragment:G1,envmap_pars_vertex:V1,envmap_physical_pars_fragment:tb,envmap_vertex:W1,fog_vertex:X1,fog_pars_vertex:$1,fog_fragment:q1,fog_pars_fragment:Y1,gradientmap_pars_fragment:Z1,lightmap_pars_fragment:J1,lights_lambert_fragment:K1,lights_lambert_pars_fragment:Q1,lights_pars_begin:j1,lights_toon_fragment:eb,lights_toon_pars_fragment:ib,lights_phong_fragment:nb,lights_phong_pars_fragment:sb,lights_physical_fragment:rb,lights_physical_pars_fragment:ob,lights_fragment_begin:ab,lights_fragment_maps:lb,lights_fragment_end:cb,lightprobes_pars_fragment:hb,logdepthbuf_fragment:ub,logdepthbuf_pars_fragment:fb,logdepthbuf_pars_vertex:db,logdepthbuf_vertex:pb,map_fragment:mb,map_pars_fragment:gb,map_particle_fragment:_b,map_particle_pars_fragment:xb,metalnessmap_fragment:vb,metalnessmap_pars_fragment:yb,morphinstance_vertex:Sb,morphcolor_vertex:Mb,morphnormal_vertex:bb,morphtarget_pars_vertex:Tb,morphtarget_vertex:wb,normal_fragment_begin:Eb,normal_fragment_maps:Ab,normal_pars_fragment:Cb,normal_pars_vertex:Rb,normal_vertex:Pb,normalmap_pars_fragment:Ib,clearcoat_normal_fragment_begin:Lb,clearcoat_normal_fragment_maps:Db,clearcoat_pars_fragment:Nb,iridescence_pars_fragment:Fb,opaque_fragment:Ub,packing:Ob,premultiplied_alpha_fragment:Bb,project_vertex:kb,dithering_fragment:zb,dithering_pars_fragment:Hb,roughnessmap_fragment:Gb,roughnessmap_pars_fragment:Vb,shadowmap_pars_fragment:Wb,shadowmap_pars_vertex:Xb,shadowmap_vertex:$b,shadowmask_pars_fragment:qb,skinbase_vertex:Yb,skinning_pars_vertex:Zb,skinning_vertex:Jb,skinnormal_vertex:Kb,specularmap_fragment:Qb,specularmap_pars_fragment:jb,tonemapping_fragment:tT,tonemapping_pars_fragment:eT,transmission_fragment:iT,transmission_pars_fragment:nT,uv_pars_fragment:sT,uv_pars_vertex:rT,uv_vertex:oT,worldpos_vertex:aT,background_vert:lT,background_frag:cT,backgroundCube_vert:hT,backgroundCube_frag:uT,cube_vert:fT,cube_frag:dT,depth_vert:pT,depth_frag:mT,distance_vert:gT,distance_frag:_T,equirect_vert:xT,equirect_frag:vT,linedashed_vert:yT,linedashed_frag:ST,meshbasic_vert:MT,meshbasic_frag:bT,meshlambert_vert:TT,meshlambert_frag:wT,meshmatcap_vert:ET,meshmatcap_frag:AT,meshnormal_vert:CT,meshnormal_frag:RT,meshphong_vert:PT,meshphong_frag:IT,meshphysical_vert:LT,meshphysical_frag:DT,meshtoon_vert:NT,meshtoon_frag:FT,points_vert:UT,points_frag:OT,shadow_vert:BT,shadow_frag:kT,sprite_vert:zT,sprite_frag:HT},Lt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},bs={basic:{uniforms:Hi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Hi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Hi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Hi([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Hi([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Hi([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Hi([Lt.points,Lt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Hi([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Hi([Lt.common,Lt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Hi([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Hi([Lt.sprite,Lt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Hi([Lt.common,Lt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Hi([Lt.lights,Lt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};bs.physical={uniforms:Hi([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Cf={r:0,b:0,g:0},GT=new ye,Ox=new ie;Ox.set(-1,0,0,0,1,0,0,0,1);function VT(s,t,e,i,n,r){let o=new Zt(0),a=n===!0?0:1,l,c,u=null,d=0,f=null;function h(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let y=v.backgroundBlurriness>0;S=t.get(S,y)}return S}function g(v){let S=!1,y=h(v);y===null?m(o,a):y&&y.isColor&&(m(y,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(v,S){let y=h(S);y&&y.isCubeTexture?(c===void 0&&(c=new le(new zn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:po(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(GT.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ox),c.material.toneMapped=de.getTransfer(y.colorSpace)!==be,(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new le(new Hn(2,2),new $e({name:"BackgroundMaterial",uniforms:po(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:Cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=de.getTransfer(y.colorSpace)!==be,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(Cf,hm(s)),e.buffers.color.setClear(Cf.r,Cf.g,Cf.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:g,addToRenderList:_,dispose:p}}function WT(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(D,N,H,L,z){let G=!1,k=d(D,L,H,N);r!==k&&(r=k,c(r.object)),G=h(D,L,H,z),G&&g(D,L,H,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(D,N,H,L),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function u(D){return s.deleteVertexArray(D)}function d(D,N,H,L){let z=L.wireframe===!0,G=i[N.id];G===void 0&&(G={},i[N.id]=G);let k=D.isInstancedMesh===!0?D.id:0,et=G[k];et===void 0&&(et={},G[k]=et);let X=et[H.id];X===void 0&&(X={},et[H.id]=X);let P=X[z];return P===void 0&&(P=f(l()),X[z]=P),P}function f(D){let N=[],H=[],L=[];for(let z=0;z<e;z++)N[z]=0,H[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:L,object:D,attributes:{},index:null}}function h(D,N,H,L){let z=r.attributes,G=N.attributes,k=0,et=H.getAttributes();for(let X in et)if(et[X].location>=0){let K=z[X],wt=G[X];if(wt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(wt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(wt=D.instanceColor)),K===void 0||K.attribute!==wt||wt&&K.data!==wt.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function g(D,N,H,L){let z={},G=N.attributes,k=0,et=H.getAttributes();for(let X in et)if(et[X].location>=0){let K=G[X];K===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(K=D.instanceColor));let wt={};wt.attribute=K,K&&K.data&&(wt.data=K.data),z[X]=wt,k++}r.attributes=z,r.attributesNum=k,r.index=L}function _(){let D=r.newAttributes;for(let N=0,H=D.length;N<H;N++)D[N]=0}function m(D){p(D,0)}function p(D,N){let H=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;H[D]=1,L[D]===0&&(s.enableVertexAttribArray(D),L[D]=1),z[D]!==N&&(s.vertexAttribDivisor(D,N),z[D]=N)}function v(){let D=r.newAttributes,N=r.enabledAttributes;for(let H=0,L=N.length;H<L;H++)N[H]!==D[H]&&(s.disableVertexAttribArray(H),N[H]=0)}function S(D,N,H,L,z,G,k){k===!0?s.vertexAttribIPointer(D,N,H,z,G):s.vertexAttribPointer(D,N,H,L,z,G)}function y(D,N,H,L){_();let z=L.attributes,G=H.getAttributes(),k=N.defaultAttributeValues;for(let et in G){let X=G[et];if(X.location>=0){let P=z[et];if(P===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(P=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(P=D.instanceColor)),P!==void 0){let K=P.normalized,wt=P.itemSize,kt=t.get(P);if(kt===void 0)continue;let Y=kt.buffer,ft=kt.type,vt=kt.bytesPerElement,At=ft===s.INT||ft===s.UNSIGNED_INT||P.gpuType===Vu;if(P.isInterleavedBufferAttribute){let _t=P.data,Pt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,pe=P.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Ft=0;Ft<X.locationSize;Ft++)p(X.location+Ft,_t.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ft=0;Ft<X.locationSize;Ft++)m(X.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Ft=0;Ft<X.locationSize;Ft++)S(X.location+Ft,wt/X.locationSize,ft,K,Pt*vt,(pe+wt/X.locationSize*Ft)*vt,At)}else{if(P.isInstancedBufferAttribute){for(let _t=0;_t<X.locationSize;_t++)p(X.location+_t,P.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let _t=0;_t<X.locationSize;_t++)m(X.location+_t);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let _t=0;_t<X.locationSize;_t++)S(X.location+_t,wt/X.locationSize,ft,K,wt*vt,wt/X.locationSize*_t*vt,At)}}else if(k!==void 0){let K=k[et];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(X.location,K);break;case 3:s.vertexAttrib3fv(X.location,K);break;case 4:s.vertexAttrib4fv(X.location,K);break;default:s.vertexAttrib1fv(X.location,K)}}}}v()}function b(){C();for(let D in i){let N=i[D];for(let H in N){let L=N[H];for(let z in L){let G=L[z];for(let k in G)u(G[k].object),delete G[k];delete L[z]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let H in N){let L=N[H];for(let z in L){let G=L[z];for(let k in G)u(G[k].object),delete G[k];delete L[z]}}delete i[D.id]}function x(D){for(let N in i){let H=i[N];for(let L in H){let z=H[L];if(z[D.id]===void 0)continue;let G=z[D.id];for(let k in G)u(G[k].object),delete G[k];delete z[D.id]}}}function M(D){for(let N in i){let H=i[N],L=D.isInstancedMesh===!0?D.id:0,z=H[L];if(z!==void 0){for(let G in z){let k=z[G];for(let et in k)u(k[et].object),delete k[et];delete z[G]}delete H[L],Object.keys(H).length===0&&delete i[N]}}}function C(){A(),o=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function XT(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function $T(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(x){return!(x!==ss&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==un&&x!==Gn&&!M&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Qt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:b,samples:T}}function qT(s){let t=this,e=null,i=0,n=!1,r=!1,o=new jn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||n;return n=f,i=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!n||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:i,S=v*4,y=p.clippingState||null;l.value=y,y=u(g,f,S,h);for(let b=0;b!==S;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,h,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=h+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=h;S!==_;++S,y+=4)o.copy(d[S]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Cc=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Wl(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new zn(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:po(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ai,blending:Ys});r.uniforms.tEquirect.value=e;let o=new le(n,r),a=e.minFilter;return e.minFilter===Zs&&(e.minFilter=Qi),new va(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},mx=256,YT=3,ZT=20,Bx=256,kx=16,JT=3,KT=new B,QT=new Zt,wa=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new va(1,10,null),this._boxMesh=new le(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=KT}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(QT));let m=new va(i,n,u);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=g,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_x(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mx,om(t))}_fromTexture(t,e){t.mapping===uo||t.mapping===Ma?this._setSize(t.image.length===0?mx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=gx(t,!1,!1),i=Math.log2(t)-YT;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=gx(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===uo||t.mapping===Ma?(this._cubemapMaterial===null&&(this._cubemapMaterial=xx()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_x()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jT(),this._integrationMaterial=tw());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kx);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-JT)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Bx*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ew());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function gx(s,t,e){return new Cc(s,{minFilter:Zs,generateMipmaps:t,type:Ci,colorSpace:Il,depthBuffer:e})}function Rc(s,t,e){return new $e({name:s,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Ai,blending:Ys,depthTest:!1,depthWrite:!1})}function jT(){return Rc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bx}u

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
	`)}function tw(){return Rc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kx}},`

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
	`)}function ew(){return Rc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ZT}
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
	`)}function _x(){return Rc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xx(){return Rc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iw(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,h=!1){return f==null?null:h?o(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===zu||h===Hu)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new Cc(g.height);return _.fromEquirectangularTexture(s,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,g=h===zu||h===Hu,_=h===uo||h===Ma;if(g||_){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new wa(s)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new wa(s)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,h){return h===zu?f.mapping=uo:h===Hu&&(f.mapping=Ma),f}function l(f){let h=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&h++;return h===g}function c(f){let h=f.target;h.removeEventListener("dispose",c);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function nw(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&wl("WebGLRenderer: "+i+" extension not supported."),n}}}function sw(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(g=>delete n[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete n[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return n[_.id]!==void 0||(_.addEventListener("dispose",a),n[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(g){let _=g.attributes;for(let m in _)t.update(_[m],s.ARRAY_BUFFER)}function d(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?kl:Bl,y=new S(Math.ceil(v/3)*6,1),b=y.array;if(_!==null){let x=_.array;p=_.version;for(let M=0,C=0;M<v;M+=3){let A=x[M+0],D=x[M+1],N=x[M+2];b[C++]=A,b[C++]=D,b[C++]=D,b[C++]=N,b[C++]=N,b[C++]=A}}else{p=m.version;for(let x=0,M=0;x<v;x+=3){let C=x+0,A=x+1,D=x+2;b[M++]=C,b[M++]=A,b[M++]=A,b[M++]=D,b[M++]=D,b[M++]=C}}y.version=p;let T=r.get(g);T&&t.remove(T),r.set(g,y)}function f(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&d(g)}else d(g);return r.get(g)}function h(){for(let g in n){let _=n[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function rw(s,t,e){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,h){h!==0&&(s.drawElementsInstanced(i,f,r,d*o,h),e.update(f,i,h))}function u(d,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,h);let _=0;for(let m=0;m<h;m++)_+=f[m];e.update(_,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ow(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function aw(s,t,e){let i=new WeakMap,n=new ke;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==d){let C=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;h===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*b*4*d),x=new Fl(T,y,b,d);x.type=Gn,x.needsUpdate=!0;let M=S*4;for(let A=0;A<d;A++){let D=m[A],N=p[A],H=v[A],L=y*b*4*A;for(let z=0;z<D.count;z++){let G=z*M;h===!0&&(n.fromBufferAttribute(D,z),T[L+G+0]=n.x,T[L+G+1]=n.y,T[L+G+2]=n.z,T[L+G+3]=0),g===!0&&(n.fromBufferAttribute(N,z),T[L+G+4]=n.x,T[L+G+5]=n.y,T[L+G+6]=n.z,T[L+G+7]=0),_===!0&&(n.fromBufferAttribute(H,z),T[L+G+8]=n.x,T[L+G+9]=n.y,T[L+G+10]=n.z,T[L+G+11]=H.itemSize===4?n.w:1)}}f={count:d,texture:x,size:new lt(y,b)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function lw(s,t,e,i,n){let r=new WeakMap;function o(c){let u=n.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var cw={[uc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[dc]:"CINEON_TONE_MAPPING",[ho]:"ACES_FILMIC_TONE_MAPPING",[mc]:"AGX_TONE_MAPPING",[gc]:"NEUTRAL_TONE_MAPPING",[pc]:"CUSTOM_TONE_MAPPING"};function hw(s,t,e,i,n,r){let o=new mi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Fe;u.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Se([0,2,0,0,2,0],2));let d=new ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new le(u,d),h=new lo(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,v=null,S=[],y=!1;this.setSize=function(b,T){o.setSize(b,T),a!==null&&a.setSize(b,T),l!==null&&l.setSize(b,T);for(let x=0;x<S.length;x++){let M=S[x];M.setSize&&M.setSize(b,T)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let T=o.width,x=o.height;S.length>0&&a===null&&(a=new mi(T,x,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new mi(T,x,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));let M=n===!0&&S.some(C=>C.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new qs(T,x),r===!0&&(c.format=Js,c.type=fo)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let C=0;C<S.length;C++){let A=S[C];A.setSize&&A.setSize(T,x),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,T){if(m||b.toneMapping===Ss&&S.length===0)return!1;if(v=T,T!==null){let x=T.width,M=T.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return y===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=Ss,!0},this.hasRenderPass=function(){return y},this.end=function(b,T){b.toneMapping=p,m=!0;let x=o,M=a;for(let C=0;C<S.length;C++){let A=S[C];A.enabled!==!1&&(A.render(b,M,x,T),A.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(g!==b.outputColorSpace||_!==b.toneMapping){g=b.outputColorSpace,_=b.toneMapping,d.defines={},de.getTransfer(g)===be&&(d.defines.SRGB_TRANSFER="");let C=cw[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(v),b.render(f,h),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var zx=new ji,Hx=new qs(1,1),Gx=new $l(1),Vx=new Fl,Wx=new mu,Xx=new Wl,vx=[],yx=[],Sx=new Float32Array(16),Mx=new Float32Array(9),bx=new Float32Array(4);function Aa(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=vx[n];if(r===void 0&&(r=new Float32Array(n),vx[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function gi(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function _i(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Pf(s,t){let e=yx[t];e===void 0&&(e=new Int32Array(t),yx[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function uw(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gi(e,t))return;s.uniform2fv(this.addr,t),_i(e,t)}}function dw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gi(e,t))return;s.uniform3fv(this.addr,t),_i(e,t)}}function pw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gi(e,t))return;s.uniform4fv(this.addr,t),_i(e,t)}}function mw(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(gi(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),_i(e,t)}else{if(gi(e,i))return;bx.set(i),s.uniformMatrix2fv(this.addr,!1,bx),_i(e,i)}}function gw(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(gi(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),_i(e,t)}else{if(gi(e,i))return;Mx.set(i),s.uniformMatrix3fv(this.addr,!1,Mx),_i(e,i)}}function _w(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(gi(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),_i(e,t)}else{if(gi(e,i))return;Sx.set(i),s.uniformMatrix4fv(this.addr,!1,Sx),_i(e,i)}}function xw(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function vw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gi(e,t))return;s.uniform2iv(this.addr,t),_i(e,t)}}function yw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gi(e,t))return;s.uniform3iv(this.addr,t),_i(e,t)}}function Sw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gi(e,t))return;s.uniform4iv(this.addr,t),_i(e,t)}}function Mw(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function bw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gi(e,t))return;s.uniform2uiv(this.addr,t),_i(e,t)}}function Tw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gi(e,t))return;s.uniform3uiv(this.addr,t),_i(e,t)}}function ww(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gi(e,t))return;s.uniform4uiv(this.addr,t),_i(e,t)}}function If(s){return s.version===0&&(s.compareFunction=im,s.needsUpdate=!0),s}function Ew(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=If(Hx):r=zx,e.setTexture2D(t||r,n)}function Aw(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Wx,n)}function Cw(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=If(Gx):r=Xx,e.setTextureCube(t||r,n)}function Rw(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Vx,n)}function Pw(s){switch(s){case 5126:return uw;case 35664:return fw;case 35665:return dw;case 35666:return pw;case 35674:return mw;case 35675:return gw;case 35676:return _w;case 5124:case 35670:return xw;case 35667:case 35671:return vw;case 35668:case 35672:return yw;case 35669:case 35673:return Sw;case 5125:return Mw;case 36294:return bw;case 36295:return Tw;case 36296:return ww;case 35678:case 36198:case 36298:case 36306:case 35682:return Ew;case 35679:case 36299:case 36307:return Aw;case 35680:case 36300:case 36308:case 36293:return Cw;case 36289:case 36303:case 36311:case 36292:return Rw}}function Iw(s,t){s.uniform1fv(this.addr,t)}function Lw(s,t){let e=Aa(t,this.size,2);s.uniform2fv(this.addr,e)}function Dw(s,t){let e=Aa(t,this.size,3);s.uniform3fv(this.addr,e)}function Nw(s,t){let e=Aa(t,this.size,4);s.uniform4fv(this.addr,e)}function Fw(s,t){let e=Aa(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Uw(s,t){let e=Aa(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ow(s,t){let e=Aa(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Bw(s,t){s.uniform1iv(this.addr,t)}function kw(s,t){s.uniform2iv(this.addr,t)}function zw(s,t){s.uniform3iv(this.addr,t)}function Hw(s,t){s.uniform4iv(this.addr,t)}function Gw(s,t){s.uniform1uiv(this.addr,t)}function Vw(s,t){s.uniform2uiv(this.addr,t)}function Ww(s,t){s.uniform3uiv(this.addr,t)}function Xw(s,t){s.uniform4uiv(this.addr,t)}function $w(s,t,e){let i=this.cache,n=t.length,r=Pf(e,n);gi(i,r)||(s.uniform1iv(this.addr,r),_i(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=If(Hx):o=zx;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function qw(s,t,e){let i=this.cache,n=t.length,r=Pf(e,n);gi(i,r)||(s.uniform1iv(this.addr,r),_i(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Wx,r[o])}function Yw(s,t,e){let i=this.cache,n=t.length,r=Pf(e,n);gi(i,r)||(s.uniform1iv(this.addr,r),_i(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=If(Gx):o=Xx;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function Zw(s,t,e){let i=this.cache,n=t.length,r=Pf(e,n);gi(i,r)||(s.uniform1iv(this.addr,r),_i(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Vx,r[o])}function Jw(s){switch(s){case 5126:return Iw;case 35664:return Lw;case 35665:return Dw;case 35666:return Nw;case 35674:return Fw;case 35675:return Uw;case 35676:return Ow;case 5124:case 35670:return Bw;case 35667:case 35671:return kw;case 35668:case 35672:return zw;case 35669:case 35673:return Hw;case 5125:return Gw;case 36294:return Vw;case 36295:return Ww;case 36296:return Xw;case 35678:case 36198:case 36298:case 36306:case 35682:return $w;case 35679:case 36299:case 36307:return qw;case 35680:case 36300:case 36308:case 36293:return Yw;case 36289:case 36303:case 36311:case 36292:return Zw}}var Sm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pw(e.type)}},Mm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jw(e.type)}},bm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},vm=/(\w+)(\])?(\[|\.)?/g;function Tx(s,t){s.seq.push(t),s.map[t.id]=t}function Kw(s,t,e){let i=s.name,n=i.length;for(vm.lastIndex=0;;){let r=vm.exec(i),o=vm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Tx(e,c===void 0?new Sm(a,s,t):new Mm(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new bm(a),Tx(e,d)),e=d}}}var Ta=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Kw(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function wx(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Qw=37297,jw=0;function tE(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ex=new ie;function eE(s){de._getMatrix(Ex,de.workingColorSpace,s);let t=`mat3( ${Ex.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(s)){case Ll:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ax(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+tE(s.getShaderSource(t),a)}else return r}function iE(s,t){let e=eE(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nE={[uc]:"Linear",[fc]:"Reinhard",[dc]:"Cineon",[ho]:"ACESFilmic",[mc]:"AgX",[gc]:"Neutral",[pc]:"Custom"};function sE(s,t){let e=nE[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rf=new B;function rE(){de.getLuminanceCoefficients(Rf);let s=Rf.x.toFixed(4),t=Rf.y.toFixed(4),e=Rf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ac).join(`
`)}function aE(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lE(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ac(s){return s!==""}function Cx(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rx(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tm(s){return s.replace(cE,hE)}function hE(s,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tm(e)}var uE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Px(s){return s.replace(uE,fE)}function fE(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Ix(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var dE={[hc]:"SHADOWMAP_TYPE_PCF",[ya]:"SHADOWMAP_TYPE_VSM"};function pE(s){return dE[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mE={[Ma]:"ENVMAP_MODE_REFRACTION"};function gE(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":mE[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _E={[ku]:"ENVMAP_BLENDING_MULTIPLY",[$_]:"ENVMAP_BLENDING_MIX",[q_]:"ENVMAP_BLENDING_ADD"};function xE(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":_E[s.combine]||"ENVMAP_BLENDING_NONE"}function vE(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=pE(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gE(e),d=xE(e),f=oE(e),h=aE(r),g=n.createProgram(),_,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ac).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ac).join(`
`),m.length>0&&(m+=`
`)):(_=[Ix(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ac).join(`
`),m=[Ix(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ss?"#define TONE_MAPPING":"",e.toneMapping!==Ss?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ss?sE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,iE("linearToOutputTexel",e.outputColorSpace),rE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ac).join(`
`)),o=Tm(o),o=Cx(o,e),o=Rx(o,e),a=Tm(a),a=Cx(a,e),a=Rx(a,e),o=Px(o),a=Px(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===sm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+o,S=p+m+a,y=wx(n,n.VERTEX_SHADER,v),b=wx(n,n.FRAGMENT_SHADER,S);n.attachShader(g,y),n.attachShader(g,b),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function T(A){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(g)||"",N=n.getShaderInfoLog(y)||"",H=n.getShaderInfoLog(b)||"",L=D.trim(),z=N.trim(),G=H.trim(),k=!0,et=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,y,b);else{let X=Ax(n,y,"vertex"),P=Ax(n,b,"fragment");te("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+X+`
`+P)}else L!==""?Qt("WebGLProgram: Program Info Log:",L):(z===""||G==="")&&(et=!1);et&&(A.diagnostics={runnable:k,programLog:L,vertexShader:{log:z,prefix:_},fragmentShader:{log:G,prefix:m}})}n.deleteShader(y),n.deleteShader(b),x=new Ta(n,g),M=lE(n,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(g,Qw)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jw++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=b,this}var yE=0,wm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Em(t),e.set(t,i)),i}},Em=class{constructor(t){this.id=yE++,this.code=t,this.usedTimes=0}};function SE(s){return s===Rr||s===Mc||s===bc}function ME(s,t,e,i,n,r){let o=new Ul,a=new wm,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,C,A,D,N){let H=A.fog,L=D.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||z,G),et=f[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&Qt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let P=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,K=P!==void 0?P.length:0,wt=0;L.morphAttributes.position!==void 0&&(wt=1),L.morphAttributes.normal!==void 0&&(wt=2),L.morphAttributes.color!==void 0&&(wt=3);let kt,Y,ft,vt;if(et){let st=bs[et];kt=st.vertexShader,Y=st.fragmentShader}else{kt=x.vertexShader,Y=x.fragmentShader;let st=a.getVertexShaderStage(x),Dt=a.getFragmentShaderStage(x);a.update(x,st,Dt),ft=st.id,vt=Dt.id}let At=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),Pt=D.isInstancedMesh===!0,pe=D.isBatchedMesh===!0,Ft=!!x.map,Yt=!!x.matcap,It=!!k,Q=It&&k.isPMREMTexture===!0,ht=!!x.aoMap,dt=!!x.lightMap,I=!!x.bumpMap&&x.wireframe===!1,tt=!!x.normalMap,Ut=!!x.displacementMap,ct=!!x.emissiveMap,Rt=!!x.metalnessMap,Ot=!!x.roughnessMap,$t=x.anisotropy>0,U=x.clearcoat>0,re=x.diffuseRoughness>0,jt=x.dispersion>0,Jt=x.retroreflectivity>0,at=x.iridescence>0,me=x.sheen>0,zt=x.transmission>0,Kt=$t&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,w=U&&!!x.clearcoatNormalMap,W=U&&!!x.clearcoatRoughnessMap,ut=re&&!!x.diffuseRoughnessMap,rt=at&&!!x.iridescenceMap,xt=at&&!!x.iridescenceThicknessMap,bt=me&&!!x.sheenColorMap,$=me&&!!x.sheenRoughnessMap,it=!!x.specularMap,gt=!!x.specularColorMap,F=!!x.specularIntensityMap,j=zt&&!!x.transmissionMap,J=zt&&!!x.thicknessMap,yt=!!x.gradientMap,mt=!!x.alphaMap,St=x.alphaTest>0,pt=!!x.alphaHash,Mt=!!x.extensions,ot=Ss;x.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(ot=s.toneMapping);let nt=Q?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Tt={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:kt,fragmentShader:Y,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:pe,batchingColor:pe&&D._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&D.instanceColor!==null,instancingMorph:Pt&&D.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ft,matcap:Yt,envMap:It,envMapMode:It&&k.mapping,envMapPMREM:Q,envMapMaxLod:Q?nt.length-1:null,envMapSize:Q?nt[0].width:null,aoMap:ht,lightMap:dt,bumpMap:I,normalMap:tt,displacementMap:Ut,emissiveMap:ct,normalMapObjectSpace:tt&&x.normalMapType===J_,normalMapTangentSpace:tt&&x.normalMapType===Tc,packedNormalMap:tt&&x.normalMapType===Tc&&SE(x.normalMap.format),metalnessMap:Rt,roughnessMap:Ot,anisotropy:$t,anisotropyMap:Kt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:re,diffuseRoughnessMap:ut,dispersion:jt,retroreflection:Jt,iridescence:at,iridescenceMap:rt,iridescenceThicknessMap:xt,sheen:me,sheenColorMap:bt,sheenRoughnessMap:$,specularMap:it,specularColorMap:gt,specularIntensityMap:F,transmission:zt,transmissionMap:j,thicknessMap:J,gradientMap:yt,opaque:x.transparent===!1&&x.blending===Sa&&x.alphaToCoverage===!1,alphaMap:mt,alphaTest:St,alphaHash:pt,combine:x.combine,mapUv:Ft&&h(x.map.channel),aoMapUv:ht&&h(x.aoMap.channel),lightMapUv:dt&&h(x.lightMap.channel),bumpMapUv:I&&h(x.bumpMap.channel),normalMapUv:tt&&h(x.normalMap.channel),displacementMapUv:Ut&&h(x.displacementMap.channel),emissiveMapUv:ct&&h(x.emissiveMap.channel),metalnessMapUv:Rt&&h(x.metalnessMap.channel),roughnessMapUv:Ot&&h(x.roughnessMap.channel),anisotropyMapUv:Kt&&h(x.anisotropyMap.channel),clearcoatMapUv:R&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&h(x.sheenRoughnessMap.channel),specularMapUv:it&&h(x.specularMap.channel),specularColorMapUv:gt&&h(x.specularColorMap.channel),specularIntensityMapUv:F&&h(x.specularIntensityMap.channel),transmissionMapUv:j&&h(x.transmissionMap.channel),thicknessMapUv:J&&h(x.thicknessMap.channel),alphaMapUv:mt&&h(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(tt||$t),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Ft||mt),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&tt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:wt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.filter(st=>st.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ft&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===be,decodeVideoTextureEmissive:ct&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===tn,flipSided:x.side===Ai,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Mt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&x.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(M,x),p(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let M=f[x.type],C;if(M){let A=bs[M];C=js.clone(A.uniforms)}else C=x.uniforms;return C}function S(x,M){let C=u.get(M);return C!==void 0?++C.usedTimes:(C=new vE(s,M,x,n),c.push(C),u.set(M,C)),C}function y(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:T}}function bE(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function TE(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Lx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Dx(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,g,_,m,p){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:h,material:g,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:p},s[t]=v):(v.id=f.id,v.object=f,v.geometry=h,v.material=g,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=p),t++,v}function l(f,h,g,_,m,p,v){v.reversedDepth===!0&&(m=-m);let S=a(f,h,g,_,m,p);g.transmission>0?i.push(S):g.transparent===!0?n.push(S):e.push(S)}function c(f,h,g,_,m,p){let v=a(f,h,g,_,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?n.unshift(v):e.unshift(v)}function u(f,h){e.length>1&&e.sort(f||TE),i.length>1&&i.sort(h||Lx),n.length>1&&n.sort(h||Lx)}function d(){for(let f=t,h=s.length;f<h;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:u}}function wE(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Dx,s.set(i,[o])):n>=r.length?(o=new Dx,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function EE(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Zt};break;case"SpotLight":e={position:new B,direction:new B,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function AE(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var CE=0;function RE(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function PE(s){let t=new EE,e=AE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let n=new B,r=new ye,o=new ye;function a(c){let u=0,d=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let h=0,g=0,_=0,m=0,p=0,v=0,S=0,y=0,b=0,T=0,x=0,M=0,C=0,A=0;c.sort(RE);for(let N=0,H=c.length;N<H;N++){let L=c[N],z=L.color,G=L.intensity,k=L.distance,et=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Rr?et=L.shadow.map.texture:et=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=z.r*G,d+=z.g*G,f+=z.b*G;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],G);A++}else if(L.isSunLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let P=L.shadow,K=e.get(L);K.shadowIntensity=P.intensity,K.shadowBias=P.bias,K.shadowNormalBias=P.normalBias,K.shadowRadius=P.radius,K.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=et;let wt=P.getViewportCount();for(let kt=0;kt<wt;kt++)i.sunShadowMatrix[_+kt]=P.getMatrix(kt),i.sunShadowCascade[_+kt]=P._cascadeData[kt];_+=wt,g++}i.sun[h]=X,h++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let P=L.shadow,K=e.get(L);K.shadowIntensity=P.intensity,K.shadowBias=P.bias,K.shadowNormalBias=P.normalBias,K.shadowRadius=P.radius,K.shadowMapSize=P.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=et,i.directionalShadowMatrix[m]=L.shadow.matrix,b++}i.directional[m]=X,m++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(z).multiplyScalar(G),X.distance=k,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[v]=X;let P=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,P.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[v]=P.matrix,L.castShadow){let K=e.get(L);K.shadowIntensity=P.intensity,K.shadowBias=P.bias,K.shadowNormalBias=P.normalBias,K.shadowRadius=P.radius,K.shadowMapSize=P.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=et,x++}v++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(z).multiplyScalar(G),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=X,S++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let P=L.shadow,K=e.get(L);K.shadowIntensity=P.intensity,K.shadowBias=P.bias,K.shadowNormalBias=P.normalBias,K.shadowRadius=P.radius,K.shadowMapSize=P.mapSize,K.shadowCameraNear=P.camera.near,K.shadowCameraFar=P.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=et,i.pointShadowMatrix[p]=L.shadow.matrix,T++}i.point[p]=X,p++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(G),X.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[y]=X,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let D=i.hash;(D.sunLength!==h||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==v||D.rectAreaLength!==S||D.hemiLength!==y||D.numSunShadows!==g||D.numDirectionalShadows!==b||D.numPointShadows!==T||D.numSpotShadows!==x||D.numSpotMaps!==M||D.numLightProbes!==A)&&(i.sun.length=h,i.directional.length=m,i.spot.length=v,i.rectArea.length=S,i.point.length=p,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,D.sunLength=h,D.directionalLength=m,D.pointLength=p,D.spotLength=v,D.rectAreaLength=S,D.hemiLength=y,D.numSunShadows=g,D.numDirectionalShadows=b,D.numPointShadows=T,D.numSpotShadows=x,D.numSpotMaps=M,D.numLightProbes=A,i.version=CE++)}function l(c,u){let d=0,f=0,h=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(p),f++}else if(y.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let b=i.point[h];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function Nx(s){let t=new PE(s),e=[],i=[],n=[];function r(d){u.camera=d,e.length=0,i.length=0,n.length=0}function o(d){d.isLightProbeGrid?n.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),n.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function IE(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new Nx(s),t.set(n,[a])):r>=o.length?(a=new Nx(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var LE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DE=`uniform sampler2D shadow_pass;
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
}`,NE=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],FE=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Fx=new ye,Ec=new B,ym=new B;function UE(s,t,e){let i=new br,n=new lt,r=new lt,o=new ke,a=new wu,l=new Eu,c={},u=e.maxTextureSize,d={[Cr]:Ai,[Ai]:Cr,[tn]:tn},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:LE,fragmentShader:DE}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new le(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hc;let p=this.type;this.render=function(T,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===A_&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hc);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Ys),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=p!==this.type;H&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=T.length;L<z;L++){let G=T[L],k=G.shadow;if(k===void 0){Qt("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let et=k.getFrameExtents();n.multiply(et),r.copy(k.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(r.x=Math.floor(u/et.x),n.x=r.x*et.x,k.mapSize.x=r.x),n.y>u&&(r.y=Math.floor(u/et.y),n.y=r.y*et.y,k.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||H===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ya){if(G.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new mi(n.x,n.y,{format:Rr,type:Ci,minFilter:Qi,magFilter:Qi,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new qs(n.x,n.y,Gn),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=Gs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Mi,k.map.depthTexture.magFilter=Mi}else G.isPointLight?(k.map=new Cc(n.x),k.map.depthTexture=new $l(n.x,ns)):(k.map=new mi(n.x,n.y),k.map.depthTexture=new qs(n.x,n.y,ns)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=Gs,this.type===hc?(k.map.depthTexture.compareFunction=X?em:tm,k.map.depthTexture.minFilter=Qi,k.map.depthTexture.magFilter=Qi):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Mi,k.map.depthTexture.magFilter=Mi);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let P=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();G.isPointLight!==!0&&k.updateMatrices(G,M);let K=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let wt=0;wt<P;wt++){let kt=k.getCamera(wt);if(G.isPointLight){let Y=k.camera,ft=k.matrix,vt=G.distance||Y.far;vt!==Y.far&&(Y.far=vt,Y.updateProjectionMatrix()),Ec.setFromMatrixPosition(G.matrixWorld),Y.position.copy(Ec),ym.copy(Y.position),ym.add(NE[wt]),Y.up.copy(FE[wt]),Y.lookAt(ym),Y.updateMatrixWorld(),ft.makeTranslation(-Ec.x,-Ec.y,-Ec.z),Fx.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Fx,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,wt),s.clear();else{wt===0&&(s.setRenderTarget(k.map),s.clear());let Y=k.getViewport(wt);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(o)}i=k.getFrustum(wt),y(x,M,kt,G,K,this.type)}k.isPointLightShadow!==!0&&this.type===ya&&v(k,M),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(C,A,D)};function v(T,x){let M=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new mi(n.x,n.y,{format:Rr,type:Ci}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(x,null,M,f,_,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(x,null,M,h,_,null)}function S(T,x,M,C){let A=null,D=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)A=D;else if(A=M.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=A.uuid,H=x.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let z=L[H];z===void 0&&(z=A.clone(),L[H]=z,x.addEventListener("dispose",b)),A=z}if(A.visible=x.visible,A.wireframe=x.wireframe,C===ya?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=s.properties.get(A);N.light=M}return A}function y(T,x,M,C,A,D){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===ya)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let L=t.update(T),z=T.material;if(Array.isArray(z)){let G=L.groups;for(let k=0,et=G.length;k<et;k++){let X=G[k],P=z[X.materialIndex];if(P&&P.visible){let K=S(T,P,C,D);T.onBeforeShadow(s,T,x,M,L,K,X),s.renderBufferDirect(M,null,L,K,T,X),T.onAfterShadow(s,T,x,M,L,K,X)}}}else if(z.visible){let G=S(T,z,C,D);T.onBeforeShadow(s,T,x,M,L,G,null),s.renderBufferDirect(M,null,L,G,T,null),T.onAfterShadow(s,T,x,M,L,G,null)}}let H=T.children;for(let L=0,z=H.length;L<z;L++)y(H[L],x,M,C,A,D)}function b(T){T.target.removeEventListener("dispose",b);for(let M in c){let C=c[M],A=T.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function OE(s,t){function e(){let F=!1,j=new ke,J=null,yt=new ke(0,0,0,0);return{setMask:function(mt){J!==mt&&!F&&(s.colorMask(mt,mt,mt,mt),J=mt)},setLocked:function(mt){F=mt},setClear:function(mt,St,pt,Mt,ot){ot===!0&&(mt*=Mt,St*=Mt,pt*=Mt),j.set(mt,St,pt,Mt),yt.equals(j)===!1&&(s.clearColor(mt,St,pt,Mt),yt.copy(j))},reset:function(){F=!1,J=null,yt.set(-1,0,0,0)}}}function i(){let F=!1,j=!1,J=null,yt=null,mt=null;return{setReversed:function(St){if(j!==St){let pt=t.get("EXT_clip_control");St?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),j=St;let Mt=mt;mt=null,this.setClear(Mt)}},getReversed:function(){return j},setTest:function(St){St?_t(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(St){J!==St&&!F&&(s.depthMask(St),J=St)},setFunc:function(St){if(j&&(St=ox[St]),yt!==St){switch(St){case su:s.depthFunc(s.NEVER);break;case ru:s.depthFunc(s.ALWAYS);break;case ou:s.depthFunc(s.LESS);break;case ra:s.depthFunc(s.LEQUAL);break;case au:s.depthFunc(s.EQUAL);break;case lu:s.depthFunc(s.GEQUAL);break;case cu:s.depthFunc(s.GREATER);break;case hu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=St}},setLocked:function(St){F=St},setClear:function(St){mt!==St&&(mt=St,j&&(St=1-St),s.clearDepth(St))},reset:function(){F=!1,J=null,yt=null,mt=null,j=!1}}}function n(){let F=!1,j=null,J=null,yt=null,mt=null,St=null,pt=null,Mt=null,ot=null;return{setTest:function(nt){F||(nt?_t(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(nt){j!==nt&&!F&&(s.stencilMask(nt),j=nt)},setFunc:function(nt,Tt,st){(J!==nt||yt!==Tt||mt!==st)&&(s.stencilFunc(nt,Tt,st),J=nt,yt=Tt,mt=st)},setOp:function(nt,Tt,st){(St!==nt||pt!==Tt||Mt!==st)&&(s.stencilOp(nt,Tt,st),St=nt,pt=Tt,Mt=st)},setLocked:function(nt){F=nt},setClear:function(nt){ot!==nt&&(s.clearStencil(nt),ot=nt)},reset:function(){F=!1,j=null,J=null,yt=null,mt=null,St=null,pt=null,Mt=null,ot=null}}}let r=new e,o=new i,a=new n,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,g=[],_=null,m=!1,p=null,v=null,S=null,y=null,b=null,T=null,x=null,M=new Zt(0,0,0),C=0,A=!1,D=null,N=null,H=null,L=null,z=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,et=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=et>=2);let P=null,K={},wt=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),Y=new ke().fromArray(wt),ft=new ke().fromArray(kt);function vt(F,j,J,yt){let mt=new Uint8Array(4),St=s.createTexture();s.bindTexture(F,St),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let pt=0;pt<J;pt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(j+pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return St}let At={};At[s.TEXTURE_2D]=vt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(s.DEPTH_TEST),o.setFunc(ra),I(!1),tt(Gp),_t(s.CULL_FACE),ht(Ys);function _t(F){u[F]!==!0&&(s.enable(F),u[F]=!0)}function Pt(F){u[F]!==!1&&(s.disable(F),u[F]=!1)}function pe(F,j){return f[F]!==j?(s.bindFramebuffer(F,j),f[F]=j,F===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=j),F===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=j),!0):!1}function Ft(F,j){let J=g,yt=!1;if(F){J=h.get(j),J===void 0&&(J=[],h.set(j,J));let mt=F.textures;if(J.length!==mt.length||J[0]!==s.COLOR_ATTACHMENT0){for(let St=0,pt=mt.length;St<pt;St++)J[St]=s.COLOR_ATTACHMENT0+St;J.length=mt.length,yt=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,yt=!0);yt&&s.drawBuffers(J)}function Yt(F){return _!==F?(s.useProgram(F),_=F,!0):!1}let It={[co]:s.FUNC_ADD,[R_]:s.FUNC_SUBTRACT,[P_]:s.FUNC_REVERSE_SUBTRACT};It[I_]=s.MIN,It[L_]=s.MAX;let Q={[D_]:s.ZERO,[N_]:s.ONE,[F_]:s.SRC_COLOR,[Xp]:s.SRC_ALPHA,[H_]:s.SRC_ALPHA_SATURATE,[k_]:s.DST_COLOR,[O_]:s.DST_ALPHA,[U_]:s.ONE_MINUS_SRC_COLOR,[$p]:s.ONE_MINUS_SRC_ALPHA,[z_]:s.ONE_MINUS_DST_COLOR,[B_]:s.ONE_MINUS_DST_ALPHA,[G_]:s.CONSTANT_COLOR,[V_]:s.ONE_MINUS_CONSTANT_COLOR,[W_]:s.CONSTANT_ALPHA,[X_]:s.ONE_MINUS_CONSTANT_ALPHA};function ht(F,j,J,yt,mt,St,pt,Mt,ot,nt){if(F===Ys){m===!0&&(Pt(s.BLEND),m=!1);return}if(m===!1&&(_t(s.BLEND),m=!0),F!==C_){if(F!==p||nt!==A){if((v!==co||b!==co)&&(s.blendEquation(s.FUNC_ADD),v=co,b=co),nt)switch(F){case Sa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hn:s.blendFunc(s.ONE,s.ONE);break;case Vp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wp:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:te("WebGLState: Invalid blending: ",F);break}else switch(F){case Sa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Vp:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wp:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",F);break}S=null,y=null,T=null,x=null,M.set(0,0,0),C=0,p=F,A=nt}return}mt=mt||j,St=St||J,pt=pt||yt,(j!==v||mt!==b)&&(s.blendEquationSeparate(It[j],It[mt]),v=j,b=mt),(J!==S||yt!==y||St!==T||pt!==x)&&(s.blendFuncSeparate(Q[J],Q[yt],Q[St],Q[pt]),S=J,y=yt,T=St,x=pt),(Mt.equals(M)===!1||ot!==C)&&(s.blendColor(Mt.r,Mt.g,Mt.b,ot),M.copy(Mt),C=ot),p=F,A=!1}function dt(F,j){F.side===tn?Pt(s.CULL_FACE):_t(s.CULL_FACE);let J=F.side===Ai;j&&(J=!J),I(J),F.blending===Sa&&F.transparent===!1?ht(Ys):ht(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let yt=F.stencilWrite;a.setTest(yt),yt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ct(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?_t(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function I(F){D!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),D=F)}function tt(F){F!==w_?(_t(s.CULL_FACE),F!==N&&(F===Gp?s.cullFace(s.BACK):F===E_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),N=F}function Ut(F){F!==H&&(k&&s.lineWidth(F),H=F)}function ct(F,j,J){F?(_t(s.POLYGON_OFFSET_FILL),(L!==j||z!==J)&&(L=j,z=J,o.getReversed()&&(j=-j,J=-J),s.polygonOffset(j,J))):Pt(s.POLYGON_OFFSET_FILL)}function Rt(F){F?_t(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function Ot(F){F===void 0&&(F=s.TEXTURE0+G-1),P!==F&&(s.activeTexture(F),P=F)}function $t(F,j,J){J===void 0&&(P===null?J=s.TEXTURE0+G-1:J=P);let yt=K[J];yt===void 0&&(yt={type:void 0,texture:void 0},K[J]=yt),(yt.type!==F||yt.texture!==j)&&(P!==J&&(s.activeTexture(J),P=J),s.bindTexture(F,j||At[F]),yt.type=F,yt.texture=j)}function U(){let F=K[P];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function re(){try{s.compressedTexImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function jt(){try{s.compressedTexImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function Jt(){try{s.texSubImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function at(){try{s.texSubImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function me(){try{s.compressedTexSubImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function zt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function Kt(){try{s.texStorage2D(...arguments)}catch(F){te("WebGLState:",F)}}function R(){try{s.texStorage3D(...arguments)}catch(F){te("WebGLState:",F)}}function w(){try{s.texImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function W(){try{s.texImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function ut(F){return d[F]!==void 0?d[F]:s.getParameter(F)}function rt(F,j){d[F]!==j&&(s.pixelStorei(F,j),d[F]=j)}function xt(F){Y.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Y.copy(F))}function bt(F){ft.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),ft.copy(F))}function $(F,j){let J=c.get(j);J===void 0&&(J=new WeakMap,c.set(j,J));let yt=J.get(F);yt===void 0&&(yt=s.getUniformBlockIndex(j,F.name),s.uniformBlockBinding(j,yt,yt),J.set(F,yt))}function it(F,j,J){let mt=c.get(j).get(F);l[mt]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,J),l[mt]=J)}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,K={},f={},l={},h=new WeakMap,g=[],_=null,m=!1,p=null,v=null,S=null,y=null,b=null,T=null,x=null,M=new Zt(0,0,0),C=0,A=!1,D=null,N=null,H=null,L=null,z=null,Y.set(0,0,s.canvas.width,s.canvas.height),ft.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:Pt,bindFramebuffer:pe,drawBuffers:Ft,useProgram:Yt,setBlending:ht,setMaterial:dt,setFlipSided:I,setCullFace:tt,setLineWidth:Ut,setPolygonOffset:ct,setScissorTest:Rt,activeTexture:Ot,bindTexture:$t,unbindTexture:U,compressedTexImage2D:re,compressedTexImage3D:jt,texImage2D:w,texImage3D:W,pixelStorei:rt,getParameter:ut,updateUBOMapping:$,uniformBlockBinding:it,texStorage2D:Kt,texStorage3D:R,texSubImage2D:Jt,texSubImage3D:at,compressedTexSubImage2D:me,compressedTexSubImage3D:zt,scissor:xt,viewport:bt,reset:gt}}function BE(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,u=new WeakMap,d=new Set,f,h=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,w){return m?new OffscreenCanvas(R,w):Dl("canvas")}function v(R,w,W){let ut=1,rt=Kt(R);if((rt.width>W||rt.height>W)&&(ut=W/Math.max(rt.width,rt.height)),ut<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let xt=Math.floor(ut*rt.width),bt=Math.floor(ut*rt.height);f===void 0&&(f=p(xt,bt));let $=w?p(xt,bt):f;return $.width=xt,$.height=bt,$.getContext("2d").drawImage(R,0,0,xt,bt),Qt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+xt+"x"+bt+")."),$}else return"data"in R&&Qt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function S(R){return R.generateMipmaps}function y(R){s.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(R,w,W,ut,rt,xt=!1){if(R!==null){if(s[R]!==void 0)return s[R];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let bt;ut&&(bt=t.get("EXT_texture_norm16"),bt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===s.RED&&(W===s.FLOAT&&($=s.R32F),W===s.HALF_FLOAT&&($=s.R16F),W===s.UNSIGNED_BYTE&&($=s.R8),W===s.UNSIGNED_SHORT&&bt&&($=bt.R16_EXT),W===s.SHORT&&bt&&($=bt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&($=s.R8UI),W===s.UNSIGNED_SHORT&&($=s.R16UI),W===s.UNSIGNED_INT&&($=s.R32UI),W===s.BYTE&&($=s.R8I),W===s.SHORT&&($=s.R16I),W===s.INT&&($=s.R32I)),w===s.RG&&(W===s.FLOAT&&($=s.RG32F),W===s.HALF_FLOAT&&($=s.RG16F),W===s.UNSIGNED_BYTE&&($=s.RG8),W===s.UNSIGNED_SHORT&&bt&&($=bt.RG16_EXT),W===s.SHORT&&bt&&($=bt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&($=s.RG8UI),W===s.UNSIGNED_SHORT&&($=s.RG16UI),W===s.UNSIGNED_INT&&($=s.RG32UI),W===s.BYTE&&($=s.RG8I),W===s.SHORT&&($=s.RG16I),W===s.INT&&($=s.RG32I)),w===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&($=s.RGB8UI),W===s.UNSIGNED_SHORT&&($=s.RGB16UI),W===s.UNSIGNED_INT&&($=s.RGB32UI),W===s.BYTE&&($=s.RGB8I),W===s.SHORT&&($=s.RGB16I),W===s.INT&&($=s.RGB32I)),w===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&($=s.RGBA8UI),W===s.UNSIGNED_SHORT&&($=s.RGBA16UI),W===s.UNSIGNED_INT&&($=s.RGBA32UI),W===s.BYTE&&($=s.RGBA8I),W===s.SHORT&&($=s.RGBA16I),W===s.INT&&($=s.RGBA32I)),w===s.RGB&&(W===s.UNSIGNED_SHORT&&bt&&($=bt.RGB16_EXT),W===s.SHORT&&bt&&($=bt.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),w===s.RGBA){let it=xt?Ll:de.getTransfer(rt);W===s.FLOAT&&($=s.RGBA32F),W===s.HALF_FLOAT&&($=s.RGBA16F),W===s.UNSIGNED_BYTE&&($=it===be?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&bt&&($=bt.RGBA16_EXT),W===s.SHORT&&bt&&($=bt.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(R,w){let W;return R?w===null||w===ns||w===fo?W=s.DEPTH24_STENCIL8:w===Gn?W=s.DEPTH32F_STENCIL8:w===ba&&(W=s.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ns||w===fo?W=s.DEPTH_COMPONENT24:w===Gn?W=s.DEPTH_COMPONENT32F:w===ba&&(W=s.DEPTH_COMPONENT16),W}function M(R,w){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Mi&&R.minFilter!==Qi?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);i.get(R).__ref=w,g.add(w),_.register(R,w,w)}function A(R){let w=i.get(R).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function D(R){H(R.target)}function N(R){L(R.target)}function H(R){R.removeEventListener("dispose",D),A(R),G(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function L(R){R.removeEventListener("dispose",N),A(R),et(R)}function z(){for(let R of g){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):H(w))}g.clear(),d.clear()}function G(R){let w=i.get(R);if(w.__webglInit===void 0)return;let W=R.source,ut=h.get(W);if(ut){let rt=ut[w.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&k(R),Object.keys(ut).length===0&&h.delete(W)}i.remove(R)}function k(R){let w=i.get(R);s.deleteTexture(w.__webglTexture);let W=R.source,ut=h.get(W);delete ut[w.__cacheKey],o.memory.textures--}function et(R){let w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&H(W),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let xt=0;xt<w.__webglFramebuffer[rt].length;xt++)s.deleteFramebuffer(w.__webglFramebuffer[rt][xt]);else s.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)s.deleteFramebuffer(w.__webglFramebuffer[rt]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ut=R.textures;for(let rt=0,xt=ut.length;rt<xt;rt++){let bt=i.get(ut[rt]);bt.__webglTexture&&(s.deleteTexture(bt.__webglTexture),o.memory.textures--),i.remove(ut[rt])}i.remove(R)}let X=0;function P(){X=0}function K(){return X}function wt(R){X=R}function kt(){let R=X;return R>=n.maxTextures&&Qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,R}function Y(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ft(R,w){let W=i.get(R);if(R.isVideoTexture&&me(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ut=R.image;if(ut===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(W,R,w);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+w)}function vt(R,w){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){dt(W,R,w);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+w)}function At(R,w){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){dt(W,R,w);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+w)}function _t(R,w){let W=i.get(R);if(R.version>0&&W.__version!==R.version){I(W,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+w)}let Pt={[xs]:s.REPEAT,[ms]:s.CLAMP_TO_EDGE,[uu]:s.MIRRORED_REPEAT},pe={[Mi]:s.NEAREST,[Y_]:s.NEAREST_MIPMAP_NEAREST,[_c]:s.NEAREST_MIPMAP_LINEAR,[Qi]:s.LINEAR,[Gu]:s.LINEAR_MIPMAP_NEAREST,[Zs]:s.LINEAR_MIPMAP_LINEAR},Ft={[Q_]:s.NEVER,[im]:s.ALWAYS,[j_]:s.LESS,[tm]:s.LEQUAL,[tx]:s.EQUAL,[em]:s.GEQUAL,[ex]:s.GREATER,[ix]:s.NOTEQUAL};function Yt(R,w){if(w.type===Gn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Qi||w.magFilter===Gu||w.magFilter===_c||w.magFilter===Zs||w.minFilter===Qi||w.minFilter===Gu||w.minFilter===_c||w.minFilter===Zs)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Pt[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Pt[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Pt[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,pe[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,pe[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ft[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Mi||w.minFilter!==_c&&w.minFilter!==Zs||w.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function It(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",D),C(w));let ut=w.source,rt=h.get(ut);rt===void 0&&(rt={},h.set(ut,rt));let xt=Y(w);if(xt!==R.__cacheKey){rt[xt]===void 0&&(rt[xt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),rt[xt].usedTimes++;let bt=rt[R.__cacheKey];bt!==void 0&&(rt[R.__cacheKey].usedTimes--,bt.usedTimes===0&&k(w)),R.__cacheKey=xt,R.__webglTexture=rt[xt].texture}return W}function Q(R,w,W){return Math.floor(Math.floor(R/W)/w)}function ht(R,w,W,ut){let xt=R.updateRanges;if(xt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,W,ut,w.data);else{xt.sort((F,j)=>F.start-j.start);let bt=0;for(let F=1;F<xt.length;F++){let j=xt[bt],J=xt[F],yt=j.start+j.count,mt=Q(J.start,w.width,4),St=Q(j.start,w.width,4);J.start<=yt+1&&mt===St&&Q(J.start+J.count-1,w.width,4)===mt?j.count=Math.max(j.count,J.start+J.count-j.start):(++bt,xt[bt]=J)}xt.length=bt+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let F=0,j=xt.length;F<j;F++){let J=xt[F],yt=Math.floor(J.start/4),mt=Math.ceil(J.count/4),St=yt%w.width,pt=Math.floor(yt/w.width),Mt=mt,ot=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,St),e.pixelStorei(s.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(s.TEXTURE_2D,0,St,pt,Mt,ot,W,ut,w.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function dt(R,w,W){let ut=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ut=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ut=s.TEXTURE_3D);let rt=It(R,w),xt=w.source;e.bindTexture(ut,R.__webglTexture,s.TEXTURE0+W);let bt=i.get(xt);if(xt.version!==bt.__version||rt===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap!="undefined"&&w.image instanceof ImageBitmap)===!1){let ot=de.getPrimaries(de.workingColorSpace),nt=w.colorSpace===Ks?null:de.getPrimaries(w.colorSpace),Tt=w.colorSpace===Ks||ot===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let it=v(w.image,!1,n.maxTextureSize);it=zt(w,it);let gt=r.convert(w.format,w.colorSpace),F=r.convert(w.type),j=T(w.internalFormat,gt,F,w.normalized,w.colorSpace,w.isVideoTexture);Yt(ut,w);let J,yt=w.mipmaps,mt=w.isVideoTexture!==!0,St=bt.__version===void 0||rt===!0,pt=xt.dataReady,Mt=M(w,it);if(w.isDepthTexture)j=x(w.format===Js,w.type),St&&(mt?e.texStorage2D(s.TEXTURE_2D,1,j,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,j,it.width,it.height,0,gt,F,null));else if(w.isDataTexture)if(yt.length>0){mt&&St&&e.texStorage2D(s.TEXTURE_2D,Mt,j,yt[0].width,yt[0].height);for(let ot=0,nt=yt.length;ot<nt;ot++)J=yt[ot],mt?pt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,gt,F,J.data):e.texImage2D(s.TEXTURE_2D,ot,j,J.width,J.height,0,gt,F,J.data);w.generateMipmaps=!1}else mt?(St&&e.texStorage2D(s.TEXTURE_2D,Mt,j,it.width,it.height),pt&&ht(w,it,gt,F)):e.texImage2D(s.TEXTURE_2D,0,j,it.width,it.height,0,gt,F,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){mt&&St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,j,yt[0].width,yt[0].height,it.depth);for(let ot=0,nt=yt.length;ot<nt;ot++)if(J=yt[ot],w.format!==ss)if(gt!==null)if(mt){if(pt)if(w.layerUpdates.size>0){let Tt=dm(J.width,J.height,w.format,w.type);for(let st of w.layerUpdates){let Dt=J.data.subarray(st*Tt/J.data.BYTES_PER_ELEMENT,(st+1)*Tt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,st,J.width,J.height,1,gt,Dt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,it.depth,gt,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,j,J.width,J.height,it.depth,0,J.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,it.depth,gt,F,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,j,J.width,J.height,it.depth,0,gt,F,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{mt&&St&&e.texStorage2D(s.TEXTURE_2D,Mt,j,yt[0].width,yt[0].height);for(let ot=0,nt=yt.length;ot<nt;ot++)J=yt[ot],w.format!==ss?gt!==null?mt?pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,gt,J.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,j,J.width,J.height,0,J.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?pt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,gt,F,J.data):e.texImage2D(s.TEXTURE_2D,ot,j,J.width,J.height,0,gt,F,J.data)}else if(w.isDataArrayTexture)if(mt){if(St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,j,it.width,it.height,it.depth),pt)if(w.layerUpdates.size>0){let ot=dm(it.width,it.height,w.format,w.type);for(let nt of w.layerUpdates){let Tt=it.data.subarray(nt*ot/it.data.BYTES_PER_ELEMENT,(nt+1)*ot/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,it.width,it.height,1,gt,F,Tt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,F,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,j,it.width,it.height,it.depth,0,gt,F,it.data);else if(w.isData3DTexture)mt?(St&&e.texStorage3D(s.TEXTURE_3D,Mt,j,it.width,it.height,it.depth),pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,F,it.data)):e.texImage3D(s.TEXTURE_3D,0,j,it.width,it.height,it.depth,0,gt,F,it.data);else if(w.isFramebufferTexture){if(St)if(mt)e.texStorage2D(s.TEXTURE_2D,Mt,j,it.width,it.height);else{let ot=it.width,nt=it.height;for(let Tt=0;Tt<Mt;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,j,ot,nt,0,gt,F,null),ot>>=1,nt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let ot=s.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),it.parentNode!==ot){ot.appendChild(it),d.add(w),ot.onpaint=nt=>{let Tt=nt.changedElements;for(let st of d)Tt.includes(st.image)&&(st.needsUpdate=!0)},ot.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,it);else{let Tt=s.RGBA,st=s.RGBA,Dt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Tt,st,Dt,it)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(yt.length>0){if(mt&&St){let ot=Kt(yt[0]);e.texStorage2D(s.TEXTURE_2D,Mt,j,ot.width,ot.height)}for(let ot=0,nt=yt.length;ot<nt;ot++)J=yt[ot],mt?pt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,gt,F,J):e.texImage2D(s.TEXTURE_2D,ot,j,gt,F,J);w.generateMipmaps=!1}else if(mt){if(St){let ot=Kt(it);e.texStorage2D(s.TEXTURE_2D,Mt,j,ot.width,ot.height)}pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,F,it)}else e.texImage2D(s.TEXTURE_2D,0,j,gt,F,it);S(w)&&w.mipmapsAutoUpdate===!0&&y(ut),bt.__version=xt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function I(R,w,W){if(w.image.length!==6)return;let ut=It(R,w),rt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);let xt=i.get(rt);if(rt.version!==xt.__version||ut===!0){e.activeTexture(s.TEXTURE0+W);let bt=de.getPrimaries(de.workingColorSpace),$=w.colorSpace===Ks?null:de.getPrimaries(w.colorSpace),it=w.colorSpace===Ks||bt===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let gt=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,j=[];for(let st=0;st<6;st++)!gt&&!F?j[st]=v(w.image[st],!0,n.maxCubemapSize):j[st]=F?w.image[st].image:w.image[st],j[st]=zt(w,j[st]);let J=j[0],yt=r.convert(w.format,w.colorSpace),mt=r.convert(w.type),St=T(w.internalFormat,yt,mt,w.normalized,w.colorSpace),pt=w.isVideoTexture!==!0,Mt=xt.__version===void 0||ut===!0,ot=rt.dataReady,nt=M(w,J);Yt(s.TEXTURE_CUBE_MAP,w);let Tt;if(w.isDepthTexture){if(St=x(w.format===Js,w.type),Mt)if(pt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,St,J.width,J.height);else for(let st=0;st<6;st++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,St,J.width,J.height,0,yt,mt,null)}else if(gt){pt&&Mt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,St,J.width,J.height);for(let st=0;st<6;st++){Tt=j[st].mipmaps;for(let Dt=0;Dt<Tt.length;Dt++){let ge=Tt[Dt];w.format!==ss?yt!==null?pt?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,0,0,ge.width,ge.height,yt,ge.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,St,ge.width,ge.height,0,ge.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,0,0,ge.width,ge.height,yt,mt,ge.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,St,ge.width,ge.height,0,yt,mt,ge.data)}}}else{if(Tt=w.mipmaps,pt&&Mt){Tt.length>0&&nt++;let st=Kt(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,St,st.width,st.height)}for(let st=0;st<6;st++)if(F){pt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,j[st].width,j[st].height,yt,mt,j[st].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,St,j[st].width,j[st].height,0,yt,mt,j[st].data);for(let Dt=0;Dt<Tt.length;Dt++){let ne=Tt[Dt].image[st].image;pt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,0,0,ne.width,ne.height,yt,mt,ne.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,St,ne.width,ne.height,0,yt,mt,ne.data)}}else{pt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,yt,mt,j[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,St,yt,mt,j[st]);for(let Dt=0;Dt<Tt.length;Dt++){let ge=Tt[Dt];pt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,0,0,yt,mt,ge.image[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,St,yt,mt,ge.image[st])}}}S(w)&&w.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),xt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function tt(R,w,W,ut,rt,xt){let bt=r.convert(W.format,W.colorSpace),$=r.convert(W.type),it=T(W.internalFormat,bt,$,W.normalized,W.colorSpace),gt=i.get(w),F=i.get(W);if(F.__renderTarget=w,!gt.__hasExternalTextures){let j=Math.max(1,w.width>>xt),J=Math.max(1,w.height>>xt);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,xt,it,j,J,w.depth,0,bt,$,null):e.texImage2D(rt,xt,it,j,J,0,bt,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),at(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,rt,F.__webglTexture,0,Jt(w)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ut,rt,F.__webglTexture,xt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(R,w,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){let ut=w.depthTexture,rt=ut&&ut.isDepthTexture?ut.type:null,xt=x(w.stencilBuffer,rt),bt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;at(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Jt(w),xt,w.width,w.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt(w),xt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,xt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,R)}else{let ut=w.textures;for(let rt=0;rt<ut.length;rt++){let xt=ut[rt],bt=r.convert(xt.format,xt.colorSpace),$=r.convert(xt.type),it=T(xt.internalFormat,bt,$,xt.normalized,xt.colorSpace);at(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Jt(w),it,w.width,w.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt(w),it,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,it,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ct(R,w,W){let ut=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(w.depthTexture);rt.__renderTarget=w;let xt=ut?w.depthTexture.image[0]:w.depthTexture.image;(!rt.__webglTexture||xt.width!==w.width||xt.height!==w.height)&&(xt.width=w.width,xt.height=w.height,w.depthTexture.needsUpdate=!0),ut?_t(w.depthTexture,0):ft(w.depthTexture,0);let bt=rt.__webglTexture,$=Jt(w),it=ut?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,gt=w.depthTexture.format===Js?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Gs)at(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,it,bt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,gt,it,bt,0);else if(w.depthTexture.format===Js)at(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,it,bt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,gt,it,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(R){let w=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let ut=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ut){let rt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ut.removeEventListener("dispose",rt)};ut.addEventListener("dispose",rt),w.__depthDisposeCallback=rt}w.__boundDepthTexture=ut}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let ut=0;ut<6;ut++)ct(w.__webglFramebuffer[ut],R,ut);else R.texture.mipmaps.length>0?ct(w.__webglFramebuffer[0],R,0):ct(w.__webglFramebuffer,R,0);else if(W){w.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ut]),w.__webglDepthbuffer[ut]===void 0)w.__webglDepthbuffer[ut]=s.createRenderbuffer(),Ut(w.__webglDepthbuffer[ut],R,!1);else{let rt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer[ut];s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,xt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Ut(w.__webglDepthbuffer,R,!1);else{let rt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,xt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(R,w,W){let ut=i.get(R);w!==void 0&&tt(ut.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Rt(R)}function $t(R){let w=R.texture,W=i.get(R),ut=i.get(w);R.addEventListener("dispose",N),C(R);let rt=R.textures,xt=R.isWebGLCubeRenderTarget===!0,bt=rt.length>1;if(bt||(ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture()),ut.__version=w.version,o.memory.textures++),xt){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let it=0;it<w.mipmaps.length;it++)W.__webglFramebuffer[$][it]=s.createFramebuffer()}else W.__webglFramebuffer[$]=s.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)W.__webglFramebuffer[$]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(bt)for(let $=0,it=rt.length;$<it;$++){let gt=i.get(rt[$]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&at(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<rt.length;$++){let it=rt[$];W.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let gt=r.convert(it.format,it.colorSpace),F=r.convert(it.type),j=T(it.internalFormat,gt,F,it.normalized,it.colorSpace,R.isXRRenderTarget===!0),J=Jt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,j,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,W.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Ut(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xt){e.bindTexture(s.TEXTURE_CUBE_MAP,ut.__webglTexture),Yt(s.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)tt(W.__webglFramebuffer[$][it],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,it);else tt(W.__webglFramebuffer[$],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(w)?y(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let $=0,it=rt.length;$<it;$++){let gt=rt[$],F=i.get(gt),j=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,F.__webglTexture),Yt(j,gt),tt(W.__webglFramebuffer,R,gt,s.COLOR_ATTACHMENT0+$,j,0),S(gt)&&y(j)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,ut.__webglTexture),Yt($,w),w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)tt(W.__webglFramebuffer[it],R,w,s.COLOR_ATTACHMENT0,$,it);else tt(W.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,$,0);S(w)?y($):w.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Rt(R)}function U(R){let w=R.textures;for(let W=0,ut=w.length;W<ut;W++){let rt=w[W];if(S(rt)&&rt.mipmapsAutoUpdate===!0){let xt=b(R),bt=i.get(rt).__webglTexture;e.bindTexture(xt,bt),y(xt),e.unbindTexture()}}}let re=[];function jt(R){if(R.samples>0){if(at(R)===!1){let w=R.textures,W=R.width,ut=R.height,rt=s.COLOR_BUFFER_BIT,xt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=i.get(R),$=w.length>1;if($)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[gt]);let F=i.get(w[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,W,ut,0,0,W,ut,rt,s.NEAREST),l===!0&&(re.length=0,re.push(s.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&re.push(xt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[gt]);let F=i.get(w[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,F,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Jt(R){return Math.min(n.maxSamples,R.samples)}function at(R){let w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function me(R){let w=o.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function zt(R,w){let W=R.colorSpace,ut=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Il&&W!==Ks&&(de.getTransfer(W)===be?(ut!==ss||rt!==un)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",W)),w}function Kt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=P,this.getTextureUnits=K,this.setTextureUnits=wt,this.setTexture2D=ft,this.setTexture2DArray=vt,this.setTexture3D=At,this.setTextureCube=_t,this.rebindTextures=Ot,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=at,this.dispose=z}function kE(s,t){function e(i,n=Ks){let r,o=de.getTransfer(n);if(i===un)return s.UNSIGNED_BYTE;if(i===Wu)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Xu)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Jp)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Kp)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yp)return s.BYTE;if(i===Zp)return s.SHORT;if(i===ba)return s.UNSIGNED_SHORT;if(i===Vu)return s.INT;if(i===ns)return s.UNSIGNED_INT;if(i===Gn)return s.FLOAT;if(i===Ci)return s.HALF_FLOAT;if(i===Qp)return s.ALPHA;if(i===jp)return s.RGB;if(i===ss)return s.RGBA;if(i===Gs)return s.DEPTH_COMPONENT;if(i===Js)return s.DEPTH_STENCIL;if(i===$u)return s.RED;if(i===qu)return s.RED_INTEGER;if(i===Rr)return s.RG;if(i===Yu)return s.RG_INTEGER;if(i===Zu)return s.RGBA_INTEGER;if(i===xc||i===vc||i===yc||i===Sc)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ju||i===Ku||i===Qu||i===ju)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ju)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ku)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ju)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tf||i===ef||i===nf||i===sf||i===rf||i===Mc||i===of)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tf||i===ef)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nf)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===sf)return r.COMPRESSED_R11_EAC;if(i===rf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mc)return r.COMPRESSED_RG11_EAC;if(i===of)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===af||i===lf||i===cf||i===hf||i===uf||i===ff||i===df||i===pf||i===mf||i===gf||i===_f||i===xf||i===vf||i===yf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===af)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lf)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cf)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hf)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uf)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ff)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===df)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pf)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mf)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gf)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_f)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xf)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vf)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yf)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sf||i===Mf||i===bf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Sf)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tf||i===wf||i===bc||i===Ef)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ef)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fo?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var zE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HE=`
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

}`,Am=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ql(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $e({vertexShader:zE,fragmentShader:HE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cm=class extends vs{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,g=null,_=typeof XRWebGLBinding!="undefined",m=new Am,p={},v=e.getContextAttributes(),S=null,y=null,b=[],T=[],x=new lt,M=null,C=null,A=new pi;A.viewport=new ke;let D=new pi;D.viewport=new ke;let N=[A,D],H=new Ou,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ft=b[Y];return ft===void 0&&(ft=new ca,b[Y]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Y){let ft=b[Y];return ft===void 0&&(ft=new ca,b[Y]=ft),ft.getGripSpace()},this.getHand=function(Y){let ft=b[Y];return ft===void 0&&(ft=new ca,b[Y]=ft),ft.getHandSpace()};function G(Y){let ft=T.indexOf(Y.inputSource);if(ft===-1)return;let vt=b[ft];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,c||o),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",et);for(let Y=0;Y<b.length;Y++){let ft=T[Y];ft!==null&&(T[Y]=null,b[Y].disconnect(ft))}L=null,z=null,m.reset();for(let Y in p)delete p[Y];if(t.setRenderTarget(S),h=null,f=null,d=null,n=null,y=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",k),n.addEventListener("inputsourceschange",et),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,At=null,_t=null;v.depth&&(_t=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?Js:Gs,At=v.stencil?fo:ns);let Pt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Pt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new mi(f.textureWidth,f.textureHeight,{format:ss,type:un,depthTexture:new qs(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(n,e,vt),n.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new mi(h.framebufferWidth,h.framebufferHeight,{format:ss,type:un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),kt.setContext(n),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Y){for(let ft=0;ft<Y.removed.length;ft++){let vt=Y.removed[ft],At=T.indexOf(vt);At>=0&&(T[At]=null,b[At].disconnect(vt))}for(let ft=0;ft<Y.added.length;ft++){let vt=Y.added[ft],At=T.indexOf(vt);if(At===-1){for(let Pt=0;Pt<b.length;Pt++)if(Pt>=T.length){T.push(vt),At=Pt;break}else if(T[Pt]===null){T[Pt]=vt,At=Pt;break}if(At===-1)break}let _t=b[At];_t&&_t.connect(vt)}}function X(Y,ft){ft===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ft.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let ft=Y.near,vt=Y.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),H.near=D.near=A.near=ft,H.far=D.far=A.far=vt,(L!==H.near||z!==H.far)&&(n.updateRenderState({depthNear:H.near,depthFar:H.far}),L=H.near,z=H.far),H.layers.mask=Y.layers.mask|6,A.layers.mask=H.layers.mask&-5,D.layers.mask=H.layers.mask&-3;let At=Y.parent,_t=H.cameras;X(H,At);for(let Pt=0;Pt<_t.length;Pt++)X(_t[Pt],At);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),P(Y,H,At)};function P(Y,ft,vt){vt===null?Y.matrix.copy(ft.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ft.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ft.projectionMatrix),Y.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=no*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(Y){return p[Y]};let K=null;function wt(Y,ft){if(u=ft.getViewerPose(c||o),g=ft,u!==null){let vt=u.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let At=!1;vt.length!==H.cameras.length&&(H.cameras.length=0,At=!0);for(let Ft=0;Ft<vt.length;Ft++){let Yt=vt[Ft],It=null;if(h!==null)It=h.getViewport(Yt);else{let ht=d.getViewSubImage(f,Yt);It=ht.viewport,Ft===0&&(t.setRenderTargetTextures(y,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(y))}let Q=N[Ft];Q===void 0&&(Q=new pi,Q.layers.enable(Ft),Q.viewport=new ke,N[Ft]=Q),Q.matrix.fromArray(Yt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Yt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(It.x,It.y,It.width,It.height),Ft===0&&(H.matrix.copy(Q.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),At===!0&&H.cameras.push(Q)}let _t=n.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Ft=d.getDepthInformation(vt[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,n.renderState)}if(_t&&_t.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let Ft=0;Ft<vt.length;Ft++){let Yt=vt[Ft].camera;if(Yt){let It=p[Yt];It||(It=new ql,p[Yt]=It);let Q=d.getCameraImage(Yt);It.sourceTexture=Q}}}}for(let vt=0;vt<b.length;vt++){let At=T[vt],_t=b[vt];At!==null&&_t!==void 0&&_t.update(At,ft,c||o)}K&&K(Y,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),g=null}let kt=new Ux;kt.setAnimationLoop(wt),this.setAnimationLoop=function(Y){K=Y},this.dispose=function(){}}},GE=new ye,$x=new ie;$x.set(-1,0,0,0,1,0,0,0,1);function VE(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,hm(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,v,S,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ai&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ai&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),S=v.envMap,y=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(GE.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($x),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ai&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function WE(s,t,e,i){let n={},r={};function o(v,S){let y=S.program;i.uniformBlockBinding(v,y,n[v.id])}function a(v,S){let y=n[v.id];y===void 0&&(g(v),y=l(v),n[v.id]=y,v.addEventListener("dispose",m));let b=S.program;i.updateUBOMapping(v,b);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let S=s.createBuffer(),y=v.__size,b=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,y,b),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(v){let S=n[v.id],y=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let T=0,x=y.length;T<x;T++){let M=y[T];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)u(M[C],T,C,b);else u(M,T,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,S,y,b){if(f(v,S,y,b)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let A=x[C],D=_(A,!0);d(A,v.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,v.__data)}}function d(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function f(v,S,y,b){let T=v.value,x=S+"_"+y;if(Array.isArray(T)){b[x]===void 0&&(b[x]=[]);let M=b[x],C=!1;for(let A=0;A<T.length;A++)h(T[A],M,A)===!0&&(C=!0);return C}return h(T,b,x)}function h(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let b=S[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function g(v){let S=v.uniforms,y=0,b=16;for(let x=0,M=S.length;x<M;x++){let C=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,D=C.length;A<D;A++){let N=C[A],H=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(S[x])||Array.isArray(N.value),z=y;for(let k=0,et=H.length;k<et;k++){let X=H[k],P=_(X,L),K=y%b,wt=K%P.boundary,kt=K+wt;y+=wt,kt!==0&&b-kt<P.storage&&(y+=b-kt),k===0&&(z=y),y+=P.storage}let G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((y-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let T=y%b;return T>0&&(y+=b-T),v.__size=y,v.__cache={},this}function _(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let S=v.target;S.removeEventListener("dispose",m),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function p(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:o,update:a,dispose:p}}var XE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ms=null;function $E(){return Ms===null&&(Ms=new Gl(XE,16,16,Rr,Ci),Ms.name="DFG_LUT",Ms.minFilter=Qi,Ms.magFilter=Qi,Ms.wrapS=ms,Ms.wrapT=ms,Ms.generateMipmaps=!1,Ms.needsUpdate=!0),Ms}var Ea=class{constructor(t={}){let{canvas:e=nx(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=un}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=h,m=new Set([Zu,Yu,qu]),p=new Set([un,ns,ba,fo,Wu,Xu]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,T=null,x=[],M=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,N=null,H=null,L=null,z=null;this._outputColorSpace=di;let G=0,k=0,et=null,X=-1,P=null,K=new ke,wt=new ke,kt=null,Y=new Zt(0),ft=0,vt=e.width,At=e.height,_t=1,Pt=null,pe=null,Ft=new ke(0,0,vt,At),Yt=new ke(0,0,vt,At),It=!1,Q=new br,ht=new _u,dt=!1,I=!1,tt=new ye,Ut=new B,ct=new ke,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function $t(){return et===null?_t:1}let U=i;function re(E,O){return e.getContext(E,O)}let jt,Jt,at,me,zt,Kt,R,w,W,ut,rt,xt,bt,$,it,gt,F,j,J,yt,mt,St,pt;try{let E={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",st,!1),U===null){let O="webgl2";if(U=re(O,E),U===null)throw re(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Mt()}catch(E){throw e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),te("WebGLRenderer: "+E.message),E}function Mt(){jt=new nw(U),jt.init(),mt=new kE(U,jt),Jt=new $T(U,jt,t,mt),at=new OE(U,jt),Jt.reversedDepthBuffer&&f&&at.buffers.depth.setReversed(!0),H=U.createFramebuffer(),L=U.createFramebuffer(),z=U.createFramebuffer(),me=new ow(U),zt=new bE,Kt=new BE(U,jt,at,zt,Jt,mt,me),R=new iw(A),w=new l1(U),St=new WT(U,w),W=new sw(U,w,me,St),ut=new lw(U,W,w,St,me),j=new aw(U,Jt,Kt),it=new qT(zt),rt=new ME(A,R,jt,Jt,St,it),xt=new VE(A,zt),bt=new wE,$=new IE(jt),F=new VT(A,R,at,ut,g,l),gt=new UE(A,ut,Jt),pt=new WE(U,me,Jt,at),J=new XT(U,jt,me),yt=new rw(U,jt,me),me.programs=rt.programs,A.capabilities=Jt,A.extensions=jt,A.properties=zt,A.renderLists=bt,A.shadowMap=gt,A.state=at,A.info=me}_!==un&&(C=new hw(_,e.width,e.height,a,n,r));let ot=new Cm(A,U);this.xr=ot,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=jt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=jt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(E){E!==void 0&&(_t=E,this.setSize(vt,At,!1))},this.getSize=function(E){return E.set(vt,At)},this.setSize=function(E,O,Z=!0){if(ot.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=E,At=O,e.width=Math.floor(E*_t),e.height=Math.floor(O*_t),Z===!0&&(e.style.width=E+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(vt*_t,At*_t).floor()},this.setDrawingBufferSize=function(E,O,Z){vt=E,At=O,_t=Z,e.width=Math.floor(E*Z),e.height=Math.floor(O*Z),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(_===un){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(K)},this.getViewport=function(E){return E.copy(Ft)},this.setViewport=function(E,O,Z,V){E.isVector4?Ft.set(E.x,E.y,E.z,E.w):Ft.set(E,O,Z,V),at.viewport(K.copy(Ft).multiplyScalar($t()).round())},this.getScissor=function(E){return E.copy(Yt)},this.setScissor=function(E,O,Z,V){E.isVector4?Yt.set(E.x,E.y,E.z,E.w):Yt.set(E,O,Z,V),at.scissor(wt.copy(Yt).multiplyScalar($t()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(E){at.setScissorTest(It=E)},this.setOpaqueSort=function(E){Pt=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Z=!0){let V=0;if(E){let q=!1;if(et!==null){let Ct=et.texture.format;q=m.has(Ct)}if(q){let Ct=et.texture.type,Vt=p.has(Ct),Et=F.getClearColor(),Nt=F.getClearAlpha(),qt=Et.r,se=Et.g,_e=Et.b;Vt?(v[0]=qt,v[1]=se,v[2]=_e,v[3]=Nt,U.clearBufferuiv(U.COLOR,0,v)):(S[0]=qt,S[1]=se,S[2]=_e,S[3]=Nt,U.clearBufferiv(U.COLOR,0,S))}else V|=U.COLOR_BUFFER_BIT}O&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),F.dispose(),bt.dispose(),$.dispose(),Kt.dispose(),zt.dispose(),R.dispose(),ut.dispose(),W.dispose(),St.dispose(),pt.dispose(),rt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Re),ot.removeEventListener("sessionend",we),li.stop()};function nt(E){E.preventDefault(),Nl("WebGLRenderer: Context Lost."),D=!0}function Tt(){Nl("WebGLRenderer: Context Restored."),D=!1;let E=me.autoReset,O=gt.enabled,Z=gt.autoUpdate,V=gt.needsUpdate,q=gt.type;Mt(),me.autoReset=E,gt.enabled=O,gt.autoUpdate=Z,gt.needsUpdate=V,gt.type=q}function st(E){te("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Dt(E){let O=E.target;O.removeEventListener("dispose",Dt),ge(O)}function ge(E){ne(E),zt.remove(E)}function ne(E){let O=zt.get(E).programs;O!==void 0&&(O.forEach(function(Z){rt.releaseProgram(Z)}),E.isShaderMaterial&&rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Z,V,q,Ct){O===null&&(O=Rt);let Vt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Et=Cn(E,O,Z,V,q);at.setMaterial(V,Vt);let Nt=Z.index,qt=1;if(V.wireframe===!0){if(Nt=W.getWireframeAttribute(Z),Nt===void 0)return;qt=2}let se=Z.drawRange,_e=Z.attributes.position,Wt=se.start*qt,xe=(se.start+se.count)*qt;Ct!==null&&(Wt=Math.max(Wt,Ct.start*qt),xe=Math.min(xe,(Ct.start+Ct.count)*qt)),Nt!==null?(Wt=Math.max(Wt,0),xe=Math.min(xe,Nt.count)):_e!=null&&(Wt=Math.max(Wt,0),xe=Math.min(xe,_e.count));let ii=xe-Wt;if(ii<0||ii===1/0)return;St.setup(q,V,Et,Z,Nt);let De,Ie=J;if(Nt!==null&&(De=w.get(Nt),Ie=yt,Ie.setIndex(De)),q.isMesh)V.wireframe===!0?(at.setLineWidth(V.wireframeLinewidth*$t()),Ie.setMode(U.LINES)):Ie.setMode(U.TRIANGLES);else if(q.isLine){let Pi=V.linewidth;Pi===void 0&&(Pi=1),at.setLineWidth(Pi*$t()),q.isLineSegments?Ie.setMode(U.LINES):q.isLineLoop?Ie.setMode(U.LINE_LOOP):Ie.setMode(U.LINE_STRIP)}else q.isPoints?Ie.setMode(U.POINTS):q.isSprite&&Ie.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Pi=q._multiDrawStarts,Xt=q._multiDrawCounts,Gi=q._multiDrawCount,Te=Nt?w.get(Nt).bytesPerElement:1,Lr=zt.get(V).currentProgram.getUniforms();for(let Ii=0;Ii<Gi;Ii++)Lr.setValue(U,"_gl_DrawID",Ii),Ie.render(Pi[Ii]/Te,Xt[Ii])}else if(q.isInstancedMesh)Ie.renderInstances(Wt,ii,q.count);else if(Z.isInstancedBufferGeometry){let Pi=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Xt=Math.min(Z.instanceCount,Pi);Ie.renderInstances(Wt,ii,Xt)}else Ie.render(Wt,ii)};function Ue(E,O,Z,V){N!==null&&E.isNodeMaterial&&N.setObject(V,E),dt===!0&&it.setState(E,Z,!1),E.transparent===!0&&E.side===tn&&E.forceSinglePass===!1?(E.side=Ai,E.needsUpdate=!0,dn(E,O,V),E.side=Cr,E.needsUpdate=!0,dn(E,O,V),E.side=tn):dn(E,O,V)}this.compile=function(E,O,Z=null){Z===null&&(Z=E),N!==null&&N.renderStart(E,O,Z),T=$.get(Z),T.init(O),M.push(T),Z.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),E!==Z&&E.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),I=this.localClippingEnabled,dt=it.init(this.clippingPlanes,I),dt===!0&&it.setGlobalState(this.clippingPlanes,O),N!==null&&gt.render(T.state.shadowsArray,Z,O);let V=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ct=q.material;if(Ct)if(Array.isArray(Ct))for(let Vt=0;Vt<Ct.length;Vt++){let Et=Ct[Vt];Ue(Et,Z,O,q),V.add(Et)}else Ue(Ct,Z,O,q),V.add(Ct)}),T=M.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(E,O,Z=null){let V=this.compile(E,O,Z);return new Promise(q=>{function Ct(){if(V.forEach(function(Vt){let Nt=zt.get(Vt).currentProgram;(Nt===void 0||Nt.isReady())&&V.delete(Vt)}),V.size===0){q(E);return}setTimeout(Ct,10)}jt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let ti=null;function Oe(E){ti&&ti(E)}function Re(){li.stop()}function we(){li.start()}let li=new Ux;li.setAnimationLoop(Oe),typeof self!="undefined"&&li.setContext(self),this.setAnimationLoop=function(E){ti=E,ot.setAnimationLoop(E),E===null?li.stop():li.start()},ot.addEventListener("sessionstart",Re),ot.addEventListener("sessionend",we),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(E,O);let Z=ot.enabled===!0&&ot.isPresenting===!0,V=C!==null&&(et===null||Z)&&C.begin(A,et);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(O),O=ot.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,O,et),T=$.get(E,M.length),T.init(O),T.state.textureUnits=Kt.getTextureUnits(),M.push(T),tt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ht.setFromArrayCamera(O):Q.setFromProjectionMatrix(tt,Un,O.reversedDepth),I=this.localClippingEnabled,dt=it.init(this.clippingPlanes,I),b=bt.get(E,x.length),b.init(),x.push(b),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Vt=A.xr.getDepthSensingMesh();Vt!==null&&Pe(Vt,O,-1/0,A.sortObjects)}Pe(E,O,0,A.sortObjects),b.finish(),N!==null&&N.updateLights(T.state.lightsArray),A.sortObjects===!0&&b.sort(Pt,pe),Ot=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ot&&F.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),dt===!0&&it.beginShadows();let q=T.state.shadowsArray;if(gt.render(q,E,O),dt===!0&&it.endShadows(),(V&&C.hasRenderPass())===!1){let Vt=b.opaque,Et=b.transmissive;if(T.setupLights(),O.isArrayCamera){let Nt=O.cameras;if(Et.length>0)for(let qt=0,se=Nt.length;qt<se;qt++){let _e=Nt[qt];fn(Vt,Et,E,_e)}Ot&&F.render(E);for(let qt=0,se=Nt.length;qt<se;qt++){let _e=Nt[qt];Ri(b,E,_e,_e.viewport)}}else Et.length>0&&fn(Vt,Et,E,O),Ot&&F.render(E),Ri(b,E,O)}et!==null&&k===0&&(Kt.updateMultisampleRenderTarget(et),Kt.updateRenderTargetMipmap(et)),V&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,O),St.resetDefaultState(),X=-1,P=null,M.pop(),M.length>0?(T=M[M.length-1],Kt.setTextureUnits(T.state.textureUnits),dt===!0&&it.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,N!==null&&N.renderEnd()};function Pe(E,O,Z,V){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Vt=O.isArrayCamera?ht:Q;if(!E.frustumCulled||E.intersectsFrustum(Vt)){V&&ct.setFromMatrixPosition(E.matrixWorld).applyMatrix4(tt);let Et=ut.update(E),Nt=E.material;Nt.visible&&b.push(E,Et,Nt,Z,ct.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Vt=O.isArrayCamera?ht:Q;if(!E.frustumCulled||E.intersectsFrustum(Vt)){let Et=ut.update(E),Nt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ct.copy(E.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),ct.copy(Et.boundingSphere.center)),ct.applyMatrix4(E.matrixWorld).applyMatrix4(tt)),Array.isArray(Nt)){let qt=Et.groups;for(let se=0,_e=qt.length;se<_e;se++){let Wt=qt[se],xe=Nt[Wt.materialIndex];xe&&xe.visible&&b.push(E,Et,xe,Z,ct.z,Wt,O)}}else Nt.visible&&b.push(E,Et,Nt,Z,ct.z,null,O)}}}let Ct=E.children;for(let Vt=0,Et=Ct.length;Vt<Et;Vt++)Pe(Ct[Vt],O,Z,V)}function Ri(E,O,Z,V){let{opaque:q,transmissive:Ct,transparent:Vt}=E;T.setupLightsView(Z),dt===!0&&it.setGlobalState(A.clippingPlanes,Z),V&&at.viewport(K.copy(V)),q.length>0&&qe(q,O,Z),Ct.length>0&&qe(Ct,O,Z),Vt.length>0&&qe(Vt,O,Z),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function fn(E,O,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let Wt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new mi(1,1,{generateMipmaps:!0,type:Wt?Ci:un,minFilter:Zs,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let Ct=T.state.transmissionRenderTarget[V.id],Vt=V.viewport||K;Ct.setSize(Vt.z*A.transmissionResolutionScale,Vt.w*A.transmissionResolutionScale);let Et=A.getRenderTarget(),Nt=A.getActiveCubeFace(),qt=A.getActiveMipmapLevel();A.setRenderTarget(Ct),A.getClearColor(Y),ft=A.getClearAlpha(),ft<1&&A.setClearColor(16777215,.5),A.clear(),Ot&&F.render(Z);let se=A.toneMapping;A.toneMapping=Ss;let _e=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),dt===!0&&it.setGlobalState(A.clippingPlanes,V),qe(E,Z,V),Kt.updateMultisampleRenderTarget(Ct),Kt.updateRenderTargetMipmap(Ct),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let xe=0,ii=O.length;xe<ii;xe++){let De=O[xe],{object:Ie,geometry:Pi,material:Xt,group:Gi}=De;if(Xt.side===tn&&Ie.layers.test(V.layers)){let Te=Xt.side;Xt.side=Ai,Xt.needsUpdate=!0,ei(Ie,Z,V,Pi,Xt,Gi),Xt.side=Te,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(Kt.updateMultisampleRenderTarget(Ct),Kt.updateRenderTargetMipmap(Ct))}A.setRenderTarget(Et,Nt,qt),A.setClearColor(Y,ft),_e!==void 0&&(V.viewport=_e),A.toneMapping=se}function qe(E,O,Z){let V=O.isScene===!0?O.overrideMaterial:null;for(let q=0,Ct=E.length;q<Ct;q++){let Vt=E[q],{object:Et,geometry:Nt,group:qt}=Vt,se=Vt.material;se.allowOverride===!0&&V!==null&&(se=V),Et.layers.test(Z.layers)&&ei(Et,O,Z,Nt,se,qt)}}function ei(E,O,Z,V,q,Ct){N!==null&&q.isNodeMaterial&&N.setObject(E,q),E.onBeforeRender(A,O,Z,V,q,Ct),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(A,O,Z,V,E,Ct),q.transparent===!0&&q.side===tn&&q.forceSinglePass===!1?(q.side=Ai,q.needsUpdate=!0,A.renderBufferDirect(Z,O,V,q,E,Ct),q.side=Cr,q.needsUpdate=!0,A.renderBufferDirect(Z,O,V,q,E,Ct),q.side=tn):A.renderBufferDirect(Z,O,V,q,E,Ct),E.onAfterRender(A,O,Z,V,q,Ct)}function ci(E){let O=0;for(let Z of E)Z.texture!==null&&O++;return O}function dn(E,O,Z){O.isScene!==!0&&(O=Rt);let V=zt.get(E),q=T.state.lights,Ct=T.state.shadowsArray,Vt=q.state.version,Et=rt.getParameters(E,q.state,Ct,O,Z,T.state.lightProbeGridArray),Nt=rt.getProgramCacheKey(Et),qt=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let se=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=R.get(E.envMap||V.environment,se),V.envMapRotation=V.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",Dt),qt=new Map,V.programs=qt,V.programVariants=new Map);let _e=qt.get(Nt);if(_e!==void 0){if(V.currentProgram===_e&&V.lightsStateVersion===Vt)return Ye(E,Et),_e}else Et.uniforms=rt.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Z,Et),E.onBeforeCompile(Et,A),_e=rt.acquireProgram(Et,Nt),qt.set(Nt,_e),V.uniforms=Et.uniforms;let Wt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Wt.clippingPlanes=it.uniform),Ye(E,Et),V.needsLights=Oc(E),V.lightsStateVersion=Vt,V.needsLights&&(Wt.ambientLightColor.value=q.state.ambient,Wt.lightProbe.value=q.state.probe,Wt.sunLights.value=q.state.sun,Wt.sunLightShadows.value=q.state.sunShadow,Wt.directionalLights.value=q.state.directional,Wt.directionalLightShadows.value=q.state.directionalShadow,Wt.spotLights.value=q.state.spot,Wt.spotLightShadows.value=q.state.spotShadow,Wt.rectAreaLights.value=q.state.rectArea,Wt.ltc_1.value=q.state.rectAreaLTC1,Wt.ltc_2.value=q.state.rectAreaLTC2,Wt.pointLights.value=q.state.point,Wt.pointLightShadows.value=q.state.pointShadow,Wt.hemisphereLights.value=q.state.hemi,Wt.sunShadowMatrix.value=q.state.sunShadowMatrix,Wt.sunShadowCascade.value=q.state.sunShadowCascade,Wt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Wt.spotLightMatrix.value=q.state.spotLightMatrix,Wt.spotLightMap.value=q.state.spotLightMap,Wt.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=ci(T.state.lightProbeGridArray),V.currentProgram=_e,V.uniformsList=null,_e}function xo(E,O,Z,V,q){let Ct=zt.get(E),Vt=Ct.currentProgram.id+","+V+","+q,Et=Ct.programVariants.get(Vt);return Et===void 0?(Et=dn(E,O,Z),Ct.programVariants.set(Vt,Et)):(Ct.currentProgram=Et,Ct.uniformsList=null,Ct.outputColorSpace=V,Ct.toneMapping=q),Et}function hi(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Ta.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Ye(E,O){let Z=zt.get(E);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Cn(E,O,Z,V,q){O.isScene!==!0&&(O=Rt),Kt.resetTextureUnits();let Ct=O.fog,Vt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,Et=et===null?A.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:de.workingColorSpace,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,qt=R.get(V.envMap||Vt,Nt),se=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,_e=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Wt=!!Z.morphAttributes.position,xe=!!Z.morphAttributes.normal,ii=!!Z.morphAttributes.color,De=Ss;V.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(De=A.toneMapping);let Ie=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Pi=Ie!==void 0?Ie.length:0,Xt=zt.get(V),Gi=T.state.lights;if(dt===!0&&(I===!0||E!==P)){let He=E===P&&V.id===X;it.setState(V,E,He)}let Te=!1,Lr=!1;V.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==Gi.state.version||q.isBatchedMesh&&Xt.batching===!1||!q.isBatchedMesh&&Xt.batching===!0||q.isBatchedMesh&&Xt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Xt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Xt.instancing===!1||!q.isInstancedMesh&&Xt.instancing===!0||q.isSkinnedMesh&&Xt.skinning===!1||!q.isSkinnedMesh&&Xt.skinning===!0||q.isInstancedMesh&&Xt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Xt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Xt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Xt.instancingMorph===!1&&q.morphTexture!==null||Xt.envMap!==qt||V.fog===!0&&Xt.fog!==Ct||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==it.numPlanes||Xt.numIntersection!==it.numIntersection)||Xt.vertexAlphas!==se||Xt.vertexTangents!==_e||Xt.morphTargets!==Wt||Xt.morphNormals!==xe||Xt.morphColors!==ii||Xt.morphTargetsCount!==Pi||Xt.numLightProbeGrids!==ci(T.state.lightProbeGridArray)?Te=!0:(Xt.outputColorSpace!==Et||Xt.toneMapping!==De)&&(Lr=!0):(Te=!0,Xt.__version=V.version);let Ii=Xt.currentProgram;(Te===!0||Lr===!0)&&(Ii=Lr===!0?xo(V,O,q,Et,De):dn(V,O,q),N&&V.isNodeMaterial&&N.onUpdateProgram(V,Ii,Xt));let Bc=!1,ir=!1,Dr=!1,Me=Ii.getUniforms(),bi=Xt.uniforms;if(at.useProgram(Ii.program)&&(Bc=!0,ir=!0,Dr=!0),V.id!==X&&(X=V.id,ir=!0),Bc||P!==E){at.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Me.setValue(U,"projectionMatrix",E.projectionMatrix),Me.setValue(U,"viewMatrix",E.matrixWorldInverse);let xi=Me.map.cameraPosition;xi!==void 0&&xi.setValue(U,Ut.setFromMatrixPosition(E.matrixWorld)),Jt.logarithmicDepthBuffer&&Me.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Me.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),P!==E&&(P=E,ir=!0,Dr=!0)}if(Xt.needsLights&&(Gi.state.sunShadowMap.length>0&&Me.setValue(U,"sunShadowMap",Gi.state.sunShadowMap,Kt),Gi.state.directionalShadowMap.length>0&&Me.setValue(U,"directionalShadowMap",Gi.state.directionalShadowMap,Kt),Gi.state.spotShadowMap.length>0&&Me.setValue(U,"spotShadowMap",Gi.state.spotShadowMap,Kt),Gi.state.pointShadowMap.length>0&&Me.setValue(U,"pointShadowMap",Gi.state.pointShadowMap,Kt)),q.isSkinnedMesh){Me.setOptional(U,q,"bindMatrix"),Me.setOptional(U,q,"bindMatrixInverse");let He=q.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Me.setValue(U,"boneTexture",He.boneTexture,Kt))}q.isBatchedMesh&&(Me.setOptional(U,q,"batchingTexture"),Me.setValue(U,"batchingTexture",q._matricesTexture,Kt),Me.setOptional(U,q,"batchingIdTexture"),Me.setValue(U,"batchingIdTexture",q._indirectTexture,Kt),Me.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&Me.setValue(U,"batchingColorTexture",q._colorsTexture,Kt));let qn=Z.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&j.update(q,Z,Ii),(ir||Xt.receiveShadow!==q.receiveShadow)&&(Xt.receiveShadow=q.receiveShadow,Me.setValue(U,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(bi.envMapIntensity.value=O.environmentIntensity),bi.dfgLUT!==void 0&&(bi.dfgLUT.value=$E()),ir){if(Me.setValue(U,"toneMappingExposure",A.toneMappingExposure),Xt.needsLights&&Fa(bi,Dr),Ct&&V.fog===!0&&xt.refreshFogUniforms(bi,Ct),xt.refreshMaterialUniforms(bi,V,_t,At,T.state.transmissionRenderTarget[E.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let He=y,xi=0;for(let Ts of T.state.lightProbeGridArray)Ts.texture!==null&&(He.textures[xi]=Ts.texture,He.min[xi]=Ts.boundingBox.min,He.max[xi]=Ts.boundingBox.max,He.resolution[xi]=Ts.resolution,xi++);for(let Ts in He)He[Ts].length=xi;bi.probesSH.value=He.textures,bi.probesMin.value=He.min,bi.probesMax.value=He.max,bi.probesResolution.value=He.resolution}Ta.upload(U,hi(Xt),bi,Kt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ta.upload(U,hi(Xt),bi,Kt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Me.setValue(U,"center",q.center),Me.setValue(U,"modelViewMatrix",q.modelViewMatrix),Me.setValue(U,"normalMatrix",q.normalMatrix),Me.setValue(U,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let He=V.uniformsGroups;for(let xi=0,Ts=He.length;xi<Ts;xi++){let zm=He[xi];pt.update(zm,Ii),pt.bind(zm,Ii)}}return Ii}function Fa(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Oc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(E,O,Z){let V=zt.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),zt.get(E.texture).__webglTexture=O,zt.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let Z=zt.get(E);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Z=0){et=E,G=O,k=Z;let V=null,q=!1,Ct=!1;if(E){let Et=zt.get(E);if(Et.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(U.FRAMEBUFFER,Et.__webglFramebuffer),K.copy(E.viewport),wt.copy(E.scissor),kt=E.scissorTest,at.viewport(K),at.scissor(wt),at.setScissorTest(kt),X=-1;return}else if(Et.__webglFramebuffer===void 0)Kt.setupRenderTarget(E);else if(Et.__hasExternalTextures)Kt.rebindTextures(E,zt.get(E.texture).__webglTexture,zt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let se=E.depthTexture;if(Et.__boundDepthTexture!==se){if(se!==null&&zt.has(se)&&(E.width!==se.image.width||E.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(E)}}let Nt=E.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Ct=!0);let qt=zt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[O])?V=qt[O][Z]:V=qt[O],q=!0):E.samples>0&&Kt.useMultisampledRTT(E)===!1?V=zt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?V=qt[Z]:V=qt,K.copy(E.viewport),wt.copy(E.scissor),kt=E.scissorTest}else K.copy(Ft).multiplyScalar(_t).floor(),wt.copy(Yt).multiplyScalar(_t).floor(),kt=It;if(Z!==0&&(V=H),at.bindFramebuffer(U.FRAMEBUFFER,V)&&at.drawBuffers(E,V),at.viewport(K),at.scissor(wt),at.setScissorTest(kt),q){let Et=zt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,Z)}else if(Ct){let Et=O;for(let Nt=0;Nt<E.textures.length;Nt++){let qt=zt.get(E.textures[Nt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Nt,qt.__webglTexture,Z,Et)}}else if(E!==null&&Z!==0){let Et=zt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Et.__webglTexture,Z)}X=-1};function er(E){let O=zt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=Jt.textureFormatReadable(E.format),O.__typeReadable=Jt.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,Z,V,q,Ct,Vt,Et=0){if(!(E&&E.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Vt!==void 0&&(Nt=Nt[Vt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt){at.bindFramebuffer(U.FRAMEBUFFER,Nt);try{let qt=E.textures[Et],se=qt.format,_e=qt.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et);let Wt=er(qt);if(Wt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-V&&Z>=0&&Z<=E.height-q&&U.readPixels(O,Z,V,q,mt.convert(se),mt.convert(_e),Ct)}finally{let qt=et!==null?zt.get(et).__webglFramebuffer:null;at.bindFramebuffer(U.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(E,O,Z,V,q,Ct,Vt,Et=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Vt!==void 0&&(Nt=Nt[Vt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt)if(O>=0&&O<=E.width-V&&Z>=0&&Z<=E.height-q){at.bindFramebuffer(U.FRAMEBUFFER,Nt);let qt=E.textures[Et],se=qt.format,_e=qt.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et);let Wt=er(qt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,xe),U.bufferData(U.PIXEL_PACK_BUFFER,Ct.byteLength,U.STREAM_READ),U.readPixels(O,Z,V,q,mt.convert(se),mt.convert(_e),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let ii=et!==null?zt.get(et).__webglFramebuffer:null;at.bindFramebuffer(U.FRAMEBUFFER,ii);let De=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await rx(U,De,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,xe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ct),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(xe),U.deleteSync(De),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Z=0){let V=Math.pow(2,-Z),q=Math.floor(E.image.width*V),Ct=Math.floor(E.image.height*V),Vt=O!==null?O.x:0,Et=O!==null?O.y:0;Kt.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Vt,Et,q,Ct),at.unbindTexture()},this.copyTextureToTexture=function(E,O,Z=null,V=null,q=0,Ct=0){let Vt,Et,Nt,qt,se,_e,Wt,xe,ii,De=E.isCompressedTexture?E.mipmaps[Ct]:E.image;if(Z!==null)Vt=Z.max.x-Z.min.x,Et=Z.max.y-Z.min.y,Nt=Z.isBox3?Z.max.z-Z.min.z:1,qt=Z.min.x,se=Z.min.y,_e=Z.isBox3?Z.min.z:0;else{let Me=Math.pow(2,-q);Vt=Math.floor(De.width*Me),Et=Math.floor(De.height*Me),E.isDataArrayTexture?Nt=De.depth:E.isData3DTexture?Nt=Math.floor(De.depth*Me):Nt=1,qt=0,se=0,_e=0}V!==null?(Wt=V.x,xe=V.y,ii=V.z):(Wt=0,xe=0,ii=0);let Ie=mt.convert(O.format),Pi=mt.convert(O.type),Xt;O.isData3DTexture?(Kt.setTexture3D(O,0),Xt=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Kt.setTexture2DArray(O,0),Xt=U.TEXTURE_2D_ARRAY):(Kt.setTexture2D(O,0),Xt=U.TEXTURE_2D),at.activeTexture(U.TEXTURE0),at.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),at.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),at.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let Gi=at.getParameter(U.UNPACK_ROW_LENGTH),Te=at.getParameter(U.UNPACK_IMAGE_HEIGHT),Lr=at.getParameter(U.UNPACK_SKIP_PIXELS),Ii=at.getParameter(U.UNPACK_SKIP_ROWS),Bc=at.getParameter(U.UNPACK_SKIP_IMAGES);at.pixelStorei(U.UNPACK_ROW_LENGTH,De.width),at.pixelStorei(U.UNPACK_IMAGE_HEIGHT,De.height),at.pixelStorei(U.UNPACK_SKIP_PIXELS,qt),at.pixelStorei(U.UNPACK_SKIP_ROWS,se),at.pixelStorei(U.UNPACK_SKIP_IMAGES,_e);let ir=E.isDataArrayTexture||E.isData3DTexture,Dr=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Me=zt.get(E),bi=zt.get(O),qn=zt.get(Me.__renderTarget),He=zt.get(bi.__renderTarget);at.bindFramebuffer(U.READ_FRAMEBUFFER,qn.__webglFramebuffer),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let xi=0;xi<Nt;xi++)ir&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(E).__webglTexture,q,_e+xi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(O).__webglTexture,Ct,ii+xi)),U.blitFramebuffer(qt,se,qt+Vt,se+Et,Wt,xe,Wt+Vt,xe+Et,U.DEPTH_BUFFER_BIT,U.NEAREST);at.bindFramebuffer(U.READ_FRAMEBUFFER,null),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||zt.has(E)){let Me=zt.get(E),bi=zt.get(O);at.bindFramebuffer(U.READ_FRAMEBUFFER,L),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let qn=0;qn<Nt;qn++)ir?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Me.__webglTexture,q,_e+qn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Me.__webglTexture,q),Dr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bi.__webglTexture,Ct,ii+qn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,bi.__webglTexture,Ct),q!==0?U.blitFramebuffer(qt,se,qt+Vt,se+Et,Wt,xe,Wt+Vt,xe+Et,U.COLOR_BUFFER_BIT,U.NEAREST):Dr?U.copyTexSubImage3D(Xt,Ct,Wt,xe,ii+qn,qt,se,Vt,Et):U.copyTexSubImage2D(Xt,Ct,Wt,xe,qt,se,Vt,Et);at.bindFramebuffer(U.READ_FRAMEBUFFER,null),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Dr?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Xt,Ct,Wt,xe,ii,Vt,Et,Nt,Ie,Pi,De.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Xt,Ct,Wt,xe,ii,Vt,Et,Nt,Ie,De.data):U.texSubImage3D(Xt,Ct,Wt,xe,ii,Vt,Et,Nt,Ie,Pi,De):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ct,Wt,xe,Vt,Et,Ie,Pi,De.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ct,Wt,xe,De.width,De.height,Ie,De.data):U.texSubImage2D(U.TEXTURE_2D,Ct,Wt,xe,Vt,Et,Ie,Pi,De);at.pixelStorei(U.UNPACK_ROW_LENGTH,Gi),at.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Te),at.pixelStorei(U.UNPACK_SKIP_PIXELS,Lr),at.pixelStorei(U.UNPACK_SKIP_ROWS,Ii),at.pixelStorei(U.UNPACK_SKIP_IMAGES,Bc),Ct===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&U.generateMipmap(Xt),at.unbindTexture()},this.initRenderTarget=function(E){zt.get(E).__webglFramebuffer===void 0&&Kt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Kt.setTextureCube(E,0):E.isData3DTexture?Kt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Kt.setTexture2DArray(E,0):Kt.setTexture2D(E,0),at.unbindTexture()},this.resetState=function(){G=0,k=0,et=null,at.reset(),St.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var Ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var En=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},qE=new lo(-1,1,1,-1,0,1),Pm=class extends Fe{constructor(){super(),this.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Se([0,2,0,0,2,0],2))}},YE=new Pm,Pr=class{constructor(t){this._mesh=new le(YE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,qE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Lf=class extends En{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof $e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=js.clone(t.uniforms),this.material=new $e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Pr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Pc=class extends En{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Df=class extends En{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Nf=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new lt);this._width=i.width,this._height=i.height,e=new mi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ci}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lf(Ca),this.copyPass.material.blending=Ys,this.timer=new lc}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Pc!==void 0&&(o instanceof Pc?i=!0:o instanceof Df&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ff=class extends En{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Zt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var qx={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Zt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ra=class s extends En{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new Zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new mi(r,o,{type:Ci,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new mi(r,o,{type:Ci,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new mi(r,o,{type:Ci,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=qx;this.highPassUniforms=js.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $e({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new lt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=js.clone(Ca.uniforms),this.blendMaterial=new $e({uniforms:this.copyUniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader,premultipliedAlpha:!0,blending:hn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Zt,this._oldClearAlpha=1,this._basic=new Mr,this._fsQuad=new Pr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new lt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;n.push((o*a+(o+1)*l)/c),r.push(c)}return new $e({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new $e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ra.BlurDirectionX=new lt(1,0);Ra.BlurDirectionY=new lt(0,1);var Ic={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Uf=class extends En{constructor(){super(),this.isOutputPass=!0,this.uniforms=js.clone(Ic.uniforms),this.material=new ga({name:Ic.name,uniforms:this.uniforms,vertexShader:Ic.vertexShader,fragmentShader:Ic.fragmentShader}),this._fsQuad=new Pr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},de.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Of=class extends Vs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new zn;t.deleteAttribute("uv");let e=new ai({side:Ai}),i=new ai,n=new Ar(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);let r=new le(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new es(t,i,6),a=new Qe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new le(t,Pa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new le(t,Pa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new le(t,Pa(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new le(t,Pa(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new le(t,Pa(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let h=new le(t,Pa(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Pa(s){return new nc({color:0,emissive:16777215,emissiveIntensity:s})}function Vn(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function Wn(s,t=!0){let e=new Xl(s);return t&&(e.colorSpace=di),e.anisotropy=4,e}var Bf=1234567;function en(){return Bf=Bf*16807%2147483647,(Bf-1)/2147483646}function ZE(s,t,e,i,n){let r={color:{base:null,gold:"#D4A24C",goldDark:"#8E6420",line:"#F2D38A",inlay:"#2A060D"},mr:{base:"rgb(0,150,0)",gold:"rgb(0,70,255)",goldDark:"rgb(0,110,200)",line:"rgb(0,60,255)",inlay:"rgb(0,170,0)"},bump:{base:"#555",gold:"#d8d8d8",goldDark:"#9a9a9a",line:"#ffffff",inlay:"#2a2a2a"}}[i];if(i==="color"){let d=s.createLinearGradient(0,0,t,e);d.addColorStop(0,"#6A1222"),d.addColorStop(.5,"#4E0C19"),d.addColorStop(1,"#360812"),s.fillStyle=d,s.fillRect(0,0,t,e);for(let f=0;f<260;f++){s.strokeStyle=`rgba(${20+en()*30},0,${5+en()*10},${.08+en()*.12})`,s.lineWidth=1+en()*2;let h=en()*t;s.beginPath(),s.moveTo(h,0),s.bezierCurveTo(h+en()*20-10,e*.3,h+en()*20-10,e*.7,h+en()*16-8,e),s.stroke()}}else s.fillStyle=r.base,s.fillRect(0,0,t,e);let o=26,a=(d,f,h,g,_,m)=>{s.strokeStyle=m,s.lineWidth=_,s.strokeRect(d,f,h,g)};s.fillStyle=r.gold,s.fillRect(0,0,t,o),s.fillRect(0,e-o,t,o),s.fillRect(0,0,o,e),s.fillRect(t-o,0,o,e),a(o+8,o+8,t-2*o-16,e-2*o-16,4,r.gold),a(o+18,o+18,t-2*o-36,e-2*o-36,1.5,r.line),s.fillStyle=r.goldDark;for(let d=14;d<e;d+=22)s.beginPath(),s.arc(o/2,d,5,0,7),s.arc(t-o/2,d,5,0,7),s.fill();let l=o+40,c=t-2*l;[[o+50,e*.3],[o+50+e*.3+34,e*.28],[o+50+e*.58+68,e-(o+50+e*.58+68)-o-50]].forEach(([d,f],h)=>{s.save(),i==="color"?(s.fillStyle="rgba(30,2,8,.45)",s.fillRect(l,d,c,f)):(s.fillStyle=r.inlay,s.fillRect(l,d,c,f)),s.lineWidth=6,s.strokeStyle=r.gold,h===0?(s.beginPath(),s.moveTo(l,d+f),s.lineTo(l,d+f*.38),s.bezierCurveTo(l,d+f*.1,l+c*.38,d+f*.06,l+c/2,d),s.bezierCurveTo(l+c*.62,d+f*.06,l+c,d+f*.1,l+c,d+f*.38),s.lineTo(l+c,d+f),s.closePath(),s.stroke()):s.strokeRect(l,d,c,f),s.lineWidth=2,s.strokeStyle=r.line,s.strokeRect(l+12,d+(h===0?f*.4:12),c-24,f-(h===0?f*.4+12:24)),s.beginPath(),s.rect(l+14,d+(h===0?f*.42:14),c-28,f-(h===0?f*.42+14:28)),s.clip(),s.strokeStyle=i==="color"?"rgba(212,162,76,.35)":r.goldDark,s.lineWidth=1.6;let g=34;for(let v=-e;v<e+t;v+=g)s.beginPath(),s.moveTo(l+v,d),s.lineTo(l+v-e,d+e),s.stroke(),s.beginPath(),s.moveTo(l+v-e,d),s.lineTo(l+v,d+e),s.stroke();s.restore();let _=l+c/2,m=h===0?d+f*.68:d+f/2,p=Math.min(c,f)*(h===0?.26:.3);s.fillStyle=i==="color"?"#3A0711":r.inlay,s.beginPath(),s.arc(_,m,p*1.12,0,7),s.fill(),s.fillStyle=r.gold;for(let v=0;v<16;v++)s.save(),s.translate(_,m),s.rotate(v*Math.PI/8),s.beginPath(),s.ellipse(0,-p*.62,p*.14,p*.42,0,0,7),s.fill(),s.restore();s.fillStyle=i==="color"?"#4E0C19":r.inlay,s.beginPath(),s.arc(_,m,p*.34,0,7),s.fill(),s.fillStyle=r.line,s.beginPath(),s.arc(_,m,p*.2,0,7),s.fill(),s.strokeStyle=r.gold,s.lineWidth=3,s.beginPath(),s.arc(_,m,p*1.12,0,7),s.stroke(),[[l+26,d+f-26],[l+c-26,d+f-26]].concat(h?[[l+26,d+26],[l+c-26,d+26]]:[]).forEach(([v,S])=>{s.fillStyle=r.gold;for(let y=0;y<4;y++)s.save(),s.translate(v,S),s.rotate(y*Math.PI/2+Math.PI/4),s.beginPath(),s.ellipse(0,-9,4,9,0,0,7),s.fill(),s.restore()})})}function Yx(){let e={};for(let i of["color","mr","bump"]){Bf=99;let[n,r]=Vn(512,1104);ZE(r,512,1104,i),e[i]=Wn(n,i==="color")}return e}function Zx(){let[s,t]=Vn(256,256);t.fillStyle="#fff",t.fillRect(0,0,256,256),t.fillStyle="#000";let e=(r,o,a)=>{for(let l=0;l<4;l++){let c=l*Math.PI/2;t.beginPath(),t.arc(r+Math.cos(c)*a*.55,o+Math.sin(c)*a*.55,a*.5,0,7),t.fill()}};e(128,128,70),e(0,0,70),e(256,0,70),e(0,256,70),e(256,256,70);let i=(r,o,a)=>{t.beginPath();for(let l=0;l<16;l++){let c=l*Math.PI/8,u=l%2?a*.45:a;t.lineTo(r+Math.cos(c)*u,o+Math.sin(c)*u)}t.fill()};i(128,0,26),i(128,256,26),i(0,128,26),i(256,128,26);let n=Wn(s,!1);return n.wrapS=n.wrapT=xs,n}function Jx(s){let[t,e]=Vn(512,512);e.fillStyle=s==="light"?"#E4B59E":"#6B3427",e.fillRect(0,0,512,512);let i=e.getImageData(0,0,512,512),n=i.data;for(let o=0;o<n.length;o+=4){let a=(en()-.5)*26;n[o]+=a,n[o+1]+=a*.8,n[o+2]+=a*.6}e.putImageData(i,0,0),e.strokeStyle=s==="light"?"rgba(150,80,60,.35)":"rgba(30,8,4,.55)",e.lineWidth=3;for(let o=0;o<4;o++){let a=o*128;e.beginPath(),e.moveTo(0,a),e.lineTo(512,a),e.stroke();let l=o%2?128:0;for(let c=l;c<768;c+=256)e.beginPath(),e.moveTo(c,a),e.lineTo(c,a+128),e.stroke()}let r=Wn(t);return r.wrapS=r.wrapT=xs,r}function Kx(){let[s,t]=Vn(512,512);t.fillStyle="#E9DCC6",t.fillRect(0,0,512,512);for(let i=0;i<40;i++){t.strokeStyle=`rgba(150,120,100,${.05+en()*.12})`,t.lineWidth=.6+en()*1.4,t.beginPath();let n=en()*512,r=en()*512;t.moveTo(n,r);for(let o=0;o<6;o++)n+=en()*90-45,r+=en()*90-45,t.lineTo(n,r);t.stroke()}t.strokeStyle="#7A1A2A",t.lineWidth=6,t.strokeRect(3,3,506,506),t.fillStyle="#7A1A2A",t.save(),t.translate(256,256),t.rotate(Math.PI/4),t.fillRect(-60,-60,120,120),t.restore(),t.fillStyle="#C8963E",t.save(),t.translate(256,256),t.rotate(Math.PI/4),t.fillRect(-34,-34,68,68),t.restore(),t.fillStyle="#E9DCC6",t.beginPath(),t.arc(256,256,16,0,7),t.fill(),[[0,0],[512,0],[0,512],[512,512]].forEach(([i,n])=>{t.fillStyle="#C8963E",t.beginPath(),t.arc(i,n,30,0,7),t.fill()});let e=Wn(s);return e.wrapS=e.wrapT=xs,e}function Lc(s="rgba(255,240,200,1)",t="rgba(255,180,80,.35)"){let[e,i]=Vn(128,128),n=i.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,s),n.addColorStop(.25,t),n.addColorStop(1,"rgba(255,140,40,0)"),i.fillStyle=n,i.fillRect(0,0,128,128),Wn(e)}function Qx(){let[s,t]=Vn(64,128),e=t.createRadialGradient(32,92,2,32,80,60);return e.addColorStop(0,"rgba(255,255,240,1)"),e.addColorStop(.25,"rgba(255,220,120,1)"),e.addColorStop(.55,"rgba(255,130,30,.75)"),e.addColorStop(1,"rgba(255,60,0,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(32,4),t.bezierCurveTo(52,50,58,92,32,122),t.bezierCurveTo(6,92,12,50,32,4),t.fill(),Wn(s)}function kf(){let[s,t]=Vn(64,96),e=t.createLinearGradient(0,0,0,96);return e.addColorStop(0,"#fff"),e.addColorStop(1,"#ddd"),t.fillStyle=e,t.beginPath(),t.moveTo(32,2),t.bezierCurveTo(66,30,56,80,32,94),t.bezierCurveTo(8,80,-2,30,32,2),t.fill(),t.strokeStyle="rgba(0,0,0,.12)",t.lineWidth=2,t.beginPath(),t.moveTo(32,10),t.lineTo(32,86),t.stroke(),Wn(s)}function jx(){let[s,t]=Vn(128,192),e=t.createRadialGradient(64,100,10,64,100,90);e.addColorStop(0,"rgba(255,170,60,.55)"),e.addColorStop(1,"rgba(255,120,30,0)"),t.fillStyle=e,t.fillRect(0,0,128,192);let i=t.createLinearGradient(0,50,0,150);i.addColorStop(0,"#FFD27A"),i.addColorStop(.6,"#FF9A2E"),i.addColorStop(1,"#D9561A"),t.fillStyle=i,t.beginPath(),t.moveTo(44,52),t.quadraticCurveTo(64,44,84,52),t.lineTo(92,138),t.quadraticCurveTo(64,150,36,138),t.closePath(),t.fill();let n=t.createRadialGradient(64,128,2,64,120,30);n.addColorStop(0,"rgba(255,255,230,1)"),n.addColorStop(1,"rgba(255,230,150,0)"),t.fillStyle=n,t.fillRect(30,80,70,70),t.strokeStyle="rgba(160,60,10,.5)",t.lineWidth=1.5;for(let r of[56,72])t.beginPath(),t.moveTo(r,50),t.lineTo(r+(r-64)*.3,142),t.stroke();return Wn(s)}function tv(){let[s,t]=Vn(256,256),e=t.createRadialGradient(128,128,40,128,128,128);e.addColorStop(0,"rgba(255,236,200,.45)"),e.addColorStop(1,"rgba(255,220,180,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);let i=t.createRadialGradient(112,112,6,128,128,46);return i.addColorStop(0,"#FFF9EA"),i.addColorStop(1,"#F2DDB4"),t.fillStyle=i,t.beginPath(),t.arc(128,128,46,0,7),t.fill(),t.fillStyle="rgba(190,160,120,.22)",[[112,116,9],[142,136,12],[126,150,6],[146,108,5]].forEach(([n,r,o])=>{t.beginPath(),t.arc(n,r,o,0,7),t.fill()}),Wn(s)}function ev(){let[s,t]=Vn(256,256),e=t.createRadialGradient(100,90,10,128,128,128);e.addColorStop(0,"#D2424C"),e.addColorStop(.6,"#951722"),e.addColorStop(1,"#5A0A12"),t.fillStyle=e,t.beginPath();for(let i=0;i<=48;i++){let n=i/48*Math.PI*2,r=120+Math.sin(i*3.7)*5+(i%5===0?4:0);t.lineTo(128+Math.cos(n)*r,128+Math.sin(n)*r)}return t.fill(),t.strokeStyle="rgba(255,215,150,.55)",t.lineWidth=3,t.beginPath(),t.arc(128,128,92,0,7),t.stroke(),t.setLineDash([3,6]),t.beginPath(),t.arc(128,128,102,0,7),t.stroke(),t.setLineDash([]),t.fillStyle="#F6D98C",t.textAlign="center",t.textBaseline="middle",t.font='84px "Great Vibes", cursive',t.shadowColor="rgba(0,0,0,.5)",t.shadowBlur=4,t.shadowOffsetY=2,t.fillText("S&H",132,136),Wn(s)}function iv(){let[s,t]=Vn(256,256),e=t.createRadialGradient(128,128,4,128,128,128);return e.addColorStop(0,"rgba(255,255,250,1)"),e.addColorStop(.18,"rgba(255,246,220,.95)"),e.addColorStop(.45,"rgba(255,214,160,.35)"),e.addColorStop(1,"rgba(255,200,150,0)"),t.fillStyle=e,t.fillRect(0,0,256,256),Wn(s)}function Im(){let[s,t]=Vn(64,64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,.8)"),e.addColorStop(.75,"rgba(255,255,255,.25)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Wn(s)}var ze=2.5,nn=2.7,rs=1.15;function Lm(s,t,e,i,n=0,r=!0){let o=t/2;return r?s.moveTo(-o,n):s.lineTo(-o,n),s.lineTo(-o,e),s.bezierCurveTo(-o,e+i*.55,-o*.24,e+i*.86,0,e+i),s.bezierCurveTo(o*.24,e+i*.86,o,e+i*.55,o,e),s.lineTo(o,n),s}function JE(s,t,e,i=0){let n=new is;return Lm(n,s,t,e,i),n.closePath(),n}function sv(s,t,e,i=0){let n=new so;return Lm(n,s,t,e,i),n.closePath(),n}var zf=class{constructor(t,e={}){this.canvas=t,this.light=e.theme==="light",this.clock=new cc,this.pointer=new lt,this.state={open:0,light:0,fly:0,exposure:.9,bloom:.42,rays:0,flash:0};let i=this.renderer=new Ea({canvas:t,antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(e.pr||Math.min(window.devicePixelRatio||1,1.6)),i.toneMapping=ho,i.toneMappingExposure=this.state.exposure,i.outputColorSpace=di;let n=this.scene=new Vs,r=this.light?15916230:459530;n.background=new Zt(r),n.fog=new Ol(r,9,22);let o=new wa(i);n.environment=o.fromScene(new Of,.04).texture,n.environmentIntensity=this.light?.6:.35,this.light&&(this.state.exposure=.86,this.state.bloom=.2),this.camera=new pi(46,1,.05,60),this.build(),this.composer=new Nf(i),this.composer.addPass(new Ff(n,this.camera)),this.bloom=new Ra(new lt(256,256),this.state.bloom,.55,this.light?.96:.86),this.composer.addPass(this.bloom),this.composer.addPass(new Uf),this.resize=this.resize.bind(this),addEventListener("resize",this.resize),this.resize(),this.loop=this.loop.bind(this),this.running=!0,requestAnimationFrame(this.loop)}build(){let t=this.scene,e=new ai({color:14264398,metalness:1,roughness:.32,envMapIntensity:1.4});this.goldMat=e;let i=Jx(this.light?"light":"dark");i.repeat.set(.5,.5);let n=new is;n.moveTo(-9,0),n.lineTo(9,0),n.lineTo(9,10),n.lineTo(-9,10),n.closePath(),n.holes.push(sv(ze,nn,rs));let r=new le(new oo(n,{depth:.6,bevelEnabled:!1}),new ai({map:i,roughness:.92,metalness:0,color:this.light?16777215:10121320}));r.position.z=-.6,t.add(r);let o=(I,tt,Ut,ct,Rt)=>{let Ot=JE(I,nn,rs+(I-ze)*.55,0);Ot.holes.push(sv(tt,nn,rs+(tt-ze)*.55,0));let $t=new le(new oo(Ot,{depth:Ut,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012,bevelSegments:2}),Rt);return $t.position.z=ct,t.add($t),$t};o(ze+.42,ze+.22,.1,0,e),o(ze+.16,ze+.02,.06,0,new ai({color:5901852,roughness:.55,metalness:.2})),o(ze+.66,ze+.56,.05,0,e);let a=new pa(.035,12,8),l=new es(a,e,40),c=0,u=new ye,d=new is;Lm(d,ze+.32,nn,rs+.17,.4),d.getSpacedPoints(39).forEach(I=>{u.makeTranslation(I.x,I.y,.14),l.setMatrixAt(c++,u)}),t.add(l);let h=new is;h.moveTo(-ze/2,nn),h.bezierCurveTo(-ze/2,nn+rs*.55,-ze/2*.24,nn+rs*.86,0,nn+rs),h.bezierCurveTo(ze/2*.24,nn+rs*.86,ze/2,nn+rs*.55,ze/2,nn),h.closePath();let g=Zx();g.repeat.set(3.2,3.2);let _=new le(new ic(h,24),new ai({color:this.light?15984336:6033440,alphaMap:g,alphaTest:.5,side:tn,roughness:.6,metalness:this.light?.05:.3}));_.position.z=-.3,t.add(_);let m=new le(new zn(ze+.02,.09,.16),e);m.position.set(0,nn+.02,-.25),t.add(m),this.backMat=new Mr({color:new Zt(1,.78,.45).multiplyScalar(1.15),toneMapped:!1});let p=new le(new Hn(8,8),this.backMat);p.position.set(0,2,-3.2),t.add(p),this.backLight=new Ar(16764810,1.2,14,1.6),this.backLight.position.set(0,1.6,-1.2),t.add(this.backLight);let v=Yx(),S=new ai({map:v.color,roughnessMap:v.mr,metalnessMap:v.mr,bumpMap:v.bump,bumpScale:2.2,roughness:1,metalness:1,envMapIntensity:1.1}),y=new ai({color:3803154,roughness:.7}),b=new pa(.022,14,10,0,Math.PI*2,0,Math.PI/2);b.rotateX(Math.PI/2);let T=ze/2-.006,x=nn-.01,M=.08;this.pivots=[];for(let I of[-1,1]){let tt=new gs;tt.position.set(I*ze/2,0,-.12),t.add(tt);let Ut=[y,y,y,y,S,y],ct=new le(new zn(T,x,M),Ut);ct.position.set(-I*T/2,x/2+.005,0),I===1&&(ct.material=Ut.map(at=>at===S?S.clone():at),ct.material[4].map=v.color.clone(),ct.material[4].map.repeat.x=-1,ct.material[4].map.offset.x=1,ct.material[4].map.wrapS=xs,ct.material[4].map.needsUpdate=!0),tt.add(ct);let Rt=[],Ot=at=>(at-.5)*T,$t=at=>(at-.5)*x;for(let at=.03;at<=.97;at+=.045)Rt.push([Ot(.05),$t(at)],[Ot(.95),$t(at)]);for(let at=.12;at<=.9;at+=.085)Rt.push([Ot(at),$t(.035)],[Ot(at),$t(.965)],[Ot(at),$t(.66)],[Ot(at),$t(.345)]);let U=new es(b,e,Rt.length),re=new ye;Rt.forEach(([at,me],zt)=>{re.makeTranslation(at,me,M/2),U.setMatrixAt(zt,re)}),ct.add(U);let jt=new le(new ha(.07,.07,.015,24),e);jt.rotation.x=Math.PI/2,jt.position.set(-I*(T/2-.16),$t(.5)+.05,M/2+.008),ct.add(jt);let Jt=new le(new ma(.085,.012,10,32),e);Jt.position.set(-I*(T/2-.16),$t(.5)-.04,M/2+.03),ct.add(Jt),this.pivots.push({pivot:tt,side:I,door:ct,handle:Jt})}let C=ev(),A=.2;C.repeat.set(1/(2*A),1/(2*A)),C.offset.set(.5,.5),this.sealHalves=[];for(let I of[-1,1]){let tt=new is;tt.moveTo(0,-A),tt.absarc(0,0,A,-Math.PI/2,Math.PI/2,I===-1),tt.lineTo(0,-A);let Ut=new oo(tt,{depth:.02,bevelEnabled:!0,bevelThickness:.008,bevelSize:.006,bevelSegments:2,curveSegments:24}),ct=new le(Ut,new ai({map:C,roughness:.45,metalness:.05,color:16777215,emissive:3801088})),Rt=this.pivots.find($t=>$t.side===I),Ot=new gs;Ot.position.set(-I*T,x*.5+.05,M/2+.006),Rt.pivot.add(Ot),Ot.add(ct),this.sealHalves.push({mesh:ct,holder:Ot,side:I})}let D=[[0,0],[.3,0],[.3,.12],[.24,.16],[.24,.3],[.19,.36],[.17,.5],[.155,1.2],[.2,1.3],[.155,1.4],[.15,2.55],[.2,2.7],[.26,2.86],[.3,2.92],[.3,3.02],[0,3.02]].map(([I,tt])=>new lt(I,tt)),N=new ai({color:this.light?15919322:11048058,roughness:.5,metalness:.05});for(let I of[-1,1]){let tt=new le(new da(D,40),N);tt.position.set(I*(ze/2+.95),0,.35),t.add(tt);for(let Ut of[.36,1.3,2.7]){let ct=new le(new ma(.2,.02,8,40),e);ct.rotation.x=Math.PI/2,ct.position.set(I*(ze/2+.95),Ut,.35),t.add(ct)}}let H=Kx();H.repeat.set(7,7);let L=new le(new Hn(20,20),new ai({map:H,color:this.light?14075572:9075308,roughness:.28,metalness:.1}));L.rotation.x=-Math.PI/2,L.position.z=3,t.add(L);let z=new le(new zn(ze+1.4,.1,.7),N);z.position.set(0,.05,.2),t.add(z);let G=[[0,0],[.07,0],[.13,.03],[.16,.07],[.15,.08],[.11,.05],[0,.05]].map(([I,tt])=>new lt(I,tt)),k=new ai({color:13142581,metalness:1,roughness:.35}),et=Qx(),X=Lc();this.flames=[],[[-1.1,.1,.75],[1.1,.1,.75],[-2.2,0,1.1],[2.2,0,1.1]].forEach(([I,tt,Ut],ct)=>{let Rt=new le(new da(G,24),k);Rt.position.set(I,tt,Ut),Rt.scale.setScalar(1.3),t.add(Rt);let Ot=new kn(new bn({map:et,color:16777215,blending:hn,depthWrite:!1,toneMapped:!1}));Ot.scale.set(.09,.18,1),Ot.position.set(I+.1,tt+.17,Ut),t.add(Ot);let $t=new kn(new bn({map:X,color:16752704,blending:hn,depthWrite:!1,opacity:.55}));$t.scale.setScalar(.9),$t.position.copy(Ot.position),t.add($t);let U=ct<2?new Ar(16751164,1.6,4,1.8):null;U&&(U.position.set(I+.1,tt+.35,Ut+.05),t.add(U)),this.flames.push({f:Ot,g:$t,l:U,p:Math.random()*10})});let K=new oc(this.light?16770244:16763024,this.light?7:5.5,16,.5,.85,1.4);if(K.position.set(0,5.2,5.5),K.target.position.set(0,1.6,0),t.add(K,K.target),t.add(this.light?new _a(16773854,11041370,.95):new _a(6959176,656388,.22)),this.light){let I=new ac(16771528,.85);I.position.set(-3,6,5),t.add(I)}let wt=new ec(.05,1),kt=new ai({roughness:.8,metalness:0}),Y=[],ft=nn+rs+.55,vt=(ze+1.9)/2;for(let I=0;I<4;I++){let tt=-vt+I*vt/2,Ut=tt+vt/2;for(let ct=0;ct<=1;ct+=.05){let Rt=tt+(Ut-tt)*ct,Ot=ft-Math.sin(ct*Math.PI)*.28;Y.push([Rt,Ot,.32,(I+Math.round(ct*20))%3])}for(let ct=0;ct<7;ct++)Y.push([tt,ft-.06-ct*.095,.3,(ct+I)%3])}for(let I=0;I<7;I++)Y.push([vt,ft-.06-I*.095,.3,I%3]);for(let I of[-1,1])for(let tt=0;tt<22;tt++)Y.push([I*(ze/2+.5),ft-.1-tt*.1,.3,(tt+(I>0?1:0))%3]);let At=new es(wt,kt,Y.length),_t=[new Zt(15895050),new Zt(16761370),new Zt(14699034)],Pt=new ye;Y.forEach(([I,tt,Ut,ct],Rt)=>{Pt.makeTranslation(I,tt,Ut),At.setMatrixAt(Rt,Pt),At.setColorAt(Rt,_t[ct])}),this.toran=At,this.toranBase=Y,t.add(At);let pe=new Hn(.06,.16);pe.translate(0,-.08,0);let Ft=new es(pe,new ai({color:3107614,side:tn,roughness:.6}),14);for(let I=0;I<14;I++){let tt=-vt+I*(2*vt/13);Pt.makeRotationZ(I%2?.25:-.25),Pt.setPosition(tt,ft-Math.abs(Math.sin((tt+vt)/(vt/2)*Math.PI))*.28-.03,.36),Ft.setMatrixAt(I,Pt)}t.add(Ft);let Yt=500,It=new Float32Array(Yt*3);this.dustSeed=new Float32Array(Yt);for(let I=0;I<Yt;I++)It[I*3]=(Math.random()-.5)*5,It[I*3+1]=Math.random()*4.2,It[I*3+2]=Math.random()*5-1,this.dustSeed[I]=Math.random()*10;let Q=new Fe;Q.setAttribute("position",new oi(It,3)),this.dust=new $s(Q,new Xs({size:.025,map:Lc(),color:16767392,transparent:!0,opacity:.55,blending:hn,depthWrite:!1})),t.add(this.dust);let ht=new ha(2.7,1.15,3.8,48,1,!0);ht.rotateX(Math.PI/2),ht.translate(0,0,1.8),this.rayMat=new $e({transparent:!0,depthWrite:!1,blending:hn,side:tn,uniforms:{uI:{value:0},uT:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vUv; uniform float uI; uniform float uT;
        void main(){ float y = clamp(vUv.y, 0., 1.); float a = y*y*sqrt(max(y, 1e-4)); float b = .55+.45*sin(vUv.x*60.+uT*.6)*sin(vUv.x*23.-uT*.4);
        vec3 c = vec3(1.,.8,.5)*clamp(a*b*uI*.08, 0., 1.); gl_FragColor = vec4(c, 1.); }`}),this.rays=new le(ht,this.rayMat),this.rays.position.set(0,1.5,-.3),t.add(this.rays),this.petalCount=260,this.petals=new es(new Hn(.05,.075),new ai({map:kf(),alphaTest:.4,side:tn,roughness:.7,emissive:2229504}),this.petalCount);let dt=[15895050,16761370,13111342,15224938,16742938].map(I=>new Zt(I));this.pdata=[];for(let I=0;I<this.petalCount;I++)this.petals.setColorAt(I,dt[I%dt.length]),this.pdata.push({p:new B,v:new B,r:new Bn(Math.random()*6,Math.random()*6,0),rv:new B(Math.random()*4-2,Math.random()*4-2,Math.random()*2),life:-1,idle:I<40});this.pdata.forEach((I,tt)=>{I.idle&&this.respawnIdle(I,!0)}),this.petals.frustumCulled=!1,t.add(this.petals)}respawnIdle(t,e){t.p.set((Math.random()-.5)*5,e?Math.random()*4.5:4.6+Math.random(),Math.random()*3+.5),t.v.set((Math.random()-.5)*.1,-.18-Math.random()*.15,0),t.life=1}resize(){let t=innerWidth,e=innerHeight,i=t/e;this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.bloom.resolution.set(t/2,e/2),this.camera.aspect=i;let n=i<1?50:42;this.camera.fov=n,this.camera.updateProjectionMatrix();let r=Math.tan(wc.degToRad(n/2)),o=2.55/r,a=(i<1?1.75:3.2)/(r*i);this.baseZ=Math.max(o,a),this.baseY=i<1?2.05:1.95}setPointer(t,e){this.pointer.set(t,e)}open(){if(this.opening)return this.opening;let t=this.state;return this.opening=new Promise(e=>{let i=this.tl=oe.timeline({onComplete:e});this.sealHalves.forEach(n=>{i.to(n.holder.position,{z:"+=.05",duration:.25,ease:"power2.out"},0),i.to(n.mesh.rotation,{z:n.side*.25,duration:.5,ease:"power2.out"},.1)}),this.pivots.forEach(n=>i.to(n.pivot.rotation,{y:-n.side*1.95,duration:2.6,ease:"power3.inOut"},.3)),i.to(t,{light:1,duration:2.2,ease:"power2.inOut"},.35),i.to(t,{rays:1,duration:1.6,ease:"power2.out"},.7),i.to(t,{bloom:this.light?.45:.55,duration:2,ease:"power2.inOut"},.4),i.call(()=>this.burst(),null,.8),i.to(t,{fly:1,duration:2.4,ease:"power2.in"},2.1),i.to(t,{exposure:2.2,duration:1.2,ease:"power2.in"},3.2)}),this.opening}burst(){this.pdata.forEach((t,e)=>{if(t.idle&&e%2)return;t.idle=!1,t.life=1+Math.random()*2,t.p.set((Math.random()-.5)*.8,1.2+Math.random()*1.4,-.6-Math.random()*.6);let i=Math.random()*Math.PI*2,n=.6+Math.random()*1.6;t.v.set(Math.cos(i)*(n*.9+.5)*1.2,Math.sin(i)*n*.6+.6,1.6+Math.random()*2.2)})}loop(){if(!this.running)return;requestAnimationFrame(this.loop);let t=Math.min(this.clock.getDelta(),.05),e=this.clock.elapsedTime,i=this.state,n=this.baseZ-i.fly*(this.baseZ+2.5);this.camera.position.set(this.pointer.x*.35*(1-i.fly)+Math.sin(e*.3)*.05,this.baseY+this.pointer.y*.18*(1-i.fly)+Math.sin(e*.5)*.03-i.fly*.5,n),this.camera.lookAt(0,this.baseY-.15-i.fly*.3,n-5),this.camera.fov=(innerWidth<innerHeight?50:42)+i.fly*18,this.camera.updateProjectionMatrix(),this.backLight.intensity=1.2+i.light*5,this.backMat.color.setRGB(1,.66,.3).multiplyScalar(1.15+i.light*.8),this.rayMat.uniforms.uI.value=i.rays,this.rayMat.uniforms.uT.value=e,this.bloom.strength=i.bloom,this.renderer.toneMappingExposure=i.exposure,this.flames.forEach(c=>{let u=.85+.15*Math.sin(e*13+c.p)*Math.sin(e*7.3+c.p*2);c.f.scale.set(.09*(2-u),.2*u,1),c.g.material.opacity=.45*u,c.l&&(c.l.intensity=1.6*u)});let r=new ye;this.toranBase.forEach(([c,u,d],f)=>{let h=Math.sin(e*1.3+c*1.5)*.012*Math.max(0,nn+rs+.6-u);r.makeTranslation(c+h,u,d),this.toran.setMatrixAt(f,r)}),this.toran.instanceMatrix.needsUpdate=!0;let o=this.dust.geometry.attributes.position.array;for(let c=0;c<this.dustSeed.length;c++){let u=this.dustSeed[c];o[c*3]+=Math.sin(e*.3+u)*.0015,o[c*3+1]+=.0012+Math.sin(e*.5+u)*.001,o[c*3+1]>4.3&&(o[c*3+1]=0)}this.dust.geometry.attributes.position.needsUpdate=!0,this.dust.material.opacity=.45+i.light*.5;let a=new On,l=new B(1,1,1);this.pdata.forEach((c,u)=>{if(c.life<=0&&!c.idle){r.makeScale(0,0,0),this.petals.setMatrixAt(u,r);return}if(c.v.y-=(c.idle?0:.9)*t,c.v.multiplyScalar(c.idle?1:.992),c.p.addScaledVector(c.v,t),c.p.x+=Math.sin(e*2+u)*.002,c.r.x+=c.rv.x*t,c.r.y+=c.rv.y*t,c.r.z+=c.rv.z*t,c.idle&&c.p.y<0&&this.respawnIdle(c),c.idle||(c.life-=t*.35),c.p.distanceTo(this.camera.position)<1.1||c.p.z>this.camera.position.z-.3){r.makeScale(0,0,0),this.petals.setMatrixAt(u,r);return}a.setFromEuler(c.r),r.compose(c.p,a,l),this.petals.setMatrixAt(u,r)}),this.petals.instanceMatrix.needsUpdate=!0,this.composer.render()}dispose(){this.running=!1,removeEventListener("resize",this.resize),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),(t.material?Array.isArray(t.material)?t.material:[t.material]:[]).forEach(i=>{for(let n in i)i[n]&&i[n].isTexture&&i[n].dispose();i.dispose()})}),this.composer.dispose&&this.composer.dispose(),this.renderer.dispose()}};var Hf=class{constructor(t,e={}){this.canvas=t,this.light=e.theme==="light";let i=this.renderer=new Ea({canvas:t,antialias:!1,alpha:!1,powerPreference:"low-power"});i.setPixelRatio(e.pr||Math.min(window.devicePixelRatio||1,1.25)),i.outputColorSpace=di,this.scene=new Vs,this.camera=new pi(55,1,.1,200),this.camera.position.set(0,0,10),this.scroll=0,this.px=0,this.py=0,this.boost=0,this.build(),this.resize=this.resize.bind(this),addEventListener("resize",this.resize),this.resize(),this.t0=performance.now(),this.loop=this.loop.bind(this),this.running=!0,document.addEventListener("visibilitychange",()=>{!document.hidden&&this.running&&requestAnimationFrame(this.loop)}),requestAnimationFrame(this.loop)}build(){let t=this.scene,e=new le(new Hn(2,2),new $e({depthWrite:!1,depthTest:!1,uniforms:{uS:{value:0},uL:{value:this.light?1:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 vUv; uniform float uS; uniform float uL;
        void main(){ if(uL>.5){ float y=vUv.y; vec3 c=mix(vec3(.97,.80,.72),vec3(.99,.91,.84),smoothstep(0.,.45,y)); c=mix(c,vec3(1.,.975,.94),smoothstep(.45,1.,y)); c+=vec3(.05,.03,.0)*pow(max(0.,1.-length((vUv-vec2(.78,.82))*vec2(1.2,1.))),3.); gl_FragColor=vec4(c,1.); return; }
          vec3 top=vec3(.035,.02,.07); vec3 mid=vec3(.11,.035,.09); vec3 low=vec3(.30,.07,.08);
          float y=vUv.y; vec3 c=mix(low,mid,smoothstep(.0,.42,y)); c=mix(c,top,smoothstep(.4,1.,y));
          c += vec3(.25,.09,.03)*pow(1.-y,4.)*.6; gl_FragColor=vec4(c,1.); }`}));if(e.renderOrder=-10,e.frustumCulled=!1,t.add(e),this.light){this.buildDay();return}let i=2200,n=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i);for(let f=0;f<i;f++)n[f*3]=(Math.random()-.5)*140,n[f*3+1]=(Math.random()-.3)*110,n[f*3+2]=-40-Math.random()*30,r[f]=Math.random()*6.28,o[f]=Math.random()<.04?3.2:.8+Math.random()*1.6;let a=new Fe;a.setAttribute("position",new oi(n,3)),a.setAttribute("ph",new oi(r,1)),a.setAttribute("sz",new oi(o,1)),this.starMat=new $e({transparent:!0,depthWrite:!1,blending:hn,uniforms:{uT:{value:0},uPR:{value:this.renderer.getPixelRatio()}},vertexShader:`attribute float ph; attribute float sz; uniform float uT; uniform float uPR; varying float vA;
        void main(){ vA=.35+.65*(.5+.5*sin(uT*(.6+fract(ph)*1.8)+ph*7.)); vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=sz*uPR*2.2; gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying float vA; void main(){ vec2 d=gl_PointCoord-.5; float r=length(d); float a=smoothstep(.5,0.,r); a+= .5*smoothstep(.06,0.,abs(d.x))*smoothstep(.5,0.,abs(d.y))*0.6 + .5*smoothstep(.06,0.,abs(d.y))*smoothstep(.5,0.,abs(d.x))*0.6;
        gl_FragColor=vec4(vec3(1.,.93,.8)*a*vA,1.); }`}),this.stars=new $s(a,this.starMat),t.add(this.stars),this.moon=new kn(new bn({map:tv(),transparent:!0,depthWrite:!1})),this.moon.scale.setScalar(9),this.moon.position.set(9,14,-30),t.add(this.moon);let l=jx();this.lanterns=[];for(let f=0;f<46;f++){let h=new kn(new bn({map:l,transparent:!0,depthWrite:!1,blending:hn,opacity:.95})),g=-4-Math.random()*26,_=1+-g*.06;h.scale.set(.55*_,.82*_,1),h.position.set((Math.random()-.5)*(18+-g*1.2),(Math.random()-.5)*40,g),t.add(h),this.lanterns.push({m:h,v:.18+Math.random()*.3,sw:Math.random()*6.28,base:h.position.x,fl:Math.random()*6})}let c=260,u=new Float32Array(c*3);for(let f=0;f<c;f++)u[f*3]=(Math.random()-.5)*26,u[f*3+1]=(Math.random()-.5)*30,u[f*3+2]=-2-Math.random()*8;let d=new Fe;d.setAttribute("position",new oi(u,3)),this.dust=new $s(d,new Xs({size:.09,map:Lc("rgba(255,235,190,1)","rgba(255,190,90,.4)"),transparent:!0,depthWrite:!1,blending:hn,color:16766346,opacity:.7})),t.add(this.dust)}buildDay(){let t=this.scene;this.moon=new kn(new bn({map:iv(),transparent:!0,depthWrite:!1,opacity:.9})),this.moon.scale.setScalar(16),this.moon.position.set(9,14,-30),t.add(this.moon);let e=Im();this.bokeh=[];for(let l=0;l<34;l++){let c=new kn(new bn({map:e,transparent:!0,depthWrite:!1,color:l%3?15317338:16777215,opacity:.18+Math.random()*.2})),u=-6-Math.random()*20,d=.6+Math.random()*1.6;c.scale.setScalar(d),c.position.set((Math.random()-.5)*(16+-u),(Math.random()-.5)*40,u),t.add(c),this.bokeh.push({m:c,v:.05+Math.random()*.12,p:Math.random()*6.28,o:c.material.opacity})}let i=kf(),n=[15899167,16761370,14037868,15224938,16230584,16777215];this.lanterns=[];for(let l=0;l<54;l++){let c=new kn(new bn({map:i,transparent:!0,depthWrite:!1,color:n[l%n.length],alphaTest:.05})),u=-3-Math.random()*18,d=.18+Math.random()*.16;c.scale.set(d,d*1.4,1),c.position.set((Math.random()-.5)*(14+-u*1.1),(Math.random()-.5)*40,u),t.add(c),this.lanterns.push({m:c,v:-(.25+Math.random()*.35),sw:Math.random()*6.28,base:c.position.x,fl:Math.random()*6,rot:(Math.random()-.5)*2})}let r=200,o=new Float32Array(r*3);for(let l=0;l<r;l++)o[l*3]=(Math.random()-.5)*26,o[l*3+1]=(Math.random()-.5)*30,o[l*3+2]=-2-Math.random()*8;let a=new Fe;a.setAttribute("position",new oi(o,3)),this.dust=new $s(a,new Xs({size:.07,map:Im(),transparent:!0,depthWrite:!1,color:13210158,opacity:.55})),t.add(this.dust)}resize(){let t=innerWidth,e=innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix();let i=40*Math.tan(wc.degToRad(27.5)),n=i*(t/e);this.moonX=n*(t>e?.72:.6),this.moon.position.x=this.moonX,this.moonY=i*(t>e?.62:.6)}setScroll(t){this.scroll=t}setPointer(t,e){this.px=t,this.py=e}pulse(){this.boost=1}loop(){if(!this.running||document.hidden)return;requestAnimationFrame(this.loop);let t=(performance.now()-this.t0)/1e3;this.boost*=.985;let e=this.camera;e.position.x+=(this.px*1.2-e.position.x)*.04,e.position.y+=(-this.scroll*16+this.py*.8-e.position.y)*.06,e.lookAt(e.position.x*.5,e.position.y+1.5,-30),this.starMat&&(this.starMat.uniforms.uT.value=t),this.bokeh&&this.bokeh.forEach(n=>{n.m.position.y+=n.v*.016,n.m.position.y>e.position.y+22&&(n.m.position.y=e.position.y-22),n.m.position.y<e.position.y-24&&(n.m.position.y=e.position.y+20),n.m.material.opacity=n.o*(.7+.3*Math.sin(t*.8+n.p))}),this.moon.position.y=this.moonY-this.scroll*6,this.lanterns.forEach(n=>{n.m.position.y+=n.v*(1+this.boost*3)*.016,n.m.position.x=n.base+Math.sin(t*.35+n.sw)*.6,n.m.position.y>e.position.y+22&&(n.m.position.y=e.position.y-22),n.m.position.y<e.position.y-24&&(n.m.position.y=e.position.y+20),this.light?n.m.material.rotation=n.fl+t*n.rot:n.m.material.opacity=.75+.25*Math.sin(t*3+n.fl)});let i=this.dust.geometry.attributes.position.array;for(let n=1;n<i.length;n+=3)i[n]+=this.light?-.004:.006,i[n]>e.position.y+15&&(i[n]=e.position.y-15),i[n]<e.position.y-16&&(i[n]=e.position.y+14);this.dust.geometry.attributes.position.needsUpdate=!0,this.renderer.render(this.scene,e)}};var Gt=(s,t=document)=>t.querySelector(s),tr=(s,t=document)=>[...t.querySelectorAll(s)],rv=()=>document.documentElement.lang;var mo;function os(s=.18,t=523){try{mo=mo||new(window.AudioContext||window.webkitAudioContext);let e=mo.currentTime,i=mo.createGain();i.gain.value=s,i.connect(mo.destination),[[.5,1,4],[1,.8,3.2],[1.19,.5,2.6],[1.56,.45,2],[2,.35,1.6],[2.74,.25,1.2],[3,.2,1],[4.07,.12,.7]].forEach(([n,r,o])=>{let a=mo.createOscillator(),l=mo.createGain();a.type="sine",a.frequency.value=t*n,l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(r,e+.006),l.gain.exponentialRampToValueAtTime(1e-4,e+o),a.connect(l),l.connect(i),a.start(e),a.stop(e+o+.1)})}catch{}}function Ia(s=30,t){let e=["#F29A1F","#FFC21A","#C8102E","#E8506A","#FBE7AE"];for(let i=0;i<s;i++){let n=document.createElement("i");n.className="petal",n.style.background=e[i%e.length];let r=t?t.x:Math.random()*innerWidth,o=t?t.y:-30;n.style.left=r+"px",n.style.top=o+"px",document.body.appendChild(n);let a=(Math.random()-.5)*(t?600:200),l=t?-200-Math.random()*300:0,c=3200+Math.random()*2400;n.animate([{transform:"translate(0,0) rotate(0deg)",opacity:1},{transform:`translate(${a*.6}px,${l}px) rotate(${Math.random()*360}deg)`,opacity:1,offset:t?.25:.1},{transform:`translate(${a}px,${innerHeight+80-o}px) rotate(${Math.random()*900}deg)`,opacity:.9}],{duration:c,easing:"cubic-bezier(.2,.6,.4,1)",delay:Math.random()*400}).onfinish=()=>n.remove()}}function ov(s,t){let e=s.getContext("2d"),i=[],n=!1,r=0,o=0,a=0,l=()=>{let f=s.getBoundingClientRect(),h=Math.min(devicePixelRatio||1,2);s.width=f.width*h,s.height=f.height*h,e.setTransform(h,0,0,h,0,0)};l(),addEventListener("resize",l);let c=t?["#C21E3A","#E07A1F","#B07A2A","#8E44AD","#D6336C","#1F9E8A"]:["#FBE7AE","#F29A1F","#E8506A","#FFD86B","#FFFFFF","#C9A2FF"];function u(f,h){let g=c[Math.random()*c.length|0],_=70+(Math.random()*40|0);for(let m=0;m<_;m++){let p=m/_*Math.PI*2,v=1.6+Math.random()*2.6;i.push({x:f,y:h,vx:Math.cos(p)*v,vy:Math.sin(p)*v,l:1,c:g,tw:Math.random()<.3})}}function d(f){if(!n)return;requestAnimationFrame(d);let h=a?Math.min(3,(f-a)/16.67):1;a=f;let g=s.getBoundingClientRect(),_=g.width,m=g.height;e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.22)",e.fillRect(0,0,_,m),e.globalCompositeOperation=t?"source-over":"lighter",f-r>o&&(r=f,o=500+Math.random()*900,u(_*(.15+Math.random()*.7),m*(.12+Math.random()*.4))),i=i.filter(p=>p.l>0);for(let p of i){p.vx*=Math.pow(.985,h),p.vy=p.vy*Math.pow(.985,h)+.035*h,p.x+=p.vx*h,p.y+=p.vy*h,p.l-=.011*h;let v=p.tw?p.l*(Math.random()<.5?1:.2):p.l;e.fillStyle=p.c,e.globalAlpha=Math.max(v,0),e.beginPath(),e.arc(p.x,p.y,1.8,0,7),e.fill()}e.globalAlpha=1}return{start(){n||(n=!0,requestAnimationFrame(d))},stop(){n=!1},boom:u}}function go(s,t,e,i,n){let r=t,o=()=>(r=r*16807%2147483647,(r-1)/2147483646),a=1200,l=420,c=l*(.55+o()*.08),u=`M0 ${l} L0 ${c} `,d="",f=(g,_,m,p)=>`L${g-m/2} ${_} C${g-m/2} ${_-p*.55} ${g-m*.12} ${_-p*.72} ${g} ${_-p} C${g+m*.12} ${_-p*.72} ${g+m/2} ${_-p*.55} ${g+m/2} ${_} `,h=0;for(;h<a;){let g=o();if(g<.22){let _=120+o()*90,m=c-80-o()*60,p=h+_/2;u+=`L${h} ${c} L${h} ${m} `,u+=`L${p-_*.31} ${m} `+f(p,m,_*.62,70+o()*40),u+=`L${h+_} ${m} L${h+_} ${c} `;for(let v=0;v<3;v++)d+=`<path d="M${h+_*(.2+v*.3)-7} ${m+46} v-14 a7 7 0 0 1 14 0 v14z" fill="${i}" opacity="${.5+o()*.5}"/>`;h+=_}else if(g<.55){let _=1+(o()*3|0);for(let m=0;m<_;m++){let p=40+o()*26,v=40+o()*30,S=c-18-v;u+=`L${h} ${c} L${h} ${c-18} L${h+4} ${c-18} L${h+4} ${S} L${h-2} ${S} `,u+=f(h+p/2,S,p+4,26+o()*14),u+=`L${h+p+2} ${S} L${h+p-4} ${S} L${h+p-4} ${c-18} L${h+p} ${c-18} L${h+p} ${c} `,o()<.6&&(d+=`<path d="M${h+p/2-6} ${c-20} v-${v*.5} a6 6 0 0 1 12 0 v${v*.5}z" fill="${i}" opacity="${.35+o()*.5}"/>`),h+=p+6}}else if(g<.7){let _=22+o()*10,m=150+o()*90;u+=`L${h} ${c} L${h} ${c-m} L${h-6} ${c-m} L${h-6} ${c-m-8} `,u+=f(h+_/2,c-m-8,_+12,30),u+=`L${h+_+6} ${c-m-8} L${h+_+6} ${c-m} L${h+_} ${c-m} L${h+_} ${c} `,h+=_+4}else{let _=60+o()*120,m=c-30-o()*30;u+=`L${h} ${c} L${h} ${m} `;for(let p=h;p<h+_-12;p+=16)u+=`L${p} ${m} L${p} ${m-10} L${p+9} ${m-10} L${p+9} ${m} `;u+=`L${h+_} ${m} L${h+_} ${c} `,o()<n&&(d+=`<rect x="${h+_/2-5}" y="${m+12}" width="10" height="14" rx="5" fill="${i}" opacity="${.3+o()*.5}"/>`),h+=_}}u+=`L${a} ${c} L${a} ${l} Z`,s.innerHTML=`<svg viewBox="0 0 ${a} ${l}" preserveAspectRatio="xMidYMax slice"><path d="${u}" fill="${e}"/>${d}</svg>`}function av(s,t=6,e="#D9A84E"){let i="";for(let n=0;n<t;n++){let r=40+n*26,o=8+n*4,a=6+n*1.6,l=12+n*2.6;for(let c=0;c<o;c++){let u=c/o*360;i+=`<ellipse cx="200" cy="${200-r}" rx="${a}" ry="${l}" transform="rotate(${u} 200 200)" fill="none" stroke="${e}" stroke-width="${n%2?1:1.4}" opacity="${.85-n*.1}"/>`}i+=`<circle cx="200" cy="200" r="${r+l+4}" fill="none" stroke="${e}" stroke-width=".8" stroke-dasharray="${n%2?"2 5":"0"}" opacity=".5"/>`}s.innerHTML=`<svg viewBox="0 0 400 400">${i}</svg>`}function Dc(s=80,t="#F29A1F",e="#FFC21A"){let i="";for(let n=0;n<4;n++){let r=14+n*2,o=36-n*8;for(let a=0;a<r;a++){let l=a/r*360+n*11;i+=`<ellipse cx="50" cy="${50-o*.55}" rx="${7-n}" ry="${o*.55}" transform="rotate(${l} 50 50)" fill="${n%2?e:t}" stroke="rgba(120,40,0,.25)" stroke-width=".6"/>`}}return`<svg viewBox="0 0 100 100" width="${s}" height="${s}">${i}<circle cx="50" cy="50" r="6" fill="#B85C00"/></svg>`}function lv(s,t,e){let i=["d","h","m","s"];s.innerHTML=i.map((a,l)=>`<div class="fc-unit"><div class="fc-digits" data-u="${a}"></div><small>${e[l]}</small></div>`).join("");let n={};i.forEach(a=>{let l=s.querySelector(`[data-u="${a}"]`);n[a]=[];for(let c=0;c<(a==="d"?3:2);c++){let u=document.createElement("div");u.className="flip",u.innerHTML='<b class="t"><span>0</span></b><b class="b"><span>0</span></b><b class="ft"><span>0</span></b><b class="fb"><span>0</span></b>',l.appendChild(u),n[a].push({f:u,v:"0"})}});let r=(a,l)=>{if(a.v===l)return;let c=a.f,u=a.v;a.v=l,c.querySelector(".t span").textContent=l,c.querySelector(".ft span").textContent=u,c.querySelector(".fb span").textContent=l,c.querySelector(".b span").textContent=u,c.classList.remove("go"),c.offsetWidth,c.classList.add("go"),clearTimeout(a.to),a.to=setTimeout(()=>{c.querySelector(".b span").textContent=l,c.classList.remove("go")},620)};function o(){let a=Math.max(0,Math.floor((t-Date.now())/1e3)),l={d:String(Math.floor(a/86400)).padStart(3,"0"),h:String(Math.floor(a%86400/3600)).padStart(2,"0"),m:String(Math.floor(a%3600/60)).padStart(2,"0"),s:String(a%60).padStart(2,"0")};i.forEach(c=>n[c].forEach((u,d)=>r(u,l[c][d]))),setTimeout(o,1e3-Date.now()%1e3)}o()}function cv(s,t){let e=s.getContext("2d"),i=!1,n=!1,r=0,o=!0,a=-.3;function l(){let f=s.getBoundingClientRect(),h=Math.min(devicePixelRatio||1,2);s.width=f.width*h,s.height=f.height*h,e.setTransform(h,0,0,h,0,0),e.globalCompositeOperation="source-over";let g=f.width,_=f.height,m=e.createLinearGradient(0,0,g,_);m.addColorStop(0,"#9C7426"),m.addColorStop(.3,"#F3D58A"),m.addColorStop(.5,"#C9963F"),m.addColorStop(.75,"#FBE7AE"),m.addColorStop(1,"#8E6420"),e.fillStyle=m,e.fillRect(0,0,g,_);for(let v=0;v<500;v++)e.fillStyle=`rgba(255,255,255,${Math.random()*.4})`,e.fillRect(Math.random()*g,Math.random()*_,1.3,1.3);e.strokeStyle="rgba(90,40,10,.18)",e.lineWidth=1;for(let v=-_;v<g;v+=14)e.beginPath(),e.moveTo(v,0),e.lineTo(v+_,_),e.stroke();e.strokeStyle="rgba(90,17,30,.55)",e.lineWidth=1.2,e.strokeRect(10,10,g-20,_-20),e.strokeRect(15,15,g-30,_-30),e.fillStyle="#5A111E",e.textAlign="center",e.textBaseline="middle";let p=rv()==="hi";e.font=p?'30px "Rozha One"':"600 22px Cinzel",e.fillText(p?"\u0936\u0941\u092D \u0924\u093F\u0925\u093F":"The Date",g/2,_/2-14),e.font=p?'17px "Tiro Devanagari Hindi"':'italic 19px "Cormorant Garamond"',e.fillText(p?"\u0909\u0902\u0917\u0932\u0940 \u0938\u0947 \u0916\u0941\u0930\u091A\u0947\u0902":"scratch with your finger",g/2,_/2+22)}function c(f){let h=s.getBoundingClientRect();e.globalCompositeOperation="destination-out";let g=f.clientX-h.left,_=f.clientY-h.top,m=e.createRadialGradient(g,_,0,g,_,26);m.addColorStop(0,"rgba(0,0,0,1)"),m.addColorStop(.7,"rgba(0,0,0,1)"),m.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=m,e.beginPath(),e.arc(g,_,26,0,7),e.fill(),++r%6===0&&u()}function u(){let f=e.getImageData(0,0,s.width,s.height).data,h=0,g=0;for(let _=3;_<f.length;_+=148)g++,f[_]<40&&h++;!i&&h/g>.42&&(i=!0,s.classList.add("done"),t&&t())}s.addEventListener("pointerdown",f=>{n=!0,o=!1,s.setPointerCapture(f.pointerId),c(f)}),s.addEventListener("pointermove",f=>{(n||f.buttons&1)&&(o=!1,c(f))}),s.addEventListener("pointerup",()=>{n=!1,u()}),s.addEventListener("pointercancel",()=>n=!1);let d=s.parentElement.querySelector(".glint");return{paint:l,isDone:()=>i,reveal(){i||(i=!0,s.classList.add("done"),t&&t())}}}function hv(s,t,e){let i=s.getContext("2d"),n,r,o=[],a=-1,l=0,c=!1,u=null,d=0,f=p=>[16*Math.pow(Math.sin(p),3),13*Math.cos(p)-5*Math.cos(2*p)-2*Math.cos(3*p)-Math.cos(4*p)];function h(){let p=s.getBoundingClientRect(),v=Math.min(devicePixelRatio||1,2);n=p.width,r=p.height,s.width=n*v,s.height=r*v,i.setTransform(v,0,0,v,0,0),o=[];for(let y=0;y<n*r/1100;y++)o.push({x:Math.random()*n,y:Math.random()*r,r:Math.random()*1.1+.2,p:Math.random()*6.28});let S=Math.min(n,r)/38;e.forEach(y=>{let b=f(y.t);y.x=n/2+b[0]*S,y.y=r/2-b[1]*S+8})}function g(p){if(requestAnimationFrame(g),!c)return;i.clearRect(0,0,n,r),o.forEach(y=>{i.fillStyle=`rgba(255,246,220,${.2+.5*(.5+.5*Math.sin(p/800+y.p))})`,i.beginPath(),i.arc(y.x,y.y,y.r,0,7),i.fill()}),d||(d=p),l=Math.min(1,(p-d)/2800);let v=Math.min(n,r)/38;i.strokeStyle="rgba(243,213,138,.55)",i.lineWidth=1.1,i.shadowColor="#F3D58A",i.shadowBlur=8,i.beginPath();let S=Math.floor(160*l);for(let y=0;y<=S;y++){let b=-Math.PI+y/160*Math.PI*2,T=f(b),x=n/2+T[0]*v,M=r/2-T[1]*v+8;y?i.lineTo(x,M):i.moveTo(x,M)}if(i.stroke(),i.shadowBlur=0,e.forEach((y,b)=>{if(!(l>(y.t+Math.PI)/(2*Math.PI)-.02))return;let x=1+.3*Math.sin(p/450+b),M=(b===a?6:4)*x,C=i.createRadialGradient(y.x,y.y,0,y.x,y.y,M*6);C.addColorStop(0,"rgba(255,236,170,.95)"),C.addColorStop(1,"rgba(255,236,170,0)"),i.fillStyle=C,i.beginPath(),i.arc(y.x,y.y,M*6,0,7),i.fill(),i.fillStyle="#FFF8E0",i.beginPath(),i.arc(y.x,y.y,M*.6,0,7),i.fill()}),!u&&Math.random()<.005&&(u={x:Math.random()*n*.6,y:Math.random()*r*.3,l:0}),u){u.l+=7;let y=Math.max(0,1-u.l/300);i.strokeStyle=`rgba(255,240,200,${y})`,i.lineWidth=1.5,i.beginPath(),i.moveTo(u.x+u.l,u.y+u.l*.4),i.lineTo(u.x+u.l-60,u.y+(u.l-60)*.4),i.stroke(),y<=0&&(u=null)}}function _(p){let v=s.getBoundingClientRect(),S=p.clientX-v.left,y=p.clientY-v.top,b=-1,T=1e9;return e.forEach((x,M)=>{let C=(x.x-S)**2+(x.y-y)**2;C<T&&(T=C,b=M)}),T<1296?b:-1}function m(p){if(a=p,p<0){t.classList.remove("show");return}let v=e[p];t.textContent=rv()==="hi"?v.hi:v.en,t.style.left=Math.min(Math.max(v.x,100),n-100)+"px",t.style.top=v.y+"px",t.classList.add("show")}return s.addEventListener("click",p=>m(_(p))),s.addEventListener("pointermove",p=>{if(p.pointerType==="mouse"){let v=_(p);v!==a&&m(v),s.style.cursor=v>=0?"pointer":"default"}}),h(),addEventListener("resize",h),requestAnimationFrame(g),{setVisible(p){c=p},refresh(){a>=0&&m(a)}}}function uv(s,t){let e=s.getBoundingClientRect(),i=document.createElement("div");i.className="fly-lantern",i.innerHTML='<div class="fl-body"></div><div class="fl-name"></div>',i.querySelector(".fl-name").textContent=t,i.style.left=e.left+e.width/2+"px",i.style.top=e.top+"px",document.body.appendChild(i);let n=(Math.random()-.5)*160;i.animate([{transform:"translate(-50%,0) scale(.6)",opacity:0},{transform:"translate(-50%,-60px) scale(1)",opacity:1,offset:.12},{transform:`translate(calc(-50% + ${n}px),${-e.top-260}px) scale(.35)`,opacity:0}],{duration:7e3,easing:"cubic-bezier(.3,.1,.5,1)"}).onfinish=()=>i.remove()}var Nc=[{k:"haldi",d:{en:"<b>Day 1</b> \xB7 Thursday, 28 January",hi:"<b>\u092A\u0939\u0932\u093E \u0926\u093F\u0928</b> \xB7 \u0917\u0941\u0930\u0941\u0935\u093E\u0930, 28 \u091C\u0928\u0935\u0930\u0940"},t:{en:"Haldi",hi:"\u0939\u0932\u094D\u0926\u0940"},tm:{en:"12:30 PM",hi:"\u0926\u094B\u092A\u0939\u0930 12:30 \u092C\u091C\u0947"},ds:{en:"Turmeric, laughter and the first blessings of the celebration.",hi:"\u0939\u0932\u094D\u0926\u0940 \u0915\u0940 \u0930\u0938\u094D\u092E, \u0939\u0901\u0938\u0940-\u0920\u093F\u0920\u094B\u0932\u0940 \u0914\u0930 \u0909\u0924\u094D\u0938\u0935 \u0915\u093E \u092E\u0902\u0917\u0932 \u0906\u0930\u0902\u092D\u0964"},ics:["20270128T070000Z","20270128T090000Z"]},{k:"bhajan",d:{en:"<b>Day 1</b> \xB7 Thursday, 28 January",hi:"<b>\u092A\u0939\u0932\u093E \u0926\u093F\u0928</b> \xB7 \u0917\u0941\u0930\u0941\u0935\u093E\u0930, 28 \u091C\u0928\u0935\u0930\u0940"},t:{en:"Bhajan Sandhya",hi:"\u092D\u091C\u0928 \u0938\u0902\u0927\u094D\u092F\u093E"},tm:{en:"7:00 PM",hi:"\u0938\u093E\u092F\u0902 7:00 \u092C\u091C\u0947"},ds:{en:"An evening of devotion, diyas and bhajans together.",hi:"\u0926\u0940\u092A\u094B\u0902 \u0915\u0940 \u0930\u094B\u0936\u0928\u0940 \u092E\u0947\u0902 \u092D\u0915\u094D\u0924\u093F \u0914\u0930 \u092D\u091C\u0928\u094B\u0902 \u0915\u0940 \u092A\u093E\u0935\u0928 \u0938\u0902\u0927\u094D\u092F\u093E\u0964"},ics:["20270128T133000Z","20270128T160000Z"]},{k:"mayra",d:{en:"<b>Day 2</b> \xB7 Friday, 29 January",hi:"<b>\u0926\u0942\u0938\u0930\u093E \u0926\u093F\u0928</b> \xB7 \u0936\u0941\u0915\u094D\u0930\u0935\u093E\u0930, 29 \u091C\u0928\u0935\u0930\u0940"},t:{en:"Mayra",hi:"\u092E\u093E\u092F\u0930\u093E"},tm:{en:"10:00 AM",hi:"\u092A\u094D\u0930\u093E\u0924\u0903 10:00 \u092C\u091C\u0947"},ds:{en:"The maternal family arrives with love, gifts and blessings.",hi:"\u0928\u0928\u093F\u0939\u093E\u0932 \u092A\u0915\u094D\u0937 \u0915\u093E \u0938\u094D\u0928\u0947\u0939, \u0909\u092A\u0939\u093E\u0930 \u0914\u0930 \u0906\u0936\u0940\u0930\u094D\u0935\u093E\u0926 \u092D\u0930\u093E \u092E\u093E\u092F\u0930\u093E\u0964"},ics:["20270129T043000Z","20270129T063000Z"]},{k:"sangeet",d:{en:"<b>Day 2</b> \xB7 Friday, 29 January",hi:"<b>\u0926\u0942\u0938\u0930\u093E \u0926\u093F\u0928</b> \xB7 \u0936\u0941\u0915\u094D\u0930\u0935\u093E\u0930, 29 \u091C\u0928\u0935\u0930\u0940"},t:{en:"Sangeet",hi:"\u0938\u0902\u0917\u0940\u0924"},tm:{en:"6:00 PM",hi:"\u0938\u093E\u092F\u0902 6:00 \u092C\u091C\u0947"},ds:{en:"Dhol, dance and a night everyone will talk about.",hi:"\u0922\u094B\u0932, \u0917\u0940\u0924 \u0914\u0930 \u0928\u0943\u0924\u094D\u092F \u0938\u0947 \u0938\u091C\u0940 \u092F\u093E\u0926\u0917\u093E\u0930 \u0936\u093E\u092E\u0964"},ics:["20270129T123000Z","20270129T163000Z"]},{k:"carnival",d:{en:"<b>Day 3</b> \xB7 Saturday, 30 January",hi:"<b>\u0924\u0940\u0938\u0930\u093E \u0926\u093F\u0928</b> \xB7 \u0936\u0928\u093F\u0935\u093E\u0930, 30 \u091C\u0928\u0935\u0930\u0940"},t:{en:"Carnival",hi:"\u0915\u093E\u0930\u094D\u0928\u093F\u0935\u0932"},tm:{en:"10:00 AM",hi:"\u092A\u094D\u0930\u093E\u0924\u0903 10:00 \u092C\u091C\u0947"},ds:{en:"Games, food stalls and fun for every age.",hi:"\u0916\u0947\u0932, \u0916\u093C\u093E\u0928-\u092A\u093E\u0928 \u0915\u0947 \u0938\u094D\u091F\u0949\u0932 \u0914\u0930 \u0939\u0930 \u0909\u092E\u094D\u0930 \u0915\u0947 \u0932\u093F\u090F \u092E\u0938\u094D\u0924\u0940\u0964"},ics:["20270130T043000Z","20270130T073000Z"]},{k:"baraat",d:{en:"<b>Day 3</b> \xB7 Saturday, 30 January",hi:"<b>\u0924\u0940\u0938\u0930\u093E \u0926\u093F\u0928</b> \xB7 \u0936\u0928\u093F\u0935\u093E\u0930, 30 \u091C\u0928\u0935\u0930\u0940"},t:{en:"Baraat & Reception",hi:"\u092C\u093E\u0930\u093E\u0924 \u090F\u0935\u0902 \u0930\u093F\u0938\u0947\u092A\u094D\u0936\u0928"},tm:{en:"7:00 PM",hi:"\u0938\u093E\u092F\u0902 7:00 \u092C\u091C\u0947"},ds:{en:"The baraat arrives and the grand reception begins.",hi:"\u092C\u093E\u0930\u093E\u0924 \u0915\u093E \u0906\u0917\u092E\u0928 \u0914\u0930 \u092D\u0935\u094D\u092F \u0938\u094D\u0935\u093E\u0917\u0924 \u0938\u092E\u093E\u0930\u094B\u0939\u0964"},ics:["20270130T133000Z","20270130T173000Z"]}],La=s=>`<svg viewBox="0 0 400 380" preserveAspectRatio="xMidYMid slice" style="inset:0;width:100%;height:100%">${s}</svg>`,Gf=(s,t,e,i,n="")=>`<g class="${n}"><svg x="${t}" y="${e}" width="${i}" height="${i}" viewBox="0 0 100 100">${s.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")}</svg></g>`;function fv(s,t,e,i,n){let r="";for(let o=0;o<e;o++)r+=`<path d="M${s} ${t} L${s-14} ${t-400} L${s+14} ${t-400}Z" fill="${i}" opacity="${n}" transform="rotate(${o*360/e} ${s} ${t})"/>`;return`<g class="spin">${r}</g>`}var KE=(s="#2F6B1E")=>{let t='<path d="M-10 14 Q200 40 410 14" stroke="#7A3B0B" stroke-width="2" fill="none"/>';for(let e=0;e<16;e++){let i=e*27+2,n=14+Math.sin(e/15*Math.PI)*22;t+=`<path class="wave" style="animation-delay:${-e*.13}s" d="M${i} ${n} q8 18 0 40 q-8 -22 0 -40z" fill="${e%2?s:"#3E8A28"}"/>`}return t},QE={haldi(){let s="";for(let t=0;t<7;t++)s+=`<circle class="drop" style="animation-delay:${t*.23}s" cx="${170+t*10}" cy="${215-t%3*10}" r="${3+t%3}" fill="#FFD23F"/>`;return La(fv(200,190,22,"#FFF3B0",.18)+KE()+Gf(Dc(100),30,80,92,"spin")+Gf(Dc(100,"#E8590C","#F59F00"),290,64,80,"spin-r")+Gf(Dc(100),300,210,60,"spin")+Gf(Dc(100,"#E8590C","#F59F00"),20,220,56,"spin-r")+`<g class="bob"><ellipse cx="200" cy="262" rx="92" ry="18" fill="#9C6A1A"/><path d="M108 262 Q112 340 200 344 Q288 340 292 262Z" fill="url(#brass)"/><ellipse cx="200" cy="262" rx="84" ry="14" fill="#F7B500"/><ellipse cx="190" cy="258" rx="40" ry="6" fill="#FFD84D" opacity=".8"/>
      <path d="M130 300 Q200 316 270 300" stroke="#F3D58A" stroke-width="3" fill="none" opacity=".6"/></g>${s}
      <defs><linearGradient id="brass" x1="0" x2="1"><stop offset="0" stop-color="#8E5A12"/><stop offset=".5" stop-color="#E7B34A"/><stop offset="1" stop-color="#8E5A12"/></linearGradient></defs>`)},bhajan(){let s=(i,n)=>`<g class="swing" style="animation-delay:${n}s"><line x1="${i}" y1="0" x2="${i}" y2="70" stroke="#D9A84E" stroke-width="2"/><path d="M${i-22} 118 Q${i-20} 74 ${i} 70 Q${i+20} 74 ${i+22} 118Z" fill="url(#bg2)"/><rect x="${i-26}" y="116" width="52" height="6" rx="3" fill="#B88B33"/><circle cx="${i}" cy="128" r="5" fill="#E8C46C"/></g>`,t=i=>`<g><path d="M${i-22} 330 Q${i} 352 ${i+22} 330 Z" fill="#C2772A"/><path d="M${i-22} 330 Q${i} 340 ${i+22} 330" fill="#7A3B0B"/><ellipse cx="${i}" cy="300" rx="26" ry="34" fill="url(#halo)"/><path class="flick" d="M${i} 302 q9 14 0 26 q-9 -12 0 -26z" fill="#FFD27A"/><path class="flick" d="M${i} 312 q4 8 0 14 q-4 -6 0 -14z" fill="#fff"/></g>`,e="";for(let i=0;i<12;i++)e+=`<circle class="rise" style="animation-delay:${-i*.37}s" cx="${40+i*30}" cy="330" r="1.8" fill="#FFD27A"/>`;return La(`<defs><radialGradient id="halo"><stop offset="0" stop-color="#FFC266" stop-opacity=".7"/><stop offset="1" stop-color="#FFC266" stop-opacity="0"/></radialGradient>
      <linearGradient id="bg2" x1="0" x2="1"><stop offset="0" stop-color="#8E6420"/><stop offset=".5" stop-color="#F3D58A"/><stop offset="1" stop-color="#8E6420"/></linearGradient></defs>
      <circle cx="200" cy="170" r="120" fill="url(#halo)" opacity=".5"/><circle cx="200" cy="170" r="92" fill="none" stroke="#D9A84E" stroke-opacity=".3" stroke-dasharray="3 7"/>
      ${s(90,0)}${s(200,-.8)}${s(310,-1.6)}${e}${[70,135,200,265,330].map(t).join("")}`)},mayra(){let s=(e,i,n,r,o,a,l)=>`<g class="bob" style="animation-delay:${l}s"><rect x="${e}" y="${i}" width="${n}" height="${r}" rx="4" fill="${o}"/><rect x="${e-4}" y="${i-10}" width="${n+8}" height="14" rx="3" fill="${o}" style="filter:brightness(1.15)"/><rect x="${e+n/2-5}" y="${i-10}" width="10" height="${r+10}" fill="${a}"/>
      <path d="M${e+n/2} ${i-10} c-18 -24 -34 -6 -18 2 z M${e+n/2} ${i-10} c18 -24 34 -6 18 2 z" fill="${a}"/></g>`,t="";for(let e=0;e<14;e++)t+=`<g class="fall" style="animation-delay:${-e*.41}s;animation-duration:${4+e%4}s"><circle cx="${20+e*27}" cy="${-20-e%5*30}" r="${5+e%3}" fill="#F3D58A" stroke="#B88B33"/></g>`;return La(`${fv(200,200,18,"#FFD1E3",.12)}${t}${s(118,230,164,100,"#F3D58A","#C2185B",0)}${s(150,160,100,72,"#7A0F3A","#F3D58A",-.6)}${s(176,108,48,46,"#FBE7AE","#C2185B",-1.2)}
      <g class="spin"><circle cx="70" cy="90" r="34" fill="none" stroke="#FBE7AE" stroke-opacity=".5" stroke-dasharray="2 6"/></g><g class="spin-r"><circle cx="330" cy="110" r="44" fill="none" stroke="#FBE7AE" stroke-opacity=".4" stroke-dasharray="2 8"/></g>`)},sangeet(){let s="";["\u266A","\u266B","\u2669","\u266C","\u266A","\u266B"].forEach((e,i)=>s+=`<text class="rise" style="animation-delay:${-i*.7}s;animation-duration:5s" x="${50+i*60}" y="300" font-size="${26+i%3*8}" fill="#F7D6FF">${e}</text>`);let t='<g class="eq">';for(let e=0;e<20;e++)t+=`<rect style="animation-delay:${-(e*137%100)/100}s;animation-duration:${.6+e%5*.15}s" x="${10+e*19.5}" y="${290-e%4*10}" width="12" height="${40+e%4*10}" rx="3" fill="#E9A8FF" opacity=".55"/>`;return t+="</g>",La(`<defs><linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
      <g class="beam" style="transform-origin:40px 0"><path d="M40 0 L-40 380 L140 380Z" fill="url(#bm)" opacity=".35"/></g><g class="beam" style="transform-origin:360px 0;animation-delay:-2s"><path d="M360 0 L260 380 L440 380Z" fill="url(#bm)" opacity=".35"/></g>
      ${t}${s}<g class="bob"><rect x="120" y="170" width="160" height="80" rx="40" fill="#C2185B"/><ellipse cx="120" cy="210" rx="18" ry="40" fill="#F3D58A"/><ellipse cx="280" cy="210" rx="18" ry="40" fill="#F3D58A"/>
      <path d="M135 175 L160 245 L185 175 L210 245 L235 175 L260 245" stroke="#FBE7AE" stroke-width="2.5" fill="none"/><rect x="120" y="205" width="160" height="10" fill="#7A0F3A" opacity=".5"/></g>`)},carnival(){let s="",t="";for(let n=0;n<10;n++){let r=n/10*Math.PI*2,o=200+Math.cos(r)*110,a=190+Math.sin(r)*110;s+=`<line x1="200" y1="190" x2="${o}" y2="${a}" stroke="#FBE7AE" stroke-width="2"/>`,t+=`<circle cx="${o}" cy="${a}" r="11" fill="${["#FF6B6B","#FFD93D","#6BCB77","#4D96FF","#F78FB3"][n%5]}" stroke="#fff" stroke-width="2"/>`}let e='<path d="M-10 18 Q200 60 410 18" stroke="#fff" stroke-width="1.5" fill="none"/>';for(let n=0;n<14;n++){let r=n*30,o=18+Math.sin(n/13*Math.PI)*38;e+=`<path class="wave" style="animation-delay:${-n*.15}s" d="M${r} ${o} l14 0 l-7 22z" fill="${["#FF6B6B","#FFD93D","#6BCB77","#4D96FF","#F78FB3"][n%5]}"/>`}let i="";return[["#FF6B6B",50],["#FFD93D",340],["#F78FB3",80],["#4D96FF",310]].forEach(([n,r],o)=>i+=`<g class="rise" style="animation-delay:${-o*1.1}s;animation-duration:6s"><ellipse cx="${r}" cy="300" rx="16" ry="20" fill="${n}"/><path d="M${r} 320 q4 14 0 30" stroke="#fff" fill="none"/></g>`),La(`${e}<path d="M200 190 L130 360 M200 190 L270 360" stroke="#FBE7AE" stroke-width="5"/><g class="spin" style="animation-duration:18s"><circle cx="200" cy="190" r="110" fill="none" stroke="#FBE7AE" stroke-width="4"/><circle cx="200" cy="190" r="80" fill="none" stroke="#FBE7AE" stroke-width="1.5" opacity=".6"/>${s}${t}</g><circle cx="200" cy="190" r="10" fill="#FFD93D"/>${i}`)},baraat(){let s=(e,i,n,r)=>{let o=`<g class="burst" style="animation-delay:${r}s">`;for(let a=0;a<16;a++){let l=a/16*Math.PI*2;o+=`<circle style="animation-delay:${r}s" cx="${e+Math.cos(l)*34}" cy="${i+Math.sin(l)*34}" r="2.4" fill="${n}"/>`}return o+"</g>"},t="";for(let e=0;e<9;e++)t+=`<path d="M${140+e*15} ${120+Math.sin(e/8*Math.PI)*20} l4 10 l-4 10 l-4 -10z" fill="#FFF6D2" opacity=".9"/>`;return La(`<defs><radialGradient id="cg"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".8"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient></defs>
      ${s(70,90,"#FBE7AE",0)}${s(330,70,"#F78FB3",-.8)}${s(300,200,"#FFD93D",-1.6)}${s(90,210,"#FFFFFF",-1.2)}
      <g class="swing" style="animation-duration:5s"><line x1="200" y1="0" x2="200" y2="70" stroke="#D9A84E" stroke-width="2"/><circle cx="200" cy="120" r="80" fill="url(#cg)"/>
      <path d="M130 110 Q200 160 270 110" stroke="#F3D58A" stroke-width="5" fill="none"/><path d="M150 90 Q200 120 250 90" stroke="#F3D58A" stroke-width="4" fill="none"/>${t}
      ${[140,170,200,230,260].map(e=>`<rect x="${e-3}" y="88" width="6" height="16" fill="#FBE7AE"/><path class="flick" d="M${e} 74 q5 8 0 14 q-5 -6 0 -14z" fill="#FFD27A"/>`).join("")}</g>
      <path d="M0 380 L0 320 Q40 300 60 320 L60 300 Q100 250 140 300 L140 320 Q200 270 260 320 L260 300 Q300 250 340 300 L340 320 Q360 300 400 320 L400 380Z" fill="#22040B" opacity=".85"/>`)}};function dv(s,t){s.innerHTML=Nc.map((e,i)=>`
    <article class="poster pz-${e.k}" aria-label="${e.t.en}">
      <div class="p-art">${QE[e.k]()}</div>
      <div class="p-no">${String(i+1).padStart(2,"0")} / 06</div>
      <div class="p-body">
        <div class="p-day"><span class="en">${e.d.en}</span><span class="hi">${e.d.hi}</span></div>
        <h3 class="p-title"><span class="en">${e.t.en}</span><span class="hi">${e.t.hi}</span></h3>
        <div class="p-time"><span class="en">${e.tm.en}</span><span class="hi">${e.tm.hi}</span></div>
        <p class="p-desc"><span class="en">${e.ds.en}</span><span class="hi">${e.ds.hi}</span></p>
      </div>
    </article>`).join(""),t.innerHTML=Nc.map(()=>"<i></i>").join("")}function pv(s){let t=120+s*62,e=128,i=30,n=38,r=9,o=[];for(let h=0;h<=r;h++){let g=(-115+230*h/r)*Math.PI/180;o.push([t+s*Math.cos(g)*i*-1*-1*(s<0?-1:1)*(s<0,1)*1,e+Math.sin(g)*n])}let a=o.map(([h,g],_)=>{let m=(-115+230*_/r)*Math.PI/180;return[t+s*Math.cos(m)*i,e+Math.sin(m)*n]}),l=`M${120+s*34} 102 L${a[0][0].toFixed(1)} ${a[0][1].toFixed(1)}`;for(let h=1;h<a.length;h++){let g=(-115+230*(h-.5)/r)*Math.PI/180,_=t+s*Math.cos(g)*(i+7),m=e+Math.sin(g)*(n+7);l+=` Q${_.toFixed(1)} ${m.toFixed(1)} ${a[h][0].toFixed(1)} ${a[h][1].toFixed(1)}`}l+=` L${120+s*36} 152`;let c="",u=7;for(let h=0;h<=u;h++){let g=(-80+160*h/u)*Math.PI/180,_=t+s*Math.cos(g)*(i-11),m=e+Math.sin(g)*(n-12);c+=(h?" L":"M")+_.toFixed(1)+" "+m.toFixed(1)}let d="";for(let h=1;h<4;h++){let g=(-60+120*h/4)*Math.PI/180;d+=`M${(t+s*Math.cos(g)*(i-9)).toFixed(1)} ${(e+Math.sin(g)*(n-10)).toFixed(1)} L${(t+s*Math.cos(g)*(i-1)).toFixed(1)} ${(e+Math.sin(g)*(n-1)).toFixed(1)} `}let f=[.2,.5,.8].map(h=>{let g=(-115+230*h)*Math.PI/180;return`<circle cx="${(t+s*Math.cos(g)*(i+10)).toFixed(1)}" cy="${(e+Math.sin(g)*(n+10)).toFixed(1)}" r="2.2" fill="currentColor" stroke="none"/>`}).join("");return{d:l,fold:c,veins:d,dots:f}}function mv(s="g",{halo:t=!0,glow:e=!0,tone:i="dark"}={}){let n=`url(#${s}gold)`,r=pv(-1),o=pv(1),a=t?Array.from({length:36},(c,u)=>{let d=u/36*Math.PI*2,f=104,h=u%2?116:124;return`<line x1="${120+Math.cos(d)*f}" y1="${128+Math.sin(d)*f}" x2="${120+Math.cos(d)*h}" y2="${128+Math.sin(d)*h}"/>`}).join(""):"",l=t?Array.from({length:24},(c,u)=>`<ellipse cx="120" cy="32" rx="5" ry="10" transform="rotate(${u*15} 120 128)"/>`).join(""):"";return`<svg viewBox="0 0 240 256" xmlns="http://www.w3.org/2000/svg" aria-label="Shri Ganesh">
  <defs>
    ${i==="light"?`<linearGradient id="${s}gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C9922E"/><stop offset=".4" stop-color="#9A6418"/><stop offset=".7" stop-color="#7A4A0E"/><stop offset="1" stop-color="#B57E24"/></linearGradient>`:`<linearGradient id="${s}gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0B8"/><stop offset=".35" stop-color="#E8B84E"/><stop offset=".65" stop-color="#B8822A"/><stop offset="1" stop-color="#F3D27A"/></linearGradient>`}
    <radialGradient id="${s}aura" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE6A8" stop-opacity="${i==="light"?.9:.55}"/><stop offset=".6" stop-color="#FFC861" stop-opacity=".18"/><stop offset="1" stop-color="#FFC861" stop-opacity="0"/></radialGradient>
    ${e?`<filter id="${s}glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`:""}
  </defs>
  ${t?`<circle cx="120" cy="128" r="126" fill="url(#${s}aura)"/>
  <g class="g-halo" stroke="${n}" stroke-width="1.6" fill="none" opacity=".9">${a}<circle cx="120" cy="128" r="100"/><circle cx="120" cy="128" r="96" stroke-dasharray="2 5"/></g>
  <g class="g-petals" stroke="${n}" stroke-width="1" fill="none" opacity=".35">${l}</g>`:""}
  <g fill="none" stroke="${n}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" ${e?`filter="url(#${s}glow)"`:""}>
    <!-- mukut (crown) -->
    <circle cx="120" cy="30" r="4.5" fill="${n}"/>
    <path d="M120 35 C131 46 137 58 135 70 L105 70 C103 58 109 46 120 35 Z" fill="${n}" fill-opacity=".22"/>
    <path d="M113 58 Q120 50 127 58" stroke-width="2"/>
    <path d="M98 70 Q120 63 142 70 L146 84 Q120 77 94 84 Z" fill="${n}" fill-opacity=".3"/>
    <path d="M90 84 Q120 75 150 84 L153 97 Q120 89 87 97 Z" fill="${n}" fill-opacity=".18"/>
    <circle cx="120" cy="88" r="3.2" fill="${n}" stroke="none"/><circle cx="104" cy="90" r="2" fill="${n}" stroke="none"/><circle cx="136" cy="90" r="2" fill="${n}" stroke="none"/>
    <!-- head -->
    <path d="M88 97 C80 112 80 128 88 140"/>
    <path d="M152 97 C160 112 160 128 152 140"/>
    <!-- ears -->
    <g style="color:${i==="light"?"#9A6418":"#E8B84E"}">
    <path d="${r.d}" fill="${n}" fill-opacity=".12"/><path d="${r.fold}" stroke-width="2"/><path d="${r.veins}" stroke-width="1.4"/>${r.dots}
    <path d="${o.d}" fill="${n}" fill-opacity=".12"/><path d="${o.fold}" stroke-width="2"/><path d="${o.veins}" stroke-width="1.4"/>${o.dots}
    </g>
    <!-- tilak -->
    <path d="M120 99 L114 111 Q120 118 126 111 Z" fill="#C21E3A" stroke="#C21E3A" stroke-width="1.2"/>
    <path d="M104 104 Q120 98 136 104" stroke-width="1.8"/>
    <!-- eyes -->
    <path d="M96 124 Q105 116 114 124 Q105 129 96 124 Z" stroke-width="2.4"/>
    <path d="M126 124 Q135 116 144 124 Q135 129 126 124 Z" stroke-width="2.4"/>
    <circle cx="105" cy="123.5" r="2.4" fill="${n}" stroke="none"/><circle cx="135" cy="123.5" r="2.4" fill="${n}" stroke="none"/>
    <!-- cheeks / jaw -->
    <path d="M88 140 C92 152 102 156 110 152"/>
    <path d="M152 140 C148 152 138 156 130 152"/>
    <!-- trunk (vakratunda, curling to the left) -->
    <path d="M110 132 C108 160 110 182 98 202 C88 218 72 222 66 210 C61 199 72 190 80 197"/>
    <path d="M130 132 C132 162 126 190 112 210 C100 228 76 236 62 224"/>
    <path d="M111 150 Q120 154 129 150 M110 166 Q119 171 128 165 M106 182 Q114 188 123 181 M99 197 Q106 204 115 197" stroke-width="1.6"/>
    <!-- tusks: full on the left, broken on the right -->
    <path d="M100 150 Q88 168 96 184" stroke-width="3" fill="#FFF8E6" fill-opacity=".8"/>
    <path d="M140 150 Q146 158 144 165" stroke-width="3"/>
  </g>
</svg>`}oe.registerPlugin(ee);"scrollRestoration"in history&&(history.scrollRestoration="manual");var An=Object.assign({theme:"light",sheetUrl:"",whatsapp:"",stations:[],arrivalDates:["2027-01-27","2027-01-28","2027-01-29","2027-01-30"],departureDates:["2027-01-30","2027-01-31","2027-02-01"],mapUrl:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("Terapanth Bhawan Dholiya Nora"),countdownTo:"2027-01-30T19:00:00+05:30"},window.INVITE||{}),Ir=An.theme!=="dark",jE=An.mapUrl,tA=new Date(An.countdownTo).getTime();function vv(s){return An.sheetUrl?window.__send?window.__send(An.sheetUrl,s):fetch(An.sheetUrl,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(s)}):(console.warn("Invite: sheetUrl is empty in assets/config.js, form data is not being saved"),Promise.reject(new Error("no-sheet")))}var Om=document.documentElement,Nm=document.body,Wf=/[?&]reel=1/.test(location.search);Wf&&Nm.classList.add("reel");var yv=!Wf&&matchMedia("(prefers-reduced-motion: reduce)").matches,Sv=(()=>{try{let s=document.createElement("canvas");return!!(s.getContext("webgl2")||s.getContext("webgl"))}catch{return!1}})(),$n=Om.lang==="hi"||/\/hindi/i.test(location.pathname)?"hi":"en";/[?&]lang=hi/.test(location.search)&&($n="hi");/[?&]lang=en/.test(location.search)&&($n="en");var Vf=[];function eA(s){$n=s,Om.lang=s,document.title=s==="hi"?"\u0936\u093F\u0932\u094D\u092A\u0940 \u2764 \u0939\u0930\u094D\u0937\u093F\u0924 \xB7 \u0936\u0941\u092D \u0935\u093F\u0935\u093E\u0939 \xB7 30 \u091C\u0928\u0935\u0930\u0940 2027":"Shilpi & Harshit \xB7 Shubh Vivah \xB7 30 January 2027",tr(".pill button").forEach(t=>t.classList.toggle("on",t.dataset.lang===s)),Vf.forEach(t=>t()),ee.refresh()}tr(".pill button").forEach(s=>s.addEventListener("click",()=>eA(s.dataset.lang)));Om.lang=$n;tr(".pill button").forEach(s=>s.classList.toggle("on",s.dataset.lang===$n));var Na=Gt("#bgm"),Uc=Gt("#musicBtn");function Mv(){try{Na.volume=.55;let s=Na.play();s&&s.then&&s.then(()=>Uc.classList.add("show")).catch(()=>{})}catch{}}Na.addEventListener("error",()=>Uc.classList.remove("show"));Uc.addEventListener("click",()=>{Na.paused?(Na.play(),Uc.classList.remove("off")):(Na.pause(),Uc.classList.add("off"))});var Fc=Gt("#cursor");if(matchMedia("(pointer:fine)").matches){let s=oe.quickTo(Fc.querySelector("i"),"x",{duration:.1}),t=oe.quickTo(Fc.querySelector("i"),"y",{duration:.1}),e=oe.quickTo(Fc.querySelector("b"),"x",{duration:.45,ease:"power3"}),i=oe.quickTo(Fc.querySelector("b"),"y",{duration:.45,ease:"power3"});addEventListener("pointermove",n=>{s(n.clientX),t(n.clientY),e(n.clientX),i(n.clientY)}),document.addEventListener("pointerover",n=>Fc.classList.toggle("big",!!n.target.closest("button,a,canvas#scratch,canvas#starCanvas,#doorCanvas")))}var gv=Gt("#intro"),Fm=Gt("#loader"),iA=Gt("#lp"),nA=Fm.querySelector("circle"),as=null,Xn=null,Da=null,_v=!1;function Um(s){iA.textContent=Math.round(s*100)+"%",nA.style.strokeDashoffset=340*(1-s)}Um(.1);async function sA(){let s=Promise.all(['80px "Great Vibes"','40px "Rozha One"','40px "Yatra One"',"20px Cinzel",'20px "Tiro Devanagari Hindi"','20px "Cormorant Garamond"'].map(t=>document.fonts.load(t).catch(()=>{})));if(await Promise.race([s,new Promise(t=>setTimeout(t,2500))]),Um(.5),Sv&&!yv)try{as=new zf(Gt("#doorCanvas"),Object.assign({theme:Ir?"light":"dark"},Wf?{pr:2}:{})),window.__doors=as}catch(t){console.warn(t),as=null}if(Um(1),await new Promise(t=>setTimeout(t,350)),oe.to(Fm,{opacity:0,duration:.8,onComplete:()=>Fm.remove()}),!as){km(!0);return}oe.to(".intro-top",{opacity:1,duration:1.2,delay:.4}),oe.fromTo(".intro-bottom",{opacity:0,y:30},{opacity:1,y:0,duration:1.2,delay:.8,ease:"power3.out"}),addEventListener("pointermove",t=>as&&as.setPointer(t.clientX/innerWidth*2-1,-(t.clientY/innerHeight*2-1)))}var xv=!1;async function Bm(){xv||!as||(xv=!0,Mv(),os(.2,440),oe.to(".intro-ui",{opacity:0,duration:.5}),oe.to("#skipBtn",{opacity:0,duration:.4}),setTimeout(()=>os(.12,660),900),as.open(),oe.to(".flash",{opacity:1,duration:.9,delay:3.15,ease:"power2.in",onComplete:()=>km()}))}Gt("#openBtn").addEventListener("click",Bm);window.__open=Bm;Gt("#doorCanvas").addEventListener("click",Bm);Gt("#skipBtn").addEventListener("click",()=>{Mv(),oe.set(".flash",{opacity:1}),km()});function km(s){_v||(_v=!0,as&&(as.dispose(),as=null),Gt("#doorCanvas").remove(),oA(),rA(()=>aA()),oe.to(gv,{opacity:0,duration:1.2,ease:"power2.out",onComplete:()=>gv.remove()}))}function rA(s){let t=Gt("#ganesh"),e=Gt("#ganeshStage"),i=Gt("#gsText");t.insertAdjacentHTML("beforeend",mv("gl",{tone:Ir?"light":"dark",glow:!Ir})),window.__ganesh&&window.__ganesh(t),e.style.display="flex";let n=()=>Math.max(8,(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sat"))||0)+6);oe.set(t,{xPercent:-50,yPercent:-50,opacity:0,scale:.6}),oe.timeline({onComplete:()=>{e.remove(),i.remove(),t.classList.add("logo"),s&&s()}}).to(t,{opacity:1,scale:1,duration:1.4,ease:"power3.out"},.2).call(()=>os(.16,523),null,.4).call(()=>os(.1,784),null,1.1).fromTo(i,{opacity:0,y:14},{opacity:1,y:0,duration:1,ease:"power2.out"},.9).call(()=>Ia(30),null,1).to(i,{opacity:0,y:-10,duration:.6},3.6).to(e,{opacity:0,duration:1.1,ease:"power2.inOut"},3.8).to(t,{top:()=>n(),yPercent:0,width:50,duration:1.4,ease:"power3.inOut"},3.7).to(t.querySelector(".medal"),{opacity:1,duration:.6},4.6),t.addEventListener("click",()=>{Da?Da.scrollTo(0,{duration:2}):scrollTo({top:0,behavior:"smooth"})})}function oA(){if(Nm.classList.remove("locked"),Nm.classList.add("started"),scrollTo(0,0),Sv)try{Xn=new Hf(Gt("#sky"),Object.assign({theme:Ir?"light":"dark"},Wf?{pr:2}:{}))}catch(s){console.warn(s)}Xn||(Gt("#sky").style.background=Ir?"linear-gradient(180deg,#FFF9EF,#FCE9D6 55%,#F7CDB8)":"radial-gradient(ellipse at 50% 100%,#4a0f1c,#0D0612 70%)"),yv||(Da=new z0({lerp:.085,smoothWheel:!0}),Da.on("scroll",ee.update),oe.ticker.add(s=>Da.raf(s*1e3)),oe.ticker.lagSmoothing(0),window.__lenis=Da),addEventListener("pointermove",s=>Xn&&Xn.setPointer(s.clientX/innerWidth*2-1,-(s.clientY/innerHeight*2-1))),cA()}function aA(){let s=oe.timeline({delay:.6});s.fromTo("#skyline > .l1, #skyline > .l2, #skyline > .l3",{yPercent:40},{yPercent:0,duration:3,ease:"power3.out",stagger:.15},0).to(".lb",{scaleY:1,duration:1,ease:"power3.inOut"},0).fromTo("#seq1 .a",{opacity:0,y:14,filter:"blur(8px)"},{opacity:1,y:0,filter:"blur(0px)",duration:1.2,ease:"power2.out"},.6).fromTo("#seq1 .b",{opacity:0,filter:"blur(8px)"},{opacity:1,filter:"blur(0px)",duration:1,ease:"power2.out"},1.3).to("#seq1 p",{opacity:0,y:-10,filter:"blur(6px)",duration:.8,ease:"power2.in"},3.1).fromTo(".flare",{opacity:0,scaleX:.2},{opacity:1,scaleX:1,duration:.5,ease:"power2.out"},3.6).to(".flare",{opacity:0,duration:.9},4.1).fromTo(".names .n1",{opacity:0,y:40,scale:1.18,filter:"blur(18px)"},{opacity:1,y:0,scale:1,filter:"blur(0px)",duration:1.6,ease:"power3.out"},3.7).fromTo(".names .amp",{opacity:0,scale:.2,rotate:-30},{opacity:1,scale:1,rotate:0,duration:1,ease:"back.out(2)"},4.5).fromTo(".names .n2",{opacity:0,y:40,scale:1.18,filter:"blur(18px)"},{opacity:1,y:0,scale:1,filter:"blur(0px)",duration:1.6,ease:"power3.out"},4.8).fromTo(".h-meta",{opacity:0,y:16},{opacity:1,y:0,duration:1.2,ease:"power2.out"},6).call(()=>{Ia(Ir?14:26),Xn&&Xn.pulse()},null,5.2).to(".cue",{opacity:1,duration:1},6.8);let t=()=>{s.progress()<.7&&s.progress(.7),removeEventListener("wheel",t),removeEventListener("touchmove",t)};setTimeout(()=>{addEventListener("wheel",t,{passive:!0}),addEventListener("touchmove",t,{passive:!0})},1500)}function lA(s){s.querySelectorAll(":scope > span").forEach(t=>{let e=t.textContent.trim().split(/\s+/);t.innerHTML=e.map(i=>`<span class="word"><span class="${s.classList.contains("gold")?"gold":""}">${i}</span></span>`).join(" ")}),s.classList.remove("gold")}function cA(){oe.to(".progress",{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:.3,onUpdate:p=>Xn&&Xn.setScroll(p.progress)}}),oe.timeline({scrollTrigger:{trigger:"#hero",start:"top top",end:"bottom top",scrub:.6}}).to(".hero-inner",{yPercent:-18,opacity:.1,scale:.92,ease:"none"},0).to("#skyline .l1",{y:30,ease:"none"},0).to("#skyline .l2",{y:80,ease:"none"},0).to("#skyline .l3",{y:150,ease:"none"},0).to(".cue",{opacity:0,ease:"none"},0),oe.to(".lb",{scaleY:0,ease:"none",scrollTrigger:{trigger:"#hero",start:"top top",end:"35% top",scrub:.4}}),tr(".split").forEach(p=>{lA(p),oe.from(p.querySelectorAll(".word > span"),{yPercent:115,rotate:5,duration:1.1,ease:"power4.out",stagger:.07,scrollTrigger:{trigger:p,start:"top 86%"}})}),tr(".chap p, .chap .cal").forEach(p=>oe.from(p,{opacity:0,y:20,duration:1,delay:.3,scrollTrigger:{trigger:p,start:"top 90%"}}));let t=!1;oe.fromTo("#paper",{rotation:-1080,scale:.06,opacity:0},{rotation:-1.4,scale:1,opacity:1,ease:"power2.out",scrollTrigger:{trigger:"#news",start:"top 92%",end:"top 8%",scrub:.8,onUpdate:p=>{p.progress>.985&&!t&&(t=!0,oe.fromTo(".camflash",{opacity:.55},{opacity:0,duration:.7}),os(.06,880)),p.progress<.9&&(t=!1)}}}),av(Gt("#mandala"),7),tr(".jh").forEach((p,v)=>{oe.timeline({scrollTrigger:{trigger:p,start:"top 72%",toggleActions:"play none none reverse"},delay:v*.25}).from(p.querySelector(".jh-in"),{scale:.9,opacity:.3,duration:1.8,ease:"power2.out"},0).to(p.querySelector(".shut.l"),{rotateY:-108,duration:1.8,ease:"power3.inOut"},.1).to(p.querySelector(".shut.r"),{rotateY:108,duration:1.8,ease:"power3.inOut"},.1).from(p.querySelectorAll(".jh-in > *"),{y:20,opacity:0,stagger:.15,duration:.9,ease:"power2.out"},.9)}),oe.from(".and",{scale:0,rotate:-40,duration:1.2,ease:"back.out(2)",scrollTrigger:{trigger:"#fam",start:"top 55%"}});let e=Gt("#card"),i=cv(Gt("#scratch"),()=>{e.classList.add("revealed"),os(.16,587),setTimeout(()=>os(.1,880),220);let p=e.getBoundingClientRect();Ia(60,{x:p.left+p.width/2,y:p.top+p.height/2}),Xn&&Xn.pulse(),oe.from(e.querySelectorAll(".r1,.r2,.r3"),{rotateX:-90,opacity:0,y:20,stagger:.14,duration:.9,ease:"back.out(1.6)"})}),n=()=>{i.isDone()||i.paint()};n(),Vf.push(n),addEventListener("resize",n),oe.from(e,{rotateX:60,y:60,opacity:0,duration:1.4,ease:"power3.out",transformPerspective:800,scrollTrigger:{trigger:e,start:"top 88%"}});let r=Gt("#htrack"),o=Gt("#hcount");dv(r,o);let a=tr(".poster",r),l=tr("i",o),c=()=>r.scrollWidth-innerWidth,u=()=>{let p=innerWidth/2,v=0,S=1e9;a.forEach((y,b)=>{let T=y.getBoundingClientRect(),x=(T.left+T.width/2-p)/innerWidth;Math.abs(x)<S&&(S=Math.abs(x),v=b),oe.set(y,{rotateY:x*-26,scale:1-Math.min(Math.abs(x),1)*.12,z:-Math.abs(x)*100,opacity:1-Math.min(Math.abs(x),1)*.3})}),l.forEach((y,b)=>y.classList.toggle("on",b===v))};oe.to(r,{x:()=>-c(),ease:"none",scrollTrigger:{trigger:"#hwrap",start:"top top",end:()=>"+="+c()*1.15,pin:!0,scrub:.7,invalidateOnRefresh:!0,snap:{snapTo:1/(Nc.length-1),directional:!1,inertia:!1,duration:{min:.25,max:.6},delay:.1,ease:"power2.inOut"},onUpdate:u,onRefresh:u}}),u(),Gt("#calBtn").addEventListener("click",()=>{let p=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Shilpi Harshit//Wedding//EN","CALSCALE:GREGORIAN"];Nc.forEach((S,y)=>p.push("BEGIN:VEVENT",`UID:sh-${y}@shilpi-harshit`,"DTSTAMP:20261213T000000Z","DTSTART:"+S.ics[0],"DTEND:"+S.ics[1],`SUMMARY:${S.t.en} \xB7 Shilpi & Harshit`,"LOCATION:Terapanth Bhawan (Dholiya Nora)","END:VEVENT")),p.push("END:VCALENDAR");let v=document.createElement("a");v.href=URL.createObjectURL(new Blob([p.join(`\r
`)],{type:"text/calendar"})),v.download="Shilpi-Harshit-Wedding.ics",document.body.appendChild(v),v.click(),v.remove()}),lv(Gt("#fc"),tA,['<span class="en">DAYS</span><span class="hi">\u0926\u093F\u0928</span>','<span class="en">HOURS</span><span class="hi">\u0918\u0902\u091F\u0947</span>','<span class="en">MINUTES</span><span class="hi">\u092E\u093F\u0928\u091F</span>','<span class="en">SECONDS</span><span class="hi">\u0938\u0947\u0915\u0902\u0921</span>']),oe.from(".fc-unit",{y:40,opacity:0,rotateX:-60,stagger:.12,duration:1,ease:"power3.out",scrollTrigger:{trigger:"#fc",start:"top 88%"}}),Gt("#mapBtn").href=jE;let d=Gt("#route"),f=d.getTotalLength();d.style.strokeDasharray=f,d.style.strokeDashoffset=f,oe.to(d,{strokeDashoffset:0,ease:"none",scrollTrigger:{trigger:"#map",start:"top 80%",end:"center 45%",scrub:.6}}),oe.from("#pin",{y:-260,opacity:0,duration:1.3,ease:"bounce.out",scrollTrigger:{trigger:"#map",start:"top 55%"}}),oe.from(".vcard",{y:60,opacity:0,duration:1.2,ease:"power3.out",scrollTrigger:{trigger:".vcard",start:"top 92%"}}),Gt("#blessForm").addEventListener("submit",p=>{p.preventDefault();let v=p.target,S=Gt("#bName").value.trim();uv(Gt("#blessBtn"),S),Xn&&Xn.pulse(),os(.1,784);let y=()=>setTimeout(()=>Gt("#bless").classList.add("sent"),700);vv({type:"blessing",name:S,message:Gt("#bMsg").value.trim(),lang:$n}).then(y,y)});let h=[{t:0,en:"Forever \xB7 S \u2665 H",hi:"\u0938\u0926\u093E \u0915\u0947 \u0932\u093F\u090F \xB7 \u0936\u093F\u0932\u094D\u092A\u0940 \u2665 \u0939\u0930\u094D\u0937\u093F\u0924"},{t:-.95,en:"Shilpi",hi:"\u0936\u093F\u0932\u094D\u092A\u0940"},{t:.95,en:"Harshit",hi:"\u0939\u0930\u094D\u0937\u093F\u0924"},{t:-1.75,en:"Suman & Suresh Somani",hi:"\u0938\u0941\u092E\u0928 \u090F\u0935\u0902 \u0938\u0941\u0930\u0947\u0936 \u0938\u094B\u092E\u093E\u0928\u0940"},{t:1.75,en:"Sarita & Ashok Binani",hi:"\u0938\u0930\u093F\u0924\u093E \u090F\u0935\u0902 \u0905\u0936\u094B\u0915 \u092C\u093F\u0928\u093E\u0928\u0940"},{t:-2.45,en:"Somani Family",hi:"\u0938\u094B\u092E\u093E\u0928\u0940 \u092A\u0930\u093F\u0935\u093E\u0930"},{t:2.45,en:"Binani Family",hi:"\u092C\u093F\u0928\u093E\u0928\u0940 \u092A\u0930\u093F\u0935\u093E\u0930"},{t:3.1416,en:"30 \xB7 01 \xB7 2027",hi:"30 \u091C\u0928\u0935\u0930\u0940 2027"}],g=hv(Gt("#starCanvas"),Gt("#slabel"),h);Vf.push(g.refresh),ee.create({trigger:"#skyBox",start:"top bottom",end:"bottom top",onToggle:p=>g.setVisible(p.isActive)});let _=Gt("#roll");oe.fromTo(_,{y:0},{y:()=>-(_.offsetHeight+innerHeight),ease:"none",scrollTrigger:{trigger:"#credits",start:"top top",end:()=>"+="+(_.offsetHeight+innerHeight)*.9,pin:!0,scrub:.5,invalidateOnRefresh:!0}});let m=ov(Gt("#fw"),Ir);ee.create({trigger:"#finale",start:"top 70%",end:"bottom top",onToggle:p=>p.isActive?m.start():m.stop(),onEnter:()=>{os(.08,523),Ia(30)}}),oe.from("#finale > *:not(canvas)",{y:30,opacity:0,stagger:.12,duration:1,ease:"power2.out",scrollTrigger:{trigger:"#finale",start:"top 60%"}}),Gt("#replayBtn").addEventListener("click",()=>{scrollTo(0,0),location.reload()}),Gt("#shareBtn").addEventListener("click",async()=>{let p={title:"Shilpi & Harshit \xB7 30 January 2027",text:$n==="hi"?"\u0936\u093F\u0932\u094D\u092A\u0940 \u0914\u0930 \u0939\u0930\u094D\u0937\u093F\u0924 \u0915\u0947 \u0936\u0941\u092D \u0935\u093F\u0935\u093E\u0939 \u0915\u093E \u0928\u093F\u092E\u0902\u0924\u094D\u0930\u0923":"Invitation to the wedding of Shilpi & Harshit",url:location.href};try{navigator.share?await navigator.share(p):(await navigator.clipboard.writeText(location.href),Gt("#shareBtn").innerHTML=$n==="hi"?"\u0932\u093F\u0902\u0915 \u0915\u0949\u092A\u0940 \u0939\u094B \u0917\u092F\u093E \u2713":"LINK COPIED \u2713")}catch{}}),Gt("#newsArt").insertAdjacentHTML("afterbegin",hA),Ir?(go(Gt("#skyline .l1"),11,"#F2CDB9","#FFF1DE",.5),go(Gt("#skyline .l2"),29,"#E5AB94","#FBE3CC",.6),go(Gt("#skyline .l3"),47,"#CC8670","#F6D3B8",.7)):(go(Gt("#skyline .l1"),11,"#2A0C22","#FFB347",.5),go(Gt("#skyline .l2"),29,"#170614","#FFB347",.6),go(Gt("#skyline .l3"),47,"#0D0410","#FFC266",.7)),mA(),ee.refresh(),window.__ST=ee,window.__ready=!0}var hA=`<svg viewBox="0 0 640 400" aria-hidden="true"><defs><pattern id="ht" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.2" fill="#5A3A1E" fill-opacity=".35"/></pattern>
<radialGradient id="pg" cx="50%" cy="55%" r="60%"><stop offset="0" stop-color="#FBF0D2"/><stop offset="1" stop-color="#C9AE7C"/></radialGradient></defs>
<rect width="640" height="400" fill="url(#pg)"/><rect width="640" height="400" fill="url(#ht)"/>
<g fill="none" stroke="#2E1B0F" stroke-width="2.2">
<path d="M200 400V190Q200 92 320 54Q440 92 440 190V400"/><path d="M222 400V196Q222 112 320 80Q418 112 418 196V400" stroke-width="1.2"/>
<path d="M236 400V216H404V400"/><path d="M320 216V400"/><circle cx="278" cy="262" r="16"/><circle cx="362" cy="262" r="16"/><circle cx="278" cy="342" r="16"/><circle cx="362" cy="342" r="16"/>
<path d="M236 300H404" stroke-width="1"/><circle cx="320" cy="300" r="9" fill="#8E1621"/>
<path d="M140 400V170M500 400V170" stroke-width="9"/><path d="M126 170H154M486 170H514M126 400H154M486 400H514" stroke-width="3"/>
<path d="M150 126Q235 186 320 138Q405 186 490 126" stroke="#B8650A" stroke-dasharray="1 8" stroke-width="9" stroke-linecap="round"/>
<path d="M150 126V200M235 160V206M405 160V206M490 126V200" stroke="#B8650A" stroke-dasharray="1 7" stroke-width="6" stroke-linecap="round"/>
<path d="M60 400H580" stroke-width="2.5"/><path d="M168 392q14 -16 28 0z M444 392q14 -16 28 0z" fill="#2E1B0F"/><path d="M182 378q5 -10 0 -18q-5 8 0 18z M458 378q5 -10 0 -18q-5 8 0 18z" fill="#B8650A" stroke="none"/></g>
<g stroke="#2E1B0F" stroke-opacity=".5">${Array.from({length:16},(s,t)=>`<path d="M320 160 L${320+Math.cos(t/16*Math.PI*2)*60} ${160+Math.sin(t/16*Math.PI*2)*60}" />`).join("")}</g>
<circle cx="320" cy="160" r="26" fill="#F7E7C0" stroke="#2E1B0F"/><text x="320" y="170" text-anchor="middle" font-family="Great Vibes" font-size="28" fill="#5A111E">S&amp;H</text></svg>`,uA=["\u091C\u0928\u0935\u0930\u0940","\u092B\u093C\u0930\u0935\u0930\u0940","\u092E\u093E\u0930\u094D\u091A","\u0905\u092A\u094D\u0930\u0948\u0932","\u092E\u0908","\u091C\u0942\u0928","\u091C\u0941\u0932\u093E\u0908","\u0905\u0917\u0938\u094D\u0924","\u0938\u093F\u0924\u0902\u092C\u0930","\u0905\u0915\u094D\u091F\u0942\u092C\u0930","\u0928\u0935\u0902\u092C\u0930","\u0926\u093F\u0938\u0902\u092C\u0930"],fA=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],dA=["\u0930\u0935\u093F","\u0938\u094B\u092E","\u092E\u0902\u0917\u0932","\u092C\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094D\u0930","\u0936\u0928\u093F"],pA=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function Dm(s){let[t,e,i]=s.split("-").map(Number),n=new Date(Date.UTC(t,e-1,i)).getUTCDay();return{hi:`${i} ${uA[e-1]} (${dA[n]})`,en:`${i} ${fA[e-1]} (${pA[n]})`}}function _o(s,t,e,i){s.innerHTML=e.map((n,r)=>`<label><input type="radio" name="${t}" value="${n.v}" ${n.v===i?"checked":""}><span><span class="en">${n.en}</span><span class="hi">${n.hi}</span></span></label>`).join("")}function mA(){let s=Gt("#travelForm");if(!s)return;let t=[{v:"\u0939\u093E\u0901",en:"Yes",hi:"\u0939\u093E\u0901"},{v:"\u0928\u0939\u0940\u0902",en:"No",hi:"\u0928\u0939\u0940\u0902"}];_o(Gt("#arrDates"),"arr_date",An.arrivalDates.map(h=>({v:h,...Dm(h)})).concat([{v:"\u0905\u0928\u094D\u092F",en:"Other",hi:"\u0905\u0928\u094D\u092F"}])),_o(Gt("#depDates"),"dep_date",An.departureDates.map(h=>({v:h,...Dm(h)})).concat([{v:"\u0905\u0928\u094D\u092F",en:"Other",hi:"\u0905\u0928\u094D\u092F"}])),_o(Gt("#modes"),"mode",[{v:"\u091F\u094D\u0930\u0947\u0928",en:"\u{1F686} Train",hi:"\u{1F686} \u091F\u094D\u0930\u0947\u0928"},{v:"\u092C\u0938",en:"\u{1F68C} Bus",hi:"\u{1F68C} \u092C\u0938"},{v:"\u0915\u093E\u0930",en:"\u{1F697} Car",hi:"\u{1F697} \u0915\u093E\u0930"},{v:"\u092B\u094D\u0932\u093E\u0907\u091F",en:"\u2708\uFE0F Flight",hi:"\u2708\uFE0F \u092B\u094D\u0932\u093E\u0907\u091F"}],"\u091F\u094D\u0930\u0947\u0928"),_o(Gt("#pickup"),"pickup",t,"\u0939\u093E\u0901"),_o(Gt("#drop"),"drop",t,"\u0939\u093E\u0901"),_o(Gt("#stay"),"stay",t,"\u0928\u0939\u0940\u0902");let e=Gt("#stations"),i=Gt("#tStation");An.stations&&An.stations.length?(_o(e,"station_pick",An.stations.map(h=>({v:h,en:h,hi:h})).concat([{v:"\u0905\u0928\u094D\u092F",en:"Other",hi:"\u0905\u0928\u094D\u092F"}]),An.stations[0]),i.style.display="none",e.addEventListener("change",()=>{let h=(s.querySelector("[name=station_pick]:checked")||{}).value;i.style.display=h==="\u0905\u0928\u094D\u092F"?"":"none",h==="\u0905\u0928\u094D\u092F"&&i.focus()})):e.style.display="none";let n=Gt("#lblTrain"),r=Gt("#tArrTrain"),o=()=>{let h=(s.querySelector("[name=mode]:checked")||{}).value,g={\u091F\u094D\u0930\u0947\u0928:["Train name / number","\u091F\u094D\u0930\u0947\u0928 \u0915\u093E \u0928\u093E\u092E / \u0928\u0902\u092C\u0930","12345 ..."],\u092C\u0938:["Bus details","\u092C\u0938 \u0915\u093E \u0935\u093F\u0935\u0930\u0923","RSRTC / travels ..."],\u092B\u094D\u0932\u093E\u0907\u091F:["Flight number","\u092B\u094D\u0932\u093E\u0907\u091F \u0928\u0902\u092C\u0930","6E 123"],\u0915\u093E\u0930:["Car (optional)","\u0917\u093E\u0921\u093C\u0940 (\u0935\u0948\u0915\u0932\u094D\u092A\u093F\u0915)",""]}[h]||["","",""];n.innerHTML=`<span class="en">${g[0]}</span><span class="hi">${g[1]}</span>`,r.placeholder=g[2]};s.addEventListener("change",o),o(),s.querySelectorAll("[data-step]").forEach(h=>h.addEventListener("click",()=>{let g=Gt("#tPeople");g.value=Math.max(1,Math.min(60,(+g.value||1)+ +h.dataset.step))}));let a=Gt("#tMsg"),l=Gt("#tDone"),c=h=>{let g=s.querySelector(`[name=${h}]:checked`)||s.querySelector(`[name=${h}]`);return g?String(g.value||"").trim():""};function u(){let h=(s.querySelector("[name=station_pick]:checked")||{}).value;return{type:"travel",name:c("name"),mobile:c("mobile").replace(/[^\d+]/g,""),people:c("people")||"1",from:c("from"),arr_date:c("arr_date"),arr_time:c("arr_time"),mode:c("mode"),arr_train:c("arr_train"),station:h&&h!=="\u0905\u0928\u094D\u092F"?h:c("station"),pickup:c("pickup"),dep_date:c("dep_date"),dep_time:c("dep_time"),dep_train:c("dep_train"),drop:c("drop"),stay:c("stay"),note:c("note"),lang:$n}}function d(h){let g=m=>/^\d{4}-/.test(m)?Dm(m)[$n]:m;return($n==="hi"?[["\u0928\u093E\u092E",h.name],["\u092E\u094B\u092C\u093E\u0907\u0932",h.mobile],["\u0915\u0941\u0932 \u0932\u094B\u0917",h.people],["\u0906\u0917\u092E\u0928",[g(h.arr_date),h.arr_time,h.mode,h.arr_train].filter(Boolean).join(" \xB7 ")],["\u0938\u094D\u091F\u0947\u0936\u0928",h.station],["\u092A\u093F\u0915\u0905\u092A",h.pickup],["\u0935\u093E\u092A\u0938\u0940",[g(h.dep_date),h.dep_time,h.dep_train].filter(Boolean).join(" \xB7 ")],["\u0921\u094D\u0930\u0949\u092A",h.drop]]:[["Name",h.name],["Mobile",h.mobile],["People",h.people],["Arrival",[g(h.arr_date),h.arr_time,h.mode,h.arr_train].filter(Boolean).join(" \xB7 ")],["Station",h.station],["Pickup",h.pickup],["Return",[g(h.dep_date),h.dep_time,h.dep_train].filter(Boolean).join(" \xB7 ")],["Drop",h.drop]]).filter(m=>m[1])}function f(h){Gt("#tSum").innerHTML=d(h).map(([_,m])=>`<div><b>${_}:</b> ${String(m).replace(/</g,"&lt;")}</div>`).join("");let g=Gt("#tWa");if(An.whatsapp){let _=`\u{1F64F} \u092F\u093E\u0924\u094D\u0930\u093E \u091C\u093E\u0928\u0915\u093E\u0930\u0940 \u2014 \u0936\u093F\u0932\u094D\u092A\u0940 \u2764 \u0939\u0930\u094D\u0937\u093F\u0924 \u0935\u093F\u0935\u093E\u0939
`+d(Object.assign({},h)).map(([m,p])=>`${m}: ${p}`).join(`
`);g.href=`https://wa.me/${String(An.whatsapp).replace(/\D/g,"")}?text=${encodeURIComponent(_)}`,g.hidden=!1}s.hidden=!0,l.hidden=!1,ee.refresh()}try{let h=JSON.parse(localStorage.getItem("sh-travel")||"null");h&&f(h)}catch{}Gt("#tEdit").addEventListener("click",()=>{let h=null;try{h=JSON.parse(localStorage.getItem("sh-travel")||"null")}catch{}h&&Object.entries(h).forEach(([g,_])=>{let m=s.querySelector(`[name=${g}][value="${CSS.escape(String(_))}"]`);if(m)m.checked=!0;else{let p=s.querySelector(`[name=${g}]:not([type=radio])`);p&&(p.value=_)}}),l.hidden=!0,s.hidden=!1,o(),ee.refresh()}),s.addEventListener("submit",async h=>{h.preventDefault(),a.textContent="";let g=u(),_=$n==="hi";if(!g.name){a.textContent=_?"\u0915\u0943\u092A\u092F\u093E \u0905\u092A\u0928\u093E \u0928\u093E\u092E \u0932\u093F\u0916\u0947\u0902":"Please enter your name",Gt("#tName").focus();return}if(g.mobile&&g.mobile.replace(/\D/g,"").length<10){a.textContent=_?"\u0915\u0943\u092A\u092F\u093E \u0938\u0939\u0940 10 \u0905\u0902\u0915\u094B\u0902 \u0915\u093E \u092E\u094B\u092C\u093E\u0907\u0932 \u0928\u0902\u092C\u0930 \u0932\u093F\u0916\u0947\u0902":"Please enter a valid 10-digit mobile number",Gt("#tMobile").focus();return}if(!1){a.textContent=_?"\u0915\u0943\u092A\u092F\u093E \u0906\u0928\u0947 \u0915\u0940 \u0924\u093E\u0930\u0940\u0916 \u091A\u0941\u0928\u0947\u0902":"Please choose your arrival date";return}let m=Gt("#tSubmit");m.disabled=!0,m.style.opacity=.6;try{await vv(g);try{localStorage.setItem("sh-travel",JSON.stringify(g))}catch{}let p=m.getBoundingClientRect();Ia(26,{x:p.left+p.width/2,y:p.top}),os(.1,784),f(g)}catch(er){if(er&&er.message==="no-sheet"&&An.whatsapp){try{localStorage.setItem("sh-travel",JSON.stringify(g))}catch{}f(g),window.__waOnly&&window.__waOnly();return}if(er&&er.message==="no-sheet"){a.textContent=_?"\u092B\u0949\u0930\u094D\u092E \u0905\u092D\u0940 \u091C\u0941\u0921\u093C\u093E \u0928\u0939\u0940\u0902 \u0939\u0948 \u2014 \u0915\u0943\u092A\u092F\u093E \u092A\u0930\u093F\u0935\u093E\u0930 \u0915\u094B \u092B\u093C\u094B\u0928 \u0915\u0930\u0947\u0902":"This form is not connected yet. Please call the family.";return}a.textContent=_?"\u092D\u0947\u091C\u0928\u0947 \u092E\u0947\u0902 \u0926\u093F\u0915\u094D\u0915\u0924 \u0939\u0941\u0908 \u2014 \u0907\u0902\u091F\u0930\u0928\u0947\u091F \u091C\u093E\u0901\u091A\u0915\u0930 \u0926\u094B\u092C\u093E\u0930\u093E \u092D\u0947\u091C\u0947\u0902":"Could not send. Check your internet and try again."}finally{m.disabled=!1,m.style.opacity=""}}),Vf.push(()=>{if(!l.hidden)try{let h=JSON.parse(localStorage.getItem("sh-travel")||"null");h&&f(h)}catch{}})}sA();})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
