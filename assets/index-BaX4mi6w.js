const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/LiveEditorDesktop-d8WI3HUc.js","assets/LiveEditor-CO46uTO2.css","assets/LiveEditorMobile-B1LsP26X.js","assets/AdminPage-B0lDM2FX.js","assets/AdminPage-9x39-nYO.css"])))=>i.map(i=>d[i]);
var Cg=Object.defineProperty,Og=Object.defineProperties;var _g=Object.getOwnPropertyDescriptors;var xo=Object.getOwnPropertySymbols;var Lm=Object.prototype.hasOwnProperty,Hm=Object.prototype.propertyIsEnumerable;var Pu=(o,r,u)=>r in o?Cg(o,r,{enumerable:!0,configurable:!0,writable:!0,value:u}):o[r]=u,ee=(o,r)=>{for(var u in r||(r={}))Lm.call(r,u)&&Pu(o,u,r[u]);if(xo)for(var u of xo(r))Hm.call(r,u)&&Pu(o,u,r[u]);return o},Ne=(o,r)=>Og(o,_g(r));var ia=(o,r)=>{var u={};for(var c in o)Lm.call(o,c)&&r.indexOf(c)<0&&(u[c]=o[c]);if(o!=null&&xo)for(var c of xo(o))r.indexOf(c)<0&&Hm.call(o,c)&&(u[c]=o[c]);return u};var oa=(o,r,u)=>Pu(o,typeof r!="symbol"?r+"":r,u);var _t=(o,r,u)=>new Promise((c,f)=>{var d=h=>{try{g(u.next(h))}catch(p){f(p)}},v=h=>{try{g(u.throw(h))}catch(p){f(p)}},g=h=>h.done?c(h.value):Promise.resolve(h.value).then(d,v);g((u=u.apply(o,r)).next())});(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))c(f);new MutationObserver(f=>{for(const d of f)if(d.type==="childList")for(const v of d.addedNodes)v.tagName==="LINK"&&v.rel==="modulepreload"&&c(v)}).observe(document,{childList:!0,subtree:!0});function u(f){const d={};return f.integrity&&(d.integrity=f.integrity),f.referrerPolicy&&(d.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?d.credentials="include":f.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function c(f){if(f.ep)return;f.ep=!0;const d=u(f);fetch(f.href,d)}})();const zg="modulepreload",Lg=function(o){return"/"+o},Nm={},Dc=function(r,u,c){let f=Promise.resolve();if(u&&u.length>0){let v=function(p){return Promise.all(p.map(x=>Promise.resolve(x).then(w=>({status:"fulfilled",value:w}),w=>({status:"rejected",reason:w}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),h=(g==null?void 0:g.nonce)||(g==null?void 0:g.getAttribute("nonce"));f=v(u.map(p=>{if(p=Lg(p),p in Nm)return;Nm[p]=!0;const x=p.endsWith(".css"),w=x?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${p}"]${w}`))return;const D=document.createElement("link");if(D.rel=x?"stylesheet":zg,x||(D.as="script"),D.crossOrigin="",D.href=p,h&&D.setAttribute("nonce",h),document.head.appendChild(D),x)return new Promise((N,U)=>{D.addEventListener("load",N),D.addEventListener("error",()=>U(new Error(`Unable to preload CSS for ${p}`)))})}))}function d(v){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=v,window.dispatchEvent(g),!g.defaultPrevented)throw v}return f.then(v=>{for(const g of v||[])g.status==="rejected"&&d(g.reason);return r().catch(d)})};function al(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Fu={exports:{}},Kn={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bm;function Hg(){if(Bm)return Kn;Bm=1;var o=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function u(c,f,d){var v=null;if(d!==void 0&&(v=""+d),f.key!==void 0&&(v=""+f.key),"key"in f){d={};for(var g in f)g!=="key"&&(d[g]=f[g])}else d=f;return f=d.ref,{$$typeof:o,type:c,key:v,ref:f!==void 0?f:null,props:d}}return Kn.Fragment=r,Kn.jsx=u,Kn.jsxs=u,Kn}var Um;function Ng(){return Um||(Um=1,Fu.exports=Hg()),Fu.exports}var y=Ng(),Iu={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qm;function Bg(){if(qm)return le;qm=1;var o=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),d=Symbol.for("react.consumer"),v=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),w=Symbol.iterator;function D(S){return S===null||typeof S!="object"?null:(S=w&&S[w]||S["@@iterator"],typeof S=="function"?S:null)}var N={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},U=Object.assign,G={};function k(S,H,X){this.props=S,this.context=H,this.refs=G,this.updater=X||N}k.prototype.isReactComponent={},k.prototype.setState=function(S,H){if(typeof S!="object"&&typeof S!="function"&&S!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,S,H,"setState")},k.prototype.forceUpdate=function(S){this.updater.enqueueForceUpdate(this,S,"forceUpdate")};function q(){}q.prototype=k.prototype;function P(S,H,X){this.props=S,this.context=H,this.refs=G,this.updater=X||N}var K=P.prototype=new q;K.constructor=P,U(K,k.prototype),K.isPureReactComponent=!0;var ae=Array.isArray,V={H:null,A:null,T:null,S:null,V:null},ve=Object.prototype.hasOwnProperty;function oe(S,H,X,Y,W,me){return X=me.ref,{$$typeof:o,type:S,key:H,ref:X!==void 0?X:null,props:me}}function re(S,H){return oe(S.type,H,void 0,void 0,void 0,S.props)}function ue(S){return typeof S=="object"&&S!==null&&S.$$typeof===o}function Ce(S){var H={"=":"=0",":":"=2"};return"$"+S.replace(/[=:]/g,function(X){return H[X]})}var Ee=/\/+/g;function Ae(S,H){return typeof S=="object"&&S!==null&&S.key!=null?Ce(""+S.key):H.toString(36)}function Ge(){}function We(S){switch(S.status){case"fulfilled":return S.value;case"rejected":throw S.reason;default:switch(typeof S.status=="string"?S.then(Ge,Ge):(S.status="pending",S.then(function(H){S.status==="pending"&&(S.status="fulfilled",S.value=H)},function(H){S.status==="pending"&&(S.status="rejected",S.reason=H)})),S.status){case"fulfilled":return S.value;case"rejected":throw S.reason}}throw S}function je(S,H,X,Y,W){var me=typeof S;(me==="undefined"||me==="boolean")&&(S=null);var te=!1;if(S===null)te=!0;else switch(me){case"bigint":case"string":case"number":te=!0;break;case"object":switch(S.$$typeof){case o:case r:te=!0;break;case x:return te=S._init,je(te(S._payload),H,X,Y,W)}}if(te)return W=W(S),te=Y===""?"."+Ae(S,0):Y,ae(W)?(X="",te!=null&&(X=te.replace(Ee,"$&/")+"/"),je(W,H,X,"",function(ua){return ua})):W!=null&&(ue(W)&&(W=re(W,X+(W.key==null||S&&S.key===W.key?"":(""+W.key).replace(Ee,"$&/")+"/")+te)),H.push(W)),1;te=0;var ot=Y===""?".":Y+":";if(ae(S))for(var Me=0;Me<S.length;Me++)Y=S[Me],me=ot+Ae(Y,Me),te+=je(Y,H,X,me,W);else if(Me=D(S),typeof Me=="function")for(S=Me.call(S),Me=0;!(Y=S.next()).done;)Y=Y.value,me=ot+Ae(Y,Me++),te+=je(Y,H,X,me,W);else if(me==="object"){if(typeof S.then=="function")return je(We(S),H,X,Y,W);throw H=String(S),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(S).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.")}return te}function R(S,H,X){if(S==null)return S;var Y=[],W=0;return je(S,Y,"","",function(me){return H.call(X,me,W++)}),Y}function B(S){if(S._status===-1){var H=S._result;H=H(),H.then(function(X){(S._status===0||S._status===-1)&&(S._status=1,S._result=X)},function(X){(S._status===0||S._status===-1)&&(S._status=2,S._result=X)}),S._status===-1&&(S._status=0,S._result=H)}if(S._status===1)return S._result.default;throw S._result}var Q=typeof reportError=="function"?reportError:function(S){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var H=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof S=="object"&&S!==null&&typeof S.message=="string"?String(S.message):String(S),error:S});if(!window.dispatchEvent(H))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",S);return}console.error(S)};function ce(){}return le.Children={map:R,forEach:function(S,H,X){R(S,function(){H.apply(this,arguments)},X)},count:function(S){var H=0;return R(S,function(){H++}),H},toArray:function(S){return R(S,function(H){return H})||[]},only:function(S){if(!ue(S))throw Error("React.Children.only expected to receive a single React element child.");return S}},le.Component=k,le.Fragment=u,le.Profiler=f,le.PureComponent=P,le.StrictMode=c,le.Suspense=h,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=V,le.__COMPILER_RUNTIME={__proto__:null,c:function(S){return V.H.useMemoCache(S)}},le.cache=function(S){return function(){return S.apply(null,arguments)}},le.cloneElement=function(S,H,X){if(S==null)throw Error("The argument must be a React element, but you passed "+S+".");var Y=U({},S.props),W=S.key,me=void 0;if(H!=null)for(te in H.ref!==void 0&&(me=void 0),H.key!==void 0&&(W=""+H.key),H)!ve.call(H,te)||te==="key"||te==="__self"||te==="__source"||te==="ref"&&H.ref===void 0||(Y[te]=H[te]);var te=arguments.length-2;if(te===1)Y.children=X;else if(1<te){for(var ot=Array(te),Me=0;Me<te;Me++)ot[Me]=arguments[Me+2];Y.children=ot}return oe(S.type,W,void 0,void 0,me,Y)},le.createContext=function(S){return S={$$typeof:v,_currentValue:S,_currentValue2:S,_threadCount:0,Provider:null,Consumer:null},S.Provider=S,S.Consumer={$$typeof:d,_context:S},S},le.createElement=function(S,H,X){var Y,W={},me=null;if(H!=null)for(Y in H.key!==void 0&&(me=""+H.key),H)ve.call(H,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(W[Y]=H[Y]);var te=arguments.length-2;if(te===1)W.children=X;else if(1<te){for(var ot=Array(te),Me=0;Me<te;Me++)ot[Me]=arguments[Me+2];W.children=ot}if(S&&S.defaultProps)for(Y in te=S.defaultProps,te)W[Y]===void 0&&(W[Y]=te[Y]);return oe(S,me,void 0,void 0,null,W)},le.createRef=function(){return{current:null}},le.forwardRef=function(S){return{$$typeof:g,render:S}},le.isValidElement=ue,le.lazy=function(S){return{$$typeof:x,_payload:{_status:-1,_result:S},_init:B}},le.memo=function(S,H){return{$$typeof:p,type:S,compare:H===void 0?null:H}},le.startTransition=function(S){var H=V.T,X={};V.T=X;try{var Y=S(),W=V.S;W!==null&&W(X,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(ce,Q)}catch(me){Q(me)}finally{V.T=H}},le.unstable_useCacheRefresh=function(){return V.H.useCacheRefresh()},le.use=function(S){return V.H.use(S)},le.useActionState=function(S,H,X){return V.H.useActionState(S,H,X)},le.useCallback=function(S,H){return V.H.useCallback(S,H)},le.useContext=function(S){return V.H.useContext(S)},le.useDebugValue=function(){},le.useDeferredValue=function(S,H){return V.H.useDeferredValue(S,H)},le.useEffect=function(S,H,X){var Y=V.H;if(typeof X=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return Y.useEffect(S,H)},le.useId=function(){return V.H.useId()},le.useImperativeHandle=function(S,H,X){return V.H.useImperativeHandle(S,H,X)},le.useInsertionEffect=function(S,H){return V.H.useInsertionEffect(S,H)},le.useLayoutEffect=function(S,H){return V.H.useLayoutEffect(S,H)},le.useMemo=function(S,H){return V.H.useMemo(S,H)},le.useOptimistic=function(S,H){return V.H.useOptimistic(S,H)},le.useReducer=function(S,H,X){return V.H.useReducer(S,H,X)},le.useRef=function(S){return V.H.useRef(S)},le.useState=function(S){return V.H.useState(S)},le.useSyncExternalStore=function(S,H,X){return V.H.useSyncExternalStore(S,H,X)},le.useTransition=function(){return V.H.useTransition()},le.version="19.1.0",le}var km;function Cc(){return km||(km=1,Iu.exports=Bg()),Iu.exports}var T=Cc();const zt=al(T);var ec={exports:{}},Jn={},tc={exports:{}},ac={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gm;function Ug(){return Gm||(Gm=1,function(o){function r(R,B){var Q=R.length;R.push(B);e:for(;0<Q;){var ce=Q-1>>>1,S=R[ce];if(0<f(S,B))R[ce]=B,R[Q]=S,Q=ce;else break e}}function u(R){return R.length===0?null:R[0]}function c(R){if(R.length===0)return null;var B=R[0],Q=R.pop();if(Q!==B){R[0]=Q;e:for(var ce=0,S=R.length,H=S>>>1;ce<H;){var X=2*(ce+1)-1,Y=R[X],W=X+1,me=R[W];if(0>f(Y,Q))W<S&&0>f(me,Y)?(R[ce]=me,R[W]=Q,ce=W):(R[ce]=Y,R[X]=Q,ce=X);else if(W<S&&0>f(me,Q))R[ce]=me,R[W]=Q,ce=W;else break e}}return B}function f(R,B){var Q=R.sortIndex-B.sortIndex;return Q!==0?Q:R.id-B.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var d=performance;o.unstable_now=function(){return d.now()}}else{var v=Date,g=v.now();o.unstable_now=function(){return v.now()-g}}var h=[],p=[],x=1,w=null,D=3,N=!1,U=!1,G=!1,k=!1,q=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,K=typeof setImmediate!="undefined"?setImmediate:null;function ae(R){for(var B=u(p);B!==null;){if(B.callback===null)c(p);else if(B.startTime<=R)c(p),B.sortIndex=B.expirationTime,r(h,B);else break;B=u(p)}}function V(R){if(G=!1,ae(R),!U)if(u(h)!==null)U=!0,ve||(ve=!0,Ae());else{var B=u(p);B!==null&&je(V,B.startTime-R)}}var ve=!1,oe=-1,re=5,ue=-1;function Ce(){return k?!0:!(o.unstable_now()-ue<re)}function Ee(){if(k=!1,ve){var R=o.unstable_now();ue=R;var B=!0;try{e:{U=!1,G&&(G=!1,P(oe),oe=-1),N=!0;var Q=D;try{t:{for(ae(R),w=u(h);w!==null&&!(w.expirationTime>R&&Ce());){var ce=w.callback;if(typeof ce=="function"){w.callback=null,D=w.priorityLevel;var S=ce(w.expirationTime<=R);if(R=o.unstable_now(),typeof S=="function"){w.callback=S,ae(R),B=!0;break t}w===u(h)&&c(h),ae(R)}else c(h);w=u(h)}if(w!==null)B=!0;else{var H=u(p);H!==null&&je(V,H.startTime-R),B=!1}}break e}finally{w=null,D=Q,N=!1}B=void 0}}finally{B?Ae():ve=!1}}}var Ae;if(typeof K=="function")Ae=function(){K(Ee)};else if(typeof MessageChannel!="undefined"){var Ge=new MessageChannel,We=Ge.port2;Ge.port1.onmessage=Ee,Ae=function(){We.postMessage(null)}}else Ae=function(){q(Ee,0)};function je(R,B){oe=q(function(){R(o.unstable_now())},B)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(R){R.callback=null},o.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):re=0<R?Math.floor(1e3/R):5},o.unstable_getCurrentPriorityLevel=function(){return D},o.unstable_next=function(R){switch(D){case 1:case 2:case 3:var B=3;break;default:B=D}var Q=D;D=B;try{return R()}finally{D=Q}},o.unstable_requestPaint=function(){k=!0},o.unstable_runWithPriority=function(R,B){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var Q=D;D=R;try{return B()}finally{D=Q}},o.unstable_scheduleCallback=function(R,B,Q){var ce=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?ce+Q:ce):Q=ce,R){case 1:var S=-1;break;case 2:S=250;break;case 5:S=1073741823;break;case 4:S=1e4;break;default:S=5e3}return S=Q+S,R={id:x++,callback:B,priorityLevel:R,startTime:Q,expirationTime:S,sortIndex:-1},Q>ce?(R.sortIndex=Q,r(p,R),u(h)===null&&R===u(p)&&(G?(P(oe),oe=-1):G=!0,je(V,Q-ce))):(R.sortIndex=S,r(h,R),U||N||(U=!0,ve||(ve=!0,Ae()))),R},o.unstable_shouldYield=Ce,o.unstable_wrapCallback=function(R){var B=D;return function(){var Q=D;D=B;try{return R.apply(this,arguments)}finally{D=Q}}}}(ac)),ac}var Ym;function qg(){return Ym||(Ym=1,tc.exports=Ug()),tc.exports}var lc={exports:{}},Fe={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vm;function kg(){if(Vm)return Fe;Vm=1;var o=Cc();function r(h){var p="https://react.dev/errors/"+h;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+h+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(){}var c={d:{f:u,r:function(){throw Error(r(522))},D:u,C:u,L:u,m:u,X:u,S:u,M:u},p:0,findDOMNode:null},f=Symbol.for("react.portal");function d(h,p,x){var w=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:f,key:w==null?null:""+w,children:h,containerInfo:p,implementation:x}}var v=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(h,p){if(h==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,Fe.createPortal=function(h,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(r(299));return d(h,p,null,x)},Fe.flushSync=function(h){var p=v.T,x=c.p;try{if(v.T=null,c.p=2,h)return h()}finally{v.T=p,c.p=x,c.d.f()}},Fe.preconnect=function(h,p){typeof h=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,c.d.C(h,p))},Fe.prefetchDNS=function(h){typeof h=="string"&&c.d.D(h)},Fe.preinit=function(h,p){if(typeof h=="string"&&p&&typeof p.as=="string"){var x=p.as,w=g(x,p.crossOrigin),D=typeof p.integrity=="string"?p.integrity:void 0,N=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?c.d.S(h,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:w,integrity:D,fetchPriority:N}):x==="script"&&c.d.X(h,{crossOrigin:w,integrity:D,fetchPriority:N,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Fe.preinitModule=function(h,p){if(typeof h=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=g(p.as,p.crossOrigin);c.d.M(h,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&c.d.M(h)},Fe.preload=function(h,p){if(typeof h=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,w=g(x,p.crossOrigin);c.d.L(h,x,{crossOrigin:w,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Fe.preloadModule=function(h,p){if(typeof h=="string")if(p){var x=g(p.as,p.crossOrigin);c.d.m(h,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else c.d.m(h)},Fe.requestFormReset=function(h){c.d.r(h)},Fe.unstable_batchedUpdates=function(h,p){return h(p)},Fe.useFormState=function(h,p,x){return v.H.useFormState(h,p,x)},Fe.useFormStatus=function(){return v.H.useHostTransitionStatus()},Fe.version="19.1.0",Fe}var Xm;function pp(){if(Xm)return lc.exports;Xm=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(r){console.error(r)}}return o(),lc.exports=kg(),lc.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qm;function Gg(){if(Qm)return Jn;Qm=1;var o=qg(),r=Cc(),u=pp();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function d(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function v(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function g(e){if(d(e)!==e)throw Error(c(188))}function h(e){var t=e.alternate;if(!t){if(t=d(e),t===null)throw Error(c(188));return t!==e?null:e}for(var a=e,l=t;;){var n=a.return;if(n===null)break;var i=n.alternate;if(i===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===a)return g(n),e;if(i===l)return g(n),t;i=i.sibling}throw Error(c(188))}if(a.return!==l.return)a=n,l=i;else{for(var s=!1,m=n.child;m;){if(m===a){s=!0,a=n,l=i;break}if(m===l){s=!0,l=n,a=i;break}m=m.sibling}if(!s){for(m=i.child;m;){if(m===a){s=!0,a=i,l=n;break}if(m===l){s=!0,l=i,a=n;break}m=m.sibling}if(!s)throw Error(c(189))}}if(a.alternate!==l)throw Error(c(190))}if(a.tag!==3)throw Error(c(188));return a.stateNode.current===a?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var x=Object.assign,w=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),N=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler"),q=Symbol.for("react.provider"),P=Symbol.for("react.consumer"),K=Symbol.for("react.context"),ae=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),ve=Symbol.for("react.suspense_list"),oe=Symbol.for("react.memo"),re=Symbol.for("react.lazy"),ue=Symbol.for("react.activity"),Ce=Symbol.for("react.memo_cache_sentinel"),Ee=Symbol.iterator;function Ae(e){return e===null||typeof e!="object"?null:(e=Ee&&e[Ee]||e["@@iterator"],typeof e=="function"?e:null)}var Ge=Symbol.for("react.client.reference");function We(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ge?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case U:return"Fragment";case k:return"Profiler";case G:return"StrictMode";case V:return"Suspense";case ve:return"SuspenseList";case ue:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case N:return"Portal";case K:return(e.displayName||"Context")+".Provider";case P:return(e._context.displayName||"Context")+".Consumer";case ae:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case oe:return t=e.displayName||null,t!==null?t:We(e.type)||"Memo";case re:t=e._payload,e=e._init;try{return We(e(t))}catch(a){}}return null}var je=Array.isArray,R=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B=u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q={pending:!1,data:null,method:null,action:null},ce=[],S=-1;function H(e){return{current:e}}function X(e){0>S||(e.current=ce[S],ce[S]=null,S--)}function Y(e,t){S++,ce[S]=e.current,e.current=t}var W=H(null),me=H(null),te=H(null),ot=H(null);function Me(e,t){switch(Y(te,t),Y(me,e),Y(W,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?um(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=um(t),e=cm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}X(W),Y(W,e)}function ua(){X(W),X(me),X(te)}function No(e){e.memoizedState!==null&&Y(ot,e);var t=W.current,a=cm(t,e.type);t!==a&&(Y(me,e),Y(W,a))}function ni(e){me.current===e&&(X(W),X(me)),ot.current===e&&(X(ot),Yn._currentValue=Q)}var Bo=Object.prototype.hasOwnProperty,Uo=o.unstable_scheduleCallback,qo=o.unstable_cancelCallback,uh=o.unstable_shouldYield,ch=o.unstable_requestPaint,Bt=o.unstable_now,sh=o.unstable_getCurrentPriorityLevel,Gc=o.unstable_ImmediatePriority,Yc=o.unstable_UserBlockingPriority,ii=o.unstable_NormalPriority,fh=o.unstable_LowPriority,Vc=o.unstable_IdlePriority,dh=o.log,mh=o.unstable_setDisableYieldValue,Wl=null,rt=null;function ca(e){if(typeof dh=="function"&&mh(e),rt&&typeof rt.setStrictMode=="function")try{rt.setStrictMode(Wl,e)}catch(t){}}var ut=Math.clz32?Math.clz32:vh,ph=Math.log,hh=Math.LN2;function vh(e){return e>>>=0,e===0?32:31-(ph(e)/hh|0)|0}var oi=256,ri=4194304;function Na(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ui(e,t,a){var l=e.pendingLanes;if(l===0)return 0;var n=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var m=l&134217727;return m!==0?(l=m&~i,l!==0?n=Na(l):(s&=m,s!==0?n=Na(s):a||(a=m&~e,a!==0&&(n=Na(a))))):(m=l&~i,m!==0?n=Na(m):s!==0?n=Na(s):a||(a=l&~e,a!==0&&(n=Na(a)))),n===0?0:t!==0&&t!==n&&(t&i)===0&&(i=n&-n,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:n}function $l(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function gh(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xc(){var e=oi;return oi<<=1,(oi&4194048)===0&&(oi=256),e}function Qc(){var e=ri;return ri<<=1,(ri&62914560)===0&&(ri=4194304),e}function ko(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Pl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function yh(e,t,a,l,n,i){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var m=e.entanglements,b=e.expirationTimes,M=e.hiddenUpdates;for(a=s&~a;0<a;){var _=31-ut(a),L=1<<_;m[_]=0,b[_]=-1;var C=M[_];if(C!==null)for(M[_]=null,_=0;_<C.length;_++){var O=C[_];O!==null&&(O.lane&=-536870913)}a&=~L}l!==0&&Zc(e,l,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~t))}function Zc(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-ut(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|a&4194090}function Kc(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var l=31-ut(a),n=1<<l;n&t|e[l]&t&&(e[l]|=t),a&=~n}}function Go(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Yo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Jc(){var e=B.p;return e!==0?e:(e=window.event,e===void 0?32:Rm(e.type))}function bh(e,t){var a=B.p;try{return B.p=e,t()}finally{B.p=a}}var sa=Math.random().toString(36).slice(2),$e="__reactFiber$"+sa,tt="__reactProps$"+sa,ll="__reactContainer$"+sa,Vo="__reactEvents$"+sa,xh="__reactListeners$"+sa,Sh="__reactHandles$"+sa,Wc="__reactResources$"+sa,Fl="__reactMarker$"+sa;function Xo(e){delete e[$e],delete e[tt],delete e[Vo],delete e[xh],delete e[Sh]}function nl(e){var t=e[$e];if(t)return t;for(var a=e.parentNode;a;){if(t=a[ll]||a[$e]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=mm(e);e!==null;){if(a=e[$e])return a;e=mm(e)}return t}e=a,a=e.parentNode}return null}function il(e){if(e=e[$e]||e[ll]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function Il(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function ol(e){var t=e[Wc];return t||(t=e[Wc]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ye(e){e[Fl]=!0}var $c=new Set,Pc={};function Ba(e,t){rl(e,t),rl(e+"Capture",t)}function rl(e,t){for(Pc[e]=t,e=0;e<t.length;e++)$c.add(t[e])}var Eh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Fc={},Ic={};function wh(e){return Bo.call(Ic,e)?!0:Bo.call(Fc,e)?!1:Eh.test(e)?Ic[e]=!0:(Fc[e]=!0,!1)}function ci(e,t,a){if(wh(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function si(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function Xt(e,t,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+l)}}var Qo,es;function ul(e){if(Qo===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Qo=t&&t[1]||"",es=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Qo+e+es}var Zo=!1;function Ko(e,t){if(!e||Zo)return"";Zo=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var L=function(){throw Error()};if(Object.defineProperty(L.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(L,[])}catch(O){var C=O}Reflect.construct(e,[],L)}else{try{L.call()}catch(O){C=O}e.call(L.prototype)}}else{try{throw Error()}catch(O){C=O}(L=e())&&typeof L.catch=="function"&&L.catch(function(){})}}catch(O){if(O&&C&&typeof O.stack=="string")return[O.stack,C.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),s=i[0],m=i[1];if(s&&m){var b=s.split(`
`),M=m.split(`
`);for(n=l=0;l<b.length&&!b[l].includes("DetermineComponentFrameRoot");)l++;for(;n<M.length&&!M[n].includes("DetermineComponentFrameRoot");)n++;if(l===b.length||n===M.length)for(l=b.length-1,n=M.length-1;1<=l&&0<=n&&b[l]!==M[n];)n--;for(;1<=l&&0<=n;l--,n--)if(b[l]!==M[n]){if(l!==1||n!==1)do if(l--,n--,0>n||b[l]!==M[n]){var _=`
`+b[l].replace(" at new "," at ");return e.displayName&&_.includes("<anonymous>")&&(_=_.replace("<anonymous>",e.displayName)),_}while(1<=l&&0<=n);break}}}finally{Zo=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?ul(a):""}function Th(e){switch(e.tag){case 26:case 27:case 5:return ul(e.type);case 16:return ul("Lazy");case 13:return ul("Suspense");case 19:return ul("SuspenseList");case 0:case 15:return Ko(e.type,!1);case 11:return Ko(e.type.render,!1);case 1:return Ko(e.type,!0);case 31:return ul("Activity");default:return""}}function ts(e){try{var t="";do t+=Th(e),e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}function gt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function as(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ah(e){var t=as(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),l=""+e[t];if(!e.hasOwnProperty(t)&&typeof a!="undefined"&&typeof a.get=="function"&&typeof a.set=="function"){var n=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(s){l=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(s){l=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function fi(e){e._valueTracker||(e._valueTracker=Ah(e))}function ls(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return e&&(l=as(e)?e.checked?"true":"false":e.value),e=l,e!==a?(t.setValue(e),!0):!1}function di(e){if(e=e||(typeof document!="undefined"?document:void 0),typeof e=="undefined")return null;try{return e.activeElement||e.body}catch(t){return e.body}}var jh=/[\n"\\]/g;function yt(e){return e.replace(jh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Jo(e,t,a,l,n,i,s,m){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+gt(t)):e.value!==""+gt(t)&&(e.value=""+gt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?Wo(e,s,gt(t)):a!=null?Wo(e,s,gt(a)):l!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?e.name=""+gt(m):e.removeAttribute("name")}function ns(e,t,a,l,n,i,s,m){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null))return;a=a!=null?""+gt(a):"",t=t!=null?""+gt(t):a,m||t===e.value||(e.value=t),e.defaultValue=t}l=l!=null?l:n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=m?e.checked:!!l,e.defaultChecked=!!l,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s)}function Wo(e,t,a){t==="number"&&di(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function cl(e,t,a,l){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&l&&(e[a].defaultSelected=!0)}else{for(a=""+gt(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function is(e,t,a){if(t!=null&&(t=""+gt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+gt(a):""}function os(e,t,a,l){if(t==null){if(l!=null){if(a!=null)throw Error(c(92));if(je(l)){if(1<l.length)throw Error(c(93));l=l[0]}a=l}a==null&&(a=""),t=a}a=gt(t),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l)}function sl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Mh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function rs(e,t,a){var l=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,a):typeof a!="number"||a===0||Mh.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function us(e,t,a){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var n in t)l=t[n],t.hasOwnProperty(n)&&a[n]!==l&&rs(e,n,l)}else for(var i in t)t.hasOwnProperty(i)&&rs(e,i,t[i])}function $o(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Rh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Dh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function mi(e){return Dh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Po=null;function Fo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var fl=null,dl=null;function cs(e){var t=il(e);if(t&&(e=t.stateNode)){var a=e[tt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Jo(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+yt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==e&&l.form===e.form){var n=l[tt]||null;if(!n)throw Error(c(90));Jo(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)l=a[t],l.form===e.form&&ls(l)}break e;case"textarea":is(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&cl(e,!!a.multiple,t,!1)}}}var Io=!1;function ss(e,t,a){if(Io)return e(t,a);Io=!0;try{var l=e(t);return l}finally{if(Io=!1,(fl!==null||dl!==null)&&(Fi(),fl&&(t=fl,e=dl,dl=fl=null,cs(t),e)))for(t=0;t<e.length;t++)cs(e[t])}}function en(e,t){var a=e.stateNode;if(a===null)return null;var l=a[tt]||null;if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(c(231,t,typeof a));return a}var Qt=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),er=!1;if(Qt)try{var tn={};Object.defineProperty(tn,"passive",{get:function(){er=!0}}),window.addEventListener("test",tn,tn),window.removeEventListener("test",tn,tn)}catch(e){er=!1}var fa=null,tr=null,pi=null;function fs(){if(pi)return pi;var e,t=tr,a=t.length,l,n="value"in fa?fa.value:fa.textContent,i=n.length;for(e=0;e<a&&t[e]===n[e];e++);var s=a-e;for(l=1;l<=s&&t[a-l]===n[i-l];l++);return pi=n.slice(e,1<l?1-l:void 0)}function hi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function vi(){return!0}function ds(){return!1}function at(e){function t(a,l,n,i,s){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var m in e)e.hasOwnProperty(m)&&(a=e[m],this[m]=a?a(i):i[m]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?vi:ds,this.isPropagationStopped=ds,this}return x(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=vi)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=vi)},persist:function(){},isPersistent:vi}),t}var Ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gi=at(Ua),an=x({},Ua,{view:0,detail:0}),Ch=at(an),ar,lr,ln,yi=x({},an,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ir,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ln&&(ln&&e.type==="mousemove"?(ar=e.screenX-ln.screenX,lr=e.screenY-ln.screenY):lr=ar=0,ln=e),ar)},movementY:function(e){return"movementY"in e?e.movementY:lr}}),ms=at(yi),Oh=x({},yi,{dataTransfer:0}),_h=at(Oh),zh=x({},an,{relatedTarget:0}),nr=at(zh),Lh=x({},Ua,{animationName:0,elapsedTime:0,pseudoElement:0}),Hh=at(Lh),Nh=x({},Ua,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Bh=at(Nh),Uh=x({},Ua,{data:0}),ps=at(Uh),qh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Gh[e])?!!t[e]:!1}function ir(){return Yh}var Vh=x({},an,{key:function(e){if(e.key){var t=qh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=hi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?kh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ir,charCode:function(e){return e.type==="keypress"?hi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?hi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Xh=at(Vh),Qh=x({},yi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hs=at(Qh),Zh=x({},an,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ir}),Kh=at(Zh),Jh=x({},Ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),Wh=at(Jh),$h=x({},yi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ph=at($h),Fh=x({},Ua,{newState:0,oldState:0}),Ih=at(Fh),ev=[9,13,27,32],or=Qt&&"CompositionEvent"in window,nn=null;Qt&&"documentMode"in document&&(nn=document.documentMode);var tv=Qt&&"TextEvent"in window&&!nn,vs=Qt&&(!or||nn&&8<nn&&11>=nn),gs=" ",ys=!1;function bs(e,t){switch(e){case"keyup":return ev.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xs(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ml=!1;function av(e,t){switch(e){case"compositionend":return xs(t);case"keypress":return t.which!==32?null:(ys=!0,gs);case"textInput":return e=t.data,e===gs&&ys?null:e;default:return null}}function lv(e,t){if(ml)return e==="compositionend"||!or&&bs(e,t)?(e=fs(),pi=tr=fa=null,ml=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return vs&&t.locale!=="ko"?null:t.data;default:return null}}var nv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ss(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!nv[e.type]:t==="textarea"}function Es(e,t,a,l){fl?dl?dl.push(l):dl=[l]:fl=l,t=no(t,"onChange"),0<t.length&&(a=new gi("onChange","change",null,a,l),e.push({event:a,listeners:t}))}var on=null,rn=null;function iv(e){lm(e,0)}function bi(e){var t=Il(e);if(ls(t))return e}function ws(e,t){if(e==="change")return t}var Ts=!1;if(Qt){var rr;if(Qt){var ur="oninput"in document;if(!ur){var As=document.createElement("div");As.setAttribute("oninput","return;"),ur=typeof As.oninput=="function"}rr=ur}else rr=!1;Ts=rr&&(!document.documentMode||9<document.documentMode)}function js(){on&&(on.detachEvent("onpropertychange",Ms),rn=on=null)}function Ms(e){if(e.propertyName==="value"&&bi(rn)){var t=[];Es(t,rn,e,Fo(e)),ss(iv,t)}}function ov(e,t,a){e==="focusin"?(js(),on=t,rn=a,on.attachEvent("onpropertychange",Ms)):e==="focusout"&&js()}function rv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return bi(rn)}function uv(e,t){if(e==="click")return bi(t)}function cv(e,t){if(e==="input"||e==="change")return bi(t)}function sv(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ct=typeof Object.is=="function"?Object.is:sv;function un(e,t){if(ct(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!Bo.call(t,n)||!ct(e[n],t[n]))return!1}return!0}function Rs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ds(e,t){var a=Rs(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=t&&l>=t)return{node:a,offset:t-e};e=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Rs(a)}}function Cs(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Cs(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Os(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=di(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch(l){a=!1}if(a)e=t.contentWindow;else break;t=di(e.document)}return t}function cr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var fv=Qt&&"documentMode"in document&&11>=document.documentMode,pl=null,sr=null,cn=null,fr=!1;function _s(e,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;fr||pl==null||pl!==di(l)||(l=pl,"selectionStart"in l&&cr(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),cn&&un(cn,l)||(cn=l,l=no(sr,"onSelect"),0<l.length&&(t=new gi("onSelect","select",null,t,a),e.push({event:t,listeners:l}),t.target=pl)))}function qa(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var hl={animationend:qa("Animation","AnimationEnd"),animationiteration:qa("Animation","AnimationIteration"),animationstart:qa("Animation","AnimationStart"),transitionrun:qa("Transition","TransitionRun"),transitionstart:qa("Transition","TransitionStart"),transitioncancel:qa("Transition","TransitionCancel"),transitionend:qa("Transition","TransitionEnd")},dr={},zs={};Qt&&(zs=document.createElement("div").style,"AnimationEvent"in window||(delete hl.animationend.animation,delete hl.animationiteration.animation,delete hl.animationstart.animation),"TransitionEvent"in window||delete hl.transitionend.transition);function ka(e){if(dr[e])return dr[e];if(!hl[e])return e;var t=hl[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in zs)return dr[e]=t[a];return e}var Ls=ka("animationend"),Hs=ka("animationiteration"),Ns=ka("animationstart"),dv=ka("transitionrun"),mv=ka("transitionstart"),pv=ka("transitioncancel"),Bs=ka("transitionend"),Us=new Map,mr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mr.push("scrollEnd");function Dt(e,t){Us.set(e,t),Ba(t,[e])}var qs=new WeakMap;function bt(e,t){if(typeof e=="object"&&e!==null){var a=qs.get(e);return a!==void 0?a:(t={value:e,source:t,stack:ts(t)},qs.set(e,t),t)}return{value:e,source:t,stack:ts(t)}}var xt=[],vl=0,pr=0;function xi(){for(var e=vl,t=pr=vl=0;t<e;){var a=xt[t];xt[t++]=null;var l=xt[t];xt[t++]=null;var n=xt[t];xt[t++]=null;var i=xt[t];if(xt[t++]=null,l!==null&&n!==null){var s=l.pending;s===null?n.next=n:(n.next=s.next,s.next=n),l.pending=n}i!==0&&ks(a,n,i)}}function Si(e,t,a,l){xt[vl++]=e,xt[vl++]=t,xt[vl++]=a,xt[vl++]=l,pr|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function hr(e,t,a,l){return Si(e,t,a,l),Ei(e)}function gl(e,t){return Si(e,null,null,t),Ei(e)}function ks(e,t,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var n=!1,i=e.return;i!==null;)i.childLanes|=a,l=i.alternate,l!==null&&(l.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&t!==null&&(n=31-ut(a),e=i.hiddenUpdates,l=e[n],l===null?e[n]=[t]:l.push(t),t.lane=a|536870912),i):null}function Ei(e){if(50<Ln)throw Ln=0,Su=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var yl={};function hv(e,t,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function st(e,t,a,l){return new hv(e,t,a,l)}function vr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Zt(e,t){var a=e.alternate;return a===null?(a=st(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Gs(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function wi(e,t,a,l,n,i){var s=0;if(l=e,typeof e=="function")vr(e)&&(s=1);else if(typeof e=="string")s=gg(e,a,W.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case ue:return e=st(31,a,t,n),e.elementType=ue,e.lanes=i,e;case U:return Ga(a.children,n,i,t);case G:s=8,n|=24;break;case k:return e=st(12,a,t,n|2),e.elementType=k,e.lanes=i,e;case V:return e=st(13,a,t,n),e.elementType=V,e.lanes=i,e;case ve:return e=st(19,a,t,n),e.elementType=ve,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case q:case K:s=10;break e;case P:s=9;break e;case ae:s=11;break e;case oe:s=14;break e;case re:s=16,l=null;break e}s=29,a=Error(c(130,e===null?"null":typeof e,"")),l=null}return t=st(s,a,t,n),t.elementType=e,t.type=l,t.lanes=i,t}function Ga(e,t,a,l){return e=st(7,e,l,t),e.lanes=a,e}function gr(e,t,a){return e=st(6,e,null,t),e.lanes=a,e}function yr(e,t,a){return t=st(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var bl=[],xl=0,Ti=null,Ai=0,St=[],Et=0,Ya=null,Kt=1,Jt="";function Va(e,t){bl[xl++]=Ai,bl[xl++]=Ti,Ti=e,Ai=t}function Ys(e,t,a){St[Et++]=Kt,St[Et++]=Jt,St[Et++]=Ya,Ya=e;var l=Kt;e=Jt;var n=32-ut(l)-1;l&=~(1<<n),a+=1;var i=32-ut(t)+n;if(30<i){var s=n-n%5;i=(l&(1<<s)-1).toString(32),l>>=s,n-=s,Kt=1<<32-ut(t)+n|a<<n|l,Jt=i+e}else Kt=1<<i|a<<n|l,Jt=e}function br(e){e.return!==null&&(Va(e,1),Ys(e,1,0))}function xr(e){for(;e===Ti;)Ti=bl[--xl],bl[xl]=null,Ai=bl[--xl],bl[xl]=null;for(;e===Ya;)Ya=St[--Et],St[Et]=null,Jt=St[--Et],St[Et]=null,Kt=St[--Et],St[Et]=null}var Ie=null,_e=null,he=!1,Xa=null,Ut=!1,Sr=Error(c(519));function Qa(e){var t=Error(c(418,""));throw dn(bt(t,e)),Sr}function Vs(e){var t=e.stateNode,a=e.type,l=e.memoizedProps;switch(t[$e]=e,t[tt]=l,a){case"dialog":fe("cancel",t),fe("close",t);break;case"iframe":case"object":case"embed":fe("load",t);break;case"video":case"audio":for(a=0;a<Nn.length;a++)fe(Nn[a],t);break;case"source":fe("error",t);break;case"img":case"image":case"link":fe("error",t),fe("load",t);break;case"details":fe("toggle",t);break;case"input":fe("invalid",t),ns(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0),fi(t);break;case"select":fe("invalid",t);break;case"textarea":fe("invalid",t),os(t,l.value,l.defaultValue,l.children),fi(t)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||l.suppressHydrationWarning===!0||rm(t.textContent,a)?(l.popover!=null&&(fe("beforetoggle",t),fe("toggle",t)),l.onScroll!=null&&fe("scroll",t),l.onScrollEnd!=null&&fe("scrollend",t),l.onClick!=null&&(t.onclick=io),t=!0):t=!1,t||Qa(e)}function Xs(e){for(Ie=e.return;Ie;)switch(Ie.tag){case 5:case 13:Ut=!1;return;case 27:case 3:Ut=!0;return;default:Ie=Ie.return}}function sn(e){if(e!==Ie)return!1;if(!he)return Xs(e),he=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Bu(e.type,e.memoizedProps)),a=!a),a&&_e&&Qa(e),Xs(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(a=e.data,a==="/$"){if(t===0){_e=Ot(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++;e=e.nextSibling}_e=null}}else t===27?(t=_e,Ma(e.type)?(e=Gu,Gu=null,_e=e):_e=t):_e=Ie?Ot(e.stateNode.nextSibling):null;return!0}function fn(){_e=Ie=null,he=!1}function Qs(){var e=Xa;return e!==null&&(it===null?it=e:it.push.apply(it,e),Xa=null),e}function dn(e){Xa===null?Xa=[e]:Xa.push(e)}var Er=H(null),Za=null,Wt=null;function da(e,t,a){Y(Er,t._currentValue),t._currentValue=a}function $t(e){e._currentValue=Er.current,X(Er)}function wr(e,t,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===a)break;e=e.return}}function Tr(e,t,a,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var s=n.child;i=i.firstContext;e:for(;i!==null;){var m=i;i=n;for(var b=0;b<t.length;b++)if(m.context===t[b]){i.lanes|=a,m=i.alternate,m!==null&&(m.lanes|=a),wr(i.return,a,e),l||(s=null);break e}i=m.next}}else if(n.tag===18){if(s=n.return,s===null)throw Error(c(341));s.lanes|=a,i=s.alternate,i!==null&&(i.lanes|=a),wr(s,a,e),s=null}else s=n.child;if(s!==null)s.return=n;else for(s=n;s!==null;){if(s===e){s=null;break}if(n=s.sibling,n!==null){n.return=s.return,s=n;break}s=s.return}n=s}}function mn(e,t,a,l){e=null;for(var n=t,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var s=n.alternate;if(s===null)throw Error(c(387));if(s=s.memoizedProps,s!==null){var m=n.type;ct(n.pendingProps.value,s.value)||(e!==null?e.push(m):e=[m])}}else if(n===ot.current){if(s=n.alternate,s===null)throw Error(c(387));s.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(Yn):e=[Yn])}n=n.return}e!==null&&Tr(t,e,a,l),t.flags|=262144}function ji(e){for(e=e.firstContext;e!==null;){if(!ct(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ka(e){Za=e,Wt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pe(e){return Zs(Za,e)}function Mi(e,t){return Za===null&&Ka(e),Zs(e,t)}function Zs(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Wt===null){if(e===null)throw Error(c(308));Wt=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Wt=Wt.next=t;return a}var vv=typeof AbortController!="undefined"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},gv=o.unstable_scheduleCallback,yv=o.unstable_NormalPriority,qe={$$typeof:K,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ar(){return{controller:new vv,data:new Map,refCount:0}}function pn(e){e.refCount--,e.refCount===0&&gv(yv,function(){e.controller.abort()})}var hn=null,jr=0,Sl=0,El=null;function bv(e,t){if(hn===null){var a=hn=[];jr=0,Sl=Ru(),El={status:"pending",value:void 0,then:function(l){a.push(l)}}}return jr++,t.then(Ks,Ks),t}function Ks(){if(--jr===0&&hn!==null){El!==null&&(El.status="fulfilled");var e=hn;hn=null,Sl=0,El=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function xv(e,t){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var Js=R.S;R.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&bv(e,t),Js!==null&&Js(e,t)};var Ja=H(null);function Mr(){var e=Ja.current;return e!==null?e:Te.pooledCache}function Ri(e,t){t===null?Y(Ja,Ja.current):Y(Ja,t.pool)}function Ws(){var e=Mr();return e===null?null:{parent:qe._currentValue,pool:e}}var vn=Error(c(460)),$s=Error(c(474)),Di=Error(c(542)),Rr={then:function(){}};function Ps(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ci(){}function Fs(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Ci,Ci),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ef(e),e;default:if(typeof t.status=="string")t.then(Ci,Ci);else{if(e=Te,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=l}},function(l){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ef(e),e}throw gn=t,vn}}var gn=null;function Is(){if(gn===null)throw Error(c(459));var e=gn;return gn=null,e}function ef(e){if(e===vn||e===Di)throw Error(c(483))}var ma=!1;function Dr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Cr(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function pa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ha(e,t,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(ge&2)!==0){var n=l.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),l.pending=t,t=Ei(e),ks(e,null,a),t}return Si(e,l,t,a),Ei(e)}function yn(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,Kc(e,a)}}function Or(e,t){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?n=i=s:i=i.next=s,a=a.next}while(a!==null);i===null?n=i=t:i=i.next=t}else n=i=t;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var _r=!1;function bn(){if(_r){var e=El;if(e!==null)throw e}}function xn(e,t,a,l){_r=!1;var n=e.updateQueue;ma=!1;var i=n.firstBaseUpdate,s=n.lastBaseUpdate,m=n.shared.pending;if(m!==null){n.shared.pending=null;var b=m,M=b.next;b.next=null,s===null?i=M:s.next=M,s=b;var _=e.alternate;_!==null&&(_=_.updateQueue,m=_.lastBaseUpdate,m!==s&&(m===null?_.firstBaseUpdate=M:m.next=M,_.lastBaseUpdate=b))}if(i!==null){var L=n.baseState;s=0,_=M=b=null,m=i;do{var C=m.lane&-536870913,O=C!==m.lane;if(O?(de&C)===C:(l&C)===C){C!==0&&C===Sl&&(_r=!0),_!==null&&(_=_.next={lane:0,tag:m.tag,payload:m.payload,callback:null,next:null});e:{var I=e,$=m;C=t;var Se=a;switch($.tag){case 1:if(I=$.payload,typeof I=="function"){L=I.call(Se,L,C);break e}L=I;break e;case 3:I.flags=I.flags&-65537|128;case 0:if(I=$.payload,C=typeof I=="function"?I.call(Se,L,C):I,C==null)break e;L=x({},L,C);break e;case 2:ma=!0}}C=m.callback,C!==null&&(e.flags|=64,O&&(e.flags|=8192),O=n.callbacks,O===null?n.callbacks=[C]:O.push(C))}else O={lane:C,tag:m.tag,payload:m.payload,callback:m.callback,next:null},_===null?(M=_=O,b=L):_=_.next=O,s|=C;if(m=m.next,m===null){if(m=n.shared.pending,m===null)break;O=m,m=O.next,O.next=null,n.lastBaseUpdate=O,n.shared.pending=null}}while(!0);_===null&&(b=L),n.baseState=b,n.firstBaseUpdate=M,n.lastBaseUpdate=_,i===null&&(n.shared.lanes=0),wa|=s,e.lanes=s,e.memoizedState=L}}function tf(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function af(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)tf(a[e],t)}var wl=H(null),Oi=H(0);function lf(e,t){e=la,Y(Oi,e),Y(wl,t),la=e|t.baseLanes}function zr(){Y(Oi,la),Y(wl,wl.current)}function Lr(){la=Oi.current,X(wl),X(Oi)}var va=0,ne=null,be=null,Be=null,_i=!1,Tl=!1,Wa=!1,zi=0,Sn=0,Al=null,Sv=0;function Le(){throw Error(c(321))}function Hr(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!ct(e[a],t[a]))return!1;return!0}function Nr(e,t,a,l,n,i){return va=i,ne=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,R.H=e===null||e.memoizedState===null?Gf:Yf,Wa=!1,i=a(l,n),Wa=!1,Tl&&(i=of(t,a,l,n)),nf(e),i}function nf(e){R.H=qi;var t=be!==null&&be.next!==null;if(va=0,Be=be=ne=null,_i=!1,Sn=0,Al=null,t)throw Error(c(300));e===null||Ve||(e=e.dependencies,e!==null&&ji(e)&&(Ve=!0))}function of(e,t,a,l){ne=e;var n=0;do{if(Tl&&(Al=null),Sn=0,Tl=!1,25<=n)throw Error(c(301));if(n+=1,Be=be=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}R.H=Rv,i=t(a,l)}while(Tl);return i}function Ev(){var e=R.H,t=e.useState()[0];return t=typeof t.then=="function"?En(t):t,e=e.useState()[0],(be!==null?be.memoizedState:null)!==e&&(ne.flags|=1024),t}function Br(){var e=zi!==0;return zi=0,e}function Ur(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function qr(e){if(_i){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}_i=!1}va=0,Be=be=ne=null,Tl=!1,Sn=zi=0,Al=null}function lt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Be===null?ne.memoizedState=Be=e:Be=Be.next=e,Be}function Ue(){if(be===null){var e=ne.alternate;e=e!==null?e.memoizedState:null}else e=be.next;var t=Be===null?ne.memoizedState:Be.next;if(t!==null)Be=t,be=e;else{if(e===null)throw ne.alternate===null?Error(c(467)):Error(c(310));be=e,e={memoizedState:be.memoizedState,baseState:be.baseState,baseQueue:be.baseQueue,queue:be.queue,next:null},Be===null?ne.memoizedState=Be=e:Be=Be.next=e}return Be}function kr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function En(e){var t=Sn;return Sn+=1,Al===null&&(Al=[]),e=Fs(Al,e,t),t=ne,(Be===null?t.memoizedState:Be.next)===null&&(t=t.alternate,R.H=t===null||t.memoizedState===null?Gf:Yf),e}function Li(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return En(e);if(e.$$typeof===K)return Pe(e)}throw Error(c(438,String(e)))}function Gr(e){var t=null,a=ne.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var l=ne.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=kr(),ne.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),l=0;l<e;l++)a[l]=Ce;return t.index++,a}function Pt(e,t){return typeof t=="function"?t(e):t}function Hi(e){var t=Ue();return Yr(t,be,e)}function Yr(e,t,a){var l=e.queue;if(l===null)throw Error(c(311));l.lastRenderedReducer=a;var n=e.baseQueue,i=l.pending;if(i!==null){if(n!==null){var s=n.next;n.next=i.next,i.next=s}t.baseQueue=n=i,l.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{t=n.next;var m=s=null,b=null,M=t,_=!1;do{var L=M.lane&-536870913;if(L!==M.lane?(de&L)===L:(va&L)===L){var C=M.revertLane;if(C===0)b!==null&&(b=b.next={lane:0,revertLane:0,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null}),L===Sl&&(_=!0);else if((va&C)===C){M=M.next,C===Sl&&(_=!0);continue}else L={lane:0,revertLane:M.revertLane,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null},b===null?(m=b=L,s=i):b=b.next=L,ne.lanes|=C,wa|=C;L=M.action,Wa&&a(i,L),i=M.hasEagerState?M.eagerState:a(i,L)}else C={lane:L,revertLane:M.revertLane,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null},b===null?(m=b=C,s=i):b=b.next=C,ne.lanes|=L,wa|=L;M=M.next}while(M!==null&&M!==t);if(b===null?s=i:b.next=m,!ct(i,e.memoizedState)&&(Ve=!0,_&&(a=El,a!==null)))throw a;e.memoizedState=i,e.baseState=s,e.baseQueue=b,l.lastRenderedState=i}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Vr(e){var t=Ue(),a=t.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=e;var l=a.dispatch,n=a.pending,i=t.memoizedState;if(n!==null){a.pending=null;var s=n=n.next;do i=e(i,s.action),s=s.next;while(s!==n);ct(i,t.memoizedState)||(Ve=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,l]}function rf(e,t,a){var l=ne,n=Ue(),i=he;if(i){if(a===void 0)throw Error(c(407));a=a()}else a=t();var s=!ct((be||n).memoizedState,a);s&&(n.memoizedState=a,Ve=!0),n=n.queue;var m=sf.bind(null,l,n,e);if(wn(2048,8,m,[e]),n.getSnapshot!==t||s||Be!==null&&Be.memoizedState.tag&1){if(l.flags|=2048,jl(9,Ni(),cf.bind(null,l,n,a,t),null),Te===null)throw Error(c(349));i||(va&124)!==0||uf(l,t,a)}return a}function uf(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ne.updateQueue,t===null?(t=kr(),ne.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function cf(e,t,a,l){t.value=a,t.getSnapshot=l,ff(t)&&df(e)}function sf(e,t,a){return a(function(){ff(t)&&df(e)})}function ff(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!ct(e,a)}catch(l){return!0}}function df(e){var t=gl(e,2);t!==null&&ht(t,e,2)}function Xr(e){var t=lt();if(typeof e=="function"){var a=e;if(e=a(),Wa){ca(!0);try{a()}finally{ca(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pt,lastRenderedState:e},t}function mf(e,t,a,l){return e.baseState=a,Yr(e,be,typeof l=="function"?l:Pt)}function wv(e,t,a,l,n){if(Ui(e))throw Error(c(485));if(e=t.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};R.T!==null?a(!0):i.isTransition=!1,l(i),a=t.pending,a===null?(i.next=t.pending=i,pf(t,i)):(i.next=a.next,t.pending=a.next=i)}}function pf(e,t){var a=t.action,l=t.payload,n=e.state;if(t.isTransition){var i=R.T,s={};R.T=s;try{var m=a(n,l),b=R.S;b!==null&&b(s,m),hf(e,t,m)}catch(M){Qr(e,t,M)}finally{R.T=i}}else try{i=a(n,l),hf(e,t,i)}catch(M){Qr(e,t,M)}}function hf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){vf(e,t,l)},function(l){return Qr(e,t,l)}):vf(e,t,a)}function vf(e,t,a){t.status="fulfilled",t.value=a,gf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,pf(e,a)))}function Qr(e,t,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=a,gf(t),t=t.next;while(t!==l)}e.action=null}function gf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function yf(e,t){return t}function bf(e,t){if(he){var a=Te.formState;if(a!==null){e:{var l=ne;if(he){if(_e){t:{for(var n=_e,i=Ut;n.nodeType!==8;){if(!i){n=null;break t}if(n=Ot(n.nextSibling),n===null){n=null;break t}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){_e=Ot(n.nextSibling),l=n.data==="F!";break e}}Qa(l)}l=!1}l&&(t=a[0])}}return a=lt(),a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:yf,lastRenderedState:t},a.queue=l,a=Uf.bind(null,ne,l),l.dispatch=a,l=Xr(!1),i=$r.bind(null,ne,!1,l.queue),l=lt(),n={state:t,dispatch:null,action:e,pending:null},l.queue=n,a=wv.bind(null,ne,n,i,a),n.dispatch=a,l.memoizedState=e,[t,a,!1]}function xf(e){var t=Ue();return Sf(t,be,e)}function Sf(e,t,a){if(t=Yr(e,t,yf)[0],e=Hi(Pt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=En(t)}catch(s){throw s===vn?Di:s}else l=t;t=Ue();var n=t.queue,i=n.dispatch;return a!==t.memoizedState&&(ne.flags|=2048,jl(9,Ni(),Tv.bind(null,n,a),null)),[l,i,e]}function Tv(e,t){e.action=t}function Ef(e){var t=Ue(),a=be;if(a!==null)return Sf(t,a,e);Ue(),t=t.memoizedState,a=Ue();var l=a.queue.dispatch;return a.memoizedState=e,[t,l,!1]}function jl(e,t,a,l){return e={tag:e,create:a,deps:l,inst:t,next:null},t=ne.updateQueue,t===null&&(t=kr(),ne.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,t.lastEffect=e),e}function Ni(){return{destroy:void 0,resource:void 0}}function wf(){return Ue().memoizedState}function Bi(e,t,a,l){var n=lt();l=l===void 0?null:l,ne.flags|=e,n.memoizedState=jl(1|t,Ni(),a,l)}function wn(e,t,a,l){var n=Ue();l=l===void 0?null:l;var i=n.memoizedState.inst;be!==null&&l!==null&&Hr(l,be.memoizedState.deps)?n.memoizedState=jl(t,i,a,l):(ne.flags|=e,n.memoizedState=jl(1|t,i,a,l))}function Tf(e,t){Bi(8390656,8,e,t)}function Af(e,t){wn(2048,8,e,t)}function jf(e,t){return wn(4,2,e,t)}function Mf(e,t){return wn(4,4,e,t)}function Rf(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Df(e,t,a){a=a!=null?a.concat([e]):null,wn(4,4,Rf.bind(null,t,e),a)}function Zr(){}function Cf(e,t){var a=Ue();t=t===void 0?null:t;var l=a.memoizedState;return t!==null&&Hr(t,l[1])?l[0]:(a.memoizedState=[e,t],e)}function Of(e,t){var a=Ue();t=t===void 0?null:t;var l=a.memoizedState;if(t!==null&&Hr(t,l[1]))return l[0];if(l=e(),Wa){ca(!0);try{e()}finally{ca(!1)}}return a.memoizedState=[l,t],l}function Kr(e,t,a){return a===void 0||(va&1073741824)!==0?e.memoizedState=t:(e.memoizedState=a,e=Ld(),ne.lanes|=e,wa|=e,a)}function _f(e,t,a,l){return ct(a,t)?a:wl.current!==null?(e=Kr(e,a,l),ct(e,t)||(Ve=!0),e):(va&42)===0?(Ve=!0,e.memoizedState=a):(e=Ld(),ne.lanes|=e,wa|=e,t)}function zf(e,t,a,l,n){var i=B.p;B.p=i!==0&&8>i?i:8;var s=R.T,m={};R.T=m,$r(e,!1,t,a);try{var b=n(),M=R.S;if(M!==null&&M(m,b),b!==null&&typeof b=="object"&&typeof b.then=="function"){var _=xv(b,l);Tn(e,t,_,pt(e))}else Tn(e,t,l,pt(e))}catch(L){Tn(e,t,{then:function(){},status:"rejected",reason:L},pt())}finally{B.p=i,R.T=s}}function Av(){}function Jr(e,t,a,l){if(e.tag!==5)throw Error(c(476));var n=Lf(e).queue;zf(e,n,t,Q,a===null?Av:function(){return Hf(e),a(l)})}function Lf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Q,baseState:Q,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pt,lastRenderedState:Q},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pt,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Hf(e){var t=Lf(e).next.queue;Tn(e,t,{},pt())}function Wr(){return Pe(Yn)}function Nf(){return Ue().memoizedState}function Bf(){return Ue().memoizedState}function jv(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=pt();e=pa(a);var l=ha(t,e,a);l!==null&&(ht(l,t,a),yn(l,t,a)),t={cache:Ar()},e.payload=t;return}t=t.return}}function Mv(e,t,a){var l=pt();a={lane:l,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null},Ui(e)?qf(t,a):(a=hr(e,t,a,l),a!==null&&(ht(a,e,l),kf(a,t,l)))}function Uf(e,t,a){var l=pt();Tn(e,t,a,l)}function Tn(e,t,a,l){var n={lane:l,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ui(e))qf(t,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,m=i(s,a);if(n.hasEagerState=!0,n.eagerState=m,ct(m,s))return Si(e,t,n,0),Te===null&&xi(),!1}catch(b){}finally{}if(a=hr(e,t,n,l),a!==null)return ht(a,e,l),kf(a,t,l),!0}return!1}function $r(e,t,a,l){if(l={lane:2,revertLane:Ru(),action:l,hasEagerState:!1,eagerState:null,next:null},Ui(e)){if(t)throw Error(c(479))}else t=hr(e,a,l,2),t!==null&&ht(t,e,2)}function Ui(e){var t=e.alternate;return e===ne||t!==null&&t===ne}function qf(e,t){Tl=_i=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function kf(e,t,a){if((a&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,Kc(e,a)}}var qi={readContext:Pe,use:Li,useCallback:Le,useContext:Le,useEffect:Le,useImperativeHandle:Le,useLayoutEffect:Le,useInsertionEffect:Le,useMemo:Le,useReducer:Le,useRef:Le,useState:Le,useDebugValue:Le,useDeferredValue:Le,useTransition:Le,useSyncExternalStore:Le,useId:Le,useHostTransitionStatus:Le,useFormState:Le,useActionState:Le,useOptimistic:Le,useMemoCache:Le,useCacheRefresh:Le},Gf={readContext:Pe,use:Li,useCallback:function(e,t){return lt().memoizedState=[e,t===void 0?null:t],e},useContext:Pe,useEffect:Tf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Bi(4194308,4,Rf.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Bi(4194308,4,e,t)},useInsertionEffect:function(e,t){Bi(4,2,e,t)},useMemo:function(e,t){var a=lt();t=t===void 0?null:t;var l=e();if(Wa){ca(!0);try{e()}finally{ca(!1)}}return a.memoizedState=[l,t],l},useReducer:function(e,t,a){var l=lt();if(a!==void 0){var n=a(t);if(Wa){ca(!0);try{a(t)}finally{ca(!1)}}}else n=t;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=Mv.bind(null,ne,e),[l.memoizedState,e]},useRef:function(e){var t=lt();return e={current:e},t.memoizedState=e},useState:function(e){e=Xr(e);var t=e.queue,a=Uf.bind(null,ne,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Zr,useDeferredValue:function(e,t){var a=lt();return Kr(a,e,t)},useTransition:function(){var e=Xr(!1);return e=zf.bind(null,ne,e.queue,!0,!1),lt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var l=ne,n=lt();if(he){if(a===void 0)throw Error(c(407));a=a()}else{if(a=t(),Te===null)throw Error(c(349));(de&124)!==0||uf(l,t,a)}n.memoizedState=a;var i={value:a,getSnapshot:t};return n.queue=i,Tf(sf.bind(null,l,i,e),[e]),l.flags|=2048,jl(9,Ni(),cf.bind(null,l,i,a,t),null),a},useId:function(){var e=lt(),t=Te.identifierPrefix;if(he){var a=Jt,l=Kt;a=(l&~(1<<32-ut(l)-1)).toString(32)+a,t="«"+t+"R"+a,a=zi++,0<a&&(t+="H"+a.toString(32)),t+="»"}else a=Sv++,t="«"+t+"r"+a.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:Wr,useFormState:bf,useActionState:bf,useOptimistic:function(e){var t=lt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=$r.bind(null,ne,!0,a),a.dispatch=t,[e,t]},useMemoCache:Gr,useCacheRefresh:function(){return lt().memoizedState=jv.bind(null,ne)}},Yf={readContext:Pe,use:Li,useCallback:Cf,useContext:Pe,useEffect:Af,useImperativeHandle:Df,useInsertionEffect:jf,useLayoutEffect:Mf,useMemo:Of,useReducer:Hi,useRef:wf,useState:function(){return Hi(Pt)},useDebugValue:Zr,useDeferredValue:function(e,t){var a=Ue();return _f(a,be.memoizedState,e,t)},useTransition:function(){var e=Hi(Pt)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:En(e),t]},useSyncExternalStore:rf,useId:Nf,useHostTransitionStatus:Wr,useFormState:xf,useActionState:xf,useOptimistic:function(e,t){var a=Ue();return mf(a,be,e,t)},useMemoCache:Gr,useCacheRefresh:Bf},Rv={readContext:Pe,use:Li,useCallback:Cf,useContext:Pe,useEffect:Af,useImperativeHandle:Df,useInsertionEffect:jf,useLayoutEffect:Mf,useMemo:Of,useReducer:Vr,useRef:wf,useState:function(){return Vr(Pt)},useDebugValue:Zr,useDeferredValue:function(e,t){var a=Ue();return be===null?Kr(a,e,t):_f(a,be.memoizedState,e,t)},useTransition:function(){var e=Vr(Pt)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:En(e),t]},useSyncExternalStore:rf,useId:Nf,useHostTransitionStatus:Wr,useFormState:Ef,useActionState:Ef,useOptimistic:function(e,t){var a=Ue();return be!==null?mf(a,be,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Gr,useCacheRefresh:Bf},Ml=null,An=0;function ki(e){var t=An;return An+=1,Ml===null&&(Ml=[]),Fs(Ml,e,t)}function jn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Gi(e,t){throw t.$$typeof===w?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Vf(e){var t=e._init;return t(e._payload)}function Xf(e){function t(A,E){if(e){var j=A.deletions;j===null?(A.deletions=[E],A.flags|=16):j.push(E)}}function a(A,E){if(!e)return null;for(;E!==null;)t(A,E),E=E.sibling;return null}function l(A){for(var E=new Map;A!==null;)A.key!==null?E.set(A.key,A):E.set(A.index,A),A=A.sibling;return E}function n(A,E){return A=Zt(A,E),A.index=0,A.sibling=null,A}function i(A,E,j){return A.index=j,e?(j=A.alternate,j!==null?(j=j.index,j<E?(A.flags|=67108866,E):j):(A.flags|=67108866,E)):(A.flags|=1048576,E)}function s(A){return e&&A.alternate===null&&(A.flags|=67108866),A}function m(A,E,j,z){return E===null||E.tag!==6?(E=gr(j,A.mode,z),E.return=A,E):(E=n(E,j),E.return=A,E)}function b(A,E,j,z){var Z=j.type;return Z===U?_(A,E,j.props.children,z,j.key):E!==null&&(E.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===re&&Vf(Z)===E.type)?(E=n(E,j.props),jn(E,j),E.return=A,E):(E=wi(j.type,j.key,j.props,null,A.mode,z),jn(E,j),E.return=A,E)}function M(A,E,j,z){return E===null||E.tag!==4||E.stateNode.containerInfo!==j.containerInfo||E.stateNode.implementation!==j.implementation?(E=yr(j,A.mode,z),E.return=A,E):(E=n(E,j.children||[]),E.return=A,E)}function _(A,E,j,z,Z){return E===null||E.tag!==7?(E=Ga(j,A.mode,z,Z),E.return=A,E):(E=n(E,j),E.return=A,E)}function L(A,E,j){if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return E=gr(""+E,A.mode,j),E.return=A,E;if(typeof E=="object"&&E!==null){switch(E.$$typeof){case D:return j=wi(E.type,E.key,E.props,null,A.mode,j),jn(j,E),j.return=A,j;case N:return E=yr(E,A.mode,j),E.return=A,E;case re:var z=E._init;return E=z(E._payload),L(A,E,j)}if(je(E)||Ae(E))return E=Ga(E,A.mode,j,null),E.return=A,E;if(typeof E.then=="function")return L(A,ki(E),j);if(E.$$typeof===K)return L(A,Mi(A,E),j);Gi(A,E)}return null}function C(A,E,j,z){var Z=E!==null?E.key:null;if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return Z!==null?null:m(A,E,""+j,z);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case D:return j.key===Z?b(A,E,j,z):null;case N:return j.key===Z?M(A,E,j,z):null;case re:return Z=j._init,j=Z(j._payload),C(A,E,j,z)}if(je(j)||Ae(j))return Z!==null?null:_(A,E,j,z,null);if(typeof j.then=="function")return C(A,E,ki(j),z);if(j.$$typeof===K)return C(A,E,Mi(A,j),z);Gi(A,j)}return null}function O(A,E,j,z,Z){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return A=A.get(j)||null,m(E,A,""+z,Z);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case D:return A=A.get(z.key===null?j:z.key)||null,b(E,A,z,Z);case N:return A=A.get(z.key===null?j:z.key)||null,M(E,A,z,Z);case re:var ie=z._init;return z=ie(z._payload),O(A,E,j,z,Z)}if(je(z)||Ae(z))return A=A.get(j)||null,_(E,A,z,Z,null);if(typeof z.then=="function")return O(A,E,j,ki(z),Z);if(z.$$typeof===K)return O(A,E,j,Mi(E,z),Z);Gi(E,z)}return null}function I(A,E,j,z){for(var Z=null,ie=null,J=E,F=E=0,Qe=null;J!==null&&F<j.length;F++){J.index>F?(Qe=J,J=null):Qe=J.sibling;var pe=C(A,J,j[F],z);if(pe===null){J===null&&(J=Qe);break}e&&J&&pe.alternate===null&&t(A,J),E=i(pe,E,F),ie===null?Z=pe:ie.sibling=pe,ie=pe,J=Qe}if(F===j.length)return a(A,J),he&&Va(A,F),Z;if(J===null){for(;F<j.length;F++)J=L(A,j[F],z),J!==null&&(E=i(J,E,F),ie===null?Z=J:ie.sibling=J,ie=J);return he&&Va(A,F),Z}for(J=l(J);F<j.length;F++)Qe=O(J,A,F,j[F],z),Qe!==null&&(e&&Qe.alternate!==null&&J.delete(Qe.key===null?F:Qe.key),E=i(Qe,E,F),ie===null?Z=Qe:ie.sibling=Qe,ie=Qe);return e&&J.forEach(function(_a){return t(A,_a)}),he&&Va(A,F),Z}function $(A,E,j,z){if(j==null)throw Error(c(151));for(var Z=null,ie=null,J=E,F=E=0,Qe=null,pe=j.next();J!==null&&!pe.done;F++,pe=j.next()){J.index>F?(Qe=J,J=null):Qe=J.sibling;var _a=C(A,J,pe.value,z);if(_a===null){J===null&&(J=Qe);break}e&&J&&_a.alternate===null&&t(A,J),E=i(_a,E,F),ie===null?Z=_a:ie.sibling=_a,ie=_a,J=Qe}if(pe.done)return a(A,J),he&&Va(A,F),Z;if(J===null){for(;!pe.done;F++,pe=j.next())pe=L(A,pe.value,z),pe!==null&&(E=i(pe,E,F),ie===null?Z=pe:ie.sibling=pe,ie=pe);return he&&Va(A,F),Z}for(J=l(J);!pe.done;F++,pe=j.next())pe=O(J,A,F,pe.value,z),pe!==null&&(e&&pe.alternate!==null&&J.delete(pe.key===null?F:pe.key),E=i(pe,E,F),ie===null?Z=pe:ie.sibling=pe,ie=pe);return e&&J.forEach(function(Dg){return t(A,Dg)}),he&&Va(A,F),Z}function Se(A,E,j,z){if(typeof j=="object"&&j!==null&&j.type===U&&j.key===null&&(j=j.props.children),typeof j=="object"&&j!==null){switch(j.$$typeof){case D:e:{for(var Z=j.key;E!==null;){if(E.key===Z){if(Z=j.type,Z===U){if(E.tag===7){a(A,E.sibling),z=n(E,j.props.children),z.return=A,A=z;break e}}else if(E.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===re&&Vf(Z)===E.type){a(A,E.sibling),z=n(E,j.props),jn(z,j),z.return=A,A=z;break e}a(A,E);break}else t(A,E);E=E.sibling}j.type===U?(z=Ga(j.props.children,A.mode,z,j.key),z.return=A,A=z):(z=wi(j.type,j.key,j.props,null,A.mode,z),jn(z,j),z.return=A,A=z)}return s(A);case N:e:{for(Z=j.key;E!==null;){if(E.key===Z)if(E.tag===4&&E.stateNode.containerInfo===j.containerInfo&&E.stateNode.implementation===j.implementation){a(A,E.sibling),z=n(E,j.children||[]),z.return=A,A=z;break e}else{a(A,E);break}else t(A,E);E=E.sibling}z=yr(j,A.mode,z),z.return=A,A=z}return s(A);case re:return Z=j._init,j=Z(j._payload),Se(A,E,j,z)}if(je(j))return I(A,E,j,z);if(Ae(j)){if(Z=Ae(j),typeof Z!="function")throw Error(c(150));return j=Z.call(j),$(A,E,j,z)}if(typeof j.then=="function")return Se(A,E,ki(j),z);if(j.$$typeof===K)return Se(A,E,Mi(A,j),z);Gi(A,j)}return typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint"?(j=""+j,E!==null&&E.tag===6?(a(A,E.sibling),z=n(E,j),z.return=A,A=z):(a(A,E),z=gr(j,A.mode,z),z.return=A,A=z),s(A)):a(A,E)}return function(A,E,j,z){try{An=0;var Z=Se(A,E,j,z);return Ml=null,Z}catch(J){if(J===vn||J===Di)throw J;var ie=st(29,J,null,A.mode);return ie.lanes=z,ie.return=A,ie}finally{}}}var Rl=Xf(!0),Qf=Xf(!1),wt=H(null),qt=null;function ga(e){var t=e.alternate;Y(ke,ke.current&1),Y(wt,e),qt===null&&(t===null||wl.current!==null||t.memoizedState!==null)&&(qt=e)}function Zf(e){if(e.tag===22){if(Y(ke,ke.current),Y(wt,e),qt===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(qt=e)}}else ya()}function ya(){Y(ke,ke.current),Y(wt,wt.current)}function Ft(e){X(wt),qt===e&&(qt=null),X(ke)}var ke=H(0);function Yi(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||ku(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function Pr(e,t,a,l){t=e.memoizedState,a=a(l,t),a=a==null?t:x({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Fr={enqueueSetState:function(e,t,a){e=e._reactInternals;var l=pt(),n=pa(l);n.payload=t,a!=null&&(n.callback=a),t=ha(e,n,l),t!==null&&(ht(t,e,l),yn(t,e,l))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var l=pt(),n=pa(l);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=ha(e,n,l),t!==null&&(ht(t,e,l),yn(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=pt(),l=pa(a);l.tag=2,t!=null&&(l.callback=t),t=ha(e,l,a),t!==null&&(ht(t,e,a),yn(t,e,a))}};function Kf(e,t,a,l,n,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,s):t.prototype&&t.prototype.isPureReactComponent?!un(a,l)||!un(n,i):!0}function Jf(e,t,a,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==e&&Fr.enqueueReplaceState(t,t.state,null)}function $a(e,t){var a=t;if("ref"in t){a={};for(var l in t)l!=="ref"&&(a[l]=t[l])}if(e=e.defaultProps){a===t&&(a=x({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}var Vi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Wf(e){Vi(e)}function $f(e){console.error(e)}function Pf(e){Vi(e)}function Xi(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function Ff(e,t,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function Ir(e,t,a){return a=pa(a),a.tag=3,a.payload={element:null},a.callback=function(){Xi(e,t)},a}function If(e){return e=pa(e),e.tag=3,e}function ed(e,t,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var i=l.value;e.payload=function(){return n(i)},e.callback=function(){Ff(t,a,l)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){Ff(t,a,l),typeof n!="function"&&(Ta===null?Ta=new Set([this]):Ta.add(this));var m=l.stack;this.componentDidCatch(l.value,{componentStack:m!==null?m:""})})}function Dv(e,t,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=a.alternate,t!==null&&mn(t,a,n,!0),a=wt.current,a!==null){switch(a.tag){case 13:return qt===null?wu():a.alternate===null&&ze===0&&(ze=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===Rr?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([l]):t.add(l),Au(e,l,n)),!1;case 22:return a.flags|=65536,l===Rr?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([l]):a.add(l)),Au(e,l,n)),!1}throw Error(c(435,a.tag))}return Au(e,l,n),wu(),!1}if(he)return t=wt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,l!==Sr&&(e=Error(c(422),{cause:l}),dn(bt(e,a)))):(l!==Sr&&(t=Error(c(423),{cause:l}),dn(bt(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=bt(l,a),n=Ir(e.stateNode,l,n),Or(e,n),ze!==4&&(ze=2)),!1;var i=Error(c(520),{cause:l});if(i=bt(i,a),zn===null?zn=[i]:zn.push(i),ze!==4&&(ze=2),t===null)return!0;l=bt(l,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=Ir(a.stateNode,l,e),Or(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Ta===null||!Ta.has(i))))return a.flags|=65536,n&=-n,a.lanes|=n,n=If(n),ed(n,e,a,l),Or(a,n),!1}a=a.return}while(a!==null);return!1}var td=Error(c(461)),Ve=!1;function Ze(e,t,a,l){t.child=e===null?Qf(t,null,a,l):Rl(t,e.child,a,l)}function ad(e,t,a,l,n){a=a.render;var i=t.ref;if("ref"in l){var s={};for(var m in l)m!=="ref"&&(s[m]=l[m])}else s=l;return Ka(t),l=Nr(e,t,a,s,i,n),m=Br(),e!==null&&!Ve?(Ur(e,t,n),It(e,t,n)):(he&&m&&br(t),t.flags|=1,Ze(e,t,l,n),t.child)}function ld(e,t,a,l,n){if(e===null){var i=a.type;return typeof i=="function"&&!vr(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,nd(e,t,i,l,n)):(e=wi(a.type,null,l,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!ru(e,n)){var s=i.memoizedProps;if(a=a.compare,a=a!==null?a:un,a(s,l)&&e.ref===t.ref)return It(e,t,n)}return t.flags|=1,e=Zt(i,l),e.ref=t.ref,e.return=t,t.child=e}function nd(e,t,a,l,n){if(e!==null){var i=e.memoizedProps;if(un(i,l)&&e.ref===t.ref)if(Ve=!1,t.pendingProps=l=i,ru(e,n))(e.flags&131072)!==0&&(Ve=!0);else return t.lanes=e.lanes,It(e,t,n)}return eu(e,t,a,l,n)}function id(e,t,a){var l=t.pendingProps,n=l.children,i=e!==null?e.memoizedState:null;if(l.mode==="hidden"){if((t.flags&128)!==0){if(l=i!==null?i.baseLanes|a:a,e!==null){for(n=t.child=e.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;t.childLanes=i&~l}else t.childLanes=0,t.child=null;return od(e,t,l,a)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ri(t,i!==null?i.cachePool:null),i!==null?lf(t,i):zr(),Zf(t);else return t.lanes=t.childLanes=536870912,od(e,t,i!==null?i.baseLanes|a:a,a)}else i!==null?(Ri(t,i.cachePool),lf(t,i),ya(),t.memoizedState=null):(e!==null&&Ri(t,null),zr(),ya());return Ze(e,t,n,a),t.child}function od(e,t,a,l){var n=Mr();return n=n===null?null:{parent:qe._currentValue,pool:n},t.memoizedState={baseLanes:a,cachePool:n},e!==null&&Ri(t,null),zr(),Zf(t),e!==null&&mn(e,t,l,!0),null}function Qi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(c(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function eu(e,t,a,l,n){return Ka(t),a=Nr(e,t,a,l,void 0,n),l=Br(),e!==null&&!Ve?(Ur(e,t,n),It(e,t,n)):(he&&l&&br(t),t.flags|=1,Ze(e,t,a,n),t.child)}function rd(e,t,a,l,n,i){return Ka(t),t.updateQueue=null,a=of(t,l,a,n),nf(e),l=Br(),e!==null&&!Ve?(Ur(e,t,i),It(e,t,i)):(he&&l&&br(t),t.flags|=1,Ze(e,t,a,i),t.child)}function ud(e,t,a,l,n){if(Ka(t),t.stateNode===null){var i=yl,s=a.contextType;typeof s=="object"&&s!==null&&(i=Pe(s)),i=new a(l,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Fr,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=l,i.state=t.memoizedState,i.refs={},Dr(t),s=a.contextType,i.context=typeof s=="object"&&s!==null?Pe(s):yl,i.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(Pr(t,a,s,l),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&Fr.enqueueReplaceState(i,i.state,null),xn(t,l,i,n),bn(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){i=t.stateNode;var m=t.memoizedProps,b=$a(a,m);i.props=b;var M=i.context,_=a.contextType;s=yl,typeof _=="object"&&_!==null&&(s=Pe(_));var L=a.getDerivedStateFromProps;_=typeof L=="function"||typeof i.getSnapshotBeforeUpdate=="function",m=t.pendingProps!==m,_||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(m||M!==s)&&Jf(t,i,l,s),ma=!1;var C=t.memoizedState;i.state=C,xn(t,l,i,n),bn(),M=t.memoizedState,m||C!==M||ma?(typeof L=="function"&&(Pr(t,a,L,l),M=t.memoizedState),(b=ma||Kf(t,a,b,l,C,M,s))?(_||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=M),i.props=l,i.state=M,i.context=s,l=b):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{i=t.stateNode,Cr(e,t),s=t.memoizedProps,_=$a(a,s),i.props=_,L=t.pendingProps,C=i.context,M=a.contextType,b=yl,typeof M=="object"&&M!==null&&(b=Pe(M)),m=a.getDerivedStateFromProps,(M=typeof m=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==L||C!==b)&&Jf(t,i,l,b),ma=!1,C=t.memoizedState,i.state=C,xn(t,l,i,n),bn();var O=t.memoizedState;s!==L||C!==O||ma||e!==null&&e.dependencies!==null&&ji(e.dependencies)?(typeof m=="function"&&(Pr(t,a,m,l),O=t.memoizedState),(_=ma||Kf(t,a,_,l,C,O,b)||e!==null&&e.dependencies!==null&&ji(e.dependencies))?(M||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,O,b),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,O,b)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&C===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&C===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=O),i.props=l,i.state=O,i.context=b,l=_):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&C===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&C===e.memoizedState||(t.flags|=1024),l=!1)}return i=l,Qi(e,t),l=(t.flags&128)!==0,i||l?(i=t.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&l?(t.child=Rl(t,e.child,null,n),t.child=Rl(t,null,a,n)):Ze(e,t,a,n),t.memoizedState=i.state,e=t.child):e=It(e,t,n),e}function cd(e,t,a,l){return fn(),t.flags|=256,Ze(e,t,a,l),t.child}var tu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function au(e){return{baseLanes:e,cachePool:Ws()}}function lu(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Tt),e}function sd(e,t,a){var l=t.pendingProps,n=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(ke.current&2)!==0),s&&(n=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(he){if(n?ga(t):ya(),he){var m=_e,b;if(b=m){e:{for(b=m,m=Ut;b.nodeType!==8;){if(!m){m=null;break e}if(b=Ot(b.nextSibling),b===null){m=null;break e}}m=b}m!==null?(t.memoizedState={dehydrated:m,treeContext:Ya!==null?{id:Kt,overflow:Jt}:null,retryLane:536870912,hydrationErrors:null},b=st(18,null,null,0),b.stateNode=m,b.return=t,t.child=b,Ie=t,_e=null,b=!0):b=!1}b||Qa(t)}if(m=t.memoizedState,m!==null&&(m=m.dehydrated,m!==null))return ku(m)?t.lanes=32:t.lanes=536870912,null;Ft(t)}return m=l.children,l=l.fallback,n?(ya(),n=t.mode,m=Zi({mode:"hidden",children:m},n),l=Ga(l,n,a,null),m.return=t,l.return=t,m.sibling=l,t.child=m,n=t.child,n.memoizedState=au(a),n.childLanes=lu(e,s,a),t.memoizedState=tu,l):(ga(t),nu(t,m))}if(b=e.memoizedState,b!==null&&(m=b.dehydrated,m!==null)){if(i)t.flags&256?(ga(t),t.flags&=-257,t=iu(e,t,a)):t.memoizedState!==null?(ya(),t.child=e.child,t.flags|=128,t=null):(ya(),n=l.fallback,m=t.mode,l=Zi({mode:"visible",children:l.children},m),n=Ga(n,m,a,null),n.flags|=2,l.return=t,n.return=t,l.sibling=n,t.child=l,Rl(t,e.child,null,a),l=t.child,l.memoizedState=au(a),l.childLanes=lu(e,s,a),t.memoizedState=tu,t=n);else if(ga(t),ku(m)){if(s=m.nextSibling&&m.nextSibling.dataset,s)var M=s.dgst;s=M,l=Error(c(419)),l.stack="",l.digest=s,dn({value:l,source:null,stack:null}),t=iu(e,t,a)}else if(Ve||mn(e,t,a,!1),s=(a&e.childLanes)!==0,Ve||s){if(s=Te,s!==null&&(l=a&-a,l=(l&42)!==0?1:Go(l),l=(l&(s.suspendedLanes|a))!==0?0:l,l!==0&&l!==b.retryLane))throw b.retryLane=l,gl(e,l),ht(s,e,l),td;m.data==="$?"||wu(),t=iu(e,t,a)}else m.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=b.treeContext,_e=Ot(m.nextSibling),Ie=t,he=!0,Xa=null,Ut=!1,e!==null&&(St[Et++]=Kt,St[Et++]=Jt,St[Et++]=Ya,Kt=e.id,Jt=e.overflow,Ya=t),t=nu(t,l.children),t.flags|=4096);return t}return n?(ya(),n=l.fallback,m=t.mode,b=e.child,M=b.sibling,l=Zt(b,{mode:"hidden",children:l.children}),l.subtreeFlags=b.subtreeFlags&65011712,M!==null?n=Zt(M,n):(n=Ga(n,m,a,null),n.flags|=2),n.return=t,l.return=t,l.sibling=n,t.child=l,l=n,n=t.child,m=e.child.memoizedState,m===null?m=au(a):(b=m.cachePool,b!==null?(M=qe._currentValue,b=b.parent!==M?{parent:M,pool:M}:b):b=Ws(),m={baseLanes:m.baseLanes|a,cachePool:b}),n.memoizedState=m,n.childLanes=lu(e,s,a),t.memoizedState=tu,l):(ga(t),a=e.child,e=a.sibling,a=Zt(a,{mode:"visible",children:l.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function nu(e,t){return t=Zi({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Zi(e,t){return e=st(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function iu(e,t,a){return Rl(t,e.child,null,a),e=nu(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function fd(e,t,a){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),wr(e.return,t,a)}function ou(e,t,a,l,n){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=l,i.tail=a,i.tailMode=n)}function dd(e,t,a){var l=t.pendingProps,n=l.revealOrder,i=l.tail;if(Ze(e,t,l.children,a),l=ke.current,(l&2)!==0)l=l&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&fd(e,a,t);else if(e.tag===19)fd(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}l&=1}switch(Y(ke,l),n){case"forwards":for(a=t.child,n=null;a!==null;)e=a.alternate,e!==null&&Yi(e)===null&&(n=a),a=a.sibling;a=n,a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),ou(t,!1,n,a,i);break;case"backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Yi(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}ou(t,!0,a,null,i);break;case"together":ou(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function It(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),wa|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(mn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,a=Zt(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Zt(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function ru(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ji(e)))}function Cv(e,t,a){switch(t.tag){case 3:Me(t,t.stateNode.containerInfo),da(t,qe,e.memoizedState.cache),fn();break;case 27:case 5:No(t);break;case 4:Me(t,t.stateNode.containerInfo);break;case 10:da(t,t.type,t.memoizedProps.value);break;case 13:var l=t.memoizedState;if(l!==null)return l.dehydrated!==null?(ga(t),t.flags|=128,null):(a&t.child.childLanes)!==0?sd(e,t,a):(ga(t),e=It(e,t,a),e!==null?e.sibling:null);ga(t);break;case 19:var n=(e.flags&128)!==0;if(l=(a&t.childLanes)!==0,l||(mn(e,t,a,!1),l=(a&t.childLanes)!==0),n){if(l)return dd(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),Y(ke,ke.current),l)break;return null;case 22:case 23:return t.lanes=0,id(e,t,a);case 24:da(t,qe,e.memoizedState.cache)}return It(e,t,a)}function md(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ve=!0;else{if(!ru(e,a)&&(t.flags&128)===0)return Ve=!1,Cv(e,t,a);Ve=(e.flags&131072)!==0}else Ve=!1,he&&(t.flags&1048576)!==0&&Ys(t,Ai,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var l=t.elementType,n=l._init;if(l=n(l._payload),t.type=l,typeof l=="function")vr(l)?(e=$a(l,e),t.tag=1,t=ud(null,t,l,e,a)):(t.tag=0,t=eu(null,t,l,e,a));else{if(l!=null){if(n=l.$$typeof,n===ae){t.tag=11,t=ad(null,t,l,e,a);break e}else if(n===oe){t.tag=14,t=ld(null,t,l,e,a);break e}}throw t=We(l)||l,Error(c(306,t,""))}}return t;case 0:return eu(e,t,t.type,t.pendingProps,a);case 1:return l=t.type,n=$a(l,t.pendingProps),ud(e,t,l,n,a);case 3:e:{if(Me(t,t.stateNode.containerInfo),e===null)throw Error(c(387));l=t.pendingProps;var i=t.memoizedState;n=i.element,Cr(e,t),xn(t,l,null,a);var s=t.memoizedState;if(l=s.cache,da(t,qe,l),l!==i.cache&&Tr(t,[qe],a,!0),bn(),l=s.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=cd(e,t,l,a);break e}else if(l!==n){n=bt(Error(c(424)),t),dn(n),t=cd(e,t,l,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(_e=Ot(e.firstChild),Ie=t,he=!0,Xa=null,Ut=!0,a=Qf(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(fn(),l===n){t=It(e,t,a);break e}Ze(e,t,l,a)}t=t.child}return t;case 26:return Qi(e,t),e===null?(a=gm(t.type,null,t.pendingProps,null))?t.memoizedState=a:he||(a=t.type,e=t.pendingProps,l=oo(te.current).createElement(a),l[$e]=t,l[tt]=e,Je(l,a,e),Ye(l),t.stateNode=l):t.memoizedState=gm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return No(t),e===null&&he&&(l=t.stateNode=pm(t.type,t.pendingProps,te.current),Ie=t,Ut=!0,n=_e,Ma(t.type)?(Gu=n,_e=Ot(l.firstChild)):_e=n),Ze(e,t,t.pendingProps.children,a),Qi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&he&&((n=l=_e)&&(l=ng(l,t.type,t.pendingProps,Ut),l!==null?(t.stateNode=l,Ie=t,_e=Ot(l.firstChild),Ut=!1,n=!0):n=!1),n||Qa(t)),No(t),n=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,l=i.children,Bu(n,i)?l=null:s!==null&&Bu(n,s)&&(t.flags|=32),t.memoizedState!==null&&(n=Nr(e,t,Ev,null,null,a),Yn._currentValue=n),Qi(e,t),Ze(e,t,l,a),t.child;case 6:return e===null&&he&&((e=a=_e)&&(a=ig(a,t.pendingProps,Ut),a!==null?(t.stateNode=a,Ie=t,_e=null,e=!0):e=!1),e||Qa(t)),null;case 13:return sd(e,t,a);case 4:return Me(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=Rl(t,null,l,a):Ze(e,t,l,a),t.child;case 11:return ad(e,t,t.type,t.pendingProps,a);case 7:return Ze(e,t,t.pendingProps,a),t.child;case 8:return Ze(e,t,t.pendingProps.children,a),t.child;case 12:return Ze(e,t,t.pendingProps.children,a),t.child;case 10:return l=t.pendingProps,da(t,t.type,l.value),Ze(e,t,l.children,a),t.child;case 9:return n=t.type._context,l=t.pendingProps.children,Ka(t),n=Pe(n),l=l(n),t.flags|=1,Ze(e,t,l,a),t.child;case 14:return ld(e,t,t.type,t.pendingProps,a);case 15:return nd(e,t,t.type,t.pendingProps,a);case 19:return dd(e,t,a);case 31:return l=t.pendingProps,a=t.mode,l={mode:l.mode,children:l.children},e===null?(a=Zi(l,a),a.ref=t.ref,t.child=a,a.return=t,t=a):(a=Zt(e.child,l),a.ref=t.ref,t.child=a,a.return=t,t=a),t;case 22:return id(e,t,a);case 24:return Ka(t),l=Pe(qe),e===null?(n=Mr(),n===null&&(n=Te,i=Ar(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=a),n=i),t.memoizedState={parent:l,cache:n},Dr(t),da(t,qe,n)):((e.lanes&a)!==0&&(Cr(e,t),xn(t,null,null,a),bn()),n=e.memoizedState,i=t.memoizedState,n.parent!==l?(n={parent:l,cache:l},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),da(t,qe,l)):(l=i.cache,da(t,qe,l),l!==n.cache&&Tr(t,[qe],a,!0))),Ze(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function ea(e){e.flags|=4}function pd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Em(t)){if(t=wt.current,t!==null&&((de&4194048)===de?qt!==null:(de&62914560)!==de&&(de&536870912)===0||t!==qt))throw gn=Rr,$s;e.flags|=8192}}function Ki(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Qc():536870912,e.lanes|=t,_l|=t)}function Mn(e,t){if(!he)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function Oe(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&65011712,l|=n.flags&65011712,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=a,t}function Ov(e,t,a){var l=t.pendingProps;switch(xr(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Oe(t),null;case 1:return Oe(t),null;case 3:return a=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),$t(qe),ua(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(sn(t)?ea(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Qs())),Oe(t),null;case 26:return a=t.memoizedState,e===null?(ea(t),a!==null?(Oe(t),pd(t,a)):(Oe(t),t.flags&=-16777217)):a?a!==e.memoizedState?(ea(t),Oe(t),pd(t,a)):(Oe(t),t.flags&=-16777217):(e.memoizedProps!==l&&ea(t),Oe(t),t.flags&=-16777217),null;case 27:ni(t),a=te.current;var n=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==l&&ea(t);else{if(!l){if(t.stateNode===null)throw Error(c(166));return Oe(t),null}e=W.current,sn(t)?Vs(t):(e=pm(n,l,a),t.stateNode=e,ea(t))}return Oe(t),null;case 5:if(ni(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&ea(t);else{if(!l){if(t.stateNode===null)throw Error(c(166));return Oe(t),null}if(e=W.current,sn(t))Vs(t);else{switch(n=oo(te.current),e){case 1:e=n.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:e=n.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":e=n.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":e=n.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":e=n.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof l.is=="string"?n.createElement("select",{is:l.is}):n.createElement("select"),l.multiple?e.multiple=!0:l.size&&(e.size=l.size);break;default:e=typeof l.is=="string"?n.createElement(a,{is:l.is}):n.createElement(a)}}e[$e]=t,e[tt]=l;e:for(n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.tag!==27&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}t.stateNode=e;e:switch(Je(e,a,l),a){case"button":case"input":case"select":case"textarea":e=!!l.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&ea(t)}}return Oe(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&ea(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(c(166));if(e=te.current,sn(t)){if(e=t.stateNode,a=t.memoizedProps,l=null,n=Ie,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[$e]=t,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||rm(e.nodeValue,a)),e||Qa(t)}else e=oo(e).createTextNode(l),e[$e]=t,t.stateNode=e}return Oe(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=sn(t),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(c(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(c(317));n[$e]=t}else fn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Oe(t),n=!1}else n=Qs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(Ft(t),t):(Ft(t),null)}if(Ft(t),(t.flags&128)!==0)return t.lanes=a,t;if(a=l!==null,e=e!==null&&e.memoizedState!==null,a){l=t.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool);var i=null;l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==n&&(l.flags|=2048)}return a!==e&&a&&(t.child.flags|=8192),Ki(t,t.updateQueue),Oe(t),null;case 4:return ua(),e===null&&_u(t.stateNode.containerInfo),Oe(t),null;case 10:return $t(t.type),Oe(t),null;case 19:if(X(ke),n=t.memoizedState,n===null)return Oe(t),null;if(l=(t.flags&128)!==0,i=n.rendering,i===null)if(l)Mn(n,!1);else{if(ze!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Yi(e),i!==null){for(t.flags|=128,Mn(n,!1),e=i.updateQueue,t.updateQueue=e,Ki(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Gs(a,e),a=a.sibling;return Y(ke,ke.current&1|2),t.child}e=e.sibling}n.tail!==null&&Bt()>$i&&(t.flags|=128,l=!0,Mn(n,!1),t.lanes=4194304)}else{if(!l)if(e=Yi(i),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,Ki(t,e),Mn(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!he)return Oe(t),null}else 2*Bt()-n.renderingStartTime>$i&&a!==536870912&&(t.flags|=128,l=!0,Mn(n,!1),t.lanes=4194304);n.isBackwards?(i.sibling=t.child,t.child=i):(e=n.last,e!==null?e.sibling=i:t.child=i,n.last=i)}return n.tail!==null?(t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=Bt(),t.sibling=null,e=ke.current,Y(ke,l?e&1|2:e&1),t):(Oe(t),null);case 22:case 23:return Ft(t),Lr(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(a&536870912)!==0&&(t.flags&128)===0&&(Oe(t),t.subtreeFlags&6&&(t.flags|=8192)):Oe(t),a=t.updateQueue,a!==null&&Ki(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(t.flags|=2048),e!==null&&X(Ja),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),$t(qe),Oe(t),null;case 25:return null;case 30:return null}throw Error(c(156,t.tag))}function _v(e,t){switch(xr(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return $t(qe),ua(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ni(t),null;case 13:if(Ft(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));fn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return X(ke),null;case 4:return ua(),null;case 10:return $t(t.type),null;case 22:case 23:return Ft(t),Lr(),e!==null&&X(Ja),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return $t(qe),null;case 25:return null;default:return null}}function hd(e,t){switch(xr(t),t.tag){case 3:$t(qe),ua();break;case 26:case 27:case 5:ni(t);break;case 4:ua();break;case 13:Ft(t);break;case 19:X(ke);break;case 10:$t(t.type);break;case 22:case 23:Ft(t),Lr(),e!==null&&X(Ja);break;case 24:$t(qe)}}function Rn(e,t){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&e)===e){l=void 0;var i=a.create,s=a.inst;l=i(),s.destroy=l}a=a.next}while(a!==n)}}catch(m){we(t,t.return,m)}}function ba(e,t,a){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var i=n.next;l=i;do{if((l.tag&e)===e){var s=l.inst,m=s.destroy;if(m!==void 0){s.destroy=void 0,n=t;var b=a,M=m;try{M()}catch(_){we(n,b,_)}}}l=l.next}while(l!==i)}}catch(_){we(t,t.return,_)}}function vd(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{af(t,a)}catch(l){we(e,e.return,l)}}}function gd(e,t,a){a.props=$a(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){we(e,t,l)}}function Dn(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(n){we(e,t,n)}}function kt(e,t){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){we(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){we(e,t,n)}else a.current=null}function yd(e){var t=e.type,a=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break e;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){we(e,e.return,n)}}function uu(e,t,a){try{var l=e.stateNode;Iv(l,e.type,a,t),l[tt]=t}catch(n){we(e,e.return,n)}}function bd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ma(e.type)||e.tag===4}function cu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||bd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ma(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function su(e,t,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=io));else if(l!==4&&(l===27&&Ma(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(su(e,t,a),e=e.sibling;e!==null;)su(e,t,a),e=e.sibling}function Ji(e,t,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(l!==4&&(l===27&&Ma(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Ji(e,t,a),e=e.sibling;e!==null;)Ji(e,t,a),e=e.sibling}function xd(e){var t=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Je(t,l,a),t[$e]=e,t[tt]=a}catch(i){we(e,e.return,i)}}var ta=!1,He=!1,fu=!1,Sd=typeof WeakSet=="function"?WeakSet:Set,Xe=null;function zv(e,t){if(e=e.containerInfo,Hu=mo,e=Os(e),cr(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var n=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch($){a=null;break e}var s=0,m=-1,b=-1,M=0,_=0,L=e,C=null;t:for(;;){for(var O;L!==a||n!==0&&L.nodeType!==3||(m=s+n),L!==i||l!==0&&L.nodeType!==3||(b=s+l),L.nodeType===3&&(s+=L.nodeValue.length),(O=L.firstChild)!==null;)C=L,L=O;for(;;){if(L===e)break t;if(C===a&&++M===n&&(m=s),C===i&&++_===l&&(b=s),(O=L.nextSibling)!==null)break;L=C,C=L.parentNode}L=O}a=m===-1||b===-1?null:{start:m,end:b}}else a=null}a=a||{start:0,end:0}}else a=null;for(Nu={focusedElem:e,selectionRange:a},mo=!1,Xe=t;Xe!==null;)if(t=Xe,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,Xe=e;else for(;Xe!==null;){switch(t=Xe,i=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,a=t,n=i.memoizedProps,i=i.memoizedState,l=a.stateNode;try{var I=$a(a.type,n,a.elementType===a.type);e=l.getSnapshotBeforeUpdate(I,i),l.__reactInternalSnapshotBeforeUpdate=e}catch($){we(a,a.return,$)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)qu(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":qu(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(c(163))}if(e=t.sibling,e!==null){e.return=t.return,Xe=e;break}Xe=t.return}}function Ed(e,t,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:xa(e,a),l&4&&Rn(5,a);break;case 1:if(xa(e,a),l&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){we(a,a.return,s)}else{var n=$a(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){we(a,a.return,s)}}l&64&&vd(a),l&512&&Dn(a,a.return);break;case 3:if(xa(e,a),l&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{af(e,t)}catch(s){we(a,a.return,s)}}break;case 27:t===null&&l&4&&xd(a);case 26:case 5:xa(e,a),t===null&&l&4&&yd(a),l&512&&Dn(a,a.return);break;case 12:xa(e,a);break;case 13:xa(e,a),l&4&&Ad(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Yv.bind(null,a),og(e,a))));break;case 22:if(l=a.memoizedState!==null||ta,!l){t=t!==null&&t.memoizedState!==null||He,n=ta;var i=He;ta=l,(He=t)&&!i?Sa(e,a,(a.subtreeFlags&8772)!==0):xa(e,a),ta=n,He=i}break;case 30:break;default:xa(e,a)}}function wd(e){var t=e.alternate;t!==null&&(e.alternate=null,wd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Xo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Re=null,nt=!1;function aa(e,t,a){for(a=a.child;a!==null;)Td(e,t,a),a=a.sibling}function Td(e,t,a){if(rt&&typeof rt.onCommitFiberUnmount=="function")try{rt.onCommitFiberUnmount(Wl,a)}catch(i){}switch(a.tag){case 26:He||kt(a,t),aa(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:He||kt(a,t);var l=Re,n=nt;Ma(a.type)&&(Re=a.stateNode,nt=!1),aa(e,t,a),Un(a.stateNode),Re=l,nt=n;break;case 5:He||kt(a,t);case 6:if(l=Re,n=nt,Re=null,aa(e,t,a),Re=l,nt=n,Re!==null)if(nt)try{(Re.nodeType===9?Re.body:Re.nodeName==="HTML"?Re.ownerDocument.body:Re).removeChild(a.stateNode)}catch(i){we(a,t,i)}else try{Re.removeChild(a.stateNode)}catch(i){we(a,t,i)}break;case 18:Re!==null&&(nt?(e=Re,dm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Zn(e)):dm(Re,a.stateNode));break;case 4:l=Re,n=nt,Re=a.stateNode.containerInfo,nt=!0,aa(e,t,a),Re=l,nt=n;break;case 0:case 11:case 14:case 15:He||ba(2,a,t),He||ba(4,a,t),aa(e,t,a);break;case 1:He||(kt(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"&&gd(a,t,l)),aa(e,t,a);break;case 21:aa(e,t,a);break;case 22:He=(l=He)||a.memoizedState!==null,aa(e,t,a),He=l;break;default:aa(e,t,a)}}function Ad(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Zn(e)}catch(a){we(t,t.return,a)}}function Lv(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Sd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Sd),t;default:throw Error(c(435,e.tag))}}function du(e,t){var a=Lv(e);t.forEach(function(l){var n=Vv.bind(null,e,l);a.has(l)||(a.add(l),l.then(n,n))})}function ft(e,t){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l],i=e,s=t,m=s;e:for(;m!==null;){switch(m.tag){case 27:if(Ma(m.type)){Re=m.stateNode,nt=!1;break e}break;case 5:Re=m.stateNode,nt=!1;break e;case 3:case 4:Re=m.stateNode.containerInfo,nt=!0;break e}m=m.return}if(Re===null)throw Error(c(160));Td(i,s,n),Re=null,nt=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)jd(t,e),t=t.sibling}var Ct=null;function jd(e,t){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ft(t,e),dt(e),l&4&&(ba(3,e,e.return),Rn(3,e),ba(5,e,e.return));break;case 1:ft(t,e),dt(e),l&512&&(He||a===null||kt(a,a.return)),l&64&&ta&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?l:a.concat(l))));break;case 26:var n=Ct;if(ft(t,e),dt(e),l&512&&(He||a===null||kt(a,a.return)),l&4){var i=a!==null?a.memoizedState:null;if(l=e.memoizedState,a===null)if(l===null)if(e.stateNode===null){e:{l=e.type,a=e.memoizedProps,n=n.ownerDocument||n;t:switch(l){case"title":i=n.getElementsByTagName("title")[0],(!i||i[Fl]||i[$e]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=n.createElement(l),n.head.insertBefore(i,n.querySelector("head > title"))),Je(i,l,a),i[$e]=e,Ye(i),l=i;break e;case"link":var s=xm("link","href",n).get(l+(a.href||""));if(s){for(var m=0;m<s.length;m++)if(i=s[m],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(m,1);break t}}i=n.createElement(l),Je(i,l,a),n.head.appendChild(i);break;case"meta":if(s=xm("meta","content",n).get(l+(a.content||""))){for(m=0;m<s.length;m++)if(i=s[m],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(m,1);break t}}i=n.createElement(l),Je(i,l,a),n.head.appendChild(i);break;default:throw Error(c(468,l))}i[$e]=e,Ye(i),l=i}e.stateNode=l}else Sm(n,e.type,e.stateNode);else e.stateNode=bm(n,l,e.memoizedProps);else i!==l?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,l===null?Sm(n,e.type,e.stateNode):bm(n,l,e.memoizedProps)):l===null&&e.stateNode!==null&&uu(e,e.memoizedProps,a.memoizedProps)}break;case 27:ft(t,e),dt(e),l&512&&(He||a===null||kt(a,a.return)),a!==null&&l&4&&uu(e,e.memoizedProps,a.memoizedProps);break;case 5:if(ft(t,e),dt(e),l&512&&(He||a===null||kt(a,a.return)),e.flags&32){n=e.stateNode;try{sl(n,"")}catch(O){we(e,e.return,O)}}l&4&&e.stateNode!=null&&(n=e.memoizedProps,uu(e,n,a!==null?a.memoizedProps:n)),l&1024&&(fu=!0);break;case 6:if(ft(t,e),dt(e),l&4){if(e.stateNode===null)throw Error(c(162));l=e.memoizedProps,a=e.stateNode;try{a.nodeValue=l}catch(O){we(e,e.return,O)}}break;case 3:if(co=null,n=Ct,Ct=ro(t.containerInfo),ft(t,e),Ct=n,dt(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Zn(t.containerInfo)}catch(O){we(e,e.return,O)}fu&&(fu=!1,Md(e));break;case 4:l=Ct,Ct=ro(e.stateNode.containerInfo),ft(t,e),dt(e),Ct=l;break;case 12:ft(t,e),dt(e);break;case 13:ft(t,e),dt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(yu=Bt()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,du(e,l)));break;case 22:n=e.memoizedState!==null;var b=a!==null&&a.memoizedState!==null,M=ta,_=He;if(ta=M||n,He=_||b,ft(t,e),He=_,ta=M,dt(e),l&8192)e:for(t=e.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(a===null||b||ta||He||Pa(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){b=a=t;try{if(i=b.stateNode,n)s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{m=b.stateNode;var L=b.memoizedProps.style,C=L!=null&&L.hasOwnProperty("display")?L.display:null;m.style.display=C==null||typeof C=="boolean"?"":(""+C).trim()}}catch(O){we(b,b.return,O)}}}else if(t.tag===6){if(a===null){b=t;try{b.stateNode.nodeValue=n?"":b.memoizedProps}catch(O){we(b,b.return,O)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}l&4&&(l=e.updateQueue,l!==null&&(a=l.retryQueue,a!==null&&(l.retryQueue=null,du(e,a))));break;case 19:ft(t,e),dt(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,du(e,l)));break;case 30:break;case 21:break;default:ft(t,e),dt(e)}}function dt(e){var t=e.flags;if(t&2){try{for(var a,l=e.return;l!==null;){if(bd(l)){a=l;break}l=l.return}if(a==null)throw Error(c(160));switch(a.tag){case 27:var n=a.stateNode,i=cu(e);Ji(e,i,n);break;case 5:var s=a.stateNode;a.flags&32&&(sl(s,""),a.flags&=-33);var m=cu(e);Ji(e,m,s);break;case 3:case 4:var b=a.stateNode.containerInfo,M=cu(e);su(e,M,b);break;default:throw Error(c(161))}}catch(_){we(e,e.return,_)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Md(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Md(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Ed(e,t.alternate,t),t=t.sibling}function Pa(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:ba(4,t,t.return),Pa(t);break;case 1:kt(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&gd(t,t.return,a),Pa(t);break;case 27:Un(t.stateNode);case 26:case 5:kt(t,t.return),Pa(t);break;case 22:t.memoizedState===null&&Pa(t);break;case 30:Pa(t);break;default:Pa(t)}e=e.sibling}}function Sa(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var l=t.alternate,n=e,i=t,s=i.flags;switch(i.tag){case 0:case 11:case 15:Sa(n,i,a),Rn(4,i);break;case 1:if(Sa(n,i,a),l=i,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(M){we(l,l.return,M)}if(l=i,n=l.updateQueue,n!==null){var m=l.stateNode;try{var b=n.shared.hiddenCallbacks;if(b!==null)for(n.shared.hiddenCallbacks=null,n=0;n<b.length;n++)tf(b[n],m)}catch(M){we(l,l.return,M)}}a&&s&64&&vd(i),Dn(i,i.return);break;case 27:xd(i);case 26:case 5:Sa(n,i,a),a&&l===null&&s&4&&yd(i),Dn(i,i.return);break;case 12:Sa(n,i,a);break;case 13:Sa(n,i,a),a&&s&4&&Ad(n,i);break;case 22:i.memoizedState===null&&Sa(n,i,a),Dn(i,i.return);break;case 30:break;default:Sa(n,i,a)}t=t.sibling}}function mu(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&pn(a))}function pu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&pn(e))}function Gt(e,t,a,l){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Rd(e,t,a,l),t=t.sibling}function Rd(e,t,a,l){var n=t.flags;switch(t.tag){case 0:case 11:case 15:Gt(e,t,a,l),n&2048&&Rn(9,t);break;case 1:Gt(e,t,a,l);break;case 3:Gt(e,t,a,l),n&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&pn(e)));break;case 12:if(n&2048){Gt(e,t,a,l),e=t.stateNode;try{var i=t.memoizedProps,s=i.id,m=i.onPostCommit;typeof m=="function"&&m(s,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(b){we(t,t.return,b)}}else Gt(e,t,a,l);break;case 13:Gt(e,t,a,l);break;case 23:break;case 22:i=t.stateNode,s=t.alternate,t.memoizedState!==null?i._visibility&2?Gt(e,t,a,l):Cn(e,t):i._visibility&2?Gt(e,t,a,l):(i._visibility|=2,Dl(e,t,a,l,(t.subtreeFlags&10256)!==0)),n&2048&&mu(s,t);break;case 24:Gt(e,t,a,l),n&2048&&pu(t.alternate,t);break;default:Gt(e,t,a,l)}}function Dl(e,t,a,l,n){for(n=n&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var i=e,s=t,m=a,b=l,M=s.flags;switch(s.tag){case 0:case 11:case 15:Dl(i,s,m,b,n),Rn(8,s);break;case 23:break;case 22:var _=s.stateNode;s.memoizedState!==null?_._visibility&2?Dl(i,s,m,b,n):Cn(i,s):(_._visibility|=2,Dl(i,s,m,b,n)),n&&M&2048&&mu(s.alternate,s);break;case 24:Dl(i,s,m,b,n),n&&M&2048&&pu(s.alternate,s);break;default:Dl(i,s,m,b,n)}t=t.sibling}}function Cn(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,l=t,n=l.flags;switch(l.tag){case 22:Cn(a,l),n&2048&&mu(l.alternate,l);break;case 24:Cn(a,l),n&2048&&pu(l.alternate,l);break;default:Cn(a,l)}t=t.sibling}}var On=8192;function Cl(e){if(e.subtreeFlags&On)for(e=e.child;e!==null;)Dd(e),e=e.sibling}function Dd(e){switch(e.tag){case 26:Cl(e),e.flags&On&&e.memoizedState!==null&&bg(Ct,e.memoizedState,e.memoizedProps);break;case 5:Cl(e);break;case 3:case 4:var t=Ct;Ct=ro(e.stateNode.containerInfo),Cl(e),Ct=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=On,On=16777216,Cl(e),On=t):Cl(e));break;default:Cl(e)}}function Cd(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function _n(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Xe=l,_d(l,e)}Cd(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Od(e),e=e.sibling}function Od(e){switch(e.tag){case 0:case 11:case 15:_n(e),e.flags&2048&&ba(9,e,e.return);break;case 3:_n(e);break;case 12:_n(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Wi(e)):_n(e);break;default:_n(e)}}function Wi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Xe=l,_d(l,e)}Cd(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ba(8,t,t.return),Wi(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Wi(t));break;default:Wi(t)}e=e.sibling}}function _d(e,t){for(;Xe!==null;){var a=Xe;switch(a.tag){case 0:case 11:case 15:ba(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:pn(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,Xe=l;else e:for(a=e;Xe!==null;){l=Xe;var n=l.sibling,i=l.return;if(wd(l),l===a){Xe=null;break e}if(n!==null){n.return=i,Xe=n;break e}Xe=i}}}var Hv={getCacheForType:function(e){var t=Pe(qe),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a}},Nv=typeof WeakMap=="function"?WeakMap:Map,ge=0,Te=null,se=null,de=0,ye=0,mt=null,Ea=!1,Ol=!1,hu=!1,la=0,ze=0,wa=0,Fa=0,vu=0,Tt=0,_l=0,zn=null,it=null,gu=!1,yu=0,$i=1/0,Pi=null,Ta=null,Ke=0,Aa=null,zl=null,Ll=0,bu=0,xu=null,zd=null,Ln=0,Su=null;function pt(){if((ge&2)!==0&&de!==0)return de&-de;if(R.T!==null){var e=Sl;return e!==0?e:Ru()}return Jc()}function Ld(){Tt===0&&(Tt=(de&536870912)===0||he?Xc():536870912);var e=wt.current;return e!==null&&(e.flags|=32),Tt}function ht(e,t,a){(e===Te&&(ye===2||ye===9)||e.cancelPendingCommit!==null)&&(Hl(e,0),ja(e,de,Tt,!1)),Pl(e,a),((ge&2)===0||e!==Te)&&(e===Te&&((ge&2)===0&&(Fa|=a),ze===4&&ja(e,de,Tt,!1)),Yt(e))}function Hd(e,t,a){if((ge&6)!==0)throw Error(c(327));var l=!a&&(t&124)===0&&(t&e.expiredLanes)===0||$l(e,t),n=l?qv(e,t):Tu(e,t,!0),i=l;do{if(n===0){Ol&&!l&&ja(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!Bv(a)){n=Tu(e,t,!1),i=!1;continue}if(n===2){if(i=t,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var m=e;n=zn;var b=m.current.memoizedState.isDehydrated;if(b&&(Hl(m,s).flags|=256),s=Tu(m,s,!1),s!==2){if(hu&&!b){m.errorRecoveryDisabledLanes|=i,Fa|=i,n=4;break e}i=it,it=n,i!==null&&(it===null?it=i:it.push.apply(it,i))}n=s}if(i=!1,n!==2)continue}}if(n===1){Hl(e,0),ja(e,t,0,!0);break}e:{switch(l=e,i=n,i){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t)break;case 6:ja(l,t,Tt,!Ea);break e;case 2:it=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(n=yu+300-Bt(),10<n)){if(ja(l,t,Tt,!Ea),ui(l,0,!0)!==0)break e;l.timeoutHandle=sm(Nd.bind(null,l,a,it,Pi,gu,t,Tt,Fa,_l,Ea,i,2,-0,0),n);break e}Nd(l,a,it,Pi,gu,t,Tt,Fa,_l,Ea,i,0,-0,0)}}break}while(!0);Yt(e)}function Nd(e,t,a,l,n,i,s,m,b,M,_,L,C,O){if(e.timeoutHandle=-1,L=t.subtreeFlags,(L&8192||(L&16785408)===16785408)&&(Gn={stylesheets:null,count:0,unsuspend:yg},Dd(t),L=xg(),L!==null)){e.cancelPendingCommit=L(Vd.bind(null,e,t,i,a,l,n,s,m,b,_,1,C,O)),ja(e,i,s,!M);return}Vd(e,t,i,a,l,n,s,m,b)}function Bv(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],i=n.getSnapshot;n=n.value;try{if(!ct(i(),n))return!1}catch(s){return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ja(e,t,a,l){t&=~vu,t&=~Fa,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var n=t;0<n;){var i=31-ut(n),s=1<<i;l[i]=-1,n&=~s}a!==0&&Zc(e,a,t)}function Fi(){return(ge&6)===0?(Hn(0),!1):!0}function Eu(){if(se!==null){if(ye===0)var e=se.return;else e=se,Wt=Za=null,qr(e),Ml=null,An=0,e=se;for(;e!==null;)hd(e.alternate,e),e=e.return;se=null}}function Hl(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,tg(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Eu(),Te=e,se=a=Zt(e.current,null),de=t,ye=0,mt=null,Ea=!1,Ol=$l(e,t),hu=!1,_l=Tt=vu=Fa=wa=ze=0,it=zn=null,gu=!1,(t&8)!==0&&(t|=t&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=t;0<l;){var n=31-ut(l),i=1<<n;t|=e[n],l&=~i}return la=t,xi(),a}function Bd(e,t){ne=null,R.H=qi,t===vn||t===Di?(t=Is(),ye=3):t===$s?(t=Is(),ye=4):ye=t===td?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,mt=t,se===null&&(ze=1,Xi(e,bt(t,e.current)))}function Ud(){var e=R.H;return R.H=qi,e===null?qi:e}function qd(){var e=R.A;return R.A=Hv,e}function wu(){ze=4,Ea||(de&4194048)!==de&&wt.current!==null||(Ol=!0),(wa&134217727)===0&&(Fa&134217727)===0||Te===null||ja(Te,de,Tt,!1)}function Tu(e,t,a){var l=ge;ge|=2;var n=Ud(),i=qd();(Te!==e||de!==t)&&(Pi=null,Hl(e,t)),t=!1;var s=ze;e:do try{if(ye!==0&&se!==null){var m=se,b=mt;switch(ye){case 8:Eu(),s=6;break e;case 3:case 2:case 9:case 6:wt.current===null&&(t=!0);var M=ye;if(ye=0,mt=null,Nl(e,m,b,M),a&&Ol){s=0;break e}break;default:M=ye,ye=0,mt=null,Nl(e,m,b,M)}}Uv(),s=ze;break}catch(_){Bd(e,_)}while(!0);return t&&e.shellSuspendCounter++,Wt=Za=null,ge=l,R.H=n,R.A=i,se===null&&(Te=null,de=0,xi()),s}function Uv(){for(;se!==null;)kd(se)}function qv(e,t){var a=ge;ge|=2;var l=Ud(),n=qd();Te!==e||de!==t?(Pi=null,$i=Bt()+500,Hl(e,t)):Ol=$l(e,t);e:do try{if(ye!==0&&se!==null){t=se;var i=mt;t:switch(ye){case 1:ye=0,mt=null,Nl(e,t,i,1);break;case 2:case 9:if(Ps(i)){ye=0,mt=null,Gd(t);break}t=function(){ye!==2&&ye!==9||Te!==e||(ye=7),Yt(e)},i.then(t,t);break e;case 3:ye=7;break e;case 4:ye=5;break e;case 7:Ps(i)?(ye=0,mt=null,Gd(t)):(ye=0,mt=null,Nl(e,t,i,7));break;case 5:var s=null;switch(se.tag){case 26:s=se.memoizedState;case 5:case 27:var m=se;if(!s||Em(s)){ye=0,mt=null;var b=m.sibling;if(b!==null)se=b;else{var M=m.return;M!==null?(se=M,Ii(M)):se=null}break t}}ye=0,mt=null,Nl(e,t,i,5);break;case 6:ye=0,mt=null,Nl(e,t,i,6);break;case 8:Eu(),ze=6;break e;default:throw Error(c(462))}}kv();break}catch(_){Bd(e,_)}while(!0);return Wt=Za=null,R.H=l,R.A=n,ge=a,se!==null?0:(Te=null,de=0,xi(),ze)}function kv(){for(;se!==null&&!uh();)kd(se)}function kd(e){var t=md(e.alternate,e,la);e.memoizedProps=e.pendingProps,t===null?Ii(e):se=t}function Gd(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=rd(a,t,t.pendingProps,t.type,void 0,de);break;case 11:t=rd(a,t,t.pendingProps,t.type.render,t.ref,de);break;case 5:qr(t);default:hd(a,t),t=se=Gs(t,la),t=md(a,t,la)}e.memoizedProps=e.pendingProps,t===null?Ii(e):se=t}function Nl(e,t,a,l){Wt=Za=null,qr(t),Ml=null,An=0;var n=t.return;try{if(Dv(e,n,t,a,de)){ze=1,Xi(e,bt(a,e.current)),se=null;return}}catch(i){if(n!==null)throw se=n,i;ze=1,Xi(e,bt(a,e.current)),se=null;return}t.flags&32768?(he||l===1?e=!0:Ol||(de&536870912)!==0?e=!1:(Ea=e=!0,(l===2||l===9||l===3||l===6)&&(l=wt.current,l!==null&&l.tag===13&&(l.flags|=16384))),Yd(t,e)):Ii(t)}function Ii(e){var t=e;do{if((t.flags&32768)!==0){Yd(t,Ea);return}e=t.return;var a=Ov(t.alternate,t,la);if(a!==null){se=a;return}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);ze===0&&(ze=5)}function Yd(e,t){do{var a=_v(e.alternate,e);if(a!==null){a.flags&=32767,se=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){se=e;return}se=e=a}while(e!==null);ze=6,se=null}function Vd(e,t,a,l,n,i,s,m,b){e.cancelPendingCommit=null;do eo();while(Ke!==0);if((ge&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));if(i=t.lanes|t.childLanes,i|=pr,yh(e,a,i,s,m,b),e===Te&&(se=Te=null,de=0),zl=t,Aa=e,Ll=a,bu=i,xu=n,zd=l,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Xv(ii,function(){return Jd(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=R.T,R.T=null,n=B.p,B.p=2,s=ge,ge|=4;try{zv(e,t,a)}finally{ge=s,B.p=n,R.T=l}}Ke=1,Xd(),Qd(),Zd()}}function Xd(){if(Ke===1){Ke=0;var e=Aa,t=zl,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=R.T,R.T=null;var l=B.p;B.p=2;var n=ge;ge|=4;try{jd(t,e);var i=Nu,s=Os(e.containerInfo),m=i.focusedElem,b=i.selectionRange;if(s!==m&&m&&m.ownerDocument&&Cs(m.ownerDocument.documentElement,m)){if(b!==null&&cr(m)){var M=b.start,_=b.end;if(_===void 0&&(_=M),"selectionStart"in m)m.selectionStart=M,m.selectionEnd=Math.min(_,m.value.length);else{var L=m.ownerDocument||document,C=L&&L.defaultView||window;if(C.getSelection){var O=C.getSelection(),I=m.textContent.length,$=Math.min(b.start,I),Se=b.end===void 0?$:Math.min(b.end,I);!O.extend&&$>Se&&(s=Se,Se=$,$=s);var A=Ds(m,$),E=Ds(m,Se);if(A&&E&&(O.rangeCount!==1||O.anchorNode!==A.node||O.anchorOffset!==A.offset||O.focusNode!==E.node||O.focusOffset!==E.offset)){var j=L.createRange();j.setStart(A.node,A.offset),O.removeAllRanges(),$>Se?(O.addRange(j),O.extend(E.node,E.offset)):(j.setEnd(E.node,E.offset),O.addRange(j))}}}}for(L=[],O=m;O=O.parentNode;)O.nodeType===1&&L.push({element:O,left:O.scrollLeft,top:O.scrollTop});for(typeof m.focus=="function"&&m.focus(),m=0;m<L.length;m++){var z=L[m];z.element.scrollLeft=z.left,z.element.scrollTop=z.top}}mo=!!Hu,Nu=Hu=null}finally{ge=n,B.p=l,R.T=a}}e.current=t,Ke=2}}function Qd(){if(Ke===2){Ke=0;var e=Aa,t=zl,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=R.T,R.T=null;var l=B.p;B.p=2;var n=ge;ge|=4;try{Ed(e,t.alternate,t)}finally{ge=n,B.p=l,R.T=a}}Ke=3}}function Zd(){if(Ke===4||Ke===3){Ke=0,ch();var e=Aa,t=zl,a=Ll,l=zd;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ke=5:(Ke=0,zl=Aa=null,Kd(e,e.pendingLanes));var n=e.pendingLanes;if(n===0&&(Ta=null),Yo(a),t=t.stateNode,rt&&typeof rt.onCommitFiberRoot=="function")try{rt.onCommitFiberRoot(Wl,t,void 0,(t.current.flags&128)===128)}catch(b){}if(l!==null){t=R.T,n=B.p,B.p=2,R.T=null;try{for(var i=e.onRecoverableError,s=0;s<l.length;s++){var m=l[s];i(m.value,{componentStack:m.stack})}}finally{R.T=t,B.p=n}}(Ll&3)!==0&&eo(),Yt(e),n=e.pendingLanes,(a&4194090)!==0&&(n&42)!==0?e===Su?Ln++:(Ln=0,Su=e):Ln=0,Hn(0)}}function Kd(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,pn(t)))}function eo(e){return Xd(),Qd(),Zd(),Jd()}function Jd(){if(Ke!==5)return!1;var e=Aa,t=bu;bu=0;var a=Yo(Ll),l=R.T,n=B.p;try{B.p=32>a?32:a,R.T=null,a=xu,xu=null;var i=Aa,s=Ll;if(Ke=0,zl=Aa=null,Ll=0,(ge&6)!==0)throw Error(c(331));var m=ge;if(ge|=4,Od(i.current),Rd(i,i.current,s,a),ge=m,Hn(0,!1),rt&&typeof rt.onPostCommitFiberRoot=="function")try{rt.onPostCommitFiberRoot(Wl,i)}catch(b){}return!0}finally{B.p=n,R.T=l,Kd(e,t)}}function Wd(e,t,a){t=bt(a,t),t=Ir(e.stateNode,t,2),e=ha(e,t,2),e!==null&&(Pl(e,2),Yt(e))}function we(e,t,a){if(e.tag===3)Wd(e,e,a);else for(;t!==null;){if(t.tag===3){Wd(t,e,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Ta===null||!Ta.has(l))){e=bt(a,e),a=If(2),l=ha(t,a,2),l!==null&&(ed(a,l,t,e),Pl(l,2),Yt(l));break}}t=t.return}}function Au(e,t,a){var l=e.pingCache;if(l===null){l=e.pingCache=new Nv;var n=new Set;l.set(t,n)}else n=l.get(t),n===void 0&&(n=new Set,l.set(t,n));n.has(a)||(hu=!0,n.add(a),e=Gv.bind(null,e,t,a),t.then(e,e))}function Gv(e,t,a){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Te===e&&(de&a)===a&&(ze===4||ze===3&&(de&62914560)===de&&300>Bt()-yu?(ge&2)===0&&Hl(e,0):vu|=a,_l===de&&(_l=0)),Yt(e)}function $d(e,t){t===0&&(t=Qc()),e=gl(e,t),e!==null&&(Pl(e,t),Yt(e))}function Yv(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),$d(e,a)}function Vv(e,t){var a=0;switch(e.tag){case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(c(314))}l!==null&&l.delete(t),$d(e,a)}function Xv(e,t){return Uo(e,t)}var to=null,Bl=null,ju=!1,ao=!1,Mu=!1,Ia=0;function Yt(e){e!==Bl&&e.next===null&&(Bl===null?to=Bl=e:Bl=Bl.next=e),ao=!0,ju||(ju=!0,Zv())}function Hn(e,t){if(!Mu&&ao){Mu=!0;do for(var a=!1,l=to;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var i=0;else{var s=l.suspendedLanes,m=l.pingedLanes;i=(1<<31-ut(42|e)+1)-1,i&=n&~(s&~m),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,em(l,i))}else i=de,i=ui(l,l===Te?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||$l(l,i)||(a=!0,em(l,i));l=l.next}while(a);Mu=!1}}function Qv(){Pd()}function Pd(){ao=ju=!1;var e=0;Ia!==0&&(eg()&&(e=Ia),Ia=0);for(var t=Bt(),a=null,l=to;l!==null;){var n=l.next,i=Fd(l,t);i===0?(l.next=null,a===null?to=n:a.next=n,n===null&&(Bl=a)):(a=l,(e!==0||(i&3)!==0)&&(ao=!0)),l=n}Hn(e)}function Fd(e,t){for(var a=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var s=31-ut(i),m=1<<s,b=n[s];b===-1?((m&a)===0||(m&l)!==0)&&(n[s]=gh(m,t)):b<=t&&(e.expiredLanes|=m),i&=~m}if(t=Te,a=de,a=ui(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===t&&(ye===2||ye===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&qo(l),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||$l(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(l!==null&&qo(l),Yo(a)){case 2:case 8:a=Yc;break;case 32:a=ii;break;case 268435456:a=Vc;break;default:a=ii}return l=Id.bind(null,e),a=Uo(a,l),e.callbackPriority=t,e.callbackNode=a,t}return l!==null&&l!==null&&qo(l),e.callbackPriority=2,e.callbackNode=null,2}function Id(e,t){if(Ke!==0&&Ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(eo()&&e.callbackNode!==a)return null;var l=de;return l=ui(e,e===Te?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Hd(e,l,t),Fd(e,Bt()),e.callbackNode!=null&&e.callbackNode===a?Id.bind(null,e):null)}function em(e,t){if(eo())return null;Hd(e,t,!0)}function Zv(){ag(function(){(ge&6)!==0?Uo(Gc,Qv):Pd()})}function Ru(){return Ia===0&&(Ia=Xc()),Ia}function tm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:mi(""+e)}function am(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function Kv(e,t,a,l,n){if(t==="submit"&&a&&a.stateNode===n){var i=tm((n[tt]||null).action),s=l.submitter;s&&(t=(t=s[tt]||null)?tm(t.formAction):s.getAttribute("formAction"),t!==null&&(i=t,s=null));var m=new gi("action","action",null,l,n);e.push({event:m,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Ia!==0){var b=s?am(n,s):new FormData(n);Jr(a,{pending:!0,data:b,method:n.method,action:i},null,b)}}else typeof i=="function"&&(m.preventDefault(),b=s?am(n,s):new FormData(n),Jr(a,{pending:!0,data:b,method:n.method,action:i},i,b))},currentTarget:n}]})}}for(var Du=0;Du<mr.length;Du++){var Cu=mr[Du],Jv=Cu.toLowerCase(),Wv=Cu[0].toUpperCase()+Cu.slice(1);Dt(Jv,"on"+Wv)}Dt(Ls,"onAnimationEnd"),Dt(Hs,"onAnimationIteration"),Dt(Ns,"onAnimationStart"),Dt("dblclick","onDoubleClick"),Dt("focusin","onFocus"),Dt("focusout","onBlur"),Dt(dv,"onTransitionRun"),Dt(mv,"onTransitionStart"),Dt(pv,"onTransitionCancel"),Dt(Bs,"onTransitionEnd"),rl("onMouseEnter",["mouseout","mouseover"]),rl("onMouseLeave",["mouseout","mouseover"]),rl("onPointerEnter",["pointerout","pointerover"]),rl("onPointerLeave",["pointerout","pointerover"]),Ba("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ba("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ba("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ba("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ba("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ba("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Nn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$v=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Nn));function lm(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],n=l.event;l=l.listeners;e:{var i=void 0;if(t)for(var s=l.length-1;0<=s;s--){var m=l[s],b=m.instance,M=m.currentTarget;if(m=m.listener,b!==i&&n.isPropagationStopped())break e;i=m,n.currentTarget=M;try{i(n)}catch(_){Vi(_)}n.currentTarget=null,i=b}else for(s=0;s<l.length;s++){if(m=l[s],b=m.instance,M=m.currentTarget,m=m.listener,b!==i&&n.isPropagationStopped())break e;i=m,n.currentTarget=M;try{i(n)}catch(_){Vi(_)}n.currentTarget=null,i=b}}}}function fe(e,t){var a=t[Vo];a===void 0&&(a=t[Vo]=new Set);var l=e+"__bubble";a.has(l)||(nm(t,e,2,!1),a.add(l))}function Ou(e,t,a){var l=0;t&&(l|=4),nm(a,e,l,t)}var lo="_reactListening"+Math.random().toString(36).slice(2);function _u(e){if(!e[lo]){e[lo]=!0,$c.forEach(function(a){a!=="selectionchange"&&($v.has(a)||Ou(a,!1,e),Ou(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[lo]||(t[lo]=!0,Ou("selectionchange",!1,t))}}function nm(e,t,a,l){switch(Rm(t)){case 2:var n=wg;break;case 8:n=Tg;break;default:n=Zu}a=n.bind(null,t,a,e),n=void 0,!er||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function zu(e,t,a,l,n){var i=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var s=l.tag;if(s===3||s===4){var m=l.stateNode.containerInfo;if(m===n)break;if(s===4)for(s=l.return;s!==null;){var b=s.tag;if((b===3||b===4)&&s.stateNode.containerInfo===n)return;s=s.return}for(;m!==null;){if(s=nl(m),s===null)return;if(b=s.tag,b===5||b===6||b===26||b===27){l=i=s;continue e}m=m.parentNode}}l=l.return}ss(function(){var M=i,_=Fo(a),L=[];e:{var C=Us.get(e);if(C!==void 0){var O=gi,I=e;switch(e){case"keypress":if(hi(a)===0)break e;case"keydown":case"keyup":O=Xh;break;case"focusin":I="focus",O=nr;break;case"focusout":I="blur",O=nr;break;case"beforeblur":case"afterblur":O=nr;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":O=ms;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":O=_h;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":O=Kh;break;case Ls:case Hs:case Ns:O=Hh;break;case Bs:O=Wh;break;case"scroll":case"scrollend":O=Ch;break;case"wheel":O=Ph;break;case"copy":case"cut":case"paste":O=Bh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":O=hs;break;case"toggle":case"beforetoggle":O=Ih}var $=(t&4)!==0,Se=!$&&(e==="scroll"||e==="scrollend"),A=$?C!==null?C+"Capture":null:C;$=[];for(var E=M,j;E!==null;){var z=E;if(j=z.stateNode,z=z.tag,z!==5&&z!==26&&z!==27||j===null||A===null||(z=en(E,A),z!=null&&$.push(Bn(E,z,j))),Se)break;E=E.return}0<$.length&&(C=new O(C,I,null,a,_),L.push({event:C,listeners:$}))}}if((t&7)===0){e:{if(C=e==="mouseover"||e==="pointerover",O=e==="mouseout"||e==="pointerout",C&&a!==Po&&(I=a.relatedTarget||a.fromElement)&&(nl(I)||I[ll]))break e;if((O||C)&&(C=_.window===_?_:(C=_.ownerDocument)?C.defaultView||C.parentWindow:window,O?(I=a.relatedTarget||a.toElement,O=M,I=I?nl(I):null,I!==null&&(Se=d(I),$=I.tag,I!==Se||$!==5&&$!==27&&$!==6)&&(I=null)):(O=null,I=M),O!==I)){if($=ms,z="onMouseLeave",A="onMouseEnter",E="mouse",(e==="pointerout"||e==="pointerover")&&($=hs,z="onPointerLeave",A="onPointerEnter",E="pointer"),Se=O==null?C:Il(O),j=I==null?C:Il(I),C=new $(z,E+"leave",O,a,_),C.target=Se,C.relatedTarget=j,z=null,nl(_)===M&&($=new $(A,E+"enter",I,a,_),$.target=j,$.relatedTarget=Se,z=$),Se=z,O&&I)t:{for($=O,A=I,E=0,j=$;j;j=Ul(j))E++;for(j=0,z=A;z;z=Ul(z))j++;for(;0<E-j;)$=Ul($),E--;for(;0<j-E;)A=Ul(A),j--;for(;E--;){if($===A||A!==null&&$===A.alternate)break t;$=Ul($),A=Ul(A)}$=null}else $=null;O!==null&&im(L,C,O,$,!1),I!==null&&Se!==null&&im(L,Se,I,$,!0)}}e:{if(C=M?Il(M):window,O=C.nodeName&&C.nodeName.toLowerCase(),O==="select"||O==="input"&&C.type==="file")var Z=ws;else if(Ss(C))if(Ts)Z=cv;else{Z=rv;var ie=ov}else O=C.nodeName,!O||O.toLowerCase()!=="input"||C.type!=="checkbox"&&C.type!=="radio"?M&&$o(M.elementType)&&(Z=ws):Z=uv;if(Z&&(Z=Z(e,M))){Es(L,Z,a,_);break e}ie&&ie(e,C,M),e==="focusout"&&M&&C.type==="number"&&M.memoizedProps.value!=null&&Wo(C,"number",C.value)}switch(ie=M?Il(M):window,e){case"focusin":(Ss(ie)||ie.contentEditable==="true")&&(pl=ie,sr=M,cn=null);break;case"focusout":cn=sr=pl=null;break;case"mousedown":fr=!0;break;case"contextmenu":case"mouseup":case"dragend":fr=!1,_s(L,a,_);break;case"selectionchange":if(fv)break;case"keydown":case"keyup":_s(L,a,_)}var J;if(or)e:{switch(e){case"compositionstart":var F="onCompositionStart";break e;case"compositionend":F="onCompositionEnd";break e;case"compositionupdate":F="onCompositionUpdate";break e}F=void 0}else ml?bs(e,a)&&(F="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(F="onCompositionStart");F&&(vs&&a.locale!=="ko"&&(ml||F!=="onCompositionStart"?F==="onCompositionEnd"&&ml&&(J=fs()):(fa=_,tr="value"in fa?fa.value:fa.textContent,ml=!0)),ie=no(M,F),0<ie.length&&(F=new ps(F,e,null,a,_),L.push({event:F,listeners:ie}),J?F.data=J:(J=xs(a),J!==null&&(F.data=J)))),(J=tv?av(e,a):lv(e,a))&&(F=no(M,"onBeforeInput"),0<F.length&&(ie=new ps("onBeforeInput","beforeinput",null,a,_),L.push({event:ie,listeners:F}),ie.data=J)),Kv(L,e,M,a,_)}lm(L,t)})}function Bn(e,t,a){return{instance:e,listener:t,currentTarget:a}}function no(e,t){for(var a=t+"Capture",l=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=en(e,a),n!=null&&l.unshift(Bn(e,n,i)),n=en(e,t),n!=null&&l.push(Bn(e,n,i))),e.tag===3)return l;e=e.return}return[]}function Ul(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function im(e,t,a,l,n){for(var i=t._reactName,s=[];a!==null&&a!==l;){var m=a,b=m.alternate,M=m.stateNode;if(m=m.tag,b!==null&&b===l)break;m!==5&&m!==26&&m!==27||M===null||(b=M,n?(M=en(a,i),M!=null&&s.unshift(Bn(a,M,b))):n||(M=en(a,i),M!=null&&s.push(Bn(a,M,b)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var Pv=/\r\n?/g,Fv=/\u0000|\uFFFD/g;function om(e){return(typeof e=="string"?e:""+e).replace(Pv,`
`).replace(Fv,"")}function rm(e,t){return t=om(t),om(e)===t}function io(){}function xe(e,t,a,l,n,i){switch(a){case"children":typeof l=="string"?t==="body"||t==="textarea"&&l===""||sl(e,l):(typeof l=="number"||typeof l=="bigint")&&t!=="body"&&sl(e,""+l);break;case"className":si(e,"class",l);break;case"tabIndex":si(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":si(e,a,l);break;case"style":us(e,l,i);break;case"data":if(t!=="object"){si(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=mi(""+l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&xe(e,t,"name",n.name,n,null),xe(e,t,"formEncType",n.formEncType,n,null),xe(e,t,"formMethod",n.formMethod,n,null),xe(e,t,"formTarget",n.formTarget,n,null)):(xe(e,t,"encType",n.encType,n,null),xe(e,t,"method",n.method,n,null),xe(e,t,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=mi(""+l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=io);break;case"onScroll":l!=null&&fe("scroll",e);break;case"onScrollEnd":l!=null&&fe("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(c(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=mi(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""+l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":fe("beforetoggle",e),fe("toggle",e),ci(e,"popover",l);break;case"xlinkActuate":Xt(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Xt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Xt(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Xt(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Xt(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Xt(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Xt(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Xt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Xt(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":ci(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Rh.get(a)||a,ci(e,a,l))}}function Lu(e,t,a,l,n,i){switch(a){case"style":us(e,l,i);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(c(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"children":typeof l=="string"?sl(e,l):(typeof l=="number"||typeof l=="bigint")&&sl(e,""+l);break;case"onScroll":l!=null&&fe("scroll",e);break;case"onScrollEnd":l!=null&&fe("scrollend",e);break;case"onClick":l!=null&&(e.onclick=io);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Pc.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),t=a.slice(2,n?a.length-7:void 0),i=e[tt]||null,i=i!=null?i[a]:null,typeof i=="function"&&e.removeEventListener(t,i,n),typeof l=="function")){typeof i!="function"&&i!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,l,n);break e}a in e?e[a]=l:l===!0?e.setAttribute(a,""):ci(e,a,l)}}}function Je(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":fe("error",e),fe("load",e);var l=!1,n=!1,i;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];if(s!=null)switch(i){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:xe(e,t,i,s,a,null)}}n&&xe(e,t,"srcSet",a.srcSet,a,null),l&&xe(e,t,"src",a.src,a,null);return;case"input":fe("invalid",e);var m=i=s=n=null,b=null,M=null;for(l in a)if(a.hasOwnProperty(l)){var _=a[l];if(_!=null)switch(l){case"name":n=_;break;case"type":s=_;break;case"checked":b=_;break;case"defaultChecked":M=_;break;case"value":i=_;break;case"defaultValue":m=_;break;case"children":case"dangerouslySetInnerHTML":if(_!=null)throw Error(c(137,t));break;default:xe(e,t,l,_,a,null)}}ns(e,i,m,b,M,s,n,!1),fi(e);return;case"select":fe("invalid",e),l=s=i=null;for(n in a)if(a.hasOwnProperty(n)&&(m=a[n],m!=null))switch(n){case"value":i=m;break;case"defaultValue":s=m;break;case"multiple":l=m;default:xe(e,t,n,m,a,null)}t=i,a=s,e.multiple=!!l,t!=null?cl(e,!!l,t,!1):a!=null&&cl(e,!!l,a,!0);return;case"textarea":fe("invalid",e),i=n=l=null;for(s in a)if(a.hasOwnProperty(s)&&(m=a[s],m!=null))switch(s){case"value":l=m;break;case"defaultValue":n=m;break;case"children":i=m;break;case"dangerouslySetInnerHTML":if(m!=null)throw Error(c(91));break;default:xe(e,t,s,m,a,null)}os(e,l,n,i),fi(e);return;case"option":for(b in a)if(a.hasOwnProperty(b)&&(l=a[b],l!=null))switch(b){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:xe(e,t,b,l,a,null)}return;case"dialog":fe("beforetoggle",e),fe("toggle",e),fe("cancel",e),fe("close",e);break;case"iframe":case"object":fe("load",e);break;case"video":case"audio":for(l=0;l<Nn.length;l++)fe(Nn[l],e);break;case"image":fe("error",e),fe("load",e);break;case"details":fe("toggle",e);break;case"embed":case"source":case"link":fe("error",e),fe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(M in a)if(a.hasOwnProperty(M)&&(l=a[M],l!=null))switch(M){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:xe(e,t,M,l,a,null)}return;default:if($o(t)){for(_ in a)a.hasOwnProperty(_)&&(l=a[_],l!==void 0&&Lu(e,t,_,l,a,void 0));return}}for(m in a)a.hasOwnProperty(m)&&(l=a[m],l!=null&&xe(e,t,m,l,a,null))}function Iv(e,t,a,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,s=null,m=null,b=null,M=null,_=null;for(O in a){var L=a[O];if(a.hasOwnProperty(O)&&L!=null)switch(O){case"checked":break;case"value":break;case"defaultValue":b=L;default:l.hasOwnProperty(O)||xe(e,t,O,null,l,L)}}for(var C in l){var O=l[C];if(L=a[C],l.hasOwnProperty(C)&&(O!=null||L!=null))switch(C){case"type":i=O;break;case"name":n=O;break;case"checked":M=O;break;case"defaultChecked":_=O;break;case"value":s=O;break;case"defaultValue":m=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(c(137,t));break;default:O!==L&&xe(e,t,C,O,l,L)}}Jo(e,s,m,b,M,_,i,n);return;case"select":O=s=m=C=null;for(i in a)if(b=a[i],a.hasOwnProperty(i)&&b!=null)switch(i){case"value":break;case"multiple":O=b;default:l.hasOwnProperty(i)||xe(e,t,i,null,l,b)}for(n in l)if(i=l[n],b=a[n],l.hasOwnProperty(n)&&(i!=null||b!=null))switch(n){case"value":C=i;break;case"defaultValue":m=i;break;case"multiple":s=i;default:i!==b&&xe(e,t,n,i,l,b)}t=m,a=s,l=O,C!=null?cl(e,!!a,C,!1):!!l!=!!a&&(t!=null?cl(e,!!a,t,!0):cl(e,!!a,a?[]:"",!1));return;case"textarea":O=C=null;for(m in a)if(n=a[m],a.hasOwnProperty(m)&&n!=null&&!l.hasOwnProperty(m))switch(m){case"value":break;case"children":break;default:xe(e,t,m,null,l,n)}for(s in l)if(n=l[s],i=a[s],l.hasOwnProperty(s)&&(n!=null||i!=null))switch(s){case"value":C=n;break;case"defaultValue":O=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(c(91));break;default:n!==i&&xe(e,t,s,n,l,i)}is(e,C,O);return;case"option":for(var I in a)if(C=a[I],a.hasOwnProperty(I)&&C!=null&&!l.hasOwnProperty(I))switch(I){case"selected":e.selected=!1;break;default:xe(e,t,I,null,l,C)}for(b in l)if(C=l[b],O=a[b],l.hasOwnProperty(b)&&C!==O&&(C!=null||O!=null))switch(b){case"selected":e.selected=C&&typeof C!="function"&&typeof C!="symbol";break;default:xe(e,t,b,C,l,O)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var $ in a)C=a[$],a.hasOwnProperty($)&&C!=null&&!l.hasOwnProperty($)&&xe(e,t,$,null,l,C);for(M in l)if(C=l[M],O=a[M],l.hasOwnProperty(M)&&C!==O&&(C!=null||O!=null))switch(M){case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(c(137,t));break;default:xe(e,t,M,C,l,O)}return;default:if($o(t)){for(var Se in a)C=a[Se],a.hasOwnProperty(Se)&&C!==void 0&&!l.hasOwnProperty(Se)&&Lu(e,t,Se,void 0,l,C);for(_ in l)C=l[_],O=a[_],!l.hasOwnProperty(_)||C===O||C===void 0&&O===void 0||Lu(e,t,_,C,l,O);return}}for(var A in a)C=a[A],a.hasOwnProperty(A)&&C!=null&&!l.hasOwnProperty(A)&&xe(e,t,A,null,l,C);for(L in l)C=l[L],O=a[L],!l.hasOwnProperty(L)||C===O||C==null&&O==null||xe(e,t,L,C,l,O)}var Hu=null,Nu=null;function oo(e){return e.nodeType===9?e:e.ownerDocument}function um(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function cm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Bu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Uu=null;function eg(){var e=window.event;return e&&e.type==="popstate"?e===Uu?!1:(Uu=e,!0):(Uu=null,!1)}var sm=typeof setTimeout=="function"?setTimeout:void 0,tg=typeof clearTimeout=="function"?clearTimeout:void 0,fm=typeof Promise=="function"?Promise:void 0,ag=typeof queueMicrotask=="function"?queueMicrotask:typeof fm!="undefined"?function(e){return fm.resolve(null).then(e).catch(lg)}:sm;function lg(e){setTimeout(function(){throw e})}function Ma(e){return e==="head"}function dm(e,t){var a=t,l=0,n=0;do{var i=a.nextSibling;if(e.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"){if(0<l&&8>l){a=l;var s=e.ownerDocument;if(a&1&&Un(s.documentElement),a&2&&Un(s.body),a&4)for(a=s.head,Un(a),s=a.firstChild;s;){var m=s.nextSibling,b=s.nodeName;s[Fl]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=m}}if(n===0){e.removeChild(i),Zn(t);return}n--}else a==="$"||a==="$?"||a==="$!"?n++:l=a.charCodeAt(0)-48;else l=0;a=i}while(a);Zn(t)}function qu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":qu(a),Xo(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function ng(e,t,a,l){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Fl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Ot(e.nextSibling),e===null)break}return null}function ig(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ot(e.nextSibling),e===null))return null;return e}function ku(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function og(e,t){var a=e.ownerDocument;if(e.data!=="$?"||a.readyState==="complete")t();else{var l=function(){t(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var Gu=null;function mm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}function pm(e,t,a){switch(t=oo(a),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function Un(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Xo(e)}var At=new Map,hm=new Set;function ro(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var na=B.d;B.d={f:rg,r:ug,D:cg,C:sg,L:fg,m:dg,X:pg,S:mg,M:hg};function rg(){var e=na.f(),t=Fi();return e||t}function ug(e){var t=il(e);t!==null&&t.tag===5&&t.type==="form"?Hf(t):na.r(e)}var ql=typeof document=="undefined"?null:document;function vm(e,t,a){var l=ql;if(l&&typeof t=="string"&&t){var n=yt(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),hm.has(n)||(hm.add(n),e={rel:e,crossOrigin:a,href:t},l.querySelector(n)===null&&(t=l.createElement("link"),Je(t,"link",e),Ye(t),l.head.appendChild(t)))}}function cg(e){na.D(e),vm("dns-prefetch",e,null)}function sg(e,t){na.C(e,t),vm("preconnect",e,t)}function fg(e,t,a){na.L(e,t,a);var l=ql;if(l&&e&&t){var n='link[rel="preload"][as="'+yt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+yt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+yt(a.imageSizes)+'"]')):n+='[href="'+yt(e)+'"]';var i=n;switch(t){case"style":i=kl(e);break;case"script":i=Gl(e)}At.has(i)||(e=x({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),At.set(i,e),l.querySelector(n)!==null||t==="style"&&l.querySelector(qn(i))||t==="script"&&l.querySelector(kn(i))||(t=l.createElement("link"),Je(t,"link",e),Ye(t),l.head.appendChild(t)))}}function dg(e,t){na.m(e,t);var a=ql;if(a&&e){var l=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+yt(l)+'"][href="'+yt(e)+'"]',i=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Gl(e)}if(!At.has(i)&&(e=x({rel:"modulepreload",href:e},t),At.set(i,e),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(kn(i)))return}l=a.createElement("link"),Je(l,"link",e),Ye(l),a.head.appendChild(l)}}}function mg(e,t,a){na.S(e,t,a);var l=ql;if(l&&e){var n=ol(l).hoistableStyles,i=kl(e);t=t||"default";var s=n.get(i);if(!s){var m={loading:0,preload:null};if(s=l.querySelector(qn(i)))m.loading=5;else{e=x({rel:"stylesheet",href:e,"data-precedence":t},a),(a=At.get(i))&&Yu(e,a);var b=s=l.createElement("link");Ye(b),Je(b,"link",e),b._p=new Promise(function(M,_){b.onload=M,b.onerror=_}),b.addEventListener("load",function(){m.loading|=1}),b.addEventListener("error",function(){m.loading|=2}),m.loading|=4,uo(s,t,l)}s={type:"stylesheet",instance:s,count:1,state:m},n.set(i,s)}}}function pg(e,t){na.X(e,t);var a=ql;if(a&&e){var l=ol(a).hoistableScripts,n=Gl(e),i=l.get(n);i||(i=a.querySelector(kn(n)),i||(e=x({src:e,async:!0},t),(t=At.get(n))&&Vu(e,t),i=a.createElement("script"),Ye(i),Je(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function hg(e,t){na.M(e,t);var a=ql;if(a&&e){var l=ol(a).hoistableScripts,n=Gl(e),i=l.get(n);i||(i=a.querySelector(kn(n)),i||(e=x({src:e,async:!0,type:"module"},t),(t=At.get(n))&&Vu(e,t),i=a.createElement("script"),Ye(i),Je(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function gm(e,t,a,l){var n=(n=te.current)?ro(n):null;if(!n)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=kl(a.href),a=ol(n).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=kl(a.href);var i=ol(n).hoistableStyles,s=i.get(e);if(s||(n=n.ownerDocument||n,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=n.querySelector(qn(e)))&&!i._p&&(s.instance=i,s.state.loading=5),At.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},At.set(e,a),i||vg(n,e,a,s.state))),t&&l===null)throw Error(c(528,""));return s}if(t&&l!==null)throw Error(c(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Gl(a),a=ol(n).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function kl(e){return'href="'+yt(e)+'"'}function qn(e){return'link[rel="stylesheet"]['+e+"]"}function ym(e){return x({},e,{"data-precedence":e.precedence,precedence:null})}function vg(e,t,a,l){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?l.loading=1:(t=e.createElement("link"),l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2}),Je(t,"link",a),Ye(t),e.head.appendChild(t))}function Gl(e){return'[src="'+yt(e)+'"]'}function kn(e){return"script[async]"+e}function bm(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+yt(a.href)+'"]');if(l)return t.instance=l,Ye(l),l;var n=x({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Ye(l),Je(l,"style",n),uo(l,a.precedence,e),t.instance=l;case"stylesheet":n=kl(a.href);var i=e.querySelector(qn(n));if(i)return t.state.loading|=4,t.instance=i,Ye(i),i;l=ym(a),(n=At.get(n))&&Yu(l,n),i=(e.ownerDocument||e).createElement("link"),Ye(i);var s=i;return s._p=new Promise(function(m,b){s.onload=m,s.onerror=b}),Je(i,"link",l),t.state.loading|=4,uo(i,a.precedence,e),t.instance=i;case"script":return i=Gl(a.src),(n=e.querySelector(kn(i)))?(t.instance=n,Ye(n),n):(l=a,(n=At.get(i))&&(l=x({},a),Vu(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),Ye(n),Je(n,"link",l),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,uo(l,a.precedence,e));return t.instance}function uo(e,t,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,i=n,s=0;s<l.length;s++){var m=l[s];if(m.dataset.precedence===t)i=m;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Yu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Vu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var co=null;function xm(e,t,a){if(co===null){var l=new Map,n=co=new Map;n.set(a,l)}else n=co,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var i=a[n];if(!(i[Fl]||i[$e]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(t)||"";s=e+s;var m=l.get(s);m?m.push(i):l.set(s,[i])}}return l}function Sm(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function gg(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Em(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Gn=null;function yg(){}function bg(e,t,a){if(Gn===null)throw Error(c(475));var l=Gn;if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var n=kl(a.href),i=e.querySelector(qn(n));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(l.count++,l=so.bind(l),e.then(l,l)),t.state.loading|=4,t.instance=i,Ye(i);return}i=e.ownerDocument||e,a=ym(a),(n=At.get(n))&&Yu(a,n),i=i.createElement("link"),Ye(i);var s=i;s._p=new Promise(function(m,b){s.onload=m,s.onerror=b}),Je(i,"link",a),t.instance=i}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(l.count++,t=so.bind(l),e.addEventListener("load",t),e.addEventListener("error",t))}}function xg(){if(Gn===null)throw Error(c(475));var e=Gn;return e.stylesheets&&e.count===0&&Xu(e,e.stylesheets),0<e.count?function(t){var a=setTimeout(function(){if(e.stylesheets&&Xu(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a)}}:null}function so(){if(this.count--,this.count===0){if(this.stylesheets)Xu(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var fo=null;function Xu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,fo=new Map,t.forEach(Sg,e),fo=null,so.call(e))}function Sg(e,t){if(!(t.state.loading&4)){var a=fo.get(e);if(a)var l=a.get(null);else{a=new Map,fo.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var s=n[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),l=s)}l&&a.set(null,l)}n=t.instance,s=n.getAttribute("data-precedence"),i=a.get(s)||l,i===l&&a.set(null,n),a.set(s,n),this.count++,l=so.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var Yn={$$typeof:K,Provider:null,Consumer:null,_currentValue:Q,_currentValue2:Q,_threadCount:0};function Eg(e,t,a,l,n,i,s,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ko(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ko(0),this.hiddenUpdates=ko(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.incompleteTransitions=new Map}function wm(e,t,a,l,n,i,s,m,b,M,_,L){return e=new Eg(e,t,a,s,m,b,M,L),t=1,i===!0&&(t|=24),i=st(3,null,null,t),e.current=i,i.stateNode=e,t=Ar(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:l,isDehydrated:a,cache:t},Dr(i),e}function Tm(e){return e?(e=yl,e):yl}function Am(e,t,a,l,n,i){n=Tm(n),l.context===null?l.context=n:l.pendingContext=n,l=pa(t),l.payload={element:a},i=i===void 0?null:i,i!==null&&(l.callback=i),a=ha(e,l,t),a!==null&&(ht(a,e,t),yn(a,e,t))}function jm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Qu(e,t){jm(e,t),(e=e.alternate)&&jm(e,t)}function Mm(e){if(e.tag===13){var t=gl(e,67108864);t!==null&&ht(t,e,67108864),Qu(e,67108864)}}var mo=!0;function wg(e,t,a,l){var n=R.T;R.T=null;var i=B.p;try{B.p=2,Zu(e,t,a,l)}finally{B.p=i,R.T=n}}function Tg(e,t,a,l){var n=R.T;R.T=null;var i=B.p;try{B.p=8,Zu(e,t,a,l)}finally{B.p=i,R.T=n}}function Zu(e,t,a,l){if(mo){var n=Ku(l);if(n===null)zu(e,t,l,po,a),Dm(e,l);else if(jg(n,e,t,a,l))l.stopPropagation();else if(Dm(e,l),t&4&&-1<Ag.indexOf(e)){for(;n!==null;){var i=il(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=Na(i.pendingLanes);if(s!==0){var m=i;for(m.pendingLanes|=2,m.entangledLanes|=2;s;){var b=1<<31-ut(s);m.entanglements[1]|=b,s&=~b}Yt(i),(ge&6)===0&&($i=Bt()+500,Hn(0))}}break;case 13:m=gl(i,2),m!==null&&ht(m,i,2),Fi(),Qu(i,2)}if(i=Ku(l),i===null&&zu(e,t,l,po,a),i===n)break;n=i}n!==null&&l.stopPropagation()}else zu(e,t,l,null,a)}}function Ku(e){return e=Fo(e),Ju(e)}var po=null;function Ju(e){if(po=null,e=nl(e),e!==null){var t=d(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=v(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return po=e,null}function Rm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(sh()){case Gc:return 2;case Yc:return 8;case ii:case fh:return 32;case Vc:return 268435456;default:return 32}default:return 32}}var Wu=!1,Ra=null,Da=null,Ca=null,Vn=new Map,Xn=new Map,Oa=[],Ag="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Dm(e,t){switch(e){case"focusin":case"focusout":Ra=null;break;case"dragenter":case"dragleave":Da=null;break;case"mouseover":case"mouseout":Ca=null;break;case"pointerover":case"pointerout":Vn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xn.delete(t.pointerId)}}function Qn(e,t,a,l,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:i,targetContainers:[n]},t!==null&&(t=il(t),t!==null&&Mm(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function jg(e,t,a,l,n){switch(t){case"focusin":return Ra=Qn(Ra,e,t,a,l,n),!0;case"dragenter":return Da=Qn(Da,e,t,a,l,n),!0;case"mouseover":return Ca=Qn(Ca,e,t,a,l,n),!0;case"pointerover":var i=n.pointerId;return Vn.set(i,Qn(Vn.get(i)||null,e,t,a,l,n)),!0;case"gotpointercapture":return i=n.pointerId,Xn.set(i,Qn(Xn.get(i)||null,e,t,a,l,n)),!0}return!1}function Cm(e){var t=nl(e.target);if(t!==null){var a=d(t);if(a!==null){if(t=a.tag,t===13){if(t=v(a),t!==null){e.blockedOn=t,bh(e.priority,function(){if(a.tag===13){var l=pt();l=Go(l);var n=gl(a,l);n!==null&&ht(n,a,l),Qu(a,l)}});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ho(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Ku(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);Po=l,a.target.dispatchEvent(l),Po=null}else return t=il(a),t!==null&&Mm(t),e.blockedOn=a,!1;t.shift()}return!0}function Om(e,t,a){ho(e)&&a.delete(t)}function Mg(){Wu=!1,Ra!==null&&ho(Ra)&&(Ra=null),Da!==null&&ho(Da)&&(Da=null),Ca!==null&&ho(Ca)&&(Ca=null),Vn.forEach(Om),Xn.forEach(Om)}function vo(e,t){e.blockedOn===t&&(e.blockedOn=null,Wu||(Wu=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Mg)))}var go=null;function _m(e){go!==e&&(go=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){go===e&&(go=null);for(var t=0;t<e.length;t+=3){var a=e[t],l=e[t+1],n=e[t+2];if(typeof l!="function"){if(Ju(l||a)===null)continue;break}var i=il(a);i!==null&&(e.splice(t,3),t-=3,Jr(i,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function Zn(e){function t(b){return vo(b,e)}Ra!==null&&vo(Ra,e),Da!==null&&vo(Da,e),Ca!==null&&vo(Ca,e),Vn.forEach(t),Xn.forEach(t);for(var a=0;a<Oa.length;a++){var l=Oa[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Oa.length&&(a=Oa[0],a.blockedOn===null);)Cm(a),a.blockedOn===null&&Oa.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],i=a[l+1],s=n[tt]||null;if(typeof i=="function")s||_m(a);else if(s){var m=null;if(i&&i.hasAttribute("formAction")){if(n=i,s=i[tt]||null)m=s.formAction;else if(Ju(n)!==null)continue}else m=s.action;typeof m=="function"?a[l+1]=m:(a.splice(l,3),l-=3),_m(a)}}}function $u(e){this._internalRoot=e}yo.prototype.render=$u.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var a=t.current,l=pt();Am(a,l,e,t,null,null)},yo.prototype.unmount=$u.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Am(e.current,2,null,e,null,null),Fi(),t[ll]=null}};function yo(e){this._internalRoot=e}yo.prototype.unstable_scheduleHydration=function(e){if(e){var t=Jc();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Oa.length&&t!==0&&t<Oa[a].priority;a++);Oa.splice(a,0,e),a===0&&Cm(e)}};var zm=r.version;if(zm!=="19.1.0")throw Error(c(527,zm,"19.1.0"));B.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=h(t),e=e!==null?p(e):null,e=e===null?null:e.stateNode,e};var Rg={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:R,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"){var bo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bo.isDisabled&&bo.supportsFiber)try{Wl=bo.inject(Rg),rt=bo}catch(e){}}return Jn.createRoot=function(e,t){if(!f(e))throw Error(c(299));var a=!1,l="",n=Wf,i=$f,s=Pf,m=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(m=t.unstable_transitionCallbacks)),t=wm(e,1,!1,null,null,a,l,n,i,s,m,null),e[ll]=t.current,_u(e),new $u(t)},Jn.hydrateRoot=function(e,t,a){if(!f(e))throw Error(c(299));var l=!1,n="",i=Wf,s=$f,m=Pf,b=null,M=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(m=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(b=a.unstable_transitionCallbacks),a.formState!==void 0&&(M=a.formState)),t=wm(e,1,!0,t,a!=null?a:null,l,n,i,s,m,b,M),t.context=Tm(null),a=t.current,l=pt(),l=Go(l),n=pa(l),n.callback=null,ha(a,n,l),a=l,t.current.lanes=a,Pl(t,a),Yt(t),e[ll]=t.current,_u(e),new yo(t)},Jn.version="19.1.0",Jn}var Zm;function Yg(){if(Zm)return ec.exports;Zm=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(r){console.error(r)}}return o(),ec.exports=Gg(),ec.exports}var Vg=Yg();const Xg=al(Vg);/**
 * react-router v7.18.8
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var _o=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,hp=/^[\\/]{2}/;function Qg(o,r){return r+o.replace(/\\/g,"/")}var Km="popstate";function Jm(o){return typeof o=="object"&&o!=null&&"pathname"in o&&"search"in o&&"hash"in o&&"state"in o&&"key"in o}function Zg(o={}){function r(c,f){var p;let d=(p=f.state)==null?void 0:p.masked,{pathname:v,search:g,hash:h}=d||c.location;return bc("",{pathname:v,search:g,hash:h},f.state&&f.state.usr||null,f.state&&f.state.key||"default",d?{pathname:c.location.pathname,search:c.location.search,hash:c.location.hash}:void 0)}function u(c,f){return typeof f=="string"?f:Ql(f)}return Jg(r,u,null,o)}function De(o,r){if(o===!1||o===null||typeof o=="undefined")throw new Error(r)}function Vt(o,r){if(!o){typeof console!="undefined"&&console.warn(r);try{throw new Error(r)}catch(u){}}}function Kg(){return Math.random().toString(36).substring(2,10)}function Wm(o,r){return{usr:o.state,key:o.key,idx:r,masked:o.mask?{pathname:o.pathname,search:o.search,hash:o.hash}:void 0}}function bc(o,r,u=null,c,f){return Ne(ee({pathname:typeof o=="string"?o:o.pathname,search:"",hash:""},typeof r=="string"?Kl(r):r),{state:u,key:r&&r.key||c||Kg(),mask:f})}function Ql({pathname:o="/",search:r="",hash:u=""}){return r&&r!=="?"&&(o+=r.charAt(0)==="?"?r:"?"+r),u&&u!=="#"&&(o+=u.charAt(0)==="#"?u:"#"+u),o}function Kl(o){let r={};if(o){let u=o.indexOf("#");u>=0&&(r.hash=o.substring(u),o=o.substring(0,u));let c=o.indexOf("?");c>=0&&(r.search=o.substring(c),o=o.substring(0,c)),o&&(r.pathname=o)}return r}function Jg(o,r,u,c={}){let{window:f=document.defaultView,v5Compat:d=!1}=c,v=f.history,g="POP",h=null,p=x();p==null&&(p=0,v.replaceState(Ne(ee({},v.state),{idx:p}),""));function x(){return(v.state||{idx:null}).idx}function w(){g="POP";let k=x(),q=k==null?null:k-p;p=k,h&&h({action:g,location:G.location,delta:q})}function D(k,q){g="PUSH";let P=Jm(k)?k:bc(G.location,k,q);p=x()+1;let K=Wm(P,p),ae=G.createHref(P.mask||P);try{v.pushState(K,"",ae)}catch(V){if(V instanceof DOMException&&V.name==="DataCloneError")throw V;f.location.assign(ae)}d&&h&&h({action:g,location:G.location,delta:1})}function N(k,q){g="REPLACE";let P=Jm(k)?k:bc(G.location,k,q);p=x();let K=Wm(P,p),ae=G.createHref(P.mask||P);v.replaceState(K,"",ae),d&&h&&h({action:g,location:G.location,delta:0})}function U(k){return Wg(f,k)}let G={get action(){return g},get location(){return o(f,v)},listen(k){if(h)throw new Error("A history only accepts one active listener");return f.addEventListener(Km,w),h=k,()=>{f.removeEventListener(Km,w),h=null}},createHref(k){return r(f,k)},createURL:U,encodeLocation(k){let q=U(k);return{pathname:q.pathname,search:q.search,hash:q.hash}},push:D,replace:N,go(k){return v.go(k)}};return G}function Wg(o,r,u=!1){let c="http://localhost";o&&(c=o.location.origin!=="null"?o.location.origin:o.location.href),De(c,"No window.location.(origin|href) available to create URL");let f=typeof r=="string"?r:Ql(r);return f=f.replace(/ $/,"%20"),!u&&hp.test(f)&&(f=c+f),new URL(f,c)}var xc=new URL("http://localhost");function vp(o){if(o.createURL)return o.createURL("/");try{return new URL(o.createHref("/"),xc)}catch(r){return xc}}function nc(o,r){return o.origin===r.origin&&(o.origin!=="null"||o.protocol===r.protocol&&o.host===r.host)}var $g=/^\/\/[^\\/]/;function $m(o){return $g.test(o.replace(/[\t\n\r]/g,""))}function gp(o,r){if(o.startsWith("//"))return $m(o);let u=r.protocol.toLowerCase();if(!o.toLowerCase().startsWith(u))return!1;let c=o.slice(u.length);return r.host===""||c.startsWith("//")&&$m(c)}function yp(o){let r=o.replace(/[\t\n\r]/g,""),u=0;for(;r.charCodeAt(u)<=32;)u++;if(r=r.slice(u),!_o.test(r))return;let c;try{c=new URL(o,xc)}catch(f){return}if(!gp(o,c))throw new Error("External navigation is not allowed")}function bp(o,r,u,c){let f=null;try{f=o==null?null:new URL(o,u)}catch(h){}let d=new URL(r,u),v=f!=null&&!nc(f,u),g=!nc(d,u);if(c==="reject"){if(v||g)throw new Error("External navigation is not allowed")}else if(g&&(f==null||!gp(o,f)||!nc(f,d)))throw new Error("External navigation is not allowed")}function xp(o,r,u="/"){return Pg(o,r,u,!1)}function Pg(o,r,u,c,f){let d=typeof r=="string"?Kl(r):r,v=ra(d.pathname||"/",u);if(v==null)return null;let g=Fg(o),h=null,p=s0(v);for(let x=0;h==null&&x<g.length;++x)h=u0(g[x],p,c);return h}function Fg(o){let r=Sp(o);return Ig(r),r}function Sp(o,r=[],u=[],c="",f=!1){let d=(v,g,h=f,p)=>{let x={relativePath:p===void 0?v.path||"":p,caseSensitive:v.caseSensitive===!0,childrenIndex:g,route:v};if(x.relativePath.startsWith("/")){if(!x.relativePath.startsWith(c)&&h)return;De(x.relativePath.startsWith(c),`Absolute route path "${x.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),x.relativePath=x.relativePath.slice(c.length)}let w=Ht([c,x.relativePath]),D=u.concat(x);v.children&&v.children.length>0&&(De(v.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${w}".`),Sp(v.children,r,D,w,h)),!(v.path==null&&!v.index)&&r.push({path:w,score:o0(w,v.index),routesMeta:D.map((N,U)=>{let[G,k]=Tp(N.relativePath,N.caseSensitive,U===D.length-1);return Ne(ee({},N),{matcher:G,compiledParams:k})})})};return o.forEach((v,g)=>{var h;if(c0(v,u),v.path===""||!((h=v.path)!=null&&h.includes("?")))d(v,g);else for(let p of Ep(v.path))d(v,g,!0,p)}),r}function Ep(o){let r=o.split("/");if(r.length===0)return[];let[u,...c]=r,f=u.endsWith("?"),d=u.replace(/\?$/,"");if(c.length===0)return f?[d,""]:[d];let v=Ep(c.join("/")),g=[];return g.push(...v.map(h=>h===""?d:[d,h].join("/"))),f&&g.push(...v),g.map(h=>o.startsWith("/")&&h===""?"/":h)}function Ig(o){o.sort((r,u)=>r.score!==u.score?u.score-r.score:r0(r.routesMeta.map(c=>c.childrenIndex),u.routesMeta.map(c=>c.childrenIndex)))}var e0=/^:[\w-]+$/,t0=3,a0=2,l0=1,n0=10,i0=-2,Pm=o=>o==="*";function o0(o,r){let u=o.split("/"),c=u.length;return u.some(Pm)&&(c+=i0),r&&(c+=a0),u.filter(f=>!Pm(f)).reduce((f,d)=>f+(e0.test(d)?t0:d===""?l0:n0),c)}function r0(o,r){return o.length===r.length&&o.slice(0,-1).every((c,f)=>c===r[f])?o[o.length-1]-r[r.length-1]:0}function u0(o,r,u=!1){let{routesMeta:c}=o,f={},d="/",v=[];for(let g=0;g<c.length;++g){let h=c[g],p=g===c.length-1,x=d==="/"?r:r.slice(d.length)||"/",w={path:h.relativePath,caseSensitive:h.caseSensitive,end:p},D=h.matcher&&h.compiledParams?wp(w,x,h.matcher,h.compiledParams):Oo(w,x),N=h.route;if(!D&&p&&u&&!c[c.length-1].route.index&&(D=Oo({path:h.relativePath,caseSensitive:h.caseSensitive,end:!1},x)),!D)return null;Object.assign(f,D.params),v.push({params:f,pathname:Ht([d,D.pathname]),pathnameBase:m0(Ht([d,D.pathnameBase])),route:N}),D.pathnameBase!=="/"&&(d=Ht([d,D.pathnameBase]))}return v}var Co=12;function c0(o,r){let u=Sc(o.path);for(let c of r)u+=Sc(c.route.path);De(u<=Co,`Route path ${JSON.stringify(o.path)} exceeds the limit of ${Co} optional segments, counting its parent routes.`)}function Sc(o){return o?o.split("?").length-1:0}function Oo(o,r){typeof o=="string"&&(o={path:o,caseSensitive:!1,end:!0});let{path:u}=o;if(Sc(u)>Co)throw new Error(`Path pattern ${JSON.stringify(u)} exceeds the limit of ${Co} optional segments.`);let[c,f]=Tp(u,o.caseSensitive,o.end);return wp(o,r,c,f)}function wp(o,r,u,c){let f=r.match(u);if(!f)return null;let d=f[0],v=Zl(d,1),g=f.slice(1);return{params:c.reduce((p,{paramName:x,isOptional:w},D)=>{if(x==="*"){let U=g[D]||"";v=Zl(d.slice(0,d.length-U.length),1)}const N=g[D];return w&&!N?p[x]=void 0:p[x]=(N||"").replace(/%2F/g,"/"),p},{}),pathname:d,pathnameBase:v,pattern:o}}function Tp(o,r=!1,u=!0){Vt(o==="*"||!o.endsWith("*")||o.endsWith("/*"),`Route path "${o}" will be treated as if it were "${o.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${o.replace(/\*$/,"/*")}".`);let c=[],f="^"+o.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(v,g,h,p,x)=>{if(c.push({paramName:g,isOptional:h!=null}),h){let w=x.charAt(p+v.length);return w&&w!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return o.endsWith("*")?(c.push({paramName:"*"}),f+=o==="*"||o==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):u?f+="\\/*$":o!==""&&o!=="/"&&(f+="(?:(?=\\/|$))"),[new RegExp(f,r?void 0:"i"),c]}function s0(o){try{return o.split("/").map(r=>decodeURIComponent(r).replace(/\//g,"%2F")).join("/")}catch(r){return Vt(!1,`The URL path "${o}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${r}).`),o}}function ra(o,r){if(r==="/")return o;if(!o.toLowerCase().startsWith(r.toLowerCase()))return null;let u=r.endsWith("/")?r.length-1:r.length,c=o.charAt(u);return c&&c!=="/"?null:o.slice(u)||"/"}function f0(o,r="/"){let{pathname:u,search:c="",hash:f=""}=typeof o=="string"?Kl(o):o,d;return u?(u=jp(u),u.startsWith("/")||u.startsWith("\\")?d=Fm(u.substring(1),"/"):d=Fm(u,r)):d=r,{pathname:d,search:p0(c),hash:h0(f)}}function Fm(o,r){let u=Zl(r).split("/");return o.split("/").forEach(f=>{f===".."?u.length>1&&u.pop():f!=="."&&u.push(f)}),u.length>1?u.join("/"):"/"}function ic(o,r,u,c){return`Cannot include a '${o}' character in a manually specified \`to.${r}\` field [${JSON.stringify(c)}].  Please separate it out to the \`to.${u}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function d0(o){return o.filter((r,u)=>u===0||r.route.path&&r.route.path.length>0)}function Ap(o){let r=d0(o);return r.map((u,c)=>c===r.length-1?u.pathname:u.pathnameBase)}function Oc(o,r,u,c=!1){let f;typeof o=="string"?f=Kl(o):(f=ee({},o),De(!f.pathname||!f.pathname.includes("?"),ic("?","pathname","search",f)),De(!f.pathname||!f.pathname.includes("#"),ic("#","pathname","hash",f)),De(!f.search||!f.search.includes("#"),ic("#","search","hash",f)));let d=o===""||f.pathname==="",v=d?"/":f.pathname,g;if(v==null)g=u;else{let w=r.length-1;if(!c&&v.startsWith("..")){let D=v.split("/");for(;D[0]==="..";)D.shift(),w-=1;f.pathname=D.join("/")}g=w>=0?r[w]:"/"}let h=f0(f,g),p=v&&v!=="/"&&v.endsWith("/"),x=(d||v===".")&&u.endsWith("/");return!h.pathname.endsWith("/")&&(p||x)&&(h.pathname+="/"),h}var jp=o=>o.replace(/[\\/]{2,}/g,"/"),Ht=o=>jp(o.join("/"));function Zl(o,r=0){let u=o.length;for(;u>r&&o.charCodeAt(u-1)===47;)u--;return u===o.length?o:o.slice(0,u)}var m0=o=>Zl(o).replace(/^\/*/,"/"),p0=o=>!o||o==="?"?"":o.startsWith("?")?o:"?"+o,h0=o=>!o||o==="#"?"":o.startsWith("#")?o:"#"+o,v0=class{constructor(o,r,u,c=!1){this.status=o,this.statusText=r||"",this.internal=c,u instanceof Error?(this.data=u.toString(),this.error=u):this.data=u}};function g0(o){return o!=null&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.internal=="boolean"&&"data"in o}function y0(o){let r=o.map(u=>u.route.path).filter(Boolean);return Ht(r)||"/"}var Mp=typeof window!="undefined"&&typeof window.document!="undefined"&&typeof window.document.createElement!="undefined";function Rp(o,r){let u=o;if(typeof u!="string"||!_o.test(u))return{absoluteURL:void 0,isExternal:!1,to:u};let c=u,f=!1;if(Mp)try{let d=new URL(window.location.href),v=hp.test(u)?new URL(Qg(u,d.protocol)):new URL(u),g=ra(v.pathname,r);v.origin===d.origin&&g!=null?u=g+v.search+v.hash:f=!0}catch(d){Vt(!1,`<Link to="${u}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:c,isExternal:f,to:u}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Dp=["POST","PUT","PATCH","DELETE"];new Set(Dp);var b0=["GET",...Dp];new Set(b0);var x0=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function S0(o){try{return x0.includes(new URL(o).protocol)}catch(r){return!1}}var Jl=T.createContext(null);Jl.displayName="DataRouter";var zo=T.createContext(null);zo.displayName="DataRouterState";var Cp=T.createContext(!1);function E0(){return T.useContext(Cp)}var Op=T.createContext({isTransitioning:!1});Op.displayName="ViewTransition";var w0=T.createContext(new Map);w0.displayName="Fetchers";var T0=T.createContext(null);T0.displayName="Await";var Mt=T.createContext(null);Mt.displayName="Navigation";var ei=T.createContext(null);ei.displayName="Location";var Nt=T.createContext({outlet:null,matches:[],isDataRoute:!1});Nt.displayName="Route";var _c=T.createContext(null);_c.displayName="RouteError";var _p="REACT_ROUTER_ERROR",A0="REDIRECT",j0="ROUTE_ERROR_RESPONSE";function M0(o){if(o.startsWith(`${_p}:${A0}:{`))try{let r=JSON.parse(o.slice(28));if(typeof r=="object"&&r&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.location=="string"&&typeof r.reloadDocument=="boolean"&&typeof r.replace=="boolean")return r}catch(r){}}function R0(o){if(o.startsWith(`${_p}:${j0}:{`))try{let r=JSON.parse(o.slice(40));if(typeof r=="object"&&r&&typeof r.status=="number"&&typeof r.statusText=="string")return new v0(r.status,r.statusText,r.data)}catch(r){}}function D0(o,{relative:r}={}){De(ti(),"useHref() may be used only in the context of a <Router> component.");let{basename:u,navigator:c}=T.useContext(Mt),{hash:f,pathname:d,search:v}=ai(o,{relative:r}),g=d;return u!=="/"&&(g=d==="/"?u:Ht([u,d])),c.createHref({pathname:g,search:v,hash:f})}function ti(){return T.useContext(ei)!=null}function Rt(){return De(ti(),"useLocation() may be used only in the context of a <Router> component."),T.useContext(ei).location}var zp="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Lp(o){T.useContext(Mt).static||T.useLayoutEffect(o)}function C0(){let{isDataRoute:o}=T.useContext(Nt);return o?Z0():O0()}function O0(){De(ti(),"useNavigate() may be used only in the context of a <Router> component.");let o=T.useContext(Jl),{basename:r,navigator:u}=T.useContext(Mt),{matches:c}=T.useContext(Nt),{pathname:f}=Rt(),d=JSON.stringify(Ap(c)),v=T.useRef(!1);return Lp(()=>{v.current=!0}),T.useCallback((h,p={})=>{if(Vt(v.current,zp),!v.current)return;if(typeof h=="number"){u.go(h);return}let x=Oc(h,JSON.parse(d),f,p.relative==="path");o==null&&r!=="/"&&(x.pathname=x.pathname==="/"?r:Ht([r,x.pathname])),bp(typeof h=="string"?h:Ql(h),u.createHref(x),vp(u),"reject"),(p.replace?u.replace:u.push)(x,p.state,p)},[r,u,d,f,o])}var _0=T.createContext(null);function z0(o){let r=T.useContext(Nt).outlet;return T.useMemo(()=>r&&T.createElement(_0.Provider,{value:o},r),[r,o])}function L0(){var u;let{matches:o}=T.useContext(Nt),r=o[o.length-1];return(u=r==null?void 0:r.params)!=null?u:{}}function ai(o,{relative:r}={}){let{matches:u}=T.useContext(Nt),{pathname:c}=Rt(),f=JSON.stringify(Ap(u));return T.useMemo(()=>Oc(o,JSON.parse(f),c,r==="path"),[o,f,c,r])}function H0(o,r){return Hp(o,r)}function Hp(o,r,u){var k;De(ti(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:c}=T.useContext(Mt),{matches:f}=T.useContext(Nt),d=f[f.length-1],v=d?d.params:{},g=d?d.pathname:"/",h=d?d.pathnameBase:"/",p=d&&d.route;{let q=p&&p.path||"";Bp(g,!p||q.endsWith("*")||q.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${g}" (under <Route path="${q}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${q}"> to <Route path="${q==="/"?"*":`${q}/*`}">.`)}let x=Rt(),w;if(r){let q=typeof r=="string"?Kl(r):r;De(h==="/"||((k=q.pathname)==null?void 0:k.startsWith(h)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${h}" but pathname "${q.pathname}" was given in the \`location\` prop.`),w=q}else w=x;let D=w.pathname||"/",N=D;if(h!=="/"){let q=h.replace(/^\//,"").split("/");N="/"+D.replace(/^\//,"").split("/").slice(q.length).join("/")}let U=u&&u.state.matches.length?u.state.matches.map(q=>Object.assign(q,{route:u.manifest[q.route.id]||q.route})):xp(o,{pathname:N});Vt(p||U!=null,`No routes matched location "${w.pathname}${w.search}${w.hash}" `),Vt(U==null||U[U.length-1].route.element!==void 0||U[U.length-1].route.Component!==void 0||U[U.length-1].route.lazy!==void 0,`Matched leaf route at location "${w.pathname}${w.search}${w.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let G=k0(U&&U.map(q=>Object.assign({},q,{params:Object.assign({},v,q.params),pathname:Ht([h,c.encodeLocation?c.encodeLocation(q.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:q.pathname]),pathnameBase:q.pathnameBase==="/"?h:Ht([h,c.encodeLocation?c.encodeLocation(q.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:q.pathnameBase])})),f,u);return r&&G?T.createElement(ei.Provider,{value:{location:ee({pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0},w),navigationType:"POP"}},G):G}function N0(){let o=Q0(),r=g0(o)?`${o.status} ${o.statusText}`:o instanceof Error?o.message:JSON.stringify(o),u=o instanceof Error?o.stack:null,c="rgba(200,200,200, 0.5)",f={padding:"0.5rem",backgroundColor:c},d={padding:"2px 4px",backgroundColor:c},v=null;return console.error("Error handled by React Router default ErrorBoundary:",o),v=T.createElement(T.Fragment,null,T.createElement("p",null,"💿 Hey developer 👋"),T.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",T.createElement("code",{style:d},"ErrorBoundary")," or"," ",T.createElement("code",{style:d},"errorElement")," prop on your route.")),T.createElement(T.Fragment,null,T.createElement("h2",null,"Unexpected Application Error!"),T.createElement("h3",{style:{fontStyle:"italic"}},r),u?T.createElement("pre",{style:f},u):null,v)}var B0=T.createElement(N0,null),Np=class extends T.Component{constructor(o){super(o),this.state={location:o.location,revalidation:o.revalidation,error:o.error}}static getDerivedStateFromError(o){return{error:o}}static getDerivedStateFromProps(o,r){return r.location!==o.location||r.revalidation!=="idle"&&o.revalidation==="idle"?{error:o.error,location:o.location,revalidation:o.revalidation}:{error:o.error!==void 0?o.error:r.error,location:r.location,revalidation:o.revalidation||r.revalidation}}componentDidCatch(o,r){this.props.onError?this.props.onError(o,r):console.error("React Router caught the following error during render",o)}render(){let o=this.state.error;if(this.context&&typeof o=="object"&&o&&"digest"in o&&typeof o.digest=="string"){const u=R0(o.digest);u&&(o=u)}let r=o!==void 0?T.createElement(Nt.Provider,{value:this.props.routeContext},T.createElement(_c.Provider,{value:o,children:this.props.component})):this.props.children;return this.context?T.createElement(U0,{error:o},r):r}};Np.contextType=Cp;var oc=new WeakMap;function U0({children:o,error:r}){let{basename:u,navigator:c}=T.useContext(Mt);if(typeof r=="object"&&r&&"digest"in r&&typeof r.digest=="string"){let f=M0(r.digest);if(f){let d=oc.get(r);if(d)throw d;let v=Rp(f.location,u),g=v.absoluteURL||v.to;if(bp(f.location,g,vp(c),"allow-explicit"),S0(g))throw new Error("Invalid redirect location");if(Mp&&!oc.get(r))if(v.isExternal||f.reloadDocument)window.location.href=g;else{const h=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(v.to,{replace:f.replace}));throw oc.set(r,h),h}return T.createElement("meta",{httpEquiv:"refresh",content:`0;url=${g}`})}}return o}function q0({routeContext:o,match:r,children:u}){let c=T.useContext(Jl);return c&&c.static&&c.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(c.staticContext._deepestRenderedBoundaryId=r.route.id),T.createElement(Nt.Provider,{value:o},u)}function k0(o,r=[],u){let c=u==null?void 0:u.state;if(o==null){if(!c)return null;if(c.errors)o=c.matches;else if(r.length===0&&!c.initialized&&c.matches.length>0)o=c.matches;else return null}let f=o,d=c==null?void 0:c.errors;if(d!=null){let x=f.findIndex(w=>w.route.id&&(d==null?void 0:d[w.route.id])!==void 0);De(x>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`),f=f.slice(0,Math.min(f.length,x+1))}let v=!1,g=-1;if(u&&c){v=c.renderFallback;for(let x=0;x<f.length;x++){let w=f[x];if((w.route.HydrateFallback||w.route.hydrateFallbackElement)&&(g=x),w.route.id){let{loaderData:D,errors:N}=c,U=w.route.loader&&!D.hasOwnProperty(w.route.id)&&(!N||N[w.route.id]===void 0);if(w.route.lazy||U){u.isStatic&&(v=!0),g>=0?f=f.slice(0,g+1):f=[f[0]];break}}}}let h=u==null?void 0:u.onError,p=c&&h?(x,w)=>{var D,N,U;h(x,{location:c.location,params:(U=(N=(D=c.matches)==null?void 0:D[0])==null?void 0:N.params)!=null?U:{},pattern:y0(c.matches),errorInfo:w})}:void 0;return f.reduceRight((x,w,D)=>{let N,U=!1,G=null,k=null;c&&(N=d&&w.route.id?d[w.route.id]:void 0,G=w.route.errorElement||B0,v&&(g<0&&D===0?(Bp("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),U=!0,k=null):g===D&&(U=!0,k=w.route.hydrateFallbackElement||null)));let q=r.concat(f.slice(0,D+1)),P=()=>{let K;return N?K=G:U?K=k:w.route.Component?K=T.createElement(w.route.Component,null):w.route.element?K=w.route.element:K=x,T.createElement(q0,{match:w,routeContext:{outlet:x,matches:q,isDataRoute:c!=null},children:K})};return c&&(w.route.ErrorBoundary||w.route.errorElement||D===0)?T.createElement(Np,{location:c.location,revalidation:c.revalidation,component:G,error:N,children:P(),routeContext:{outlet:null,matches:q,isDataRoute:!0},onError:p}):P()},null)}function zc(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function G0(o){let r=T.useContext(Jl);return De(r,zc(o)),r}function Y0(o){let r=T.useContext(zo);return De(r,zc(o)),r}function V0(o){let r=T.useContext(Nt);return De(r,zc(o)),r}function Lc(o){let r=V0(o),u=r.matches[r.matches.length-1];return De(u.route.id,`${o} can only be used on routes that contain a unique "id"`),u.route.id}function X0(){return Lc("useRouteId")}function Q0(){var c;let o=T.useContext(_c),r=Y0("useRouteError"),u=Lc("useRouteError");return o!==void 0?o:(c=r.errors)==null?void 0:c[u]}function Z0(){let{router:o}=G0("useNavigate"),r=Lc("useNavigate"),u=T.useRef(!1);return Lp(()=>{u.current=!0}),T.useCallback((v,...g)=>_t(this,[v,...g],function*(f,d={}){Vt(u.current,zp),u.current&&(typeof f=="number"?yield o.navigate(f):yield o.navigate(f,ee({fromRouteId:r},d)))}),[o,r])}var Im={};function Bp(o,r,u){!r&&!Im[o]&&(Im[o]=!0,Vt(!1,u))}T.memo(K0);function K0({routes:o,manifest:r,future:u,state:c,isStatic:f,onError:d}){return Hp(o,void 0,{manifest:r,state:c,isStatic:f,onError:d})}function J0(o){return z0(o.context)}function el(o){De(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function W0({basename:o="/",children:r=null,location:u,navigationType:c="POP",navigator:f,static:d=!1,useTransitions:v}){De(!ti(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let g=o.replace(/^\/*/,"/"),h=T.useMemo(()=>({basename:g,navigator:f,static:d,useTransitions:v,future:{}}),[g,f,d,v]);typeof u=="string"&&(u=Kl(u));let{pathname:p="/",search:x="",hash:w="",state:D=null,key:N="default",mask:U}=u,G=T.useMemo(()=>{let k=ra(p,g);return k==null?null:{location:{pathname:k,search:x,hash:w,state:D,key:N,mask:U},navigationType:c}},[g,p,x,w,D,N,c,U]);return Vt(G!=null,`<Router basename="${g}"> is not able to match the URL "${p}${x}${w}" because it does not start with the basename, so the <Router> won't render anything.`),G==null?null:T.createElement(Mt.Provider,{value:h},T.createElement(ei.Provider,{children:r,value:G}))}function $0({children:o,location:r}){return H0(Ec(o),r)}function Ec(o,r=[]){let u=[];return T.Children.forEach(o,(c,f)=>{if(!T.isValidElement(c))return;let d=[...r,f];if(c.type===T.Fragment){u.push.apply(u,Ec(c.props.children,d));return}De(c.type===el,`[${typeof c.type=="string"?c.type:c.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),De(!c.props.index||!c.props.children,"An index route cannot have child routes.");let v={id:c.props.id||d.join("-"),caseSensitive:c.props.caseSensitive,element:c.props.element,Component:c.props.Component,index:c.props.index,path:c.props.path,middleware:c.props.middleware,loader:c.props.loader,action:c.props.action,hydrateFallbackElement:c.props.hydrateFallbackElement,HydrateFallback:c.props.HydrateFallback,errorElement:c.props.errorElement,ErrorBoundary:c.props.ErrorBoundary,hasErrorBoundary:c.props.hasErrorBoundary===!0||c.props.ErrorBoundary!=null||c.props.errorElement!=null,shouldRevalidate:c.props.shouldRevalidate,handle:c.props.handle,lazy:c.props.lazy};c.props.children&&(v.children=Ec(c.props.children,d)),u.push(v)}),u}var To="get",Ao="application/x-www-form-urlencoded";function Lo(o){return typeof HTMLElement!="undefined"&&o instanceof HTMLElement}function P0(o){return Lo(o)&&o.tagName.toLowerCase()==="button"}function F0(o){return Lo(o)&&o.tagName.toLowerCase()==="form"}function I0(o){return Lo(o)&&o.tagName.toLowerCase()==="input"}function ey(o){return!!(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)}function ty(o,r){return o.button===0&&(!r||r==="_self")&&!ey(o)}var So=null;function ay(){if(So===null)try{new FormData(document.createElement("form"),0),So=!1}catch(o){So=!0}return So}var ly=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function rc(o){return o!=null&&!ly.has(o)?(Vt(!1,`"${o}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Ao}"`),null):o}function ny(o,r){let u,c,f,d,v;if(F0(o)){let g=o.getAttribute("action");c=g?ra(g,r):null,u=o.getAttribute("method")||To,f=rc(o.getAttribute("enctype"))||Ao,d=new FormData(o)}else if(P0(o)||I0(o)&&(o.type==="submit"||o.type==="image")){let g=o.form;if(g==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let h=o.getAttribute("formaction")||g.getAttribute("action");if(c=h?ra(h,r):null,u=o.getAttribute("formmethod")||g.getAttribute("method")||To,f=rc(o.getAttribute("formenctype"))||rc(g.getAttribute("enctype"))||Ao,d=new FormData(g,o),!ay()){let{name:p,type:x,value:w}=o;if(x==="image"){let D=p?`${p}.`:"";d.append(`${D}x`,"0"),d.append(`${D}y`,"0")}else p&&d.append(p,w)}}else{if(Lo(o))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');u=To,c=null,f=Ao,v=o}return d&&f==="text/plain"&&(v=d,d=void 0),{action:c,method:u.toLowerCase(),encType:f,formData:d,body:v}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Hc(o,r){if(o===!1||o===null||typeof o=="undefined")throw new Error(r)}function Up(o,r,u,c){let f=typeof o=="string"?new URL(o,typeof window=="undefined"?"server://singlefetch/":window.location.origin):o;return u?f.pathname.endsWith("/")?f.pathname=`${f.pathname}_.${c}`:f.pathname=`${f.pathname}.${c}`:f.pathname==="/"?f.pathname=`_root.${c}`:r&&ra(f.pathname,r)==="/"?f.pathname=`${Zl(r)}/_root.${c}`:f.pathname=`${Zl(f.pathname)}.${c}`,f}function iy(o,r){return _t(this,null,function*(){if(o.id in r)return r[o.id];try{let u=yield import(o.module);return r[o.id]=u,u}catch(u){return console.error(`Error loading route module \`${o.module}\`, reloading page...`),console.error(u),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}})}function oy(o){return o==null?!1:o.href==null?o.rel==="preload"&&typeof o.imageSrcSet=="string"&&typeof o.imageSizes=="string":typeof o.rel=="string"&&typeof o.href=="string"}function ry(o,r,u){return _t(this,null,function*(){let c=yield Promise.all(o.map(f=>_t(this,null,function*(){let d=r.routes[f.route.id];if(d){let v=yield iy(d,u);return v.links?v.links():[]}return[]})));return fy(c.flat(1).filter(oy).filter(f=>f.rel==="stylesheet"||f.rel==="preload").map(f=>f.rel==="stylesheet"?Ne(ee({},f),{rel:"prefetch",as:"style"}):Ne(ee({},f),{rel:"prefetch"})))})}function ep(o,r,u,c,f,d){let v=(h,p)=>u[p]?h.route.id!==u[p].route.id:!0,g=(h,p)=>{var x;return u[p].pathname!==h.pathname||((x=u[p].route.path)==null?void 0:x.endsWith("*"))&&u[p].params["*"]!==h.params["*"]};return d==="assets"?r.filter((h,p)=>v(h,p)||g(h,p)):d==="data"?r.filter((h,p)=>{var w;let x=c.routes[h.route.id];if(!x||!x.hasLoader)return!1;if(v(h,p)||g(h,p))return!0;if(h.route.shouldRevalidate){let D=h.route.shouldRevalidate({currentUrl:new URL(f.pathname+f.search+f.hash,window.origin),currentParams:((w=u[0])==null?void 0:w.params)||{},nextUrl:new URL(o,window.origin),nextParams:h.params,defaultShouldRevalidate:!0});if(typeof D=="boolean")return D}return!0}):[]}function uy(o,r,{includeHydrateFallback:u}={}){return cy(o.map(c=>{let f=r.routes[c.route.id];if(!f)return[];let d=[f.module];return f.clientActionModule&&(d=d.concat(f.clientActionModule)),f.clientLoaderModule&&(d=d.concat(f.clientLoaderModule)),u&&f.hydrateFallbackModule&&(d=d.concat(f.hydrateFallbackModule)),f.imports&&(d=d.concat(f.imports)),d}).flat(1))}function cy(o){return[...new Set(o)]}function sy(o){let r={},u=Object.keys(o).sort();for(let c of u)r[c]=o[c];return r}function fy(o,r){let u=new Set;return new Set(r),o.reduce((c,f)=>{let d=JSON.stringify(sy(f));return u.has(d)||(u.add(d),c.push({key:d,link:f})),c},[])}function Nc(){let o=T.useContext(Jl);return Hc(o,"You must render this element inside a <DataRouterContext.Provider> element"),o}function dy(){let o=T.useContext(zo);return Hc(o,"You must render this element inside a <DataRouterStateContext.Provider> element"),o}var Bc=T.createContext(void 0);Bc.displayName="FrameworkContext";function Ho(){let o=T.useContext(Bc);return Hc(o,"You must render this element inside a <HydratedRouter> element"),o}function my(o,r){let u=T.useContext(Bc),[c,f]=T.useState(!1),[d,v]=T.useState(!1),{onFocus:g,onBlur:h,onMouseEnter:p,onMouseLeave:x,onTouchStart:w}=r,D=T.useRef(null);T.useEffect(()=>{if(o==="render"&&v(!0),o==="viewport"){let G=q=>{q.forEach(P=>{v(P.isIntersecting)})},k=new IntersectionObserver(G,{threshold:.5});return D.current&&k.observe(D.current),()=>{k.disconnect()}}},[o]),T.useEffect(()=>{if(c){let G=setTimeout(()=>{v(!0)},100);return()=>{clearTimeout(G)}}},[c]);let N=()=>{f(!0)},U=()=>{f(!1),v(!1)};return u?o!=="intent"?[d,D,{}]:[d,D,{onFocus:Wn(g,N),onBlur:Wn(h,U),onMouseEnter:Wn(p,N),onMouseLeave:Wn(x,U),onTouchStart:Wn(w,N)}]:[!1,D,{}]}function Wn(o,r){return u=>{o&&o(u),u.defaultPrevented||r(u)}}function py(u){var c=u,{page:o}=c,r=ia(c,["page"]);let f=E0(),{nonce:d}=Ho(),{router:v}=Nc(),g=T.useMemo(()=>xp(v.routes,o,v.basename),[v.routes,o,v.basename]);return g?(r.nonce==null&&d&&(r=Ne(ee({},r),{nonce:d})),f?T.createElement(vy,ee({page:o,matches:g},r)):T.createElement(gy,ee({page:o,matches:g},r))):null}function hy(o){let{manifest:r,routeModules:u}=Ho(),[c,f]=T.useState([]);return T.useEffect(()=>{let d=!1;return ry(o,r,u).then(v=>{d||f(v)}),()=>{d=!0}},[o,r,u]),c}function vy(c){var f=c,{page:o,matches:r}=f,u=ia(f,["page","matches"]);let d=Rt(),{future:v}=Ho(),{basename:g}=Nc(),h=T.useMemo(()=>{if(o===d.pathname+d.search+d.hash)return[];let p=Up(o,g,v.v8_trailingSlashAwareDataRequests,"rsc"),x=!1,w=[];for(let D of r)typeof D.route.shouldRevalidate=="function"?x=!0:w.push(D.route.id);return x&&w.length>0&&p.searchParams.set("_routes",w.join(",")),[p.pathname+p.search]},[g,v.v8_trailingSlashAwareDataRequests,o,d,r]);return T.createElement(T.Fragment,null,h.map(p=>T.createElement("link",ee({key:p,rel:"prefetch",as:"fetch",href:p},u))))}function gy(c){var f=c,{page:o,matches:r}=f,u=ia(f,["page","matches"]);let d=Rt(),{future:v,manifest:g,routeModules:h}=Ho(),{basename:p}=Nc(),{loaderData:x,matches:w}=dy(),D=T.useMemo(()=>ep(o,r,w,g,d,"data"),[o,r,w,g,d]),N=T.useMemo(()=>ep(o,r,w,g,d,"assets"),[o,r,w,g,d]),U=T.useMemo(()=>{if(o===d.pathname+d.search+d.hash)return[];let q=new Set,P=!1;if(r.forEach(ae=>{var ve;let V=g.routes[ae.route.id];!V||!V.hasLoader||(!D.some(oe=>oe.route.id===ae.route.id)&&ae.route.id in x&&((ve=h[ae.route.id])!=null&&ve.shouldRevalidate)||V.hasClientLoader?P=!0:q.add(ae.route.id))}),q.size===0)return[];let K=Up(o,p,v.v8_trailingSlashAwareDataRequests,"data");return P&&q.size>0&&K.searchParams.set("_routes",r.filter(ae=>q.has(ae.route.id)).map(ae=>ae.route.id).join(",")),[K.pathname+K.search]},[p,v.v8_trailingSlashAwareDataRequests,x,d,g,D,r,o,h]),G=T.useMemo(()=>uy(N,g),[N,g]),k=hy(N);return T.createElement(T.Fragment,null,U.map(q=>T.createElement("link",ee({key:q,rel:"prefetch",as:"fetch",href:q},u))),G.map(q=>T.createElement("link",ee({key:q,rel:"modulepreload",href:q},u))),k.map(({key:q,link:P})=>{var K;return T.createElement("link",Ne(ee({key:q,nonce:u.nonce},P),{crossOrigin:(K=P.crossOrigin)!=null?K:u.crossOrigin}))}))}function yy(...o){return r=>{o.forEach(u=>{typeof u=="function"?u(r):u!=null&&(u.current=r)})}}var by=typeof window!="undefined"&&typeof window.document!="undefined"&&typeof window.document.createElement!="undefined";try{by&&(window.__reactRouterVersion="7.18.8")}catch(o){}function xy({basename:o,children:r,useTransitions:u,window:c}){let f=T.useRef();f.current==null&&(f.current=Zg({window:c,v5Compat:!0}));let d=f.current,[v,g]=T.useState({action:d.action,location:d.location}),h=T.useCallback(p=>{u===!1?g(p):T.startTransition(()=>g(p))},[u]);return T.useLayoutEffect(()=>d.listen(h),[d,h]),T.createElement(W0,{basename:o,children:r,location:v.location,navigationType:v.action,navigator:d,useTransitions:u})}var La=T.forwardRef(function(k,G){var q=k,{onClick:r,discover:u="render",prefetch:c="none",relative:f,reloadDocument:d,replace:v,mask:g,state:h,target:p,to:x,preventScrollReset:w,viewTransition:D,defaultShouldRevalidate:N}=q,U=ia(q,["onClick","discover","prefetch","relative","reloadDocument","replace","mask","state","target","to","preventScrollReset","viewTransition","defaultShouldRevalidate"]);let{basename:P,navigator:K,useTransitions:ae}=T.useContext(Mt),V=typeof x=="string"&&_o.test(x),ve=Rp(x,P);x=ve.to;let oe=D0(x,{relative:f}),re=Rt(),ue=null;if(g){let Q=Oc(g,[],re.mask?re.mask.pathname:"/",!0);P!=="/"&&(Q.pathname=Q.pathname==="/"?P:Ht([P,Q.pathname])),ue=K.createHref(Q)}let[Ce,Ee,Ae]=my(c,U),Ge=Ty(x,{replace:v,mask:g,state:h,target:p,preventScrollReset:w,relative:f,viewTransition:D,defaultShouldRevalidate:N,useTransitions:ae});function We(Q){r&&r(Q),Q.defaultPrevented||Ge(Q)}let je=!(ve.isExternal||d),R=(je?ue:void 0)||ve.absoluteURL||oe;yp(R);let B=T.createElement("a",Ne(ee(ee({},U),Ae),{href:R,onClick:je?We:r,ref:yy(G,Ee),target:p,"data-discover":!V&&u==="render"?"true":void 0}));return Ce&&!V?T.createElement(T.Fragment,null,B,T.createElement(py,{page:oe})):B});La.displayName="Link";var Sy=T.forwardRef(function(w,x){var D=w,{"aria-current":r="page",caseSensitive:u=!1,className:c="",end:f=!1,style:d,to:v,viewTransition:g,children:h}=D,p=ia(D,["aria-current","caseSensitive","className","end","style","to","viewTransition","children"]);let N=ai(v,{relative:p.relative}),U=Rt(),G=T.useContext(zo),{navigator:k,basename:q}=T.useContext(Mt),P=G!=null&&Dy(N)&&g===!0,K=k.encodeLocation?k.encodeLocation(N).pathname:N.pathname,ae=U.pathname,V=G&&G.navigation&&G.navigation.location?G.navigation.location.pathname:null;u||(ae=ae.toLowerCase(),V=V?V.toLowerCase():null,K=K.toLowerCase()),V&&q&&(V=ra(V,q)||V);const ve=K!=="/"&&K.endsWith("/")?K.length-1:K.length;let oe=ae===K||!f&&ae.startsWith(K)&&ae.charAt(ve)==="/",re=V!=null&&(V===K||!f&&V.startsWith(K)&&V.charAt(K.length)==="/"),ue={isActive:oe,isPending:re,isTransitioning:P},Ce=oe?r:void 0,Ee;typeof c=="function"?Ee=c(ue):Ee=[c,oe?"active":null,re?"pending":null,P?"transitioning":null].filter(Boolean).join(" ");let Ae=typeof d=="function"?d(ue):d;return T.createElement(La,Ne(ee({},p),{"aria-current":Ce,className:Ee,ref:x,style:Ae,to:v,viewTransition:g}),typeof h=="function"?h(ue):h)});Sy.displayName="NavLink";var Ey=T.forwardRef((G,U)=>{var k=G,{discover:o="render",fetcherKey:r,navigate:u,reloadDocument:c,replace:f,state:d,method:v=To,action:g,onSubmit:h,relative:p,preventScrollReset:x,viewTransition:w,defaultShouldRevalidate:D}=k,N=ia(k,["discover","fetcherKey","navigate","reloadDocument","replace","state","method","action","onSubmit","relative","preventScrollReset","viewTransition","defaultShouldRevalidate"]);let{useTransitions:q}=T.useContext(Mt),P=My(),K=Ry(g,{relative:p}),ae=v.toLowerCase()==="get"?"get":"post",V=typeof g=="string"&&_o.test(g),ve=oe=>{if(h&&h(oe),oe.defaultPrevented)return;oe.preventDefault();let re=oe.nativeEvent.submitter,ue=(re==null?void 0:re.getAttribute("formmethod"))||v,Ce=()=>P(re||oe.currentTarget,{fetcherKey:r,method:ue,navigate:u,replace:f,state:d,relative:p,preventScrollReset:x,viewTransition:w,defaultShouldRevalidate:D});q&&u!==!1?T.startTransition(()=>Ce()):Ce()};return T.createElement("form",Ne(ee({ref:U,method:ae,action:K,onSubmit:c?h:ve},N),{"data-discover":!V&&o==="render"?"true":void 0}))});Ey.displayName="Form";function wy(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function qp(o){let r=T.useContext(Jl);return De(r,wy(o)),r}function Ty(o,{target:r,replace:u,mask:c,state:f,preventScrollReset:d,relative:v,viewTransition:g,defaultShouldRevalidate:h,useTransitions:p}={}){let x=C0(),w=Rt(),D=ai(o,{relative:v});return T.useCallback(N=>{if(ty(N,r)){N.preventDefault();let U=u!==void 0?u:Ql(w)===Ql(D),G=()=>x(o,{replace:U,mask:c,state:f,preventScrollReset:d,relative:v,viewTransition:g,defaultShouldRevalidate:h});p?T.startTransition(()=>G()):G()}},[w,x,D,u,c,f,r,o,d,v,g,h,p])}var Ay=0,jy=()=>`__${String(++Ay)}__`;function My(){let{router:o}=qp("useSubmit"),{basename:r}=T.useContext(Mt),u=X0(),c=o.fetch,f=o.navigate;return T.useCallback((g,...h)=>_t(this,[g,...h],function*(d,v={}){let{action:p,method:x,encType:w,formData:D,body:N}=ny(d,r);if(v.navigate===!1){let U=v.fetcherKey||jy();yield c(U,u,v.action||p,{defaultShouldRevalidate:v.defaultShouldRevalidate,preventScrollReset:v.preventScrollReset,formData:D,body:N,formMethod:v.method||x,formEncType:v.encType||w,flushSync:v.flushSync})}else yield f(v.action||p,{defaultShouldRevalidate:v.defaultShouldRevalidate,preventScrollReset:v.preventScrollReset,formData:D,body:N,formMethod:v.method||x,formEncType:v.encType||w,replace:v.replace,state:v.state,fromRouteId:u,flushSync:v.flushSync,viewTransition:v.viewTransition})}),[c,f,r,u])}function Ry(o,{relative:r}={}){let{basename:u}=T.useContext(Mt),c=T.useContext(Nt);De(c,"useFormAction must be used inside a RouteContext");let[f]=c.matches.slice(-1),d=ee({},ai(o||".",{relative:r})),v=Rt();if(o==null){d.search=v.search;let h=new URLSearchParams(d.search),p=h.getAll("index");if(p.some(w=>w==="")){h.delete("index"),p.filter(D=>D).forEach(D=>h.append("index",D));let w=h.toString();d.search=w?`?${w}`:""}}(!o||o===".")&&f.route.index&&(d.search=d.search?d.search.replace(/^\?/,"?index&"):"?index"),u!=="/"&&(d.pathname=d.pathname==="/"?u:Ht([u,d.pathname]));let g=Ql(d);return yp(g),g}function Dy(o,{relative:r}={}){let u=T.useContext(Op);De(u!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:c}=qp("useViewTransitionState"),f=ai(o,{relative:r});if(!u.isTransitioning)return!1;let d=ra(u.currentLocation.pathname,c)||u.currentLocation.pathname,v=ra(u.nextLocation.pathname,c)||u.nextLocation.pathname;return Oo(f.pathname,v)!=null||Oo(f.pathname,d)!=null}var Cy=pp();const Oy=al(Cy);var uc,tp;function _y(){if(tp)return uc;tp=1;var o=typeof Element!="undefined",r=typeof Map=="function",u=typeof Set=="function",c=typeof ArrayBuffer=="function"&&!!ArrayBuffer.isView;function f(d,v){if(d===v)return!0;if(d&&v&&typeof d=="object"&&typeof v=="object"){if(d.constructor!==v.constructor)return!1;var g,h,p;if(Array.isArray(d)){if(g=d.length,g!=v.length)return!1;for(h=g;h--!==0;)if(!f(d[h],v[h]))return!1;return!0}var x;if(r&&d instanceof Map&&v instanceof Map){if(d.size!==v.size)return!1;for(x=d.entries();!(h=x.next()).done;)if(!v.has(h.value[0]))return!1;for(x=d.entries();!(h=x.next()).done;)if(!f(h.value[1],v.get(h.value[0])))return!1;return!0}if(u&&d instanceof Set&&v instanceof Set){if(d.size!==v.size)return!1;for(x=d.entries();!(h=x.next()).done;)if(!v.has(h.value[0]))return!1;return!0}if(c&&ArrayBuffer.isView(d)&&ArrayBuffer.isView(v)){if(g=d.length,g!=v.length)return!1;for(h=g;h--!==0;)if(d[h]!==v[h])return!1;return!0}if(d.constructor===RegExp)return d.source===v.source&&d.flags===v.flags;if(d.valueOf!==Object.prototype.valueOf&&typeof d.valueOf=="function"&&typeof v.valueOf=="function")return d.valueOf()===v.valueOf();if(d.toString!==Object.prototype.toString&&typeof d.toString=="function"&&typeof v.toString=="function")return d.toString()===v.toString();if(p=Object.keys(d),g=p.length,g!==Object.keys(v).length)return!1;for(h=g;h--!==0;)if(!Object.prototype.hasOwnProperty.call(v,p[h]))return!1;if(o&&d instanceof Element)return!1;for(h=g;h--!==0;)if(!((p[h]==="_owner"||p[h]==="__v"||p[h]==="__o")&&d.$$typeof)&&!f(d[p[h]],v[p[h]]))return!1;return!0}return d!==d&&v!==v}return uc=function(v,g){try{return f(v,g)}catch(h){if((h.message||"").match(/stack|recursion/i))return console.warn("react-fast-compare cannot handle circular refs"),!1;throw h}},uc}var zy=_y();const Ly=al(zy);var cc,ap;function Hy(){if(ap)return cc;ap=1;var o=function(r,u,c,f,d,v,g,h){if(!r){var p;if(u===void 0)p=new Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");else{var x=[c,f,d,v,g,h],w=0;p=new Error(u.replace(/%s/g,function(){return x[w++]})),p.name="Invariant Violation"}throw p.framesToPop=1,p}};return cc=o,cc}var Ny=Hy();const lp=al(Ny);var sc,np;function By(){return np||(np=1,sc=function(r,u,c,f){var d=c?c.call(f,r,u):void 0;if(d!==void 0)return!!d;if(r===u)return!0;if(typeof r!="object"||!r||typeof u!="object"||!u)return!1;var v=Object.keys(r),g=Object.keys(u);if(v.length!==g.length)return!1;for(var h=Object.prototype.hasOwnProperty.bind(u),p=0;p<v.length;p++){var x=v[p];if(!h(x))return!1;var w=r[x],D=u[x];if(d=c?c.call(f,w,D,x):void 0,d===!1||d===void 0&&w!==D)return!1}return!0}),sc}var Uy=By();const qy=al(Uy);var kp=(o=>(o.BASE="base",o.BODY="body",o.HEAD="head",o.HTML="html",o.LINK="link",o.META="meta",o.NOSCRIPT="noscript",o.SCRIPT="script",o.STYLE="style",o.TITLE="title",o.FRAGMENT="Symbol(react.fragment)",o))(kp||{}),fc={link:{rel:["amphtml","canonical","alternate"]},script:{type:["application/ld+json"]},meta:{charset:"",name:["generator","robots","description"],property:["og:type","og:title","og:url","og:image","og:image:alt","og:description","twitter:url","twitter:title","twitter:description","twitter:image","twitter:image:alt","twitter:card","twitter:site"]}},ip=Object.values(kp),Uc={accesskey:"accessKey",charset:"charSet",class:"className",contenteditable:"contentEditable",contextmenu:"contextMenu","http-equiv":"httpEquiv",itemprop:"itemProp",tabindex:"tabIndex"},ky=Object.entries(Uc).reduce((o,[r,u])=>(o[u]=r,o),{}),Lt="data-rh",Vl={DEFAULT_TITLE:"defaultTitle",DEFER:"defer",ENCODE_SPECIAL_CHARACTERS:"encodeSpecialCharacters",ON_CHANGE_CLIENT_STATE:"onChangeClientState",TITLE_TEMPLATE:"titleTemplate",PRIORITIZE_SEO_TAGS:"prioritizeSeoTags"},Xl=(o,r)=>{for(let u=o.length-1;u>=0;u-=1){const c=o[u];if(Object.prototype.hasOwnProperty.call(c,r))return c[r]}return null},Gy=o=>{let r=Xl(o,"title");const u=Xl(o,Vl.TITLE_TEMPLATE);if(Array.isArray(r)&&(r=r.join("")),u&&r)return u.replace(/%s/g,()=>r);const c=Xl(o,Vl.DEFAULT_TITLE);return r||c||void 0},Yy=o=>Xl(o,Vl.ON_CHANGE_CLIENT_STATE)||(()=>{}),dc=(o,r)=>r.filter(u=>typeof u[o]!="undefined").map(u=>u[o]).reduce((u,c)=>ee(ee({},u),c),{}),Vy=(o,r)=>r.filter(u=>typeof u.base!="undefined").map(u=>u.base).reverse().reduce((u,c)=>{if(!u.length){const f=Object.keys(c);for(let d=0;d<f.length;d+=1){const g=f[d].toLowerCase();if(o.indexOf(g)!==-1&&c[g])return u.concat(c)}}return u},[]),Xy=o=>console&&typeof console.warn=="function"&&console.warn(o),$n=(o,r,u)=>{const c={};return u.filter(f=>Array.isArray(f[o])?!0:(typeof f[o]!="undefined"&&Xy(`Helmet: ${o} should be of type "Array". Instead found type "${typeof f[o]}"`),!1)).map(f=>f[o]).reverse().reduce((f,d)=>{const v={};d.filter(h=>{let p;const x=Object.keys(h);for(let D=0;D<x.length;D+=1){const N=x[D],U=N.toLowerCase();r.indexOf(U)!==-1&&!(p==="rel"&&h[p].toLowerCase()==="canonical")&&!(U==="rel"&&h[U].toLowerCase()==="stylesheet")&&(p=U),r.indexOf(N)!==-1&&(N==="innerHTML"||N==="cssText"||N==="itemprop")&&(p=N)}if(!p||!h[p])return!1;const w=h[p].toLowerCase();return c[p]||(c[p]={}),v[p]||(v[p]={}),c[p][w]?!1:(v[p][w]=!0,!0)}).reverse().forEach(h=>f.push(h));const g=Object.keys(v);for(let h=0;h<g.length;h+=1){const p=g[h],x=ee(ee({},c[p]),v[p]);c[p]=x}return f},[]).reverse()},Qy=(o,r)=>{if(Array.isArray(o)&&o.length){for(let u=0;u<o.length;u+=1)if(o[u][r])return!0}return!1},Zy=o=>({baseTag:Vy(["href"],o),bodyAttributes:dc("bodyAttributes",o),defer:Xl(o,Vl.DEFER),encode:Xl(o,Vl.ENCODE_SPECIAL_CHARACTERS),htmlAttributes:dc("htmlAttributes",o),linkTags:$n("link",["rel","href"],o),metaTags:$n("meta",["name","charset","http-equiv","property","itemprop"],o),noscriptTags:$n("noscript",["innerHTML"],o),onChangeClientState:Yy(o),scriptTags:$n("script",["src","innerHTML"],o),styleTags:$n("style",["cssText"],o),title:Gy(o),titleAttributes:dc("titleAttributes",o),prioritizeSeoTags:Qy(o,Vl.PRIORITIZE_SEO_TAGS)}),Gp=o=>Array.isArray(o)?o.join(""):o,Ky=(o,r)=>{const u=Object.keys(o);for(let c=0;c<u.length;c+=1)if(r[u[c]]&&r[u[c]].includes(o[u[c]]))return!0;return!1},mc=(o,r)=>Array.isArray(o)?o.reduce((u,c)=>(Ky(c,r)?u.priority.push(c):u.default.push(c),u),{priority:[],default:[]}):{default:o,priority:[]},op=(o,r)=>Ne(ee({},o),{[r]:void 0}),Jy=["noscript","script","style"],wc=(o,r=!0)=>r===!1?String(o):String(o).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"),Yp=o=>Object.keys(o).reduce((r,u)=>{const c=typeof o[u]!="undefined"?`${u}="${o[u]}"`:`${u}`;return r?`${r} ${c}`:c},""),Wy=(o,r,u,c)=>{const f=Yp(u),d=Gp(r);return f?`<${o} ${Lt}="true" ${f}>${wc(d,c)}</${o}>`:`<${o} ${Lt}="true">${wc(d,c)}</${o}>`},$y=(o,r,u=!0)=>r.reduce((c,f)=>{const d=f,v=Object.keys(d).filter(p=>!(p==="innerHTML"||p==="cssText")).reduce((p,x)=>{const w=typeof d[x]=="undefined"?x:`${x}="${wc(d[x],u)}"`;return p?`${p} ${w}`:w},""),g=d.innerHTML||d.cssText||"",h=Jy.indexOf(o)===-1;return`${c}<${o} ${Lt}="true" ${v}${h?"/>":`>${g}</${o}>`}`},""),Vp=(o,r={})=>Object.keys(o).reduce((u,c)=>{const f=Uc[c];return u[f||c]=o[c],u},r),Py=(o,r,u)=>{const c={key:r,[Lt]:!0},f=Vp(u,c);return[zt.createElement("title",f,r)]},jo=(o,r)=>r.map((u,c)=>{const f={key:c,[Lt]:!0};return Object.keys(u).forEach(d=>{const g=Uc[d]||d;if(g==="innerHTML"||g==="cssText"){const h=u.innerHTML||u.cssText;f.dangerouslySetInnerHTML={__html:h}}else f[g]=u[d]}),zt.createElement(o,f)}),jt=(o,r,u=!0)=>{switch(o){case"title":return{toComponent:()=>Py(o,r.title,r.titleAttributes),toString:()=>Wy(o,r.title,r.titleAttributes,u)};case"bodyAttributes":case"htmlAttributes":return{toComponent:()=>Vp(r),toString:()=>Yp(r)};default:return{toComponent:()=>jo(o,r),toString:()=>$y(o,r,u)}}},Fy=({metaTags:o,linkTags:r,scriptTags:u,encode:c})=>{const f=mc(o,fc.meta),d=mc(r,fc.link),v=mc(u,fc.script);return{priorityMethods:{toComponent:()=>[...jo("meta",f.priority),...jo("link",d.priority),...jo("script",v.priority)],toString:()=>`${jt("meta",f.priority,c)} ${jt("link",d.priority,c)} ${jt("script",v.priority,c)}`},metaTags:f.default,linkTags:d.default,scriptTags:v.default}},Iy=o=>{const{baseTag:r,bodyAttributes:u,encode:c=!0,htmlAttributes:f,noscriptTags:d,styleTags:v,title:g="",titleAttributes:h,prioritizeSeoTags:p}=o;let{linkTags:x,metaTags:w,scriptTags:D}=o,N={toComponent:()=>{},toString:()=>""};return p&&({priorityMethods:N,linkTags:x,metaTags:w,scriptTags:D}=Fy(o)),{priority:N,base:jt("base",r,c),bodyAttributes:jt("bodyAttributes",u,c),htmlAttributes:jt("htmlAttributes",f,c),link:jt("link",x,c),meta:jt("meta",w,c),noscript:jt("noscript",d,c),script:jt("script",D,c),style:jt("style",v,c),title:jt("title",{title:g,titleAttributes:h},c)}},Tc=Iy,Eo=[],Xp=!!(typeof window!="undefined"&&window.document&&window.document.createElement),Ac=class{constructor(o,r){oa(this,"instances",[]);oa(this,"canUseDOM",Xp);oa(this,"context");oa(this,"value",{setHelmet:o=>{this.context.helmet=o},helmetInstances:{get:()=>this.canUseDOM?Eo:this.instances,add:o=>{(this.canUseDOM?Eo:this.instances).push(o)},remove:o=>{const r=(this.canUseDOM?Eo:this.instances).indexOf(o);(this.canUseDOM?Eo:this.instances).splice(r,1)}}});this.context=o,this.canUseDOM=r||!1,r||(o.helmet=Tc({baseTag:[],bodyAttributes:{},htmlAttributes:{},linkTags:[],metaTags:[],noscriptTags:[],scriptTags:[],styleTags:[],title:"",titleAttributes:{}}))}},eb={},Qp=zt.createContext(eb),tl,Zp=(tl=class extends T.Component{constructor(u){super(u);oa(this,"helmetData");this.helmetData=new Ac(this.props.context||{},tl.canUseDOM)}render(){return zt.createElement(Qp.Provider,{value:this.helmetData.value},this.props.children)}},oa(tl,"canUseDOM",Xp),tl),Yl=(o,r)=>{const u=document.head||document.querySelector("head"),c=u.querySelectorAll(`${o}[${Lt}]`),f=[].slice.call(c),d=[];let v;return r&&r.length&&r.forEach(g=>{const h=document.createElement(o);for(const p in g)if(Object.prototype.hasOwnProperty.call(g,p))if(p==="innerHTML")h.innerHTML=g.innerHTML;else if(p==="cssText")h.styleSheet?h.styleSheet.cssText=g.cssText:h.appendChild(document.createTextNode(g.cssText));else{const x=p,w=typeof g[x]=="undefined"?"":g[x];h.setAttribute(p,w)}h.setAttribute(Lt,"true"),f.some((p,x)=>(v=x,h.isEqualNode(p)))?f.splice(v,1):d.push(h)}),f.forEach(g=>{var h;return(h=g.parentNode)==null?void 0:h.removeChild(g)}),d.forEach(g=>u.appendChild(g)),{oldTags:f,newTags:d}},jc=(o,r)=>{const u=document.getElementsByTagName(o)[0];if(!u)return;const c=u.getAttribute(Lt),f=c?c.split(","):[],d=[...f],v=Object.keys(r);for(const g of v){const h=r[g]||"";u.getAttribute(g)!==h&&u.setAttribute(g,h),f.indexOf(g)===-1&&f.push(g);const p=d.indexOf(g);p!==-1&&d.splice(p,1)}for(let g=d.length-1;g>=0;g-=1)u.removeAttribute(d[g]);f.length===d.length?u.removeAttribute(Lt):u.getAttribute(Lt)!==v.join(",")&&u.setAttribute(Lt,v.join(","))},tb=(o,r)=>{typeof o!="undefined"&&document.title!==o&&(document.title=Gp(o)),jc("title",r)},rp=(o,r)=>{const{baseTag:u,bodyAttributes:c,htmlAttributes:f,linkTags:d,metaTags:v,noscriptTags:g,onChangeClientState:h,scriptTags:p,styleTags:x,title:w,titleAttributes:D}=o;jc("body",c),jc("html",f),tb(w,D);const N={baseTag:Yl("base",u),linkTags:Yl("link",d),metaTags:Yl("meta",v),noscriptTags:Yl("noscript",g),scriptTags:Yl("script",p),styleTags:Yl("style",x)},U={},G={};Object.keys(N).forEach(k=>{const{newTags:q,oldTags:P}=N[k];q.length&&(U[k]=q),P.length&&(G[k]=N[k].oldTags)}),r&&r(),h(o,U,G)},Pn=null,ab=o=>{Pn&&cancelAnimationFrame(Pn),o.defer?Pn=requestAnimationFrame(()=>{rp(o,()=>{Pn=null})}):(rp(o),Pn=null)},lb=ab,up=class extends T.Component{constructor(){super(...arguments);oa(this,"rendered",!1)}shouldComponentUpdate(r){return!qy(r,this.props)}componentDidUpdate(){this.emitChange()}componentWillUnmount(){const{helmetInstances:r}=this.props.context;r.remove(this),this.emitChange()}emitChange(){const{helmetInstances:r,setHelmet:u}=this.props.context;let c=null;const f=Zy(r.get().map(d=>{const v=ee({},d.props);return delete v.context,v}));Zp.canUseDOM?lb(f):Tc&&(c=Tc(f)),u(c)}init(){if(this.rendered)return;this.rendered=!0;const{helmetInstances:r}=this.props.context;r.add(this),this.emitChange()}render(){return this.init(),null}},yc,li=(yc=class extends T.Component{shouldComponentUpdate(o){return!Ly(op(this.props,"helmetData"),op(o,"helmetData"))}mapNestedChildrenToProps(o,r){if(!r)return null;switch(o.type){case"script":case"noscript":return{innerHTML:r};case"style":return{cssText:r};default:throw new Error(`<${o.type} /> elements are self-closing and can not contain children. Refer to our API for more information.`)}}flattenArrayTypeChildren(o,r,u,c){return Ne(ee({},r),{[o.type]:[...r[o.type]||[],ee(ee({},u),this.mapNestedChildrenToProps(o,c))]})}mapObjectTypeChildren(o,r,u,c){switch(o.type){case"title":return Ne(ee({},r),{[o.type]:c,titleAttributes:ee({},u)});case"body":return Ne(ee({},r),{bodyAttributes:ee({},u)});case"html":return Ne(ee({},r),{htmlAttributes:ee({},u)});default:return Ne(ee({},r),{[o.type]:ee({},u)})}}mapArrayTypeChildrenToProps(o,r){let u=ee({},r);return Object.keys(o).forEach(c=>{u=Ne(ee({},u),{[c]:o[c]})}),u}warnOnInvalidChildren(o,r){return lp(ip.some(u=>o.type===u),typeof o.type=="function"?"You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information.":`Only elements types ${ip.join(", ")} are allowed. Helmet does not support rendering <${o.type}> elements. Refer to our API for more information.`),lp(!r||typeof r=="string"||Array.isArray(r)&&!r.some(u=>typeof u!="string"),`Helmet expects a string as a child of <${o.type}>. Did you forget to wrap your children in braces? ( <${o.type}>{\`\`}</${o.type}> ) Refer to our API for more information.`),!0}mapChildrenToProps(o,r){let u={};return zt.Children.forEach(o,c=>{if(!c||!c.props)return;const h=c.props,{children:f}=h,d=ia(h,["children"]),v=Object.keys(d).reduce((p,x)=>(p[ky[x]||x]=d[x],p),{});let{type:g}=c;switch(typeof g=="symbol"?g=g.toString():this.warnOnInvalidChildren(c,f),g){case"Symbol(react.fragment)":r=this.mapChildrenToProps(f,r);break;case"link":case"meta":case"noscript":case"script":case"style":u=this.flattenArrayTypeChildren(c,u,v,f);break;default:r=this.mapObjectTypeChildren(c,r,v,f);break}}),this.mapArrayTypeChildrenToProps(u,r)}render(){const f=this.props,{children:o}=f,r=ia(f,["children"]);let u=ee({},r),{helmetData:c}=r;if(o&&(u=this.mapChildrenToProps(o,u)),c&&!(c instanceof Ac)){const d=c;c=new Ac(d.context,!0),delete u.helmetData}return c?zt.createElement(up,Ne(ee({},u),{context:c.value})):zt.createElement(Qp.Consumer,null,d=>zt.createElement(up,Ne(ee({},u),{context:d})))}},oa(yc,"defaultProps",{defer:!0,encodeSpecialCharacters:!0,prioritizeSeoTags:!1}),yc);const Kp={html:`<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="CineVision Studios - Empresa líder en producción audiovisual. Ofrecemos servicios de video, fotografía y postproducción profesional.">
    <meta name="keywords" content="producción audiovisual, videografía, fotografía profesional, postproducción, cine, video corporativo">
    <meta name="author" content="CineVision Studios">
    <meta property="og:title" content="CineVision Studios - Producción Audiovisual Profesional">
    <meta property="og:description" content="Tu visión, nuestra pasión. Producción audiovisual profesional para contar tu historia.">
    <meta property="og:image" content="/demos/cinevision/preview.webp">
    <meta property="og:url" content="https://cinevision.com">
    <meta property="og:type" content="website">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="canonical" href="https://cinevision.com">
    <title>CineVision Studios - Producción Audiovisual Profesional</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>
    <header class="hero" role="banner">
        <nav role="navigation" aria-label="Navegación principal">
            <div class="logo" role="img" aria-label="Logo de CineVision">CineVision</div>
            <button class="menu-toggle" aria-label="Menú" aria-expanded="false" aria-controls="nav-links">
                <i class="fas fa-bars" aria-hidden="true"></i>
            </button>
            <ul class="nav-links" id="nav-links">
                <li><a href="#servicios" aria-label="Ir a la sección de servicios">Servicios</a></li>
                <li><a href="#portfolio" aria-label="Ir a la sección de portfolio">Portfolio</a></li>
                <li><a href="#contacto" aria-label="Ir a la sección de contacto">Contacto</a></li>
            </ul>
        </nav>
        <div class="hero-content" role="main">
            <h1>Tu visión, nuestra pasión</h1>
            <p>Producción audiovisual profesional para contar tu historia</p>
            <a href="#contacto" class="cta-button" aria-label="Contactar para hablar de tu proyecto">Hablemos de tu proyecto</a>
        </div>
    </header>

    <section id="servicios" class="services" aria-labelledby="servicios-titulo">
        <h2 id="servicios-titulo">Nuestros Servicios</h2>
        <div class="services-grid">
            <article class="service-card" aria-labelledby="servicio-video">
                <div class="service-icon" aria-hidden="true">
                    <i class="fas fa-film"></i>
                </div>
                <h3 id="servicio-video">Producción de Video</h3>
                <p>Desde spots publicitarios hasta documentales corporativos</p>
            </article>
            <article class="service-card" aria-labelledby="servicio-foto">
                <div class="service-icon" aria-hidden="true">
                    <i class="fas fa-camera"></i>
                </div>
                <h3 id="servicio-foto">Fotografía Profesional</h3>
                <p>Sesiones fotográficas para eventos y productos</p>
            </article>
            <article class="service-card" aria-labelledby="servicio-post">
                <div class="service-icon" aria-hidden="true">
                    <i class="fas fa-edit"></i>
                </div>
                <h3 id="servicio-post">Postproducción</h3>
                <p>Edición, colorización y efectos visuales</p>
            </article>
        </div>
    </section>

    <section id="portfolio" class="portfolio" aria-labelledby="portfolio-titulo">
        <h2 id="portfolio-titulo">Nuestro Portfolio</h2>
        <div class="portfolio-grid">
            <article class="portfolio-item" aria-labelledby="proyecto-1">
                <img src="https://images.unsplash.com/photo-1493804714600-6edb1cd93080?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Proyecto de video corporativo" loading="lazy">
                <div class="overlay">
                    <h3 id="proyecto-1">Video Corporativo</h3>
                    <p>Producción audiovisual para empresa tecnológica</p>
                    <a href="#" class="portfolio-link" aria-label="Ver más sobre el proyecto de video corporativo">Ver más</a>
                </div>
            </article>
            <article class="portfolio-item" aria-labelledby="proyecto-2">
                <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1638&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"" alt="Sesión fotográfica de producto" loading="lazy">
                <div class="overlay">
                    <h3 id="proyecto-2">Fotografía de Producto</h3>
                    <p>Sesión fotográfica para línea de cosméticos</p>
                    <a href="#" class="portfolio-link" aria-label="Ver más sobre el proyecto de fotografía de producto">Ver más</a>
                </div>
            </article>
            <article class="portfolio-item" aria-labelledby="proyecto-3">
                <img src="https://images.unsplash.com/photo-1631387019069-2ff599943f9a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Proyecto de postproducción" loading="lazy">
                <div class="overlay">
                    <h3 id="proyecto-3">Postproducción</h3>
                    <p>Edición y efectos visuales para cortometraje</p>
                    <a href="#" class="portfolio-link" aria-label="Ver más sobre el proyecto de postproducción">Ver más</a>
                </div>
            </article>
        </div>
    </section>

    <section id="contacto" class="contact" aria-labelledby="contacto-titulo">
        <h2 id="contacto-titulo">Contacta con Nosotros</h2>
        <form class="contact-form" aria-label="Formulario de contacto">
            <div class="form-group">
                <label for="nombre">Nombre</label>
                <input type="text" id="nombre" name="nombre" required aria-required="true">
            </div>
            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" required aria-required="true">
            </div>
            <div class="form-group">
                <label for="mensaje">Mensaje</label>
                <textarea id="mensaje" name="mensaje" required aria-required="true"></textarea>
            </div>
            <button type="submit" class="cta-button" aria-label="Enviar mensaje">Enviar Mensaje</button>
        </form>
    </section>

    <footer role="contentinfo">
        <div class="footer-content">
            <section class="footer-section" aria-labelledby="footer-empresa">
                <h3 id="footer-empresa">CineVision Studios</h3>
                <p>Tu socio en producción audiovisual</p>
            </section>
            <section class="footer-section" aria-labelledby="footer-contacto">
                <h3 id="footer-contacto">Contacto</h3>
                <address>
                    <p><a href="mailto:info@cinevision.com">info@cinevision.com</a></p>
                    <p><a href="tel:+34123456789">+34 123 456 789</a></p>
                </address>
            </section>
            <section class="footer-section" aria-labelledby="footer-redes">
                <h3 id="footer-redes">Síguenos</h3>
                <div class="social-links">
                    <a href="#" aria-label="Instagram de CineVision"><i class="fab fa-instagram" aria-hidden="true"></i></a>
                    <a href="#" aria-label="YouTube de CineVision"><i class="fab fa-youtube" aria-hidden="true"></i></a>
                    <a href="#" aria-label="Vimeo de CineVision"><i class="fab fa-vimeo-v" aria-hidden="true"></i></a>
                </div>
            </section>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2024 CineVision Studios. Todos los derechos reservados.</p>
        </div>
    </footer>
</body>
</html>`,css:`* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Arial', sans-serif;
}

:root {
    --primary-color: #a8d5ba;
    --secondary-color: #7cba9b;
    --accent-color: #5c8d7c;
    --text-color: #2c3e50;
    --light-bg: #f0f7f4;
    --white: #ffffff;
}

body {
    line-height: 1.6;
    color: var(--text-color);
    overflow-x: hidden;
}

/* Header & Navigation */
.hero {
    height: 100vh;
    background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
                url('https://images.unsplash.com/photo-1485846234645-a62644f84728?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80');
    background-size: cover;
    background-position: center;
    color: var(--white);
    position: relative;
}

nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem 5%;
    position: absolute;
    width: 100%;
    top: 0;
    z-index: 1000;
}

.logo {
    font-size: 2rem;
    font-weight: bold;
    color: var(--white);
}

.menu-toggle {
    display: none;
    background: none;
    border: none;
    color: var(--white);
    font-size: 1.5rem;
    cursor: pointer;
}

.nav-links {
    display: flex;
    list-style: none;
    gap: 2rem;
}

nav a {
    color: var(--white);
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s;
}

nav a:hover {
    color: var(--primary-color);
}

.hero-content {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    width: 80%;
    padding: 0 1rem;
}

.hero-content h1 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    margin-bottom: 1rem;
}

.hero-content p {
    font-size: clamp(1rem, 2vw, 1.2rem);
    margin-bottom: 2rem;
}

/* Buttons */
.cta-button {
    display: inline-block;
    padding: 1rem 2rem;
    background-color: var(--secondary-color);
    color: var(--white);
    text-decoration: none;
    border-radius: 5px;
    transition: all 0.3s ease;
    font-size: clamp(0.9rem, 1.5vw, 1rem);
}

.cta-button:hover {
    background-color: var(--accent-color);
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

/* Services Section */
.services {
    padding: clamp(3rem, 5vw, 5rem) 5%;
    background-color: var(--light-bg);
}

.services h2 {
    text-align: center;
    margin-bottom: 3rem;
    font-size: clamp(1.8rem, 3vw, 2.5rem);
    color: var(--accent-color);
}

.services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    max-width: 1200px;
    margin: 0 auto;
}

.service-card {
    background: var(--white);
    padding: 2rem;
    border-radius: 15px;
    text-align: center;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
}

.service-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 1;
}

.service-card:hover::before {
    opacity: 0.1;
}

.service-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
}

.service-icon {
    width: 80px;
    height: 80px;
    margin: 0 auto 1.5rem;
    background: var(--light-bg);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    position: relative;
    z-index: 2;
}

.service-card:hover .service-icon {
    transform: scale(1.1) rotate(5deg);
    background: var(--primary-color);
}

.service-icon i {
    font-size: clamp(2rem, 4vw, 3rem);
    color: var(--accent-color);
    transition: all 0.3s ease;
}

.service-card:hover .service-icon i {
    color: var(--white);
    transform: scale(1.1);
}

.service-card h3 {
    margin-bottom: 1rem;
    color: var(--accent-color);
    position: relative;
    z-index: 2;
}

.service-card p {
    color: var(--text-color);
    position: relative;
    z-index: 2;
}

/* Portfolio Section */
.portfolio {
    padding: clamp(3rem, 5vw, 5rem) 5%;
    background-color: var(--white);
}

.portfolio h2 {
    text-align: center;
    margin-bottom: 3rem;
    font-size: clamp(1.8rem, 3vw, 2.5rem);
    color: var(--accent-color);
}

.portfolio-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
    max-width: 1200px;
    margin: 0 auto;
}

.portfolio-item {
    position: relative;
    overflow: hidden;
    border-radius: 15px;
    aspect-ratio: 4/3;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
}

.portfolio-item:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2);
}

.portfolio-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
}

.portfolio-item:hover img {
    transform: scale(1.1);
}

.overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
    padding: 2rem 1.5rem;
    color: var(--white);
    transform: translateY(100%);
    transition: transform 0.3s ease;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.portfolio-item:hover .overlay {
    transform: translateY(0);
}

.overlay h3 {
    font-size: 1.5rem;
}

.overlay p {
    font-size: 0.9rem;
    opacity: 0.9;
}

.portfolio-link {
    display: inline-block;
    padding: 0.5rem 1rem;
    background: var(--primary-color);
    color: var(--white);
    text-decoration: none;
    border-radius: 5px;
    transition: all 0.3s ease;
    align-self: flex-start;
}

.portfolio-link:hover {
    background: var(--secondary-color);
    transform: translateX(5px);
}

/* Contact Section */
.contact {
    padding: clamp(3rem, 5vw, 5rem) 5%;
    background-color: var(--light-bg);
}

.contact h2 {
    text-align: center;
    margin-bottom: 3rem;
    font-size: clamp(1.8rem, 3vw, 2.5rem);
    color: var(--accent-color);
}

.contact-form {
    max-width: 600px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 0 1rem;
}

.contact-form input,
.contact-form textarea {
    padding: 1rem;
    border: 2px solid var(--primary-color);
    border-radius: 5px;
    font-size: 1rem;
    width: 100%;
    transition: all 0.3s ease;
}

.contact-form input:focus,
.contact-form textarea:focus {
    outline: none;
    border-color: var(--accent-color);
    box-shadow: 0 0 0 3px rgba(92, 141, 124, 0.1);
}

.contact-form textarea {
    height: 150px;
    resize: vertical;
}

/* Footer */
footer {
    background-color: var(--accent-color);
    color: var(--white);
    padding: clamp(2rem, 3vw, 3rem) 5% 1rem;
}

.footer-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 2rem;
    max-width: 1200px;
    margin: 0 auto 2rem;
}

.footer-section h3 {
    margin-bottom: 1rem;
    font-size: clamp(1.2rem, 2vw, 1.5rem);
}

.social-links {
    display: flex;
    gap: 1rem;
}

.social-links a {
    color: var(--white);
    font-size: clamp(1.2rem, 2vw, 1.5rem);
    transition: all 0.3s ease;
}

.social-links a:hover {
    color: var(--primary-color);
    transform: translateY(-3px);
}

.footer-bottom {
    text-align: center;
    padding-top: 2rem;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    font-size: clamp(0.8rem, 1.5vw, 1rem);
}

/* Responsive Design */
@media (max-width: 1024px) {
    .services-grid,
    .portfolio-grid {
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    }
}

@media (max-width: 768px) {
    .menu-toggle {
        display: block;
    }

    .nav-links {
        position: fixed;
        top: 0;
        right: -100%;
        width: 70%;
        height: 100vh;
        background: rgba(0, 0, 0, 0.9);
        flex-direction: column;
        align-items: center;
        justify-content: center;
        transition: right 0.3s ease;
    }

    .nav-links.active {
        right: 0;
    }

    .hero-content {
        width: 90%;
    }

    .services-grid,
    .portfolio-grid {
        grid-template-columns: 1fr;
    }

    .footer-content {
        grid-template-columns: 1fr;
        text-align: center;
    }

    .social-links {
        justify-content: center;
    }
}

@media (max-width: 480px) {
    nav {
        padding: 1rem 5%;
    }

    .logo {
        font-size: 1.5rem;
    }

    .hero-content {
        width: 95%;
    }

    .service-card {
        padding: 1.5rem;
    }

    .contact-form {
        padding: 0;
    }
}`,js:`// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form submission handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Gracias por tu mensaje. Nos pondremos en contacto contigo pronto.');
        this.reset();
    });
}

// Add animation to service cards on scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s, transform 0.5s';
    observer.observe(card);
});

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}`},nb=Object.freeze(Object.defineProperty({__proto__:null,cinevisionDemo:Kp},Symbol.toStringTag,{value:"Module"})),Jp={html:`
<!DOCTYPE html>
<html lang="es">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>Cuadrícula Infinita</title>
    </head>
    <body>
        <header class="site-header">
            <h1 class="site-title">CREALAB</h1>
        </header>
        
        <div id="viewport">
            <div id="world"></div>
        </div>

    <nav class="bottom-menu">
        <a href="#about">ABOUT</a>
        <a href="#contacto">CONTACTO</a>
    </nav>

    <!-- Mensaje de bienvenida -->
    <div id="welcome-message" class="welcome-overlay">
        <div class="welcome-content">
            <div class="drag-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>
                </svg>
            </div>
            <p class="welcome-text">¡Desplázate!</p>
        </div>
    </div>

    <!-- Modal de proyecto -->
    <div id="project-modal" class="modal-overlay">
        <div class="project-card">
            <button class="close-btn">×</button>
            <div class="project-image">
                <img id="modal-image" src="" alt="" />
            </div>
            <div class="project-info">
                <div class="project-name" id="modal-name">Proyecto 1</div>
                <div class="project-details">
                    <div class="project-year" id="modal-year">Año: 2024</div>
                    <div class="project-description" id="modal-description">Descripción del proyecto aquí</div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal About -->
    <div id="about-modal" class="modal-overlay">
        <div class="about-card">
            <button class="close-btn">×</button>
            <div class="about-header">
                <h1 class="about-title">PROPULSA TU MARCA<br>HASTA EL INFINITO</h1>
            </div>
            <div class="about-content">
                <p class="about-description">
                    Somos una agencia de publicidad basada en Barcelona, especializados en fotografía de producto, 
                    branding digital y estrategias creativas que conectan marcas con sus audiencias de manera auténtica 
                    y memorable.
                </p>
            </div>
            <div class="about-projects">
                <div class="projects-grid" id="about-projects-grid">
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Contacto -->
    <div id="contact-modal" class="modal-overlay">
        <div class="contact-card">
            <button class="close-btn">×</button>
            <div class="contact-content">
                <div class="contact-info">
                    <div class="contact-item">
                        <span class="contact-value">hola@agencia.com</span>
                    </div>
                    <div class="contact-item">
                        <span class="contact-value">+34 123 456 789</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </body>
</html>`,css:`* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  html, body {
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  /* Header con título */
  .site-header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px 0;
    z-index: 8000;
    pointer-events: none;
  }

  .site-title {
    font-family: 'Arial', sans-serif;
    font-weight: 900;
    font-size: 2.5rem;
    color: #000000;
    margin: 0;
    letter-spacing: -1px;
  }
  #viewport {
    width: 100vw;
    height: 100vh;
    overflow: scroll;
  }
  #world {
    /* 3×3 bloques, cada uno del tamaño del viewport */
    width: 300vw;
    height: 300vh;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 10px;
    background: white;
  }
  .grid {
    /* Cada bloque es un grid 3×3 que ocupa todo el viewport */
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 10px;           /* aquí el gap que quieras */
    width: 100vw;
    height: 100vh;
    overflow: visible;
  }
  .item {
    position: relative;
    overflow: hidden;
    background: #222;
    display: block;
    width: 100%;
    height: 100%;
    border: 0px;
    user-select: none;              /* Previene selección de texto */
    -webkit-user-select: none;      /* Safari */
    -moz-user-select: none;         /* Firefox */
    -ms-user-select: none;          /* IE/Edge */

    transition: transform 0.2s ease;
    transform-origin: center center;
  }
  .item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    user-select: none;              /* Previene selección de imagen */
    -webkit-user-select: none;      /* Safari */
    -moz-user-select: none;         /* Firefox */
    -ms-user-select: none;          /* IE/Edge */
    pointer-events: none;           /* Previene drag nativo de imagen */
    -webkit-user-drag: none;        /* Previene drag en Safari */
    -khtml-user-drag: none;         /* Previene drag en Konqueror */
    -moz-user-drag: none;           /* Previene drag en Firefox */
    -o-user-drag: none;             /* Previene drag en Opera */
    user-drag: none;                /* Previene drag estándar */
  }

#viewport {
    overflow: scroll;
    scrollbar-width: none;            /* Firefox */
    -ms-overflow-style: none;         /* IE 10+ */
    cursor: grab;
  }
  #viewport::-webkit-scrollbar {
    display: none;                    /* Chrome, Safari, Opera */
  }
  
  /* Cursor en estado de arrastre */
  #viewport.grabbing {
    cursor: grabbing;
  }
  /* Forzar grabbing en todo el viewport mientras arrastramos */
#viewport.grabbing,
#viewport.grabbing * {
  cursor: grabbing !important;
}

/* Cuando el drag ya está activo, no dejamos clicar sobre .item */
#viewport.drag-active .item {
  pointer-events: none;
}

/* bottom-menu */
.bottom-menu {
    position: fixed;
    left: 50%;
    bottom: 20px;                   
    transform: translateX(-50%);
    display: flex;
    gap: 20px;                      /* separación entre botones */
    background: rgba(255, 255, 255, 0.4); /* blanco translúcido */
    backdrop-filter: blur(8px);    /* efecto vidrio */
    border-radius: 50px;            /* "pill" muy redondeado */
    padding: 10px 30px;             /* espacio interior */
    box-shadow: 0 8px 16px rgba(0,0,0,0.2);
    z-index: 9999;                  /* muy por encima de todo */
    pointer-events: auto;           /* asegurar que se pueda hacer click */
}



.bottom-menu a {
    color: #000;
    text-decoration: none;
    font-family: 'Arial', sans-serif;
    font-weight: 400;
    font-size: 1rem;
    padding: 8px 12px;
    border-radius: 30px;
    position: relative;
    z-index: 1;
  }

  /* Modal de proyecto */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10000;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
  }

  .modal-overlay.active {
    opacity: 1;
    visibility: visible;
  }

  .project-card {
    background: white;
    width: 400px;
    height: 500px;
    border-radius: 8px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    position: relative;
    overflow: hidden;
    transform: scale(0.7);
    transition: transform 0.3s ease;
  }

  .modal-overlay.active .project-card {
    transform: scale(1);
  }

  .close-btn {
    position: absolute;
    top: 15px;
    right: 15px;
    background: rgba(255, 255, 255, 0.9);
    border: none;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: normal;
    line-height: 1;
    cursor: pointer;
    z-index: 10001;
    color: #333;
    transition: all 0.2s ease;
    font-family: Arial, sans-serif;
  }

  .close-btn:hover {
    background: rgba(255, 255, 255, 1);
    transform: scale(1.1);
  }

  .project-image {
    width: 100%;
    height: 300px;
    position: relative;
    overflow: hidden;
  }

  .project-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .project-info {
    padding: 20px;
    height: 200px;
    background: white;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .project-name {
    font-family: 'Arial', sans-serif;
    font-weight: bold;
    font-size: 28px;
    color: #2a2a2a;
    margin-bottom: 20px;
  }

  .project-details {
    margin-top: auto;
  }

  .project-year {
    font-family: 'Arial', sans-serif;
    font-size: 14px;
    color: #666;
    margin-bottom: 8px;
  }

  .project-description {
    font-family: 'Arial', sans-serif;
    font-size: 14px;
    color: #333;
    line-height: 1.4;
  }

  /* Modal About */
  .about-card {
    background: #2a2a2a;
    width: 90vw;
    height: 90vh;
    max-width: 1200px;
    max-height: 800px;
    border-radius: 8px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
    position: relative;
    overflow: hidden;
    transform: scale(0.7);
    transition: transform 0.3s ease;
    display: flex;
    flex-direction: column;
  }

  .modal-overlay.active .about-card {
    transform: scale(1);
  }

  .about-header {
    height: 35%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px 40px 20px 40px;
  }

  .about-content {
    height: 25%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 60px 20px 60px;
  }

  .about-title {
    font-family: 'Arial', sans-serif;
    font-weight: 900;
    font-size: 4rem;
    color: white;
    text-align: center;
    line-height: 1.1;
    letter-spacing: -2px;
    margin: 0;
    text-transform: uppercase;
  }

  .about-description {
    font-family: 'Arial', sans-serif;
    font-size: 1.4rem;
    color: rgba(255, 255, 255, 0.9);
    text-align: center;
    line-height: 1.6;
    margin: 0;
    font-weight: 400;
    max-width: 800px;
  }

  .about-projects {
    height: 40%;
    padding: 0 40px 40px 40px;
    overflow: hidden;
  }

  .projects-grid {
    display: flex;
    gap: 15px;
    height: 100%;
    overflow-x: auto;
    overflow-y: hidden;
    align-items: center;
    padding-bottom: 10px;
  }

  .projects-grid::-webkit-scrollbar {
    height: 8px;
  }

  .projects-grid::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 4px;
  }

  .projects-grid::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3);
    border-radius: 4px;
  }

  .projects-grid::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.5);
  }

  .about-project-item {
    flex-shrink: 0;
    width: 200px;
    height: 120px;
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s ease;
    border: 2px solid transparent;
  }

  .about-project-item:hover {
    transform: scale(1.05);
    border-color: rgba(255, 255, 255, 0.3);
  }

  .about-project-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  /* Responsive para pantallas más pequeñas */
  @media (max-width: 768px) {
    .about-title {
      font-size: 2.2rem;
    }
    
    .about-description {
      font-size: 1rem;
    }
    
    .about-card {
      width: 95vw;
      height: 95vh;
    }
    
    .about-header {
      padding: 20px 20px 10px 20px;
    }
    
    .about-content {
      padding: 0 30px 15px 30px;
    }
    
    .about-projects {
      padding: 0 20px 20px 20px;
    }
    
    .about-project-item {
      width: 150px;
      height: 90px;
    }
  }

  /* Modal Contacto */
  .contact-card {
    background: #2a2a2a;
    width: 350px;
    max-width: 90vw;
    border-radius: 12px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
    position: relative;
    overflow: hidden;
    transform: scale(0.7);
    transition: transform 0.3s ease;
  }

  .modal-overlay.active .contact-card {
    transform: scale(1);
  }

  .contact-content {
    padding: 50px 25px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .contact-info {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
    width: 100%;
  }

  .contact-item {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .contact-label {
    font-family: 'Arial', sans-serif;
    font-weight: bold;
    font-size: 1rem;
    margin-bottom: 2px;
  }

  .contact-value {
    font-family: 'Arial', sans-serif;
    font-size: 1.1rem;
    color: white;
    font-weight: 400;
  }

  /* Mensaje de bienvenida */
  .welcome-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9998;
    pointer-events: none;
    opacity: 1;
    visibility: visible;
    transition: opacity 0.6s ease, visibility 0s linear 0.6s;
    background: rgba(0, 0, 0, 0.5);
  }

  .welcome-overlay.hidden {
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.6s ease, visibility 0s linear 0.6s;
  }

  .welcome-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 25px 35px;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-radius: 15px;
  }

  .drag-icon {
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .drag-icon svg {
    animation: dragAnimation 1s ease-in-out 1;
  }

  .welcome-text {
    font-family: 'Arial', sans-serif;
    font-size: 1.1rem;
    font-weight: bold;
    color: #ffffff;
    margin: 0;
  }

  @keyframes dragAnimation {
    0%, 100% {
      transform: scale(1) rotate(0deg);
    }
    25% {
      transform: scale(1.1) rotate(5deg);
    }
    75% {
      transform: scale(1.1) rotate(-5deg);
    }
  }

  /* Responsive para modal de contacto */
  @media (max-width: 768px) {
    .contact-card {
      width: 90vw;
      max-width: 350px;
      margin: 0 auto;
    }
    
    .contact-content {
      padding: 40px 20px;
    }
    
    .contact-info {
      gap: 18px;
    }
    
    .contact-value {
      font-size: 1rem;
    }
  }

  /* Responsive para el título */
  @media (max-width: 768px) {
    .site-header {
      padding: 15px 0;
    }
    
    .site-title {
      font-size: 2rem;
    }
  }

  @media (max-width: 480px) {
    .site-title {
      font-size: 1.5rem;
    }
  }

  /* Responsive para mensaje de bienvenida */
  @media (max-width: 768px) {
    .welcome-content {
      padding: 22px 30px;
      gap: 10px;
    }
    
    .drag-icon svg {
      width: 35px;
      height: 35px;
    }
    
    .welcome-text {
      font-size: 1rem;
    }
  }

  @media (max-width: 480px) {
    .welcome-content {
      padding: 20px 28px;
      gap: 8px;
    }
    
    .drag-icon svg {
      width: 32px;
      height: 32px;
    }
    
    .welcome-text {
      font-size: 0.95rem;
    }
  }
  `,js:`
const urls = [
    'https://images.unsplash.com/photo-1583306346437-f2143c0f11fc?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1611488006019-052712bfb2c7?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://plus.unsplash.com/premium_photo-1668046095310-37d901cf7e7e?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1662569147750-ef722928ce08?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1749621245916-910ef8a23e9a?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1420&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1711054824441-064a99073a0b?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
];

const projects = urls.map((url, i) => ({
    title: "Proyecto " + (i+1),
    imgSrc: url,
    url: '#',
    year: 2020 + i,
    description: "Descripción detallada del proyecto " + (i+1) + ". Este proyecto presenta una propuesta innovadora que combina creatividad y funcionalidad."
  }));
  
  // — Referencias al DOM —
  const viewport = document.getElementById('viewport');
  const world    = document.getElementById('world');
  
  // — Tamaños de bloque (viewport) —
  let blockW, blockH;
  
  // — Flags para drag vs click —
  let isMouseDown = false;
  let hasDragged  = false;
  let startX = 0, startY = 0;
  let scrollLeft = 0, scrollTop = 0;
  
  // — Crea un bloque 3×3 con los 9 items —
  function createGrid() {
    const grid = document.createElement('div');
    grid.className = 'grid';
  
    projects.forEach((proj, index) => {
      const a = document.createElement('Button');
      a.className = 'item';
      a.href = proj.url;
      a.dataset.projectIndex = index; // Para identificar el proyecto
  
            const img = document.createElement('img');
      img.dataset.src = proj.imgSrc;
      img.alt = proj.title;
      
      // Prevenir drag y selección en imágenes
      img.addEventListener('dragstart', (e) => e.preventDefault());
      img.addEventListener('selectstart', (e) => e.preventDefault());
      img.addEventListener('contextmenu', (e) => e.preventDefault());

      a.appendChild(img);
      grid.appendChild(a);
      
      // Agregar event listener para abrir modal
      a.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(proj);
      });
    });
  
    return grid;
  }
  
  // — Monta un mundo 3×3 de bloques —
  function buildWorld() {
    world.innerHTML = '';
    for (let i = 0; i < 9; i++) {
      world.appendChild(createGrid());
    }
  }
  
  // — Centra el scroll en el bloque central —
  function resetScroll() {
    blockW = viewport.clientWidth;
    blockH = viewport.clientHeight;
    viewport.scrollLeft = blockW;
    viewport.scrollTop  = blockH;
  }
  
  // — Auto-recenter al desplazar fuera de la copia central —
  function onScroll() {
    if (viewport.scrollLeft <  blockW * 0.5) viewport.scrollLeft += blockW;
    if (viewport.scrollLeft >  blockW * 1.5) viewport.scrollLeft -= blockW;
    if (viewport.scrollTop  <  blockH * 0.5) viewport.scrollTop  += blockH;
    if (viewport.scrollTop  >  blockH * 1.5) viewport.scrollTop  -= blockH;
  }
  
  // — Lazy-loading de imágenes con IntersectionObserver —
  function lazyLoad() {
    const imgs = document.querySelectorAll('img[data-src]');
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(ent => {
        if (ent.isIntersecting) {
          const img = ent.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          observer.unobserve(img);
        }
      });
    }, {
      root: viewport,
      rootMargin: '200px'
    });
  
    imgs.forEach(img => obs.observe(img));
  }
  
  // — Manejo del mensaje de bienvenida —
  let welcomeHidden = false;
  
  function hideWelcomeMessage() {
    if (!welcomeHidden) {
      const welcomeMsg = document.getElementById('welcome-message');
      if (welcomeMsg) {
        welcomeMsg.classList.add('hidden');
        welcomeHidden = true;
      }
    }
  }
  
  // Ocultar después de 1.8 segundos
  setTimeout(hideWelcomeMessage, 1500);
  
  // — Previene el scroll con rueda, dejando solo drag —
  viewport.addEventListener('wheel', e => e.preventDefault(), { passive: false });
  
  // — Drag-to-pan: inicia el drag —
  viewport.addEventListener('mousedown', e => {
    isMouseDown = true;
    hasDragged  = false;
    startX      = e.clientX;
    startY      = e.clientY;
    scrollLeft  = viewport.scrollLeft;
    scrollTop   = viewport.scrollTop;
    viewport.classList.add('grabbing');
    
    // Prevenir selección durante el drag
    e.preventDefault();
    document.body.style.userSelect = 'none';
  });
  
  // — Drag-to-pan: mientras mueves el ratón —
  viewport.addEventListener('mousemove', e => {
    if (!isMouseDown) return;
  
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
  
    // Si superamos 5px, consideramos que es un drag real
    if (!hasDragged && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) {
      hasDragged = true;
      viewport.classList.add('drag-active');
      hideWelcomeMessage(); // Ocultar mensaje al empezar a arrastrar
    }
  
    if (hasDragged) {
      viewport.scrollLeft = scrollLeft - dx;
      viewport.scrollTop  = scrollTop  - dy;
      onScroll();
    }
  });
  
  // — Termina el drag (mouseup o salir del área) —
  ['mouseup', 'mouseleave'].forEach(evt =>
    viewport.addEventListener(evt, () => {
      isMouseDown = false;
      viewport.classList.remove('grabbing', 'drag-active');
      
      // Restaurar selección
      document.body.style.userSelect = '';
    })
  );
  
  // — Previene la navegación si hubo drag —
  viewport.addEventListener('click', e => {
    if (hasDragged) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);
  


  // — Inicialización al cargar el DOM —
  function init() {
    buildWorld();
    resetScroll();
    lazyLoad();
  
    // El scroll nativo sigue activo para el recenter automático
    viewport.addEventListener('scroll', onScroll);
  
    // Recalcula y centra al cambiar tamaño de ventana
    window.addEventListener('resize', resetScroll);
  }
  
  document.addEventListener('DOMContentLoaded', init);

  // — Funciones del Modal de Proyecto —
  function openModal(project) {
    const modal = document.getElementById('project-modal');
    const modalImage = document.getElementById('modal-image');
    const modalName = document.getElementById('modal-name');
    const modalYear = document.getElementById('modal-year');
    const modalDescription = document.getElementById('modal-description');

    // Llenar el modal con los datos del proyecto
    modalImage.src = project.imgSrc;
    modalImage.alt = project.title;
    modalName.textContent = project.title;
    modalYear.textContent = "Año: " + project.year;
    modalDescription.textContent = project.description;

    // Mostrar el modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevenir scroll del fondo
  }

  function closeModal() {
    const modal = document.getElementById('project-modal');
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Restaurar scroll
  }

  // — Funciones del Modal About —
  function openAboutModal() {
    const modal = document.getElementById('about-modal');
    const projectsGrid = document.getElementById('about-projects-grid');
    
    // Limpiar el grid de proyectos
    projectsGrid.innerHTML = '';
    
    // Agregar todas las imágenes de los proyectos
    projects.forEach((project, index) => {
      const projectItem = document.createElement('div');
      projectItem.className = 'about-project-item';
      
      const img = document.createElement('img');
      img.src = project.imgSrc;
      img.alt = project.title;
      
      projectItem.appendChild(img);
      
      // Agregar event listener para abrir el modal del proyecto
      projectItem.addEventListener('click', () => {
        closeAboutModal();
        setTimeout(() => openModal(project), 300); // Pequeño delay para suavizar la transición
      });
      
      projectsGrid.appendChild(projectItem);
    });
    
    // Mostrar el modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeAboutModal() {
    const modal = document.getElementById('about-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // — Funciones del Modal de Contacto —
  function openContactModal() {
    const modal = document.getElementById('contact-modal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeContactModal() {
    const modal = document.getElementById('contact-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Event listeners para cerrar los modales
  document.addEventListener('DOMContentLoaded', () => {
    const projectModal = document.getElementById('project-modal');
    const aboutModal = document.getElementById('about-modal');
    const contactModal = document.getElementById('contact-modal');
    const closeBtns = document.querySelectorAll('.close-btn');

    // Cerrar con los botones X
    closeBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.target.closest('#project-modal')) {
          closeModal();
        } else if (e.target.closest('#about-modal')) {
          closeAboutModal();
        } else if (e.target.closest('#contact-modal')) {
          closeContactModal();
        }
      });
    });

    // Cerrar al hacer clic fuera del modal
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeModal();
      }
    });

    aboutModal.addEventListener('click', (e) => {
      if (e.target === aboutModal) {
        closeAboutModal();
      }
    });

    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) {
        closeContactModal();
      }
    });

    // Cerrar con la tecla Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (projectModal.classList.contains('active')) {
          closeModal();
        } else if (aboutModal.classList.contains('active')) {
          closeAboutModal();
        } else if (contactModal.classList.contains('active')) {
          closeContactModal();
        }
      }
    });

    // Conectar los botones del menú
    const aboutBtn = document.querySelector('a[href="#about"]');
    if (aboutBtn) {
      aboutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openAboutModal();
      });
    }

    const contactBtn = document.querySelector('a[href="#contacto"]');
    if (contactBtn) {
      contactBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openContactModal();
      });
    }
  });`},ib=Object.freeze(Object.defineProperty({__proto__:null,crealabDemo:Jp},Symbol.toStringTag,{value:"Module"})),Wp={html:`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Portfolio Demo</title>
</head>
<body>
    <div class="container">
        <!-- Menú superior (visible en móvil) -->
        <nav class="top-menu">
            <ul class="main-menu">
                <li>SILAS LUMEN</li>
                <li class="active" data-section="work">WORK</li>
                <li data-section="information">INFORMATION</li>
            </ul>
        </nav>

        <!-- Menú izquierdo (visible en desktop) -->
        <nav class="left-menu">
            <ul class="main-menu">
                <li>SILAS LUMEN</li>
                <li class="active" data-section="work">WORK</li>
                <li data-section="information">INFORMATION</li>
            </ul>

            <!-- Lista de trabajos -->
            <div class="work-list">
                <div class="work-item active" data-work="1">
                    <div class="work-header-info">
                        <h3>BANGKOK</h3>
                        <span class="year">2022</span>
                    </div>
                </div>
                <div class="work-item" data-work="2">
                    <div class="work-header-info">
                        <h3>AZORES</h3>
                        <span class="year">2023</span>
                    </div>
                </div>
                <div class="work-item" data-work="3">
                    <div class="work-header-info">
                        <h3>NORWAY</h3>
                        <span class="year">2024</span>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Contenido derecho -->
        <main class="right-content">
            <!-- Sección de trabajo -->
            <div class="section-content" id="work-section">
                <!-- Grid de proyectos (visible en móvil) -->
                <div class="mobile-projects-grid">
                    <div class="mobile-project" data-work="1">
                        <h3>BANGKOK</h3>
                        <span class="year">2022</span>
                        <img src="https://images.unsplash.com/photo-1737985589623-5f5a8ca121c1?q=80&w=2668&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Bangkok">
                    </div>
                    <div class="mobile-project" data-work="2">
                        <h3>AZORES</h3>
                        <span class="year">2023</span>
                        <img src="https://images.unsplash.com/photo-1715341762953-d56eccc07e45?q=80&w=2665&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Azores">
                    </div>
                    <div class="mobile-project" data-work="3">
                        <h3>NORWAY</h3>
                        <span class="year">2024</span>
                        <img src="https://images.unsplash.com/photo-1743341722429-7d93ffa5b1cd?q=80&w=1454&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Norway">
                    </div>
                </div>

                <!-- Detalles de proyectos -->
                <div class="project-details">
                    <div class="work-content" id="work-1">
                        <header class="work-header">
                            <div>
                                <h2>BANGKOK</h2>
                                <span class="image-counter">Image 1 of 3</span>
                            </div>
                            <button class="details-toggle desktop-only">DETAILS</button>
                        </header>

                        <div class="details-panel">
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo in nunc aliquam tincidunt. 
                            Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.</p>
                            <p>Location: Yaowarat-Bangkok, Thailand<br>
                            Year: 2022</p>
                        </div>

                        <div class="carousel">
                            <img src="https://images.unsplash.com/photo-1737985589623-5f5a8ca121c1?q=80&w=2668&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Bangkok Image 1" class="carousel-image">
                            <img src="https://images.unsplash.com/photo-1737958448097-344fecc3187b?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Bangkok Image 2" class="carousel-image hidden">
                            <img src="https://images.unsplash.com/photo-1737958108322-43b24ea9bc18?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Bangkok Image 3" class="carousel-image hidden">
                        </div>

                        <div class="project-navigation">
                            <span class="prev-project">PREV PROJECT</span>
                            <span class="next-project">NEXT PROJECT</span>
                        </div>
                    </div>

                    <div class="work-content hidden" id="work-2">
                        <header class="work-header">
                            <div>
                                <h2>AZORES</h2>
                                <span class="image-counter">Image 1 of 3</span>
                            </div>
                            <button class="details-toggle desktop-only">DETAILS</button>
                        </header>

                        <div class="details-panel">
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas euismod magna eu lectus ultrices, 
                            at varius nisi dignissim. Nullam vehicula nisi vitae lectus ultricies consectetur.</p>
                            <p>Location: Azores, Portugal<br>
                            Year: 2023</p>
                        </div>

                        <div class="carousel">
                            <img src="https://images.unsplash.com/photo-1715341762953-d56eccc07e45?q=80&w=2665&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Azores Image 1" class="carousel-image">
                            <img src="https://images.unsplash.com/photo-1715341762948-a3b3fdd9b352?q=80&w=2665&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Azores Image 2" class="carousel-image hidden">
                            <img src="https://images.unsplash.com/photo-1712059201904-45cce6a36060?q=80&w=2665&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Azores Image 3" class="carousel-image hidden">
                        </div>

                        <div class="project-navigation">
                            <span class="prev-project">PREV PROJECT</span>
                            <span class="next-project">NEXT PROJECT</span>
                        </div>
                    </div>

                    <div class="work-content hidden" id="work-3">
                        <header class="work-header">
                            <div>
                                <h2>NORWAY</h2>
                                <span class="image-counter">Image 1 of 3</span>
                            </div>
                            <button class="details-toggle desktop-only">DETAILS</button>
                        </header>

                        <div class="details-panel">
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas euismod magna eu lectus ultrices, 
                            at varius nisi dignissim. Nullam vehicula nisi vitae lectus ultricies consectetur.</p>
                            <p>Location: Tromsø, Norway<br>
                            Year: 2024</p>
                        </div>

                        <div class="carousel">
                            <img src="https://images.unsplash.com/photo-1743341722429-7d93ffa5b1cd?q=80&w=1454&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Norway Image 1" class="carousel-image">
                            <img src="https://images.unsplash.com/photo-1743341722729-637084048570?q=80&w=1454&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Norway Image 2" class="carousel-image hidden">
                            <img src="https://images.unsplash.com/photo-1743341720492-ebbf33a967b5?q=80&w=1454&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Norway Image 3" class="carousel-image hidden">
                        </div>

                        <div class="project-navigation">
                            <span class="prev-project">PREV PROJECT</span>
                            <span class="next-project">NEXT PROJECT</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Sección de información -->
            <div class="section-content hidden" id="information-section">
                <div class="information-content">
                    <img src="https://images.unsplash.com/photo-1620304910158-5c9fd396eb6f?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Information Image" class="information-image">
                    <div class="information-text">
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo in nunc aliquam tincidunt. 
                        Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.</p>
                        <p>Nullam vehicula nisi vitae lectus ultricies consectetur. Maecenas euismod magna eu lectus ultrices, 
                        at varius nisi dignissim.</p>
                    </div>
                </div>
            </div>
        </main>
    </div>
</body>
</html>`,css:`* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    background-color: #FFFFFF;
    color: #000000;
}

.container {
    display: flex;
    min-height: 100vh;
    position: relative;
    overflow-x: hidden;
}

/* Menú superior (móvil) */
.top-menu {
    display: none;
    width: 100%;
    padding: 10px;
    position: fixed;
    top: 0;
    left: 0;
    background: white;
    z-index: 1000;
    border-bottom: 1px solid #EEEEEE;
}

.top-menu .main-menu {
    display: flex;
    justify-content: space-between;
    list-style: none;
    margin: 0;
    padding: 0;
}

.top-menu .main-menu li {
    flex: 1;
    text-align: center;
    padding: 8px 5px;
    cursor: pointer;
    transition: background-color 0.3s ease;
    font-size: 12px;
}

.top-menu .main-menu li.active {
    background-color: #F16704;
    color: white;
    padding: 8px 2px;
}

/* Grid de proyectos móvil */
.mobile-projects-grid {
    display: none;
    width: 100%;
    padding: 20px;
    margin-top: 80px;
}

.mobile-project {
    position: relative;
    margin-bottom: 30px;
    cursor: pointer;
    background: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.mobile-project h3 {
    position: absolute;
    top: 20px;
    left: 20px;
    color: white;
    font-size: 16px;
    font-weight: normal;
    z-index: 2;
    margin: 0;
}

.mobile-project .year {
    position: absolute;
    top: 20px;
    right: 20px;
    color: white;
    font-size: 14px;
    z-index: 2;
}

.mobile-project img {
    width: 100%;
    height: 300px;
    object-fit: cover;
    display: block;
    transition: transform 0.3s ease;
}

.mobile-project:hover img {
    transform: scale(1.05);
}

/* Menú izquierdo (desktop) */
.left-menu {
    width: 300px;
    padding: 20px;
    border-right: 1px solid #EEEEEE;
}

.main-menu {
    list-style: none;
    margin-bottom: 40px;
}

.main-menu li {
    padding: 6px 10px;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.main-menu li.active {
    background-color: #F16704;
    color: white;
}

/* Lista de trabajos */
.work-list {
    margin-top: 40px;
}

.work-item {
    margin-bottom: 10px;
    cursor: pointer;
    padding: 6px 10px;
    transition: background-color 0.3s ease;
}

.work-header-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.work-item h3 {
    font-size: 14px;
    font-weight: normal;
    margin: 0;
}

.work-item .year {
    font-size: 12px;
    color: #666666;
}

.work-item.active {
    background-color: #F16704;
}

.work-item.active h3,
.work-item.active .year {
    color: white;
}

/* Contenido derecho */
.right-content {
    flex: 1;
    padding: 20px;
    position: relative;
}

.work-content {
    width: 100%;
}

.work-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 20px;
}

.work-header h2 {
    font-size: 16px;
    font-weight: normal;
    margin-bottom: 5px;
}

.image-counter {
    font-size: 12px;
    color: #666666;
    display: block;
}

.details-toggle {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 14px;
    color: #666666;
    transition: color 0.3s ease;
}

.details-toggle:hover {
    color: #F16704;
}

.details-panel {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
    margin-bottom: 20px;
    background-color: white;
    padding: 0 20px;
}

.details-panel.active {
    max-height: 500px;
    padding: 20px;
}

.details-panel p {
    margin-bottom: 15px;
    font-size: 14px;
    line-height: 1.5;
}

/* Carrusel */
.carousel {
    width: 100%;
    position: relative;
    cursor: pointer;
}

.carousel-image {
    width: 100%;
    height: auto;
    display: block;
    transition: opacity 0.3s ease;
}

/* Navegación entre proyectos */
.project-navigation {
    display: none;
    justify-content: space-between;
    padding: 20px 0;
    font-size: 14px;
}

.prev-project,
.next-project {
    cursor: pointer;
    color: #666666;
}

.hidden {
    display: none;
}

/* Sección de información */
.information-content {
    padding: 20px;
}

.information-image {
    width: 100%;
    height: auto;
    margin-bottom: 30px;
}

.information-text {
    max-width: 800px;
    margin: 0 auto;
}

.information-text p {
    margin-bottom: 20px;
    font-size: 16px;
    line-height: 1.6;
}

/* Detalles de proyectos */
.project-details {
    display: block;
}

/* Media Queries para móvil */
@media (max-width: 768px) {
    .container {
        flex-direction: column;
        height: 100vh;
        overflow: hidden;
    }

    .left-menu,
    .desktop-only {
        display: none;
    }

    .top-menu {
        display: block;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        z-index: 1000;
        padding: 10px;
    }

    .mobile-projects-grid {
        display: block;
        margin-top: 50px;
        padding: 20px;
        height: calc(100vh - 50px);
        overflow-y: auto;
    }

    .right-content {
        padding: 0;
        height: 100vh;
        overflow: hidden;
    }

    .project-details {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: white;
        z-index: 900;
        padding: 0;
        overflow-y: auto;
    }

    .work-content {
        padding-top: 50px;
    }

    .work-header {
        position: fixed;
        top: 50px;
        left: 0;
        width: 100%;
        padding: 10px 20px;
        background: white;
        margin: 0;
        border-bottom: 1px solid #EEEEEE;
        z-index: 950;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .work-header h2 {
        font-size: 14px;
        margin: 0;
        text-align: right;
    }

    .work-header .image-counter {
        display: none;
    }

    .work-header .details-toggle {
        font-size: 12px;
        padding: 5px 10px;
        display: block;
        text-align: left;
    }

    .carousel {
        margin-top: 90px;
        width: 100%;
        transition: transform 0.3s ease;
    }

    .details-panel {
        display: block;
        position: fixed;
        top: 90px;
        left: 0;
        width: 100%;
        padding: 0 20px;
        background: white;
        z-index: 950;
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.3s ease;
    }

    .details-panel.active {
        max-height: 500px;
        padding: 20px;
    }

    .details-panel.active + .carousel {
        transform: translateY(100%);
    }

    .project-navigation {
        display: flex;
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        padding: 20px;
        background: white;
        border-top: 1px solid #EEEEEE;
        z-index: 950;
    }

    .information-content {
        padding: 70px 20px 20px;
    }
}`,js:`// Manejo de secciones
document.querySelectorAll('.main-menu li[data-section]').forEach(item => {
    item.addEventListener('click', () => {
        // Actualizar estado activo en el menú
        document.querySelectorAll('.main-menu li').forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        // Mostrar la sección correspondiente
        const sectionId = item.dataset.section;
        document.querySelectorAll('.section-content').forEach(content => {
            content.classList.add('hidden');
        });
        document.getElementById(\`\${sectionId}-section\`).classList.remove('hidden');

        // Mostrar/ocultar la lista de trabajos
        const workList = document.querySelector('.work-list');
        if (sectionId === 'work') {
            workList.style.display = 'block';
        } else {
            workList.style.display = 'none';
        }
    });
});

// Manejo de trabajos
document.querySelectorAll('.work-item').forEach(item => {
    item.addEventListener('click', () => {
        // Actualizar estado activo en la lista
        document.querySelectorAll('.work-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        // Mostrar el contenido correspondiente
        const workId = item.dataset.work;
        document.querySelectorAll('.work-content').forEach(content => {
            content.classList.add('hidden');
        });
        document.getElementById(\`work-\${workId}\`).classList.remove('hidden');
    });
});

// Manejo de paneles de detalles
document.querySelectorAll('.details-toggle').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        const panel = e.target.closest('.work-content').querySelector('.details-panel');
        panel.classList.toggle('active');
    });
});

// Manejo de carruseles
document.querySelectorAll('.carousel').forEach(carousel => {
    let currentIndex = 0;
    const images = carousel.querySelectorAll('.carousel-image');
    const counter = carousel.parentElement.querySelector('.image-counter');

    const updateCounter = () => {
        counter.textContent = \`Image \${currentIndex + 1} of \${images.length}\`;
    };

    carousel.addEventListener('click', () => {
        images[currentIndex].classList.add('hidden');
        currentIndex = (currentIndex + 1) % images.length;
        images[currentIndex].classList.remove('hidden');
        updateCounter();
    });
});

// Navegación entre proyectos
document.querySelectorAll('.prev-project').forEach(prev => {
    prev.addEventListener('click', () => {
        const currentWork = document.querySelector('.work-content:not(.hidden)');
        const currentId = parseInt(currentWork.id.split('-')[1]);
        const prevId = currentId > 1 ? currentId - 1 : document.querySelectorAll('.work-content').length;
        
        currentWork.classList.add('hidden');
        document.getElementById(\`work-\${prevId}\`).classList.remove('hidden');
        
        // Actualizar trabajo activo en la lista
        document.querySelectorAll('.work-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.work == prevId) {
                item.classList.add('active');
            }
        });
    });
});

document.querySelectorAll('.next-project').forEach(next => {
    next.addEventListener('click', () => {
        const currentWork = document.querySelector('.work-content:not(.hidden)');
        const currentId = parseInt(currentWork.id.split('-')[1]);
        const nextId = currentId < document.querySelectorAll('.work-content').length ? currentId + 1 : 1;
        
        currentWork.classList.add('hidden');
        document.getElementById(\`work-\${nextId}\`).classList.remove('hidden');
        
        // Actualizar trabajo activo en la lista
        document.querySelectorAll('.work-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.work == nextId) {
                item.classList.add('active');
            }
        });
    });
});

// Manejo de clicks en proyectos móviles
document.querySelectorAll('.mobile-project').forEach(project => {
    project.addEventListener('click', () => {
        const workId = project.dataset.work;
        
        // Ocultar el grid de proyectos
        document.querySelector('.mobile-projects-grid').style.display = 'none';
        
        // Mostrar los detalles del proyecto
        document.querySelector('.project-details').style.display = 'block';
        
        // Mostrar el contenido del proyecto
        document.querySelectorAll('.work-content').forEach(content => {
            content.classList.add('hidden');
        });
        const selectedWork = document.getElementById(\`work-\${workId}\`);
        selectedWork.classList.remove('hidden');
        
        // Añadir botón de retorno
        if (!document.querySelector('.back-to-projects')) {
            const backButton = document.createElement('button');
            backButton.className = 'back-to-projects';
            backButton.innerHTML = 'PROJECTS';
            backButton.style.cssText = 'position: fixed; top: 60px; left: 20px; z-index: 1000; background: white; border: none; padding: 10px; cursor: pointer; font-size: 14px;';
            document.body.appendChild(backButton);
            
            backButton.addEventListener('click', () => {
                // Ocultar los detalles del proyecto
                document.querySelector('.project-details').style.display = 'none';
                // Mostrar el grid de proyectos
                document.querySelector('.mobile-projects-grid').style.display = 'block';
                // Eliminar el botón de retorno
                backButton.remove();
            });
        }
    });
});`},ob=Object.freeze(Object.defineProperty({__proto__:null,portfolioDemo:Wp},Symbol.toStringTag,{value:"Module"})),rb={},vt=typeof import.meta!="undefined"&&rb?"/":"",Mo={web:[{id:1,category:"final",title:"KUMO CREATIVE",titleMin:"Kumo Creative Project",slug:"kumo-creative-project",finished:!0,description:"Kumo Creative is a video production company. For this project, they asked me to help with the responsive development of the website. The site was already built, so I focused on making it look good on all devices.",previewImage:vt+"img/LandingPreview_KumoCreative.webp",video:vt+"vids/KumoCreativeProject.webm",poster:vt+"vids/PosterKumoCreativeProject.webp",url:"https://kumocreativeproject.com",keywords:"Kumo Creative, Kumo Creative Project, Video Producer, Portfolio, Web Development, Responsive Design, HTML, CSS, JavaScript, React, Kumo Creative Project Website, Kumo Creative Project Website, Kumo Creative Project Website React, Kumo Creative Project Website HTML, Kumo Creative Project Website CSS, Kumo Creative Project Website JavaScript"},{id:2,category:"demo",title:"CREALAB",titleMin:"Crealab",slug:"crealab",finished:!0,description:"Crealab is an imaginary advertising and branding studio. This demo features an infinite grid of projects, with modals to view the details of each one. It's a more creative and different website, but simple at the same time",previewImage:vt+"img/LandingPreview_Crealab.webp",files:Jp,keywords:"Crealab, Crealab Project, Research, Development, Software, Portfolio, Web Development, Responsive Design, HTML, CSS, JavaScript, React, Crealab Project Website, Crealab Project Website Demo, Crealab Project Website React, Crealab Project Website HTML, Crealab Project Website CSS, Crealab Project Website JavaScript"},{id:3,category:"demo",title:"CINEVISION STUDIOS",titleMin:"CineVision Studios",slug:"cinevision-studios",finished:!0,description:"CineVision Studios is an imaginary indie studio that produces movies and series. This is a demo of their website where you can see their code. It's a simple and classic website with necessary data for the client.",previewImage:vt+"img/LandingPreview_CineVision.webp",files:Kp,keywords:"Video production, Videos, Movie Studio, Portfolio, Web Development, Responsive Design, HTML, CSS, JavaScript, React, CineVision Studios, CineVision Studios Website, CineVision Studios Website Demo, CineVision Studios Website React, CineVision Studios Website HTML, CineVision Studios Website CSS, CineVision Studios Website JavaScript"},{id:4,category:"demo",title:"PORTFOLIO DEMO",titleMin:"Portfolio",slug:"portfolio-demo",finished:!0,description:"This is a demo of a portfolio website. The images work as a carousel and the details are hidden in a modal. This solution is based on Esmeralda Devlin's portfolio.",previewImage:vt+"img/LandingPreview_Portfolio.webp",files:Wp,keywords:"Portfolio, Web Development, Responsive Design, HTML, CSS, JavaScript, React, Portfolio Demo, Portfolio Website, Portfolio Website Demo, Portfolio Website React, Portfolio Website HTML, Portfolio Website CSS, Portfolio Website JavaScript"}],games:[{id:5,title:"CONSTELLATIONS",titleMin:"Constellations",slug:"constellations",finished:!0,description:"This small Pygame game draws moving points and connects those that are within a certain distance. The user can adjust the speed, number of points, and connection distance. With Pygbag, it can run as a WebAssembly application.",previewImage:vt+"img/LandingPreview_Constellations.webp",video:vt+"vids/ProjectVideo_Constellations.webm",poster:vt+"img/LandingPreview_Constellations.webp",url:"/games/Constelations/build/web/index.html",git:"https://github.com/MarcBasas/Constelations_pygame",keywords:"Pygame, WebAssembly, Game, Portfolio, Video Game, Games Development, pygame, pywebview, pyinstaller, constellations pygame, constellations webassembly, constellations game, constellations portfolio, constellations pygame game, constellations webassembly game, constellations portfolio game"},{id:6,title:"CHESSEXCEL",titleMin:"ChessExcel",slug:"chessExcel",finished:!0,description:"This Excel-based chess game developed in VBA allows users to play chess in a different environment. Packaged as a workbook, it attempts to demonstrate Excel's capabilities.",previewImage:vt+"img/LandingPreview_ChessExcel.webp",video:vt+"vids/ChessExcell.webm",poster:vt+"img/LandingPreview_ChessExcel.webp",git:"https://github.com/MarcBasas/ChessExcel",keywords:"Excel, VBA, Game, Portfolio, Video Game, Games Development, Chess, Excel VBA, Excel VBA Game, Excel VBA Chess, Chess Excel, Chess Excel Game, Chess Excel VBA, Chess Excel VBA Game"},{id:7,title:"HOBO",titleMin:"Hobo",slug:"hobo",finished:!1,description:"Hobo is a 2D platformer game based on Unity developed in C# that procedurally generates a random map in each session, allowing players to run, jump and navigate through platforms to collect all the food items scattered throughout the level.",previewImage:vt+"img/LandingPreview_Hobo.webp",keywords:"Unity, C#, Game, Portfolio, Video Game, Games Development, Hobo, Unity C#, Unity C# Game, Unity C# Hobo, map generation, random map, platformer, 2D platformer"}]},ub=/(BASE \+ )?("(?:[^"\\]|\\.)*")|([A-Za-z_$][\w$]*)(\s*:)?/g,cb=(o,r,u)=>{var d;const c=(d=o.match(/export const projects = ({[\s\S]*?});/))==null?void 0:d[1];if(!c)throw new Error("No se pudo extraer los datos de proyectos del servidor");const f=c.replace(ub,(v,g,h,p,x)=>{if(h)return g?JSON.stringify(u+JSON.parse(h)):h;if(x)return`"${p}":`;if(p==="true"||p==="false")return p;const w=Object.prototype.hasOwnProperty.call(r,p);return JSON.stringify(w?r[p]:p)});return JSON.parse(f)},wo="https://www.marcbasas.com",sb="https://portfolio-admin-server-76sn.onrender.com",fb=Object.assign({},...Object.values([nb,ib,ob]));let za=null,Mc=0;const db=5*60*1e3,mb=(o=!1)=>_t(void 0,null,function*(){if(!o&&za&&Date.now()-Mc<db)return za;try{const r=yield fetch(`${sb}/api/projects?t=${Date.now()}`,{cache:"no-store",signal:AbortSignal.timeout(8e3)});if(!r.ok)throw new Error(`Error del servidor: ${r.status}`);za=cb(yield r.text(),fb,"/")}catch(r){if(console.warn("ERROR CARGANDO DESDE SERVIDOR, USANDO FALLBACK ESTÁTICO:",r.message),za)return za;za=Mo}return Mc=Date.now(),za}),cp=()=>{za=null,Mc=0},$p=T.createContext(),qc=()=>{const o=T.useContext($p);if(!o)throw new Error("useProjects debe usarse dentro de ProjectsProvider");return o},pb=({children:o})=>{const[r,u]=T.useState(Mo),[c,f]=T.useState(!1),[d,v]=T.useState(null),[g,h]=T.useState(!1),p=(N=!1)=>_t(void 0,null,function*(){f(!0),v(null);try{const U=yield mb(N);u(G=>{const k=JSON.stringify(G),q=JSON.stringify(U);return k===q?G:U}),h(U!==Mo)}catch(U){console.error("Error cargando proyectos:",U),v(U.message),u(Mo),h(!1)}finally{f(!1)}}),x=()=>_t(void 0,null,function*(){cp(),yield p(!0)}),w=()=>_t(void 0,null,function*(){cp(),setTimeout(()=>_t(void 0,null,function*(){yield p(!0)}),1e3)});T.useEffect(()=>{p()},[]);const D={projects:r,loading:c,error:d,isFromServer:g,refresh:x,refreshAfterAdminChange:w,getProjectBySlug:N=>[...r.web,...r.games].find(G=>G.slug===N),getProjectById:N=>[...r.web,...r.games].find(G=>G.id===N)};return y.jsx($p.Provider,{value:D,children:o})};function Ha(o=768){const[r,u]=T.useState(!1),[c,f]=T.useState(!1);return T.useEffect(()=>{const d=window.innerWidth<=o;u(d),f(!0);const v=()=>{const g=window.innerWidth<=o;u(g)};return window.addEventListener("resize",v),()=>window.removeEventListener("resize",v)},[o]),c?r:!1}const hb=()=>{const{pathname:o}=Rt(),r=Ha();return T.useEffect(()=>{const u=()=>{try{if((r||o==="/")&&(window.scrollTo(0,0),window.scrollTo({top:0,left:0,behavior:"instant"})),!r&&o==="/"){const f=document.querySelector(".left-column"),d=document.querySelector(".right-column");f&&(f.scrollTo({top:0,behavior:"instant"}),f.scrollTop=0),d&&(d.scrollTo({top:0,behavior:"instant"}),d.scrollTop=0)}if(r){const f=document.getElementById("mobile-scroll-container");f&&(f.scrollTo({top:0,behavior:"instant"}),f.scrollTop=0),typeof window!="undefined"&&window.scrollY>0&&(window.scrollTo(0,0),document.body.scrollTop=0,document.documentElement.scrollTop=0)}r&&(document.querySelectorAll('[style*="overflow-y: auto"], [style*="overflow: auto"]').forEach(d=>{d.scrollTo({top:0,behavior:"instant"}),d.scrollTop=0}),document.body&&(document.body.scrollTop=0),document.documentElement&&(document.documentElement.scrollTop=0))}catch(f){console.warn("ScrollToTop: Error resetting scroll position",f);try{window.scrollTo(0,0)}catch(d){}}};u();const c=setTimeout(u,100);return()=>clearTimeout(c)},[o]),null},Pp=T.createContext(),vb=({children:o})=>{const[r,u]=T.useState(!1),c=()=>u(!0),f=()=>u(!1),d=()=>u(!r);return y.jsx(Pp.Provider,{value:{showContact:r,openContact:c,closeContact:f,toggleContact:d},children:o})},kc=()=>{const o=T.useContext(Pp);if(!o)throw new Error("useContact debe ser usado dentro de ContactProvider");return o},gb=({allProjects:o,onClose:r})=>{const{closeContact:u}=kc(),c=()=>{u(),r()};return Oy.createPortal(y.jsx("div",{className:"header__mobile-menu",children:o.map(f=>y.jsx(La,{to:`/project/${f.slug}/`,className:"header__mobile-menu-link",onClick:c,translate:"no",children:f.title},f.id))}),document.body)},yb=()=>{const[o,r]=T.useState(!1),u=Rt(),{projects:c}=qc(),f=[...c.web,...c.games],d=T.useRef(null),v=T.useRef(null),g=Ha(),{closeContact:h}=kc(),p=()=>{h(),r(!o)};return T.useEffect(()=>{const x=D=>{o&&d.current&&!d.current.contains(D.target)&&!v.current.contains(D.target)&&r(!1)},w=D=>{D.key==="Escape"&&r(!1)};return document.addEventListener("mousedown",x),document.addEventListener("keydown",w),()=>{document.removeEventListener("mousedown",x),document.removeEventListener("keydown",w)}},[o]),T.useEffect(()=>{const x=w=>{var D;g&&o&&!((D=v.current)!=null&&D.contains(w.target))&&!w.target.closest(".header__mobile-menu-link")&&r(!1)};if(g)return document.addEventListener("click",x),()=>{document.removeEventListener("click",x)}},[g,o]),y.jsx("header",{className:"header",role:"banner","aria-label":"Portfolio header with navigation - Marc Basas - Web Developer Portfolio",children:y.jsxs("nav",{className:"header__nav",role:"navigation","aria-label":"Main navigation",itemScope:!0,itemType:"https://schema.org/SiteNavigationElement",children:[y.jsx(La,{to:"/about/",className:"header__link",onClick:h,"aria-label":"Go to About page - Marc Basas Portfolio","aria-current":u.pathname.startsWith("/about")?"page":void 0,itemProp:"url",children:y.jsx("span",{itemProp:"name",translate:"no",children:"ABOUT"})}),!g&&y.jsx(La,{to:"/",className:"header__link header__logo",onClick:h,"aria-label":"Go to Home page - Marc Basas Portfolio","aria-current":u.pathname==="/"?"page":void 0,itemProp:"url",children:y.jsx("img",{src:"/img/Logo_temporal_web_marc-03_converted.webp",alt:"Logo",style:{width:"64px",marginTop:"10px"}})}),y.jsxs("div",{className:"header__projects-container",itemScope:!0,itemType:"https://schema.org/ItemList",children:[y.jsx("button",{ref:v,className:"header__link",onClick:p,"aria-label":o?"Close projects list":"Show projects list","aria-expanded":o,"aria-controls":"projects-dropdown",itemProp:"name",translate:"no",children:g&&o?"CLOSE":"PROJECTS"}),o&&(g?y.jsx(gb,{allProjects:f,onClose:()=>r(!1)}):y.jsx("div",{ref:d,className:"header__projects-dropdown",id:"projects-dropdown",role:"menu","aria-label":"Projects list",children:f.map((x,w)=>y.jsxs(La,{to:`/project/${x.slug}/`,className:"header__project-link",onClick:()=>{h(),r(!1)},role:"menuitem","aria-label":`Go to ${x.title} project - Marc Basas Portfolio`,itemProp:"itemListElement",itemScope:!0,itemType:"https://schema.org/ListItem",children:[y.jsx("span",{itemProp:"name",translate:"no",children:x.title}),y.jsx("meta",{itemProp:"position",content:w+1})]},x.id))}))]})]})})};var pc={exports:{}},hc,sp;function bb(){if(sp)return hc;sp=1;var o="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return hc=o,hc}var vc,fp;function xb(){if(fp)return vc;fp=1;var o=bb();function r(){}function u(){}return u.resetWarningCache=r,vc=function(){function c(v,g,h,p,x,w){if(w!==o){var D=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw D.name="Invariant Violation",D}}c.isRequired=c;function f(){return c}var d={array:c,bigint:c,bool:c,func:c,number:c,object:c,string:c,symbol:c,any:c,arrayOf:f,element:c,elementType:c,instanceOf:f,node:c,objectOf:f,oneOf:f,oneOfType:f,shape:f,exact:f,checkPropTypes:u,resetWarningCache:r};return d.PropTypes=d,d},vc}var dp;function Sb(){return dp||(dp=1,pc.exports=xb()()),pc.exports}var Eb=Sb();const et=al(Eb),Fp=({onCookieSettings:o})=>{const{showContact:r,toggleContact:u,closeContact:c}=kc(),f=Ha();T.useEffect(()=>{if(!r)return;const g=h=>{h.key==="Escape"&&c()};return document.addEventListener("keydown",g),()=>document.removeEventListener("keydown",g)},[r,c]);const d=()=>{u()},v=g=>{g.target.classList.contains("contact-overlay")&&c()};return y.jsxs(y.Fragment,{children:[y.jsxs("footer",{className:"footer",role:"contentinfo","aria-label":"Portfolio footer - contact information and copyright - Marc Basas - Web Developer Portfolio",itemScope:!0,itemType:"https://schema.org/WPFooter",children:[y.jsx("div",{className:"footer__left",itemScope:!0,itemType:"https://schema.org/ContactPoint",children:y.jsx("button",{className:"footer_contact",onClick:d,"aria-label":"Show contact information and about details - Marc Basas Portfolio","aria-expanded":r,"aria-controls":"about-content",itemProp:"name",children:"CONTACT"})}),y.jsx("div",{className:"footer__right",itemScope:!0,itemType:"https://schema.org/CreativeWork",children:f?y.jsx(La,{to:"/",className:"footer__copyright",onClick:c,"aria-label":"Go to Home page - Marc Basas Portfolio",itemProp:"url",children:"HOME"}):y.jsxs("p",{className:"footer__copyright","aria-label":`Copyright Marc Basas Portfolio ${new Date().getFullYear()}`,itemProp:"copyrightYear",children:["© ",new Date().getFullYear()]})})]}),r&&y.jsx("div",{className:"contact-overlay",onClick:v,role:"dialog","aria-modal":"true","aria-labelledby":"contact-title",children:y.jsxs("div",{className:"contact-content",id:"about-content",itemScope:!0,itemType:"https://schema.org/ContactPoint",children:[y.jsx("h2",{id:"contact-title",className:"visually-hidden",itemProp:"name",children:"Marc Basas - Contact Information - Portfolio Details - Web Developer - REACT Developer - FrontEnd Developer - Web Designer - Game Developer"}),y.jsxs("p",{itemProp:"description",children:["For inquiries and orders:",y.jsx("br",{}),y.jsx("span",{children:y.jsx("br",{})}),y.jsxs("a",{href:"mailto:marcbasasdev@gmail.com",itemProp:"email",children:["marcbasasdev@gmail.com ",y.jsx("br",{})]}),y.jsxs("a",{href:"https://github.com/MarcBasas",itemProp:"GitHub",target:"_blank",rel:"noopener noreferrer",children:["https://github.com/MarcBasas ",y.jsx("br",{})]})]}),y.jsx("p",{itemProp:"description",children:"Thanks for visiting!"}),y.jsx("button",{type:"button",className:"contact-cookies",onClick:()=>{c(),o()},children:"Cookie settings"})]})})]})};Fp.propTypes={onCookieSettings:et.func.isRequired};const Ro="G-7CXW59YN8C",Ip="analyticsConsent",wb=()=>{try{return localStorage.getItem(Ip)}catch(o){return null}},eh=()=>{if(window[`ga-disable-${Ro}`]=!1,window.gtag)return;window.dataLayer=window.dataLayer||[],window.gtag=function(){window.dataLayer.push(arguments)},window.gtag("js",new Date),window.gtag("config",Ro);const o=document.createElement("script");o.async=!0,o.src=`https://www.googletagmanager.com/gtag/js?id=${Ro}`,document.head.appendChild(o)},Tb=()=>{const o=window.location.hostname.split(".").slice(-2).join(".");document.cookie.split("; ").map(r=>r.split("=")[0]).filter(r=>r.startsWith("_ga")).forEach(r=>{document.cookie=`${r}=; max-age=0; path=/`,document.cookie=`${r}=; max-age=0; path=/; domain=.${o}`})},Ab=o=>{try{localStorage.setItem(Ip,o?"granted":"denied")}catch(r){}o?eh():(window[`ga-disable-${Ro}`]=!0,Tb())},th=({onClose:o})=>{const r=u=>{Ab(u),o()};return y.jsxs("section",{className:"cookie-banner","aria-label":"Cookie consent",children:[y.jsxs("p",{children:["This site uses Google Analytics cookies to understand how it is visited. They are only set if you accept, and you can change your mind in Contact."," ",y.jsx("a",{href:"https://policies.google.com/technologies/partner-sites",target:"_blank",rel:"noopener noreferrer",children:"How Google uses this data"})]}),y.jsxs("div",{className:"cookie-banner__actions",children:[y.jsx("button",{type:"button",onClick:()=>r(!1),children:"Reject"}),y.jsx("button",{type:"button",onClick:()=>r(!0),children:"Accept"})]})]})};th.propTypes={onClose:et.func.isRequired};const jb=()=>{const{pathname:o}=Rt(),[r,u]=T.useState(!1);return T.useEffect(()=>{if(navigator.userAgent.includes("ReactSnap"))return;const c=wb();c==="granted"&&eh(),c||u(!0)},[]),y.jsxs(vb,{children:[y.jsxs(li,{children:[y.jsx("html",{lang:"en"}),y.jsx("meta",{name:"theme-color",content:"#e5ff70"})]}),y.jsxs("div",{className:`layout${o==="/"?"":" layout--light"}`,role:"document",children:[y.jsx(yb,{}),y.jsx("main",{role:"main",children:y.jsx(J0,{})}),y.jsx(Fp,{onCookieSettings:()=>u(!0)}),r&&y.jsx(th,{onClose:()=>u(!1)})]})]})},Do=({data:o})=>{const{title:r,description:u,previewImage:c,slug:f}=o;return y.jsxs(La,{to:`/project/${f}/`,className:"project-card","aria-label":`View ${r} project - Marc Basas Portfolio - Web Developer Portfolio`,itemScope:!0,itemType:"https://schema.org/CreativeWork",children:[y.jsxs("div",{className:"project-image-container",children:[y.jsx("img",{src:c,alt:`Preview of ${r} project - Marc Basas Portfolio - Web Developer Portfolio`,loading:"eager",decoding:"async",className:"project-image",itemProp:"image"}),y.jsx("div",{className:"overlay"})]}),y.jsxs("div",{className:"project-text",children:[y.jsx("h2",{itemProp:"name",children:r}),y.jsx("meta",{itemProp:"description",content:u})]})]})};Do.propTypes={data:et.shape({title:et.string.isRequired,description:et.string.isRequired,previewImage:et.string.isRequired,slug:et.string.isRequired}).isRequired};const Fn=3,In=(...o)=>{typeof window!="undefined"&&window.__SCROLL_DEBUG__&&console.log("[scroll]",...o)},gc=(o,r)=>Array.from({length:r},()=>o).flat(),Mb=()=>{const o=T.useRef(null),r=T.useRef(null),u=T.useRef(!1),c=T.useRef(!1),f=T.useRef(0),d=T.useRef(0),v=Ha(),{projects:g}=qc(),h=T.useMemo(()=>gc(g.web,Fn),[g.web]),p=T.useMemo(()=>gc(g.games,Fn),[g.games]),x=T.useMemo(()=>gc([...g.web,...g.games],Fn),[g.web,g.games]);return T.useEffect(()=>{if(v)return;const w=o.current,D=r.current;if(!w||!D)return;const N=re=>re.clientHeight*(re.children.length/Fn),U=(re,ue)=>{const Ee=((re-ue)%ue+ue)%ue;return ue+Ee},G=setTimeout(()=>{const re=N(w),ue=N(D);u.current=!0,c.current=!0,w.scrollTop=re,D.scrollTop=ue,f.current=w.scrollTop,d.current=D.scrollTop,In("init",{lch:re,rch:ue,leftTop:w.scrollTop,rightTop:D.scrollTop})},50),k=(re,ue,Ce,Ee,Ae,Ge,We)=>{if(Ge.current){Ge.current=!1,Ee.current=ue.scrollTop,In(re,"echo consumed",{top:ue.scrollTop});return}const je=N(ue),R=N(Ce),B=ue.scrollTop,Q=B-Ee.current;Ee.current=B;const ce=U(Ce.scrollTop+Q,R),S=Ce.scrollTop;ce!==Ce.scrollTop&&(We.current=!0,Ce.scrollTop=ce,Ae.current=ce);const H=U(B,je),X=H!==B;X&&(Ge.current=!0,ue.scrollTop=H,Ee.current=H),In(re,{delta:Q.toFixed(2),srcTop:B.toFixed(2),srcWrap:X?`${B.toFixed(1)}→${H.toFixed(1)}`:"—",tgtBefore:S.toFixed(2),tgtAfter:ce.toFixed(2),srcCopyH:je,tgtCopyH:R})};let q=!1,P=!1,K=0;const ae=()=>{K=0,q&&(q=!1,k("L",w,D,f,d,u,c)),P&&(P=!1,k("R",D,w,d,f,c,u))},V=()=>{K===0&&(K=requestAnimationFrame(ae))},ve=()=>{q=!0,V()},oe=()=>{P=!0,V()};return w.addEventListener("scroll",ve,{passive:!0}),D.addEventListener("scroll",oe,{passive:!0}),()=>{clearTimeout(G),K!==0&&cancelAnimationFrame(K),w.removeEventListener("scroll",ve),D.removeEventListener("scroll",oe)}},[v]),T.useEffect(()=>{if(!v)return;const w=document.getElementById("mobile-scroll-container");if(!w)return;const D=q=>q.clientHeight*(q.children.length/Fn),N=setTimeout(()=>{w.scrollTop=D(w)},50);let U=0;const G=()=>{U=0;const q=D(w);w.scrollTop>=2*q?(In("M wrap down",{from:w.scrollTop,to:w.scrollTop-q}),w.scrollTop-=q):w.scrollTop<q&&(In("M wrap up",{from:w.scrollTop,to:w.scrollTop+q}),w.scrollTop+=q)},k=()=>{U===0&&(U=requestAnimationFrame(G))};return w.addEventListener("scroll",k,{passive:!0}),()=>{clearTimeout(N),U!==0&&cancelAnimationFrame(U),w.removeEventListener("scroll",k)}},[v]),y.jsxs(y.Fragment,{children:[y.jsxs(li,{children:[y.jsx("title",{children:"Marc Basas - Web Developer & Game Developer Barcelona | Portfolio Frontend & Fullstack"}),y.jsx("meta",{name:"description",content:"Portfolio of Marc Basas, freelance web developer in Barcelona. Frontend and fullstack development, custom websites for businesses, interactive demos and games."}),y.jsx("meta",{name:"keywords",content:"freelance web developer, web developer barcelona, frontend developer barcelona, fullstack developer barcelona, react developer, web development services, game developer, portfolio, Marc Basas"}),y.jsx("meta",{name:"author",content:"Marc Basas"}),y.jsx("meta",{property:"og:title",content:"Marc Basas - Web Developer & Game Developer in Barcelona"}),y.jsx("meta",{property:"og:description",content:"Portfolio of Marc Basas, freelance web developer in Barcelona. Frontend and fullstack development, custom websites for businesses, interactive demos and games."}),y.jsx("meta",{property:"og:image",content:"https://www.marcbasas.com/android-chrome-512x512.png"}),y.jsx("meta",{property:"og:type",content:"website"}),y.jsx("meta",{property:"og:url",content:"https://www.marcbasas.com"}),y.jsx("meta",{property:"og:site_name",content:"Marc Basas Portfolio"}),y.jsx("meta",{property:"og:locale",content:"en_US"}),y.jsx("meta",{name:"twitter:card",content:"summary_large_image"}),y.jsx("meta",{name:"twitter:title",content:"Marc Basas - Web Developer & Game Developer in Barcelona"}),y.jsx("meta",{name:"twitter:description",content:"Portfolio of Marc Basas, freelance web developer in Barcelona. Frontend and fullstack development, custom websites for businesses, interactive demos and games."}),y.jsx("meta",{name:"twitter:url",content:"https://www.marcbasas.com"}),y.jsx("link",{rel:"canonical",href:"https://www.marcbasas.com/"})]}),y.jsx("h1",{className:"visually-hidden",children:"Marc Basas - Web Developer & Game Developer in Barcelona"}),v?y.jsx("div",{id:"mobile-scroll-container",className:"mobile-landing-container",role:"region","aria-label":"Projects",children:x.map((w,D)=>y.jsx(Do,{data:w,"aria-label":`Proyecto: ${w.title}`,translate:"no"},`mobile-${D}`))}):y.jsxs("div",{className:"landing-container",role:"region","aria-label":"Projects",children:[y.jsx("div",{className:"column left-column",ref:o,role:"region","aria-label":"Web projects",children:h.map((w,D)=>y.jsx(Do,{data:w,"aria-label":`Proyecto web: ${w.title}`},`web-${D}`))}),y.jsx("div",{className:"column right-column",ref:r,role:"region","aria-label":"Game projects",children:p.map((w,D)=>y.jsx(Do,{data:w,"aria-label":`Proyecto de videojuego: ${w.title}`},`game-${D}`))})]})]})};class Rb extends zt.Component{constructor(r){super(r),this.state={hasError:!1,error:null}}static getDerivedStateFromError(r){return{hasError:!0,error:r}}componentDidCatch(r,u){console.error("LiveEditor Error Boundary caught an error:",r,u)}render(){var r;return this.state.hasError?y.jsxs("div",{className:"live-editor-error",children:[y.jsx("h3",{children:"Live Editor error"}),y.jsx("p",{children:"Something went wrong while loading the code editor."}),y.jsxs("details",{style:{marginTop:"1rem",fontSize:"0.8rem",color:"#666"},children:[y.jsx("summary",{children:"Error details"}),y.jsx("pre",{style:{marginTop:"0.5rem",whiteSpace:"pre-wrap"},children:(r=this.state.error)==null?void 0:r.toString()})]}),y.jsx("button",{onClick:()=>this.setState({hasError:!1,error:null}),style:{marginTop:"1rem",padding:"0.5rem 1rem",backgroundColor:"#1b1b1b",color:"#dbd9c3",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Try again"})]}):this.props.children}}const Db=T.lazy(()=>Dc(()=>import("./LiveEditorDesktop-d8WI3HUc.js"),__vite__mapDeps([0,1]))),Cb=T.lazy(()=>Dc(()=>import("./LiveEditorMobile-B1LsP26X.js"),__vite__mapDeps([2,1]))),Ob=({project:o})=>{const r=Ha(),[u,c]=T.useState(!1),[f,d]=T.useState(!1);T.useEffect(()=>{typeof window!="undefined"&&typeof document!="undefined"&&!window.navigator.userAgent.includes("ReactSnap")&&d(!0)},[]),T.useEffect(()=>{if(f){const g=setTimeout(()=>c(!0),200);return()=>clearTimeout(g)}},[f]);const v=()=>y.jsx("div",{style:{padding:"2rem",textAlign:"center",color:"#666",minHeight:"400px",display:"flex",alignItems:"center",justifyContent:"center",backgroundColor:"var(--color-background)",border:"1px solid #ddd",borderRadius:"8px"},children:y.jsx("p",{children:"Loading Live Editor..."})});return!f||!u?y.jsx(v,{}):!o||!o.files?y.jsx("div",{style:{padding:"2rem",textAlign:"center",color:"#666",minHeight:"400px",display:"flex",alignItems:"center",justifyContent:"center",backgroundColor:"var(--color-background)",border:"1px solid #ddd",borderRadius:"8px"},children:y.jsx("p",{children:"No demo available for this project."})}):y.jsx(Rb,{children:y.jsx(T.Suspense,{fallback:y.jsx(v,{}),children:r?y.jsx(Cb,{project:o}):y.jsx(Db,{project:o})})})},ah=({title:o,url:r})=>y.jsxs("div",{className:"game-frame-container",role:"region","aria-label":`${o} game container`,itemScope:!0,itemType:"https://schema.org/VideoGame",children:[y.jsx("meta",{itemProp:"name",content:o}),y.jsx("meta",{itemProp:"gamePlatform",content:"Web Browser"}),y.jsx("iframe",{src:r,title:`${o} - Game`,className:"game-frame",allow:"fullscreen",sandbox:"allow-scripts allow-same-origin allow-popups allow-pointer-lock allow-forms","aria-label":`${o} game content`,itemProp:"gameItem",loading:"eager"})]});ah.propTypes={title:et.string.isRequired,url:et.string.isRequired};const Rc=zt.memo(function({src:r,poster:u,title:c="Marc Basas project video"}){const f=T.useRef(null),d=T.useRef(null),v=T.useRef(null),[g,h]=T.useState(!1),[p,x]=T.useState(!1),[w,D]=T.useState(!1),[N,U]=T.useState(!1),G=T.useRef(null),[k,q]=T.useState(0),[P,K]=T.useState(!1),ae=Ha(),V=/iPad|iPhone|iPod/.test(navigator.userAgent)&&!window.MSStream,ve=T.useCallback(()=>{d.current&&(d.current.paused?(d.current.play(),h(!0)):(d.current.pause(),h(!1)))},[]),oe=T.useCallback(()=>{x(V?!!document.webkitFullscreenElement:!!document.fullscreenElement)},[V]),re=T.useCallback(()=>{d.current&&(V?d.current.webkitDisplayingFullscreen?d.current.webkitExitFullscreen():d.current.webkitEnterFullscreen():document.fullscreenElement?document.exitFullscreen():f.current.requestFullscreen().catch(R=>{console.warn("Error al intentar pantalla completa:",R)}))},[V]),ue=()=>{D(!0),G.current&&clearTimeout(G.current)},Ce=()=>{G.current=setTimeout(()=>{D(!1)},1500)};T.useEffect(()=>{const R=B=>{var Q;B.key==="Escape"&&(V&&((Q=d.current)!=null&&Q.webkitDisplayingFullscreen)?d.current.webkitExitFullscreen():document.fullscreenElement&&document.exitFullscreen())};return window.addEventListener("keydown",R),()=>{window.removeEventListener("keydown",R)}},[V]),T.useEffect(()=>{const R=d.current;if(!R)return;const B=()=>h(!0),Q=()=>h(!1),ce=()=>x(!0),S=()=>x(!1);return R.addEventListener("play",B),R.addEventListener("pause",Q),V?(R.addEventListener("webkitbeginfullscreen",ce),R.addEventListener("webkitendfullscreen",S),document.addEventListener("webkitfullscreenchange",oe)):document.addEventListener("fullscreenchange",oe),()=>{R.removeEventListener("play",B),R.removeEventListener("pause",Q),V?(R.removeEventListener("webkitbeginfullscreen",ce),R.removeEventListener("webkitendfullscreen",S),document.removeEventListener("webkitfullscreenchange",oe)):document.removeEventListener("fullscreenchange",oe)}},[oe,V]),T.useEffect(()=>()=>{G.current&&clearTimeout(G.current)},[]),T.useEffect(()=>{const R=d.current;if(!R)return;const B=()=>{P||q(R.currentTime/R.duration||0)};return R.addEventListener("timeupdate",B),R.addEventListener("loadedmetadata",B),()=>{R.removeEventListener("timeupdate",B),R.removeEventListener("loadedmetadata",B)}},[P]);const Ee=R=>{var H;const B=(H=v.current)==null?void 0:H.getBoundingClientRect();if(!B)return;const{clientX:Q}=R.changedTouches?R.changedTouches[0]:R,ce=Q-B.left,S=Math.max(0,Math.min(1,ce/B.width));d.current&&d.current.duration&&(d.current.currentTime=S*d.current.duration),q(S)},Ae=R=>{K(!0),Ee(R),window.addEventListener("mousemove",Ge),window.addEventListener("mouseup",We),window.addEventListener("touchmove",Ge),window.addEventListener("touchend",We)},Ge=R=>{Ee(R)},We=R=>{Ee(R),K(!1),window.removeEventListener("mousemove",Ge),window.removeEventListener("mouseup",We),window.removeEventListener("touchmove",Ge),window.removeEventListener("touchend",We)},je=()=>{U(!0)};return y.jsxs("section",{className:`video-player-container${p?" fullscreen":""}`,"aria-label":"Marc Basas video player",tabIndex:-1,role:"region",itemScope:!0,itemType:"https://schema.org/VideoObject",children:[y.jsx("meta",{itemProp:"author",content:"Marc Basas"}),y.jsxs("div",{className:"video-wrapper",ref:f,onMouseEnter:ae?void 0:ue,onMouseLeave:ae?void 0:Ce,onTouchStart:ae?ue:void 0,onTouchEnd:ae?Ce:void 0,children:[N?y.jsx("div",{className:"video-error-fallback",role:"alert",style:{color:"red",width:"100%",textAlign:"center",padding:"2rem"},children:"The video could not be loaded. Please try again later."}):y.jsx("video",{ref:d,src:r,poster:u,className:"video-element",autoPlay:!0,muted:!0,playsInline:!0,controls:!1,title:c,"aria-label":c,tabIndex:0,itemProp:"contentUrl",onError:je}),!N&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{ref:v,className:"video-progress-bar",onClick:Ee,onMouseDown:Ae,style:{position:"absolute",left:0,right:0,bottom:0,height:"4px",cursor:"pointer",zIndex:10},role:"slider","aria-valuenow":k*100,"aria-valuemin":0,"aria-valuemax":100,tabIndex:0,children:[y.jsx("div",{className:"video-progress-bar-inner",style:{width:`${k*100}%`,height:"100%",background:"var(--color-menu)",transition:P?"none":"width 0.35s cubic-bezier(0.4,0,0.2,1)"}}),y.jsx("div",{className:"video-progress-bar-bg",style:{position:"absolute",left:0,top:0,width:"100%",height:"100%",background:"rgba(19,19,19,0.3)",pointerEvents:"none"}})]}),y.jsxs("nav",{className:`video-controls${p?" fullscreen":""}${w?" visible":""}`,"aria-label":"Video controls",tabIndex:-1,children:[y.jsx("div",{className:"controls-left",children:y.jsx("button",{onClick:ve,className:"video-btn","aria-label":g?"Pause video":"Play video",title:g?"Pause video":"Play video",type:"button",tabIndex:0,role:"button",children:g?"[  PAUSE  ]":"[  PLAY  ]"})}),y.jsx("div",{className:"controls-right",children:y.jsx("button",{onClick:re,className:"video-btn","aria-label":"Fullscreen",title:"Fullscreen",type:"button",tabIndex:0,role:"button",children:"[  FULLSCREEN  ]"})})]})]})]})]})});Rc.propTypes={src:et.string.isRequired,poster:et.string,title:et.string};const lh=({previewImage:o})=>y.jsx(y.Fragment,{children:y.jsxs("div",{className:"project-notfound-container",children:[y.jsx("div",{className:"project-notfound-background",style:{backgroundImage:o?`url(${o})`:"none"}}),y.jsxs("div",{className:"project-notfound-content",children:[y.jsx("h1",{className:"project-notfound-title",children:"Project in development."}),y.jsx("p",{className:"project-notfound-text",children:"The project you are looking for is still under construction."})]})]})});lh.propTypes={previewImage:et.string};const nh=()=>y.jsxs(y.Fragment,{children:[y.jsxs(li,{children:[y.jsx("title",{children:"404 - Page not found | Marc Basas"}),y.jsx("meta",{name:"robots",content:"noindex, nofollow"})]}),y.jsxs("div",{className:"notfound-container",children:[y.jsx("h1",{className:"notfound-title",children:"Page not found"}),y.jsx("p",{className:"notfound-text",children:"Sorry, the page you are looking for does not exist or has been deleted."})]})]}),ih=({style:o})=>y.jsxs("svg",{width:"1em",height:"1em",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",style:o,"aria-hidden":"true",focusable:"false",children:[y.jsx("path",{d:"M10.5 2H14v3.5M6 10l7.5-7.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),y.jsx("rect",{x:"2",y:"6",width:"8",height:"8",rx:"2",stroke:"currentColor",strokeWidth:"1.5"})]}),oh=({url:o})=>y.jsxs("a",{href:o,target:"_blank",rel:"noopener noreferrer",className:"project-link",children:["Visit the web ",y.jsx(ih,{style:{marginLeft:4,verticalAlign:"middle"}})]});oh.propTypes={url:et.string.isRequired};const rh=({git:o})=>y.jsxs("a",{href:o,target:"_blank",rel:"noopener noreferrer",className:"project-link",children:["Here is the code in GitHub ",y.jsx(ih,{style:{marginLeft:4,verticalAlign:"middle"}})]});rh.propTypes={git:et.string.isRequired};const _b=()=>{var v,g,h;const{slug:o}=L0(),{projects:r}=qc(),u=T.useMemo(()=>[...r.web,...r.games].find(w=>w.slug===o),[o,r]),c=T.useMemo(()=>u?Ne(ee({},u),{files:u.files?ee({},u.files):void 0}):null,[u==null?void 0:u.id,u==null?void 0:u.title,(v=u==null?void 0:u.files)==null?void 0:v.html,(g=u==null?void 0:u.files)==null?void 0:g.css,(h=u==null?void 0:u.files)==null?void 0:h.js,u==null?void 0:u.slug,u==null?void 0:u.category]),f=Ha();if(!u)return y.jsx(nh,{});const d=u.slug==="constellations";return y.jsxs("div",{className:"project-page",role:"region","aria-label":`${u.title} - Project Details - Marc Basas Portfolio`,itemScope:!0,itemType:"https://schema.org/CreativeWork",children:[y.jsxs(li,{children:[y.jsxs("title",{translate:"no",children:[u.title," | Marc Basas"]}),y.jsx("meta",{name:"description",content:u.description}),y.jsx("meta",{name:"keywords",content:u.keywords}),y.jsx("meta",{name:"author",content:"Marc Basas"}),y.jsx("meta",{property:"og:title",content:`${u.title} | Marc Basas Portfolio`}),y.jsx("meta",{property:"og:description",content:u.description}),u.previewImage&&y.jsx("meta",{property:"og:image",content:new URL(u.previewImage,wo).href}),y.jsx("meta",{property:"og:type",content:"website"}),y.jsx("meta",{property:"og:url",content:`${wo}/project/${u.slug}/`}),y.jsx("meta",{name:"twitter:card",content:"summary_large_image"}),y.jsx("meta",{name:"twitter:title",content:`${u.title} | Marc Basas Portfolio`}),y.jsx("meta",{name:"twitter:description",content:u.description}),u.previewImage&&y.jsx("meta",{name:"twitter:image",content:new URL(u.previewImage,wo).href}),y.jsx("link",{rel:"canonical",href:`${wo}/project/${u.slug}/`})]}),y.jsxs("div",{className:"project-content",itemScope:!0,itemType:"https://schema.org/WebPage",children:[y.jsx("h1",{className:"project-title",itemProp:"name",translate:"no",children:u.titleMin}),y.jsx("p",{className:"project-description",itemProp:"description",children:u.description}),y.jsxs("div",{className:"project-dynamic-content",children:[u.finished===!1&&y.jsx(lh,{previewImage:u.previewImage}),u.finished!==!1&&y.jsxs(y.Fragment,{children:[d&&f&&u.video&&y.jsx(Rc,{src:u.video,poster:u.poster||u.previewImage}),!d&&u.video&&y.jsx(Rc,{src:u.video,poster:u.poster||u.previewImage}),u.category==="demo"&&typeof u.files=="object"&&y.jsx(Ob,{project:c}),(d&&!f||!d&&u.url&&u.slug&&u.category!=="demo"&&u.category!=="final")&&y.jsx(ah,{title:u.title,url:u.url}),y.jsxs("div",{className:"project-links-row",children:[u.git&&(u.category===void 0||u.category==="games")&&y.jsx(rh,{git:u.git}),u.category==="final"&&u.url&&y.jsx(oh,{url:u.url})]})]})]})]})]})},zb=zt.memo(_b),Lb=()=>{const o=Ha();return y.jsxs(y.Fragment,{children:[y.jsxs(li,{children:[y.jsx("title",{children:"About | Marc Basas - Web Developer & Game Developer Barcelona"}),y.jsx("meta",{name:"description",content:"About Marc Basas, freelance web developer in Barcelona: experience with React, Node.js and Java, and education in multimedia and video game development."}),y.jsx("meta",{name:"keywords",content:"freelance web developer barcelona, about Marc Basas, frontend developer, fullstack developer, react, node.js, java, video game development, web development services"}),y.jsx("meta",{name:"author",content:"Marc Basas"}),y.jsx("meta",{property:"og:title",content:"About | Marc Basas - Web Developer & Game Developer Barcelona"}),y.jsx("meta",{property:"og:description",content:"About Marc Basas, freelance web developer in Barcelona: experience with React, Node.js and Java, and education in multimedia and video game development."}),y.jsx("meta",{property:"og:image",content:"https://www.marcbasas.com/android-chrome-512x512.png"}),y.jsx("meta",{property:"og:type",content:"website"}),y.jsx("meta",{property:"og:url",content:"https://www.marcbasas.com/about"}),y.jsx("meta",{property:"og:site_name",content:"Marc Basas Portfolio"}),y.jsx("meta",{property:"og:locale",content:"en_US"}),y.jsx("meta",{name:"twitter:card",content:"summary_large_image"}),y.jsx("meta",{name:"twitter:title",content:"About | Marc Basas - Web Developer & Game Developer Barcelona"}),y.jsx("meta",{name:"twitter:description",content:"About Marc Basas, freelance web developer in Barcelona: experience with React, Node.js and Java, and education in multimedia and video game development."}),y.jsx("meta",{name:"twitter:url",content:"https://www.marcbasas.com/about"}),y.jsx("link",{rel:"canonical",href:"https://www.marcbasas.com/about/"})]}),y.jsxs("div",{className:`about-page${o?" about-page--mobile":""}`,role:"region","aria-label":"About Marc Basas - Professional Background and Experience - Web Developer Portfolio",itemScope:!0,itemType:"https://schema.org/AboutPage",children:[y.jsxs("div",{className:"about-content",itemScope:!0,itemType:"https://schema.org/Person",children:[y.jsxs("section",{className:"about-section1","aria-labelledby":"about-title",itemProp:"description",children:[y.jsx("h2",{id:"about-title",itemProp:"name",children:"About"}),y.jsx("p",{children:"I'm a freelance web developer based in Barcelona, specializing in frontend and fullstack development. I create functional websites using fundamental technologies like HTML, CSS, and JavaScript, along with modern tools like React, Angular, or Vue when they add value and efficiency to the project."}),y.jsx("p",{children:"As a freelance developer, I focus on providing practical solutions that help businesses and creatives materialize their projects."}),y.jsx("p",{children:"In my free time, I develop small games with Unity, Pygame, or pure JavaScript for fun."}),y.jsx("p",{children:"I also worked for two years at a consulting company. The first year I developed backend systems in Java, and the second year I worked on web applications with React and Node.js from Figma designs. This experience solidified me as a web developer before becoming a freelancer."})]}),y.jsxs("section",{className:"about-section2","aria-labelledby":"experience-title",itemProp:"knowsAbout",children:[y.jsx("h2",{id:"experience-title",itemProp:"jobTitle",children:"Education and Experience"}),y.jsx("p",{children:"2024–Present, Working as a freelance web developer in Barcelona."}),y.jsxs("p",{children:["2023-2024, NTTDATA",y.jsx("br",{}),"Frontend Developer. ",y.jsx("br",{}),"Developed web applications using React, JavaScript/TypeScript. Collaborated with design and backend teams to ensure seamless UX/UI."]}),y.jsxs("p",{children:["2022-2023, NTTDATA",y.jsx("br",{}),"Backend Developer. ",y.jsx("br",{}),"Built microservices with Spring Boot, Apache Kafka, and MongoDB. Automated CI/CD pipelines with Jenkins for deployment."]}),y.jsxs("p",{children:["2023–Present, Universitat Oberta de Catalunya",y.jsx("br",{}),"Master's Degree in Design and Programming of Video Games."]}),y.jsxs("p",{children:["2015 - 2019, Universitat de Vic",y.jsx("br",{}),"Bachelor’s Degree in Multimedia, Applications and Video Games."]})]})]}),y.jsx("div",{className:"about-image-container",children:y.jsx("img",{src:"/img/About_img.webp",alt:"",className:"about-image",itemProp:"image"})})]})]})},Hb=T.lazy(()=>Dc(()=>import("./AdminPage-B0lDM2FX.js"),__vite__mapDeps([3,4]))),{hash:mp,pathname:Nb}=window.location;mp.startsWith("#/")?window.history.replaceState(null,"",mp.replace(/^#\/+/,"/")):Nb==="/index.html"&&window.history.replaceState(null,"","/");Xg.createRoot(document.getElementById("root")).render(y.jsx(Zp,{children:y.jsx(pb,{children:y.jsxs(xy,{children:[y.jsx(hb,{}),y.jsxs($0,{children:[y.jsx(el,{path:"/Admin1997",element:y.jsx(T.Suspense,{fallback:null,children:y.jsx(Hb,{})})}),y.jsxs(el,{element:y.jsx(jb,{}),children:[y.jsx(el,{path:"/",element:y.jsx(Mb,{})}),y.jsx(el,{path:"/project/:slug",element:y.jsx(zb,{})}),y.jsx(el,{path:"/about",element:y.jsx(Lb,{})}),y.jsx(el,{path:"*",element:y.jsx(nh,{})})]})]})]})})}));export{sb as A,li as H,y as j,T as r,qc as u};
