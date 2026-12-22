const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/LiveEditorDesktop-D-PejGJj.js","assets/LiveEditor-DFkDk1vn.css","assets/LiveEditorMobile-ZVJx_kkL.js","assets/AdminPage-p2NLW1Ej.js","assets/AdminPage-9x39-nYO.css"])))=>i.map(i=>d[i]);
var _g=Object.defineProperty,zg=Object.defineProperties;var Lg=Object.getOwnPropertyDescriptors;var So=Object.getOwnPropertySymbols;var Nm=Object.prototype.hasOwnProperty,Hm=Object.prototype.propertyIsEnumerable;var Fc=(o,r,c)=>r in o?_g(o,r,{enumerable:!0,configurable:!0,writable:!0,value:c}):o[r]=c,ee=(o,r)=>{for(var c in r||(r={}))Nm.call(r,c)&&Fc(o,c,r[c]);if(So)for(var c of So(r))Hm.call(r,c)&&Fc(o,c,r[c]);return o},He=(o,r)=>zg(o,Lg(r));var oa=(o,r)=>{var c={};for(var u in o)Nm.call(o,u)&&r.indexOf(u)<0&&(c[u]=o[u]);if(o!=null&&So)for(var u of So(o))r.indexOf(u)<0&&Hm.call(o,u)&&(c[u]=o[u]);return c};var ra=(o,r,c)=>Fc(o,typeof r!="symbol"?r+"":r,c);var _t=(o,r,c)=>new Promise((u,f)=>{var d=g=>{try{y(c.next(g))}catch(p){f(p)}},v=g=>{try{y(c.throw(g))}catch(p){f(p)}},y=g=>g.done?u(g.value):Promise.resolve(g.value).then(d,v);y((c=c.apply(o,r)).next())});(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))u(f);new MutationObserver(f=>{for(const d of f)if(d.type==="childList")for(const v of d.addedNodes)v.tagName==="LINK"&&v.rel==="modulepreload"&&u(v)}).observe(document,{childList:!0,subtree:!0});function c(f){const d={};return f.integrity&&(d.integrity=f.integrity),f.referrerPolicy&&(d.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?d.credentials="include":f.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function u(f){if(f.ep)return;f.ep=!0;const d=c(f);fetch(f.href,d)}})();const Ng="modulepreload",Hg=function(o){return"/"+o},Bm={},Cu=function(r,c,u){let f=Promise.resolve();if(c&&c.length>0){let v=function(p){return Promise.all(p.map(x=>Promise.resolve(x).then(E=>({status:"fulfilled",value:E}),E=>({status:"rejected",reason:E}))))};document.getElementsByTagName("link");const y=document.querySelector("meta[property=csp-nonce]"),g=(y==null?void 0:y.nonce)||(y==null?void 0:y.getAttribute("nonce"));f=v(c.map(p=>{if(p=Hg(p),p in Bm)return;Bm[p]=!0;const x=p.endsWith(".css"),E=x?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${p}"]${E}`))return;const R=document.createElement("link");if(R.rel=x?"stylesheet":Ng,x||(R.as="script"),R.crossOrigin="",R.href=p,g&&R.setAttribute("nonce",g),document.head.appendChild(R),x)return new Promise((B,U)=>{R.addEventListener("load",B),R.addEventListener("error",()=>U(new Error(`Unable to preload CSS for ${p}`)))})}))}function d(v){const y=new Event("vite:preloadError",{cancelable:!0});if(y.payload=v,window.dispatchEvent(y),!y.defaultPrevented)throw v}return f.then(v=>{for(const y of v||[])y.status==="rejected"&&d(y.reason);return r().catch(d)})};function ll(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Ic={exports:{}},Pn={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Um;function Bg(){if(Um)return Pn;Um=1;var o=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function c(u,f,d){var v=null;if(d!==void 0&&(v=""+d),f.key!==void 0&&(v=""+f.key),"key"in f){d={};for(var y in f)y!=="key"&&(d[y]=f[y])}else d=f;return f=d.ref,{$$typeof:o,type:u,key:v,ref:f!==void 0?f:null,props:d}}return Pn.Fragment=r,Pn.jsx=c,Pn.jsxs=c,Pn}var qm;function Ug(){return qm||(qm=1,Ic.exports=Bg()),Ic.exports}var h=Ug(),eu={exports:{}},ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var km;function qg(){if(km)return ne;km=1;var o=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),c=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),d=Symbol.for("react.consumer"),v=Symbol.for("react.context"),y=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),E=Symbol.iterator;function R(S){return S===null||typeof S!="object"?null:(S=E&&S[E]||S["@@iterator"],typeof S=="function"?S:null)}var B={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},U=Object.assign,V={};function G(S,N,Y){this.props=S,this.context=N,this.refs=V,this.updater=Y||B}G.prototype.isReactComponent={},G.prototype.setState=function(S,N){if(typeof S!="object"&&typeof S!="function"&&S!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,S,N,"setState")},G.prototype.forceUpdate=function(S){this.updater.enqueueForceUpdate(this,S,"forceUpdate")};function q(){}q.prototype=G.prototype;function $(S,N,Y){this.props=S,this.context=N,this.refs=V,this.updater=Y||B}var K=$.prototype=new q;K.constructor=$,U(K,G.prototype),K.isPureReactComponent=!0;var ae=Array.isArray,Q={H:null,A:null,T:null,S:null,V:null},ve=Object.prototype.hasOwnProperty;function re(S,N,Y,X,P,me){return Y=me.ref,{$$typeof:o,type:S,key:N,ref:Y!==void 0?Y:null,props:me}}function ce(S,N){return re(S.type,N,void 0,void 0,void 0,S.props)}function ue(S){return typeof S=="object"&&S!==null&&S.$$typeof===o}function Ce(S){var N={"=":"=0",":":"=2"};return"$"+S.replace(/[=:]/g,function(Y){return N[Y]})}var we=/\/+/g;function je(S,N){return typeof S=="object"&&S!==null&&S.key!=null?Ce(""+S.key):N.toString(36)}function Ge(){}function Pe(S){switch(S.status){case"fulfilled":return S.value;case"rejected":throw S.reason;default:switch(typeof S.status=="string"?S.then(Ge,Ge):(S.status="pending",S.then(function(N){S.status==="pending"&&(S.status="fulfilled",S.value=N)},function(N){S.status==="pending"&&(S.status="rejected",S.reason=N)})),S.status){case"fulfilled":return S.value;case"rejected":throw S.reason}}throw S}function Ae(S,N,Y,X,P){var me=typeof S;(me==="undefined"||me==="boolean")&&(S=null);var te=!1;if(S===null)te=!0;else switch(me){case"bigint":case"string":case"number":te=!0;break;case"object":switch(S.$$typeof){case o:case r:te=!0;break;case x:return te=S._init,Ae(te(S._payload),N,Y,X,P)}}if(te)return P=P(S),te=X===""?"."+je(S,0):X,ae(P)?(Y="",te!=null&&(Y=te.replace(we,"$&/")+"/"),Ae(P,N,Y,"",function(ua){return ua})):P!=null&&(ue(P)&&(P=ce(P,Y+(P.key==null||S&&S.key===P.key?"":(""+P.key).replace(we,"$&/")+"/")+te)),N.push(P)),1;te=0;var ot=X===""?".":X+":";if(ae(S))for(var Me=0;Me<S.length;Me++)X=S[Me],me=ot+je(X,Me),te+=Ae(X,N,Y,me,P);else if(Me=R(S),typeof Me=="function")for(S=Me.call(S),Me=0;!(X=S.next()).done;)X=X.value,me=ot+je(X,Me++),te+=Ae(X,N,Y,me,P);else if(me==="object"){if(typeof S.then=="function")return Ae(Pe(S),N,Y,X,P);throw N=String(S),Error("Objects are not valid as a React child (found: "+(N==="[object Object]"?"object with keys {"+Object.keys(S).join(", ")+"}":N)+"). If you meant to render a collection of children, use an array instead.")}return te}function O(S,N,Y){if(S==null)return S;var X=[],P=0;return Ae(S,X,"","",function(me){return N.call(Y,me,P++)}),X}function z(S){if(S._status===-1){var N=S._result;N=N(),N.then(function(Y){(S._status===0||S._status===-1)&&(S._status=1,S._result=Y)},function(Y){(S._status===0||S._status===-1)&&(S._status=2,S._result=Y)}),S._status===-1&&(S._status=0,S._result=N)}if(S._status===1)return S._result.default;throw S._result}var k=typeof reportError=="function"?reportError:function(S){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var N=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof S=="object"&&S!==null&&typeof S.message=="string"?String(S.message):String(S),error:S});if(!window.dispatchEvent(N))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",S);return}console.error(S)};function le(){}return ne.Children={map:O,forEach:function(S,N,Y){O(S,function(){N.apply(this,arguments)},Y)},count:function(S){var N=0;return O(S,function(){N++}),N},toArray:function(S){return O(S,function(N){return N})||[]},only:function(S){if(!ue(S))throw Error("React.Children.only expected to receive a single React element child.");return S}},ne.Component=G,ne.Fragment=c,ne.Profiler=f,ne.PureComponent=$,ne.StrictMode=u,ne.Suspense=g,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Q,ne.__COMPILER_RUNTIME={__proto__:null,c:function(S){return Q.H.useMemoCache(S)}},ne.cache=function(S){return function(){return S.apply(null,arguments)}},ne.cloneElement=function(S,N,Y){if(S==null)throw Error("The argument must be a React element, but you passed "+S+".");var X=U({},S.props),P=S.key,me=void 0;if(N!=null)for(te in N.ref!==void 0&&(me=void 0),N.key!==void 0&&(P=""+N.key),N)!ve.call(N,te)||te==="key"||te==="__self"||te==="__source"||te==="ref"&&N.ref===void 0||(X[te]=N[te]);var te=arguments.length-2;if(te===1)X.children=Y;else if(1<te){for(var ot=Array(te),Me=0;Me<te;Me++)ot[Me]=arguments[Me+2];X.children=ot}return re(S.type,P,void 0,void 0,me,X)},ne.createContext=function(S){return S={$$typeof:v,_currentValue:S,_currentValue2:S,_threadCount:0,Provider:null,Consumer:null},S.Provider=S,S.Consumer={$$typeof:d,_context:S},S},ne.createElement=function(S,N,Y){var X,P={},me=null;if(N!=null)for(X in N.key!==void 0&&(me=""+N.key),N)ve.call(N,X)&&X!=="key"&&X!=="__self"&&X!=="__source"&&(P[X]=N[X]);var te=arguments.length-2;if(te===1)P.children=Y;else if(1<te){for(var ot=Array(te),Me=0;Me<te;Me++)ot[Me]=arguments[Me+2];P.children=ot}if(S&&S.defaultProps)for(X in te=S.defaultProps,te)P[X]===void 0&&(P[X]=te[X]);return re(S,me,void 0,void 0,null,P)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(S){return{$$typeof:y,render:S}},ne.isValidElement=ue,ne.lazy=function(S){return{$$typeof:x,_payload:{_status:-1,_result:S},_init:z}},ne.memo=function(S,N){return{$$typeof:p,type:S,compare:N===void 0?null:N}},ne.startTransition=function(S){var N=Q.T,Y={};Q.T=Y;try{var X=S(),P=Q.S;P!==null&&P(Y,X),typeof X=="object"&&X!==null&&typeof X.then=="function"&&X.then(le,k)}catch(me){k(me)}finally{Q.T=N}},ne.unstable_useCacheRefresh=function(){return Q.H.useCacheRefresh()},ne.use=function(S){return Q.H.use(S)},ne.useActionState=function(S,N,Y){return Q.H.useActionState(S,N,Y)},ne.useCallback=function(S,N){return Q.H.useCallback(S,N)},ne.useContext=function(S){return Q.H.useContext(S)},ne.useDebugValue=function(){},ne.useDeferredValue=function(S,N){return Q.H.useDeferredValue(S,N)},ne.useEffect=function(S,N,Y){var X=Q.H;if(typeof Y=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return X.useEffect(S,N)},ne.useId=function(){return Q.H.useId()},ne.useImperativeHandle=function(S,N,Y){return Q.H.useImperativeHandle(S,N,Y)},ne.useInsertionEffect=function(S,N){return Q.H.useInsertionEffect(S,N)},ne.useLayoutEffect=function(S,N){return Q.H.useLayoutEffect(S,N)},ne.useMemo=function(S,N){return Q.H.useMemo(S,N)},ne.useOptimistic=function(S,N){return Q.H.useOptimistic(S,N)},ne.useReducer=function(S,N,Y){return Q.H.useReducer(S,N,Y)},ne.useRef=function(S){return Q.H.useRef(S)},ne.useState=function(S){return Q.H.useState(S)},ne.useSyncExternalStore=function(S,N,Y){return Q.H.useSyncExternalStore(S,N,Y)},ne.useTransition=function(){return Q.H.useTransition()},ne.version="19.1.0",ne}var Gm;function Ou(){return Gm||(Gm=1,eu.exports=qg()),eu.exports}var T=Ou();const zt=ll(T);var tu={exports:{}},Wn={},au={exports:{}},lu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ym;function kg(){return Ym||(Ym=1,function(o){function r(O,z){var k=O.length;O.push(z);e:for(;0<k;){var le=k-1>>>1,S=O[le];if(0<f(S,z))O[le]=z,O[k]=S,k=le;else break e}}function c(O){return O.length===0?null:O[0]}function u(O){if(O.length===0)return null;var z=O[0],k=O.pop();if(k!==z){O[0]=k;e:for(var le=0,S=O.length,N=S>>>1;le<N;){var Y=2*(le+1)-1,X=O[Y],P=Y+1,me=O[P];if(0>f(X,k))P<S&&0>f(me,X)?(O[le]=me,O[P]=k,le=P):(O[le]=X,O[Y]=k,le=Y);else if(P<S&&0>f(me,k))O[le]=me,O[P]=k,le=P;else break e}}return z}function f(O,z){var k=O.sortIndex-z.sortIndex;return k!==0?k:O.id-z.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var d=performance;o.unstable_now=function(){return d.now()}}else{var v=Date,y=v.now();o.unstable_now=function(){return v.now()-y}}var g=[],p=[],x=1,E=null,R=3,B=!1,U=!1,V=!1,G=!1,q=typeof setTimeout=="function"?setTimeout:null,$=typeof clearTimeout=="function"?clearTimeout:null,K=typeof setImmediate!="undefined"?setImmediate:null;function ae(O){for(var z=c(p);z!==null;){if(z.callback===null)u(p);else if(z.startTime<=O)u(p),z.sortIndex=z.expirationTime,r(g,z);else break;z=c(p)}}function Q(O){if(V=!1,ae(O),!U)if(c(g)!==null)U=!0,ve||(ve=!0,je());else{var z=c(p);z!==null&&Ae(Q,z.startTime-O)}}var ve=!1,re=-1,ce=5,ue=-1;function Ce(){return G?!0:!(o.unstable_now()-ue<ce)}function we(){if(G=!1,ve){var O=o.unstable_now();ue=O;var z=!0;try{e:{U=!1,V&&(V=!1,$(re),re=-1),B=!0;var k=R;try{t:{for(ae(O),E=c(g);E!==null&&!(E.expirationTime>O&&Ce());){var le=E.callback;if(typeof le=="function"){E.callback=null,R=E.priorityLevel;var S=le(E.expirationTime<=O);if(O=o.unstable_now(),typeof S=="function"){E.callback=S,ae(O),z=!0;break t}E===c(g)&&u(g),ae(O)}else u(g);E=c(g)}if(E!==null)z=!0;else{var N=c(p);N!==null&&Ae(Q,N.startTime-O),z=!1}}break e}finally{E=null,R=k,B=!1}z=void 0}}finally{z?je():ve=!1}}}var je;if(typeof K=="function")je=function(){K(we)};else if(typeof MessageChannel!="undefined"){var Ge=new MessageChannel,Pe=Ge.port2;Ge.port1.onmessage=we,je=function(){Pe.postMessage(null)}}else je=function(){q(we,0)};function Ae(O,z){re=q(function(){O(o.unstable_now())},z)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(O){O.callback=null},o.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ce=0<O?Math.floor(1e3/O):5},o.unstable_getCurrentPriorityLevel=function(){return R},o.unstable_next=function(O){switch(R){case 1:case 2:case 3:var z=3;break;default:z=R}var k=R;R=z;try{return O()}finally{R=k}},o.unstable_requestPaint=function(){G=!0},o.unstable_runWithPriority=function(O,z){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var k=R;R=O;try{return z()}finally{R=k}},o.unstable_scheduleCallback=function(O,z,k){var le=o.unstable_now();switch(typeof k=="object"&&k!==null?(k=k.delay,k=typeof k=="number"&&0<k?le+k:le):k=le,O){case 1:var S=-1;break;case 2:S=250;break;case 5:S=1073741823;break;case 4:S=1e4;break;default:S=5e3}return S=k+S,O={id:x++,callback:z,priorityLevel:O,startTime:k,expirationTime:S,sortIndex:-1},k>le?(O.sortIndex=k,r(p,O),c(g)===null&&O===c(p)&&(V?($(re),re=-1):V=!0,Ae(Q,k-le))):(O.sortIndex=S,r(g,O),U||B||(U=!0,ve||(ve=!0,je()))),O},o.unstable_shouldYield=Ce,o.unstable_wrapCallback=function(O){var z=R;return function(){var k=R;R=z;try{return O.apply(this,arguments)}finally{R=k}}}}(lu)),lu}var Vm;function Gg(){return Vm||(Vm=1,au.exports=kg()),au.exports}var nu={exports:{}},Fe={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xm;function Yg(){if(Xm)return Fe;Xm=1;var o=Ou();function r(g){var p="https://react.dev/errors/"+g;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+g+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(){}var u={d:{f:c,r:function(){throw Error(r(522))},D:c,C:c,L:c,m:c,X:c,S:c,M:c},p:0,findDOMNode:null},f=Symbol.for("react.portal");function d(g,p,x){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:f,key:E==null?null:""+E,children:g,containerInfo:p,implementation:x}}var v=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function y(g,p){if(g==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,Fe.createPortal=function(g,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(r(299));return d(g,p,null,x)},Fe.flushSync=function(g){var p=v.T,x=u.p;try{if(v.T=null,u.p=2,g)return g()}finally{v.T=p,u.p=x,u.d.f()}},Fe.preconnect=function(g,p){typeof g=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,u.d.C(g,p))},Fe.prefetchDNS=function(g){typeof g=="string"&&u.d.D(g)},Fe.preinit=function(g,p){if(typeof g=="string"&&p&&typeof p.as=="string"){var x=p.as,E=y(x,p.crossOrigin),R=typeof p.integrity=="string"?p.integrity:void 0,B=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?u.d.S(g,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:E,integrity:R,fetchPriority:B}):x==="script"&&u.d.X(g,{crossOrigin:E,integrity:R,fetchPriority:B,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Fe.preinitModule=function(g,p){if(typeof g=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=y(p.as,p.crossOrigin);u.d.M(g,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&u.d.M(g)},Fe.preload=function(g,p){if(typeof g=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,E=y(x,p.crossOrigin);u.d.L(g,x,{crossOrigin:E,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Fe.preloadModule=function(g,p){if(typeof g=="string")if(p){var x=y(p.as,p.crossOrigin);u.d.m(g,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else u.d.m(g)},Fe.requestFormReset=function(g){u.d.r(g)},Fe.unstable_batchedUpdates=function(g,p){return g(p)},Fe.useFormState=function(g,p,x){return v.H.useFormState(g,p,x)},Fe.useFormStatus=function(){return v.H.useHostTransitionStatus()},Fe.version="19.1.0",Fe}var Qm;function vh(){if(Qm)return nu.exports;Qm=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(r){console.error(r)}}return o(),nu.exports=Yg(),nu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zm;function Vg(){if(Zm)return Wn;Zm=1;var o=Gg(),r=Ou(),c=vh();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function d(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function v(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function y(e){if(d(e)!==e)throw Error(u(188))}function g(e){var t=e.alternate;if(!t){if(t=d(e),t===null)throw Error(u(188));return t!==e?null:e}for(var a=e,l=t;;){var n=a.return;if(n===null)break;var i=n.alternate;if(i===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===a)return y(n),e;if(i===l)return y(n),t;i=i.sibling}throw Error(u(188))}if(a.return!==l.return)a=n,l=i;else{for(var s=!1,m=n.child;m;){if(m===a){s=!0,a=n,l=i;break}if(m===l){s=!0,l=n,a=i;break}m=m.sibling}if(!s){for(m=i.child;m;){if(m===a){s=!0,a=i,l=n;break}if(m===l){s=!0,l=i,a=n;break}m=m.sibling}if(!s)throw Error(u(189))}}if(a.alternate!==l)throw Error(u(190))}if(a.tag!==3)throw Error(u(188));return a.stateNode.current===a?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var x=Object.assign,E=Symbol.for("react.element"),R=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),V=Symbol.for("react.strict_mode"),G=Symbol.for("react.profiler"),q=Symbol.for("react.provider"),$=Symbol.for("react.consumer"),K=Symbol.for("react.context"),ae=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),ve=Symbol.for("react.suspense_list"),re=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),ue=Symbol.for("react.activity"),Ce=Symbol.for("react.memo_cache_sentinel"),we=Symbol.iterator;function je(e){return e===null||typeof e!="object"?null:(e=we&&e[we]||e["@@iterator"],typeof e=="function"?e:null)}var Ge=Symbol.for("react.client.reference");function Pe(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ge?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case U:return"Fragment";case G:return"Profiler";case V:return"StrictMode";case Q:return"Suspense";case ve:return"SuspenseList";case ue:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case B:return"Portal";case K:return(e.displayName||"Context")+".Provider";case $:return(e._context.displayName||"Context")+".Consumer";case ae:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case re:return t=e.displayName||null,t!==null?t:Pe(e.type)||"Memo";case ce:t=e._payload,e=e._init;try{return Pe(e(t))}catch(a){}}return null}var Ae=Array.isArray,O=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z=c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k={pending:!1,data:null,method:null,action:null},le=[],S=-1;function N(e){return{current:e}}function Y(e){0>S||(e.current=le[S],le[S]=null,S--)}function X(e,t){S++,le[S]=e.current,e.current=t}var P=N(null),me=N(null),te=N(null),ot=N(null);function Me(e,t){switch(X(te,t),X(me,e),X(P,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?um(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=um(t),e=sm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Y(P),X(P,e)}function ua(){Y(P),Y(me),Y(te)}function Bo(e){e.memoizedState!==null&&X(ot,e);var t=P.current,a=sm(t,e.type);t!==a&&(X(me,e),X(P,a))}function ii(e){me.current===e&&(Y(P),Y(me)),ot.current===e&&(Y(ot),Xn._currentValue=k)}var Uo=Object.prototype.hasOwnProperty,qo=o.unstable_scheduleCallback,ko=o.unstable_cancelCallback,sp=o.unstable_shouldYield,fp=o.unstable_requestPaint,Bt=o.unstable_now,dp=o.unstable_getCurrentPriorityLevel,Yu=o.unstable_ImmediatePriority,Vu=o.unstable_UserBlockingPriority,oi=o.unstable_NormalPriority,mp=o.unstable_LowPriority,Xu=o.unstable_IdlePriority,hp=o.log,pp=o.unstable_setDisableYieldValue,$l=null,rt=null;function sa(e){if(typeof hp=="function"&&pp(e),rt&&typeof rt.setStrictMode=="function")try{rt.setStrictMode($l,e)}catch(t){}}var ct=Math.clz32?Math.clz32:yp,vp=Math.log,gp=Math.LN2;function yp(e){return e>>>=0,e===0?32:31-(vp(e)/gp|0)|0}var ri=256,ci=4194304;function Ba(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ui(e,t,a){var l=e.pendingLanes;if(l===0)return 0;var n=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var m=l&134217727;return m!==0?(l=m&~i,l!==0?n=Ba(l):(s&=m,s!==0?n=Ba(s):a||(a=m&~e,a!==0&&(n=Ba(a))))):(m=l&~i,m!==0?n=Ba(m):s!==0?n=Ba(s):a||(a=l&~e,a!==0&&(n=Ba(a)))),n===0?0:t!==0&&t!==n&&(t&i)===0&&(i=n&-n,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:n}function Fl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function bp(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Qu(){var e=ri;return ri<<=1,(ri&4194048)===0&&(ri=256),e}function Zu(){var e=ci;return ci<<=1,(ci&62914560)===0&&(ci=4194304),e}function Go(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Il(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function xp(e,t,a,l,n,i){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var m=e.entanglements,b=e.expirationTimes,M=e.hiddenUpdates;for(a=s&~a;0<a;){var _=31-ct(a),H=1<<_;m[_]=0,b[_]=-1;var D=M[_];if(D!==null)for(M[_]=null,_=0;_<D.length;_++){var C=D[_];C!==null&&(C.lane&=-536870913)}a&=~H}l!==0&&Ku(e,l,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~t))}function Ku(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-ct(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|a&4194090}function Ju(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var l=31-ct(a),n=1<<l;n&t|e[l]&t&&(e[l]|=t),a&=~n}}function Yo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Vo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Pu(){var e=z.p;return e!==0?e:(e=window.event,e===void 0?32:Dm(e.type))}function Sp(e,t){var a=z.p;try{return z.p=e,t()}finally{z.p=a}}var fa=Math.random().toString(36).slice(2),We="__reactFiber$"+fa,tt="__reactProps$"+fa,nl="__reactContainer$"+fa,Xo="__reactEvents$"+fa,wp="__reactListeners$"+fa,Ep="__reactHandles$"+fa,Wu="__reactResources$"+fa,en="__reactMarker$"+fa;function Qo(e){delete e[We],delete e[tt],delete e[Xo],delete e[wp],delete e[Ep]}function il(e){var t=e[We];if(t)return t;for(var a=e.parentNode;a;){if(t=a[nl]||a[We]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=hm(e);e!==null;){if(a=e[We])return a;e=hm(e)}return t}e=a,a=e.parentNode}return null}function ol(e){if(e=e[We]||e[nl]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function tn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function rl(e){var t=e[Wu];return t||(t=e[Wu]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ye(e){e[en]=!0}var $u=new Set,Fu={};function Ua(e,t){cl(e,t),cl(e+"Capture",t)}function cl(e,t){for(Fu[e]=t,e=0;e<t.length;e++)$u.add(t[e])}var Tp=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Iu={},es={};function jp(e){return Uo.call(es,e)?!0:Uo.call(Iu,e)?!1:Tp.test(e)?es[e]=!0:(Iu[e]=!0,!1)}function si(e,t,a){if(jp(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function fi(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function Qt(e,t,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+l)}}var Zo,ts;function ul(e){if(Zo===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Zo=t&&t[1]||"",ts=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Zo+e+ts}var Ko=!1;function Jo(e,t){if(!e||Ko)return"";Ko=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var H=function(){throw Error()};if(Object.defineProperty(H.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(H,[])}catch(C){var D=C}Reflect.construct(e,[],H)}else{try{H.call()}catch(C){D=C}e.call(H.prototype)}}else{try{throw Error()}catch(C){D=C}(H=e())&&typeof H.catch=="function"&&H.catch(function(){})}}catch(C){if(C&&D&&typeof C.stack=="string")return[C.stack,D.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),s=i[0],m=i[1];if(s&&m){var b=s.split(`
`),M=m.split(`
`);for(n=l=0;l<b.length&&!b[l].includes("DetermineComponentFrameRoot");)l++;for(;n<M.length&&!M[n].includes("DetermineComponentFrameRoot");)n++;if(l===b.length||n===M.length)for(l=b.length-1,n=M.length-1;1<=l&&0<=n&&b[l]!==M[n];)n--;for(;1<=l&&0<=n;l--,n--)if(b[l]!==M[n]){if(l!==1||n!==1)do if(l--,n--,0>n||b[l]!==M[n]){var _=`
`+b[l].replace(" at new "," at ");return e.displayName&&_.includes("<anonymous>")&&(_=_.replace("<anonymous>",e.displayName)),_}while(1<=l&&0<=n);break}}}finally{Ko=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?ul(a):""}function Ap(e){switch(e.tag){case 26:case 27:case 5:return ul(e.type);case 16:return ul("Lazy");case 13:return ul("Suspense");case 19:return ul("SuspenseList");case 0:case 15:return Jo(e.type,!1);case 11:return Jo(e.type.render,!1);case 1:return Jo(e.type,!0);case 31:return ul("Activity");default:return""}}function as(e){try{var t="";do t+=Ap(e),e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}function gt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ls(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Mp(e){var t=ls(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),l=""+e[t];if(!e.hasOwnProperty(t)&&typeof a!="undefined"&&typeof a.get=="function"&&typeof a.set=="function"){var n=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(s){l=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(s){l=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function di(e){e._valueTracker||(e._valueTracker=Mp(e))}function ns(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return e&&(l=ls(e)?e.checked?"true":"false":e.value),e=l,e!==a?(t.setValue(e),!0):!1}function mi(e){if(e=e||(typeof document!="undefined"?document:void 0),typeof e=="undefined")return null;try{return e.activeElement||e.body}catch(t){return e.body}}var Rp=/[\n"\\]/g;function yt(e){return e.replace(Rp,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Po(e,t,a,l,n,i,s,m){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+gt(t)):e.value!==""+gt(t)&&(e.value=""+gt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?Wo(e,s,gt(t)):a!=null?Wo(e,s,gt(a)):l!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?e.name=""+gt(m):e.removeAttribute("name")}function is(e,t,a,l,n,i,s,m){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null))return;a=a!=null?""+gt(a):"",t=t!=null?""+gt(t):a,m||t===e.value||(e.value=t),e.defaultValue=t}l=l!=null?l:n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=m?e.checked:!!l,e.defaultChecked=!!l,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s)}function Wo(e,t,a){t==="number"&&mi(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function sl(e,t,a,l){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&l&&(e[a].defaultSelected=!0)}else{for(a=""+gt(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function os(e,t,a){if(t!=null&&(t=""+gt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+gt(a):""}function rs(e,t,a,l){if(t==null){if(l!=null){if(a!=null)throw Error(u(92));if(Ae(l)){if(1<l.length)throw Error(u(93));l=l[0]}a=l}a==null&&(a=""),t=a}a=gt(t),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l)}function fl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Dp=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function cs(e,t,a){var l=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,a):typeof a!="number"||a===0||Dp.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function us(e,t,a){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var n in t)l=t[n],t.hasOwnProperty(n)&&a[n]!==l&&cs(e,n,l)}else for(var i in t)t.hasOwnProperty(i)&&cs(e,i,t[i])}function $o(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Cp=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Op=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function hi(e){return Op.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Fo=null;function Io(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var dl=null,ml=null;function ss(e){var t=ol(e);if(t&&(e=t.stateNode)){var a=e[tt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Po(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+yt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==e&&l.form===e.form){var n=l[tt]||null;if(!n)throw Error(u(90));Po(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)l=a[t],l.form===e.form&&ns(l)}break e;case"textarea":os(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&sl(e,!!a.multiple,t,!1)}}}var er=!1;function fs(e,t,a){if(er)return e(t,a);er=!0;try{var l=e(t);return l}finally{if(er=!1,(dl!==null||ml!==null)&&(Ii(),dl&&(t=dl,e=ml,ml=dl=null,ss(t),e)))for(t=0;t<e.length;t++)ss(e[t])}}function an(e,t){var a=e.stateNode;if(a===null)return null;var l=a[tt]||null;if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(u(231,t,typeof a));return a}var Zt=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),tr=!1;if(Zt)try{var ln={};Object.defineProperty(ln,"passive",{get:function(){tr=!0}}),window.addEventListener("test",ln,ln),window.removeEventListener("test",ln,ln)}catch(e){tr=!1}var da=null,ar=null,pi=null;function ds(){if(pi)return pi;var e,t=ar,a=t.length,l,n="value"in da?da.value:da.textContent,i=n.length;for(e=0;e<a&&t[e]===n[e];e++);var s=a-e;for(l=1;l<=s&&t[a-l]===n[i-l];l++);return pi=n.slice(e,1<l?1-l:void 0)}function vi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function gi(){return!0}function ms(){return!1}function at(e){function t(a,l,n,i,s){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var m in e)e.hasOwnProperty(m)&&(a=e[m],this[m]=a?a(i):i[m]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?gi:ms,this.isPropagationStopped=ms,this}return x(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=gi)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=gi)},persist:function(){},isPersistent:gi}),t}var qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yi=at(qa),nn=x({},qa,{view:0,detail:0}),_p=at(nn),lr,nr,on,bi=x({},nn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:or,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==on&&(on&&e.type==="mousemove"?(lr=e.screenX-on.screenX,nr=e.screenY-on.screenY):nr=lr=0,on=e),lr)},movementY:function(e){return"movementY"in e?e.movementY:nr}}),hs=at(bi),zp=x({},bi,{dataTransfer:0}),Lp=at(zp),Np=x({},nn,{relatedTarget:0}),ir=at(Np),Hp=x({},qa,{animationName:0,elapsedTime:0,pseudoElement:0}),Bp=at(Hp),Up=x({},qa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),qp=at(Up),kp=x({},qa,{data:0}),ps=at(kp),Gp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Yp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Vp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Vp[e])?!!t[e]:!1}function or(){return Xp}var Qp=x({},nn,{key:function(e){if(e.key){var t=Gp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=vi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Yp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:or,charCode:function(e){return e.type==="keypress"?vi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?vi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Zp=at(Qp),Kp=x({},bi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),vs=at(Kp),Jp=x({},nn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:or}),Pp=at(Jp),Wp=x({},qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),$p=at(Wp),Fp=x({},bi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ip=at(Fp),ev=x({},qa,{newState:0,oldState:0}),tv=at(ev),av=[9,13,27,32],rr=Zt&&"CompositionEvent"in window,rn=null;Zt&&"documentMode"in document&&(rn=document.documentMode);var lv=Zt&&"TextEvent"in window&&!rn,gs=Zt&&(!rr||rn&&8<rn&&11>=rn),ys=" ",bs=!1;function xs(e,t){switch(e){case"keyup":return av.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ss(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var hl=!1;function nv(e,t){switch(e){case"compositionend":return Ss(t);case"keypress":return t.which!==32?null:(bs=!0,ys);case"textInput":return e=t.data,e===ys&&bs?null:e;default:return null}}function iv(e,t){if(hl)return e==="compositionend"||!rr&&xs(e,t)?(e=ds(),pi=ar=da=null,hl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return gs&&t.locale!=="ko"?null:t.data;default:return null}}var ov={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ws(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!ov[e.type]:t==="textarea"}function Es(e,t,a,l){dl?ml?ml.push(l):ml=[l]:dl=l,t=io(t,"onChange"),0<t.length&&(a=new yi("onChange","change",null,a,l),e.push({event:a,listeners:t}))}var cn=null,un=null;function rv(e){nm(e,0)}function xi(e){var t=tn(e);if(ns(t))return e}function Ts(e,t){if(e==="change")return t}var js=!1;if(Zt){var cr;if(Zt){var ur="oninput"in document;if(!ur){var As=document.createElement("div");As.setAttribute("oninput","return;"),ur=typeof As.oninput=="function"}cr=ur}else cr=!1;js=cr&&(!document.documentMode||9<document.documentMode)}function Ms(){cn&&(cn.detachEvent("onpropertychange",Rs),un=cn=null)}function Rs(e){if(e.propertyName==="value"&&xi(un)){var t=[];Es(t,un,e,Io(e)),fs(rv,t)}}function cv(e,t,a){e==="focusin"?(Ms(),cn=t,un=a,cn.attachEvent("onpropertychange",Rs)):e==="focusout"&&Ms()}function uv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return xi(un)}function sv(e,t){if(e==="click")return xi(t)}function fv(e,t){if(e==="input"||e==="change")return xi(t)}function dv(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ut=typeof Object.is=="function"?Object.is:dv;function sn(e,t){if(ut(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!Uo.call(t,n)||!ut(e[n],t[n]))return!1}return!0}function Ds(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Cs(e,t){var a=Ds(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=t&&l>=t)return{node:a,offset:t-e};e=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Ds(a)}}function Os(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Os(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function _s(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=mi(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch(l){a=!1}if(a)e=t.contentWindow;else break;t=mi(e.document)}return t}function sr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var mv=Zt&&"documentMode"in document&&11>=document.documentMode,pl=null,fr=null,fn=null,dr=!1;function zs(e,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;dr||pl==null||pl!==mi(l)||(l=pl,"selectionStart"in l&&sr(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),fn&&sn(fn,l)||(fn=l,l=io(fr,"onSelect"),0<l.length&&(t=new yi("onSelect","select",null,t,a),e.push({event:t,listeners:l}),t.target=pl)))}function ka(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var vl={animationend:ka("Animation","AnimationEnd"),animationiteration:ka("Animation","AnimationIteration"),animationstart:ka("Animation","AnimationStart"),transitionrun:ka("Transition","TransitionRun"),transitionstart:ka("Transition","TransitionStart"),transitioncancel:ka("Transition","TransitionCancel"),transitionend:ka("Transition","TransitionEnd")},mr={},Ls={};Zt&&(Ls=document.createElement("div").style,"AnimationEvent"in window||(delete vl.animationend.animation,delete vl.animationiteration.animation,delete vl.animationstart.animation),"TransitionEvent"in window||delete vl.transitionend.transition);function Ga(e){if(mr[e])return mr[e];if(!vl[e])return e;var t=vl[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Ls)return mr[e]=t[a];return e}var Ns=Ga("animationend"),Hs=Ga("animationiteration"),Bs=Ga("animationstart"),hv=Ga("transitionrun"),pv=Ga("transitionstart"),vv=Ga("transitioncancel"),Us=Ga("transitionend"),qs=new Map,hr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hr.push("scrollEnd");function Dt(e,t){qs.set(e,t),Ua(t,[e])}var ks=new WeakMap;function bt(e,t){if(typeof e=="object"&&e!==null){var a=ks.get(e);return a!==void 0?a:(t={value:e,source:t,stack:as(t)},ks.set(e,t),t)}return{value:e,source:t,stack:as(t)}}var xt=[],gl=0,pr=0;function Si(){for(var e=gl,t=pr=gl=0;t<e;){var a=xt[t];xt[t++]=null;var l=xt[t];xt[t++]=null;var n=xt[t];xt[t++]=null;var i=xt[t];if(xt[t++]=null,l!==null&&n!==null){var s=l.pending;s===null?n.next=n:(n.next=s.next,s.next=n),l.pending=n}i!==0&&Gs(a,n,i)}}function wi(e,t,a,l){xt[gl++]=e,xt[gl++]=t,xt[gl++]=a,xt[gl++]=l,pr|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function vr(e,t,a,l){return wi(e,t,a,l),Ei(e)}function yl(e,t){return wi(e,null,null,t),Ei(e)}function Gs(e,t,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var n=!1,i=e.return;i!==null;)i.childLanes|=a,l=i.alternate,l!==null&&(l.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&t!==null&&(n=31-ct(a),e=i.hiddenUpdates,l=e[n],l===null?e[n]=[t]:l.push(t),t.lane=a|536870912),i):null}function Ei(e){if(50<Hn)throw Hn=0,wc=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var bl={};function gv(e,t,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function st(e,t,a,l){return new gv(e,t,a,l)}function gr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Kt(e,t){var a=e.alternate;return a===null?(a=st(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Ys(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ti(e,t,a,l,n,i){var s=0;if(l=e,typeof e=="function")gr(e)&&(s=1);else if(typeof e=="string")s=bg(e,a,P.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case ue:return e=st(31,a,t,n),e.elementType=ue,e.lanes=i,e;case U:return Ya(a.children,n,i,t);case V:s=8,n|=24;break;case G:return e=st(12,a,t,n|2),e.elementType=G,e.lanes=i,e;case Q:return e=st(13,a,t,n),e.elementType=Q,e.lanes=i,e;case ve:return e=st(19,a,t,n),e.elementType=ve,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case q:case K:s=10;break e;case $:s=9;break e;case ae:s=11;break e;case re:s=14;break e;case ce:s=16,l=null;break e}s=29,a=Error(u(130,e===null?"null":typeof e,"")),l=null}return t=st(s,a,t,n),t.elementType=e,t.type=l,t.lanes=i,t}function Ya(e,t,a,l){return e=st(7,e,l,t),e.lanes=a,e}function yr(e,t,a){return e=st(6,e,null,t),e.lanes=a,e}function br(e,t,a){return t=st(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var xl=[],Sl=0,ji=null,Ai=0,St=[],wt=0,Va=null,Jt=1,Pt="";function Xa(e,t){xl[Sl++]=Ai,xl[Sl++]=ji,ji=e,Ai=t}function Vs(e,t,a){St[wt++]=Jt,St[wt++]=Pt,St[wt++]=Va,Va=e;var l=Jt;e=Pt;var n=32-ct(l)-1;l&=~(1<<n),a+=1;var i=32-ct(t)+n;if(30<i){var s=n-n%5;i=(l&(1<<s)-1).toString(32),l>>=s,n-=s,Jt=1<<32-ct(t)+n|a<<n|l,Pt=i+e}else Jt=1<<i|a<<n|l,Pt=e}function xr(e){e.return!==null&&(Xa(e,1),Vs(e,1,0))}function Sr(e){for(;e===ji;)ji=xl[--Sl],xl[Sl]=null,Ai=xl[--Sl],xl[Sl]=null;for(;e===Va;)Va=St[--wt],St[wt]=null,Pt=St[--wt],St[wt]=null,Jt=St[--wt],St[wt]=null}var et=null,_e=null,pe=!1,Qa=null,Ut=!1,wr=Error(u(519));function Za(e){var t=Error(u(418,""));throw hn(bt(t,e)),wr}function Xs(e){var t=e.stateNode,a=e.type,l=e.memoizedProps;switch(t[We]=e,t[tt]=l,a){case"dialog":fe("cancel",t),fe("close",t);break;case"iframe":case"object":case"embed":fe("load",t);break;case"video":case"audio":for(a=0;a<Un.length;a++)fe(Un[a],t);break;case"source":fe("error",t);break;case"img":case"image":case"link":fe("error",t),fe("load",t);break;case"details":fe("toggle",t);break;case"input":fe("invalid",t),is(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0),di(t);break;case"select":fe("invalid",t);break;case"textarea":fe("invalid",t),rs(t,l.value,l.defaultValue,l.children),di(t)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||l.suppressHydrationWarning===!0||cm(t.textContent,a)?(l.popover!=null&&(fe("beforetoggle",t),fe("toggle",t)),l.onScroll!=null&&fe("scroll",t),l.onScrollEnd!=null&&fe("scrollend",t),l.onClick!=null&&(t.onclick=oo),t=!0):t=!1,t||Za(e)}function Qs(e){for(et=e.return;et;)switch(et.tag){case 5:case 13:Ut=!1;return;case 27:case 3:Ut=!0;return;default:et=et.return}}function dn(e){if(e!==et)return!1;if(!pe)return Qs(e),pe=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Uc(e.type,e.memoizedProps)),a=!a),a&&_e&&Za(e),Qs(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(a=e.data,a==="/$"){if(t===0){_e=Ot(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++;e=e.nextSibling}_e=null}}else t===27?(t=_e,Ra(e.type)?(e=Yc,Yc=null,_e=e):_e=t):_e=et?Ot(e.stateNode.nextSibling):null;return!0}function mn(){_e=et=null,pe=!1}function Zs(){var e=Qa;return e!==null&&(it===null?it=e:it.push.apply(it,e),Qa=null),e}function hn(e){Qa===null?Qa=[e]:Qa.push(e)}var Er=N(null),Ka=null,Wt=null;function ma(e,t,a){X(Er,t._currentValue),t._currentValue=a}function $t(e){e._currentValue=Er.current,Y(Er)}function Tr(e,t,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===a)break;e=e.return}}function jr(e,t,a,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var s=n.child;i=i.firstContext;e:for(;i!==null;){var m=i;i=n;for(var b=0;b<t.length;b++)if(m.context===t[b]){i.lanes|=a,m=i.alternate,m!==null&&(m.lanes|=a),Tr(i.return,a,e),l||(s=null);break e}i=m.next}}else if(n.tag===18){if(s=n.return,s===null)throw Error(u(341));s.lanes|=a,i=s.alternate,i!==null&&(i.lanes|=a),Tr(s,a,e),s=null}else s=n.child;if(s!==null)s.return=n;else for(s=n;s!==null;){if(s===e){s=null;break}if(n=s.sibling,n!==null){n.return=s.return,s=n;break}s=s.return}n=s}}function pn(e,t,a,l){e=null;for(var n=t,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var s=n.alternate;if(s===null)throw Error(u(387));if(s=s.memoizedProps,s!==null){var m=n.type;ut(n.pendingProps.value,s.value)||(e!==null?e.push(m):e=[m])}}else if(n===ot.current){if(s=n.alternate,s===null)throw Error(u(387));s.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(Xn):e=[Xn])}n=n.return}e!==null&&jr(t,e,a,l),t.flags|=262144}function Mi(e){for(e=e.firstContext;e!==null;){if(!ut(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ja(e){Ka=e,Wt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function $e(e){return Ks(Ka,e)}function Ri(e,t){return Ka===null&&Ja(e),Ks(e,t)}function Ks(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Wt===null){if(e===null)throw Error(u(308));Wt=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Wt=Wt.next=t;return a}var yv=typeof AbortController!="undefined"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},bv=o.unstable_scheduleCallback,xv=o.unstable_NormalPriority,qe={$$typeof:K,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ar(){return{controller:new yv,data:new Map,refCount:0}}function vn(e){e.refCount--,e.refCount===0&&bv(xv,function(){e.controller.abort()})}var gn=null,Mr=0,wl=0,El=null;function Sv(e,t){if(gn===null){var a=gn=[];Mr=0,wl=Dc(),El={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Mr++,t.then(Js,Js),t}function Js(){if(--Mr===0&&gn!==null){El!==null&&(El.status="fulfilled");var e=gn;gn=null,wl=0,El=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function wv(e,t){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var Ps=O.S;O.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&Sv(e,t),Ps!==null&&Ps(e,t)};var Pa=N(null);function Rr(){var e=Pa.current;return e!==null?e:Te.pooledCache}function Di(e,t){t===null?X(Pa,Pa.current):X(Pa,t.pool)}function Ws(){var e=Rr();return e===null?null:{parent:qe._currentValue,pool:e}}var yn=Error(u(460)),$s=Error(u(474)),Ci=Error(u(542)),Dr={then:function(){}};function Fs(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Oi(){}function Is(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Oi,Oi),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,tf(e),e;default:if(typeof t.status=="string")t.then(Oi,Oi);else{if(e=Te,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=l}},function(l){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,tf(e),e}throw bn=t,yn}}var bn=null;function ef(){if(bn===null)throw Error(u(459));var e=bn;return bn=null,e}function tf(e){if(e===yn||e===Ci)throw Error(u(483))}var ha=!1;function Cr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Or(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function pa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function va(e,t,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(ge&2)!==0){var n=l.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),l.pending=t,t=Ei(e),Gs(e,null,a),t}return wi(e,l,t,a),Ei(e)}function xn(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,Ju(e,a)}}function _r(e,t){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?n=i=s:i=i.next=s,a=a.next}while(a!==null);i===null?n=i=t:i=i.next=t}else n=i=t;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var zr=!1;function Sn(){if(zr){var e=El;if(e!==null)throw e}}function wn(e,t,a,l){zr=!1;var n=e.updateQueue;ha=!1;var i=n.firstBaseUpdate,s=n.lastBaseUpdate,m=n.shared.pending;if(m!==null){n.shared.pending=null;var b=m,M=b.next;b.next=null,s===null?i=M:s.next=M,s=b;var _=e.alternate;_!==null&&(_=_.updateQueue,m=_.lastBaseUpdate,m!==s&&(m===null?_.firstBaseUpdate=M:m.next=M,_.lastBaseUpdate=b))}if(i!==null){var H=n.baseState;s=0,_=M=b=null,m=i;do{var D=m.lane&-536870913,C=D!==m.lane;if(C?(de&D)===D:(l&D)===D){D!==0&&D===wl&&(zr=!0),_!==null&&(_=_.next={lane:0,tag:m.tag,payload:m.payload,callback:null,next:null});e:{var I=e,W=m;D=t;var Se=a;switch(W.tag){case 1:if(I=W.payload,typeof I=="function"){H=I.call(Se,H,D);break e}H=I;break e;case 3:I.flags=I.flags&-65537|128;case 0:if(I=W.payload,D=typeof I=="function"?I.call(Se,H,D):I,D==null)break e;H=x({},H,D);break e;case 2:ha=!0}}D=m.callback,D!==null&&(e.flags|=64,C&&(e.flags|=8192),C=n.callbacks,C===null?n.callbacks=[D]:C.push(D))}else C={lane:D,tag:m.tag,payload:m.payload,callback:m.callback,next:null},_===null?(M=_=C,b=H):_=_.next=C,s|=D;if(m=m.next,m===null){if(m=n.shared.pending,m===null)break;C=m,m=C.next,C.next=null,n.lastBaseUpdate=C,n.shared.pending=null}}while(!0);_===null&&(b=H),n.baseState=b,n.firstBaseUpdate=M,n.lastBaseUpdate=_,i===null&&(n.shared.lanes=0),Ta|=s,e.lanes=s,e.memoizedState=H}}function af(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function lf(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)af(a[e],t)}var Tl=N(null),_i=N(0);function nf(e,t){e=na,X(_i,e),X(Tl,t),na=e|t.baseLanes}function Lr(){X(_i,na),X(Tl,Tl.current)}function Nr(){na=_i.current,Y(Tl),Y(_i)}var ga=0,ie=null,be=null,Be=null,zi=!1,jl=!1,Wa=!1,Li=0,En=0,Al=null,Ev=0;function Le(){throw Error(u(321))}function Hr(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!ut(e[a],t[a]))return!1;return!0}function Br(e,t,a,l,n,i){return ga=i,ie=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,O.H=e===null||e.memoizedState===null?Yf:Vf,Wa=!1,i=a(l,n),Wa=!1,jl&&(i=rf(t,a,l,n)),of(e),i}function of(e){O.H=ki;var t=be!==null&&be.next!==null;if(ga=0,Be=be=ie=null,zi=!1,En=0,Al=null,t)throw Error(u(300));e===null||Ve||(e=e.dependencies,e!==null&&Mi(e)&&(Ve=!0))}function rf(e,t,a,l){ie=e;var n=0;do{if(jl&&(Al=null),En=0,jl=!1,25<=n)throw Error(u(301));if(n+=1,Be=be=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}O.H=Cv,i=t(a,l)}while(jl);return i}function Tv(){var e=O.H,t=e.useState()[0];return t=typeof t.then=="function"?Tn(t):t,e=e.useState()[0],(be!==null?be.memoizedState:null)!==e&&(ie.flags|=1024),t}function Ur(){var e=Li!==0;return Li=0,e}function qr(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function kr(e){if(zi){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}zi=!1}ga=0,Be=be=ie=null,jl=!1,En=Li=0,Al=null}function lt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Be===null?ie.memoizedState=Be=e:Be=Be.next=e,Be}function Ue(){if(be===null){var e=ie.alternate;e=e!==null?e.memoizedState:null}else e=be.next;var t=Be===null?ie.memoizedState:Be.next;if(t!==null)Be=t,be=e;else{if(e===null)throw ie.alternate===null?Error(u(467)):Error(u(310));be=e,e={memoizedState:be.memoizedState,baseState:be.baseState,baseQueue:be.baseQueue,queue:be.queue,next:null},Be===null?ie.memoizedState=Be=e:Be=Be.next=e}return Be}function Gr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Tn(e){var t=En;return En+=1,Al===null&&(Al=[]),e=Is(Al,e,t),t=ie,(Be===null?t.memoizedState:Be.next)===null&&(t=t.alternate,O.H=t===null||t.memoizedState===null?Yf:Vf),e}function Ni(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Tn(e);if(e.$$typeof===K)return $e(e)}throw Error(u(438,String(e)))}function Yr(e){var t=null,a=ie.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var l=ie.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Gr(),ie.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),l=0;l<e;l++)a[l]=Ce;return t.index++,a}function Ft(e,t){return typeof t=="function"?t(e):t}function Hi(e){var t=Ue();return Vr(t,be,e)}function Vr(e,t,a){var l=e.queue;if(l===null)throw Error(u(311));l.lastRenderedReducer=a;var n=e.baseQueue,i=l.pending;if(i!==null){if(n!==null){var s=n.next;n.next=i.next,i.next=s}t.baseQueue=n=i,l.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{t=n.next;var m=s=null,b=null,M=t,_=!1;do{var H=M.lane&-536870913;if(H!==M.lane?(de&H)===H:(ga&H)===H){var D=M.revertLane;if(D===0)b!==null&&(b=b.next={lane:0,revertLane:0,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null}),H===wl&&(_=!0);else if((ga&D)===D){M=M.next,D===wl&&(_=!0);continue}else H={lane:0,revertLane:M.revertLane,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null},b===null?(m=b=H,s=i):b=b.next=H,ie.lanes|=D,Ta|=D;H=M.action,Wa&&a(i,H),i=M.hasEagerState?M.eagerState:a(i,H)}else D={lane:H,revertLane:M.revertLane,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null},b===null?(m=b=D,s=i):b=b.next=D,ie.lanes|=H,Ta|=H;M=M.next}while(M!==null&&M!==t);if(b===null?s=i:b.next=m,!ut(i,e.memoizedState)&&(Ve=!0,_&&(a=El,a!==null)))throw a;e.memoizedState=i,e.baseState=s,e.baseQueue=b,l.lastRenderedState=i}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Xr(e){var t=Ue(),a=t.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=e;var l=a.dispatch,n=a.pending,i=t.memoizedState;if(n!==null){a.pending=null;var s=n=n.next;do i=e(i,s.action),s=s.next;while(s!==n);ut(i,t.memoizedState)||(Ve=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,l]}function cf(e,t,a){var l=ie,n=Ue(),i=pe;if(i){if(a===void 0)throw Error(u(407));a=a()}else a=t();var s=!ut((be||n).memoizedState,a);s&&(n.memoizedState=a,Ve=!0),n=n.queue;var m=ff.bind(null,l,n,e);if(jn(2048,8,m,[e]),n.getSnapshot!==t||s||Be!==null&&Be.memoizedState.tag&1){if(l.flags|=2048,Ml(9,Bi(),sf.bind(null,l,n,a,t),null),Te===null)throw Error(u(349));i||(ga&124)!==0||uf(l,t,a)}return a}function uf(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ie.updateQueue,t===null?(t=Gr(),ie.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function sf(e,t,a,l){t.value=a,t.getSnapshot=l,df(t)&&mf(e)}function ff(e,t,a){return a(function(){df(t)&&mf(e)})}function df(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!ut(e,a)}catch(l){return!0}}function mf(e){var t=yl(e,2);t!==null&&pt(t,e,2)}function Qr(e){var t=lt();if(typeof e=="function"){var a=e;if(e=a(),Wa){sa(!0);try{a()}finally{sa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ft,lastRenderedState:e},t}function hf(e,t,a,l){return e.baseState=a,Vr(e,be,typeof l=="function"?l:Ft)}function jv(e,t,a,l,n){if(qi(e))throw Error(u(485));if(e=t.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};O.T!==null?a(!0):i.isTransition=!1,l(i),a=t.pending,a===null?(i.next=t.pending=i,pf(t,i)):(i.next=a.next,t.pending=a.next=i)}}function pf(e,t){var a=t.action,l=t.payload,n=e.state;if(t.isTransition){var i=O.T,s={};O.T=s;try{var m=a(n,l),b=O.S;b!==null&&b(s,m),vf(e,t,m)}catch(M){Zr(e,t,M)}finally{O.T=i}}else try{i=a(n,l),vf(e,t,i)}catch(M){Zr(e,t,M)}}function vf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){gf(e,t,l)},function(l){return Zr(e,t,l)}):gf(e,t,a)}function gf(e,t,a){t.status="fulfilled",t.value=a,yf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,pf(e,a)))}function Zr(e,t,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=a,yf(t),t=t.next;while(t!==l)}e.action=null}function yf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function bf(e,t){return t}function xf(e,t){if(pe){var a=Te.formState;if(a!==null){e:{var l=ie;if(pe){if(_e){t:{for(var n=_e,i=Ut;n.nodeType!==8;){if(!i){n=null;break t}if(n=Ot(n.nextSibling),n===null){n=null;break t}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){_e=Ot(n.nextSibling),l=n.data==="F!";break e}}Za(l)}l=!1}l&&(t=a[0])}}return a=lt(),a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bf,lastRenderedState:t},a.queue=l,a=qf.bind(null,ie,l),l.dispatch=a,l=Qr(!1),i=$r.bind(null,ie,!1,l.queue),l=lt(),n={state:t,dispatch:null,action:e,pending:null},l.queue=n,a=jv.bind(null,ie,n,i,a),n.dispatch=a,l.memoizedState=e,[t,a,!1]}function Sf(e){var t=Ue();return wf(t,be,e)}function wf(e,t,a){if(t=Vr(e,t,bf)[0],e=Hi(Ft)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=Tn(t)}catch(s){throw s===yn?Ci:s}else l=t;t=Ue();var n=t.queue,i=n.dispatch;return a!==t.memoizedState&&(ie.flags|=2048,Ml(9,Bi(),Av.bind(null,n,a),null)),[l,i,e]}function Av(e,t){e.action=t}function Ef(e){var t=Ue(),a=be;if(a!==null)return wf(t,a,e);Ue(),t=t.memoizedState,a=Ue();var l=a.queue.dispatch;return a.memoizedState=e,[t,l,!1]}function Ml(e,t,a,l){return e={tag:e,create:a,deps:l,inst:t,next:null},t=ie.updateQueue,t===null&&(t=Gr(),ie.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,t.lastEffect=e),e}function Bi(){return{destroy:void 0,resource:void 0}}function Tf(){return Ue().memoizedState}function Ui(e,t,a,l){var n=lt();l=l===void 0?null:l,ie.flags|=e,n.memoizedState=Ml(1|t,Bi(),a,l)}function jn(e,t,a,l){var n=Ue();l=l===void 0?null:l;var i=n.memoizedState.inst;be!==null&&l!==null&&Hr(l,be.memoizedState.deps)?n.memoizedState=Ml(t,i,a,l):(ie.flags|=e,n.memoizedState=Ml(1|t,i,a,l))}function jf(e,t){Ui(8390656,8,e,t)}function Af(e,t){jn(2048,8,e,t)}function Mf(e,t){return jn(4,2,e,t)}function Rf(e,t){return jn(4,4,e,t)}function Df(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Cf(e,t,a){a=a!=null?a.concat([e]):null,jn(4,4,Df.bind(null,t,e),a)}function Kr(){}function Of(e,t){var a=Ue();t=t===void 0?null:t;var l=a.memoizedState;return t!==null&&Hr(t,l[1])?l[0]:(a.memoizedState=[e,t],e)}function _f(e,t){var a=Ue();t=t===void 0?null:t;var l=a.memoizedState;if(t!==null&&Hr(t,l[1]))return l[0];if(l=e(),Wa){sa(!0);try{e()}finally{sa(!1)}}return a.memoizedState=[l,t],l}function Jr(e,t,a){return a===void 0||(ga&1073741824)!==0?e.memoizedState=t:(e.memoizedState=a,e=Nd(),ie.lanes|=e,Ta|=e,a)}function zf(e,t,a,l){return ut(a,t)?a:Tl.current!==null?(e=Jr(e,a,l),ut(e,t)||(Ve=!0),e):(ga&42)===0?(Ve=!0,e.memoizedState=a):(e=Nd(),ie.lanes|=e,Ta|=e,t)}function Lf(e,t,a,l,n){var i=z.p;z.p=i!==0&&8>i?i:8;var s=O.T,m={};O.T=m,$r(e,!1,t,a);try{var b=n(),M=O.S;if(M!==null&&M(m,b),b!==null&&typeof b=="object"&&typeof b.then=="function"){var _=wv(b,l);An(e,t,_,ht(e))}else An(e,t,l,ht(e))}catch(H){An(e,t,{then:function(){},status:"rejected",reason:H},ht())}finally{z.p=i,O.T=s}}function Mv(){}function Pr(e,t,a,l){if(e.tag!==5)throw Error(u(476));var n=Nf(e).queue;Lf(e,n,t,k,a===null?Mv:function(){return Hf(e),a(l)})}function Nf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:k,baseState:k,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ft,lastRenderedState:k},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ft,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Hf(e){var t=Nf(e).next.queue;An(e,t,{},ht())}function Wr(){return $e(Xn)}function Bf(){return Ue().memoizedState}function Uf(){return Ue().memoizedState}function Rv(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=ht();e=pa(a);var l=va(t,e,a);l!==null&&(pt(l,t,a),xn(l,t,a)),t={cache:Ar()},e.payload=t;return}t=t.return}}function Dv(e,t,a){var l=ht();a={lane:l,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null},qi(e)?kf(t,a):(a=vr(e,t,a,l),a!==null&&(pt(a,e,l),Gf(a,t,l)))}function qf(e,t,a){var l=ht();An(e,t,a,l)}function An(e,t,a,l){var n={lane:l,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null};if(qi(e))kf(t,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,m=i(s,a);if(n.hasEagerState=!0,n.eagerState=m,ut(m,s))return wi(e,t,n,0),Te===null&&Si(),!1}catch(b){}finally{}if(a=vr(e,t,n,l),a!==null)return pt(a,e,l),Gf(a,t,l),!0}return!1}function $r(e,t,a,l){if(l={lane:2,revertLane:Dc(),action:l,hasEagerState:!1,eagerState:null,next:null},qi(e)){if(t)throw Error(u(479))}else t=vr(e,a,l,2),t!==null&&pt(t,e,2)}function qi(e){var t=e.alternate;return e===ie||t!==null&&t===ie}function kf(e,t){jl=zi=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Gf(e,t,a){if((a&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,Ju(e,a)}}var ki={readContext:$e,use:Ni,useCallback:Le,useContext:Le,useEffect:Le,useImperativeHandle:Le,useLayoutEffect:Le,useInsertionEffect:Le,useMemo:Le,useReducer:Le,useRef:Le,useState:Le,useDebugValue:Le,useDeferredValue:Le,useTransition:Le,useSyncExternalStore:Le,useId:Le,useHostTransitionStatus:Le,useFormState:Le,useActionState:Le,useOptimistic:Le,useMemoCache:Le,useCacheRefresh:Le},Yf={readContext:$e,use:Ni,useCallback:function(e,t){return lt().memoizedState=[e,t===void 0?null:t],e},useContext:$e,useEffect:jf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Ui(4194308,4,Df.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Ui(4194308,4,e,t)},useInsertionEffect:function(e,t){Ui(4,2,e,t)},useMemo:function(e,t){var a=lt();t=t===void 0?null:t;var l=e();if(Wa){sa(!0);try{e()}finally{sa(!1)}}return a.memoizedState=[l,t],l},useReducer:function(e,t,a){var l=lt();if(a!==void 0){var n=a(t);if(Wa){sa(!0);try{a(t)}finally{sa(!1)}}}else n=t;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=Dv.bind(null,ie,e),[l.memoizedState,e]},useRef:function(e){var t=lt();return e={current:e},t.memoizedState=e},useState:function(e){e=Qr(e);var t=e.queue,a=qf.bind(null,ie,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Kr,useDeferredValue:function(e,t){var a=lt();return Jr(a,e,t)},useTransition:function(){var e=Qr(!1);return e=Lf.bind(null,ie,e.queue,!0,!1),lt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var l=ie,n=lt();if(pe){if(a===void 0)throw Error(u(407));a=a()}else{if(a=t(),Te===null)throw Error(u(349));(de&124)!==0||uf(l,t,a)}n.memoizedState=a;var i={value:a,getSnapshot:t};return n.queue=i,jf(ff.bind(null,l,i,e),[e]),l.flags|=2048,Ml(9,Bi(),sf.bind(null,l,i,a,t),null),a},useId:function(){var e=lt(),t=Te.identifierPrefix;if(pe){var a=Pt,l=Jt;a=(l&~(1<<32-ct(l)-1)).toString(32)+a,t="«"+t+"R"+a,a=Li++,0<a&&(t+="H"+a.toString(32)),t+="»"}else a=Ev++,t="«"+t+"r"+a.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:Wr,useFormState:xf,useActionState:xf,useOptimistic:function(e){var t=lt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=$r.bind(null,ie,!0,a),a.dispatch=t,[e,t]},useMemoCache:Yr,useCacheRefresh:function(){return lt().memoizedState=Rv.bind(null,ie)}},Vf={readContext:$e,use:Ni,useCallback:Of,useContext:$e,useEffect:Af,useImperativeHandle:Cf,useInsertionEffect:Mf,useLayoutEffect:Rf,useMemo:_f,useReducer:Hi,useRef:Tf,useState:function(){return Hi(Ft)},useDebugValue:Kr,useDeferredValue:function(e,t){var a=Ue();return zf(a,be.memoizedState,e,t)},useTransition:function(){var e=Hi(Ft)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:Tn(e),t]},useSyncExternalStore:cf,useId:Bf,useHostTransitionStatus:Wr,useFormState:Sf,useActionState:Sf,useOptimistic:function(e,t){var a=Ue();return hf(a,be,e,t)},useMemoCache:Yr,useCacheRefresh:Uf},Cv={readContext:$e,use:Ni,useCallback:Of,useContext:$e,useEffect:Af,useImperativeHandle:Cf,useInsertionEffect:Mf,useLayoutEffect:Rf,useMemo:_f,useReducer:Xr,useRef:Tf,useState:function(){return Xr(Ft)},useDebugValue:Kr,useDeferredValue:function(e,t){var a=Ue();return be===null?Jr(a,e,t):zf(a,be.memoizedState,e,t)},useTransition:function(){var e=Xr(Ft)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:Tn(e),t]},useSyncExternalStore:cf,useId:Bf,useHostTransitionStatus:Wr,useFormState:Ef,useActionState:Ef,useOptimistic:function(e,t){var a=Ue();return be!==null?hf(a,be,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Yr,useCacheRefresh:Uf},Rl=null,Mn=0;function Gi(e){var t=Mn;return Mn+=1,Rl===null&&(Rl=[]),Is(Rl,e,t)}function Rn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Yi(e,t){throw t.$$typeof===E?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Xf(e){var t=e._init;return t(e._payload)}function Qf(e){function t(j,w){if(e){var A=j.deletions;A===null?(j.deletions=[w],j.flags|=16):A.push(w)}}function a(j,w){if(!e)return null;for(;w!==null;)t(j,w),w=w.sibling;return null}function l(j){for(var w=new Map;j!==null;)j.key!==null?w.set(j.key,j):w.set(j.index,j),j=j.sibling;return w}function n(j,w){return j=Kt(j,w),j.index=0,j.sibling=null,j}function i(j,w,A){return j.index=A,e?(A=j.alternate,A!==null?(A=A.index,A<w?(j.flags|=67108866,w):A):(j.flags|=67108866,w)):(j.flags|=1048576,w)}function s(j){return e&&j.alternate===null&&(j.flags|=67108866),j}function m(j,w,A,L){return w===null||w.tag!==6?(w=yr(A,j.mode,L),w.return=j,w):(w=n(w,A),w.return=j,w)}function b(j,w,A,L){var Z=A.type;return Z===U?_(j,w,A.props.children,L,A.key):w!==null&&(w.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===ce&&Xf(Z)===w.type)?(w=n(w,A.props),Rn(w,A),w.return=j,w):(w=Ti(A.type,A.key,A.props,null,j.mode,L),Rn(w,A),w.return=j,w)}function M(j,w,A,L){return w===null||w.tag!==4||w.stateNode.containerInfo!==A.containerInfo||w.stateNode.implementation!==A.implementation?(w=br(A,j.mode,L),w.return=j,w):(w=n(w,A.children||[]),w.return=j,w)}function _(j,w,A,L,Z){return w===null||w.tag!==7?(w=Ya(A,j.mode,L,Z),w.return=j,w):(w=n(w,A),w.return=j,w)}function H(j,w,A){if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return w=yr(""+w,j.mode,A),w.return=j,w;if(typeof w=="object"&&w!==null){switch(w.$$typeof){case R:return A=Ti(w.type,w.key,w.props,null,j.mode,A),Rn(A,w),A.return=j,A;case B:return w=br(w,j.mode,A),w.return=j,w;case ce:var L=w._init;return w=L(w._payload),H(j,w,A)}if(Ae(w)||je(w))return w=Ya(w,j.mode,A,null),w.return=j,w;if(typeof w.then=="function")return H(j,Gi(w),A);if(w.$$typeof===K)return H(j,Ri(j,w),A);Yi(j,w)}return null}function D(j,w,A,L){var Z=w!==null?w.key:null;if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return Z!==null?null:m(j,w,""+A,L);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case R:return A.key===Z?b(j,w,A,L):null;case B:return A.key===Z?M(j,w,A,L):null;case ce:return Z=A._init,A=Z(A._payload),D(j,w,A,L)}if(Ae(A)||je(A))return Z!==null?null:_(j,w,A,L,null);if(typeof A.then=="function")return D(j,w,Gi(A),L);if(A.$$typeof===K)return D(j,w,Ri(j,A),L);Yi(j,A)}return null}function C(j,w,A,L,Z){if(typeof L=="string"&&L!==""||typeof L=="number"||typeof L=="bigint")return j=j.get(A)||null,m(w,j,""+L,Z);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case R:return j=j.get(L.key===null?A:L.key)||null,b(w,j,L,Z);case B:return j=j.get(L.key===null?A:L.key)||null,M(w,j,L,Z);case ce:var oe=L._init;return L=oe(L._payload),C(j,w,A,L,Z)}if(Ae(L)||je(L))return j=j.get(A)||null,_(w,j,L,Z,null);if(typeof L.then=="function")return C(j,w,A,Gi(L),Z);if(L.$$typeof===K)return C(j,w,A,Ri(w,L),Z);Yi(w,L)}return null}function I(j,w,A,L){for(var Z=null,oe=null,J=w,F=w=0,Qe=null;J!==null&&F<A.length;F++){J.index>F?(Qe=J,J=null):Qe=J.sibling;var he=D(j,J,A[F],L);if(he===null){J===null&&(J=Qe);break}e&&J&&he.alternate===null&&t(j,J),w=i(he,w,F),oe===null?Z=he:oe.sibling=he,oe=he,J=Qe}if(F===A.length)return a(j,J),pe&&Xa(j,F),Z;if(J===null){for(;F<A.length;F++)J=H(j,A[F],L),J!==null&&(w=i(J,w,F),oe===null?Z=J:oe.sibling=J,oe=J);return pe&&Xa(j,F),Z}for(J=l(J);F<A.length;F++)Qe=C(J,j,F,A[F],L),Qe!==null&&(e&&Qe.alternate!==null&&J.delete(Qe.key===null?F:Qe.key),w=i(Qe,w,F),oe===null?Z=Qe:oe.sibling=Qe,oe=Qe);return e&&J.forEach(function(za){return t(j,za)}),pe&&Xa(j,F),Z}function W(j,w,A,L){if(A==null)throw Error(u(151));for(var Z=null,oe=null,J=w,F=w=0,Qe=null,he=A.next();J!==null&&!he.done;F++,he=A.next()){J.index>F?(Qe=J,J=null):Qe=J.sibling;var za=D(j,J,he.value,L);if(za===null){J===null&&(J=Qe);break}e&&J&&za.alternate===null&&t(j,J),w=i(za,w,F),oe===null?Z=za:oe.sibling=za,oe=za,J=Qe}if(he.done)return a(j,J),pe&&Xa(j,F),Z;if(J===null){for(;!he.done;F++,he=A.next())he=H(j,he.value,L),he!==null&&(w=i(he,w,F),oe===null?Z=he:oe.sibling=he,oe=he);return pe&&Xa(j,F),Z}for(J=l(J);!he.done;F++,he=A.next())he=C(J,j,F,he.value,L),he!==null&&(e&&he.alternate!==null&&J.delete(he.key===null?F:he.key),w=i(he,w,F),oe===null?Z=he:oe.sibling=he,oe=he);return e&&J.forEach(function(Og){return t(j,Og)}),pe&&Xa(j,F),Z}function Se(j,w,A,L){if(typeof A=="object"&&A!==null&&A.type===U&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case R:e:{for(var Z=A.key;w!==null;){if(w.key===Z){if(Z=A.type,Z===U){if(w.tag===7){a(j,w.sibling),L=n(w,A.props.children),L.return=j,j=L;break e}}else if(w.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===ce&&Xf(Z)===w.type){a(j,w.sibling),L=n(w,A.props),Rn(L,A),L.return=j,j=L;break e}a(j,w);break}else t(j,w);w=w.sibling}A.type===U?(L=Ya(A.props.children,j.mode,L,A.key),L.return=j,j=L):(L=Ti(A.type,A.key,A.props,null,j.mode,L),Rn(L,A),L.return=j,j=L)}return s(j);case B:e:{for(Z=A.key;w!==null;){if(w.key===Z)if(w.tag===4&&w.stateNode.containerInfo===A.containerInfo&&w.stateNode.implementation===A.implementation){a(j,w.sibling),L=n(w,A.children||[]),L.return=j,j=L;break e}else{a(j,w);break}else t(j,w);w=w.sibling}L=br(A,j.mode,L),L.return=j,j=L}return s(j);case ce:return Z=A._init,A=Z(A._payload),Se(j,w,A,L)}if(Ae(A))return I(j,w,A,L);if(je(A)){if(Z=je(A),typeof Z!="function")throw Error(u(150));return A=Z.call(A),W(j,w,A,L)}if(typeof A.then=="function")return Se(j,w,Gi(A),L);if(A.$$typeof===K)return Se(j,w,Ri(j,A),L);Yi(j,A)}return typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint"?(A=""+A,w!==null&&w.tag===6?(a(j,w.sibling),L=n(w,A),L.return=j,j=L):(a(j,w),L=yr(A,j.mode,L),L.return=j,j=L),s(j)):a(j,w)}return function(j,w,A,L){try{Mn=0;var Z=Se(j,w,A,L);return Rl=null,Z}catch(J){if(J===yn||J===Ci)throw J;var oe=st(29,J,null,j.mode);return oe.lanes=L,oe.return=j,oe}finally{}}}var Dl=Qf(!0),Zf=Qf(!1),Et=N(null),qt=null;function ya(e){var t=e.alternate;X(ke,ke.current&1),X(Et,e),qt===null&&(t===null||Tl.current!==null||t.memoizedState!==null)&&(qt=e)}function Kf(e){if(e.tag===22){if(X(ke,ke.current),X(Et,e),qt===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(qt=e)}}else ba()}function ba(){X(ke,ke.current),X(Et,Et.current)}function It(e){Y(Et),qt===e&&(qt=null),Y(ke)}var ke=N(0);function Vi(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||Gc(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function Fr(e,t,a,l){t=e.memoizedState,a=a(l,t),a=a==null?t:x({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Ir={enqueueSetState:function(e,t,a){e=e._reactInternals;var l=ht(),n=pa(l);n.payload=t,a!=null&&(n.callback=a),t=va(e,n,l),t!==null&&(pt(t,e,l),xn(t,e,l))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var l=ht(),n=pa(l);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=va(e,n,l),t!==null&&(pt(t,e,l),xn(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=ht(),l=pa(a);l.tag=2,t!=null&&(l.callback=t),t=va(e,l,a),t!==null&&(pt(t,e,a),xn(t,e,a))}};function Jf(e,t,a,l,n,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,s):t.prototype&&t.prototype.isPureReactComponent?!sn(a,l)||!sn(n,i):!0}function Pf(e,t,a,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==e&&Ir.enqueueReplaceState(t,t.state,null)}function $a(e,t){var a=t;if("ref"in t){a={};for(var l in t)l!=="ref"&&(a[l]=t[l])}if(e=e.defaultProps){a===t&&(a=x({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}var Xi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Wf(e){Xi(e)}function $f(e){console.error(e)}function Ff(e){Xi(e)}function Qi(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function If(e,t,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function ec(e,t,a){return a=pa(a),a.tag=3,a.payload={element:null},a.callback=function(){Qi(e,t)},a}function ed(e){return e=pa(e),e.tag=3,e}function td(e,t,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var i=l.value;e.payload=function(){return n(i)},e.callback=function(){If(t,a,l)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){If(t,a,l),typeof n!="function"&&(ja===null?ja=new Set([this]):ja.add(this));var m=l.stack;this.componentDidCatch(l.value,{componentStack:m!==null?m:""})})}function Ov(e,t,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=a.alternate,t!==null&&pn(t,a,n,!0),a=Et.current,a!==null){switch(a.tag){case 13:return qt===null?Tc():a.alternate===null&&ze===0&&(ze=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===Dr?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([l]):t.add(l),Ac(e,l,n)),!1;case 22:return a.flags|=65536,l===Dr?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([l]):a.add(l)),Ac(e,l,n)),!1}throw Error(u(435,a.tag))}return Ac(e,l,n),Tc(),!1}if(pe)return t=Et.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,l!==wr&&(e=Error(u(422),{cause:l}),hn(bt(e,a)))):(l!==wr&&(t=Error(u(423),{cause:l}),hn(bt(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=bt(l,a),n=ec(e.stateNode,l,n),_r(e,n),ze!==4&&(ze=2)),!1;var i=Error(u(520),{cause:l});if(i=bt(i,a),Nn===null?Nn=[i]:Nn.push(i),ze!==4&&(ze=2),t===null)return!0;l=bt(l,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=ec(a.stateNode,l,e),_r(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(ja===null||!ja.has(i))))return a.flags|=65536,n&=-n,a.lanes|=n,n=ed(n),td(n,e,a,l),_r(a,n),!1}a=a.return}while(a!==null);return!1}var ad=Error(u(461)),Ve=!1;function Ze(e,t,a,l){t.child=e===null?Zf(t,null,a,l):Dl(t,e.child,a,l)}function ld(e,t,a,l,n){a=a.render;var i=t.ref;if("ref"in l){var s={};for(var m in l)m!=="ref"&&(s[m]=l[m])}else s=l;return Ja(t),l=Br(e,t,a,s,i,n),m=Ur(),e!==null&&!Ve?(qr(e,t,n),ea(e,t,n)):(pe&&m&&xr(t),t.flags|=1,Ze(e,t,l,n),t.child)}function nd(e,t,a,l,n){if(e===null){var i=a.type;return typeof i=="function"&&!gr(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,id(e,t,i,l,n)):(e=Ti(a.type,null,l,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!cc(e,n)){var s=i.memoizedProps;if(a=a.compare,a=a!==null?a:sn,a(s,l)&&e.ref===t.ref)return ea(e,t,n)}return t.flags|=1,e=Kt(i,l),e.ref=t.ref,e.return=t,t.child=e}function id(e,t,a,l,n){if(e!==null){var i=e.memoizedProps;if(sn(i,l)&&e.ref===t.ref)if(Ve=!1,t.pendingProps=l=i,cc(e,n))(e.flags&131072)!==0&&(Ve=!0);else return t.lanes=e.lanes,ea(e,t,n)}return tc(e,t,a,l,n)}function od(e,t,a){var l=t.pendingProps,n=l.children,i=e!==null?e.memoizedState:null;if(l.mode==="hidden"){if((t.flags&128)!==0){if(l=i!==null?i.baseLanes|a:a,e!==null){for(n=t.child=e.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;t.childLanes=i&~l}else t.childLanes=0,t.child=null;return rd(e,t,l,a)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Di(t,i!==null?i.cachePool:null),i!==null?nf(t,i):Lr(),Kf(t);else return t.lanes=t.childLanes=536870912,rd(e,t,i!==null?i.baseLanes|a:a,a)}else i!==null?(Di(t,i.cachePool),nf(t,i),ba(),t.memoizedState=null):(e!==null&&Di(t,null),Lr(),ba());return Ze(e,t,n,a),t.child}function rd(e,t,a,l){var n=Rr();return n=n===null?null:{parent:qe._currentValue,pool:n},t.memoizedState={baseLanes:a,cachePool:n},e!==null&&Di(t,null),Lr(),Kf(t),e!==null&&pn(e,t,l,!0),null}function Zi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(u(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function tc(e,t,a,l,n){return Ja(t),a=Br(e,t,a,l,void 0,n),l=Ur(),e!==null&&!Ve?(qr(e,t,n),ea(e,t,n)):(pe&&l&&xr(t),t.flags|=1,Ze(e,t,a,n),t.child)}function cd(e,t,a,l,n,i){return Ja(t),t.updateQueue=null,a=rf(t,l,a,n),of(e),l=Ur(),e!==null&&!Ve?(qr(e,t,i),ea(e,t,i)):(pe&&l&&xr(t),t.flags|=1,Ze(e,t,a,i),t.child)}function ud(e,t,a,l,n){if(Ja(t),t.stateNode===null){var i=bl,s=a.contextType;typeof s=="object"&&s!==null&&(i=$e(s)),i=new a(l,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ir,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=l,i.state=t.memoizedState,i.refs={},Cr(t),s=a.contextType,i.context=typeof s=="object"&&s!==null?$e(s):bl,i.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(Fr(t,a,s,l),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&Ir.enqueueReplaceState(i,i.state,null),wn(t,l,i,n),Sn(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){i=t.stateNode;var m=t.memoizedProps,b=$a(a,m);i.props=b;var M=i.context,_=a.contextType;s=bl,typeof _=="object"&&_!==null&&(s=$e(_));var H=a.getDerivedStateFromProps;_=typeof H=="function"||typeof i.getSnapshotBeforeUpdate=="function",m=t.pendingProps!==m,_||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(m||M!==s)&&Pf(t,i,l,s),ha=!1;var D=t.memoizedState;i.state=D,wn(t,l,i,n),Sn(),M=t.memoizedState,m||D!==M||ha?(typeof H=="function"&&(Fr(t,a,H,l),M=t.memoizedState),(b=ha||Jf(t,a,b,l,D,M,s))?(_||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=M),i.props=l,i.state=M,i.context=s,l=b):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{i=t.stateNode,Or(e,t),s=t.memoizedProps,_=$a(a,s),i.props=_,H=t.pendingProps,D=i.context,M=a.contextType,b=bl,typeof M=="object"&&M!==null&&(b=$e(M)),m=a.getDerivedStateFromProps,(M=typeof m=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==H||D!==b)&&Pf(t,i,l,b),ha=!1,D=t.memoizedState,i.state=D,wn(t,l,i,n),Sn();var C=t.memoizedState;s!==H||D!==C||ha||e!==null&&e.dependencies!==null&&Mi(e.dependencies)?(typeof m=="function"&&(Fr(t,a,m,l),C=t.memoizedState),(_=ha||Jf(t,a,_,l,D,C,b)||e!==null&&e.dependencies!==null&&Mi(e.dependencies))?(M||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,C,b),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,C,b)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&D===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&D===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=C),i.props=l,i.state=C,i.context=b,l=_):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&D===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&D===e.memoizedState||(t.flags|=1024),l=!1)}return i=l,Zi(e,t),l=(t.flags&128)!==0,i||l?(i=t.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&l?(t.child=Dl(t,e.child,null,n),t.child=Dl(t,null,a,n)):Ze(e,t,a,n),t.memoizedState=i.state,e=t.child):e=ea(e,t,n),e}function sd(e,t,a,l){return mn(),t.flags|=256,Ze(e,t,a,l),t.child}var ac={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function lc(e){return{baseLanes:e,cachePool:Ws()}}function nc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Tt),e}function fd(e,t,a){var l=t.pendingProps,n=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(ke.current&2)!==0),s&&(n=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(pe){if(n?ya(t):ba(),pe){var m=_e,b;if(b=m){e:{for(b=m,m=Ut;b.nodeType!==8;){if(!m){m=null;break e}if(b=Ot(b.nextSibling),b===null){m=null;break e}}m=b}m!==null?(t.memoizedState={dehydrated:m,treeContext:Va!==null?{id:Jt,overflow:Pt}:null,retryLane:536870912,hydrationErrors:null},b=st(18,null,null,0),b.stateNode=m,b.return=t,t.child=b,et=t,_e=null,b=!0):b=!1}b||Za(t)}if(m=t.memoizedState,m!==null&&(m=m.dehydrated,m!==null))return Gc(m)?t.lanes=32:t.lanes=536870912,null;It(t)}return m=l.children,l=l.fallback,n?(ba(),n=t.mode,m=Ki({mode:"hidden",children:m},n),l=Ya(l,n,a,null),m.return=t,l.return=t,m.sibling=l,t.child=m,n=t.child,n.memoizedState=lc(a),n.childLanes=nc(e,s,a),t.memoizedState=ac,l):(ya(t),ic(t,m))}if(b=e.memoizedState,b!==null&&(m=b.dehydrated,m!==null)){if(i)t.flags&256?(ya(t),t.flags&=-257,t=oc(e,t,a)):t.memoizedState!==null?(ba(),t.child=e.child,t.flags|=128,t=null):(ba(),n=l.fallback,m=t.mode,l=Ki({mode:"visible",children:l.children},m),n=Ya(n,m,a,null),n.flags|=2,l.return=t,n.return=t,l.sibling=n,t.child=l,Dl(t,e.child,null,a),l=t.child,l.memoizedState=lc(a),l.childLanes=nc(e,s,a),t.memoizedState=ac,t=n);else if(ya(t),Gc(m)){if(s=m.nextSibling&&m.nextSibling.dataset,s)var M=s.dgst;s=M,l=Error(u(419)),l.stack="",l.digest=s,hn({value:l,source:null,stack:null}),t=oc(e,t,a)}else if(Ve||pn(e,t,a,!1),s=(a&e.childLanes)!==0,Ve||s){if(s=Te,s!==null&&(l=a&-a,l=(l&42)!==0?1:Yo(l),l=(l&(s.suspendedLanes|a))!==0?0:l,l!==0&&l!==b.retryLane))throw b.retryLane=l,yl(e,l),pt(s,e,l),ad;m.data==="$?"||Tc(),t=oc(e,t,a)}else m.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=b.treeContext,_e=Ot(m.nextSibling),et=t,pe=!0,Qa=null,Ut=!1,e!==null&&(St[wt++]=Jt,St[wt++]=Pt,St[wt++]=Va,Jt=e.id,Pt=e.overflow,Va=t),t=ic(t,l.children),t.flags|=4096);return t}return n?(ba(),n=l.fallback,m=t.mode,b=e.child,M=b.sibling,l=Kt(b,{mode:"hidden",children:l.children}),l.subtreeFlags=b.subtreeFlags&65011712,M!==null?n=Kt(M,n):(n=Ya(n,m,a,null),n.flags|=2),n.return=t,l.return=t,l.sibling=n,t.child=l,l=n,n=t.child,m=e.child.memoizedState,m===null?m=lc(a):(b=m.cachePool,b!==null?(M=qe._currentValue,b=b.parent!==M?{parent:M,pool:M}:b):b=Ws(),m={baseLanes:m.baseLanes|a,cachePool:b}),n.memoizedState=m,n.childLanes=nc(e,s,a),t.memoizedState=ac,l):(ya(t),a=e.child,e=a.sibling,a=Kt(a,{mode:"visible",children:l.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function ic(e,t){return t=Ki({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ki(e,t){return e=st(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function oc(e,t,a){return Dl(t,e.child,null,a),e=ic(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function dd(e,t,a){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),Tr(e.return,t,a)}function rc(e,t,a,l,n){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=l,i.tail=a,i.tailMode=n)}function md(e,t,a){var l=t.pendingProps,n=l.revealOrder,i=l.tail;if(Ze(e,t,l.children,a),l=ke.current,(l&2)!==0)l=l&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&dd(e,a,t);else if(e.tag===19)dd(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}l&=1}switch(X(ke,l),n){case"forwards":for(a=t.child,n=null;a!==null;)e=a.alternate,e!==null&&Vi(e)===null&&(n=a),a=a.sibling;a=n,a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),rc(t,!1,n,a,i);break;case"backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Vi(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}rc(t,!0,a,null,i);break;case"together":rc(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ea(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Ta|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(pn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,a=Kt(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Kt(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function cc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Mi(e)))}function _v(e,t,a){switch(t.tag){case 3:Me(t,t.stateNode.containerInfo),ma(t,qe,e.memoizedState.cache),mn();break;case 27:case 5:Bo(t);break;case 4:Me(t,t.stateNode.containerInfo);break;case 10:ma(t,t.type,t.memoizedProps.value);break;case 13:var l=t.memoizedState;if(l!==null)return l.dehydrated!==null?(ya(t),t.flags|=128,null):(a&t.child.childLanes)!==0?fd(e,t,a):(ya(t),e=ea(e,t,a),e!==null?e.sibling:null);ya(t);break;case 19:var n=(e.flags&128)!==0;if(l=(a&t.childLanes)!==0,l||(pn(e,t,a,!1),l=(a&t.childLanes)!==0),n){if(l)return md(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),X(ke,ke.current),l)break;return null;case 22:case 23:return t.lanes=0,od(e,t,a);case 24:ma(t,qe,e.memoizedState.cache)}return ea(e,t,a)}function hd(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ve=!0;else{if(!cc(e,a)&&(t.flags&128)===0)return Ve=!1,_v(e,t,a);Ve=(e.flags&131072)!==0}else Ve=!1,pe&&(t.flags&1048576)!==0&&Vs(t,Ai,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var l=t.elementType,n=l._init;if(l=n(l._payload),t.type=l,typeof l=="function")gr(l)?(e=$a(l,e),t.tag=1,t=ud(null,t,l,e,a)):(t.tag=0,t=tc(null,t,l,e,a));else{if(l!=null){if(n=l.$$typeof,n===ae){t.tag=11,t=ld(null,t,l,e,a);break e}else if(n===re){t.tag=14,t=nd(null,t,l,e,a);break e}}throw t=Pe(l)||l,Error(u(306,t,""))}}return t;case 0:return tc(e,t,t.type,t.pendingProps,a);case 1:return l=t.type,n=$a(l,t.pendingProps),ud(e,t,l,n,a);case 3:e:{if(Me(t,t.stateNode.containerInfo),e===null)throw Error(u(387));l=t.pendingProps;var i=t.memoizedState;n=i.element,Or(e,t),wn(t,l,null,a);var s=t.memoizedState;if(l=s.cache,ma(t,qe,l),l!==i.cache&&jr(t,[qe],a,!0),Sn(),l=s.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=sd(e,t,l,a);break e}else if(l!==n){n=bt(Error(u(424)),t),hn(n),t=sd(e,t,l,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(_e=Ot(e.firstChild),et=t,pe=!0,Qa=null,Ut=!0,a=Zf(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(mn(),l===n){t=ea(e,t,a);break e}Ze(e,t,l,a)}t=t.child}return t;case 26:return Zi(e,t),e===null?(a=ym(t.type,null,t.pendingProps,null))?t.memoizedState=a:pe||(a=t.type,e=t.pendingProps,l=ro(te.current).createElement(a),l[We]=t,l[tt]=e,Je(l,a,e),Ye(l),t.stateNode=l):t.memoizedState=ym(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Bo(t),e===null&&pe&&(l=t.stateNode=pm(t.type,t.pendingProps,te.current),et=t,Ut=!0,n=_e,Ra(t.type)?(Yc=n,_e=Ot(l.firstChild)):_e=n),Ze(e,t,t.pendingProps.children,a),Zi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&pe&&((n=l=_e)&&(l=og(l,t.type,t.pendingProps,Ut),l!==null?(t.stateNode=l,et=t,_e=Ot(l.firstChild),Ut=!1,n=!0):n=!1),n||Za(t)),Bo(t),n=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,l=i.children,Uc(n,i)?l=null:s!==null&&Uc(n,s)&&(t.flags|=32),t.memoizedState!==null&&(n=Br(e,t,Tv,null,null,a),Xn._currentValue=n),Zi(e,t),Ze(e,t,l,a),t.child;case 6:return e===null&&pe&&((e=a=_e)&&(a=rg(a,t.pendingProps,Ut),a!==null?(t.stateNode=a,et=t,_e=null,e=!0):e=!1),e||Za(t)),null;case 13:return fd(e,t,a);case 4:return Me(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=Dl(t,null,l,a):Ze(e,t,l,a),t.child;case 11:return ld(e,t,t.type,t.pendingProps,a);case 7:return Ze(e,t,t.pendingProps,a),t.child;case 8:return Ze(e,t,t.pendingProps.children,a),t.child;case 12:return Ze(e,t,t.pendingProps.children,a),t.child;case 10:return l=t.pendingProps,ma(t,t.type,l.value),Ze(e,t,l.children,a),t.child;case 9:return n=t.type._context,l=t.pendingProps.children,Ja(t),n=$e(n),l=l(n),t.flags|=1,Ze(e,t,l,a),t.child;case 14:return nd(e,t,t.type,t.pendingProps,a);case 15:return id(e,t,t.type,t.pendingProps,a);case 19:return md(e,t,a);case 31:return l=t.pendingProps,a=t.mode,l={mode:l.mode,children:l.children},e===null?(a=Ki(l,a),a.ref=t.ref,t.child=a,a.return=t,t=a):(a=Kt(e.child,l),a.ref=t.ref,t.child=a,a.return=t,t=a),t;case 22:return od(e,t,a);case 24:return Ja(t),l=$e(qe),e===null?(n=Rr(),n===null&&(n=Te,i=Ar(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=a),n=i),t.memoizedState={parent:l,cache:n},Cr(t),ma(t,qe,n)):((e.lanes&a)!==0&&(Or(e,t),wn(t,null,null,a),Sn()),n=e.memoizedState,i=t.memoizedState,n.parent!==l?(n={parent:l,cache:l},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),ma(t,qe,l)):(l=i.cache,ma(t,qe,l),l!==n.cache&&jr(t,[qe],a,!0))),Ze(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function ta(e){e.flags|=4}function pd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Em(t)){if(t=Et.current,t!==null&&((de&4194048)===de?qt!==null:(de&62914560)!==de&&(de&536870912)===0||t!==qt))throw bn=Dr,$s;e.flags|=8192}}function Ji(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Zu():536870912,e.lanes|=t,zl|=t)}function Dn(e,t){if(!pe)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function Oe(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&65011712,l|=n.flags&65011712,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=a,t}function zv(e,t,a){var l=t.pendingProps;switch(Sr(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Oe(t),null;case 1:return Oe(t),null;case 3:return a=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),$t(qe),ua(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(dn(t)?ta(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Zs())),Oe(t),null;case 26:return a=t.memoizedState,e===null?(ta(t),a!==null?(Oe(t),pd(t,a)):(Oe(t),t.flags&=-16777217)):a?a!==e.memoizedState?(ta(t),Oe(t),pd(t,a)):(Oe(t),t.flags&=-16777217):(e.memoizedProps!==l&&ta(t),Oe(t),t.flags&=-16777217),null;case 27:ii(t),a=te.current;var n=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==l&&ta(t);else{if(!l){if(t.stateNode===null)throw Error(u(166));return Oe(t),null}e=P.current,dn(t)?Xs(t):(e=pm(n,l,a),t.stateNode=e,ta(t))}return Oe(t),null;case 5:if(ii(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&ta(t);else{if(!l){if(t.stateNode===null)throw Error(u(166));return Oe(t),null}if(e=P.current,dn(t))Xs(t);else{switch(n=ro(te.current),e){case 1:e=n.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:e=n.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":e=n.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":e=n.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":e=n.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof l.is=="string"?n.createElement("select",{is:l.is}):n.createElement("select"),l.multiple?e.multiple=!0:l.size&&(e.size=l.size);break;default:e=typeof l.is=="string"?n.createElement(a,{is:l.is}):n.createElement(a)}}e[We]=t,e[tt]=l;e:for(n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.tag!==27&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}t.stateNode=e;e:switch(Je(e,a,l),a){case"button":case"input":case"select":case"textarea":e=!!l.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&ta(t)}}return Oe(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&ta(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(u(166));if(e=te.current,dn(t)){if(e=t.stateNode,a=t.memoizedProps,l=null,n=et,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[We]=t,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||cm(e.nodeValue,a)),e||Za(t)}else e=ro(e).createTextNode(l),e[We]=t,t.stateNode=e}return Oe(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=dn(t),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(u(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(u(317));n[We]=t}else mn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Oe(t),n=!1}else n=Zs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(It(t),t):(It(t),null)}if(It(t),(t.flags&128)!==0)return t.lanes=a,t;if(a=l!==null,e=e!==null&&e.memoizedState!==null,a){l=t.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool);var i=null;l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==n&&(l.flags|=2048)}return a!==e&&a&&(t.child.flags|=8192),Ji(t,t.updateQueue),Oe(t),null;case 4:return ua(),e===null&&zc(t.stateNode.containerInfo),Oe(t),null;case 10:return $t(t.type),Oe(t),null;case 19:if(Y(ke),n=t.memoizedState,n===null)return Oe(t),null;if(l=(t.flags&128)!==0,i=n.rendering,i===null)if(l)Dn(n,!1);else{if(ze!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Vi(e),i!==null){for(t.flags|=128,Dn(n,!1),e=i.updateQueue,t.updateQueue=e,Ji(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Ys(a,e),a=a.sibling;return X(ke,ke.current&1|2),t.child}e=e.sibling}n.tail!==null&&Bt()>$i&&(t.flags|=128,l=!0,Dn(n,!1),t.lanes=4194304)}else{if(!l)if(e=Vi(i),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,Ji(t,e),Dn(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!pe)return Oe(t),null}else 2*Bt()-n.renderingStartTime>$i&&a!==536870912&&(t.flags|=128,l=!0,Dn(n,!1),t.lanes=4194304);n.isBackwards?(i.sibling=t.child,t.child=i):(e=n.last,e!==null?e.sibling=i:t.child=i,n.last=i)}return n.tail!==null?(t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=Bt(),t.sibling=null,e=ke.current,X(ke,l?e&1|2:e&1),t):(Oe(t),null);case 22:case 23:return It(t),Nr(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(a&536870912)!==0&&(t.flags&128)===0&&(Oe(t),t.subtreeFlags&6&&(t.flags|=8192)):Oe(t),a=t.updateQueue,a!==null&&Ji(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(t.flags|=2048),e!==null&&Y(Pa),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),$t(qe),Oe(t),null;case 25:return null;case 30:return null}throw Error(u(156,t.tag))}function Lv(e,t){switch(Sr(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return $t(qe),ua(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ii(t),null;case 13:if(It(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));mn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Y(ke),null;case 4:return ua(),null;case 10:return $t(t.type),null;case 22:case 23:return It(t),Nr(),e!==null&&Y(Pa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return $t(qe),null;case 25:return null;default:return null}}function vd(e,t){switch(Sr(t),t.tag){case 3:$t(qe),ua();break;case 26:case 27:case 5:ii(t);break;case 4:ua();break;case 13:It(t);break;case 19:Y(ke);break;case 10:$t(t.type);break;case 22:case 23:It(t),Nr(),e!==null&&Y(Pa);break;case 24:$t(qe)}}function Cn(e,t){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&e)===e){l=void 0;var i=a.create,s=a.inst;l=i(),s.destroy=l}a=a.next}while(a!==n)}}catch(m){Ee(t,t.return,m)}}function xa(e,t,a){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var i=n.next;l=i;do{if((l.tag&e)===e){var s=l.inst,m=s.destroy;if(m!==void 0){s.destroy=void 0,n=t;var b=a,M=m;try{M()}catch(_){Ee(n,b,_)}}}l=l.next}while(l!==i)}}catch(_){Ee(t,t.return,_)}}function gd(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{lf(t,a)}catch(l){Ee(e,e.return,l)}}}function yd(e,t,a){a.props=$a(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){Ee(e,t,l)}}function On(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(n){Ee(e,t,n)}}function kt(e,t){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){Ee(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){Ee(e,t,n)}else a.current=null}function bd(e){var t=e.type,a=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break e;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){Ee(e,e.return,n)}}function uc(e,t,a){try{var l=e.stateNode;tg(l,e.type,a,t),l[tt]=t}catch(n){Ee(e,e.return,n)}}function xd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ra(e.type)||e.tag===4}function sc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||xd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ra(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function fc(e,t,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=oo));else if(l!==4&&(l===27&&Ra(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(fc(e,t,a),e=e.sibling;e!==null;)fc(e,t,a),e=e.sibling}function Pi(e,t,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(l!==4&&(l===27&&Ra(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Pi(e,t,a),e=e.sibling;e!==null;)Pi(e,t,a),e=e.sibling}function Sd(e){var t=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Je(t,l,a),t[We]=e,t[tt]=a}catch(i){Ee(e,e.return,i)}}var aa=!1,Ne=!1,dc=!1,wd=typeof WeakSet=="function"?WeakSet:Set,Xe=null;function Nv(e,t){if(e=e.containerInfo,Hc=ho,e=_s(e),sr(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var n=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch(W){a=null;break e}var s=0,m=-1,b=-1,M=0,_=0,H=e,D=null;t:for(;;){for(var C;H!==a||n!==0&&H.nodeType!==3||(m=s+n),H!==i||l!==0&&H.nodeType!==3||(b=s+l),H.nodeType===3&&(s+=H.nodeValue.length),(C=H.firstChild)!==null;)D=H,H=C;for(;;){if(H===e)break t;if(D===a&&++M===n&&(m=s),D===i&&++_===l&&(b=s),(C=H.nextSibling)!==null)break;H=D,D=H.parentNode}H=C}a=m===-1||b===-1?null:{start:m,end:b}}else a=null}a=a||{start:0,end:0}}else a=null;for(Bc={focusedElem:e,selectionRange:a},ho=!1,Xe=t;Xe!==null;)if(t=Xe,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,Xe=e;else for(;Xe!==null;){switch(t=Xe,i=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,a=t,n=i.memoizedProps,i=i.memoizedState,l=a.stateNode;try{var I=$a(a.type,n,a.elementType===a.type);e=l.getSnapshotBeforeUpdate(I,i),l.__reactInternalSnapshotBeforeUpdate=e}catch(W){Ee(a,a.return,W)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)kc(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":kc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(u(163))}if(e=t.sibling,e!==null){e.return=t.return,Xe=e;break}Xe=t.return}}function Ed(e,t,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:Sa(e,a),l&4&&Cn(5,a);break;case 1:if(Sa(e,a),l&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){Ee(a,a.return,s)}else{var n=$a(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Ee(a,a.return,s)}}l&64&&gd(a),l&512&&On(a,a.return);break;case 3:if(Sa(e,a),l&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{lf(e,t)}catch(s){Ee(a,a.return,s)}}break;case 27:t===null&&l&4&&Sd(a);case 26:case 5:Sa(e,a),t===null&&l&4&&bd(a),l&512&&On(a,a.return);break;case 12:Sa(e,a);break;case 13:Sa(e,a),l&4&&Ad(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Xv.bind(null,a),cg(e,a))));break;case 22:if(l=a.memoizedState!==null||aa,!l){t=t!==null&&t.memoizedState!==null||Ne,n=aa;var i=Ne;aa=l,(Ne=t)&&!i?wa(e,a,(a.subtreeFlags&8772)!==0):Sa(e,a),aa=n,Ne=i}break;case 30:break;default:Sa(e,a)}}function Td(e){var t=e.alternate;t!==null&&(e.alternate=null,Td(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Qo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Re=null,nt=!1;function la(e,t,a){for(a=a.child;a!==null;)jd(e,t,a),a=a.sibling}function jd(e,t,a){if(rt&&typeof rt.onCommitFiberUnmount=="function")try{rt.onCommitFiberUnmount($l,a)}catch(i){}switch(a.tag){case 26:Ne||kt(a,t),la(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ne||kt(a,t);var l=Re,n=nt;Ra(a.type)&&(Re=a.stateNode,nt=!1),la(e,t,a),kn(a.stateNode),Re=l,nt=n;break;case 5:Ne||kt(a,t);case 6:if(l=Re,n=nt,Re=null,la(e,t,a),Re=l,nt=n,Re!==null)if(nt)try{(Re.nodeType===9?Re.body:Re.nodeName==="HTML"?Re.ownerDocument.body:Re).removeChild(a.stateNode)}catch(i){Ee(a,t,i)}else try{Re.removeChild(a.stateNode)}catch(i){Ee(a,t,i)}break;case 18:Re!==null&&(nt?(e=Re,mm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Jn(e)):mm(Re,a.stateNode));break;case 4:l=Re,n=nt,Re=a.stateNode.containerInfo,nt=!0,la(e,t,a),Re=l,nt=n;break;case 0:case 11:case 14:case 15:Ne||xa(2,a,t),Ne||xa(4,a,t),la(e,t,a);break;case 1:Ne||(kt(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"&&yd(a,t,l)),la(e,t,a);break;case 21:la(e,t,a);break;case 22:Ne=(l=Ne)||a.memoizedState!==null,la(e,t,a),Ne=l;break;default:la(e,t,a)}}function Ad(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Jn(e)}catch(a){Ee(t,t.return,a)}}function Hv(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new wd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new wd),t;default:throw Error(u(435,e.tag))}}function mc(e,t){var a=Hv(e);t.forEach(function(l){var n=Qv.bind(null,e,l);a.has(l)||(a.add(l),l.then(n,n))})}function ft(e,t){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l],i=e,s=t,m=s;e:for(;m!==null;){switch(m.tag){case 27:if(Ra(m.type)){Re=m.stateNode,nt=!1;break e}break;case 5:Re=m.stateNode,nt=!1;break e;case 3:case 4:Re=m.stateNode.containerInfo,nt=!0;break e}m=m.return}if(Re===null)throw Error(u(160));jd(i,s,n),Re=null,nt=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)Md(t,e),t=t.sibling}var Ct=null;function Md(e,t){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ft(t,e),dt(e),l&4&&(xa(3,e,e.return),Cn(3,e),xa(5,e,e.return));break;case 1:ft(t,e),dt(e),l&512&&(Ne||a===null||kt(a,a.return)),l&64&&aa&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?l:a.concat(l))));break;case 26:var n=Ct;if(ft(t,e),dt(e),l&512&&(Ne||a===null||kt(a,a.return)),l&4){var i=a!==null?a.memoizedState:null;if(l=e.memoizedState,a===null)if(l===null)if(e.stateNode===null){e:{l=e.type,a=e.memoizedProps,n=n.ownerDocument||n;t:switch(l){case"title":i=n.getElementsByTagName("title")[0],(!i||i[en]||i[We]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=n.createElement(l),n.head.insertBefore(i,n.querySelector("head > title"))),Je(i,l,a),i[We]=e,Ye(i),l=i;break e;case"link":var s=Sm("link","href",n).get(l+(a.href||""));if(s){for(var m=0;m<s.length;m++)if(i=s[m],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(m,1);break t}}i=n.createElement(l),Je(i,l,a),n.head.appendChild(i);break;case"meta":if(s=Sm("meta","content",n).get(l+(a.content||""))){for(m=0;m<s.length;m++)if(i=s[m],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(m,1);break t}}i=n.createElement(l),Je(i,l,a),n.head.appendChild(i);break;default:throw Error(u(468,l))}i[We]=e,Ye(i),l=i}e.stateNode=l}else wm(n,e.type,e.stateNode);else e.stateNode=xm(n,l,e.memoizedProps);else i!==l?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,l===null?wm(n,e.type,e.stateNode):xm(n,l,e.memoizedProps)):l===null&&e.stateNode!==null&&uc(e,e.memoizedProps,a.memoizedProps)}break;case 27:ft(t,e),dt(e),l&512&&(Ne||a===null||kt(a,a.return)),a!==null&&l&4&&uc(e,e.memoizedProps,a.memoizedProps);break;case 5:if(ft(t,e),dt(e),l&512&&(Ne||a===null||kt(a,a.return)),e.flags&32){n=e.stateNode;try{fl(n,"")}catch(C){Ee(e,e.return,C)}}l&4&&e.stateNode!=null&&(n=e.memoizedProps,uc(e,n,a!==null?a.memoizedProps:n)),l&1024&&(dc=!0);break;case 6:if(ft(t,e),dt(e),l&4){if(e.stateNode===null)throw Error(u(162));l=e.memoizedProps,a=e.stateNode;try{a.nodeValue=l}catch(C){Ee(e,e.return,C)}}break;case 3:if(so=null,n=Ct,Ct=co(t.containerInfo),ft(t,e),Ct=n,dt(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Jn(t.containerInfo)}catch(C){Ee(e,e.return,C)}dc&&(dc=!1,Rd(e));break;case 4:l=Ct,Ct=co(e.stateNode.containerInfo),ft(t,e),dt(e),Ct=l;break;case 12:ft(t,e),dt(e);break;case 13:ft(t,e),dt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(bc=Bt()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,mc(e,l)));break;case 22:n=e.memoizedState!==null;var b=a!==null&&a.memoizedState!==null,M=aa,_=Ne;if(aa=M||n,Ne=_||b,ft(t,e),Ne=_,aa=M,dt(e),l&8192)e:for(t=e.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(a===null||b||aa||Ne||Fa(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){b=a=t;try{if(i=b.stateNode,n)s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{m=b.stateNode;var H=b.memoizedProps.style,D=H!=null&&H.hasOwnProperty("display")?H.display:null;m.style.display=D==null||typeof D=="boolean"?"":(""+D).trim()}}catch(C){Ee(b,b.return,C)}}}else if(t.tag===6){if(a===null){b=t;try{b.stateNode.nodeValue=n?"":b.memoizedProps}catch(C){Ee(b,b.return,C)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}l&4&&(l=e.updateQueue,l!==null&&(a=l.retryQueue,a!==null&&(l.retryQueue=null,mc(e,a))));break;case 19:ft(t,e),dt(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,mc(e,l)));break;case 30:break;case 21:break;default:ft(t,e),dt(e)}}function dt(e){var t=e.flags;if(t&2){try{for(var a,l=e.return;l!==null;){if(xd(l)){a=l;break}l=l.return}if(a==null)throw Error(u(160));switch(a.tag){case 27:var n=a.stateNode,i=sc(e);Pi(e,i,n);break;case 5:var s=a.stateNode;a.flags&32&&(fl(s,""),a.flags&=-33);var m=sc(e);Pi(e,m,s);break;case 3:case 4:var b=a.stateNode.containerInfo,M=sc(e);fc(e,M,b);break;default:throw Error(u(161))}}catch(_){Ee(e,e.return,_)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Rd(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Rd(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Sa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Ed(e,t.alternate,t),t=t.sibling}function Fa(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:xa(4,t,t.return),Fa(t);break;case 1:kt(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&yd(t,t.return,a),Fa(t);break;case 27:kn(t.stateNode);case 26:case 5:kt(t,t.return),Fa(t);break;case 22:t.memoizedState===null&&Fa(t);break;case 30:Fa(t);break;default:Fa(t)}e=e.sibling}}function wa(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var l=t.alternate,n=e,i=t,s=i.flags;switch(i.tag){case 0:case 11:case 15:wa(n,i,a),Cn(4,i);break;case 1:if(wa(n,i,a),l=i,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(M){Ee(l,l.return,M)}if(l=i,n=l.updateQueue,n!==null){var m=l.stateNode;try{var b=n.shared.hiddenCallbacks;if(b!==null)for(n.shared.hiddenCallbacks=null,n=0;n<b.length;n++)af(b[n],m)}catch(M){Ee(l,l.return,M)}}a&&s&64&&gd(i),On(i,i.return);break;case 27:Sd(i);case 26:case 5:wa(n,i,a),a&&l===null&&s&4&&bd(i),On(i,i.return);break;case 12:wa(n,i,a);break;case 13:wa(n,i,a),a&&s&4&&Ad(n,i);break;case 22:i.memoizedState===null&&wa(n,i,a),On(i,i.return);break;case 30:break;default:wa(n,i,a)}t=t.sibling}}function hc(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&vn(a))}function pc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&vn(e))}function Gt(e,t,a,l){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dd(e,t,a,l),t=t.sibling}function Dd(e,t,a,l){var n=t.flags;switch(t.tag){case 0:case 11:case 15:Gt(e,t,a,l),n&2048&&Cn(9,t);break;case 1:Gt(e,t,a,l);break;case 3:Gt(e,t,a,l),n&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&vn(e)));break;case 12:if(n&2048){Gt(e,t,a,l),e=t.stateNode;try{var i=t.memoizedProps,s=i.id,m=i.onPostCommit;typeof m=="function"&&m(s,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(b){Ee(t,t.return,b)}}else Gt(e,t,a,l);break;case 13:Gt(e,t,a,l);break;case 23:break;case 22:i=t.stateNode,s=t.alternate,t.memoizedState!==null?i._visibility&2?Gt(e,t,a,l):_n(e,t):i._visibility&2?Gt(e,t,a,l):(i._visibility|=2,Cl(e,t,a,l,(t.subtreeFlags&10256)!==0)),n&2048&&hc(s,t);break;case 24:Gt(e,t,a,l),n&2048&&pc(t.alternate,t);break;default:Gt(e,t,a,l)}}function Cl(e,t,a,l,n){for(n=n&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var i=e,s=t,m=a,b=l,M=s.flags;switch(s.tag){case 0:case 11:case 15:Cl(i,s,m,b,n),Cn(8,s);break;case 23:break;case 22:var _=s.stateNode;s.memoizedState!==null?_._visibility&2?Cl(i,s,m,b,n):_n(i,s):(_._visibility|=2,Cl(i,s,m,b,n)),n&&M&2048&&hc(s.alternate,s);break;case 24:Cl(i,s,m,b,n),n&&M&2048&&pc(s.alternate,s);break;default:Cl(i,s,m,b,n)}t=t.sibling}}function _n(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,l=t,n=l.flags;switch(l.tag){case 22:_n(a,l),n&2048&&hc(l.alternate,l);break;case 24:_n(a,l),n&2048&&pc(l.alternate,l);break;default:_n(a,l)}t=t.sibling}}var zn=8192;function Ol(e){if(e.subtreeFlags&zn)for(e=e.child;e!==null;)Cd(e),e=e.sibling}function Cd(e){switch(e.tag){case 26:Ol(e),e.flags&zn&&e.memoizedState!==null&&Sg(Ct,e.memoizedState,e.memoizedProps);break;case 5:Ol(e);break;case 3:case 4:var t=Ct;Ct=co(e.stateNode.containerInfo),Ol(e),Ct=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=zn,zn=16777216,Ol(e),zn=t):Ol(e));break;default:Ol(e)}}function Od(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ln(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Xe=l,zd(l,e)}Od(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)_d(e),e=e.sibling}function _d(e){switch(e.tag){case 0:case 11:case 15:Ln(e),e.flags&2048&&xa(9,e,e.return);break;case 3:Ln(e);break;case 12:Ln(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Wi(e)):Ln(e);break;default:Ln(e)}}function Wi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Xe=l,zd(l,e)}Od(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:xa(8,t,t.return),Wi(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Wi(t));break;default:Wi(t)}e=e.sibling}}function zd(e,t){for(;Xe!==null;){var a=Xe;switch(a.tag){case 0:case 11:case 15:xa(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:vn(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,Xe=l;else e:for(a=e;Xe!==null;){l=Xe;var n=l.sibling,i=l.return;if(Td(l),l===a){Xe=null;break e}if(n!==null){n.return=i,Xe=n;break e}Xe=i}}}var Bv={getCacheForType:function(e){var t=$e(qe),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a}},Uv=typeof WeakMap=="function"?WeakMap:Map,ge=0,Te=null,se=null,de=0,ye=0,mt=null,Ea=!1,_l=!1,vc=!1,na=0,ze=0,Ta=0,Ia=0,gc=0,Tt=0,zl=0,Nn=null,it=null,yc=!1,bc=0,$i=1/0,Fi=null,ja=null,Ke=0,Aa=null,Ll=null,Nl=0,xc=0,Sc=null,Ld=null,Hn=0,wc=null;function ht(){if((ge&2)!==0&&de!==0)return de&-de;if(O.T!==null){var e=wl;return e!==0?e:Dc()}return Pu()}function Nd(){Tt===0&&(Tt=(de&536870912)===0||pe?Qu():536870912);var e=Et.current;return e!==null&&(e.flags|=32),Tt}function pt(e,t,a){(e===Te&&(ye===2||ye===9)||e.cancelPendingCommit!==null)&&(Hl(e,0),Ma(e,de,Tt,!1)),Il(e,a),((ge&2)===0||e!==Te)&&(e===Te&&((ge&2)===0&&(Ia|=a),ze===4&&Ma(e,de,Tt,!1)),Yt(e))}function Hd(e,t,a){if((ge&6)!==0)throw Error(u(327));var l=!a&&(t&124)===0&&(t&e.expiredLanes)===0||Fl(e,t),n=l?Gv(e,t):jc(e,t,!0),i=l;do{if(n===0){_l&&!l&&Ma(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!qv(a)){n=jc(e,t,!1),i=!1;continue}if(n===2){if(i=t,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var m=e;n=Nn;var b=m.current.memoizedState.isDehydrated;if(b&&(Hl(m,s).flags|=256),s=jc(m,s,!1),s!==2){if(vc&&!b){m.errorRecoveryDisabledLanes|=i,Ia|=i,n=4;break e}i=it,it=n,i!==null&&(it===null?it=i:it.push.apply(it,i))}n=s}if(i=!1,n!==2)continue}}if(n===1){Hl(e,0),Ma(e,t,0,!0);break}e:{switch(l=e,i=n,i){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t)break;case 6:Ma(l,t,Tt,!Ea);break e;case 2:it=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(n=bc+300-Bt(),10<n)){if(Ma(l,t,Tt,!Ea),ui(l,0,!0)!==0)break e;l.timeoutHandle=fm(Bd.bind(null,l,a,it,Fi,yc,t,Tt,Ia,zl,Ea,i,2,-0,0),n);break e}Bd(l,a,it,Fi,yc,t,Tt,Ia,zl,Ea,i,0,-0,0)}}break}while(!0);Yt(e)}function Bd(e,t,a,l,n,i,s,m,b,M,_,H,D,C){if(e.timeoutHandle=-1,H=t.subtreeFlags,(H&8192||(H&16785408)===16785408)&&(Vn={stylesheets:null,count:0,unsuspend:xg},Cd(t),H=wg(),H!==null)){e.cancelPendingCommit=H(Xd.bind(null,e,t,i,a,l,n,s,m,b,_,1,D,C)),Ma(e,i,s,!M);return}Xd(e,t,i,a,l,n,s,m,b)}function qv(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],i=n.getSnapshot;n=n.value;try{if(!ut(i(),n))return!1}catch(s){return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ma(e,t,a,l){t&=~gc,t&=~Ia,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var n=t;0<n;){var i=31-ct(n),s=1<<i;l[i]=-1,n&=~s}a!==0&&Ku(e,a,t)}function Ii(){return(ge&6)===0?(Bn(0),!1):!0}function Ec(){if(se!==null){if(ye===0)var e=se.return;else e=se,Wt=Ka=null,kr(e),Rl=null,Mn=0,e=se;for(;e!==null;)vd(e.alternate,e),e=e.return;se=null}}function Hl(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,lg(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ec(),Te=e,se=a=Kt(e.current,null),de=t,ye=0,mt=null,Ea=!1,_l=Fl(e,t),vc=!1,zl=Tt=gc=Ia=Ta=ze=0,it=Nn=null,yc=!1,(t&8)!==0&&(t|=t&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=t;0<l;){var n=31-ct(l),i=1<<n;t|=e[n],l&=~i}return na=t,Si(),a}function Ud(e,t){ie=null,O.H=ki,t===yn||t===Ci?(t=ef(),ye=3):t===$s?(t=ef(),ye=4):ye=t===ad?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,mt=t,se===null&&(ze=1,Qi(e,bt(t,e.current)))}function qd(){var e=O.H;return O.H=ki,e===null?ki:e}function kd(){var e=O.A;return O.A=Bv,e}function Tc(){ze=4,Ea||(de&4194048)!==de&&Et.current!==null||(_l=!0),(Ta&134217727)===0&&(Ia&134217727)===0||Te===null||Ma(Te,de,Tt,!1)}function jc(e,t,a){var l=ge;ge|=2;var n=qd(),i=kd();(Te!==e||de!==t)&&(Fi=null,Hl(e,t)),t=!1;var s=ze;e:do try{if(ye!==0&&se!==null){var m=se,b=mt;switch(ye){case 8:Ec(),s=6;break e;case 3:case 2:case 9:case 6:Et.current===null&&(t=!0);var M=ye;if(ye=0,mt=null,Bl(e,m,b,M),a&&_l){s=0;break e}break;default:M=ye,ye=0,mt=null,Bl(e,m,b,M)}}kv(),s=ze;break}catch(_){Ud(e,_)}while(!0);return t&&e.shellSuspendCounter++,Wt=Ka=null,ge=l,O.H=n,O.A=i,se===null&&(Te=null,de=0,Si()),s}function kv(){for(;se!==null;)Gd(se)}function Gv(e,t){var a=ge;ge|=2;var l=qd(),n=kd();Te!==e||de!==t?(Fi=null,$i=Bt()+500,Hl(e,t)):_l=Fl(e,t);e:do try{if(ye!==0&&se!==null){t=se;var i=mt;t:switch(ye){case 1:ye=0,mt=null,Bl(e,t,i,1);break;case 2:case 9:if(Fs(i)){ye=0,mt=null,Yd(t);break}t=function(){ye!==2&&ye!==9||Te!==e||(ye=7),Yt(e)},i.then(t,t);break e;case 3:ye=7;break e;case 4:ye=5;break e;case 7:Fs(i)?(ye=0,mt=null,Yd(t)):(ye=0,mt=null,Bl(e,t,i,7));break;case 5:var s=null;switch(se.tag){case 26:s=se.memoizedState;case 5:case 27:var m=se;if(!s||Em(s)){ye=0,mt=null;var b=m.sibling;if(b!==null)se=b;else{var M=m.return;M!==null?(se=M,eo(M)):se=null}break t}}ye=0,mt=null,Bl(e,t,i,5);break;case 6:ye=0,mt=null,Bl(e,t,i,6);break;case 8:Ec(),ze=6;break e;default:throw Error(u(462))}}Yv();break}catch(_){Ud(e,_)}while(!0);return Wt=Ka=null,O.H=l,O.A=n,ge=a,se!==null?0:(Te=null,de=0,Si(),ze)}function Yv(){for(;se!==null&&!sp();)Gd(se)}function Gd(e){var t=hd(e.alternate,e,na);e.memoizedProps=e.pendingProps,t===null?eo(e):se=t}function Yd(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=cd(a,t,t.pendingProps,t.type,void 0,de);break;case 11:t=cd(a,t,t.pendingProps,t.type.render,t.ref,de);break;case 5:kr(t);default:vd(a,t),t=se=Ys(t,na),t=hd(a,t,na)}e.memoizedProps=e.pendingProps,t===null?eo(e):se=t}function Bl(e,t,a,l){Wt=Ka=null,kr(t),Rl=null,Mn=0;var n=t.return;try{if(Ov(e,n,t,a,de)){ze=1,Qi(e,bt(a,e.current)),se=null;return}}catch(i){if(n!==null)throw se=n,i;ze=1,Qi(e,bt(a,e.current)),se=null;return}t.flags&32768?(pe||l===1?e=!0:_l||(de&536870912)!==0?e=!1:(Ea=e=!0,(l===2||l===9||l===3||l===6)&&(l=Et.current,l!==null&&l.tag===13&&(l.flags|=16384))),Vd(t,e)):eo(t)}function eo(e){var t=e;do{if((t.flags&32768)!==0){Vd(t,Ea);return}e=t.return;var a=zv(t.alternate,t,na);if(a!==null){se=a;return}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);ze===0&&(ze=5)}function Vd(e,t){do{var a=Lv(e.alternate,e);if(a!==null){a.flags&=32767,se=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){se=e;return}se=e=a}while(e!==null);ze=6,se=null}function Xd(e,t,a,l,n,i,s,m,b){e.cancelPendingCommit=null;do to();while(Ke!==0);if((ge&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));if(i=t.lanes|t.childLanes,i|=pr,xp(e,a,i,s,m,b),e===Te&&(se=Te=null,de=0),Ll=t,Aa=e,Nl=a,xc=i,Sc=n,Ld=l,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Zv(oi,function(){return Pd(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=O.T,O.T=null,n=z.p,z.p=2,s=ge,ge|=4;try{Nv(e,t,a)}finally{ge=s,z.p=n,O.T=l}}Ke=1,Qd(),Zd(),Kd()}}function Qd(){if(Ke===1){Ke=0;var e=Aa,t=Ll,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=O.T,O.T=null;var l=z.p;z.p=2;var n=ge;ge|=4;try{Md(t,e);var i=Bc,s=_s(e.containerInfo),m=i.focusedElem,b=i.selectionRange;if(s!==m&&m&&m.ownerDocument&&Os(m.ownerDocument.documentElement,m)){if(b!==null&&sr(m)){var M=b.start,_=b.end;if(_===void 0&&(_=M),"selectionStart"in m)m.selectionStart=M,m.selectionEnd=Math.min(_,m.value.length);else{var H=m.ownerDocument||document,D=H&&H.defaultView||window;if(D.getSelection){var C=D.getSelection(),I=m.textContent.length,W=Math.min(b.start,I),Se=b.end===void 0?W:Math.min(b.end,I);!C.extend&&W>Se&&(s=Se,Se=W,W=s);var j=Cs(m,W),w=Cs(m,Se);if(j&&w&&(C.rangeCount!==1||C.anchorNode!==j.node||C.anchorOffset!==j.offset||C.focusNode!==w.node||C.focusOffset!==w.offset)){var A=H.createRange();A.setStart(j.node,j.offset),C.removeAllRanges(),W>Se?(C.addRange(A),C.extend(w.node,w.offset)):(A.setEnd(w.node,w.offset),C.addRange(A))}}}}for(H=[],C=m;C=C.parentNode;)C.nodeType===1&&H.push({element:C,left:C.scrollLeft,top:C.scrollTop});for(typeof m.focus=="function"&&m.focus(),m=0;m<H.length;m++){var L=H[m];L.element.scrollLeft=L.left,L.element.scrollTop=L.top}}ho=!!Hc,Bc=Hc=null}finally{ge=n,z.p=l,O.T=a}}e.current=t,Ke=2}}function Zd(){if(Ke===2){Ke=0;var e=Aa,t=Ll,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=O.T,O.T=null;var l=z.p;z.p=2;var n=ge;ge|=4;try{Ed(e,t.alternate,t)}finally{ge=n,z.p=l,O.T=a}}Ke=3}}function Kd(){if(Ke===4||Ke===3){Ke=0,fp();var e=Aa,t=Ll,a=Nl,l=Ld;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ke=5:(Ke=0,Ll=Aa=null,Jd(e,e.pendingLanes));var n=e.pendingLanes;if(n===0&&(ja=null),Vo(a),t=t.stateNode,rt&&typeof rt.onCommitFiberRoot=="function")try{rt.onCommitFiberRoot($l,t,void 0,(t.current.flags&128)===128)}catch(b){}if(l!==null){t=O.T,n=z.p,z.p=2,O.T=null;try{for(var i=e.onRecoverableError,s=0;s<l.length;s++){var m=l[s];i(m.value,{componentStack:m.stack})}}finally{O.T=t,z.p=n}}(Nl&3)!==0&&to(),Yt(e),n=e.pendingLanes,(a&4194090)!==0&&(n&42)!==0?e===wc?Hn++:(Hn=0,wc=e):Hn=0,Bn(0)}}function Jd(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,vn(t)))}function to(e){return Qd(),Zd(),Kd(),Pd()}function Pd(){if(Ke!==5)return!1;var e=Aa,t=xc;xc=0;var a=Vo(Nl),l=O.T,n=z.p;try{z.p=32>a?32:a,O.T=null,a=Sc,Sc=null;var i=Aa,s=Nl;if(Ke=0,Ll=Aa=null,Nl=0,(ge&6)!==0)throw Error(u(331));var m=ge;if(ge|=4,_d(i.current),Dd(i,i.current,s,a),ge=m,Bn(0,!1),rt&&typeof rt.onPostCommitFiberRoot=="function")try{rt.onPostCommitFiberRoot($l,i)}catch(b){}return!0}finally{z.p=n,O.T=l,Jd(e,t)}}function Wd(e,t,a){t=bt(a,t),t=ec(e.stateNode,t,2),e=va(e,t,2),e!==null&&(Il(e,2),Yt(e))}function Ee(e,t,a){if(e.tag===3)Wd(e,e,a);else for(;t!==null;){if(t.tag===3){Wd(t,e,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(ja===null||!ja.has(l))){e=bt(a,e),a=ed(2),l=va(t,a,2),l!==null&&(td(a,l,t,e),Il(l,2),Yt(l));break}}t=t.return}}function Ac(e,t,a){var l=e.pingCache;if(l===null){l=e.pingCache=new Uv;var n=new Set;l.set(t,n)}else n=l.get(t),n===void 0&&(n=new Set,l.set(t,n));n.has(a)||(vc=!0,n.add(a),e=Vv.bind(null,e,t,a),t.then(e,e))}function Vv(e,t,a){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Te===e&&(de&a)===a&&(ze===4||ze===3&&(de&62914560)===de&&300>Bt()-bc?(ge&2)===0&&Hl(e,0):gc|=a,zl===de&&(zl=0)),Yt(e)}function $d(e,t){t===0&&(t=Zu()),e=yl(e,t),e!==null&&(Il(e,t),Yt(e))}function Xv(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),$d(e,a)}function Qv(e,t){var a=0;switch(e.tag){case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(u(314))}l!==null&&l.delete(t),$d(e,a)}function Zv(e,t){return qo(e,t)}var ao=null,Ul=null,Mc=!1,lo=!1,Rc=!1,el=0;function Yt(e){e!==Ul&&e.next===null&&(Ul===null?ao=Ul=e:Ul=Ul.next=e),lo=!0,Mc||(Mc=!0,Jv())}function Bn(e,t){if(!Rc&&lo){Rc=!0;do for(var a=!1,l=ao;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var i=0;else{var s=l.suspendedLanes,m=l.pingedLanes;i=(1<<31-ct(42|e)+1)-1,i&=n&~(s&~m),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,tm(l,i))}else i=de,i=ui(l,l===Te?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||Fl(l,i)||(a=!0,tm(l,i));l=l.next}while(a);Rc=!1}}function Kv(){Fd()}function Fd(){lo=Mc=!1;var e=0;el!==0&&(ag()&&(e=el),el=0);for(var t=Bt(),a=null,l=ao;l!==null;){var n=l.next,i=Id(l,t);i===0?(l.next=null,a===null?ao=n:a.next=n,n===null&&(Ul=a)):(a=l,(e!==0||(i&3)!==0)&&(lo=!0)),l=n}Bn(e)}function Id(e,t){for(var a=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var s=31-ct(i),m=1<<s,b=n[s];b===-1?((m&a)===0||(m&l)!==0)&&(n[s]=bp(m,t)):b<=t&&(e.expiredLanes|=m),i&=~m}if(t=Te,a=de,a=ui(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===t&&(ye===2||ye===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&ko(l),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Fl(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(l!==null&&ko(l),Vo(a)){case 2:case 8:a=Vu;break;case 32:a=oi;break;case 268435456:a=Xu;break;default:a=oi}return l=em.bind(null,e),a=qo(a,l),e.callbackPriority=t,e.callbackNode=a,t}return l!==null&&l!==null&&ko(l),e.callbackPriority=2,e.callbackNode=null,2}function em(e,t){if(Ke!==0&&Ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(to()&&e.callbackNode!==a)return null;var l=de;return l=ui(e,e===Te?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Hd(e,l,t),Id(e,Bt()),e.callbackNode!=null&&e.callbackNode===a?em.bind(null,e):null)}function tm(e,t){if(to())return null;Hd(e,t,!0)}function Jv(){ng(function(){(ge&6)!==0?qo(Yu,Kv):Fd()})}function Dc(){return el===0&&(el=Qu()),el}function am(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:hi(""+e)}function lm(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function Pv(e,t,a,l,n){if(t==="submit"&&a&&a.stateNode===n){var i=am((n[tt]||null).action),s=l.submitter;s&&(t=(t=s[tt]||null)?am(t.formAction):s.getAttribute("formAction"),t!==null&&(i=t,s=null));var m=new yi("action","action",null,l,n);e.push({event:m,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(el!==0){var b=s?lm(n,s):new FormData(n);Pr(a,{pending:!0,data:b,method:n.method,action:i},null,b)}}else typeof i=="function"&&(m.preventDefault(),b=s?lm(n,s):new FormData(n),Pr(a,{pending:!0,data:b,method:n.method,action:i},i,b))},currentTarget:n}]})}}for(var Cc=0;Cc<hr.length;Cc++){var Oc=hr[Cc],Wv=Oc.toLowerCase(),$v=Oc[0].toUpperCase()+Oc.slice(1);Dt(Wv,"on"+$v)}Dt(Ns,"onAnimationEnd"),Dt(Hs,"onAnimationIteration"),Dt(Bs,"onAnimationStart"),Dt("dblclick","onDoubleClick"),Dt("focusin","onFocus"),Dt("focusout","onBlur"),Dt(hv,"onTransitionRun"),Dt(pv,"onTransitionStart"),Dt(vv,"onTransitionCancel"),Dt(Us,"onTransitionEnd"),cl("onMouseEnter",["mouseout","mouseover"]),cl("onMouseLeave",["mouseout","mouseover"]),cl("onPointerEnter",["pointerout","pointerover"]),cl("onPointerLeave",["pointerout","pointerover"]),Ua("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ua("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ua("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ua("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ua("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ua("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Un="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Fv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Un));function nm(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],n=l.event;l=l.listeners;e:{var i=void 0;if(t)for(var s=l.length-1;0<=s;s--){var m=l[s],b=m.instance,M=m.currentTarget;if(m=m.listener,b!==i&&n.isPropagationStopped())break e;i=m,n.currentTarget=M;try{i(n)}catch(_){Xi(_)}n.currentTarget=null,i=b}else for(s=0;s<l.length;s++){if(m=l[s],b=m.instance,M=m.currentTarget,m=m.listener,b!==i&&n.isPropagationStopped())break e;i=m,n.currentTarget=M;try{i(n)}catch(_){Xi(_)}n.currentTarget=null,i=b}}}}function fe(e,t){var a=t[Xo];a===void 0&&(a=t[Xo]=new Set);var l=e+"__bubble";a.has(l)||(im(t,e,2,!1),a.add(l))}function _c(e,t,a){var l=0;t&&(l|=4),im(a,e,l,t)}var no="_reactListening"+Math.random().toString(36).slice(2);function zc(e){if(!e[no]){e[no]=!0,$u.forEach(function(a){a!=="selectionchange"&&(Fv.has(a)||_c(a,!1,e),_c(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[no]||(t[no]=!0,_c("selectionchange",!1,t))}}function im(e,t,a,l){switch(Dm(t)){case 2:var n=jg;break;case 8:n=Ag;break;default:n=Kc}a=n.bind(null,t,a,e),n=void 0,!tr||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function Lc(e,t,a,l,n){var i=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var s=l.tag;if(s===3||s===4){var m=l.stateNode.containerInfo;if(m===n)break;if(s===4)for(s=l.return;s!==null;){var b=s.tag;if((b===3||b===4)&&s.stateNode.containerInfo===n)return;s=s.return}for(;m!==null;){if(s=il(m),s===null)return;if(b=s.tag,b===5||b===6||b===26||b===27){l=i=s;continue e}m=m.parentNode}}l=l.return}fs(function(){var M=i,_=Io(a),H=[];e:{var D=qs.get(e);if(D!==void 0){var C=yi,I=e;switch(e){case"keypress":if(vi(a)===0)break e;case"keydown":case"keyup":C=Zp;break;case"focusin":I="focus",C=ir;break;case"focusout":I="blur",C=ir;break;case"beforeblur":case"afterblur":C=ir;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":C=hs;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":C=Lp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":C=Pp;break;case Ns:case Hs:case Bs:C=Bp;break;case Us:C=$p;break;case"scroll":case"scrollend":C=_p;break;case"wheel":C=Ip;break;case"copy":case"cut":case"paste":C=qp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":C=vs;break;case"toggle":case"beforetoggle":C=tv}var W=(t&4)!==0,Se=!W&&(e==="scroll"||e==="scrollend"),j=W?D!==null?D+"Capture":null:D;W=[];for(var w=M,A;w!==null;){var L=w;if(A=L.stateNode,L=L.tag,L!==5&&L!==26&&L!==27||A===null||j===null||(L=an(w,j),L!=null&&W.push(qn(w,L,A))),Se)break;w=w.return}0<W.length&&(D=new C(D,I,null,a,_),H.push({event:D,listeners:W}))}}if((t&7)===0){e:{if(D=e==="mouseover"||e==="pointerover",C=e==="mouseout"||e==="pointerout",D&&a!==Fo&&(I=a.relatedTarget||a.fromElement)&&(il(I)||I[nl]))break e;if((C||D)&&(D=_.window===_?_:(D=_.ownerDocument)?D.defaultView||D.parentWindow:window,C?(I=a.relatedTarget||a.toElement,C=M,I=I?il(I):null,I!==null&&(Se=d(I),W=I.tag,I!==Se||W!==5&&W!==27&&W!==6)&&(I=null)):(C=null,I=M),C!==I)){if(W=hs,L="onMouseLeave",j="onMouseEnter",w="mouse",(e==="pointerout"||e==="pointerover")&&(W=vs,L="onPointerLeave",j="onPointerEnter",w="pointer"),Se=C==null?D:tn(C),A=I==null?D:tn(I),D=new W(L,w+"leave",C,a,_),D.target=Se,D.relatedTarget=A,L=null,il(_)===M&&(W=new W(j,w+"enter",I,a,_),W.target=A,W.relatedTarget=Se,L=W),Se=L,C&&I)t:{for(W=C,j=I,w=0,A=W;A;A=ql(A))w++;for(A=0,L=j;L;L=ql(L))A++;for(;0<w-A;)W=ql(W),w--;for(;0<A-w;)j=ql(j),A--;for(;w--;){if(W===j||j!==null&&W===j.alternate)break t;W=ql(W),j=ql(j)}W=null}else W=null;C!==null&&om(H,D,C,W,!1),I!==null&&Se!==null&&om(H,Se,I,W,!0)}}e:{if(D=M?tn(M):window,C=D.nodeName&&D.nodeName.toLowerCase(),C==="select"||C==="input"&&D.type==="file")var Z=Ts;else if(ws(D))if(js)Z=fv;else{Z=uv;var oe=cv}else C=D.nodeName,!C||C.toLowerCase()!=="input"||D.type!=="checkbox"&&D.type!=="radio"?M&&$o(M.elementType)&&(Z=Ts):Z=sv;if(Z&&(Z=Z(e,M))){Es(H,Z,a,_);break e}oe&&oe(e,D,M),e==="focusout"&&M&&D.type==="number"&&M.memoizedProps.value!=null&&Wo(D,"number",D.value)}switch(oe=M?tn(M):window,e){case"focusin":(ws(oe)||oe.contentEditable==="true")&&(pl=oe,fr=M,fn=null);break;case"focusout":fn=fr=pl=null;break;case"mousedown":dr=!0;break;case"contextmenu":case"mouseup":case"dragend":dr=!1,zs(H,a,_);break;case"selectionchange":if(mv)break;case"keydown":case"keyup":zs(H,a,_)}var J;if(rr)e:{switch(e){case"compositionstart":var F="onCompositionStart";break e;case"compositionend":F="onCompositionEnd";break e;case"compositionupdate":F="onCompositionUpdate";break e}F=void 0}else hl?xs(e,a)&&(F="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(F="onCompositionStart");F&&(gs&&a.locale!=="ko"&&(hl||F!=="onCompositionStart"?F==="onCompositionEnd"&&hl&&(J=ds()):(da=_,ar="value"in da?da.value:da.textContent,hl=!0)),oe=io(M,F),0<oe.length&&(F=new ps(F,e,null,a,_),H.push({event:F,listeners:oe}),J?F.data=J:(J=Ss(a),J!==null&&(F.data=J)))),(J=lv?nv(e,a):iv(e,a))&&(F=io(M,"onBeforeInput"),0<F.length&&(oe=new ps("onBeforeInput","beforeinput",null,a,_),H.push({event:oe,listeners:F}),oe.data=J)),Pv(H,e,M,a,_)}nm(H,t)})}function qn(e,t,a){return{instance:e,listener:t,currentTarget:a}}function io(e,t){for(var a=t+"Capture",l=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=an(e,a),n!=null&&l.unshift(qn(e,n,i)),n=an(e,t),n!=null&&l.push(qn(e,n,i))),e.tag===3)return l;e=e.return}return[]}function ql(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function om(e,t,a,l,n){for(var i=t._reactName,s=[];a!==null&&a!==l;){var m=a,b=m.alternate,M=m.stateNode;if(m=m.tag,b!==null&&b===l)break;m!==5&&m!==26&&m!==27||M===null||(b=M,n?(M=an(a,i),M!=null&&s.unshift(qn(a,M,b))):n||(M=an(a,i),M!=null&&s.push(qn(a,M,b)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var Iv=/\r\n?/g,eg=/\u0000|\uFFFD/g;function rm(e){return(typeof e=="string"?e:""+e).replace(Iv,`
`).replace(eg,"")}function cm(e,t){return t=rm(t),rm(e)===t}function oo(){}function xe(e,t,a,l,n,i){switch(a){case"children":typeof l=="string"?t==="body"||t==="textarea"&&l===""||fl(e,l):(typeof l=="number"||typeof l=="bigint")&&t!=="body"&&fl(e,""+l);break;case"className":fi(e,"class",l);break;case"tabIndex":fi(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":fi(e,a,l);break;case"style":us(e,l,i);break;case"data":if(t!=="object"){fi(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=hi(""+l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&xe(e,t,"name",n.name,n,null),xe(e,t,"formEncType",n.formEncType,n,null),xe(e,t,"formMethod",n.formMethod,n,null),xe(e,t,"formTarget",n.formTarget,n,null)):(xe(e,t,"encType",n.encType,n,null),xe(e,t,"method",n.method,n,null),xe(e,t,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=hi(""+l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=oo);break;case"onScroll":l!=null&&fe("scroll",e);break;case"onScrollEnd":l!=null&&fe("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(u(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(u(60));e.innerHTML=a}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=hi(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""+l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":fe("beforetoggle",e),fe("toggle",e),si(e,"popover",l);break;case"xlinkActuate":Qt(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Qt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Qt(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Qt(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Qt(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Qt(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Qt(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Qt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Qt(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":si(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Cp.get(a)||a,si(e,a,l))}}function Nc(e,t,a,l,n,i){switch(a){case"style":us(e,l,i);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(u(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(u(60));e.innerHTML=a}}break;case"children":typeof l=="string"?fl(e,l):(typeof l=="number"||typeof l=="bigint")&&fl(e,""+l);break;case"onScroll":l!=null&&fe("scroll",e);break;case"onScrollEnd":l!=null&&fe("scrollend",e);break;case"onClick":l!=null&&(e.onclick=oo);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Fu.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),t=a.slice(2,n?a.length-7:void 0),i=e[tt]||null,i=i!=null?i[a]:null,typeof i=="function"&&e.removeEventListener(t,i,n),typeof l=="function")){typeof i!="function"&&i!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,l,n);break e}a in e?e[a]=l:l===!0?e.setAttribute(a,""):si(e,a,l)}}}function Je(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":fe("error",e),fe("load",e);var l=!1,n=!1,i;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];if(s!=null)switch(i){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:xe(e,t,i,s,a,null)}}n&&xe(e,t,"srcSet",a.srcSet,a,null),l&&xe(e,t,"src",a.src,a,null);return;case"input":fe("invalid",e);var m=i=s=n=null,b=null,M=null;for(l in a)if(a.hasOwnProperty(l)){var _=a[l];if(_!=null)switch(l){case"name":n=_;break;case"type":s=_;break;case"checked":b=_;break;case"defaultChecked":M=_;break;case"value":i=_;break;case"defaultValue":m=_;break;case"children":case"dangerouslySetInnerHTML":if(_!=null)throw Error(u(137,t));break;default:xe(e,t,l,_,a,null)}}is(e,i,m,b,M,s,n,!1),di(e);return;case"select":fe("invalid",e),l=s=i=null;for(n in a)if(a.hasOwnProperty(n)&&(m=a[n],m!=null))switch(n){case"value":i=m;break;case"defaultValue":s=m;break;case"multiple":l=m;default:xe(e,t,n,m,a,null)}t=i,a=s,e.multiple=!!l,t!=null?sl(e,!!l,t,!1):a!=null&&sl(e,!!l,a,!0);return;case"textarea":fe("invalid",e),i=n=l=null;for(s in a)if(a.hasOwnProperty(s)&&(m=a[s],m!=null))switch(s){case"value":l=m;break;case"defaultValue":n=m;break;case"children":i=m;break;case"dangerouslySetInnerHTML":if(m!=null)throw Error(u(91));break;default:xe(e,t,s,m,a,null)}rs(e,l,n,i),di(e);return;case"option":for(b in a)if(a.hasOwnProperty(b)&&(l=a[b],l!=null))switch(b){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:xe(e,t,b,l,a,null)}return;case"dialog":fe("beforetoggle",e),fe("toggle",e),fe("cancel",e),fe("close",e);break;case"iframe":case"object":fe("load",e);break;case"video":case"audio":for(l=0;l<Un.length;l++)fe(Un[l],e);break;case"image":fe("error",e),fe("load",e);break;case"details":fe("toggle",e);break;case"embed":case"source":case"link":fe("error",e),fe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(M in a)if(a.hasOwnProperty(M)&&(l=a[M],l!=null))switch(M){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:xe(e,t,M,l,a,null)}return;default:if($o(t)){for(_ in a)a.hasOwnProperty(_)&&(l=a[_],l!==void 0&&Nc(e,t,_,l,a,void 0));return}}for(m in a)a.hasOwnProperty(m)&&(l=a[m],l!=null&&xe(e,t,m,l,a,null))}function tg(e,t,a,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,s=null,m=null,b=null,M=null,_=null;for(C in a){var H=a[C];if(a.hasOwnProperty(C)&&H!=null)switch(C){case"checked":break;case"value":break;case"defaultValue":b=H;default:l.hasOwnProperty(C)||xe(e,t,C,null,l,H)}}for(var D in l){var C=l[D];if(H=a[D],l.hasOwnProperty(D)&&(C!=null||H!=null))switch(D){case"type":i=C;break;case"name":n=C;break;case"checked":M=C;break;case"defaultChecked":_=C;break;case"value":s=C;break;case"defaultValue":m=C;break;case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(u(137,t));break;default:C!==H&&xe(e,t,D,C,l,H)}}Po(e,s,m,b,M,_,i,n);return;case"select":C=s=m=D=null;for(i in a)if(b=a[i],a.hasOwnProperty(i)&&b!=null)switch(i){case"value":break;case"multiple":C=b;default:l.hasOwnProperty(i)||xe(e,t,i,null,l,b)}for(n in l)if(i=l[n],b=a[n],l.hasOwnProperty(n)&&(i!=null||b!=null))switch(n){case"value":D=i;break;case"defaultValue":m=i;break;case"multiple":s=i;default:i!==b&&xe(e,t,n,i,l,b)}t=m,a=s,l=C,D!=null?sl(e,!!a,D,!1):!!l!=!!a&&(t!=null?sl(e,!!a,t,!0):sl(e,!!a,a?[]:"",!1));return;case"textarea":C=D=null;for(m in a)if(n=a[m],a.hasOwnProperty(m)&&n!=null&&!l.hasOwnProperty(m))switch(m){case"value":break;case"children":break;default:xe(e,t,m,null,l,n)}for(s in l)if(n=l[s],i=a[s],l.hasOwnProperty(s)&&(n!=null||i!=null))switch(s){case"value":D=n;break;case"defaultValue":C=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(u(91));break;default:n!==i&&xe(e,t,s,n,l,i)}os(e,D,C);return;case"option":for(var I in a)if(D=a[I],a.hasOwnProperty(I)&&D!=null&&!l.hasOwnProperty(I))switch(I){case"selected":e.selected=!1;break;default:xe(e,t,I,null,l,D)}for(b in l)if(D=l[b],C=a[b],l.hasOwnProperty(b)&&D!==C&&(D!=null||C!=null))switch(b){case"selected":e.selected=D&&typeof D!="function"&&typeof D!="symbol";break;default:xe(e,t,b,D,l,C)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var W in a)D=a[W],a.hasOwnProperty(W)&&D!=null&&!l.hasOwnProperty(W)&&xe(e,t,W,null,l,D);for(M in l)if(D=l[M],C=a[M],l.hasOwnProperty(M)&&D!==C&&(D!=null||C!=null))switch(M){case"children":case"dangerouslySetInnerHTML":if(D!=null)throw Error(u(137,t));break;default:xe(e,t,M,D,l,C)}return;default:if($o(t)){for(var Se in a)D=a[Se],a.hasOwnProperty(Se)&&D!==void 0&&!l.hasOwnProperty(Se)&&Nc(e,t,Se,void 0,l,D);for(_ in l)D=l[_],C=a[_],!l.hasOwnProperty(_)||D===C||D===void 0&&C===void 0||Nc(e,t,_,D,l,C);return}}for(var j in a)D=a[j],a.hasOwnProperty(j)&&D!=null&&!l.hasOwnProperty(j)&&xe(e,t,j,null,l,D);for(H in l)D=l[H],C=a[H],!l.hasOwnProperty(H)||D===C||D==null&&C==null||xe(e,t,H,D,l,C)}var Hc=null,Bc=null;function ro(e){return e.nodeType===9?e:e.ownerDocument}function um(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function sm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Uc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var qc=null;function ag(){var e=window.event;return e&&e.type==="popstate"?e===qc?!1:(qc=e,!0):(qc=null,!1)}var fm=typeof setTimeout=="function"?setTimeout:void 0,lg=typeof clearTimeout=="function"?clearTimeout:void 0,dm=typeof Promise=="function"?Promise:void 0,ng=typeof queueMicrotask=="function"?queueMicrotask:typeof dm!="undefined"?function(e){return dm.resolve(null).then(e).catch(ig)}:fm;function ig(e){setTimeout(function(){throw e})}function Ra(e){return e==="head"}function mm(e,t){var a=t,l=0,n=0;do{var i=a.nextSibling;if(e.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"){if(0<l&&8>l){a=l;var s=e.ownerDocument;if(a&1&&kn(s.documentElement),a&2&&kn(s.body),a&4)for(a=s.head,kn(a),s=a.firstChild;s;){var m=s.nextSibling,b=s.nodeName;s[en]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=m}}if(n===0){e.removeChild(i),Jn(t);return}n--}else a==="$"||a==="$?"||a==="$!"?n++:l=a.charCodeAt(0)-48;else l=0;a=i}while(a);Jn(t)}function kc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":kc(a),Qo(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function og(e,t,a,l){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[en])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Ot(e.nextSibling),e===null)break}return null}function rg(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ot(e.nextSibling),e===null))return null;return e}function Gc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function cg(e,t){var a=e.ownerDocument;if(e.data!=="$?"||a.readyState==="complete")t();else{var l=function(){t(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var Yc=null;function hm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}function pm(e,t,a){switch(t=ro(a),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function kn(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Qo(e)}var jt=new Map,vm=new Set;function co(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ia=z.d;z.d={f:ug,r:sg,D:fg,C:dg,L:mg,m:hg,X:vg,S:pg,M:gg};function ug(){var e=ia.f(),t=Ii();return e||t}function sg(e){var t=ol(e);t!==null&&t.tag===5&&t.type==="form"?Hf(t):ia.r(e)}var kl=typeof document=="undefined"?null:document;function gm(e,t,a){var l=kl;if(l&&typeof t=="string"&&t){var n=yt(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),vm.has(n)||(vm.add(n),e={rel:e,crossOrigin:a,href:t},l.querySelector(n)===null&&(t=l.createElement("link"),Je(t,"link",e),Ye(t),l.head.appendChild(t)))}}function fg(e){ia.D(e),gm("dns-prefetch",e,null)}function dg(e,t){ia.C(e,t),gm("preconnect",e,t)}function mg(e,t,a){ia.L(e,t,a);var l=kl;if(l&&e&&t){var n='link[rel="preload"][as="'+yt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+yt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+yt(a.imageSizes)+'"]')):n+='[href="'+yt(e)+'"]';var i=n;switch(t){case"style":i=Gl(e);break;case"script":i=Yl(e)}jt.has(i)||(e=x({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),jt.set(i,e),l.querySelector(n)!==null||t==="style"&&l.querySelector(Gn(i))||t==="script"&&l.querySelector(Yn(i))||(t=l.createElement("link"),Je(t,"link",e),Ye(t),l.head.appendChild(t)))}}function hg(e,t){ia.m(e,t);var a=kl;if(a&&e){var l=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+yt(l)+'"][href="'+yt(e)+'"]',i=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Yl(e)}if(!jt.has(i)&&(e=x({rel:"modulepreload",href:e},t),jt.set(i,e),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Yn(i)))return}l=a.createElement("link"),Je(l,"link",e),Ye(l),a.head.appendChild(l)}}}function pg(e,t,a){ia.S(e,t,a);var l=kl;if(l&&e){var n=rl(l).hoistableStyles,i=Gl(e);t=t||"default";var s=n.get(i);if(!s){var m={loading:0,preload:null};if(s=l.querySelector(Gn(i)))m.loading=5;else{e=x({rel:"stylesheet",href:e,"data-precedence":t},a),(a=jt.get(i))&&Vc(e,a);var b=s=l.createElement("link");Ye(b),Je(b,"link",e),b._p=new Promise(function(M,_){b.onload=M,b.onerror=_}),b.addEventListener("load",function(){m.loading|=1}),b.addEventListener("error",function(){m.loading|=2}),m.loading|=4,uo(s,t,l)}s={type:"stylesheet",instance:s,count:1,state:m},n.set(i,s)}}}function vg(e,t){ia.X(e,t);var a=kl;if(a&&e){var l=rl(a).hoistableScripts,n=Yl(e),i=l.get(n);i||(i=a.querySelector(Yn(n)),i||(e=x({src:e,async:!0},t),(t=jt.get(n))&&Xc(e,t),i=a.createElement("script"),Ye(i),Je(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function gg(e,t){ia.M(e,t);var a=kl;if(a&&e){var l=rl(a).hoistableScripts,n=Yl(e),i=l.get(n);i||(i=a.querySelector(Yn(n)),i||(e=x({src:e,async:!0,type:"module"},t),(t=jt.get(n))&&Xc(e,t),i=a.createElement("script"),Ye(i),Je(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function ym(e,t,a,l){var n=(n=te.current)?co(n):null;if(!n)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=Gl(a.href),a=rl(n).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Gl(a.href);var i=rl(n).hoistableStyles,s=i.get(e);if(s||(n=n.ownerDocument||n,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=n.querySelector(Gn(e)))&&!i._p&&(s.instance=i,s.state.loading=5),jt.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},jt.set(e,a),i||yg(n,e,a,s.state))),t&&l===null)throw Error(u(528,""));return s}if(t&&l!==null)throw Error(u(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Yl(a),a=rl(n).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function Gl(e){return'href="'+yt(e)+'"'}function Gn(e){return'link[rel="stylesheet"]['+e+"]"}function bm(e){return x({},e,{"data-precedence":e.precedence,precedence:null})}function yg(e,t,a,l){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?l.loading=1:(t=e.createElement("link"),l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2}),Je(t,"link",a),Ye(t),e.head.appendChild(t))}function Yl(e){return'[src="'+yt(e)+'"]'}function Yn(e){return"script[async]"+e}function xm(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+yt(a.href)+'"]');if(l)return t.instance=l,Ye(l),l;var n=x({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Ye(l),Je(l,"style",n),uo(l,a.precedence,e),t.instance=l;case"stylesheet":n=Gl(a.href);var i=e.querySelector(Gn(n));if(i)return t.state.loading|=4,t.instance=i,Ye(i),i;l=bm(a),(n=jt.get(n))&&Vc(l,n),i=(e.ownerDocument||e).createElement("link"),Ye(i);var s=i;return s._p=new Promise(function(m,b){s.onload=m,s.onerror=b}),Je(i,"link",l),t.state.loading|=4,uo(i,a.precedence,e),t.instance=i;case"script":return i=Yl(a.src),(n=e.querySelector(Yn(i)))?(t.instance=n,Ye(n),n):(l=a,(n=jt.get(i))&&(l=x({},a),Xc(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),Ye(n),Je(n,"link",l),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,uo(l,a.precedence,e));return t.instance}function uo(e,t,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,i=n,s=0;s<l.length;s++){var m=l[s];if(m.dataset.precedence===t)i=m;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Vc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Xc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var so=null;function Sm(e,t,a){if(so===null){var l=new Map,n=so=new Map;n.set(a,l)}else n=so,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var i=a[n];if(!(i[en]||i[We]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(t)||"";s=e+s;var m=l.get(s);m?m.push(i):l.set(s,[i])}}return l}function wm(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function bg(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Em(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Vn=null;function xg(){}function Sg(e,t,a){if(Vn===null)throw Error(u(475));var l=Vn;if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var n=Gl(a.href),i=e.querySelector(Gn(n));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(l.count++,l=fo.bind(l),e.then(l,l)),t.state.loading|=4,t.instance=i,Ye(i);return}i=e.ownerDocument||e,a=bm(a),(n=jt.get(n))&&Vc(a,n),i=i.createElement("link"),Ye(i);var s=i;s._p=new Promise(function(m,b){s.onload=m,s.onerror=b}),Je(i,"link",a),t.instance=i}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(l.count++,t=fo.bind(l),e.addEventListener("load",t),e.addEventListener("error",t))}}function wg(){if(Vn===null)throw Error(u(475));var e=Vn;return e.stylesheets&&e.count===0&&Qc(e,e.stylesheets),0<e.count?function(t){var a=setTimeout(function(){if(e.stylesheets&&Qc(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a)}}:null}function fo(){if(this.count--,this.count===0){if(this.stylesheets)Qc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var mo=null;function Qc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,mo=new Map,t.forEach(Eg,e),mo=null,fo.call(e))}function Eg(e,t){if(!(t.state.loading&4)){var a=mo.get(e);if(a)var l=a.get(null);else{a=new Map,mo.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var s=n[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),l=s)}l&&a.set(null,l)}n=t.instance,s=n.getAttribute("data-precedence"),i=a.get(s)||l,i===l&&a.set(null,n),a.set(s,n),this.count++,l=fo.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var Xn={$$typeof:K,Provider:null,Consumer:null,_currentValue:k,_currentValue2:k,_threadCount:0};function Tg(e,t,a,l,n,i,s,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Go(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Go(0),this.hiddenUpdates=Go(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.incompleteTransitions=new Map}function Tm(e,t,a,l,n,i,s,m,b,M,_,H){return e=new Tg(e,t,a,s,m,b,M,H),t=1,i===!0&&(t|=24),i=st(3,null,null,t),e.current=i,i.stateNode=e,t=Ar(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:l,isDehydrated:a,cache:t},Cr(i),e}function jm(e){return e?(e=bl,e):bl}function Am(e,t,a,l,n,i){n=jm(n),l.context===null?l.context=n:l.pendingContext=n,l=pa(t),l.payload={element:a},i=i===void 0?null:i,i!==null&&(l.callback=i),a=va(e,l,t),a!==null&&(pt(a,e,t),xn(a,e,t))}function Mm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Zc(e,t){Mm(e,t),(e=e.alternate)&&Mm(e,t)}function Rm(e){if(e.tag===13){var t=yl(e,67108864);t!==null&&pt(t,e,67108864),Zc(e,67108864)}}var ho=!0;function jg(e,t,a,l){var n=O.T;O.T=null;var i=z.p;try{z.p=2,Kc(e,t,a,l)}finally{z.p=i,O.T=n}}function Ag(e,t,a,l){var n=O.T;O.T=null;var i=z.p;try{z.p=8,Kc(e,t,a,l)}finally{z.p=i,O.T=n}}function Kc(e,t,a,l){if(ho){var n=Jc(l);if(n===null)Lc(e,t,l,po,a),Cm(e,l);else if(Rg(n,e,t,a,l))l.stopPropagation();else if(Cm(e,l),t&4&&-1<Mg.indexOf(e)){for(;n!==null;){var i=ol(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=Ba(i.pendingLanes);if(s!==0){var m=i;for(m.pendingLanes|=2,m.entangledLanes|=2;s;){var b=1<<31-ct(s);m.entanglements[1]|=b,s&=~b}Yt(i),(ge&6)===0&&($i=Bt()+500,Bn(0))}}break;case 13:m=yl(i,2),m!==null&&pt(m,i,2),Ii(),Zc(i,2)}if(i=Jc(l),i===null&&Lc(e,t,l,po,a),i===n)break;n=i}n!==null&&l.stopPropagation()}else Lc(e,t,l,null,a)}}function Jc(e){return e=Io(e),Pc(e)}var po=null;function Pc(e){if(po=null,e=il(e),e!==null){var t=d(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=v(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return po=e,null}function Dm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(dp()){case Yu:return 2;case Vu:return 8;case oi:case mp:return 32;case Xu:return 268435456;default:return 32}default:return 32}}var Wc=!1,Da=null,Ca=null,Oa=null,Qn=new Map,Zn=new Map,_a=[],Mg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Cm(e,t){switch(e){case"focusin":case"focusout":Da=null;break;case"dragenter":case"dragleave":Ca=null;break;case"mouseover":case"mouseout":Oa=null;break;case"pointerover":case"pointerout":Qn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zn.delete(t.pointerId)}}function Kn(e,t,a,l,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:i,targetContainers:[n]},t!==null&&(t=ol(t),t!==null&&Rm(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function Rg(e,t,a,l,n){switch(t){case"focusin":return Da=Kn(Da,e,t,a,l,n),!0;case"dragenter":return Ca=Kn(Ca,e,t,a,l,n),!0;case"mouseover":return Oa=Kn(Oa,e,t,a,l,n),!0;case"pointerover":var i=n.pointerId;return Qn.set(i,Kn(Qn.get(i)||null,e,t,a,l,n)),!0;case"gotpointercapture":return i=n.pointerId,Zn.set(i,Kn(Zn.get(i)||null,e,t,a,l,n)),!0}return!1}function Om(e){var t=il(e.target);if(t!==null){var a=d(t);if(a!==null){if(t=a.tag,t===13){if(t=v(a),t!==null){e.blockedOn=t,Sp(e.priority,function(){if(a.tag===13){var l=ht();l=Yo(l);var n=yl(a,l);n!==null&&pt(n,a,l),Zc(a,l)}});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function vo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Jc(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);Fo=l,a.target.dispatchEvent(l),Fo=null}else return t=ol(a),t!==null&&Rm(t),e.blockedOn=a,!1;t.shift()}return!0}function _m(e,t,a){vo(e)&&a.delete(t)}function Dg(){Wc=!1,Da!==null&&vo(Da)&&(Da=null),Ca!==null&&vo(Ca)&&(Ca=null),Oa!==null&&vo(Oa)&&(Oa=null),Qn.forEach(_m),Zn.forEach(_m)}function go(e,t){e.blockedOn===t&&(e.blockedOn=null,Wc||(Wc=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Dg)))}var yo=null;function zm(e){yo!==e&&(yo=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){yo===e&&(yo=null);for(var t=0;t<e.length;t+=3){var a=e[t],l=e[t+1],n=e[t+2];if(typeof l!="function"){if(Pc(l||a)===null)continue;break}var i=ol(a);i!==null&&(e.splice(t,3),t-=3,Pr(i,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function Jn(e){function t(b){return go(b,e)}Da!==null&&go(Da,e),Ca!==null&&go(Ca,e),Oa!==null&&go(Oa,e),Qn.forEach(t),Zn.forEach(t);for(var a=0;a<_a.length;a++){var l=_a[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<_a.length&&(a=_a[0],a.blockedOn===null);)Om(a),a.blockedOn===null&&_a.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],i=a[l+1],s=n[tt]||null;if(typeof i=="function")s||zm(a);else if(s){var m=null;if(i&&i.hasAttribute("formAction")){if(n=i,s=i[tt]||null)m=s.formAction;else if(Pc(n)!==null)continue}else m=s.action;typeof m=="function"?a[l+1]=m:(a.splice(l,3),l-=3),zm(a)}}}function $c(e){this._internalRoot=e}bo.prototype.render=$c.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var a=t.current,l=ht();Am(a,l,e,t,null,null)},bo.prototype.unmount=$c.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Am(e.current,2,null,e,null,null),Ii(),t[nl]=null}};function bo(e){this._internalRoot=e}bo.prototype.unstable_scheduleHydration=function(e){if(e){var t=Pu();e={blockedOn:null,target:e,priority:t};for(var a=0;a<_a.length&&t!==0&&t<_a[a].priority;a++);_a.splice(a,0,e),a===0&&Om(e)}};var Lm=r.version;if(Lm!=="19.1.0")throw Error(u(527,Lm,"19.1.0"));z.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=g(t),e=e!==null?p(e):null,e=e===null?null:e.stateNode,e};var Cg={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"){var xo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!xo.isDisabled&&xo.supportsFiber)try{$l=xo.inject(Cg),rt=xo}catch(e){}}return Wn.createRoot=function(e,t){if(!f(e))throw Error(u(299));var a=!1,l="",n=Wf,i=$f,s=Ff,m=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(m=t.unstable_transitionCallbacks)),t=Tm(e,1,!1,null,null,a,l,n,i,s,m,null),e[nl]=t.current,zc(e),new $c(t)},Wn.hydrateRoot=function(e,t,a){if(!f(e))throw Error(u(299));var l=!1,n="",i=Wf,s=$f,m=Ff,b=null,M=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(m=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(b=a.unstable_transitionCallbacks),a.formState!==void 0&&(M=a.formState)),t=Tm(e,1,!0,t,a!=null?a:null,l,n,i,s,m,b,M),t.context=jm(null),a=t.current,l=ht(),l=Yo(l),n=pa(l),n.callback=null,va(a,n,l),a=l,t.current.lanes=a,Il(t,a),Yt(t),e[nl]=t.current,zc(e),new bo(t)},Wn.version="19.1.0",Wn}var Km;function Xg(){if(Km)return tu.exports;Km=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(r){console.error(r)}}return o(),tu.exports=Vg(),tu.exports}var Qg=Xg();const Zg=ll(Qg);/**
 * react-router v7.18.8
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var zo=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,gh=/^[\\/]{2}/;function Kg(o,r){return r+o.replace(/\\/g,"/")}var Jm="popstate";function Pm(o){return typeof o=="object"&&o!=null&&"pathname"in o&&"search"in o&&"hash"in o&&"state"in o&&"key"in o}function Jg(o={}){function r(u,f){var p;let d=(p=f.state)==null?void 0:p.masked,{pathname:v,search:y,hash:g}=d||u.location;return xu("",{pathname:v,search:y,hash:g},f.state&&f.state.usr||null,f.state&&f.state.key||"default",d?{pathname:u.location.pathname,search:u.location.search,hash:u.location.hash}:void 0)}function c(u,f){return typeof f=="string"?f:Zl(f)}return Wg(r,c,null,o)}function De(o,r){if(o===!1||o===null||typeof o=="undefined")throw new Error(r)}function Xt(o,r){if(!o){typeof console!="undefined"&&console.warn(r);try{throw new Error(r)}catch(c){}}}function Pg(){return Math.random().toString(36).substring(2,10)}function Wm(o,r){return{usr:o.state,key:o.key,idx:r,masked:o.mask?{pathname:o.pathname,search:o.search,hash:o.hash}:void 0}}function xu(o,r,c=null,u,f){return He(ee({pathname:typeof o=="string"?o:o.pathname,search:"",hash:""},typeof r=="string"?Jl(r):r),{state:c,key:r&&r.key||u||Pg(),mask:f})}function Zl({pathname:o="/",search:r="",hash:c=""}){return r&&r!=="?"&&(o+=r.charAt(0)==="?"?r:"?"+r),c&&c!=="#"&&(o+=c.charAt(0)==="#"?c:"#"+c),o}function Jl(o){let r={};if(o){let c=o.indexOf("#");c>=0&&(r.hash=o.substring(c),o=o.substring(0,c));let u=o.indexOf("?");u>=0&&(r.search=o.substring(u),o=o.substring(0,u)),o&&(r.pathname=o)}return r}function Wg(o,r,c,u={}){let{window:f=document.defaultView,v5Compat:d=!1}=u,v=f.history,y="POP",g=null,p=x();p==null&&(p=0,v.replaceState(He(ee({},v.state),{idx:p}),""));function x(){return(v.state||{idx:null}).idx}function E(){y="POP";let G=x(),q=G==null?null:G-p;p=G,g&&g({action:y,location:V.location,delta:q})}function R(G,q){y="PUSH";let $=Pm(G)?G:xu(V.location,G,q);p=x()+1;let K=Wm($,p),ae=V.createHref($.mask||$);try{v.pushState(K,"",ae)}catch(Q){if(Q instanceof DOMException&&Q.name==="DataCloneError")throw Q;f.location.assign(ae)}d&&g&&g({action:y,location:V.location,delta:1})}function B(G,q){y="REPLACE";let $=Pm(G)?G:xu(V.location,G,q);p=x();let K=Wm($,p),ae=V.createHref($.mask||$);v.replaceState(K,"",ae),d&&g&&g({action:y,location:V.location,delta:0})}function U(G){return $g(f,G)}let V={get action(){return y},get location(){return o(f,v)},listen(G){if(g)throw new Error("A history only accepts one active listener");return f.addEventListener(Jm,E),g=G,()=>{f.removeEventListener(Jm,E),g=null}},createHref(G){return r(f,G)},createURL:U,encodeLocation(G){let q=U(G);return{pathname:q.pathname,search:q.search,hash:q.hash}},push:R,replace:B,go(G){return v.go(G)}};return V}function $g(o,r,c=!1){let u="http://localhost";o&&(u=o.location.origin!=="null"?o.location.origin:o.location.href),De(u,"No window.location.(origin|href) available to create URL");let f=typeof r=="string"?r:Zl(r);return f=f.replace(/ $/,"%20"),!c&&gh.test(f)&&(f=u+f),new URL(f,u)}var Su=new URL("http://localhost");function yh(o){if(o.createURL)return o.createURL("/");try{return new URL(o.createHref("/"),Su)}catch(r){return Su}}function iu(o,r){return o.origin===r.origin&&(o.origin!=="null"||o.protocol===r.protocol&&o.host===r.host)}var Fg=/^\/\/[^\\/]/;function $m(o){return Fg.test(o.replace(/[\t\n\r]/g,""))}function bh(o,r){if(o.startsWith("//"))return $m(o);let c=r.protocol.toLowerCase();if(!o.toLowerCase().startsWith(c))return!1;let u=o.slice(c.length);return r.host===""||u.startsWith("//")&&$m(u)}function xh(o){let r=o.replace(/[\t\n\r]/g,""),c=0;for(;r.charCodeAt(c)<=32;)c++;if(r=r.slice(c),!zo.test(r))return;let u;try{u=new URL(o,Su)}catch(f){return}if(!bh(o,u))throw new Error("External navigation is not allowed")}function Sh(o,r,c,u){let f=null;try{f=o==null?null:new URL(o,c)}catch(g){}let d=new URL(r,c),v=f!=null&&!iu(f,c),y=!iu(d,c);if(u==="reject"){if(v||y)throw new Error("External navigation is not allowed")}else if(y&&(f==null||!bh(o,f)||!iu(f,d)))throw new Error("External navigation is not allowed")}function wh(o,r,c="/"){return Ig(o,r,c,!1)}function Ig(o,r,c,u,f){let d=typeof r=="string"?Jl(r):r,v=ca(d.pathname||"/",c);if(v==null)return null;let y=ey(o),g=null,p=dy(v);for(let x=0;g==null&&x<y.length;++x)g=sy(y[x],p,u);return g}function ey(o){let r=Eh(o);return ty(r),r}function Eh(o,r=[],c=[],u="",f=!1){let d=(v,y,g=f,p)=>{let x={relativePath:p===void 0?v.path||"":p,caseSensitive:v.caseSensitive===!0,childrenIndex:y,route:v};if(x.relativePath.startsWith("/")){if(!x.relativePath.startsWith(u)&&g)return;De(x.relativePath.startsWith(u),`Absolute route path "${x.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),x.relativePath=x.relativePath.slice(u.length)}let E=Nt([u,x.relativePath]),R=c.concat(x);v.children&&v.children.length>0&&(De(v.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${E}".`),Eh(v.children,r,R,E,g)),!(v.path==null&&!v.index)&&r.push({path:E,score:cy(E,v.index),routesMeta:R.map((B,U)=>{let[V,G]=Ah(B.relativePath,B.caseSensitive,U===R.length-1);return He(ee({},B),{matcher:V,compiledParams:G})})})};return o.forEach((v,y)=>{var g;if(fy(v,c),v.path===""||!((g=v.path)!=null&&g.includes("?")))d(v,y);else for(let p of Th(v.path))d(v,y,!0,p)}),r}function Th(o){let r=o.split("/");if(r.length===0)return[];let[c,...u]=r,f=c.endsWith("?"),d=c.replace(/\?$/,"");if(u.length===0)return f?[d,""]:[d];let v=Th(u.join("/")),y=[];return y.push(...v.map(g=>g===""?d:[d,g].join("/"))),f&&y.push(...v),y.map(g=>o.startsWith("/")&&g===""?"/":g)}function ty(o){o.sort((r,c)=>r.score!==c.score?c.score-r.score:uy(r.routesMeta.map(u=>u.childrenIndex),c.routesMeta.map(u=>u.childrenIndex)))}var ay=/^:[\w-]+$/,ly=3,ny=2,iy=1,oy=10,ry=-2,Fm=o=>o==="*";function cy(o,r){let c=o.split("/"),u=c.length;return c.some(Fm)&&(u+=ry),r&&(u+=ny),c.filter(f=>!Fm(f)).reduce((f,d)=>f+(ay.test(d)?ly:d===""?iy:oy),u)}function uy(o,r){return o.length===r.length&&o.slice(0,-1).every((u,f)=>u===r[f])?o[o.length-1]-r[r.length-1]:0}function sy(o,r,c=!1){let{routesMeta:u}=o,f={},d="/",v=[];for(let y=0;y<u.length;++y){let g=u[y],p=y===u.length-1,x=d==="/"?r:r.slice(d.length)||"/",E={path:g.relativePath,caseSensitive:g.caseSensitive,end:p},R=g.matcher&&g.compiledParams?jh(E,x,g.matcher,g.compiledParams):_o(E,x),B=g.route;if(!R&&p&&c&&!u[u.length-1].route.index&&(R=_o({path:g.relativePath,caseSensitive:g.caseSensitive,end:!1},x)),!R)return null;Object.assign(f,R.params),v.push({params:f,pathname:Nt([d,R.pathname]),pathnameBase:py(Nt([d,R.pathnameBase])),route:B}),R.pathnameBase!=="/"&&(d=Nt([d,R.pathnameBase]))}return v}var Oo=12;function fy(o,r){let c=wu(o.path);for(let u of r)c+=wu(u.route.path);De(c<=Oo,`Route path ${JSON.stringify(o.path)} exceeds the limit of ${Oo} optional segments, counting its parent routes.`)}function wu(o){return o?o.split("?").length-1:0}function _o(o,r){typeof o=="string"&&(o={path:o,caseSensitive:!1,end:!0});let{path:c}=o;if(wu(c)>Oo)throw new Error(`Path pattern ${JSON.stringify(c)} exceeds the limit of ${Oo} optional segments.`);let[u,f]=Ah(c,o.caseSensitive,o.end);return jh(o,r,u,f)}function jh(o,r,c,u){let f=r.match(c);if(!f)return null;let d=f[0],v=Kl(d,1),y=f.slice(1);return{params:u.reduce((p,{paramName:x,isOptional:E},R)=>{if(x==="*"){let U=y[R]||"";v=Kl(d.slice(0,d.length-U.length),1)}const B=y[R];return E&&!B?p[x]=void 0:p[x]=(B||"").replace(/%2F/g,"/"),p},{}),pathname:d,pathnameBase:v,pattern:o}}function Ah(o,r=!1,c=!0){Xt(o==="*"||!o.endsWith("*")||o.endsWith("/*"),`Route path "${o}" will be treated as if it were "${o.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${o.replace(/\*$/,"/*")}".`);let u=[],f="^"+o.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(v,y,g,p,x)=>{if(u.push({paramName:y,isOptional:g!=null}),g){let E=x.charAt(p+v.length);return E&&E!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return o.endsWith("*")?(u.push({paramName:"*"}),f+=o==="*"||o==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):c?f+="\\/*$":o!==""&&o!=="/"&&(f+="(?:(?=\\/|$))"),[new RegExp(f,r?void 0:"i"),u]}function dy(o){try{return o.split("/").map(r=>decodeURIComponent(r).replace(/\//g,"%2F")).join("/")}catch(r){return Xt(!1,`The URL path "${o}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${r}).`),o}}function ca(o,r){if(r==="/")return o;if(!o.toLowerCase().startsWith(r.toLowerCase()))return null;let c=r.endsWith("/")?r.length-1:r.length,u=o.charAt(c);return u&&u!=="/"?null:o.slice(c)||"/"}function my(o,r="/"){let{pathname:c,search:u="",hash:f=""}=typeof o=="string"?Jl(o):o,d;return c?(c=Rh(c),c.startsWith("/")||c.startsWith("\\")?d=Im(c.substring(1),"/"):d=Im(c,r)):d=r,{pathname:d,search:vy(u),hash:gy(f)}}function Im(o,r){let c=Kl(r).split("/");return o.split("/").forEach(f=>{f===".."?c.length>1&&c.pop():f!=="."&&c.push(f)}),c.length>1?c.join("/"):"/"}function ou(o,r,c,u){return`Cannot include a '${o}' character in a manually specified \`to.${r}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${c}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function hy(o){return o.filter((r,c)=>c===0||r.route.path&&r.route.path.length>0)}function Mh(o){let r=hy(o);return r.map((c,u)=>u===r.length-1?c.pathname:c.pathnameBase)}function _u(o,r,c,u=!1){let f;typeof o=="string"?f=Jl(o):(f=ee({},o),De(!f.pathname||!f.pathname.includes("?"),ou("?","pathname","search",f)),De(!f.pathname||!f.pathname.includes("#"),ou("#","pathname","hash",f)),De(!f.search||!f.search.includes("#"),ou("#","search","hash",f)));let d=o===""||f.pathname==="",v=d?"/":f.pathname,y;if(v==null)y=c;else{let E=r.length-1;if(!u&&v.startsWith("..")){let R=v.split("/");for(;R[0]==="..";)R.shift(),E-=1;f.pathname=R.join("/")}y=E>=0?r[E]:"/"}let g=my(f,y),p=v&&v!=="/"&&v.endsWith("/"),x=(d||v===".")&&c.endsWith("/");return!g.pathname.endsWith("/")&&(p||x)&&(g.pathname+="/"),g}var Rh=o=>o.replace(/[\\/]{2,}/g,"/"),Nt=o=>Rh(o.join("/"));function Kl(o,r=0){let c=o.length;for(;c>r&&o.charCodeAt(c-1)===47;)c--;return c===o.length?o:o.slice(0,c)}var py=o=>Kl(o).replace(/^\/*/,"/"),vy=o=>!o||o==="?"?"":o.startsWith("?")?o:"?"+o,gy=o=>!o||o==="#"?"":o.startsWith("#")?o:"#"+o,yy=class{constructor(o,r,c,u=!1){this.status=o,this.statusText=r||"",this.internal=u,c instanceof Error?(this.data=c.toString(),this.error=c):this.data=c}};function by(o){return o!=null&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.internal=="boolean"&&"data"in o}function xy(o){let r=o.map(c=>c.route.path).filter(Boolean);return Nt(r)||"/"}var Dh=typeof window!="undefined"&&typeof window.document!="undefined"&&typeof window.document.createElement!="undefined";function Ch(o,r){let c=o;if(typeof c!="string"||!zo.test(c))return{absoluteURL:void 0,isExternal:!1,to:c};let u=c,f=!1;if(Dh)try{let d=new URL(window.location.href),v=gh.test(c)?new URL(Kg(c,d.protocol)):new URL(c),y=ca(v.pathname,r);v.origin===d.origin&&y!=null?c=y+v.search+v.hash:f=!0}catch(d){Xt(!1,`<Link to="${c}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:u,isExternal:f,to:c}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Oh=["POST","PUT","PATCH","DELETE"];new Set(Oh);var Sy=["GET",...Oh];new Set(Sy);var wy=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function Ey(o){try{return wy.includes(new URL(o).protocol)}catch(r){return!1}}var Pl=T.createContext(null);Pl.displayName="DataRouter";var Lo=T.createContext(null);Lo.displayName="DataRouterState";var _h=T.createContext(!1);function Ty(){return T.useContext(_h)}var zh=T.createContext({isTransitioning:!1});zh.displayName="ViewTransition";var jy=T.createContext(new Map);jy.displayName="Fetchers";var Ay=T.createContext(null);Ay.displayName="Await";var Mt=T.createContext(null);Mt.displayName="Navigation";var ai=T.createContext(null);ai.displayName="Location";var Ht=T.createContext({outlet:null,matches:[],isDataRoute:!1});Ht.displayName="Route";var zu=T.createContext(null);zu.displayName="RouteError";var Lh="REACT_ROUTER_ERROR",My="REDIRECT",Ry="ROUTE_ERROR_RESPONSE";function Dy(o){if(o.startsWith(`${Lh}:${My}:{`))try{let r=JSON.parse(o.slice(28));if(typeof r=="object"&&r&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.location=="string"&&typeof r.reloadDocument=="boolean"&&typeof r.replace=="boolean")return r}catch(r){}}function Cy(o){if(o.startsWith(`${Lh}:${Ry}:{`))try{let r=JSON.parse(o.slice(40));if(typeof r=="object"&&r&&typeof r.status=="number"&&typeof r.statusText=="string")return new yy(r.status,r.statusText,r.data)}catch(r){}}function Oy(o,{relative:r}={}){De(li(),"useHref() may be used only in the context of a <Router> component.");let{basename:c,navigator:u}=T.useContext(Mt),{hash:f,pathname:d,search:v}=ni(o,{relative:r}),y=d;return c!=="/"&&(y=d==="/"?c:Nt([c,d])),u.createHref({pathname:y,search:v,hash:f})}function li(){return T.useContext(ai)!=null}function Rt(){return De(li(),"useLocation() may be used only in the context of a <Router> component."),T.useContext(ai).location}var Nh="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Hh(o){T.useContext(Mt).static||T.useLayoutEffect(o)}function _y(){let{isDataRoute:o}=T.useContext(Ht);return o?Jy():zy()}function zy(){De(li(),"useNavigate() may be used only in the context of a <Router> component.");let o=T.useContext(Pl),{basename:r,navigator:c}=T.useContext(Mt),{matches:u}=T.useContext(Ht),{pathname:f}=Rt(),d=JSON.stringify(Mh(u)),v=T.useRef(!1);return Hh(()=>{v.current=!0}),T.useCallback((g,p={})=>{if(Xt(v.current,Nh),!v.current)return;if(typeof g=="number"){c.go(g);return}let x=_u(g,JSON.parse(d),f,p.relative==="path");o==null&&r!=="/"&&(x.pathname=x.pathname==="/"?r:Nt([r,x.pathname])),Sh(typeof g=="string"?g:Zl(g),c.createHref(x),yh(c),"reject"),(p.replace?c.replace:c.push)(x,p.state,p)},[r,c,d,f,o])}var Ly=T.createContext(null);function Ny(o){let r=T.useContext(Ht).outlet;return T.useMemo(()=>r&&T.createElement(Ly.Provider,{value:o},r),[r,o])}function Hy(){var c;let{matches:o}=T.useContext(Ht),r=o[o.length-1];return(c=r==null?void 0:r.params)!=null?c:{}}function ni(o,{relative:r}={}){let{matches:c}=T.useContext(Ht),{pathname:u}=Rt(),f=JSON.stringify(Mh(c));return T.useMemo(()=>_u(o,JSON.parse(f),u,r==="path"),[o,f,u,r])}function By(o,r){return Bh(o,r)}function Bh(o,r,c){var G;De(li(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=T.useContext(Mt),{matches:f}=T.useContext(Ht),d=f[f.length-1],v=d?d.params:{},y=d?d.pathname:"/",g=d?d.pathnameBase:"/",p=d&&d.route;{let q=p&&p.path||"";qh(y,!p||q.endsWith("*")||q.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${y}" (under <Route path="${q}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${q}"> to <Route path="${q==="/"?"*":`${q}/*`}">.`)}let x=Rt(),E;if(r){let q=typeof r=="string"?Jl(r):r;De(g==="/"||((G=q.pathname)==null?void 0:G.startsWith(g)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${g}" but pathname "${q.pathname}" was given in the \`location\` prop.`),E=q}else E=x;let R=E.pathname||"/",B=R;if(g!=="/"){let q=g.replace(/^\//,"").split("/");B="/"+R.replace(/^\//,"").split("/").slice(q.length).join("/")}let U=c&&c.state.matches.length?c.state.matches.map(q=>Object.assign(q,{route:c.manifest[q.route.id]||q.route})):wh(o,{pathname:B});Xt(p||U!=null,`No routes matched location "${E.pathname}${E.search}${E.hash}" `),Xt(U==null||U[U.length-1].route.element!==void 0||U[U.length-1].route.Component!==void 0||U[U.length-1].route.lazy!==void 0,`Matched leaf route at location "${E.pathname}${E.search}${E.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let V=Yy(U&&U.map(q=>Object.assign({},q,{params:Object.assign({},v,q.params),pathname:Nt([g,u.encodeLocation?u.encodeLocation(q.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:q.pathname]),pathnameBase:q.pathnameBase==="/"?g:Nt([g,u.encodeLocation?u.encodeLocation(q.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:q.pathnameBase])})),f,c);return r&&V?T.createElement(ai.Provider,{value:{location:ee({pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0},E),navigationType:"POP"}},V):V}function Uy(){let o=Ky(),r=by(o)?`${o.status} ${o.statusText}`:o instanceof Error?o.message:JSON.stringify(o),c=o instanceof Error?o.stack:null,u="rgba(200,200,200, 0.5)",f={padding:"0.5rem",backgroundColor:u},d={padding:"2px 4px",backgroundColor:u},v=null;return console.error("Error handled by React Router default ErrorBoundary:",o),v=T.createElement(T.Fragment,null,T.createElement("p",null,"💿 Hey developer 👋"),T.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",T.createElement("code",{style:d},"ErrorBoundary")," or"," ",T.createElement("code",{style:d},"errorElement")," prop on your route.")),T.createElement(T.Fragment,null,T.createElement("h2",null,"Unexpected Application Error!"),T.createElement("h3",{style:{fontStyle:"italic"}},r),c?T.createElement("pre",{style:f},c):null,v)}var qy=T.createElement(Uy,null),Uh=class extends T.Component{constructor(o){super(o),this.state={location:o.location,revalidation:o.revalidation,error:o.error}}static getDerivedStateFromError(o){return{error:o}}static getDerivedStateFromProps(o,r){return r.location!==o.location||r.revalidation!=="idle"&&o.revalidation==="idle"?{error:o.error,location:o.location,revalidation:o.revalidation}:{error:o.error!==void 0?o.error:r.error,location:r.location,revalidation:o.revalidation||r.revalidation}}componentDidCatch(o,r){this.props.onError?this.props.onError(o,r):console.error("React Router caught the following error during render",o)}render(){let o=this.state.error;if(this.context&&typeof o=="object"&&o&&"digest"in o&&typeof o.digest=="string"){const c=Cy(o.digest);c&&(o=c)}let r=o!==void 0?T.createElement(Ht.Provider,{value:this.props.routeContext},T.createElement(zu.Provider,{value:o,children:this.props.component})):this.props.children;return this.context?T.createElement(ky,{error:o},r):r}};Uh.contextType=_h;var ru=new WeakMap;function ky({children:o,error:r}){let{basename:c,navigator:u}=T.useContext(Mt);if(typeof r=="object"&&r&&"digest"in r&&typeof r.digest=="string"){let f=Dy(r.digest);if(f){let d=ru.get(r);if(d)throw d;let v=Ch(f.location,c),y=v.absoluteURL||v.to;if(Sh(f.location,y,yh(u),"allow-explicit"),Ey(y))throw new Error("Invalid redirect location");if(Dh&&!ru.get(r))if(v.isExternal||f.reloadDocument)window.location.href=y;else{const g=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(v.to,{replace:f.replace}));throw ru.set(r,g),g}return T.createElement("meta",{httpEquiv:"refresh",content:`0;url=${y}`})}}return o}function Gy({routeContext:o,match:r,children:c}){let u=T.useContext(Pl);return u&&u.static&&u.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=r.route.id),T.createElement(Ht.Provider,{value:o},c)}function Yy(o,r=[],c){let u=c==null?void 0:c.state;if(o==null){if(!u)return null;if(u.errors)o=u.matches;else if(r.length===0&&!u.initialized&&u.matches.length>0)o=u.matches;else return null}let f=o,d=u==null?void 0:u.errors;if(d!=null){let x=f.findIndex(E=>E.route.id&&(d==null?void 0:d[E.route.id])!==void 0);De(x>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`),f=f.slice(0,Math.min(f.length,x+1))}let v=!1,y=-1;if(c&&u){v=u.renderFallback;for(let x=0;x<f.length;x++){let E=f[x];if((E.route.HydrateFallback||E.route.hydrateFallbackElement)&&(y=x),E.route.id){let{loaderData:R,errors:B}=u,U=E.route.loader&&!R.hasOwnProperty(E.route.id)&&(!B||B[E.route.id]===void 0);if(E.route.lazy||U){c.isStatic&&(v=!0),y>=0?f=f.slice(0,y+1):f=[f[0]];break}}}}let g=c==null?void 0:c.onError,p=u&&g?(x,E)=>{var R,B,U;g(x,{location:u.location,params:(U=(B=(R=u.matches)==null?void 0:R[0])==null?void 0:B.params)!=null?U:{},pattern:xy(u.matches),errorInfo:E})}:void 0;return f.reduceRight((x,E,R)=>{let B,U=!1,V=null,G=null;u&&(B=d&&E.route.id?d[E.route.id]:void 0,V=E.route.errorElement||qy,v&&(y<0&&R===0?(qh("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),U=!0,G=null):y===R&&(U=!0,G=E.route.hydrateFallbackElement||null)));let q=r.concat(f.slice(0,R+1)),$=()=>{let K;return B?K=V:U?K=G:E.route.Component?K=T.createElement(E.route.Component,null):E.route.element?K=E.route.element:K=x,T.createElement(Gy,{match:E,routeContext:{outlet:x,matches:q,isDataRoute:u!=null},children:K})};return u&&(E.route.ErrorBoundary||E.route.errorElement||R===0)?T.createElement(Uh,{location:u.location,revalidation:u.revalidation,component:V,error:B,children:$(),routeContext:{outlet:null,matches:q,isDataRoute:!0},onError:p}):$()},null)}function Lu(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Vy(o){let r=T.useContext(Pl);return De(r,Lu(o)),r}function Xy(o){let r=T.useContext(Lo);return De(r,Lu(o)),r}function Qy(o){let r=T.useContext(Ht);return De(r,Lu(o)),r}function Nu(o){let r=Qy(o),c=r.matches[r.matches.length-1];return De(c.route.id,`${o} can only be used on routes that contain a unique "id"`),c.route.id}function Zy(){return Nu("useRouteId")}function Ky(){var u;let o=T.useContext(zu),r=Xy("useRouteError"),c=Nu("useRouteError");return o!==void 0?o:(u=r.errors)==null?void 0:u[c]}function Jy(){let{router:o}=Vy("useNavigate"),r=Nu("useNavigate"),c=T.useRef(!1);return Hh(()=>{c.current=!0}),T.useCallback((v,...y)=>_t(this,[v,...y],function*(f,d={}){Xt(c.current,Nh),c.current&&(typeof f=="number"?yield o.navigate(f):yield o.navigate(f,ee({fromRouteId:r},d)))}),[o,r])}var eh={};function qh(o,r,c){!r&&!eh[o]&&(eh[o]=!0,Xt(!1,c))}T.memo(Py);function Py({routes:o,manifest:r,future:c,state:u,isStatic:f,onError:d}){return Bh(o,void 0,{manifest:r,state:u,isStatic:f,onError:d})}function Wy(o){return Ny(o.context)}function La(o){De(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function $y({basename:o="/",children:r=null,location:c,navigationType:u="POP",navigator:f,static:d=!1,useTransitions:v}){De(!li(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let y=o.replace(/^\/*/,"/"),g=T.useMemo(()=>({basename:y,navigator:f,static:d,useTransitions:v,future:{}}),[y,f,d,v]);typeof c=="string"&&(c=Jl(c));let{pathname:p="/",search:x="",hash:E="",state:R=null,key:B="default",mask:U}=c,V=T.useMemo(()=>{let G=ca(p,y);return G==null?null:{location:{pathname:G,search:x,hash:E,state:R,key:B,mask:U},navigationType:u}},[y,p,x,E,R,B,u,U]);return Xt(V!=null,`<Router basename="${y}"> is not able to match the URL "${p}${x}${E}" because it does not start with the basename, so the <Router> won't render anything.`),V==null?null:T.createElement(Mt.Provider,{value:g},T.createElement(ai.Provider,{children:r,value:V}))}function Fy({children:o,location:r}){return By(Eu(o),r)}function Eu(o,r=[]){let c=[];return T.Children.forEach(o,(u,f)=>{if(!T.isValidElement(u))return;let d=[...r,f];if(u.type===T.Fragment){c.push.apply(c,Eu(u.props.children,d));return}De(u.type===La,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),De(!u.props.index||!u.props.children,"An index route cannot have child routes.");let v={id:u.props.id||d.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,middleware:u.props.middleware,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(v.children=Eu(u.props.children,d)),c.push(v)}),c}var jo="get",Ao="application/x-www-form-urlencoded";function No(o){return typeof HTMLElement!="undefined"&&o instanceof HTMLElement}function Iy(o){return No(o)&&o.tagName.toLowerCase()==="button"}function e0(o){return No(o)&&o.tagName.toLowerCase()==="form"}function t0(o){return No(o)&&o.tagName.toLowerCase()==="input"}function a0(o){return!!(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)}function l0(o,r){return o.button===0&&(!r||r==="_self")&&!a0(o)}var wo=null;function n0(){if(wo===null)try{new FormData(document.createElement("form"),0),wo=!1}catch(o){wo=!0}return wo}var i0=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function cu(o){return o!=null&&!i0.has(o)?(Xt(!1,`"${o}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Ao}"`),null):o}function o0(o,r){let c,u,f,d,v;if(e0(o)){let y=o.getAttribute("action");u=y?ca(y,r):null,c=o.getAttribute("method")||jo,f=cu(o.getAttribute("enctype"))||Ao,d=new FormData(o)}else if(Iy(o)||t0(o)&&(o.type==="submit"||o.type==="image")){let y=o.form;if(y==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let g=o.getAttribute("formaction")||y.getAttribute("action");if(u=g?ca(g,r):null,c=o.getAttribute("formmethod")||y.getAttribute("method")||jo,f=cu(o.getAttribute("formenctype"))||cu(y.getAttribute("enctype"))||Ao,d=new FormData(y,o),!n0()){let{name:p,type:x,value:E}=o;if(x==="image"){let R=p?`${p}.`:"";d.append(`${R}x`,"0"),d.append(`${R}y`,"0")}else p&&d.append(p,E)}}else{if(No(o))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');c=jo,u=null,f=Ao,v=o}return d&&f==="text/plain"&&(v=d,d=void 0),{action:u,method:c.toLowerCase(),encType:f,formData:d,body:v}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Hu(o,r){if(o===!1||o===null||typeof o=="undefined")throw new Error(r)}function kh(o,r,c,u){let f=typeof o=="string"?new URL(o,typeof window=="undefined"?"server://singlefetch/":window.location.origin):o;return c?f.pathname.endsWith("/")?f.pathname=`${f.pathname}_.${u}`:f.pathname=`${f.pathname}.${u}`:f.pathname==="/"?f.pathname=`_root.${u}`:r&&ca(f.pathname,r)==="/"?f.pathname=`${Kl(r)}/_root.${u}`:f.pathname=`${Kl(f.pathname)}.${u}`,f}function r0(o,r){return _t(this,null,function*(){if(o.id in r)return r[o.id];try{let c=yield import(o.module);return r[o.id]=c,c}catch(c){return console.error(`Error loading route module \`${o.module}\`, reloading page...`),console.error(c),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}})}function c0(o){return o==null?!1:o.href==null?o.rel==="preload"&&typeof o.imageSrcSet=="string"&&typeof o.imageSizes=="string":typeof o.rel=="string"&&typeof o.href=="string"}function u0(o,r,c){return _t(this,null,function*(){let u=yield Promise.all(o.map(f=>_t(this,null,function*(){let d=r.routes[f.route.id];if(d){let v=yield r0(d,c);return v.links?v.links():[]}return[]})));return m0(u.flat(1).filter(c0).filter(f=>f.rel==="stylesheet"||f.rel==="preload").map(f=>f.rel==="stylesheet"?He(ee({},f),{rel:"prefetch",as:"style"}):He(ee({},f),{rel:"prefetch"})))})}function th(o,r,c,u,f,d){let v=(g,p)=>c[p]?g.route.id!==c[p].route.id:!0,y=(g,p)=>{var x;return c[p].pathname!==g.pathname||((x=c[p].route.path)==null?void 0:x.endsWith("*"))&&c[p].params["*"]!==g.params["*"]};return d==="assets"?r.filter((g,p)=>v(g,p)||y(g,p)):d==="data"?r.filter((g,p)=>{var E;let x=u.routes[g.route.id];if(!x||!x.hasLoader)return!1;if(v(g,p)||y(g,p))return!0;if(g.route.shouldRevalidate){let R=g.route.shouldRevalidate({currentUrl:new URL(f.pathname+f.search+f.hash,window.origin),currentParams:((E=c[0])==null?void 0:E.params)||{},nextUrl:new URL(o,window.origin),nextParams:g.params,defaultShouldRevalidate:!0});if(typeof R=="boolean")return R}return!0}):[]}function s0(o,r,{includeHydrateFallback:c}={}){return f0(o.map(u=>{let f=r.routes[u.route.id];if(!f)return[];let d=[f.module];return f.clientActionModule&&(d=d.concat(f.clientActionModule)),f.clientLoaderModule&&(d=d.concat(f.clientLoaderModule)),c&&f.hydrateFallbackModule&&(d=d.concat(f.hydrateFallbackModule)),f.imports&&(d=d.concat(f.imports)),d}).flat(1))}function f0(o){return[...new Set(o)]}function d0(o){let r={},c=Object.keys(o).sort();for(let u of c)r[u]=o[u];return r}function m0(o,r){let c=new Set;return new Set(r),o.reduce((u,f)=>{let d=JSON.stringify(d0(f));return c.has(d)||(c.add(d),u.push({key:d,link:f})),u},[])}function Bu(){let o=T.useContext(Pl);return Hu(o,"You must render this element inside a <DataRouterContext.Provider> element"),o}function h0(){let o=T.useContext(Lo);return Hu(o,"You must render this element inside a <DataRouterStateContext.Provider> element"),o}var Uu=T.createContext(void 0);Uu.displayName="FrameworkContext";function Ho(){let o=T.useContext(Uu);return Hu(o,"You must render this element inside a <HydratedRouter> element"),o}function p0(o,r){let c=T.useContext(Uu),[u,f]=T.useState(!1),[d,v]=T.useState(!1),{onFocus:y,onBlur:g,onMouseEnter:p,onMouseLeave:x,onTouchStart:E}=r,R=T.useRef(null);T.useEffect(()=>{if(o==="render"&&v(!0),o==="viewport"){let V=q=>{q.forEach($=>{v($.isIntersecting)})},G=new IntersectionObserver(V,{threshold:.5});return R.current&&G.observe(R.current),()=>{G.disconnect()}}},[o]),T.useEffect(()=>{if(u){let V=setTimeout(()=>{v(!0)},100);return()=>{clearTimeout(V)}}},[u]);let B=()=>{f(!0)},U=()=>{f(!1),v(!1)};return c?o!=="intent"?[d,R,{}]:[d,R,{onFocus:$n(y,B),onBlur:$n(g,U),onMouseEnter:$n(p,B),onMouseLeave:$n(x,U),onTouchStart:$n(E,B)}]:[!1,R,{}]}function $n(o,r){return c=>{o&&o(c),c.defaultPrevented||r(c)}}function v0(c){var u=c,{page:o}=u,r=oa(u,["page"]);let f=Ty(),{nonce:d}=Ho(),{router:v}=Bu(),y=T.useMemo(()=>wh(v.routes,o,v.basename),[v.routes,o,v.basename]);return y?(r.nonce==null&&d&&(r=He(ee({},r),{nonce:d})),f?T.createElement(y0,ee({page:o,matches:y},r)):T.createElement(b0,ee({page:o,matches:y},r))):null}function g0(o){let{manifest:r,routeModules:c}=Ho(),[u,f]=T.useState([]);return T.useEffect(()=>{let d=!1;return u0(o,r,c).then(v=>{d||f(v)}),()=>{d=!0}},[o,r,c]),u}function y0(u){var f=u,{page:o,matches:r}=f,c=oa(f,["page","matches"]);let d=Rt(),{future:v}=Ho(),{basename:y}=Bu(),g=T.useMemo(()=>{if(o===d.pathname+d.search+d.hash)return[];let p=kh(o,y,v.v8_trailingSlashAwareDataRequests,"rsc"),x=!1,E=[];for(let R of r)typeof R.route.shouldRevalidate=="function"?x=!0:E.push(R.route.id);return x&&E.length>0&&p.searchParams.set("_routes",E.join(",")),[p.pathname+p.search]},[y,v.v8_trailingSlashAwareDataRequests,o,d,r]);return T.createElement(T.Fragment,null,g.map(p=>T.createElement("link",ee({key:p,rel:"prefetch",as:"fetch",href:p},c))))}function b0(u){var f=u,{page:o,matches:r}=f,c=oa(f,["page","matches"]);let d=Rt(),{future:v,manifest:y,routeModules:g}=Ho(),{basename:p}=Bu(),{loaderData:x,matches:E}=h0(),R=T.useMemo(()=>th(o,r,E,y,d,"data"),[o,r,E,y,d]),B=T.useMemo(()=>th(o,r,E,y,d,"assets"),[o,r,E,y,d]),U=T.useMemo(()=>{if(o===d.pathname+d.search+d.hash)return[];let q=new Set,$=!1;if(r.forEach(ae=>{var ve;let Q=y.routes[ae.route.id];!Q||!Q.hasLoader||(!R.some(re=>re.route.id===ae.route.id)&&ae.route.id in x&&((ve=g[ae.route.id])!=null&&ve.shouldRevalidate)||Q.hasClientLoader?$=!0:q.add(ae.route.id))}),q.size===0)return[];let K=kh(o,p,v.v8_trailingSlashAwareDataRequests,"data");return $&&q.size>0&&K.searchParams.set("_routes",r.filter(ae=>q.has(ae.route.id)).map(ae=>ae.route.id).join(",")),[K.pathname+K.search]},[p,v.v8_trailingSlashAwareDataRequests,x,d,y,R,r,o,g]),V=T.useMemo(()=>s0(B,y),[B,y]),G=g0(B);return T.createElement(T.Fragment,null,U.map(q=>T.createElement("link",ee({key:q,rel:"prefetch",as:"fetch",href:q},c))),V.map(q=>T.createElement("link",ee({key:q,rel:"modulepreload",href:q},c))),G.map(({key:q,link:$})=>{var K;return T.createElement("link",He(ee({key:q,nonce:c.nonce},$),{crossOrigin:(K=$.crossOrigin)!=null?K:c.crossOrigin}))}))}function x0(...o){return r=>{o.forEach(c=>{typeof c=="function"?c(r):c!=null&&(c.current=r)})}}var S0=typeof window!="undefined"&&typeof window.document!="undefined"&&typeof window.document.createElement!="undefined";try{S0&&(window.__reactRouterVersion="7.18.8")}catch(o){}function w0({basename:o,children:r,useTransitions:c,window:u}){let f=T.useRef();f.current==null&&(f.current=Jg({window:u,v5Compat:!0}));let d=f.current,[v,y]=T.useState({action:d.action,location:d.location}),g=T.useCallback(p=>{c===!1?y(p):T.startTransition(()=>y(p))},[c]);return T.useLayoutEffect(()=>d.listen(g),[d,g]),T.createElement($y,{basename:o,children:r,location:v.location,navigationType:v.action,navigator:d,useTransitions:c})}var Vt=T.forwardRef(function(G,V){var q=G,{onClick:r,discover:c="render",prefetch:u="none",relative:f,reloadDocument:d,replace:v,mask:y,state:g,target:p,to:x,preventScrollReset:E,viewTransition:R,defaultShouldRevalidate:B}=q,U=oa(q,["onClick","discover","prefetch","relative","reloadDocument","replace","mask","state","target","to","preventScrollReset","viewTransition","defaultShouldRevalidate"]);let{basename:$,navigator:K,useTransitions:ae}=T.useContext(Mt),Q=typeof x=="string"&&zo.test(x),ve=Ch(x,$);x=ve.to;let re=Oy(x,{relative:f}),ce=Rt(),ue=null;if(y){let k=_u(y,[],ce.mask?ce.mask.pathname:"/",!0);$!=="/"&&(k.pathname=k.pathname==="/"?$:Nt([$,k.pathname])),ue=K.createHref(k)}let[Ce,we,je]=p0(u,U),Ge=A0(x,{replace:v,mask:y,state:g,target:p,preventScrollReset:E,relative:f,viewTransition:R,defaultShouldRevalidate:B,useTransitions:ae});function Pe(k){r&&r(k),k.defaultPrevented||Ge(k)}let Ae=!(ve.isExternal||d),O=(Ae?ue:void 0)||ve.absoluteURL||re;xh(O);let z=T.createElement("a",He(ee(ee({},U),je),{href:O,onClick:Ae?Pe:r,ref:x0(V,we),target:p,"data-discover":!Q&&c==="render"?"true":void 0}));return Ce&&!Q?T.createElement(T.Fragment,null,z,T.createElement(v0,{page:re})):z});Vt.displayName="Link";var E0=T.forwardRef(function(E,x){var R=E,{"aria-current":r="page",caseSensitive:c=!1,className:u="",end:f=!1,style:d,to:v,viewTransition:y,children:g}=R,p=oa(R,["aria-current","caseSensitive","className","end","style","to","viewTransition","children"]);let B=ni(v,{relative:p.relative}),U=Rt(),V=T.useContext(Lo),{navigator:G,basename:q}=T.useContext(Mt),$=V!=null&&O0(B)&&y===!0,K=G.encodeLocation?G.encodeLocation(B).pathname:B.pathname,ae=U.pathname,Q=V&&V.navigation&&V.navigation.location?V.navigation.location.pathname:null;c||(ae=ae.toLowerCase(),Q=Q?Q.toLowerCase():null,K=K.toLowerCase()),Q&&q&&(Q=ca(Q,q)||Q);const ve=K!=="/"&&K.endsWith("/")?K.length-1:K.length;let re=ae===K||!f&&ae.startsWith(K)&&ae.charAt(ve)==="/",ce=Q!=null&&(Q===K||!f&&Q.startsWith(K)&&Q.charAt(K.length)==="/"),ue={isActive:re,isPending:ce,isTransitioning:$},Ce=re?r:void 0,we;typeof u=="function"?we=u(ue):we=[u,re?"active":null,ce?"pending":null,$?"transitioning":null].filter(Boolean).join(" ");let je=typeof d=="function"?d(ue):d;return T.createElement(Vt,He(ee({},p),{"aria-current":Ce,className:we,ref:x,style:je,to:v,viewTransition:y}),typeof g=="function"?g(ue):g)});E0.displayName="NavLink";var T0=T.forwardRef((V,U)=>{var G=V,{discover:o="render",fetcherKey:r,navigate:c,reloadDocument:u,replace:f,state:d,method:v=jo,action:y,onSubmit:g,relative:p,preventScrollReset:x,viewTransition:E,defaultShouldRevalidate:R}=G,B=oa(G,["discover","fetcherKey","navigate","reloadDocument","replace","state","method","action","onSubmit","relative","preventScrollReset","viewTransition","defaultShouldRevalidate"]);let{useTransitions:q}=T.useContext(Mt),$=D0(),K=C0(y,{relative:p}),ae=v.toLowerCase()==="get"?"get":"post",Q=typeof y=="string"&&zo.test(y),ve=re=>{if(g&&g(re),re.defaultPrevented)return;re.preventDefault();let ce=re.nativeEvent.submitter,ue=(ce==null?void 0:ce.getAttribute("formmethod"))||v,Ce=()=>$(ce||re.currentTarget,{fetcherKey:r,method:ue,navigate:c,replace:f,state:d,relative:p,preventScrollReset:x,viewTransition:E,defaultShouldRevalidate:R});q&&c!==!1?T.startTransition(()=>Ce()):Ce()};return T.createElement("form",He(ee({ref:U,method:ae,action:K,onSubmit:u?g:ve},B),{"data-discover":!Q&&o==="render"?"true":void 0}))});T0.displayName="Form";function j0(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Gh(o){let r=T.useContext(Pl);return De(r,j0(o)),r}function A0(o,{target:r,replace:c,mask:u,state:f,preventScrollReset:d,relative:v,viewTransition:y,defaultShouldRevalidate:g,useTransitions:p}={}){let x=_y(),E=Rt(),R=ni(o,{relative:v});return T.useCallback(B=>{if(l0(B,r)){B.preventDefault();let U=c!==void 0?c:Zl(E)===Zl(R),V=()=>x(o,{replace:U,mask:u,state:f,preventScrollReset:d,relative:v,viewTransition:y,defaultShouldRevalidate:g});p?T.startTransition(()=>V()):V()}},[E,x,R,c,u,f,r,o,d,v,y,g,p])}var M0=0,R0=()=>`__${String(++M0)}__`;function D0(){let{router:o}=Gh("useSubmit"),{basename:r}=T.useContext(Mt),c=Zy(),u=o.fetch,f=o.navigate;return T.useCallback((y,...g)=>_t(this,[y,...g],function*(d,v={}){let{action:p,method:x,encType:E,formData:R,body:B}=o0(d,r);if(v.navigate===!1){let U=v.fetcherKey||R0();yield u(U,c,v.action||p,{defaultShouldRevalidate:v.defaultShouldRevalidate,preventScrollReset:v.preventScrollReset,formData:R,body:B,formMethod:v.method||x,formEncType:v.encType||E,flushSync:v.flushSync})}else yield f(v.action||p,{defaultShouldRevalidate:v.defaultShouldRevalidate,preventScrollReset:v.preventScrollReset,formData:R,body:B,formMethod:v.method||x,formEncType:v.encType||E,replace:v.replace,state:v.state,fromRouteId:c,flushSync:v.flushSync,viewTransition:v.viewTransition})}),[u,f,r,c])}function C0(o,{relative:r}={}){let{basename:c}=T.useContext(Mt),u=T.useContext(Ht);De(u,"useFormAction must be used inside a RouteContext");let[f]=u.matches.slice(-1),d=ee({},ni(o||".",{relative:r})),v=Rt();if(o==null){d.search=v.search;let g=new URLSearchParams(d.search),p=g.getAll("index");if(p.some(E=>E==="")){g.delete("index"),p.filter(R=>R).forEach(R=>g.append("index",R));let E=g.toString();d.search=E?`?${E}`:""}}(!o||o===".")&&f.route.index&&(d.search=d.search?d.search.replace(/^\?/,"?index&"):"?index"),c!=="/"&&(d.pathname=d.pathname==="/"?c:Nt([c,d.pathname]));let y=Zl(d);return xh(y),y}function O0(o,{relative:r}={}){let c=T.useContext(zh);De(c!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=Gh("useViewTransitionState"),f=ni(o,{relative:r});if(!c.isTransitioning)return!1;let d=ca(c.currentLocation.pathname,u)||c.currentLocation.pathname,v=ca(c.nextLocation.pathname,u)||c.nextLocation.pathname;return _o(f.pathname,v)!=null||_o(f.pathname,d)!=null}var _0=vh();const z0=ll(_0);var uu,ah;function L0(){if(ah)return uu;ah=1;var o=typeof Element!="undefined",r=typeof Map=="function",c=typeof Set=="function",u=typeof ArrayBuffer=="function"&&!!ArrayBuffer.isView;function f(d,v){if(d===v)return!0;if(d&&v&&typeof d=="object"&&typeof v=="object"){if(d.constructor!==v.constructor)return!1;var y,g,p;if(Array.isArray(d)){if(y=d.length,y!=v.length)return!1;for(g=y;g--!==0;)if(!f(d[g],v[g]))return!1;return!0}var x;if(r&&d instanceof Map&&v instanceof Map){if(d.size!==v.size)return!1;for(x=d.entries();!(g=x.next()).done;)if(!v.has(g.value[0]))return!1;for(x=d.entries();!(g=x.next()).done;)if(!f(g.value[1],v.get(g.value[0])))return!1;return!0}if(c&&d instanceof Set&&v instanceof Set){if(d.size!==v.size)return!1;for(x=d.entries();!(g=x.next()).done;)if(!v.has(g.value[0]))return!1;return!0}if(u&&ArrayBuffer.isView(d)&&ArrayBuffer.isView(v)){if(y=d.length,y!=v.length)return!1;for(g=y;g--!==0;)if(d[g]!==v[g])return!1;return!0}if(d.constructor===RegExp)return d.source===v.source&&d.flags===v.flags;if(d.valueOf!==Object.prototype.valueOf&&typeof d.valueOf=="function"&&typeof v.valueOf=="function")return d.valueOf()===v.valueOf();if(d.toString!==Object.prototype.toString&&typeof d.toString=="function"&&typeof v.toString=="function")return d.toString()===v.toString();if(p=Object.keys(d),y=p.length,y!==Object.keys(v).length)return!1;for(g=y;g--!==0;)if(!Object.prototype.hasOwnProperty.call(v,p[g]))return!1;if(o&&d instanceof Element)return!1;for(g=y;g--!==0;)if(!((p[g]==="_owner"||p[g]==="__v"||p[g]==="__o")&&d.$$typeof)&&!f(d[p[g]],v[p[g]]))return!1;return!0}return d!==d&&v!==v}return uu=function(v,y){try{return f(v,y)}catch(g){if((g.message||"").match(/stack|recursion/i))return console.warn("react-fast-compare cannot handle circular refs"),!1;throw g}},uu}var N0=L0();const H0=ll(N0);var su,lh;function B0(){if(lh)return su;lh=1;var o=function(r,c,u,f,d,v,y,g){if(!r){var p;if(c===void 0)p=new Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");else{var x=[u,f,d,v,y,g],E=0;p=new Error(c.replace(/%s/g,function(){return x[E++]})),p.name="Invariant Violation"}throw p.framesToPop=1,p}};return su=o,su}var U0=B0();const nh=ll(U0);var fu,ih;function q0(){return ih||(ih=1,fu=function(r,c,u,f){var d=u?u.call(f,r,c):void 0;if(d!==void 0)return!!d;if(r===c)return!0;if(typeof r!="object"||!r||typeof c!="object"||!c)return!1;var v=Object.keys(r),y=Object.keys(c);if(v.length!==y.length)return!1;for(var g=Object.prototype.hasOwnProperty.bind(c),p=0;p<v.length;p++){var x=v[p];if(!g(x))return!1;var E=r[x],R=c[x];if(d=u?u.call(f,E,R,x):void 0,d===!1||d===void 0&&E!==R)return!1}return!0}),fu}var k0=q0();const G0=ll(k0);var Yh=(o=>(o.BASE="base",o.BODY="body",o.HEAD="head",o.HTML="html",o.LINK="link",o.META="meta",o.NOSCRIPT="noscript",o.SCRIPT="script",o.STYLE="style",o.TITLE="title",o.FRAGMENT="Symbol(react.fragment)",o))(Yh||{}),du={link:{rel:["amphtml","canonical","alternate"]},script:{type:["application/ld+json"]},meta:{charset:"",name:["generator","robots","description"],property:["og:type","og:title","og:url","og:image","og:image:alt","og:description","twitter:url","twitter:title","twitter:description","twitter:image","twitter:image:alt","twitter:card","twitter:site"]}},oh=Object.values(Yh),qu={accesskey:"accessKey",charset:"charSet",class:"className",contenteditable:"contentEditable",contextmenu:"contextMenu","http-equiv":"httpEquiv",itemprop:"itemProp",tabindex:"tabIndex"},Y0=Object.entries(qu).reduce((o,[r,c])=>(o[c]=r,o),{}),Lt="data-rh",Xl={DEFAULT_TITLE:"defaultTitle",DEFER:"defer",ENCODE_SPECIAL_CHARACTERS:"encodeSpecialCharacters",ON_CHANGE_CLIENT_STATE:"onChangeClientState",TITLE_TEMPLATE:"titleTemplate",PRIORITIZE_SEO_TAGS:"prioritizeSeoTags"},Ql=(o,r)=>{for(let c=o.length-1;c>=0;c-=1){const u=o[c];if(Object.prototype.hasOwnProperty.call(u,r))return u[r]}return null},V0=o=>{let r=Ql(o,"title");const c=Ql(o,Xl.TITLE_TEMPLATE);if(Array.isArray(r)&&(r=r.join("")),c&&r)return c.replace(/%s/g,()=>r);const u=Ql(o,Xl.DEFAULT_TITLE);return r||u||void 0},X0=o=>Ql(o,Xl.ON_CHANGE_CLIENT_STATE)||(()=>{}),mu=(o,r)=>r.filter(c=>typeof c[o]!="undefined").map(c=>c[o]).reduce((c,u)=>ee(ee({},c),u),{}),Q0=(o,r)=>r.filter(c=>typeof c.base!="undefined").map(c=>c.base).reverse().reduce((c,u)=>{if(!c.length){const f=Object.keys(u);for(let d=0;d<f.length;d+=1){const y=f[d].toLowerCase();if(o.indexOf(y)!==-1&&u[y])return c.concat(u)}}return c},[]),Z0=o=>console&&typeof console.warn=="function"&&console.warn(o),Fn=(o,r,c)=>{const u={};return c.filter(f=>Array.isArray(f[o])?!0:(typeof f[o]!="undefined"&&Z0(`Helmet: ${o} should be of type "Array". Instead found type "${typeof f[o]}"`),!1)).map(f=>f[o]).reverse().reduce((f,d)=>{const v={};d.filter(g=>{let p;const x=Object.keys(g);for(let R=0;R<x.length;R+=1){const B=x[R],U=B.toLowerCase();r.indexOf(U)!==-1&&!(p==="rel"&&g[p].toLowerCase()==="canonical")&&!(U==="rel"&&g[U].toLowerCase()==="stylesheet")&&(p=U),r.indexOf(B)!==-1&&(B==="innerHTML"||B==="cssText"||B==="itemprop")&&(p=B)}if(!p||!g[p])return!1;const E=g[p].toLowerCase();return u[p]||(u[p]={}),v[p]||(v[p]={}),u[p][E]?!1:(v[p][E]=!0,!0)}).reverse().forEach(g=>f.push(g));const y=Object.keys(v);for(let g=0;g<y.length;g+=1){const p=y[g],x=ee(ee({},u[p]),v[p]);u[p]=x}return f},[]).reverse()},K0=(o,r)=>{if(Array.isArray(o)&&o.length){for(let c=0;c<o.length;c+=1)if(o[c][r])return!0}return!1},J0=o=>({baseTag:Q0(["href"],o),bodyAttributes:mu("bodyAttributes",o),defer:Ql(o,Xl.DEFER),encode:Ql(o,Xl.ENCODE_SPECIAL_CHARACTERS),htmlAttributes:mu("htmlAttributes",o),linkTags:Fn("link",["rel","href"],o),metaTags:Fn("meta",["name","charset","http-equiv","property","itemprop"],o),noscriptTags:Fn("noscript",["innerHTML"],o),onChangeClientState:X0(o),scriptTags:Fn("script",["src","innerHTML"],o),styleTags:Fn("style",["cssText"],o),title:V0(o),titleAttributes:mu("titleAttributes",o),prioritizeSeoTags:K0(o,Xl.PRIORITIZE_SEO_TAGS)}),Vh=o=>Array.isArray(o)?o.join(""):o,P0=(o,r)=>{const c=Object.keys(o);for(let u=0;u<c.length;u+=1)if(r[c[u]]&&r[c[u]].includes(o[c[u]]))return!0;return!1},hu=(o,r)=>Array.isArray(o)?o.reduce((c,u)=>(P0(u,r)?c.priority.push(u):c.default.push(u),c),{priority:[],default:[]}):{default:o,priority:[]},rh=(o,r)=>He(ee({},o),{[r]:void 0}),W0=["noscript","script","style"],Tu=(o,r=!0)=>r===!1?String(o):String(o).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"),Xh=o=>Object.keys(o).reduce((r,c)=>{const u=typeof o[c]!="undefined"?`${c}="${o[c]}"`:`${c}`;return r?`${r} ${u}`:u},""),$0=(o,r,c,u)=>{const f=Xh(c),d=Vh(r);return f?`<${o} ${Lt}="true" ${f}>${Tu(d,u)}</${o}>`:`<${o} ${Lt}="true">${Tu(d,u)}</${o}>`},F0=(o,r,c=!0)=>r.reduce((u,f)=>{const d=f,v=Object.keys(d).filter(p=>!(p==="innerHTML"||p==="cssText")).reduce((p,x)=>{const E=typeof d[x]=="undefined"?x:`${x}="${Tu(d[x],c)}"`;return p?`${p} ${E}`:E},""),y=d.innerHTML||d.cssText||"",g=W0.indexOf(o)===-1;return`${u}<${o} ${Lt}="true" ${v}${g?"/>":`>${y}</${o}>`}`},""),Qh=(o,r={})=>Object.keys(o).reduce((c,u)=>{const f=qu[u];return c[f||u]=o[u],c},r),I0=(o,r,c)=>{const u={key:r,[Lt]:!0},f=Qh(c,u);return[zt.createElement("title",f,r)]},Mo=(o,r)=>r.map((c,u)=>{const f={key:u,[Lt]:!0};return Object.keys(c).forEach(d=>{const y=qu[d]||d;if(y==="innerHTML"||y==="cssText"){const g=c.innerHTML||c.cssText;f.dangerouslySetInnerHTML={__html:g}}else f[y]=c[d]}),zt.createElement(o,f)}),At=(o,r,c=!0)=>{switch(o){case"title":return{toComponent:()=>I0(o,r.title,r.titleAttributes),toString:()=>$0(o,r.title,r.titleAttributes,c)};case"bodyAttributes":case"htmlAttributes":return{toComponent:()=>Qh(r),toString:()=>Xh(r)};default:return{toComponent:()=>Mo(o,r),toString:()=>F0(o,r,c)}}},eb=({metaTags:o,linkTags:r,scriptTags:c,encode:u})=>{const f=hu(o,du.meta),d=hu(r,du.link),v=hu(c,du.script);return{priorityMethods:{toComponent:()=>[...Mo("meta",f.priority),...Mo("link",d.priority),...Mo("script",v.priority)],toString:()=>`${At("meta",f.priority,u)} ${At("link",d.priority,u)} ${At("script",v.priority,u)}`},metaTags:f.default,linkTags:d.default,scriptTags:v.default}},tb=o=>{const{baseTag:r,bodyAttributes:c,encode:u=!0,htmlAttributes:f,noscriptTags:d,styleTags:v,title:y="",titleAttributes:g,prioritizeSeoTags:p}=o;let{linkTags:x,metaTags:E,scriptTags:R}=o,B={toComponent:()=>{},toString:()=>""};return p&&({priorityMethods:B,linkTags:x,metaTags:E,scriptTags:R}=eb(o)),{priority:B,base:At("base",r,u),bodyAttributes:At("bodyAttributes",c,u),htmlAttributes:At("htmlAttributes",f,u),link:At("link",x,u),meta:At("meta",E,u),noscript:At("noscript",d,u),script:At("script",R,u),style:At("style",v,u),title:At("title",{title:y,titleAttributes:g},u)}},ju=tb,Eo=[],Zh=!!(typeof window!="undefined"&&window.document&&window.document.createElement),Au=class{constructor(o,r){ra(this,"instances",[]);ra(this,"canUseDOM",Zh);ra(this,"context");ra(this,"value",{setHelmet:o=>{this.context.helmet=o},helmetInstances:{get:()=>this.canUseDOM?Eo:this.instances,add:o=>{(this.canUseDOM?Eo:this.instances).push(o)},remove:o=>{const r=(this.canUseDOM?Eo:this.instances).indexOf(o);(this.canUseDOM?Eo:this.instances).splice(r,1)}}});this.context=o,this.canUseDOM=r||!1,r||(o.helmet=ju({baseTag:[],bodyAttributes:{},htmlAttributes:{},linkTags:[],metaTags:[],noscriptTags:[],scriptTags:[],styleTags:[],title:"",titleAttributes:{}}))}},ab={},Kh=zt.createContext(ab),al,Jh=(al=class extends T.Component{constructor(c){super(c);ra(this,"helmetData");this.helmetData=new Au(this.props.context||{},al.canUseDOM)}render(){return zt.createElement(Kh.Provider,{value:this.helmetData.value},this.props.children)}},ra(al,"canUseDOM",Zh),al),Vl=(o,r)=>{const c=document.head||document.querySelector("head"),u=c.querySelectorAll(`${o}[${Lt}]`),f=[].slice.call(u),d=[];let v;return r&&r.length&&r.forEach(y=>{const g=document.createElement(o);for(const p in y)if(Object.prototype.hasOwnProperty.call(y,p))if(p==="innerHTML")g.innerHTML=y.innerHTML;else if(p==="cssText")g.styleSheet?g.styleSheet.cssText=y.cssText:g.appendChild(document.createTextNode(y.cssText));else{const x=p,E=typeof y[x]=="undefined"?"":y[x];g.setAttribute(p,E)}g.setAttribute(Lt,"true"),f.some((p,x)=>(v=x,g.isEqualNode(p)))?f.splice(v,1):d.push(g)}),f.forEach(y=>{var g;return(g=y.parentNode)==null?void 0:g.removeChild(y)}),d.forEach(y=>c.appendChild(y)),{oldTags:f,newTags:d}},Mu=(o,r)=>{const c=document.getElementsByTagName(o)[0];if(!c)return;const u=c.getAttribute(Lt),f=u?u.split(","):[],d=[...f],v=Object.keys(r);for(const y of v){const g=r[y]||"";c.getAttribute(y)!==g&&c.setAttribute(y,g),f.indexOf(y)===-1&&f.push(y);const p=d.indexOf(y);p!==-1&&d.splice(p,1)}for(let y=d.length-1;y>=0;y-=1)c.removeAttribute(d[y]);f.length===d.length?c.removeAttribute(Lt):c.getAttribute(Lt)!==v.join(",")&&c.setAttribute(Lt,v.join(","))},lb=(o,r)=>{typeof o!="undefined"&&document.title!==o&&(document.title=Vh(o)),Mu("title",r)},ch=(o,r)=>{const{baseTag:c,bodyAttributes:u,htmlAttributes:f,linkTags:d,metaTags:v,noscriptTags:y,onChangeClientState:g,scriptTags:p,styleTags:x,title:E,titleAttributes:R}=o;Mu("body",u),Mu("html",f),lb(E,R);const B={baseTag:Vl("base",c),linkTags:Vl("link",d),metaTags:Vl("meta",v),noscriptTags:Vl("noscript",y),scriptTags:Vl("script",p),styleTags:Vl("style",x)},U={},V={};Object.keys(B).forEach(G=>{const{newTags:q,oldTags:$}=B[G];q.length&&(U[G]=q),$.length&&(V[G]=B[G].oldTags)}),r&&r(),g(o,U,V)},In=null,nb=o=>{In&&cancelAnimationFrame(In),o.defer?In=requestAnimationFrame(()=>{ch(o,()=>{In=null})}):(ch(o),In=null)},ib=nb,uh=class extends T.Component{constructor(){super(...arguments);ra(this,"rendered",!1)}shouldComponentUpdate(r){return!G0(r,this.props)}componentDidUpdate(){this.emitChange()}componentWillUnmount(){const{helmetInstances:r}=this.props.context;r.remove(this),this.emitChange()}emitChange(){const{helmetInstances:r,setHelmet:c}=this.props.context;let u=null;const f=J0(r.get().map(d=>{const v=ee({},d.props);return delete v.context,v}));Jh.canUseDOM?ib(f):ju&&(u=ju(f)),c(u)}init(){if(this.rendered)return;this.rendered=!0;const{helmetInstances:r}=this.props.context;r.add(this),this.emitChange()}render(){return this.init(),null}},bu,Wl=(bu=class extends T.Component{shouldComponentUpdate(o){return!H0(rh(this.props,"helmetData"),rh(o,"helmetData"))}mapNestedChildrenToProps(o,r){if(!r)return null;switch(o.type){case"script":case"noscript":return{innerHTML:r};case"style":return{cssText:r};default:throw new Error(`<${o.type} /> elements are self-closing and can not contain children. Refer to our API for more information.`)}}flattenArrayTypeChildren(o,r,c,u){return He(ee({},r),{[o.type]:[...r[o.type]||[],ee(ee({},c),this.mapNestedChildrenToProps(o,u))]})}mapObjectTypeChildren(o,r,c,u){switch(o.type){case"title":return He(ee({},r),{[o.type]:u,titleAttributes:ee({},c)});case"body":return He(ee({},r),{bodyAttributes:ee({},c)});case"html":return He(ee({},r),{htmlAttributes:ee({},c)});default:return He(ee({},r),{[o.type]:ee({},c)})}}mapArrayTypeChildrenToProps(o,r){let c=ee({},r);return Object.keys(o).forEach(u=>{c=He(ee({},c),{[u]:o[u]})}),c}warnOnInvalidChildren(o,r){return nh(oh.some(c=>o.type===c),typeof o.type=="function"?"You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information.":`Only elements types ${oh.join(", ")} are allowed. Helmet does not support rendering <${o.type}> elements. Refer to our API for more information.`),nh(!r||typeof r=="string"||Array.isArray(r)&&!r.some(c=>typeof c!="string"),`Helmet expects a string as a child of <${o.type}>. Did you forget to wrap your children in braces? ( <${o.type}>{\`\`}</${o.type}> ) Refer to our API for more information.`),!0}mapChildrenToProps(o,r){let c={};return zt.Children.forEach(o,u=>{if(!u||!u.props)return;const g=u.props,{children:f}=g,d=oa(g,["children"]),v=Object.keys(d).reduce((p,x)=>(p[Y0[x]||x]=d[x],p),{});let{type:y}=u;switch(typeof y=="symbol"?y=y.toString():this.warnOnInvalidChildren(u,f),y){case"Symbol(react.fragment)":r=this.mapChildrenToProps(f,r);break;case"link":case"meta":case"noscript":case"script":case"style":c=this.flattenArrayTypeChildren(u,c,v,f);break;default:r=this.mapObjectTypeChildren(u,r,v,f);break}}),this.mapArrayTypeChildrenToProps(c,r)}render(){const f=this.props,{children:o}=f,r=oa(f,["children"]);let c=ee({},r),{helmetData:u}=r;if(o&&(c=this.mapChildrenToProps(o,c)),u&&!(u instanceof Au)){const d=u;u=new Au(d.context,!0),delete c.helmetData}return u?zt.createElement(uh,He(ee({},c),{context:u.value})):zt.createElement(Kh.Consumer,null,d=>zt.createElement(uh,He(ee({},c),{context:d})))}},ra(bu,"defaultProps",{defer:!0,encodeSpecialCharacters:!0,prioritizeSeoTags:!1}),bu);const Ph={html:`<!DOCTYPE html>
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
}`},ob=Object.freeze(Object.defineProperty({__proto__:null,cinevisionDemo:Ph},Symbol.toStringTag,{value:"Module"})),Wh={html:`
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
  });`},rb=Object.freeze(Object.defineProperty({__proto__:null,crealabDemo:Wh},Symbol.toStringTag,{value:"Module"})),$h={html:`<!DOCTYPE html>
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
});`},cb=Object.freeze(Object.defineProperty({__proto__:null,portfolioDemo:$h},Symbol.toStringTag,{value:"Module"})),ub={},vt=typeof import.meta!="undefined"&&ub?"/":"",Ro={web:[{id:1,category:"final",title:"KUMO CREATIVE",titleMin:"Kumo Creative Project",slug:"kumo-creative-project",finished:!0,description:"Kumo Creative is a video production company. For this project, they asked me to help with the responsive development of the website. The site was already built, so I focused on making it look good on all devices.",previewImage:vt+"img/LandingPreview_KumoCreative.webp",video:vt+"vids/KumoCreativeProject.webm",poster:vt+"vids/PosterKumoCreativeProject.webp",url:"https://kumocreativeproject.com",keywords:"Kumo Creative, Kumo Creative Project, Video Producer, Portfolio, Web Development, Responsive Design, HTML, CSS, JavaScript, React, Kumo Creative Project Website, Kumo Creative Project Website, Kumo Creative Project Website React, Kumo Creative Project Website HTML, Kumo Creative Project Website CSS, Kumo Creative Project Website JavaScript"},{id:2,category:"demo",title:"CREALAB",titleMin:"Crealab",slug:"crealab",finished:!0,description:"Crealab is an imaginary advertising and branding studio. This demo features an infinite grid of projects, with modals to view the details of each one. It's a more creative and different website, but simple at the same time",previewImage:vt+"img/LandingPreview_Crealab.webp",files:Wh,keywords:"Crealab, Crealab Project, Research, Development, Software, Portfolio, Web Development, Responsive Design, HTML, CSS, JavaScript, React, Crealab Project Website, Crealab Project Website Demo, Crealab Project Website React, Crealab Project Website HTML, Crealab Project Website CSS, Crealab Project Website JavaScript"},{id:3,category:"demo",title:"CINEVISION STUDIOS",titleMin:"CineVision Studios",slug:"cinevision-studios",finished:!0,description:"CineVision Studios is an imaginary indie studio that produces movies and series. This is a demo of their website where you can see their code. It's a simple and classic website with necessary data for the client.",previewImage:vt+"img/LandingPreview_CineVision.webp",files:Ph,keywords:"Video production, Videos, Movie Studio, Portfolio, Web Development, Responsive Design, HTML, CSS, JavaScript, React, CineVision Studios, CineVision Studios Website, CineVision Studios Website Demo, CineVision Studios Website React, CineVision Studios Website HTML, CineVision Studios Website CSS, CineVision Studios Website JavaScript"},{id:4,category:"demo",title:"PORTFOLIO DEMO",titleMin:"Portfolio",slug:"portfolio-demo",finished:!0,description:"This is a demo of a portfolio website. The images work as a carousel and the details are hidden in a modal. This solution is based on Esmeralda Devlin's portfolio.",previewImage:vt+"img/LandingPreview_Portfolio.webp",files:$h,keywords:"Portfolio, Web Development, Responsive Design, HTML, CSS, JavaScript, React, Portfolio Demo, Portfolio Website, Portfolio Website Demo, Portfolio Website React, Portfolio Website HTML, Portfolio Website CSS, Portfolio Website JavaScript"}],games:[{id:5,title:"CONSTELLATIONS",titleMin:"Constellations",slug:"constellations",finished:!0,description:"This small Pygame game draws moving points and connects those that are within a certain distance. The user can adjust the speed, number of points, and connection distance. With Pygbag, it can run as a WebAssembly application.",previewImage:vt+"img/LandingPreview_Constellations.webp",video:vt+"vids/ProjectVideo_Constellations.webm",poster:vt+"img/LandingPreview_Constellations.webp",url:"/games/Constelations/build/web/index.html",git:"https://github.com/MarcBasas/Constelations_pygame",keywords:"Pygame, WebAssembly, Game, Portfolio, Video Game, Games Development, pygame, pywebview, pyinstaller, constellations pygame, constellations webassembly, constellations game, constellations portfolio, constellations pygame game, constellations webassembly game, constellations portfolio game"},{id:6,title:"CHESSEXCEL",titleMin:"ChessExcel",slug:"chessExcel",finished:!0,description:"This Excel-based chess game developed in VBA allows users to play chess in a different environment. Packaged as a workbook, it attempts to demonstrate Excel's capabilities.",previewImage:vt+"img/LandingPreview_ChessExcel.webp",video:vt+"vids/ChessExcell.webm",poster:vt+"img/LandingPreview_ChessExcel.webp",git:"https://github.com/MarcBasas/ChessExcel",keywords:"Excel, VBA, Game, Portfolio, Video Game, Games Development, Chess, Excel VBA, Excel VBA Game, Excel VBA Chess, Chess Excel, Chess Excel Game, Chess Excel VBA, Chess Excel VBA Game"},{id:7,title:"HOBO",titleMin:"Hobo",slug:"hobo",finished:!1,description:"Hobo is a 2D platformer game based on Unity developed in C# that procedurally generates a random map in each session, allowing players to run, jump and navigate through platforms to collect all the food items scattered throughout the level.",previewImage:vt+"img/LandingPreview_Hobo.webp",keywords:"Unity, C#, Game, Portfolio, Video Game, Games Development, Hobo, Unity C#, Unity C# Game, Unity C# Hobo, map generation, random map, platformer, 2D platformer"}]},sb=/(BASE \+ )?("(?:[^"\\]|\\.)*")|([A-Za-z_$][\w$]*)(\s*:)?/g,fb=(o,r,c)=>{var d;const u=(d=o.match(/export const projects = ({[\s\S]*?});/))==null?void 0:d[1];if(!u)throw new Error("No se pudo extraer los datos de proyectos del servidor");const f=u.replace(sb,(v,y,g,p,x)=>{if(g)return y?JSON.stringify(c+JSON.parse(g)):g;if(x)return`"${p}":`;if(p==="true"||p==="false")return p;const E=Object.prototype.hasOwnProperty.call(r,p);return JSON.stringify(E?r[p]:p)});return JSON.parse(f)},To="https://www.marcbasas.com",db="https://portfolio-admin-server-76sn.onrender.com",mb=Object.assign({},...Object.values([ob,rb,cb]));let Na=null,Ru=0;const hb=5*60*1e3,pb=(o=!1)=>_t(void 0,null,function*(){if(!o&&Na&&Date.now()-Ru<hb)return Na;try{const r=yield fetch(`${db}/api/projects?t=${Date.now()}`,{cache:"no-store",signal:AbortSignal.timeout(8e3)});if(!r.ok)throw new Error(`Error del servidor: ${r.status}`);Na=fb(yield r.text(),mb,"/")}catch(r){if(console.warn("ERROR CARGANDO DESDE SERVIDOR, USANDO FALLBACK ESTÁTICO:",r.message),Na)return Na;Na=Ro}return Ru=Date.now(),Na}),sh=()=>{Na=null,Ru=0},Fh=T.createContext(),ku=()=>{const o=T.useContext(Fh);if(!o)throw new Error("useProjects debe usarse dentro de ProjectsProvider");return o},vb=({children:o})=>{const[r,c]=T.useState(Ro),[u,f]=T.useState(!1),[d,v]=T.useState(null),[y,g]=T.useState(!1),p=(B=!1)=>_t(void 0,null,function*(){f(!0),v(null);try{const U=yield pb(B);c(V=>{const G=JSON.stringify(V),q=JSON.stringify(U);return G===q?V:U}),g(U!==Ro)}catch(U){console.error("Error cargando proyectos:",U),v(U.message),c(Ro),g(!1)}finally{f(!1)}}),x=()=>_t(void 0,null,function*(){sh(),yield p(!0)}),E=()=>_t(void 0,null,function*(){sh(),setTimeout(()=>_t(void 0,null,function*(){yield p(!0)}),1e3)});T.useEffect(()=>{p()},[]);const R={projects:r,loading:u,error:d,isFromServer:y,refresh:x,refreshAfterAdminChange:E,getProjectBySlug:B=>[...r.web,...r.games].find(V=>V.slug===B),getProjectById:B=>[...r.web,...r.games].find(V=>V.id===B)};return h.jsx(Fh.Provider,{value:R,children:o})};function Ha(o=768){const[r,c]=T.useState(!1),[u,f]=T.useState(!1);return T.useEffect(()=>{const d=window.innerWidth<=o;c(d),f(!0);const v=()=>{const y=window.innerWidth<=o;c(y)};return window.addEventListener("resize",v),()=>window.removeEventListener("resize",v)},[o]),u?r:!1}const gb=()=>{const{pathname:o}=Rt(),r=Ha();return T.useEffect(()=>{const c=()=>{try{if((r||o==="/")&&(window.scrollTo(0,0),window.scrollTo({top:0,left:0,behavior:"instant"})),!r&&o==="/"){const f=document.querySelector(".left-column"),d=document.querySelector(".right-column");f&&(f.scrollTo({top:0,behavior:"instant"}),f.scrollTop=0),d&&(d.scrollTo({top:0,behavior:"instant"}),d.scrollTop=0)}if(r){const f=document.getElementById("mobile-scroll-container");f&&(f.scrollTo({top:0,behavior:"instant"}),f.scrollTop=0),typeof window!="undefined"&&window.scrollY>0&&(window.scrollTo(0,0),document.body.scrollTop=0,document.documentElement.scrollTop=0)}r&&(document.querySelectorAll('[style*="overflow-y: auto"], [style*="overflow: auto"]').forEach(d=>{d.scrollTo({top:0,behavior:"instant"}),d.scrollTop=0}),document.body&&(document.body.scrollTop=0),document.documentElement&&(document.documentElement.scrollTop=0))}catch(f){console.warn("ScrollToTop: Error resetting scroll position",f);try{window.scrollTo(0,0)}catch(d){}}};c();const u=setTimeout(c,100);return()=>clearTimeout(u)},[o]),null},Ih=T.createContext(),yb=({children:o})=>{const[r,c]=T.useState(!1),u=()=>c(!0),f=()=>c(!1),d=()=>c(!r);return h.jsx(Ih.Provider,{value:{showContact:r,openContact:u,closeContact:f,toggleContact:d},children:o})},Gu=()=>{const o=T.useContext(Ih);if(!o)throw new Error("useContact debe ser usado dentro de ContactProvider");return o},bb=({allProjects:o,onClose:r})=>{const{closeContact:c}=Gu(),u=()=>{c(),r()};return z0.createPortal(h.jsx("div",{className:"header__mobile-menu",children:o.map(f=>h.jsx(Vt,{to:`/project/${f.slug}/`,className:"header__mobile-menu-link",onClick:u,translate:"no",children:f.title},f.id))}),document.body)},xb=()=>{const[o,r]=T.useState(!1),c=Rt(),{projects:u}=ku(),f=[...u.web,...u.games],d=T.useRef(null),v=T.useRef(null),y=Ha(),{closeContact:g}=Gu(),p=()=>{g(),r(!o)};return T.useEffect(()=>{const x=R=>{o&&d.current&&!d.current.contains(R.target)&&!v.current.contains(R.target)&&r(!1)},E=R=>{R.key==="Escape"&&r(!1)};return document.addEventListener("mousedown",x),document.addEventListener("keydown",E),()=>{document.removeEventListener("mousedown",x),document.removeEventListener("keydown",E)}},[o]),T.useEffect(()=>{const x=E=>{var R;y&&o&&!((R=v.current)!=null&&R.contains(E.target))&&!E.target.closest(".header__mobile-menu-link")&&r(!1)};if(y)return document.addEventListener("click",x),()=>{document.removeEventListener("click",x)}},[y,o]),h.jsx("header",{className:"header",role:"banner","aria-label":"Portfolio header with navigation - Marc Basas - Web Developer Portfolio",children:h.jsxs("nav",{className:"header__nav",role:"navigation","aria-label":"Main navigation",itemScope:!0,itemType:"https://schema.org/SiteNavigationElement",children:[h.jsx(Vt,{to:"/about/",className:"header__link",onClick:g,"aria-label":"Go to About page - Marc Basas Portfolio","aria-current":c.pathname.startsWith("/about")?"page":void 0,itemProp:"url",children:h.jsx("span",{itemProp:"name",translate:"no",children:"ABOUT"})}),!y&&h.jsx(Vt,{to:"/",className:"header__link header__logo",onClick:g,"aria-label":"Go to Home page - Marc Basas Portfolio","aria-current":c.pathname==="/"?"page":void 0,itemProp:"url",children:h.jsx("img",{src:"/img/Logo_temporal_web_marc-03_converted.webp",alt:"Logo",style:{width:"64px",marginTop:"10px"}})}),h.jsxs("div",{className:"header__projects-container",itemScope:!0,itemType:"https://schema.org/ItemList",children:[h.jsx("button",{ref:v,className:"header__link",onClick:p,"aria-label":o?"Close projects list":"Show projects list","aria-expanded":o,"aria-controls":"projects-dropdown",itemProp:"name",translate:"no",children:y&&o?"CLOSE":"PROJECTS"}),o&&(y?h.jsx(bb,{allProjects:f,onClose:()=>r(!1)}):h.jsx("div",{ref:d,className:"header__projects-dropdown",id:"projects-dropdown",role:"menu","aria-label":"Projects list",children:f.map((x,E)=>h.jsxs(Vt,{to:`/project/${x.slug}/`,className:"header__project-link",onClick:()=>{g(),r(!1)},role:"menuitem","aria-label":`Go to ${x.title} project - Marc Basas Portfolio`,itemProp:"itemListElement",itemScope:!0,itemType:"https://schema.org/ListItem",children:[h.jsx("span",{itemProp:"name",translate:"no",children:x.title}),h.jsx("meta",{itemProp:"position",content:E+1})]},x.id))}))]})]})})};var pu={exports:{}},vu,fh;function Sb(){if(fh)return vu;fh=1;var o="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return vu=o,vu}var gu,dh;function wb(){if(dh)return gu;dh=1;var o=Sb();function r(){}function c(){}return c.resetWarningCache=r,gu=function(){function u(v,y,g,p,x,E){if(E!==o){var R=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw R.name="Invariant Violation",R}}u.isRequired=u;function f(){return u}var d={array:u,bigint:u,bool:u,func:u,number:u,object:u,string:u,symbol:u,any:u,arrayOf:f,element:u,elementType:u,instanceOf:f,node:u,objectOf:f,oneOf:f,oneOfType:f,shape:f,exact:f,checkPropTypes:c,resetWarningCache:r};return d.PropTypes=d,d},gu}var mh;function Eb(){return mh||(mh=1,pu.exports=wb()()),pu.exports}var Tb=Eb();const Ie=ll(Tb),ep=({onCookieSettings:o})=>{const{showContact:r,toggleContact:c,closeContact:u}=Gu(),f=Ha();T.useEffect(()=>{if(!r)return;const y=g=>{g.key==="Escape"&&u()};return document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)},[r,u]);const d=()=>{c()},v=y=>{y.target.classList.contains("contact-overlay")&&u()};return h.jsxs(h.Fragment,{children:[h.jsxs("footer",{className:"footer",role:"contentinfo","aria-label":"Portfolio footer - contact information and copyright - Marc Basas - Web Developer Portfolio",itemScope:!0,itemType:"https://schema.org/WPFooter",children:[h.jsx("div",{className:"footer__left",itemScope:!0,itemType:"https://schema.org/ContactPoint",children:h.jsx("button",{className:"footer_contact",onClick:d,"aria-label":"Show contact information and about details - Marc Basas Portfolio","aria-expanded":r,"aria-controls":"about-content",itemProp:"name",children:"CONTACT"})}),h.jsx("div",{className:"footer__right",itemScope:!0,itemType:"https://schema.org/CreativeWork",children:f?h.jsx(Vt,{to:"/",className:"footer__copyright",onClick:u,"aria-label":"Go to Home page - Marc Basas Portfolio",itemProp:"url",children:"HOME"}):h.jsxs("p",{className:"footer__copyright","aria-label":`Copyright Marc Basas Portfolio ${new Date().getFullYear()}`,itemProp:"copyrightYear",children:["© ",new Date().getFullYear()]})})]}),r&&h.jsx("div",{className:"contact-overlay",onClick:v,role:"dialog","aria-modal":"true","aria-labelledby":"contact-title",children:h.jsxs("div",{className:"contact-content",id:"about-content",itemScope:!0,itemType:"https://schema.org/ContactPoint",children:[h.jsx("h2",{id:"contact-title",className:"visually-hidden",itemProp:"name",children:"Marc Basas - Contact Information - Portfolio Details - Web Developer - REACT Developer - FrontEnd Developer - Web Designer - Game Developer"}),h.jsxs("p",{itemProp:"description",children:["Get in touch:",h.jsx("br",{}),h.jsx("span",{children:h.jsx("br",{})}),h.jsxs("a",{href:"mailto:marcbasasdev@gmail.com",itemProp:"email",children:["marcbasasdev@gmail.com ",h.jsx("br",{})]}),h.jsxs("a",{href:"https://github.com/MarcBasas",itemProp:"GitHub",target:"_blank",rel:"noopener noreferrer",children:["https://github.com/MarcBasas ",h.jsx("br",{})]})]}),h.jsx("p",{itemProp:"description",children:"Thanks for visiting!"}),h.jsx(Vt,{to:"/legal/",className:"contact-legal",onClick:u,children:"Legal notice and privacy"}),h.jsx("button",{type:"button",className:"contact-cookies",onClick:()=>{u(),o()},children:"Cookie settings"})]})})]})};ep.propTypes={onCookieSettings:Ie.func.isRequired};const Do="G-7CXW59YN8C",tp="analyticsConsent",jb=()=>{try{return localStorage.getItem(tp)}catch(o){return null}},ap=()=>{if(window[`ga-disable-${Do}`]=!1,window.gtag)return;window.dataLayer=window.dataLayer||[],window.gtag=function(){window.dataLayer.push(arguments)},window.gtag("js",new Date),window.gtag("config",Do);const o=document.createElement("script");o.async=!0,o.src=`https://www.googletagmanager.com/gtag/js?id=${Do}`,document.head.appendChild(o)},Ab=()=>{const o=window.location.hostname.split(".").slice(-2).join(".");document.cookie.split("; ").map(r=>r.split("=")[0]).filter(r=>r.startsWith("_ga")).forEach(r=>{document.cookie=`${r}=; max-age=0; path=/`,document.cookie=`${r}=; max-age=0; path=/; domain=.${o}`})},Mb=o=>{try{localStorage.setItem(tp,o?"granted":"denied")}catch(r){}o?ap():(window[`ga-disable-${Do}`]=!0,Ab())},lp=({onClose:o})=>{const r=c=>{Mb(c),o()};return h.jsxs("section",{className:"cookie-banner","aria-label":"Cookie consent",children:[h.jsxs("p",{children:["This site uses Google Analytics cookies to understand how it is visited. They are only set if you accept, and you can change your mind in Contact."," ",h.jsx(Vt,{to:"/legal/",children:"Privacy policy"})]}),h.jsxs("div",{className:"cookie-banner__actions",children:[h.jsx("button",{type:"button",onClick:()=>r(!1),children:"Reject"}),h.jsx("button",{type:"button",onClick:()=>r(!0),children:"Accept"})]})]})};lp.propTypes={onClose:Ie.func.isRequired};const Rb=()=>{const{pathname:o}=Rt(),[r,c]=T.useState(!1);return T.useEffect(()=>{if(navigator.userAgent.includes("ReactSnap"))return;const u=jb();u==="granted"&&ap(),u||c(!0)},[]),h.jsxs(yb,{children:[h.jsxs(Wl,{children:[h.jsx("html",{lang:"en"}),h.jsx("meta",{name:"theme-color",content:"#e5ff70"})]}),h.jsxs("div",{className:`layout${o==="/"?"":" layout--light"}`,role:"document",children:[h.jsx(xb,{}),h.jsx("main",{role:"main",children:h.jsx(Wy,{})}),h.jsx(ep,{onCookieSettings:()=>c(!0)}),r&&h.jsx(lp,{onClose:()=>c(!1)})]})]})},Db=["LandingPreview_ChessExcel.webp","LandingPreview_CineVision.webp","LandingPreview_Constellations.webp","LandingPreview_Crealab.webp","LandingPreview_KumoCreative.webp","LandingPreview_Portfolio.webp"],Cb=o=>{const r=o.split("/").pop();return Db.includes(r)?`/img/portrait/${r.replace(/\.\w+$/,".webp")}`:null},Co=({data:o,isPriority:r=!1})=>{const{title:c,description:u,previewImage:f,slug:d}=o,v=Cb(f);return h.jsxs(Vt,{to:`/project/${d}/`,className:"project-card","aria-label":`View ${c} project - Marc Basas Portfolio - Web Developer Portfolio`,itemScope:!0,itemType:"https://schema.org/CreativeWork",children:[h.jsxs("div",{className:"project-image-container",children:[h.jsxs("picture",{children:[v&&h.jsx("source",{media:"(max-aspect-ratio: 3/5)",srcSet:v}),h.jsx("img",{src:f,alt:`Preview of ${c} project - Marc Basas Portfolio - Web Developer Portfolio`,loading:"eager",fetchPriority:r?"high":"low",decoding:"async",className:"project-image",itemProp:"image"})]}),h.jsx("div",{className:"overlay"})]}),h.jsxs("div",{className:"project-text",children:[h.jsx("h2",{itemProp:"name",children:c}),h.jsx("meta",{itemProp:"description",content:u})]})]})};Co.propTypes={data:Ie.shape({title:Ie.string.isRequired,description:Ie.string.isRequired,previewImage:Ie.string.isRequired,slug:Ie.string.isRequired}).isRequired,isPriority:Ie.bool};const ei=3,ti=(...o)=>{typeof window!="undefined"&&window.__SCROLL_DEBUG__&&console.log("[scroll]",...o)},yu=(o,r)=>Array.from({length:r},()=>o).flat(),Ob=()=>{const o=T.useRef(null),r=T.useRef(null),c=T.useRef(!1),u=T.useRef(!1),f=T.useRef(0),d=T.useRef(0),v=Ha(),{projects:y}=ku(),g=T.useMemo(()=>yu(y.web,ei),[y.web]),p=T.useMemo(()=>yu(y.games,ei),[y.games]),x=T.useMemo(()=>yu([...y.web,...y.games],ei),[y.web,y.games]);return T.useEffect(()=>{if(v)return;const E=o.current,R=r.current;if(!E||!R)return;const B=ce=>ce.clientHeight*(ce.children.length/ei),U=(ce,ue)=>{const we=((ce-ue)%ue+ue)%ue;return ue+we},V=setTimeout(()=>{const ce=B(E),ue=B(R);c.current=!0,u.current=!0,E.scrollTop=ce,R.scrollTop=ue,f.current=E.scrollTop,d.current=R.scrollTop,ti("init",{lch:ce,rch:ue,leftTop:E.scrollTop,rightTop:R.scrollTop})},50),G=(ce,ue,Ce,we,je,Ge,Pe)=>{if(Ge.current){Ge.current=!1,we.current=ue.scrollTop,ti(ce,"echo consumed",{top:ue.scrollTop});return}const Ae=B(ue),O=B(Ce),z=ue.scrollTop,k=z-we.current;we.current=z;const le=U(Ce.scrollTop+k,O),S=Ce.scrollTop;le!==Ce.scrollTop&&(Pe.current=!0,Ce.scrollTop=le,je.current=le);const N=U(z,Ae),Y=N!==z;Y&&(Ge.current=!0,ue.scrollTop=N,we.current=N),ti(ce,{delta:k.toFixed(2),srcTop:z.toFixed(2),srcWrap:Y?`${z.toFixed(1)}→${N.toFixed(1)}`:"—",tgtBefore:S.toFixed(2),tgtAfter:le.toFixed(2),srcCopyH:Ae,tgtCopyH:O})};let q=!1,$=!1,K=0;const ae=()=>{K=0,q&&(q=!1,G("L",E,R,f,d,c,u)),$&&($=!1,G("R",R,E,d,f,u,c))},Q=()=>{K===0&&(K=requestAnimationFrame(ae))},ve=()=>{q=!0,Q()},re=()=>{$=!0,Q()};return E.addEventListener("scroll",ve,{passive:!0}),R.addEventListener("scroll",re,{passive:!0}),()=>{clearTimeout(V),K!==0&&cancelAnimationFrame(K),E.removeEventListener("scroll",ve),R.removeEventListener("scroll",re)}},[v]),T.useEffect(()=>{if(!v)return;const E=document.getElementById("mobile-scroll-container");if(!E)return;const R=q=>q.clientHeight*(q.children.length/ei),B=setTimeout(()=>{E.scrollTop=R(E)},50);let U=0;const V=()=>{U=0;const q=R(E);E.scrollTop>=2*q?(ti("M wrap down",{from:E.scrollTop,to:E.scrollTop-q}),E.scrollTop-=q):E.scrollTop<q&&(ti("M wrap up",{from:E.scrollTop,to:E.scrollTop+q}),E.scrollTop+=q)},G=()=>{U===0&&(U=requestAnimationFrame(V))};return E.addEventListener("scroll",G,{passive:!0}),()=>{clearTimeout(B),U!==0&&cancelAnimationFrame(U),E.removeEventListener("scroll",G)}},[v]),h.jsxs(h.Fragment,{children:[h.jsxs(Wl,{children:[h.jsx("title",{children:"Marc Basas - Web Developer & Game Developer Barcelona | Portfolio Frontend & Fullstack"}),h.jsx("meta",{name:"description",content:"Portfolio of Marc Basas, web developer in Barcelona: projects, interactive demos and games."}),h.jsx("meta",{name:"keywords",content:"web developer barcelona, frontend developer barcelona, fullstack developer barcelona, react developer, next.js, typescript, game developer, portfolio, Marc Basas"}),h.jsx("meta",{name:"author",content:"Marc Basas"}),h.jsx("meta",{property:"og:title",content:"Marc Basas - Web Developer & Game Developer in Barcelona"}),h.jsx("meta",{property:"og:description",content:"Portfolio of Marc Basas, web developer in Barcelona: projects, interactive demos and games."}),h.jsx("meta",{property:"og:image",content:"https://www.marcbasas.com/android-chrome-512x512.png"}),h.jsx("meta",{property:"og:type",content:"website"}),h.jsx("meta",{property:"og:url",content:"https://www.marcbasas.com"}),h.jsx("meta",{property:"og:site_name",content:"Marc Basas Portfolio"}),h.jsx("meta",{property:"og:locale",content:"en_US"}),h.jsx("meta",{name:"twitter:card",content:"summary_large_image"}),h.jsx("meta",{name:"twitter:title",content:"Marc Basas - Web Developer & Game Developer in Barcelona"}),h.jsx("meta",{name:"twitter:description",content:"Portfolio of Marc Basas, web developer in Barcelona: projects, interactive demos and games."}),h.jsx("meta",{name:"twitter:url",content:"https://www.marcbasas.com"}),h.jsx("link",{rel:"canonical",href:"https://www.marcbasas.com/"})]}),h.jsx("h1",{className:"visually-hidden",children:"Marc Basas - Web Developer & Game Developer in Barcelona"}),v?h.jsx("div",{id:"mobile-scroll-container",className:"mobile-landing-container",role:"region","aria-label":"Projects",children:x.map((E,R)=>h.jsx(Co,{data:E,isPriority:E===x[0],translate:"no"},`mobile-${R}`))}):h.jsxs("div",{className:"landing-container",role:"region","aria-label":"Projects",children:[h.jsx("div",{className:"column left-column",ref:o,role:"region","aria-label":"Web projects",children:g.map((E,R)=>h.jsx(Co,{data:E,isPriority:E===g[0]},`web-${R}`))}),h.jsx("div",{className:"column right-column",ref:r,role:"region","aria-label":"Game projects",children:p.map((E,R)=>h.jsx(Co,{data:E,isPriority:E===p[0]},`game-${R}`))})]})]})};class _b extends zt.Component{constructor(r){super(r),this.state={hasError:!1,error:null}}static getDerivedStateFromError(r){return{hasError:!0,error:r}}componentDidCatch(r,c){console.error("LiveEditor Error Boundary caught an error:",r,c)}render(){var r;return this.state.hasError?h.jsxs("div",{className:"live-editor-error",children:[h.jsx("h3",{children:"Live Editor error"}),h.jsx("p",{children:"Something went wrong while loading the code editor."}),h.jsxs("details",{style:{marginTop:"1rem",fontSize:"0.8rem",color:"#666"},children:[h.jsx("summary",{children:"Error details"}),h.jsx("pre",{style:{marginTop:"0.5rem",whiteSpace:"pre-wrap"},children:(r=this.state.error)==null?void 0:r.toString()})]}),h.jsx("button",{onClick:()=>this.setState({hasError:!1,error:null}),style:{marginTop:"1rem",padding:"0.5rem 1rem",backgroundColor:"#1b1b1b",color:"#dbd9c3",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Try again"})]}):this.props.children}}const zb=T.lazy(()=>Cu(()=>import("./LiveEditorDesktop-D-PejGJj.js"),__vite__mapDeps([0,1]))),Lb=T.lazy(()=>Cu(()=>import("./LiveEditorMobile-ZVJx_kkL.js"),__vite__mapDeps([2,1]))),Nb=({project:o})=>{const r=Ha(),[c,u]=T.useState(!1),[f,d]=T.useState(!1);T.useEffect(()=>{typeof window!="undefined"&&typeof document!="undefined"&&!window.navigator.userAgent.includes("ReactSnap")&&d(!0)},[]),T.useEffect(()=>{if(f){const y=setTimeout(()=>u(!0),200);return()=>clearTimeout(y)}},[f]);const v=()=>h.jsx("div",{style:{padding:"2rem",textAlign:"center",color:"#666",minHeight:"400px",display:"flex",alignItems:"center",justifyContent:"center",backgroundColor:"var(--color-background)",border:"1px solid #ddd",borderRadius:"8px"},children:h.jsx("p",{children:"Loading Live Editor..."})});return!f||!c?h.jsx(v,{}):!o||!o.files?h.jsx("div",{style:{padding:"2rem",textAlign:"center",color:"#666",minHeight:"400px",display:"flex",alignItems:"center",justifyContent:"center",backgroundColor:"var(--color-background)",border:"1px solid #ddd",borderRadius:"8px"},children:h.jsx("p",{children:"No demo available for this project."})}):h.jsx(_b,{children:h.jsx(T.Suspense,{fallback:h.jsx(v,{}),children:r?h.jsx(Lb,{project:o}):h.jsx(zb,{project:o})})})},np=({title:o,url:r})=>h.jsxs("div",{className:"game-frame-container",role:"region","aria-label":`${o} game container`,itemScope:!0,itemType:"https://schema.org/VideoGame",children:[h.jsx("meta",{itemProp:"name",content:o}),h.jsx("meta",{itemProp:"gamePlatform",content:"Web Browser"}),h.jsx("iframe",{src:r,title:`${o} - Game`,className:"game-frame",allow:"fullscreen",sandbox:"allow-scripts allow-same-origin allow-popups allow-pointer-lock allow-forms","aria-label":`${o} game content`,itemProp:"gameItem",loading:"eager"})]});np.propTypes={title:Ie.string.isRequired,url:Ie.string.isRequired};const Du=zt.memo(function({src:r,poster:c,title:u="Marc Basas project video"}){const f=T.useRef(null),d=T.useRef(null),v=T.useRef(null),[y,g]=T.useState(!1),[p,x]=T.useState(!1),[E,R]=T.useState(!1),[B,U]=T.useState(!1),V=T.useRef(null),[G,q]=T.useState(0),[$,K]=T.useState(!1),ae=Ha(),Q=/iPad|iPhone|iPod/.test(navigator.userAgent)&&!window.MSStream,ve=T.useCallback(()=>{d.current&&(d.current.paused?(d.current.play(),g(!0)):(d.current.pause(),g(!1)))},[]),re=T.useCallback(()=>{x(Q?!!document.webkitFullscreenElement:!!document.fullscreenElement)},[Q]),ce=T.useCallback(()=>{d.current&&(Q?d.current.webkitDisplayingFullscreen?d.current.webkitExitFullscreen():d.current.webkitEnterFullscreen():document.fullscreenElement?document.exitFullscreen():f.current.requestFullscreen().catch(z=>{console.warn("Error al intentar pantalla completa:",z)}))},[Q]),ue=()=>{R(!0),V.current&&clearTimeout(V.current)},Ce=()=>{V.current=setTimeout(()=>{R(!1)},1500)};T.useEffect(()=>{const z=k=>{var le;k.key==="Escape"&&(Q&&((le=d.current)!=null&&le.webkitDisplayingFullscreen)?d.current.webkitExitFullscreen():document.fullscreenElement&&document.exitFullscreen())};return window.addEventListener("keydown",z),()=>{window.removeEventListener("keydown",z)}},[Q]),T.useEffect(()=>{const z=d.current;if(!z)return;const k=()=>g(!0),le=()=>g(!1),S=()=>x(!0),N=()=>x(!1);return z.addEventListener("play",k),z.addEventListener("pause",le),Q?(z.addEventListener("webkitbeginfullscreen",S),z.addEventListener("webkitendfullscreen",N),document.addEventListener("webkitfullscreenchange",re)):document.addEventListener("fullscreenchange",re),()=>{z.removeEventListener("play",k),z.removeEventListener("pause",le),Q?(z.removeEventListener("webkitbeginfullscreen",S),z.removeEventListener("webkitendfullscreen",N),document.removeEventListener("webkitfullscreenchange",re)):document.removeEventListener("fullscreenchange",re)}},[re,Q]),T.useEffect(()=>()=>{V.current&&clearTimeout(V.current)},[]),T.useEffect(()=>{const z=d.current;if(!z)return;const k=()=>{$||q(z.currentTime/z.duration||0)};return z.addEventListener("timeupdate",k),z.addEventListener("loadedmetadata",k),()=>{z.removeEventListener("timeupdate",k),z.removeEventListener("loadedmetadata",k)}},[$]);const we=z=>{var Y;const k=(Y=v.current)==null?void 0:Y.getBoundingClientRect();if(!k)return;const{clientX:le}=z.changedTouches?z.changedTouches[0]:z,S=le-k.left,N=Math.max(0,Math.min(1,S/k.width));d.current&&d.current.duration&&(d.current.currentTime=N*d.current.duration),q(N)},je=z=>{K(!0),we(z),window.addEventListener("mousemove",Ge),window.addEventListener("mouseup",Pe),window.addEventListener("touchmove",Ge),window.addEventListener("touchend",Pe)},Ge=z=>{we(z)},Pe=z=>{we(z),K(!1),window.removeEventListener("mousemove",Ge),window.removeEventListener("mouseup",Pe),window.removeEventListener("touchmove",Ge),window.removeEventListener("touchend",Pe)},Ae=z=>{const k=d.current,le={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5}[z.key];!le||!(k!=null&&k.duration)||(z.preventDefault(),k.currentTime=Math.max(0,Math.min(k.duration,k.currentTime+le)))},O=()=>{U(!0)};return h.jsxs("section",{className:`video-player-container${p?" fullscreen":""}`,"aria-label":"Marc Basas video player",tabIndex:-1,role:"region",itemScope:!0,itemType:"https://schema.org/VideoObject",children:[h.jsx("meta",{itemProp:"author",content:"Marc Basas"}),h.jsxs("div",{className:"video-wrapper",ref:f,onMouseEnter:ae?void 0:ue,onMouseLeave:ae?void 0:Ce,onTouchStart:ae?ue:void 0,onTouchEnd:ae?Ce:void 0,children:[B?h.jsx("div",{className:"video-error-fallback",role:"alert",style:{color:"red",width:"100%",textAlign:"center",padding:"2rem"},children:"The video could not be loaded. Please try again later."}):h.jsx("video",{ref:d,src:r,poster:c,className:"video-element",autoPlay:!0,muted:!0,playsInline:!0,controls:!1,title:u,"aria-label":u,tabIndex:0,itemProp:"contentUrl",onError:O}),!B&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{ref:v,className:"video-progress-bar",onClick:we,onMouseDown:je,onKeyDown:Ae,style:{position:"absolute",left:0,right:0,bottom:0,height:"4px",cursor:"pointer",zIndex:10},role:"slider","aria-label":"Video progress","aria-valuenow":Math.round(G*100),"aria-valuemin":0,"aria-valuemax":100,tabIndex:0,children:[h.jsx("div",{className:"video-progress-bar-inner",style:{width:`${G*100}%`,height:"100%",background:"var(--color-menu)",transition:$?"none":"width 0.35s cubic-bezier(0.4,0,0.2,1)"}}),h.jsx("div",{className:"video-progress-bar-bg",style:{position:"absolute",left:0,top:0,width:"100%",height:"100%",background:"rgba(19,19,19,0.3)",pointerEvents:"none"}})]}),h.jsxs("nav",{className:`video-controls${p?" fullscreen":""}${E?" visible":""}`,"aria-label":"Video controls",tabIndex:-1,children:[h.jsx("div",{className:"controls-left",children:h.jsx("button",{onClick:ve,className:"video-btn","aria-label":y?"Pause video":"Play video",title:y?"Pause video":"Play video",type:"button",tabIndex:0,role:"button",children:y?"[  PAUSE  ]":"[  PLAY  ]"})}),h.jsx("div",{className:"controls-right",children:h.jsx("button",{onClick:ce,className:"video-btn","aria-label":"Fullscreen",title:"Fullscreen",type:"button",tabIndex:0,role:"button",children:"[  FULLSCREEN  ]"})})]})]})]})]})});Du.propTypes={src:Ie.string.isRequired,poster:Ie.string,title:Ie.string};const ip=({previewImage:o})=>h.jsx(h.Fragment,{children:h.jsxs("div",{className:"project-notfound-container",children:[h.jsx("div",{className:"project-notfound-background",style:{backgroundImage:o?`url(${o})`:"none"}}),h.jsxs("div",{className:"project-notfound-content",children:[h.jsx("h1",{className:"project-notfound-title",children:"Project in development."}),h.jsx("p",{className:"project-notfound-text",children:"The project you are looking for is still under construction."})]})]})});ip.propTypes={previewImage:Ie.string};const op=()=>h.jsxs(h.Fragment,{children:[h.jsxs(Wl,{children:[h.jsx("title",{children:"404 - Page not found | Marc Basas"}),h.jsx("meta",{name:"robots",content:"noindex, nofollow"})]}),h.jsxs("div",{className:"notfound-container",children:[h.jsx("h1",{className:"notfound-title",children:"Page not found"}),h.jsx("p",{className:"notfound-text",children:"Sorry, the page you are looking for does not exist or has been deleted."})]})]}),rp=({style:o})=>h.jsxs("svg",{width:"1em",height:"1em",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",style:o,"aria-hidden":"true",focusable:"false",children:[h.jsx("path",{d:"M10.5 2H14v3.5M6 10l7.5-7.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),h.jsx("rect",{x:"2",y:"6",width:"8",height:"8",rx:"2",stroke:"currentColor",strokeWidth:"1.5"})]}),cp=({url:o})=>h.jsxs("a",{href:o,target:"_blank",rel:"noopener noreferrer",className:"project-link",children:["Visit the web ",h.jsx(rp,{style:{marginLeft:4,verticalAlign:"middle"}})]});cp.propTypes={url:Ie.string.isRequired};const up=({git:o})=>h.jsxs("a",{href:o,target:"_blank",rel:"noopener noreferrer",className:"project-link",children:["Here is the code in GitHub ",h.jsx(rp,{style:{marginLeft:4,verticalAlign:"middle"}})]});up.propTypes={git:Ie.string.isRequired};const Hb=()=>{var v,y,g;const{slug:o}=Hy(),{projects:r}=ku(),c=T.useMemo(()=>[...r.web,...r.games].find(E=>E.slug===o),[o,r]),u=T.useMemo(()=>c?He(ee({},c),{files:c.files?ee({},c.files):void 0}):null,[c==null?void 0:c.id,c==null?void 0:c.title,(v=c==null?void 0:c.files)==null?void 0:v.html,(y=c==null?void 0:c.files)==null?void 0:y.css,(g=c==null?void 0:c.files)==null?void 0:g.js,c==null?void 0:c.slug,c==null?void 0:c.category]),f=Ha();if(!c)return h.jsx(op,{});const d=c.slug==="constellations";return h.jsxs("div",{className:"project-page",role:"region","aria-label":`${c.title} - Project Details - Marc Basas Portfolio`,itemScope:!0,itemType:"https://schema.org/CreativeWork",children:[h.jsxs(Wl,{children:[h.jsxs("title",{translate:"no",children:[c.title," | Marc Basas"]}),h.jsx("meta",{name:"description",content:c.description}),h.jsx("meta",{name:"keywords",content:c.keywords}),h.jsx("meta",{name:"author",content:"Marc Basas"}),h.jsx("meta",{property:"og:title",content:`${c.title} | Marc Basas Portfolio`}),h.jsx("meta",{property:"og:description",content:c.description}),c.previewImage&&h.jsx("meta",{property:"og:image",content:new URL(c.previewImage,To).href}),h.jsx("meta",{property:"og:type",content:"website"}),h.jsx("meta",{property:"og:url",content:`${To}/project/${c.slug}/`}),h.jsx("meta",{name:"twitter:card",content:"summary_large_image"}),h.jsx("meta",{name:"twitter:title",content:`${c.title} | Marc Basas Portfolio`}),h.jsx("meta",{name:"twitter:description",content:c.description}),c.previewImage&&h.jsx("meta",{name:"twitter:image",content:new URL(c.previewImage,To).href}),h.jsx("link",{rel:"canonical",href:`${To}/project/${c.slug}/`})]}),h.jsxs("div",{className:"project-content",itemScope:!0,itemType:"https://schema.org/WebPage",children:[h.jsx("h1",{className:"project-title",itemProp:"name",translate:"no",children:c.titleMin}),h.jsx("p",{className:"project-description",itemProp:"description",children:c.description}),h.jsxs("div",{className:"project-dynamic-content",children:[c.finished===!1&&h.jsx(ip,{previewImage:c.previewImage}),c.finished!==!1&&h.jsxs(h.Fragment,{children:[d&&f&&c.video&&h.jsx(Du,{src:c.video,poster:c.poster||c.previewImage}),!d&&c.video&&h.jsx(Du,{src:c.video,poster:c.poster||c.previewImage}),c.category==="demo"&&typeof c.files=="object"&&h.jsx(Nb,{project:u}),(d&&!f||!d&&c.url&&c.slug&&c.category!=="demo"&&c.category!=="final")&&h.jsx(np,{title:c.title,url:c.url}),h.jsxs("div",{className:"project-links-row",children:[c.git&&(c.category===void 0||c.category==="games")&&h.jsx(up,{git:c.git}),c.category==="final"&&c.url&&h.jsx(cp,{url:c.url})]})]})]})]})]})},Bb=zt.memo(Hb),Ub=()=>{const o=Ha();return h.jsxs(h.Fragment,{children:[h.jsxs(Wl,{children:[h.jsx("title",{children:"About | Marc Basas - Web Developer & Game Developer Barcelona"}),h.jsx("meta",{name:"description",content:"About Marc Basas, web developer in Barcelona: experience with Next.js, React, TypeScript, Node.js and Java, and education in multimedia and video game development."}),h.jsx("meta",{name:"keywords",content:"web developer barcelona, about Marc Basas, frontend developer, fullstack developer, next.js, react, typescript, node.js, java, video game development"}),h.jsx("meta",{name:"author",content:"Marc Basas"}),h.jsx("meta",{property:"og:title",content:"About | Marc Basas - Web Developer & Game Developer Barcelona"}),h.jsx("meta",{property:"og:description",content:"About Marc Basas, web developer in Barcelona: experience with Next.js, React, TypeScript, Node.js and Java, and education in multimedia and video game development."}),h.jsx("meta",{property:"og:image",content:"https://www.marcbasas.com/android-chrome-512x512.png"}),h.jsx("meta",{property:"og:type",content:"website"}),h.jsx("meta",{property:"og:url",content:"https://www.marcbasas.com/about"}),h.jsx("meta",{property:"og:site_name",content:"Marc Basas Portfolio"}),h.jsx("meta",{property:"og:locale",content:"en_US"}),h.jsx("meta",{name:"twitter:card",content:"summary_large_image"}),h.jsx("meta",{name:"twitter:title",content:"About | Marc Basas - Web Developer & Game Developer Barcelona"}),h.jsx("meta",{name:"twitter:description",content:"About Marc Basas, web developer in Barcelona: experience with Next.js, React, TypeScript, Node.js and Java, and education in multimedia and video game development."}),h.jsx("meta",{name:"twitter:url",content:"https://www.marcbasas.com/about"}),h.jsx("link",{rel:"canonical",href:"https://www.marcbasas.com/about/"})]}),h.jsxs("div",{className:`about-page${o?" about-page--mobile":""}`,role:"region","aria-label":"About Marc Basas - Professional Background and Experience - Web Developer Portfolio",itemScope:!0,itemType:"https://schema.org/AboutPage",children:[h.jsxs("div",{className:"about-content",itemScope:!0,itemType:"https://schema.org/Person",children:[h.jsxs("section",{className:"about-section1","aria-labelledby":"about-title",itemProp:"description",children:[h.jsx("h2",{id:"about-title",itemProp:"name",children:"About"}),h.jsx("p",{children:"I'm a web developer based in Barcelona, specializing in frontend and fullstack development. I create functional websites using fundamental technologies like HTML, CSS, and JavaScript, along with modern tools like React, Angular, or Vue when they add value and efficiency to the project."}),h.jsx("p",{children:"I enjoy building practical, well-crafted websites."}),h.jsx("p",{children:"In my free time, I develop small games with Unity, Pygame, or pure JavaScript for fun."}),h.jsx("p",{children:"I also worked for two years at a consulting company. The first year I developed backend systems in Java, and the second year I worked on web applications with React and Node.js from Figma designs. This experience solidified me as a web developer before becoming a freelancer."})]}),h.jsxs("section",{className:"about-section2","aria-labelledby":"experience-title",itemProp:"knowsAbout",children:[h.jsx("h2",{id:"experience-title",itemProp:"jobTitle",children:"Education and Experience"}),h.jsxs("p",{children:["Jul 2026–Present, Aurea",h.jsx("br",{}),"Frontend Developer. ",h.jsx("br",{}),"Gaming social platform that turns League of Legends, CS2, Valorant, TFT and World of Warcraft matches into a social feed. I work mainly on the web app: the World of Warcraft integration (with a teammate), the typed post system behind the feed, A/B-tested landing pages, a browser game and an OBS overlay for streamers. Next.js, React, TypeScript, Prisma."]}),h.jsxs("p",{children:["Mar 2026–Present, Bodina",h.jsx("br",{}),"Full Stack Engineer. ",h.jsx("br",{}),"Wedding gift platform where guests contribute to a couple's gift funds, with payments going straight to their account through Stripe Connect. I designed and built the whole product on my own, from the database to deployment. Next.js, React, TypeScript, Supabase, Stripe."]}),h.jsxs("p",{children:["Oct 2025–Jun 2026, WP Verifactu",h.jsx("br",{}),"Full Stack Engineer. ",h.jsx("br",{}),"SaaS that connects WooCommerce stores to Spain's Verifactu e-invoicing system. Built the invoice pipeline, the tax logic for Spain, the EU and international sales, the retry system and the Stripe subscriptions. Next.js, React, TypeScript, Supabase, Redis/BullMQ, Stripe."]}),h.jsxs("p",{children:["Feb 2025–Present, Freelance",h.jsx("br",{}),"Full Stack Developer. ",h.jsx("br",{}),"Websites with React, Angular or Vue and Express backends, including secure content management systems."]}),h.jsxs("p",{children:["2023-2024, NTTDATA",h.jsx("br",{}),"Frontend Developer. ",h.jsx("br",{}),"Developed web applications using React, JavaScript/TypeScript. Collaborated with design and backend teams to ensure seamless UX/UI."]}),h.jsxs("p",{children:["2022-2023, NTTDATA",h.jsx("br",{}),"Backend Developer. ",h.jsx("br",{}),"Built microservices with Spring Boot, Apache Kafka, and MongoDB. Automated CI/CD pipelines with Jenkins for deployment."]}),h.jsxs("p",{children:["2023–Present, Universitat Oberta de Catalunya",h.jsx("br",{}),"Master's Degree in Design and Programming of Video Games."]}),h.jsxs("p",{children:["2015 - 2019, Universitat de Vic",h.jsx("br",{}),"Bachelor’s Degree in Multimedia, Applications and Video Games."]})]})]}),h.jsx("div",{className:"about-image-container",children:h.jsx("img",{src:"/img/About_img.webp",alt:"",className:"about-image",itemProp:"image"})})]})]})},tl={name:"Marc Vilarrubias Basas",email:"marcbasasdev@gmail.com",taxId:null,address:null},qb="December 22, 2026",hh=({href:o,children:r})=>h.jsx("a",{href:o,target:"_blank",rel:"noopener noreferrer",children:r}),kb=()=>h.jsxs(h.Fragment,{children:[h.jsxs(Wl,{children:[h.jsx("title",{children:"Legal notice and privacy | Marc Basas"}),h.jsx("meta",{name:"description",content:"Legal notice, privacy policy and cookie policy of marcbasas.com."}),h.jsx("link",{rel:"canonical",href:"https://www.marcbasas.com/legal/"})]}),h.jsx("div",{className:"legal-page",children:h.jsxs("div",{className:"legal-content",children:[h.jsx("h1",{children:"Legal notice and privacy"}),h.jsxs("p",{children:["Last updated: ",qb]}),h.jsxs("section",{children:[h.jsx("h2",{children:"Who is responsible for this site"}),h.jsxs("ul",{children:[h.jsxs("li",{children:["Owner and data controller: ",tl.name]}),tl.taxId,tl.address,h.jsxs("li",{children:["Contact: ",h.jsx("a",{href:`mailto:${tl.email}`,children:tl.email})]}),h.jsx("li",{children:"Website: https://www.marcbasas.com"})]}),h.jsx("p",{children:"This is the personal portfolio of a web developer. Nothing is sold through it."})]}),h.jsxs("section",{children:[h.jsx("h2",{children:"Intellectual property"}),h.jsx("p",{children:"The design, code and texts of this site belong to its owner. The names, logos and images of client projects and third parties belong to their respective owners and are shown to illustrate the work."})]}),h.jsxs("section",{children:[h.jsx("h2",{children:"What data is processed"}),h.jsxs("ul",{children:[h.jsxs("li",{children:[h.jsx("strong",{children:"Contact by email."})," If you write to me, I use your address and message only to reply and, where applicable, to prepare or carry out a job. The legal basis is your request or the contract. I keep it for as long as needed to handle it and to meet legal obligations."]}),h.jsxs("li",{children:[h.jsx("strong",{children:"Visit statistics."})," Only if you accept, Google Analytics collects data such as the pages visited, the type of device and the approximate location. The legal basis is your consent, which you can withdraw at any time in Contact > Cookie settings."]}),h.jsxs("li",{children:[h.jsx("strong",{children:"Technical data."})," The providers that serve the site receive your IP address and browser details in order to deliver it and protect it. The legal basis is the legitimate interest in running a secure site."]})]}),h.jsx("p",{children:"There are no user accounts, no advertising and no automated decisions about you. The forms inside the interactive demos are fictional and do not send anything."})]}),h.jsxs("section",{children:[h.jsx("h2",{children:"Providers involved"}),h.jsxs("ul",{children:[h.jsx("li",{children:"GitHub Pages, Cloudflare and Render: hosting, delivery and security of the site."}),h.jsx("li",{children:"Google: statistics, only with your consent."}),h.jsx("li",{children:"Some interactive demos and the Constellations game load files from Unsplash, cdnjs and pygame-web.github.io, which receive your IP address when you open them."})]}),h.jsx("p",{children:"Some of these providers may process data outside the European Economic Area, under the safeguards described in their own privacy policies."})]}),h.jsxs("section",{children:[h.jsx("h2",{children:"Cookies and local storage"}),h.jsx("div",{className:"legal-table",children:h.jsxs("table",{children:[h.jsx("thead",{children:h.jsxs("tr",{children:[h.jsx("th",{children:"Name"}),h.jsx("th",{children:"Provider"}),h.jsx("th",{children:"Purpose"}),h.jsx("th",{children:"Duration"})]})}),h.jsxs("tbody",{children:[h.jsxs("tr",{children:[h.jsx("td",{children:"analyticsConsent"}),h.jsx("td",{children:"This site"}),h.jsx("td",{children:"Remembers your cookie choice (local storage, necessary)"}),h.jsx("td",{children:"Until you delete it"})]}),h.jsxs("tr",{children:[h.jsx("td",{children:"_ga, _ga_*"}),h.jsx("td",{children:"Google Analytics"}),h.jsx("td",{children:"Tells visits apart for statistics (only if you accept)"}),h.jsx("td",{children:"Up to 2 years"})]})]})]})}),h.jsxs("p",{children:["More about ",h.jsx(hh,{href:"https://policies.google.com/technologies/partner-sites",children:"how Google uses this data"}),"."]})]}),h.jsxs("section",{children:[h.jsx("h2",{children:"Your rights"}),h.jsxs("p",{children:["You can ask to access, correct, delete or move your data, and to restrict or object to its use, by writing to ",h.jsx("a",{href:`mailto:${tl.email}`,children:tl.email}),". If you think your data has not been handled properly, you can complain to the"," ",h.jsx(hh,{href:"https://www.aepd.es",children:"Spanish Data Protection Agency"}),"."]})]})]})})]}),Gb=T.lazy(()=>Cu(()=>import("./AdminPage-p2NLW1Ej.js"),__vite__mapDeps([3,4]))),{hash:ph,pathname:Yb}=window.location;ph.startsWith("#/")?window.history.replaceState(null,"",ph.replace(/^#\/+/,"/")):Yb==="/index.html"&&window.history.replaceState(null,"","/");Zg.createRoot(document.getElementById("root")).render(h.jsx(Jh,{children:h.jsx(vb,{children:h.jsxs(w0,{children:[h.jsx(gb,{}),h.jsxs(Fy,{children:[h.jsx(La,{path:"/Admin1997",element:h.jsx(T.Suspense,{fallback:null,children:h.jsx(Gb,{})})}),h.jsxs(La,{element:h.jsx(Rb,{}),children:[h.jsx(La,{path:"/",element:h.jsx(Ob,{})}),h.jsx(La,{path:"/project/:slug",element:h.jsx(Bb,{})}),h.jsx(La,{path:"/about",element:h.jsx(Ub,{})}),h.jsx(La,{path:"/legal",element:h.jsx(kb,{})}),h.jsx(La,{path:"*",element:h.jsx(op,{})})]})]})]})})}));export{db as A,Wl as H,h as j,T as r,ku as u};
