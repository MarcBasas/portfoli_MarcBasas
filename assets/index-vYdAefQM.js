const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/LiveEditorDesktop-ULZpcT4r.js","assets/LiveEditor-Dj88UyYi.css","assets/LiveEditorMobile-BtUSL0VF.js"])))=>i.map(i=>d[i]);
var Mg=Object.defineProperty,Rg=Object.defineProperties;var Dg=Object.getOwnPropertyDescriptors;var br=Object.getOwnPropertySymbols;var Lm=Object.prototype.hasOwnProperty,Hm=Object.prototype.propertyIsEnumerable;var Fc=(r,c,o)=>c in r?Mg(r,c,{enumerable:!0,configurable:!0,writable:!0,value:o}):r[c]=o,W=(r,c)=>{for(var o in c||(c={}))Lm.call(c,o)&&Fc(r,o,c[o]);if(br)for(var o of br(c))Hm.call(c,o)&&Fc(r,o,c[o]);return r},we=(r,c)=>Rg(r,Dg(c));var ia=(r,c)=>{var o={};for(var u in r)Lm.call(r,u)&&c.indexOf(u)<0&&(o[u]=r[u]);if(r!=null&&br)for(var u of br(r))c.indexOf(u)<0&&Hm.call(r,u)&&(o[u]=r[u]);return o};var ra=(r,c,o)=>Fc(r,typeof c!="symbol"?c+"":c,o);var ze=(r,c,o)=>new Promise((u,f)=>{var d=v=>{try{x(o.next(v))}catch(h){f(h)}},g=v=>{try{x(o.throw(v))}catch(h){f(h)}},x=v=>v.done?u(v.value):Promise.resolve(v.value).then(d,g);x((o=o.apply(r,c)).next())});(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))u(f);new MutationObserver(f=>{for(const d of f)if(d.type==="childList")for(const g of d.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&u(g)}).observe(document,{childList:!0,subtree:!0});function o(f){const d={};return f.integrity&&(d.integrity=f.integrity),f.referrerPolicy&&(d.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?d.credentials="include":f.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function u(f){if(f.ep)return;f.ep=!0;const d=o(f);fetch(f.href,d)}})();function al(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Ic={exports:{}},Jn={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bm;function Cg(){if(Bm)return Jn;Bm=1;var r=Symbol.for("react.transitional.element"),c=Symbol.for("react.fragment");function o(u,f,d){var g=null;if(d!==void 0&&(g=""+d),f.key!==void 0&&(g=""+f.key),"key"in f){d={};for(var x in f)x!=="key"&&(d[x]=f[x])}else d=f;return f=d.ref,{$$typeof:r,type:u,key:g,ref:f!==void 0?f:null,props:d}}return Jn.Fragment=c,Jn.jsx=o,Jn.jsxs=o,Jn}var Um;function Og(){return Um||(Um=1,Ic.exports=Cg()),Ic.exports}var m=Og(),eu={exports:{}},re={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var km;function _g(){if(km)return re;km=1;var r=Symbol.for("react.transitional.element"),c=Symbol.for("react.portal"),o=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),d=Symbol.for("react.consumer"),g=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),T=Symbol.iterator;function M(b){return b===null||typeof b!="object"?null:(b=T&&b[T]||b["@@iterator"],typeof b=="function"?b:null)}var B={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},k=Object.assign,Q={};function Y(b,z,G){this.props=b,this.context=z,this.refs=Q,this.updater=G||B}Y.prototype.isReactComponent={},Y.prototype.setState=function(b,z){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,z,"setState")},Y.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function q(){}q.prototype=Y.prototype;function F(b,z,G){this.props=b,this.context=z,this.refs=Q,this.updater=G||B}var P=F.prototype=new q;P.constructor=F,k(P,Y.prototype),P.isPureReactComponent=!0;var le=Array.isArray,Z={H:null,A:null,T:null,S:null,V:null},ve=Object.prototype.hasOwnProperty;function ie(b,z,G,V,K,de){return G=de.ref,{$$typeof:r,type:b,key:z,ref:G!==void 0?G:null,props:de}}function I(b,z){return ie(b.type,z,void 0,void 0,void 0,b.props)}function oe(b){return typeof b=="object"&&b!==null&&b.$$typeof===r}function je(b){var z={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function(G){return z[G]})}var pe=/\/+/g;function Ae(b,z){return typeof b=="object"&&b!==null&&b.key!=null?je(""+b.key):z.toString(36)}function He(){}function Ge(b){switch(b.status){case"fulfilled":return b.value;case"rejected":throw b.reason;default:switch(typeof b.status=="string"?b.then(He,He):(b.status="pending",b.then(function(z){b.status==="pending"&&(b.status="fulfilled",b.value=z)},function(z){b.status==="pending"&&(b.status="rejected",b.reason=z)})),b.status){case"fulfilled":return b.value;case"rejected":throw b.reason}}throw b}function Me(b,z,G,V,K){var de=typeof b;(de==="undefined"||de==="boolean")&&(b=null);var ne=!1;if(b===null)ne=!0;else switch(de){case"bigint":case"string":case"number":ne=!0;break;case"object":switch(b.$$typeof){case r:case c:ne=!0;break;case y:return ne=b._init,Me(ne(b._payload),z,G,V,K)}}if(ne)return K=K(b),ne=V===""?"."+Ae(b,0):V,le(K)?(G="",ne!=null&&(G=ne.replace(pe,"$&/")+"/"),Me(K,z,G,"",function(ca){return ca})):K!=null&&(oe(K)&&(K=I(K,G+(K.key==null||b&&b.key===K.key?"":(""+K.key).replace(pe,"$&/")+"/")+ne)),z.push(K)),1;ne=0;var rt=V===""?".":V+":";if(le(b))for(var De=0;De<b.length;De++)V=b[De],de=rt+Ae(V,De),ne+=Me(V,z,G,de,K);else if(De=M(b),typeof De=="function")for(b=De.call(b),De=0;!(V=b.next()).done;)V=V.value,de=rt+Ae(V,De++),ne+=Me(V,z,G,de,K);else if(de==="object"){if(typeof b.then=="function")return Me(Ge(b),z,G,V,K);throw z=String(b),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.")}return ne}function R(b,z,G){if(b==null)return b;var V=[],K=0;return Me(b,V,"","",function(de){return z.call(G,de,K++)}),V}function U(b){if(b._status===-1){var z=b._result;z=z(),z.then(function(G){(b._status===0||b._status===-1)&&(b._status=1,b._result=G)},function(G){(b._status===0||b._status===-1)&&(b._status=2,b._result=G)}),b._status===-1&&(b._status=0,b._result=z)}if(b._status===1)return b._result.default;throw b._result}var _=typeof reportError=="function"?reportError:function(b){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof b=="object"&&b!==null&&typeof b.message=="string"?String(b.message):String(b),error:b});if(!window.dispatchEvent(z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",b);return}console.error(b)};function X(){}return re.Children={map:R,forEach:function(b,z,G){R(b,function(){z.apply(this,arguments)},G)},count:function(b){var z=0;return R(b,function(){z++}),z},toArray:function(b){return R(b,function(z){return z})||[]},only:function(b){if(!oe(b))throw Error("React.Children.only expected to receive a single React element child.");return b}},re.Component=Y,re.Fragment=o,re.Profiler=f,re.PureComponent=F,re.StrictMode=u,re.Suspense=v,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Z,re.__COMPILER_RUNTIME={__proto__:null,c:function(b){return Z.H.useMemoCache(b)}},re.cache=function(b){return function(){return b.apply(null,arguments)}},re.cloneElement=function(b,z,G){if(b==null)throw Error("The argument must be a React element, but you passed "+b+".");var V=k({},b.props),K=b.key,de=void 0;if(z!=null)for(ne in z.ref!==void 0&&(de=void 0),z.key!==void 0&&(K=""+z.key),z)!ve.call(z,ne)||ne==="key"||ne==="__self"||ne==="__source"||ne==="ref"&&z.ref===void 0||(V[ne]=z[ne]);var ne=arguments.length-2;if(ne===1)V.children=G;else if(1<ne){for(var rt=Array(ne),De=0;De<ne;De++)rt[De]=arguments[De+2];V.children=rt}return ie(b.type,K,void 0,void 0,de,V)},re.createContext=function(b){return b={$$typeof:g,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null},b.Provider=b,b.Consumer={$$typeof:d,_context:b},b},re.createElement=function(b,z,G){var V,K={},de=null;if(z!=null)for(V in z.key!==void 0&&(de=""+z.key),z)ve.call(z,V)&&V!=="key"&&V!=="__self"&&V!=="__source"&&(K[V]=z[V]);var ne=arguments.length-2;if(ne===1)K.children=G;else if(1<ne){for(var rt=Array(ne),De=0;De<ne;De++)rt[De]=arguments[De+2];K.children=rt}if(b&&b.defaultProps)for(V in ne=b.defaultProps,ne)K[V]===void 0&&(K[V]=ne[V]);return ie(b,de,void 0,void 0,null,K)},re.createRef=function(){return{current:null}},re.forwardRef=function(b){return{$$typeof:x,render:b}},re.isValidElement=oe,re.lazy=function(b){return{$$typeof:y,_payload:{_status:-1,_result:b},_init:U}},re.memo=function(b,z){return{$$typeof:h,type:b,compare:z===void 0?null:z}},re.startTransition=function(b){var z=Z.T,G={};Z.T=G;try{var V=b(),K=Z.S;K!==null&&K(G,V),typeof V=="object"&&V!==null&&typeof V.then=="function"&&V.then(X,_)}catch(de){_(de)}finally{Z.T=z}},re.unstable_useCacheRefresh=function(){return Z.H.useCacheRefresh()},re.use=function(b){return Z.H.use(b)},re.useActionState=function(b,z,G){return Z.H.useActionState(b,z,G)},re.useCallback=function(b,z){return Z.H.useCallback(b,z)},re.useContext=function(b){return Z.H.useContext(b)},re.useDebugValue=function(){},re.useDeferredValue=function(b,z){return Z.H.useDeferredValue(b,z)},re.useEffect=function(b,z,G){var V=Z.H;if(typeof G=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return V.useEffect(b,z)},re.useId=function(){return Z.H.useId()},re.useImperativeHandle=function(b,z,G){return Z.H.useImperativeHandle(b,z,G)},re.useInsertionEffect=function(b,z){return Z.H.useInsertionEffect(b,z)},re.useLayoutEffect=function(b,z){return Z.H.useLayoutEffect(b,z)},re.useMemo=function(b,z){return Z.H.useMemo(b,z)},re.useOptimistic=function(b,z){return Z.H.useOptimistic(b,z)},re.useReducer=function(b,z,G){return Z.H.useReducer(b,z,G)},re.useRef=function(b){return Z.H.useRef(b)},re.useState=function(b){return Z.H.useState(b)},re.useSyncExternalStore=function(b,z,G){return Z.H.useSyncExternalStore(b,z,G)},re.useTransition=function(){return Z.H.useTransition()},re.version="19.1.0",re}var qm;function Ou(){return qm||(qm=1,eu.exports=_g()),eu.exports}var w=Ou();const _t=al(w);var tu={exports:{}},Pn={},au={exports:{}},lu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gm;function zg(){return Gm||(Gm=1,function(r){function c(R,U){var _=R.length;R.push(U);e:for(;0<_;){var X=_-1>>>1,b=R[X];if(0<f(b,U))R[X]=U,R[_]=b,_=X;else break e}}function o(R){return R.length===0?null:R[0]}function u(R){if(R.length===0)return null;var U=R[0],_=R.pop();if(_!==U){R[0]=_;e:for(var X=0,b=R.length,z=b>>>1;X<z;){var G=2*(X+1)-1,V=R[G],K=G+1,de=R[K];if(0>f(V,_))K<b&&0>f(de,V)?(R[X]=de,R[K]=_,X=K):(R[X]=V,R[G]=_,X=G);else if(K<b&&0>f(de,_))R[X]=de,R[K]=_,X=K;else break e}}return U}function f(R,U){var _=R.sortIndex-U.sortIndex;return _!==0?_:R.id-U.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var d=performance;r.unstable_now=function(){return d.now()}}else{var g=Date,x=g.now();r.unstable_now=function(){return g.now()-x}}var v=[],h=[],y=1,T=null,M=3,B=!1,k=!1,Q=!1,Y=!1,q=typeof setTimeout=="function"?setTimeout:null,F=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate!="undefined"?setImmediate:null;function le(R){for(var U=o(h);U!==null;){if(U.callback===null)u(h);else if(U.startTime<=R)u(h),U.sortIndex=U.expirationTime,c(v,U);else break;U=o(h)}}function Z(R){if(Q=!1,le(R),!k)if(o(v)!==null)k=!0,ve||(ve=!0,Ae());else{var U=o(h);U!==null&&Me(Z,U.startTime-R)}}var ve=!1,ie=-1,I=5,oe=-1;function je(){return Y?!0:!(r.unstable_now()-oe<I)}function pe(){if(Y=!1,ve){var R=r.unstable_now();oe=R;var U=!0;try{e:{k=!1,Q&&(Q=!1,F(ie),ie=-1),B=!0;var _=M;try{t:{for(le(R),T=o(v);T!==null&&!(T.expirationTime>R&&je());){var X=T.callback;if(typeof X=="function"){T.callback=null,M=T.priorityLevel;var b=X(T.expirationTime<=R);if(R=r.unstable_now(),typeof b=="function"){T.callback=b,le(R),U=!0;break t}T===o(v)&&u(v),le(R)}else u(v);T=o(v)}if(T!==null)U=!0;else{var z=o(h);z!==null&&Me(Z,z.startTime-R),U=!1}}break e}finally{T=null,M=_,B=!1}U=void 0}}finally{U?Ae():ve=!1}}}var Ae;if(typeof P=="function")Ae=function(){P(pe)};else if(typeof MessageChannel!="undefined"){var He=new MessageChannel,Ge=He.port2;He.port1.onmessage=pe,Ae=function(){Ge.postMessage(null)}}else Ae=function(){q(pe,0)};function Me(R,U){ie=q(function(){R(r.unstable_now())},U)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(R){R.callback=null},r.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<R?Math.floor(1e3/R):5},r.unstable_getCurrentPriorityLevel=function(){return M},r.unstable_next=function(R){switch(M){case 1:case 2:case 3:var U=3;break;default:U=M}var _=M;M=U;try{return R()}finally{M=_}},r.unstable_requestPaint=function(){Y=!0},r.unstable_runWithPriority=function(R,U){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var _=M;M=R;try{return U()}finally{M=_}},r.unstable_scheduleCallback=function(R,U,_){var X=r.unstable_now();switch(typeof _=="object"&&_!==null?(_=_.delay,_=typeof _=="number"&&0<_?X+_:X):_=X,R){case 1:var b=-1;break;case 2:b=250;break;case 5:b=1073741823;break;case 4:b=1e4;break;default:b=5e3}return b=_+b,R={id:y++,callback:U,priorityLevel:R,startTime:_,expirationTime:b,sortIndex:-1},_>X?(R.sortIndex=_,c(h,R),o(v)===null&&R===o(h)&&(Q?(F(ie),ie=-1):Q=!0,Me(Z,_-X))):(R.sortIndex=b,c(v,R),k||B||(k=!0,ve||(ve=!0,Ae()))),R},r.unstable_shouldYield=je,r.unstable_wrapCallback=function(R){var U=M;return function(){var _=M;M=U;try{return R.apply(this,arguments)}finally{M=_}}}}(lu)),lu}var Ym;function Ng(){return Ym||(Ym=1,au.exports=zg()),au.exports}var nu={exports:{}},Ie={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vm;function Lg(){if(Vm)return Ie;Vm=1;var r=Ou();function c(v){var h="https://react.dev/errors/"+v;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)h+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(){}var u={d:{f:o,r:function(){throw Error(c(522))},D:o,C:o,L:o,m:o,X:o,S:o,M:o},p:0,findDOMNode:null},f=Symbol.for("react.portal");function d(v,h,y){var T=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:f,key:T==null?null:""+T,children:v,containerInfo:h,implementation:y}}var g=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function x(v,h){if(v==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Ie.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,Ie.createPortal=function(v,h){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(c(299));return d(v,h,null,y)},Ie.flushSync=function(v){var h=g.T,y=u.p;try{if(g.T=null,u.p=2,v)return v()}finally{g.T=h,u.p=y,u.d.f()}},Ie.preconnect=function(v,h){typeof v=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,u.d.C(v,h))},Ie.prefetchDNS=function(v){typeof v=="string"&&u.d.D(v)},Ie.preinit=function(v,h){if(typeof v=="string"&&h&&typeof h.as=="string"){var y=h.as,T=x(y,h.crossOrigin),M=typeof h.integrity=="string"?h.integrity:void 0,B=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;y==="style"?u.d.S(v,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:T,integrity:M,fetchPriority:B}):y==="script"&&u.d.X(v,{crossOrigin:T,integrity:M,fetchPriority:B,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Ie.preinitModule=function(v,h){if(typeof v=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var y=x(h.as,h.crossOrigin);u.d.M(v,{crossOrigin:y,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&u.d.M(v)},Ie.preload=function(v,h){if(typeof v=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var y=h.as,T=x(y,h.crossOrigin);u.d.L(v,y,{crossOrigin:T,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Ie.preloadModule=function(v,h){if(typeof v=="string")if(h){var y=x(h.as,h.crossOrigin);u.d.m(v,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:y,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else u.d.m(v)},Ie.requestFormReset=function(v){u.d.r(v)},Ie.unstable_batchedUpdates=function(v,h){return v(h)},Ie.useFormState=function(v,h,y){return g.H.useFormState(v,h,y)},Ie.useFormStatus=function(){return g.H.useHostTransitionStatus()},Ie.version="19.1.0",Ie}var Xm;function pp(){if(Xm)return nu.exports;Xm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(c){console.error(c)}}return r(),nu.exports=Lg(),nu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qm;function Hg(){if(Qm)return Pn;Qm=1;var r=Ng(),c=Ou(),o=pp();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function d(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function g(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function x(e){if(d(e)!==e)throw Error(u(188))}function v(e){var t=e.alternate;if(!t){if(t=d(e),t===null)throw Error(u(188));return t!==e?null:e}for(var a=e,l=t;;){var n=a.return;if(n===null)break;var i=n.alternate;if(i===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===a)return x(n),e;if(i===l)return x(n),t;i=i.sibling}throw Error(u(188))}if(a.return!==l.return)a=n,l=i;else{for(var s=!1,p=n.child;p;){if(p===a){s=!0,a=n,l=i;break}if(p===l){s=!0,l=n,a=i;break}p=p.sibling}if(!s){for(p=i.child;p;){if(p===a){s=!0,a=i,l=n;break}if(p===l){s=!0,l=i,a=n;break}p=p.sibling}if(!s)throw Error(u(189))}}if(a.alternate!==l)throw Error(u(190))}if(a.tag!==3)throw Error(u(188));return a.stateNode.current===a?e:t}function h(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=h(e),t!==null)return t;e=e.sibling}return null}var y=Object.assign,T=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),Y=Symbol.for("react.profiler"),q=Symbol.for("react.provider"),F=Symbol.for("react.consumer"),P=Symbol.for("react.context"),le=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),ve=Symbol.for("react.suspense_list"),ie=Symbol.for("react.memo"),I=Symbol.for("react.lazy"),oe=Symbol.for("react.activity"),je=Symbol.for("react.memo_cache_sentinel"),pe=Symbol.iterator;function Ae(e){return e===null||typeof e!="object"?null:(e=pe&&e[pe]||e["@@iterator"],typeof e=="function"?e:null)}var He=Symbol.for("react.client.reference");function Ge(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===He?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case k:return"Fragment";case Y:return"Profiler";case Q:return"StrictMode";case Z:return"Suspense";case ve:return"SuspenseList";case oe:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case B:return"Portal";case P:return(e.displayName||"Context")+".Provider";case F:return(e._context.displayName||"Context")+".Consumer";case le:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ie:return t=e.displayName||null,t!==null?t:Ge(e.type)||"Memo";case I:t=e._payload,e=e._init;try{return Ge(e(t))}catch(a){}}return null}var Me=Array.isArray,R=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,U=o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_={pending:!1,data:null,method:null,action:null},X=[],b=-1;function z(e){return{current:e}}function G(e){0>b||(e.current=X[b],X[b]=null,b--)}function V(e,t){b++,X[b]=e.current,e.current=t}var K=z(null),de=z(null),ne=z(null),rt=z(null);function De(e,t){switch(V(ne,t),V(de,e),V(K,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?um(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=um(t),e=sm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}G(K),V(K,e)}function ca(){G(K),G(de),G(ne)}function Hr(e){e.memoizedState!==null&&V(rt,e);var t=K.current,a=sm(t,e.type);t!==a&&(V(de,e),V(K,a))}function ni(e){de.current===e&&(G(K),G(de)),rt.current===e&&(G(rt),Vn._currentValue=_)}var Br=Object.prototype.hasOwnProperty,Ur=r.unstable_scheduleCallback,kr=r.unstable_cancelCallback,ih=r.unstable_shouldYield,rh=r.unstable_requestPaint,Ut=r.unstable_now,oh=r.unstable_getCurrentPriorityLevel,Yu=r.unstable_ImmediatePriority,Vu=r.unstable_UserBlockingPriority,ii=r.unstable_NormalPriority,ch=r.unstable_LowPriority,Xu=r.unstable_IdlePriority,uh=r.log,sh=r.unstable_setDisableYieldValue,$l=null,ot=null;function ua(e){if(typeof uh=="function"&&sh(e),ot&&typeof ot.setStrictMode=="function")try{ot.setStrictMode($l,e)}catch(t){}}var ct=Math.clz32?Math.clz32:mh,fh=Math.log,dh=Math.LN2;function mh(e){return e>>>=0,e===0?32:31-(fh(e)/dh|0)|0}var ri=256,oi=4194304;function Ha(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ci(e,t,a){var l=e.pendingLanes;if(l===0)return 0;var n=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var p=l&134217727;return p!==0?(l=p&~i,l!==0?n=Ha(l):(s&=p,s!==0?n=Ha(s):a||(a=p&~e,a!==0&&(n=Ha(a))))):(p=l&~i,p!==0?n=Ha(p):s!==0?n=Ha(s):a||(a=l&~e,a!==0&&(n=Ha(a)))),n===0?0:t!==0&&t!==n&&(t&i)===0&&(i=n&-n,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:n}function Wl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ph(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Qu(){var e=ri;return ri<<=1,(ri&4194048)===0&&(ri=256),e}function Zu(){var e=oi;return oi<<=1,(oi&62914560)===0&&(oi=4194304),e}function qr(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Fl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function hh(e,t,a,l,n,i){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var p=e.entanglements,S=e.expirationTimes,D=e.hiddenUpdates;for(a=s&~a;0<a;){var N=31-ct(a),H=1<<N;p[N]=0,S[N]=-1;var C=D[N];if(C!==null)for(D[N]=null,N=0;N<C.length;N++){var O=C[N];O!==null&&(O.lane&=-536870913)}a&=~H}l!==0&&Ku(e,l,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~t))}function Ku(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-ct(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|a&4194090}function Ju(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var l=31-ct(a),n=1<<l;n&t|e[l]&t&&(e[l]|=t),a&=~n}}function Gr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Yr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Pu(){var e=U.p;return e!==0?e:(e=window.event,e===void 0?32:Dm(e.type))}function vh(e,t){var a=U.p;try{return U.p=e,t()}finally{U.p=a}}var sa=Math.random().toString(36).slice(2),We="__reactFiber$"+sa,tt="__reactProps$"+sa,nl="__reactContainer$"+sa,Vr="__reactEvents$"+sa,gh="__reactListeners$"+sa,yh="__reactHandles$"+sa,$u="__reactResources$"+sa,Il="__reactMarker$"+sa;function Xr(e){delete e[We],delete e[tt],delete e[Vr],delete e[gh],delete e[yh]}function il(e){var t=e[We];if(t)return t;for(var a=e.parentNode;a;){if(t=a[nl]||a[We]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=pm(e);e!==null;){if(a=e[We])return a;e=pm(e)}return t}e=a,a=e.parentNode}return null}function rl(e){if(e=e[We]||e[nl]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function en(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function ol(e){var t=e[$u];return t||(t=e[$u]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Xe(e){e[Il]=!0}var Wu=new Set,Fu={};function Ba(e,t){cl(e,t),cl(e+"Capture",t)}function cl(e,t){for(Fu[e]=t,e=0;e<t.length;e++)Wu.add(t[e])}var bh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Iu={},es={};function xh(e){return Br.call(es,e)?!0:Br.call(Iu,e)?!1:bh.test(e)?es[e]=!0:(Iu[e]=!0,!1)}function ui(e,t,a){if(xh(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function si(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function Xt(e,t,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+l)}}var Qr,ts;function ul(e){if(Qr===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Qr=t&&t[1]||"",ts=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Qr+e+ts}var Zr=!1;function Kr(e,t){if(!e||Zr)return"";Zr=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var H=function(){throw Error()};if(Object.defineProperty(H.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(H,[])}catch(O){var C=O}Reflect.construct(e,[],H)}else{try{H.call()}catch(O){C=O}e.call(H.prototype)}}else{try{throw Error()}catch(O){C=O}(H=e())&&typeof H.catch=="function"&&H.catch(function(){})}}catch(O){if(O&&C&&typeof O.stack=="string")return[O.stack,C.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),s=i[0],p=i[1];if(s&&p){var S=s.split(`
`),D=p.split(`
`);for(n=l=0;l<S.length&&!S[l].includes("DetermineComponentFrameRoot");)l++;for(;n<D.length&&!D[n].includes("DetermineComponentFrameRoot");)n++;if(l===S.length||n===D.length)for(l=S.length-1,n=D.length-1;1<=l&&0<=n&&S[l]!==D[n];)n--;for(;1<=l&&0<=n;l--,n--)if(S[l]!==D[n]){if(l!==1||n!==1)do if(l--,n--,0>n||S[l]!==D[n]){var N=`
`+S[l].replace(" at new "," at ");return e.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",e.displayName)),N}while(1<=l&&0<=n);break}}}finally{Zr=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?ul(a):""}function Sh(e){switch(e.tag){case 26:case 27:case 5:return ul(e.type);case 16:return ul("Lazy");case 13:return ul("Suspense");case 19:return ul("SuspenseList");case 0:case 15:return Kr(e.type,!1);case 11:return Kr(e.type.render,!1);case 1:return Kr(e.type,!0);case 31:return ul("Activity");default:return""}}function as(e){try{var t="";do t+=Sh(e),e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}function yt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ls(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Eh(e){var t=ls(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),l=""+e[t];if(!e.hasOwnProperty(t)&&typeof a!="undefined"&&typeof a.get=="function"&&typeof a.set=="function"){var n=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(s){l=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(s){l=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function fi(e){e._valueTracker||(e._valueTracker=Eh(e))}function ns(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return e&&(l=ls(e)?e.checked?"true":"false":e.value),e=l,e!==a?(t.setValue(e),!0):!1}function di(e){if(e=e||(typeof document!="undefined"?document:void 0),typeof e=="undefined")return null;try{return e.activeElement||e.body}catch(t){return e.body}}var wh=/[\n"\\]/g;function bt(e){return e.replace(wh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Jr(e,t,a,l,n,i,s,p){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+yt(t)):e.value!==""+yt(t)&&(e.value=""+yt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?Pr(e,s,yt(t)):a!=null?Pr(e,s,yt(a)):l!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?e.name=""+yt(p):e.removeAttribute("name")}function is(e,t,a,l,n,i,s,p){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null))return;a=a!=null?""+yt(a):"",t=t!=null?""+yt(t):a,p||t===e.value||(e.value=t),e.defaultValue=t}l=l!=null?l:n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=p?e.checked:!!l,e.defaultChecked=!!l,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s)}function Pr(e,t,a){t==="number"&&di(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function sl(e,t,a,l){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&l&&(e[a].defaultSelected=!0)}else{for(a=""+yt(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function rs(e,t,a){if(t!=null&&(t=""+yt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+yt(a):""}function os(e,t,a,l){if(t==null){if(l!=null){if(a!=null)throw Error(u(92));if(Me(l)){if(1<l.length)throw Error(u(93));l=l[0]}a=l}a==null&&(a=""),t=a}a=yt(t),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l)}function fl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Th=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function cs(e,t,a){var l=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,a):typeof a!="number"||a===0||Th.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function us(e,t,a){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var n in t)l=t[n],t.hasOwnProperty(n)&&a[n]!==l&&cs(e,n,l)}else for(var i in t)t.hasOwnProperty(i)&&cs(e,i,t[i])}function $r(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var jh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ah=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function mi(e){return Ah.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Wr=null;function Fr(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var dl=null,ml=null;function ss(e){var t=rl(e);if(t&&(e=t.stateNode)){var a=e[tt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Jr(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+bt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==e&&l.form===e.form){var n=l[tt]||null;if(!n)throw Error(u(90));Jr(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)l=a[t],l.form===e.form&&ns(l)}break e;case"textarea":rs(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&sl(e,!!a.multiple,t,!1)}}}var Ir=!1;function fs(e,t,a){if(Ir)return e(t,a);Ir=!0;try{var l=e(t);return l}finally{if(Ir=!1,(dl!==null||ml!==null)&&(Fi(),dl&&(t=dl,e=ml,ml=dl=null,ss(t),e)))for(t=0;t<e.length;t++)ss(e[t])}}function tn(e,t){var a=e.stateNode;if(a===null)return null;var l=a[tt]||null;if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(u(231,t,typeof a));return a}var Qt=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),eo=!1;if(Qt)try{var an={};Object.defineProperty(an,"passive",{get:function(){eo=!0}}),window.addEventListener("test",an,an),window.removeEventListener("test",an,an)}catch(e){eo=!1}var fa=null,to=null,pi=null;function ds(){if(pi)return pi;var e,t=to,a=t.length,l,n="value"in fa?fa.value:fa.textContent,i=n.length;for(e=0;e<a&&t[e]===n[e];e++);var s=a-e;for(l=1;l<=s&&t[a-l]===n[i-l];l++);return pi=n.slice(e,1<l?1-l:void 0)}function hi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function vi(){return!0}function ms(){return!1}function at(e){function t(a,l,n,i,s){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var p in e)e.hasOwnProperty(p)&&(a=e[p],this[p]=a?a(i):i[p]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?vi:ms,this.isPropagationStopped=ms,this}return y(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=vi)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=vi)},persist:function(){},isPersistent:vi}),t}var Ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gi=at(Ua),ln=y({},Ua,{view:0,detail:0}),Mh=at(ln),ao,lo,nn,yi=y({},ln,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:io,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==nn&&(nn&&e.type==="mousemove"?(ao=e.screenX-nn.screenX,lo=e.screenY-nn.screenY):lo=ao=0,nn=e),ao)},movementY:function(e){return"movementY"in e?e.movementY:lo}}),ps=at(yi),Rh=y({},yi,{dataTransfer:0}),Dh=at(Rh),Ch=y({},ln,{relatedTarget:0}),no=at(Ch),Oh=y({},Ua,{animationName:0,elapsedTime:0,pseudoElement:0}),_h=at(Oh),zh=y({},Ua,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Nh=at(zh),Lh=y({},Ua,{data:0}),hs=at(Lh),Hh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Bh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Uh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Uh[e])?!!t[e]:!1}function io(){return kh}var qh=y({},ln,{key:function(e){if(e.key){var t=Hh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=hi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Bh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:io,charCode:function(e){return e.type==="keypress"?hi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?hi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Gh=at(qh),Yh=y({},yi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),vs=at(Yh),Vh=y({},ln,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:io}),Xh=at(Vh),Qh=y({},Ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zh=at(Qh),Kh=y({},yi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Jh=at(Kh),Ph=y({},Ua,{newState:0,oldState:0}),$h=at(Ph),Wh=[9,13,27,32],ro=Qt&&"CompositionEvent"in window,rn=null;Qt&&"documentMode"in document&&(rn=document.documentMode);var Fh=Qt&&"TextEvent"in window&&!rn,gs=Qt&&(!ro||rn&&8<rn&&11>=rn),ys=" ",bs=!1;function xs(e,t){switch(e){case"keyup":return Wh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ss(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var pl=!1;function Ih(e,t){switch(e){case"compositionend":return Ss(t);case"keypress":return t.which!==32?null:(bs=!0,ys);case"textInput":return e=t.data,e===ys&&bs?null:e;default:return null}}function ev(e,t){if(pl)return e==="compositionend"||!ro&&xs(e,t)?(e=ds(),pi=to=fa=null,pl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return gs&&t.locale!=="ko"?null:t.data;default:return null}}var tv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Es(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!tv[e.type]:t==="textarea"}function ws(e,t,a,l){dl?ml?ml.push(l):ml=[l]:dl=l,t=nr(t,"onChange"),0<t.length&&(a=new gi("onChange","change",null,a,l),e.push({event:a,listeners:t}))}var on=null,cn=null;function av(e){nm(e,0)}function bi(e){var t=en(e);if(ns(t))return e}function Ts(e,t){if(e==="change")return t}var js=!1;if(Qt){var oo;if(Qt){var co="oninput"in document;if(!co){var As=document.createElement("div");As.setAttribute("oninput","return;"),co=typeof As.oninput=="function"}oo=co}else oo=!1;js=oo&&(!document.documentMode||9<document.documentMode)}function Ms(){on&&(on.detachEvent("onpropertychange",Rs),cn=on=null)}function Rs(e){if(e.propertyName==="value"&&bi(cn)){var t=[];ws(t,cn,e,Fr(e)),fs(av,t)}}function lv(e,t,a){e==="focusin"?(Ms(),on=t,cn=a,on.attachEvent("onpropertychange",Rs)):e==="focusout"&&Ms()}function nv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return bi(cn)}function iv(e,t){if(e==="click")return bi(t)}function rv(e,t){if(e==="input"||e==="change")return bi(t)}function ov(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ut=typeof Object.is=="function"?Object.is:ov;function un(e,t){if(ut(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!Br.call(t,n)||!ut(e[n],t[n]))return!1}return!0}function Ds(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Cs(e,t){var a=Ds(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=t&&l>=t)return{node:a,offset:t-e};e=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Ds(a)}}function Os(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Os(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function _s(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=di(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch(l){a=!1}if(a)e=t.contentWindow;else break;t=di(e.document)}return t}function uo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var cv=Qt&&"documentMode"in document&&11>=document.documentMode,hl=null,so=null,sn=null,fo=!1;function zs(e,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;fo||hl==null||hl!==di(l)||(l=hl,"selectionStart"in l&&uo(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),sn&&un(sn,l)||(sn=l,l=nr(so,"onSelect"),0<l.length&&(t=new gi("onSelect","select",null,t,a),e.push({event:t,listeners:l}),t.target=hl)))}function ka(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var vl={animationend:ka("Animation","AnimationEnd"),animationiteration:ka("Animation","AnimationIteration"),animationstart:ka("Animation","AnimationStart"),transitionrun:ka("Transition","TransitionRun"),transitionstart:ka("Transition","TransitionStart"),transitioncancel:ka("Transition","TransitionCancel"),transitionend:ka("Transition","TransitionEnd")},mo={},Ns={};Qt&&(Ns=document.createElement("div").style,"AnimationEvent"in window||(delete vl.animationend.animation,delete vl.animationiteration.animation,delete vl.animationstart.animation),"TransitionEvent"in window||delete vl.transitionend.transition);function qa(e){if(mo[e])return mo[e];if(!vl[e])return e;var t=vl[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Ns)return mo[e]=t[a];return e}var Ls=qa("animationend"),Hs=qa("animationiteration"),Bs=qa("animationstart"),uv=qa("transitionrun"),sv=qa("transitionstart"),fv=qa("transitioncancel"),Us=qa("transitionend"),ks=new Map,po="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");po.push("scrollEnd");function Dt(e,t){ks.set(e,t),Ba(t,[e])}var qs=new WeakMap;function xt(e,t){if(typeof e=="object"&&e!==null){var a=qs.get(e);return a!==void 0?a:(t={value:e,source:t,stack:as(t)},qs.set(e,t),t)}return{value:e,source:t,stack:as(t)}}var St=[],gl=0,ho=0;function xi(){for(var e=gl,t=ho=gl=0;t<e;){var a=St[t];St[t++]=null;var l=St[t];St[t++]=null;var n=St[t];St[t++]=null;var i=St[t];if(St[t++]=null,l!==null&&n!==null){var s=l.pending;s===null?n.next=n:(n.next=s.next,s.next=n),l.pending=n}i!==0&&Gs(a,n,i)}}function Si(e,t,a,l){St[gl++]=e,St[gl++]=t,St[gl++]=a,St[gl++]=l,ho|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function vo(e,t,a,l){return Si(e,t,a,l),Ei(e)}function yl(e,t){return Si(e,null,null,t),Ei(e)}function Gs(e,t,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var n=!1,i=e.return;i!==null;)i.childLanes|=a,l=i.alternate,l!==null&&(l.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&t!==null&&(n=31-ct(a),e=i.hiddenUpdates,l=e[n],l===null?e[n]=[t]:l.push(t),t.lane=a|536870912),i):null}function Ei(e){if(50<Ln)throw Ln=0,Ec=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var bl={};function dv(e,t,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function st(e,t,a,l){return new dv(e,t,a,l)}function go(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Zt(e,t){var a=e.alternate;return a===null?(a=st(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Ys(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function wi(e,t,a,l,n,i){var s=0;if(l=e,typeof e=="function")go(e)&&(s=1);else if(typeof e=="string")s=pg(e,a,K.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case oe:return e=st(31,a,t,n),e.elementType=oe,e.lanes=i,e;case k:return Ga(a.children,n,i,t);case Q:s=8,n|=24;break;case Y:return e=st(12,a,t,n|2),e.elementType=Y,e.lanes=i,e;case Z:return e=st(13,a,t,n),e.elementType=Z,e.lanes=i,e;case ve:return e=st(19,a,t,n),e.elementType=ve,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case q:case P:s=10;break e;case F:s=9;break e;case le:s=11;break e;case ie:s=14;break e;case I:s=16,l=null;break e}s=29,a=Error(u(130,e===null?"null":typeof e,"")),l=null}return t=st(s,a,t,n),t.elementType=e,t.type=l,t.lanes=i,t}function Ga(e,t,a,l){return e=st(7,e,l,t),e.lanes=a,e}function yo(e,t,a){return e=st(6,e,null,t),e.lanes=a,e}function bo(e,t,a){return t=st(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var xl=[],Sl=0,Ti=null,ji=0,Et=[],wt=0,Ya=null,Kt=1,Jt="";function Va(e,t){xl[Sl++]=ji,xl[Sl++]=Ti,Ti=e,ji=t}function Vs(e,t,a){Et[wt++]=Kt,Et[wt++]=Jt,Et[wt++]=Ya,Ya=e;var l=Kt;e=Jt;var n=32-ct(l)-1;l&=~(1<<n),a+=1;var i=32-ct(t)+n;if(30<i){var s=n-n%5;i=(l&(1<<s)-1).toString(32),l>>=s,n-=s,Kt=1<<32-ct(t)+n|a<<n|l,Jt=i+e}else Kt=1<<i|a<<n|l,Jt=e}function xo(e){e.return!==null&&(Va(e,1),Vs(e,1,0))}function So(e){for(;e===Ti;)Ti=xl[--Sl],xl[Sl]=null,ji=xl[--Sl],xl[Sl]=null;for(;e===Ya;)Ya=Et[--wt],Et[wt]=null,Jt=Et[--wt],Et[wt]=null,Kt=Et[--wt],Et[wt]=null}var et=null,Ne=null,ge=!1,Xa=null,kt=!1,Eo=Error(u(519));function Qa(e){var t=Error(u(418,""));throw mn(xt(t,e)),Eo}function Xs(e){var t=e.stateNode,a=e.type,l=e.memoizedProps;switch(t[We]=e,t[tt]=l,a){case"dialog":fe("cancel",t),fe("close",t);break;case"iframe":case"object":case"embed":fe("load",t);break;case"video":case"audio":for(a=0;a<Bn.length;a++)fe(Bn[a],t);break;case"source":fe("error",t);break;case"img":case"image":case"link":fe("error",t),fe("load",t);break;case"details":fe("toggle",t);break;case"input":fe("invalid",t),is(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0),fi(t);break;case"select":fe("invalid",t);break;case"textarea":fe("invalid",t),os(t,l.value,l.defaultValue,l.children),fi(t)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||l.suppressHydrationWarning===!0||cm(t.textContent,a)?(l.popover!=null&&(fe("beforetoggle",t),fe("toggle",t)),l.onScroll!=null&&fe("scroll",t),l.onScrollEnd!=null&&fe("scrollend",t),l.onClick!=null&&(t.onclick=ir),t=!0):t=!1,t||Qa(e)}function Qs(e){for(et=e.return;et;)switch(et.tag){case 5:case 13:kt=!1;return;case 27:case 3:kt=!0;return;default:et=et.return}}function fn(e){if(e!==et)return!1;if(!ge)return Qs(e),ge=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Uc(e.type,e.memoizedProps)),a=!a),a&&Ne&&Qa(e),Qs(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(a=e.data,a==="/$"){if(t===0){Ne=Ot(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++;e=e.nextSibling}Ne=null}}else t===27?(t=Ne,Ma(e.type)?(e=Yc,Yc=null,Ne=e):Ne=t):Ne=et?Ot(e.stateNode.nextSibling):null;return!0}function dn(){Ne=et=null,ge=!1}function Zs(){var e=Xa;return e!==null&&(it===null?it=e:it.push.apply(it,e),Xa=null),e}function mn(e){Xa===null?Xa=[e]:Xa.push(e)}var wo=z(null),Za=null,Pt=null;function da(e,t,a){V(wo,t._currentValue),t._currentValue=a}function $t(e){e._currentValue=wo.current,G(wo)}function To(e,t,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===a)break;e=e.return}}function jo(e,t,a,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var s=n.child;i=i.firstContext;e:for(;i!==null;){var p=i;i=n;for(var S=0;S<t.length;S++)if(p.context===t[S]){i.lanes|=a,p=i.alternate,p!==null&&(p.lanes|=a),To(i.return,a,e),l||(s=null);break e}i=p.next}}else if(n.tag===18){if(s=n.return,s===null)throw Error(u(341));s.lanes|=a,i=s.alternate,i!==null&&(i.lanes|=a),To(s,a,e),s=null}else s=n.child;if(s!==null)s.return=n;else for(s=n;s!==null;){if(s===e){s=null;break}if(n=s.sibling,n!==null){n.return=s.return,s=n;break}s=s.return}n=s}}function pn(e,t,a,l){e=null;for(var n=t,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var s=n.alternate;if(s===null)throw Error(u(387));if(s=s.memoizedProps,s!==null){var p=n.type;ut(n.pendingProps.value,s.value)||(e!==null?e.push(p):e=[p])}}else if(n===rt.current){if(s=n.alternate,s===null)throw Error(u(387));s.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(Vn):e=[Vn])}n=n.return}e!==null&&jo(t,e,a,l),t.flags|=262144}function Ai(e){for(e=e.firstContext;e!==null;){if(!ut(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ka(e){Za=e,Pt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Fe(e){return Ks(Za,e)}function Mi(e,t){return Za===null&&Ka(e),Ks(e,t)}function Ks(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Pt===null){if(e===null)throw Error(u(308));Pt=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Pt=Pt.next=t;return a}var mv=typeof AbortController!="undefined"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},pv=r.unstable_scheduleCallback,hv=r.unstable_NormalPriority,Ye={$$typeof:P,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ao(){return{controller:new mv,data:new Map,refCount:0}}function hn(e){e.refCount--,e.refCount===0&&pv(hv,function(){e.controller.abort()})}var vn=null,Mo=0,El=0,wl=null;function vv(e,t){if(vn===null){var a=vn=[];Mo=0,El=Dc(),wl={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Mo++,t.then(Js,Js),t}function Js(){if(--Mo===0&&vn!==null){wl!==null&&(wl.status="fulfilled");var e=vn;vn=null,El=0,wl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function gv(e,t){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var Ps=R.S;R.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&vv(e,t),Ps!==null&&Ps(e,t)};var Ja=z(null);function Ro(){var e=Ja.current;return e!==null?e:Re.pooledCache}function Ri(e,t){t===null?V(Ja,Ja.current):V(Ja,t.pool)}function $s(){var e=Ro();return e===null?null:{parent:Ye._currentValue,pool:e}}var gn=Error(u(460)),Ws=Error(u(474)),Di=Error(u(542)),Do={then:function(){}};function Fs(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ci(){}function Is(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Ci,Ci),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,tf(e),e;default:if(typeof t.status=="string")t.then(Ci,Ci);else{if(e=Re,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=l}},function(l){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,tf(e),e}throw yn=t,gn}}var yn=null;function ef(){if(yn===null)throw Error(u(459));var e=yn;return yn=null,e}function tf(e){if(e===gn||e===Di)throw Error(u(483))}var ma=!1;function Co(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Oo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function pa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ha(e,t,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(ye&2)!==0){var n=l.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),l.pending=t,t=Ei(e),Gs(e,null,a),t}return Si(e,l,t,a),Ei(e)}function bn(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,Ju(e,a)}}function _o(e,t){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?n=i=s:i=i.next=s,a=a.next}while(a!==null);i===null?n=i=t:i=i.next=t}else n=i=t;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var zo=!1;function xn(){if(zo){var e=wl;if(e!==null)throw e}}function Sn(e,t,a,l){zo=!1;var n=e.updateQueue;ma=!1;var i=n.firstBaseUpdate,s=n.lastBaseUpdate,p=n.shared.pending;if(p!==null){n.shared.pending=null;var S=p,D=S.next;S.next=null,s===null?i=D:s.next=D,s=S;var N=e.alternate;N!==null&&(N=N.updateQueue,p=N.lastBaseUpdate,p!==s&&(p===null?N.firstBaseUpdate=D:p.next=D,N.lastBaseUpdate=S))}if(i!==null){var H=n.baseState;s=0,N=D=S=null,p=i;do{var C=p.lane&-536870913,O=C!==p.lane;if(O?(me&C)===C:(l&C)===C){C!==0&&C===El&&(zo=!0),N!==null&&(N=N.next={lane:0,tag:p.tag,payload:p.payload,callback:null,next:null});e:{var ae=e,ee=p;C=t;var Ee=a;switch(ee.tag){case 1:if(ae=ee.payload,typeof ae=="function"){H=ae.call(Ee,H,C);break e}H=ae;break e;case 3:ae.flags=ae.flags&-65537|128;case 0:if(ae=ee.payload,C=typeof ae=="function"?ae.call(Ee,H,C):ae,C==null)break e;H=y({},H,C);break e;case 2:ma=!0}}C=p.callback,C!==null&&(e.flags|=64,O&&(e.flags|=8192),O=n.callbacks,O===null?n.callbacks=[C]:O.push(C))}else O={lane:C,tag:p.tag,payload:p.payload,callback:p.callback,next:null},N===null?(D=N=O,S=H):N=N.next=O,s|=C;if(p=p.next,p===null){if(p=n.shared.pending,p===null)break;O=p,p=O.next,O.next=null,n.lastBaseUpdate=O,n.shared.pending=null}}while(!0);N===null&&(S=H),n.baseState=S,n.firstBaseUpdate=D,n.lastBaseUpdate=N,i===null&&(n.shared.lanes=0),wa|=s,e.lanes=s,e.memoizedState=H}}function af(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function lf(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)af(a[e],t)}var Tl=z(null),Oi=z(0);function nf(e,t){e=la,V(Oi,e),V(Tl,t),la=e|t.baseLanes}function No(){V(Oi,la),V(Tl,Tl.current)}function Lo(){la=Oi.current,G(Tl),G(Oi)}var va=0,ce=null,xe=null,ke=null,_i=!1,jl=!1,Pa=!1,zi=0,En=0,Al=null,yv=0;function Be(){throw Error(u(321))}function Ho(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!ut(e[a],t[a]))return!1;return!0}function Bo(e,t,a,l,n,i){return va=i,ce=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,R.H=e===null||e.memoizedState===null?Yf:Vf,Pa=!1,i=a(l,n),Pa=!1,jl&&(i=of(t,a,l,n)),rf(e),i}function rf(e){R.H=ki;var t=xe!==null&&xe.next!==null;if(va=0,ke=xe=ce=null,_i=!1,En=0,Al=null,t)throw Error(u(300));e===null||Qe||(e=e.dependencies,e!==null&&Ai(e)&&(Qe=!0))}function of(e,t,a,l){ce=e;var n=0;do{if(jl&&(Al=null),En=0,jl=!1,25<=n)throw Error(u(301));if(n+=1,ke=xe=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}R.H=jv,i=t(a,l)}while(jl);return i}function bv(){var e=R.H,t=e.useState()[0];return t=typeof t.then=="function"?wn(t):t,e=e.useState()[0],(xe!==null?xe.memoizedState:null)!==e&&(ce.flags|=1024),t}function Uo(){var e=zi!==0;return zi=0,e}function ko(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function qo(e){if(_i){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}_i=!1}va=0,ke=xe=ce=null,jl=!1,En=zi=0,Al=null}function lt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ke===null?ce.memoizedState=ke=e:ke=ke.next=e,ke}function qe(){if(xe===null){var e=ce.alternate;e=e!==null?e.memoizedState:null}else e=xe.next;var t=ke===null?ce.memoizedState:ke.next;if(t!==null)ke=t,xe=e;else{if(e===null)throw ce.alternate===null?Error(u(467)):Error(u(310));xe=e,e={memoizedState:xe.memoizedState,baseState:xe.baseState,baseQueue:xe.baseQueue,queue:xe.queue,next:null},ke===null?ce.memoizedState=ke=e:ke=ke.next=e}return ke}function Go(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function wn(e){var t=En;return En+=1,Al===null&&(Al=[]),e=Is(Al,e,t),t=ce,(ke===null?t.memoizedState:ke.next)===null&&(t=t.alternate,R.H=t===null||t.memoizedState===null?Yf:Vf),e}function Ni(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return wn(e);if(e.$$typeof===P)return Fe(e)}throw Error(u(438,String(e)))}function Yo(e){var t=null,a=ce.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var l=ce.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Go(),ce.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),l=0;l<e;l++)a[l]=je;return t.index++,a}function Wt(e,t){return typeof t=="function"?t(e):t}function Li(e){var t=qe();return Vo(t,xe,e)}function Vo(e,t,a){var l=e.queue;if(l===null)throw Error(u(311));l.lastRenderedReducer=a;var n=e.baseQueue,i=l.pending;if(i!==null){if(n!==null){var s=n.next;n.next=i.next,i.next=s}t.baseQueue=n=i,l.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{t=n.next;var p=s=null,S=null,D=t,N=!1;do{var H=D.lane&-536870913;if(H!==D.lane?(me&H)===H:(va&H)===H){var C=D.revertLane;if(C===0)S!==null&&(S=S.next={lane:0,revertLane:0,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null}),H===El&&(N=!0);else if((va&C)===C){D=D.next,C===El&&(N=!0);continue}else H={lane:0,revertLane:D.revertLane,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null},S===null?(p=S=H,s=i):S=S.next=H,ce.lanes|=C,wa|=C;H=D.action,Pa&&a(i,H),i=D.hasEagerState?D.eagerState:a(i,H)}else C={lane:H,revertLane:D.revertLane,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null},S===null?(p=S=C,s=i):S=S.next=C,ce.lanes|=H,wa|=H;D=D.next}while(D!==null&&D!==t);if(S===null?s=i:S.next=p,!ut(i,e.memoizedState)&&(Qe=!0,N&&(a=wl,a!==null)))throw a;e.memoizedState=i,e.baseState=s,e.baseQueue=S,l.lastRenderedState=i}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Xo(e){var t=qe(),a=t.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=e;var l=a.dispatch,n=a.pending,i=t.memoizedState;if(n!==null){a.pending=null;var s=n=n.next;do i=e(i,s.action),s=s.next;while(s!==n);ut(i,t.memoizedState)||(Qe=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,l]}function cf(e,t,a){var l=ce,n=qe(),i=ge;if(i){if(a===void 0)throw Error(u(407));a=a()}else a=t();var s=!ut((xe||n).memoizedState,a);s&&(n.memoizedState=a,Qe=!0),n=n.queue;var p=ff.bind(null,l,n,e);if(Tn(2048,8,p,[e]),n.getSnapshot!==t||s||ke!==null&&ke.memoizedState.tag&1){if(l.flags|=2048,Ml(9,Hi(),sf.bind(null,l,n,a,t),null),Re===null)throw Error(u(349));i||(va&124)!==0||uf(l,t,a)}return a}function uf(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ce.updateQueue,t===null?(t=Go(),ce.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function sf(e,t,a,l){t.value=a,t.getSnapshot=l,df(t)&&mf(e)}function ff(e,t,a){return a(function(){df(t)&&mf(e)})}function df(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!ut(e,a)}catch(l){return!0}}function mf(e){var t=yl(e,2);t!==null&&ht(t,e,2)}function Qo(e){var t=lt();if(typeof e=="function"){var a=e;if(e=a(),Pa){ua(!0);try{a()}finally{ua(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wt,lastRenderedState:e},t}function pf(e,t,a,l){return e.baseState=a,Vo(e,xe,typeof l=="function"?l:Wt)}function xv(e,t,a,l,n){if(Ui(e))throw Error(u(485));if(e=t.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};R.T!==null?a(!0):i.isTransition=!1,l(i),a=t.pending,a===null?(i.next=t.pending=i,hf(t,i)):(i.next=a.next,t.pending=a.next=i)}}function hf(e,t){var a=t.action,l=t.payload,n=e.state;if(t.isTransition){var i=R.T,s={};R.T=s;try{var p=a(n,l),S=R.S;S!==null&&S(s,p),vf(e,t,p)}catch(D){Zo(e,t,D)}finally{R.T=i}}else try{i=a(n,l),vf(e,t,i)}catch(D){Zo(e,t,D)}}function vf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){gf(e,t,l)},function(l){return Zo(e,t,l)}):gf(e,t,a)}function gf(e,t,a){t.status="fulfilled",t.value=a,yf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,hf(e,a)))}function Zo(e,t,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=a,yf(t),t=t.next;while(t!==l)}e.action=null}function yf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function bf(e,t){return t}function xf(e,t){if(ge){var a=Re.formState;if(a!==null){e:{var l=ce;if(ge){if(Ne){t:{for(var n=Ne,i=kt;n.nodeType!==8;){if(!i){n=null;break t}if(n=Ot(n.nextSibling),n===null){n=null;break t}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){Ne=Ot(n.nextSibling),l=n.data==="F!";break e}}Qa(l)}l=!1}l&&(t=a[0])}}return a=lt(),a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bf,lastRenderedState:t},a.queue=l,a=kf.bind(null,ce,l),l.dispatch=a,l=Qo(!1),i=Wo.bind(null,ce,!1,l.queue),l=lt(),n={state:t,dispatch:null,action:e,pending:null},l.queue=n,a=xv.bind(null,ce,n,i,a),n.dispatch=a,l.memoizedState=e,[t,a,!1]}function Sf(e){var t=qe();return Ef(t,xe,e)}function Ef(e,t,a){if(t=Vo(e,t,bf)[0],e=Li(Wt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=wn(t)}catch(s){throw s===gn?Di:s}else l=t;t=qe();var n=t.queue,i=n.dispatch;return a!==t.memoizedState&&(ce.flags|=2048,Ml(9,Hi(),Sv.bind(null,n,a),null)),[l,i,e]}function Sv(e,t){e.action=t}function wf(e){var t=qe(),a=xe;if(a!==null)return Ef(t,a,e);qe(),t=t.memoizedState,a=qe();var l=a.queue.dispatch;return a.memoizedState=e,[t,l,!1]}function Ml(e,t,a,l){return e={tag:e,create:a,deps:l,inst:t,next:null},t=ce.updateQueue,t===null&&(t=Go(),ce.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,t.lastEffect=e),e}function Hi(){return{destroy:void 0,resource:void 0}}function Tf(){return qe().memoizedState}function Bi(e,t,a,l){var n=lt();l=l===void 0?null:l,ce.flags|=e,n.memoizedState=Ml(1|t,Hi(),a,l)}function Tn(e,t,a,l){var n=qe();l=l===void 0?null:l;var i=n.memoizedState.inst;xe!==null&&l!==null&&Ho(l,xe.memoizedState.deps)?n.memoizedState=Ml(t,i,a,l):(ce.flags|=e,n.memoizedState=Ml(1|t,i,a,l))}function jf(e,t){Bi(8390656,8,e,t)}function Af(e,t){Tn(2048,8,e,t)}function Mf(e,t){return Tn(4,2,e,t)}function Rf(e,t){return Tn(4,4,e,t)}function Df(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Cf(e,t,a){a=a!=null?a.concat([e]):null,Tn(4,4,Df.bind(null,t,e),a)}function Ko(){}function Of(e,t){var a=qe();t=t===void 0?null:t;var l=a.memoizedState;return t!==null&&Ho(t,l[1])?l[0]:(a.memoizedState=[e,t],e)}function _f(e,t){var a=qe();t=t===void 0?null:t;var l=a.memoizedState;if(t!==null&&Ho(t,l[1]))return l[0];if(l=e(),Pa){ua(!0);try{e()}finally{ua(!1)}}return a.memoizedState=[l,t],l}function Jo(e,t,a){return a===void 0||(va&1073741824)!==0?e.memoizedState=t:(e.memoizedState=a,e=Ld(),ce.lanes|=e,wa|=e,a)}function zf(e,t,a,l){return ut(a,t)?a:Tl.current!==null?(e=Jo(e,a,l),ut(e,t)||(Qe=!0),e):(va&42)===0?(Qe=!0,e.memoizedState=a):(e=Ld(),ce.lanes|=e,wa|=e,t)}function Nf(e,t,a,l,n){var i=U.p;U.p=i!==0&&8>i?i:8;var s=R.T,p={};R.T=p,Wo(e,!1,t,a);try{var S=n(),D=R.S;if(D!==null&&D(p,S),S!==null&&typeof S=="object"&&typeof S.then=="function"){var N=gv(S,l);jn(e,t,N,pt(e))}else jn(e,t,l,pt(e))}catch(H){jn(e,t,{then:function(){},status:"rejected",reason:H},pt())}finally{U.p=i,R.T=s}}function Ev(){}function Po(e,t,a,l){if(e.tag!==5)throw Error(u(476));var n=Lf(e).queue;Nf(e,n,t,_,a===null?Ev:function(){return Hf(e),a(l)})}function Lf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:_,baseState:_,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wt,lastRenderedState:_},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wt,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Hf(e){var t=Lf(e).next.queue;jn(e,t,{},pt())}function $o(){return Fe(Vn)}function Bf(){return qe().memoizedState}function Uf(){return qe().memoizedState}function wv(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=pt();e=pa(a);var l=ha(t,e,a);l!==null&&(ht(l,t,a),bn(l,t,a)),t={cache:Ao()},e.payload=t;return}t=t.return}}function Tv(e,t,a){var l=pt();a={lane:l,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null},Ui(e)?qf(t,a):(a=vo(e,t,a,l),a!==null&&(ht(a,e,l),Gf(a,t,l)))}function kf(e,t,a){var l=pt();jn(e,t,a,l)}function jn(e,t,a,l){var n={lane:l,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ui(e))qf(t,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,p=i(s,a);if(n.hasEagerState=!0,n.eagerState=p,ut(p,s))return Si(e,t,n,0),Re===null&&xi(),!1}catch(S){}finally{}if(a=vo(e,t,n,l),a!==null)return ht(a,e,l),Gf(a,t,l),!0}return!1}function Wo(e,t,a,l){if(l={lane:2,revertLane:Dc(),action:l,hasEagerState:!1,eagerState:null,next:null},Ui(e)){if(t)throw Error(u(479))}else t=vo(e,a,l,2),t!==null&&ht(t,e,2)}function Ui(e){var t=e.alternate;return e===ce||t!==null&&t===ce}function qf(e,t){jl=_i=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Gf(e,t,a){if((a&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,Ju(e,a)}}var ki={readContext:Fe,use:Ni,useCallback:Be,useContext:Be,useEffect:Be,useImperativeHandle:Be,useLayoutEffect:Be,useInsertionEffect:Be,useMemo:Be,useReducer:Be,useRef:Be,useState:Be,useDebugValue:Be,useDeferredValue:Be,useTransition:Be,useSyncExternalStore:Be,useId:Be,useHostTransitionStatus:Be,useFormState:Be,useActionState:Be,useOptimistic:Be,useMemoCache:Be,useCacheRefresh:Be},Yf={readContext:Fe,use:Ni,useCallback:function(e,t){return lt().memoizedState=[e,t===void 0?null:t],e},useContext:Fe,useEffect:jf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Bi(4194308,4,Df.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Bi(4194308,4,e,t)},useInsertionEffect:function(e,t){Bi(4,2,e,t)},useMemo:function(e,t){var a=lt();t=t===void 0?null:t;var l=e();if(Pa){ua(!0);try{e()}finally{ua(!1)}}return a.memoizedState=[l,t],l},useReducer:function(e,t,a){var l=lt();if(a!==void 0){var n=a(t);if(Pa){ua(!0);try{a(t)}finally{ua(!1)}}}else n=t;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=Tv.bind(null,ce,e),[l.memoizedState,e]},useRef:function(e){var t=lt();return e={current:e},t.memoizedState=e},useState:function(e){e=Qo(e);var t=e.queue,a=kf.bind(null,ce,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Ko,useDeferredValue:function(e,t){var a=lt();return Jo(a,e,t)},useTransition:function(){var e=Qo(!1);return e=Nf.bind(null,ce,e.queue,!0,!1),lt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var l=ce,n=lt();if(ge){if(a===void 0)throw Error(u(407));a=a()}else{if(a=t(),Re===null)throw Error(u(349));(me&124)!==0||uf(l,t,a)}n.memoizedState=a;var i={value:a,getSnapshot:t};return n.queue=i,jf(ff.bind(null,l,i,e),[e]),l.flags|=2048,Ml(9,Hi(),sf.bind(null,l,i,a,t),null),a},useId:function(){var e=lt(),t=Re.identifierPrefix;if(ge){var a=Jt,l=Kt;a=(l&~(1<<32-ct(l)-1)).toString(32)+a,t="«"+t+"R"+a,a=zi++,0<a&&(t+="H"+a.toString(32)),t+="»"}else a=yv++,t="«"+t+"r"+a.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:$o,useFormState:xf,useActionState:xf,useOptimistic:function(e){var t=lt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Wo.bind(null,ce,!0,a),a.dispatch=t,[e,t]},useMemoCache:Yo,useCacheRefresh:function(){return lt().memoizedState=wv.bind(null,ce)}},Vf={readContext:Fe,use:Ni,useCallback:Of,useContext:Fe,useEffect:Af,useImperativeHandle:Cf,useInsertionEffect:Mf,useLayoutEffect:Rf,useMemo:_f,useReducer:Li,useRef:Tf,useState:function(){return Li(Wt)},useDebugValue:Ko,useDeferredValue:function(e,t){var a=qe();return zf(a,xe.memoizedState,e,t)},useTransition:function(){var e=Li(Wt)[0],t=qe().memoizedState;return[typeof e=="boolean"?e:wn(e),t]},useSyncExternalStore:cf,useId:Bf,useHostTransitionStatus:$o,useFormState:Sf,useActionState:Sf,useOptimistic:function(e,t){var a=qe();return pf(a,xe,e,t)},useMemoCache:Yo,useCacheRefresh:Uf},jv={readContext:Fe,use:Ni,useCallback:Of,useContext:Fe,useEffect:Af,useImperativeHandle:Cf,useInsertionEffect:Mf,useLayoutEffect:Rf,useMemo:_f,useReducer:Xo,useRef:Tf,useState:function(){return Xo(Wt)},useDebugValue:Ko,useDeferredValue:function(e,t){var a=qe();return xe===null?Jo(a,e,t):zf(a,xe.memoizedState,e,t)},useTransition:function(){var e=Xo(Wt)[0],t=qe().memoizedState;return[typeof e=="boolean"?e:wn(e),t]},useSyncExternalStore:cf,useId:Bf,useHostTransitionStatus:$o,useFormState:wf,useActionState:wf,useOptimistic:function(e,t){var a=qe();return xe!==null?pf(a,xe,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Yo,useCacheRefresh:Uf},Rl=null,An=0;function qi(e){var t=An;return An+=1,Rl===null&&(Rl=[]),Is(Rl,e,t)}function Mn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Gi(e,t){throw t.$$typeof===T?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Xf(e){var t=e._init;return t(e._payload)}function Qf(e){function t(j,E){if(e){var A=j.deletions;A===null?(j.deletions=[E],j.flags|=16):A.push(E)}}function a(j,E){if(!e)return null;for(;E!==null;)t(j,E),E=E.sibling;return null}function l(j){for(var E=new Map;j!==null;)j.key!==null?E.set(j.key,j):E.set(j.index,j),j=j.sibling;return E}function n(j,E){return j=Zt(j,E),j.index=0,j.sibling=null,j}function i(j,E,A){return j.index=A,e?(A=j.alternate,A!==null?(A=A.index,A<E?(j.flags|=67108866,E):A):(j.flags|=67108866,E)):(j.flags|=1048576,E)}function s(j){return e&&j.alternate===null&&(j.flags|=67108866),j}function p(j,E,A,L){return E===null||E.tag!==6?(E=yo(A,j.mode,L),E.return=j,E):(E=n(E,A),E.return=j,E)}function S(j,E,A,L){var J=A.type;return J===k?N(j,E,A.props.children,L,A.key):E!==null&&(E.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===I&&Xf(J)===E.type)?(E=n(E,A.props),Mn(E,A),E.return=j,E):(E=wi(A.type,A.key,A.props,null,j.mode,L),Mn(E,A),E.return=j,E)}function D(j,E,A,L){return E===null||E.tag!==4||E.stateNode.containerInfo!==A.containerInfo||E.stateNode.implementation!==A.implementation?(E=bo(A,j.mode,L),E.return=j,E):(E=n(E,A.children||[]),E.return=j,E)}function N(j,E,A,L,J){return E===null||E.tag!==7?(E=Ga(A,j.mode,L,J),E.return=j,E):(E=n(E,A),E.return=j,E)}function H(j,E,A){if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return E=yo(""+E,j.mode,A),E.return=j,E;if(typeof E=="object"&&E!==null){switch(E.$$typeof){case M:return A=wi(E.type,E.key,E.props,null,j.mode,A),Mn(A,E),A.return=j,A;case B:return E=bo(E,j.mode,A),E.return=j,E;case I:var L=E._init;return E=L(E._payload),H(j,E,A)}if(Me(E)||Ae(E))return E=Ga(E,j.mode,A,null),E.return=j,E;if(typeof E.then=="function")return H(j,qi(E),A);if(E.$$typeof===P)return H(j,Mi(j,E),A);Gi(j,E)}return null}function C(j,E,A,L){var J=E!==null?E.key:null;if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return J!==null?null:p(j,E,""+A,L);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case M:return A.key===J?S(j,E,A,L):null;case B:return A.key===J?D(j,E,A,L):null;case I:return J=A._init,A=J(A._payload),C(j,E,A,L)}if(Me(A)||Ae(A))return J!==null?null:N(j,E,A,L,null);if(typeof A.then=="function")return C(j,E,qi(A),L);if(A.$$typeof===P)return C(j,E,Mi(j,A),L);Gi(j,A)}return null}function O(j,E,A,L,J){if(typeof L=="string"&&L!==""||typeof L=="number"||typeof L=="bigint")return j=j.get(A)||null,p(E,j,""+L,J);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case M:return j=j.get(L.key===null?A:L.key)||null,S(E,j,L,J);case B:return j=j.get(L.key===null?A:L.key)||null,D(E,j,L,J);case I:var ue=L._init;return L=ue(L._payload),O(j,E,A,L,J)}if(Me(L)||Ae(L))return j=j.get(A)||null,N(E,j,L,J,null);if(typeof L.then=="function")return O(j,E,A,qi(L),J);if(L.$$typeof===P)return O(j,E,A,Mi(E,L),J);Gi(E,L)}return null}function ae(j,E,A,L){for(var J=null,ue=null,$=E,te=E=0,Ke=null;$!==null&&te<A.length;te++){$.index>te?(Ke=$,$=null):Ke=$.sibling;var he=C(j,$,A[te],L);if(he===null){$===null&&($=Ke);break}e&&$&&he.alternate===null&&t(j,$),E=i(he,E,te),ue===null?J=he:ue.sibling=he,ue=he,$=Ke}if(te===A.length)return a(j,$),ge&&Va(j,te),J;if($===null){for(;te<A.length;te++)$=H(j,A[te],L),$!==null&&(E=i($,E,te),ue===null?J=$:ue.sibling=$,ue=$);return ge&&Va(j,te),J}for($=l($);te<A.length;te++)Ke=O($,j,te,A[te],L),Ke!==null&&(e&&Ke.alternate!==null&&$.delete(Ke.key===null?te:Ke.key),E=i(Ke,E,te),ue===null?J=Ke:ue.sibling=Ke,ue=Ke);return e&&$.forEach(function(_a){return t(j,_a)}),ge&&Va(j,te),J}function ee(j,E,A,L){if(A==null)throw Error(u(151));for(var J=null,ue=null,$=E,te=E=0,Ke=null,he=A.next();$!==null&&!he.done;te++,he=A.next()){$.index>te?(Ke=$,$=null):Ke=$.sibling;var _a=C(j,$,he.value,L);if(_a===null){$===null&&($=Ke);break}e&&$&&_a.alternate===null&&t(j,$),E=i(_a,E,te),ue===null?J=_a:ue.sibling=_a,ue=_a,$=Ke}if(he.done)return a(j,$),ge&&Va(j,te),J;if($===null){for(;!he.done;te++,he=A.next())he=H(j,he.value,L),he!==null&&(E=i(he,E,te),ue===null?J=he:ue.sibling=he,ue=he);return ge&&Va(j,te),J}for($=l($);!he.done;te++,he=A.next())he=O($,j,te,he.value,L),he!==null&&(e&&he.alternate!==null&&$.delete(he.key===null?te:he.key),E=i(he,E,te),ue===null?J=he:ue.sibling=he,ue=he);return e&&$.forEach(function(Ag){return t(j,Ag)}),ge&&Va(j,te),J}function Ee(j,E,A,L){if(typeof A=="object"&&A!==null&&A.type===k&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case M:e:{for(var J=A.key;E!==null;){if(E.key===J){if(J=A.type,J===k){if(E.tag===7){a(j,E.sibling),L=n(E,A.props.children),L.return=j,j=L;break e}}else if(E.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===I&&Xf(J)===E.type){a(j,E.sibling),L=n(E,A.props),Mn(L,A),L.return=j,j=L;break e}a(j,E);break}else t(j,E);E=E.sibling}A.type===k?(L=Ga(A.props.children,j.mode,L,A.key),L.return=j,j=L):(L=wi(A.type,A.key,A.props,null,j.mode,L),Mn(L,A),L.return=j,j=L)}return s(j);case B:e:{for(J=A.key;E!==null;){if(E.key===J)if(E.tag===4&&E.stateNode.containerInfo===A.containerInfo&&E.stateNode.implementation===A.implementation){a(j,E.sibling),L=n(E,A.children||[]),L.return=j,j=L;break e}else{a(j,E);break}else t(j,E);E=E.sibling}L=bo(A,j.mode,L),L.return=j,j=L}return s(j);case I:return J=A._init,A=J(A._payload),Ee(j,E,A,L)}if(Me(A))return ae(j,E,A,L);if(Ae(A)){if(J=Ae(A),typeof J!="function")throw Error(u(150));return A=J.call(A),ee(j,E,A,L)}if(typeof A.then=="function")return Ee(j,E,qi(A),L);if(A.$$typeof===P)return Ee(j,E,Mi(j,A),L);Gi(j,A)}return typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint"?(A=""+A,E!==null&&E.tag===6?(a(j,E.sibling),L=n(E,A),L.return=j,j=L):(a(j,E),L=yo(A,j.mode,L),L.return=j,j=L),s(j)):a(j,E)}return function(j,E,A,L){try{An=0;var J=Ee(j,E,A,L);return Rl=null,J}catch($){if($===gn||$===Di)throw $;var ue=st(29,$,null,j.mode);return ue.lanes=L,ue.return=j,ue}finally{}}}var Dl=Qf(!0),Zf=Qf(!1),Tt=z(null),qt=null;function ga(e){var t=e.alternate;V(Ve,Ve.current&1),V(Tt,e),qt===null&&(t===null||Tl.current!==null||t.memoizedState!==null)&&(qt=e)}function Kf(e){if(e.tag===22){if(V(Ve,Ve.current),V(Tt,e),qt===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(qt=e)}}else ya()}function ya(){V(Ve,Ve.current),V(Tt,Tt.current)}function Ft(e){G(Tt),qt===e&&(qt=null),G(Ve)}var Ve=z(0);function Yi(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||Gc(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function Fo(e,t,a,l){t=e.memoizedState,a=a(l,t),a=a==null?t:y({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Io={enqueueSetState:function(e,t,a){e=e._reactInternals;var l=pt(),n=pa(l);n.payload=t,a!=null&&(n.callback=a),t=ha(e,n,l),t!==null&&(ht(t,e,l),bn(t,e,l))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var l=pt(),n=pa(l);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=ha(e,n,l),t!==null&&(ht(t,e,l),bn(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=pt(),l=pa(a);l.tag=2,t!=null&&(l.callback=t),t=ha(e,l,a),t!==null&&(ht(t,e,a),bn(t,e,a))}};function Jf(e,t,a,l,n,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,s):t.prototype&&t.prototype.isPureReactComponent?!un(a,l)||!un(n,i):!0}function Pf(e,t,a,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==e&&Io.enqueueReplaceState(t,t.state,null)}function $a(e,t){var a=t;if("ref"in t){a={};for(var l in t)l!=="ref"&&(a[l]=t[l])}if(e=e.defaultProps){a===t&&(a=y({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}var Vi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function $f(e){Vi(e)}function Wf(e){console.error(e)}function Ff(e){Vi(e)}function Xi(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function If(e,t,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function ec(e,t,a){return a=pa(a),a.tag=3,a.payload={element:null},a.callback=function(){Xi(e,t)},a}function ed(e){return e=pa(e),e.tag=3,e}function td(e,t,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var i=l.value;e.payload=function(){return n(i)},e.callback=function(){If(t,a,l)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){If(t,a,l),typeof n!="function"&&(Ta===null?Ta=new Set([this]):Ta.add(this));var p=l.stack;this.componentDidCatch(l.value,{componentStack:p!==null?p:""})})}function Av(e,t,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=a.alternate,t!==null&&pn(t,a,n,!0),a=Tt.current,a!==null){switch(a.tag){case 13:return qt===null?Tc():a.alternate===null&&Le===0&&(Le=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===Do?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([l]):t.add(l),Ac(e,l,n)),!1;case 22:return a.flags|=65536,l===Do?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([l]):a.add(l)),Ac(e,l,n)),!1}throw Error(u(435,a.tag))}return Ac(e,l,n),Tc(),!1}if(ge)return t=Tt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,l!==Eo&&(e=Error(u(422),{cause:l}),mn(xt(e,a)))):(l!==Eo&&(t=Error(u(423),{cause:l}),mn(xt(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=xt(l,a),n=ec(e.stateNode,l,n),_o(e,n),Le!==4&&(Le=2)),!1;var i=Error(u(520),{cause:l});if(i=xt(i,a),Nn===null?Nn=[i]:Nn.push(i),Le!==4&&(Le=2),t===null)return!0;l=xt(l,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=ec(a.stateNode,l,e),_o(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Ta===null||!Ta.has(i))))return a.flags|=65536,n&=-n,a.lanes|=n,n=ed(n),td(n,e,a,l),_o(a,n),!1}a=a.return}while(a!==null);return!1}var ad=Error(u(461)),Qe=!1;function Je(e,t,a,l){t.child=e===null?Zf(t,null,a,l):Dl(t,e.child,a,l)}function ld(e,t,a,l,n){a=a.render;var i=t.ref;if("ref"in l){var s={};for(var p in l)p!=="ref"&&(s[p]=l[p])}else s=l;return Ka(t),l=Bo(e,t,a,s,i,n),p=Uo(),e!==null&&!Qe?(ko(e,t,n),It(e,t,n)):(ge&&p&&xo(t),t.flags|=1,Je(e,t,l,n),t.child)}function nd(e,t,a,l,n){if(e===null){var i=a.type;return typeof i=="function"&&!go(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,id(e,t,i,l,n)):(e=wi(a.type,null,l,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!cc(e,n)){var s=i.memoizedProps;if(a=a.compare,a=a!==null?a:un,a(s,l)&&e.ref===t.ref)return It(e,t,n)}return t.flags|=1,e=Zt(i,l),e.ref=t.ref,e.return=t,t.child=e}function id(e,t,a,l,n){if(e!==null){var i=e.memoizedProps;if(un(i,l)&&e.ref===t.ref)if(Qe=!1,t.pendingProps=l=i,cc(e,n))(e.flags&131072)!==0&&(Qe=!0);else return t.lanes=e.lanes,It(e,t,n)}return tc(e,t,a,l,n)}function rd(e,t,a){var l=t.pendingProps,n=l.children,i=e!==null?e.memoizedState:null;if(l.mode==="hidden"){if((t.flags&128)!==0){if(l=i!==null?i.baseLanes|a:a,e!==null){for(n=t.child=e.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;t.childLanes=i&~l}else t.childLanes=0,t.child=null;return od(e,t,l,a)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ri(t,i!==null?i.cachePool:null),i!==null?nf(t,i):No(),Kf(t);else return t.lanes=t.childLanes=536870912,od(e,t,i!==null?i.baseLanes|a:a,a)}else i!==null?(Ri(t,i.cachePool),nf(t,i),ya(),t.memoizedState=null):(e!==null&&Ri(t,null),No(),ya());return Je(e,t,n,a),t.child}function od(e,t,a,l){var n=Ro();return n=n===null?null:{parent:Ye._currentValue,pool:n},t.memoizedState={baseLanes:a,cachePool:n},e!==null&&Ri(t,null),No(),Kf(t),e!==null&&pn(e,t,l,!0),null}function Qi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(u(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function tc(e,t,a,l,n){return Ka(t),a=Bo(e,t,a,l,void 0,n),l=Uo(),e!==null&&!Qe?(ko(e,t,n),It(e,t,n)):(ge&&l&&xo(t),t.flags|=1,Je(e,t,a,n),t.child)}function cd(e,t,a,l,n,i){return Ka(t),t.updateQueue=null,a=of(t,l,a,n),rf(e),l=Uo(),e!==null&&!Qe?(ko(e,t,i),It(e,t,i)):(ge&&l&&xo(t),t.flags|=1,Je(e,t,a,i),t.child)}function ud(e,t,a,l,n){if(Ka(t),t.stateNode===null){var i=bl,s=a.contextType;typeof s=="object"&&s!==null&&(i=Fe(s)),i=new a(l,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Io,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=l,i.state=t.memoizedState,i.refs={},Co(t),s=a.contextType,i.context=typeof s=="object"&&s!==null?Fe(s):bl,i.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(Fo(t,a,s,l),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&Io.enqueueReplaceState(i,i.state,null),Sn(t,l,i,n),xn(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){i=t.stateNode;var p=t.memoizedProps,S=$a(a,p);i.props=S;var D=i.context,N=a.contextType;s=bl,typeof N=="object"&&N!==null&&(s=Fe(N));var H=a.getDerivedStateFromProps;N=typeof H=="function"||typeof i.getSnapshotBeforeUpdate=="function",p=t.pendingProps!==p,N||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(p||D!==s)&&Pf(t,i,l,s),ma=!1;var C=t.memoizedState;i.state=C,Sn(t,l,i,n),xn(),D=t.memoizedState,p||C!==D||ma?(typeof H=="function"&&(Fo(t,a,H,l),D=t.memoizedState),(S=ma||Jf(t,a,S,l,C,D,s))?(N||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=D),i.props=l,i.state=D,i.context=s,l=S):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{i=t.stateNode,Oo(e,t),s=t.memoizedProps,N=$a(a,s),i.props=N,H=t.pendingProps,C=i.context,D=a.contextType,S=bl,typeof D=="object"&&D!==null&&(S=Fe(D)),p=a.getDerivedStateFromProps,(D=typeof p=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==H||C!==S)&&Pf(t,i,l,S),ma=!1,C=t.memoizedState,i.state=C,Sn(t,l,i,n),xn();var O=t.memoizedState;s!==H||C!==O||ma||e!==null&&e.dependencies!==null&&Ai(e.dependencies)?(typeof p=="function"&&(Fo(t,a,p,l),O=t.memoizedState),(N=ma||Jf(t,a,N,l,C,O,S)||e!==null&&e.dependencies!==null&&Ai(e.dependencies))?(D||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,O,S),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,O,S)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&C===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&C===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=O),i.props=l,i.state=O,i.context=S,l=N):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&C===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&C===e.memoizedState||(t.flags|=1024),l=!1)}return i=l,Qi(e,t),l=(t.flags&128)!==0,i||l?(i=t.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&l?(t.child=Dl(t,e.child,null,n),t.child=Dl(t,null,a,n)):Je(e,t,a,n),t.memoizedState=i.state,e=t.child):e=It(e,t,n),e}function sd(e,t,a,l){return dn(),t.flags|=256,Je(e,t,a,l),t.child}var ac={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function lc(e){return{baseLanes:e,cachePool:$s()}}function nc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=jt),e}function fd(e,t,a){var l=t.pendingProps,n=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(Ve.current&2)!==0),s&&(n=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(ge){if(n?ga(t):ya(),ge){var p=Ne,S;if(S=p){e:{for(S=p,p=kt;S.nodeType!==8;){if(!p){p=null;break e}if(S=Ot(S.nextSibling),S===null){p=null;break e}}p=S}p!==null?(t.memoizedState={dehydrated:p,treeContext:Ya!==null?{id:Kt,overflow:Jt}:null,retryLane:536870912,hydrationErrors:null},S=st(18,null,null,0),S.stateNode=p,S.return=t,t.child=S,et=t,Ne=null,S=!0):S=!1}S||Qa(t)}if(p=t.memoizedState,p!==null&&(p=p.dehydrated,p!==null))return Gc(p)?t.lanes=32:t.lanes=536870912,null;Ft(t)}return p=l.children,l=l.fallback,n?(ya(),n=t.mode,p=Zi({mode:"hidden",children:p},n),l=Ga(l,n,a,null),p.return=t,l.return=t,p.sibling=l,t.child=p,n=t.child,n.memoizedState=lc(a),n.childLanes=nc(e,s,a),t.memoizedState=ac,l):(ga(t),ic(t,p))}if(S=e.memoizedState,S!==null&&(p=S.dehydrated,p!==null)){if(i)t.flags&256?(ga(t),t.flags&=-257,t=rc(e,t,a)):t.memoizedState!==null?(ya(),t.child=e.child,t.flags|=128,t=null):(ya(),n=l.fallback,p=t.mode,l=Zi({mode:"visible",children:l.children},p),n=Ga(n,p,a,null),n.flags|=2,l.return=t,n.return=t,l.sibling=n,t.child=l,Dl(t,e.child,null,a),l=t.child,l.memoizedState=lc(a),l.childLanes=nc(e,s,a),t.memoizedState=ac,t=n);else if(ga(t),Gc(p)){if(s=p.nextSibling&&p.nextSibling.dataset,s)var D=s.dgst;s=D,l=Error(u(419)),l.stack="",l.digest=s,mn({value:l,source:null,stack:null}),t=rc(e,t,a)}else if(Qe||pn(e,t,a,!1),s=(a&e.childLanes)!==0,Qe||s){if(s=Re,s!==null&&(l=a&-a,l=(l&42)!==0?1:Gr(l),l=(l&(s.suspendedLanes|a))!==0?0:l,l!==0&&l!==S.retryLane))throw S.retryLane=l,yl(e,l),ht(s,e,l),ad;p.data==="$?"||Tc(),t=rc(e,t,a)}else p.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=S.treeContext,Ne=Ot(p.nextSibling),et=t,ge=!0,Xa=null,kt=!1,e!==null&&(Et[wt++]=Kt,Et[wt++]=Jt,Et[wt++]=Ya,Kt=e.id,Jt=e.overflow,Ya=t),t=ic(t,l.children),t.flags|=4096);return t}return n?(ya(),n=l.fallback,p=t.mode,S=e.child,D=S.sibling,l=Zt(S,{mode:"hidden",children:l.children}),l.subtreeFlags=S.subtreeFlags&65011712,D!==null?n=Zt(D,n):(n=Ga(n,p,a,null),n.flags|=2),n.return=t,l.return=t,l.sibling=n,t.child=l,l=n,n=t.child,p=e.child.memoizedState,p===null?p=lc(a):(S=p.cachePool,S!==null?(D=Ye._currentValue,S=S.parent!==D?{parent:D,pool:D}:S):S=$s(),p={baseLanes:p.baseLanes|a,cachePool:S}),n.memoizedState=p,n.childLanes=nc(e,s,a),t.memoizedState=ac,l):(ga(t),a=e.child,e=a.sibling,a=Zt(a,{mode:"visible",children:l.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function ic(e,t){return t=Zi({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Zi(e,t){return e=st(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function rc(e,t,a){return Dl(t,e.child,null,a),e=ic(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function dd(e,t,a){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),To(e.return,t,a)}function oc(e,t,a,l,n){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=l,i.tail=a,i.tailMode=n)}function md(e,t,a){var l=t.pendingProps,n=l.revealOrder,i=l.tail;if(Je(e,t,l.children,a),l=Ve.current,(l&2)!==0)l=l&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&dd(e,a,t);else if(e.tag===19)dd(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}l&=1}switch(V(Ve,l),n){case"forwards":for(a=t.child,n=null;a!==null;)e=a.alternate,e!==null&&Yi(e)===null&&(n=a),a=a.sibling;a=n,a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),oc(t,!1,n,a,i);break;case"backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Yi(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}oc(t,!0,a,null,i);break;case"together":oc(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function It(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),wa|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(pn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,a=Zt(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Zt(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function cc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Ai(e)))}function Mv(e,t,a){switch(t.tag){case 3:De(t,t.stateNode.containerInfo),da(t,Ye,e.memoizedState.cache),dn();break;case 27:case 5:Hr(t);break;case 4:De(t,t.stateNode.containerInfo);break;case 10:da(t,t.type,t.memoizedProps.value);break;case 13:var l=t.memoizedState;if(l!==null)return l.dehydrated!==null?(ga(t),t.flags|=128,null):(a&t.child.childLanes)!==0?fd(e,t,a):(ga(t),e=It(e,t,a),e!==null?e.sibling:null);ga(t);break;case 19:var n=(e.flags&128)!==0;if(l=(a&t.childLanes)!==0,l||(pn(e,t,a,!1),l=(a&t.childLanes)!==0),n){if(l)return md(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),V(Ve,Ve.current),l)break;return null;case 22:case 23:return t.lanes=0,rd(e,t,a);case 24:da(t,Ye,e.memoizedState.cache)}return It(e,t,a)}function pd(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Qe=!0;else{if(!cc(e,a)&&(t.flags&128)===0)return Qe=!1,Mv(e,t,a);Qe=(e.flags&131072)!==0}else Qe=!1,ge&&(t.flags&1048576)!==0&&Vs(t,ji,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var l=t.elementType,n=l._init;if(l=n(l._payload),t.type=l,typeof l=="function")go(l)?(e=$a(l,e),t.tag=1,t=ud(null,t,l,e,a)):(t.tag=0,t=tc(null,t,l,e,a));else{if(l!=null){if(n=l.$$typeof,n===le){t.tag=11,t=ld(null,t,l,e,a);break e}else if(n===ie){t.tag=14,t=nd(null,t,l,e,a);break e}}throw t=Ge(l)||l,Error(u(306,t,""))}}return t;case 0:return tc(e,t,t.type,t.pendingProps,a);case 1:return l=t.type,n=$a(l,t.pendingProps),ud(e,t,l,n,a);case 3:e:{if(De(t,t.stateNode.containerInfo),e===null)throw Error(u(387));l=t.pendingProps;var i=t.memoizedState;n=i.element,Oo(e,t),Sn(t,l,null,a);var s=t.memoizedState;if(l=s.cache,da(t,Ye,l),l!==i.cache&&jo(t,[Ye],a,!0),xn(),l=s.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=sd(e,t,l,a);break e}else if(l!==n){n=xt(Error(u(424)),t),mn(n),t=sd(e,t,l,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ne=Ot(e.firstChild),et=t,ge=!0,Xa=null,kt=!0,a=Zf(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(dn(),l===n){t=It(e,t,a);break e}Je(e,t,l,a)}t=t.child}return t;case 26:return Qi(e,t),e===null?(a=ym(t.type,null,t.pendingProps,null))?t.memoizedState=a:ge||(a=t.type,e=t.pendingProps,l=rr(ne.current).createElement(a),l[We]=t,l[tt]=e,$e(l,a,e),Xe(l),t.stateNode=l):t.memoizedState=ym(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Hr(t),e===null&&ge&&(l=t.stateNode=hm(t.type,t.pendingProps,ne.current),et=t,kt=!0,n=Ne,Ma(t.type)?(Yc=n,Ne=Ot(l.firstChild)):Ne=n),Je(e,t,t.pendingProps.children,a),Qi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ge&&((n=l=Ne)&&(l=tg(l,t.type,t.pendingProps,kt),l!==null?(t.stateNode=l,et=t,Ne=Ot(l.firstChild),kt=!1,n=!0):n=!1),n||Qa(t)),Hr(t),n=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,l=i.children,Uc(n,i)?l=null:s!==null&&Uc(n,s)&&(t.flags|=32),t.memoizedState!==null&&(n=Bo(e,t,bv,null,null,a),Vn._currentValue=n),Qi(e,t),Je(e,t,l,a),t.child;case 6:return e===null&&ge&&((e=a=Ne)&&(a=ag(a,t.pendingProps,kt),a!==null?(t.stateNode=a,et=t,Ne=null,e=!0):e=!1),e||Qa(t)),null;case 13:return fd(e,t,a);case 4:return De(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=Dl(t,null,l,a):Je(e,t,l,a),t.child;case 11:return ld(e,t,t.type,t.pendingProps,a);case 7:return Je(e,t,t.pendingProps,a),t.child;case 8:return Je(e,t,t.pendingProps.children,a),t.child;case 12:return Je(e,t,t.pendingProps.children,a),t.child;case 10:return l=t.pendingProps,da(t,t.type,l.value),Je(e,t,l.children,a),t.child;case 9:return n=t.type._context,l=t.pendingProps.children,Ka(t),n=Fe(n),l=l(n),t.flags|=1,Je(e,t,l,a),t.child;case 14:return nd(e,t,t.type,t.pendingProps,a);case 15:return id(e,t,t.type,t.pendingProps,a);case 19:return md(e,t,a);case 31:return l=t.pendingProps,a=t.mode,l={mode:l.mode,children:l.children},e===null?(a=Zi(l,a),a.ref=t.ref,t.child=a,a.return=t,t=a):(a=Zt(e.child,l),a.ref=t.ref,t.child=a,a.return=t,t=a),t;case 22:return rd(e,t,a);case 24:return Ka(t),l=Fe(Ye),e===null?(n=Ro(),n===null&&(n=Re,i=Ao(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=a),n=i),t.memoizedState={parent:l,cache:n},Co(t),da(t,Ye,n)):((e.lanes&a)!==0&&(Oo(e,t),Sn(t,null,null,a),xn()),n=e.memoizedState,i=t.memoizedState,n.parent!==l?(n={parent:l,cache:l},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),da(t,Ye,l)):(l=i.cache,da(t,Ye,l),l!==n.cache&&jo(t,[Ye],a,!0))),Je(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function ea(e){e.flags|=4}function hd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!wm(t)){if(t=Tt.current,t!==null&&((me&4194048)===me?qt!==null:(me&62914560)!==me&&(me&536870912)===0||t!==qt))throw yn=Do,Ws;e.flags|=8192}}function Ki(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Zu():536870912,e.lanes|=t,zl|=t)}function Rn(e,t){if(!ge)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function _e(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&65011712,l|=n.flags&65011712,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=a,t}function Rv(e,t,a){var l=t.pendingProps;switch(So(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _e(t),null;case 1:return _e(t),null;case 3:return a=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),$t(Ye),ca(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(fn(t)?ea(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Zs())),_e(t),null;case 26:return a=t.memoizedState,e===null?(ea(t),a!==null?(_e(t),hd(t,a)):(_e(t),t.flags&=-16777217)):a?a!==e.memoizedState?(ea(t),_e(t),hd(t,a)):(_e(t),t.flags&=-16777217):(e.memoizedProps!==l&&ea(t),_e(t),t.flags&=-16777217),null;case 27:ni(t),a=ne.current;var n=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==l&&ea(t);else{if(!l){if(t.stateNode===null)throw Error(u(166));return _e(t),null}e=K.current,fn(t)?Xs(t):(e=hm(n,l,a),t.stateNode=e,ea(t))}return _e(t),null;case 5:if(ni(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&ea(t);else{if(!l){if(t.stateNode===null)throw Error(u(166));return _e(t),null}if(e=K.current,fn(t))Xs(t);else{switch(n=rr(ne.current),e){case 1:e=n.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:e=n.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":e=n.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":e=n.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":e=n.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof l.is=="string"?n.createElement("select",{is:l.is}):n.createElement("select"),l.multiple?e.multiple=!0:l.size&&(e.size=l.size);break;default:e=typeof l.is=="string"?n.createElement(a,{is:l.is}):n.createElement(a)}}e[We]=t,e[tt]=l;e:for(n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.tag!==27&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}t.stateNode=e;e:switch($e(e,a,l),a){case"button":case"input":case"select":case"textarea":e=!!l.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&ea(t)}}return _e(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&ea(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(u(166));if(e=ne.current,fn(t)){if(e=t.stateNode,a=t.memoizedProps,l=null,n=et,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[We]=t,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||cm(e.nodeValue,a)),e||Qa(t)}else e=rr(e).createTextNode(l),e[We]=t,t.stateNode=e}return _e(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=fn(t),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(u(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(u(317));n[We]=t}else dn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;_e(t),n=!1}else n=Zs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(Ft(t),t):(Ft(t),null)}if(Ft(t),(t.flags&128)!==0)return t.lanes=a,t;if(a=l!==null,e=e!==null&&e.memoizedState!==null,a){l=t.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool);var i=null;l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==n&&(l.flags|=2048)}return a!==e&&a&&(t.child.flags|=8192),Ki(t,t.updateQueue),_e(t),null;case 4:return ca(),e===null&&zc(t.stateNode.containerInfo),_e(t),null;case 10:return $t(t.type),_e(t),null;case 19:if(G(Ve),n=t.memoizedState,n===null)return _e(t),null;if(l=(t.flags&128)!==0,i=n.rendering,i===null)if(l)Rn(n,!1);else{if(Le!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Yi(e),i!==null){for(t.flags|=128,Rn(n,!1),e=i.updateQueue,t.updateQueue=e,Ki(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Ys(a,e),a=a.sibling;return V(Ve,Ve.current&1|2),t.child}e=e.sibling}n.tail!==null&&Ut()>$i&&(t.flags|=128,l=!0,Rn(n,!1),t.lanes=4194304)}else{if(!l)if(e=Yi(i),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,Ki(t,e),Rn(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!ge)return _e(t),null}else 2*Ut()-n.renderingStartTime>$i&&a!==536870912&&(t.flags|=128,l=!0,Rn(n,!1),t.lanes=4194304);n.isBackwards?(i.sibling=t.child,t.child=i):(e=n.last,e!==null?e.sibling=i:t.child=i,n.last=i)}return n.tail!==null?(t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=Ut(),t.sibling=null,e=Ve.current,V(Ve,l?e&1|2:e&1),t):(_e(t),null);case 22:case 23:return Ft(t),Lo(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(a&536870912)!==0&&(t.flags&128)===0&&(_e(t),t.subtreeFlags&6&&(t.flags|=8192)):_e(t),a=t.updateQueue,a!==null&&Ki(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(t.flags|=2048),e!==null&&G(Ja),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),$t(Ye),_e(t),null;case 25:return null;case 30:return null}throw Error(u(156,t.tag))}function Dv(e,t){switch(So(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return $t(Ye),ca(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ni(t),null;case 13:if(Ft(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));dn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return G(Ve),null;case 4:return ca(),null;case 10:return $t(t.type),null;case 22:case 23:return Ft(t),Lo(),e!==null&&G(Ja),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return $t(Ye),null;case 25:return null;default:return null}}function vd(e,t){switch(So(t),t.tag){case 3:$t(Ye),ca();break;case 26:case 27:case 5:ni(t);break;case 4:ca();break;case 13:Ft(t);break;case 19:G(Ve);break;case 10:$t(t.type);break;case 22:case 23:Ft(t),Lo(),e!==null&&G(Ja);break;case 24:$t(Ye)}}function Dn(e,t){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&e)===e){l=void 0;var i=a.create,s=a.inst;l=i(),s.destroy=l}a=a.next}while(a!==n)}}catch(p){Te(t,t.return,p)}}function ba(e,t,a){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var i=n.next;l=i;do{if((l.tag&e)===e){var s=l.inst,p=s.destroy;if(p!==void 0){s.destroy=void 0,n=t;var S=a,D=p;try{D()}catch(N){Te(n,S,N)}}}l=l.next}while(l!==i)}}catch(N){Te(t,t.return,N)}}function gd(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{lf(t,a)}catch(l){Te(e,e.return,l)}}}function yd(e,t,a){a.props=$a(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){Te(e,t,l)}}function Cn(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(n){Te(e,t,n)}}function Gt(e,t){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){Te(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){Te(e,t,n)}else a.current=null}function bd(e){var t=e.type,a=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break e;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){Te(e,e.return,n)}}function uc(e,t,a){try{var l=e.stateNode;$v(l,e.type,a,t),l[tt]=t}catch(n){Te(e,e.return,n)}}function xd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ma(e.type)||e.tag===4}function sc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||xd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ma(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function fc(e,t,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=ir));else if(l!==4&&(l===27&&Ma(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(fc(e,t,a),e=e.sibling;e!==null;)fc(e,t,a),e=e.sibling}function Ji(e,t,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(l!==4&&(l===27&&Ma(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Ji(e,t,a),e=e.sibling;e!==null;)Ji(e,t,a),e=e.sibling}function Sd(e){var t=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);$e(t,l,a),t[We]=e,t[tt]=a}catch(i){Te(e,e.return,i)}}var ta=!1,Ue=!1,dc=!1,Ed=typeof WeakSet=="function"?WeakSet:Set,Ze=null;function Cv(e,t){if(e=e.containerInfo,Hc=dr,e=_s(e),uo(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var n=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch(ee){a=null;break e}var s=0,p=-1,S=-1,D=0,N=0,H=e,C=null;t:for(;;){for(var O;H!==a||n!==0&&H.nodeType!==3||(p=s+n),H!==i||l!==0&&H.nodeType!==3||(S=s+l),H.nodeType===3&&(s+=H.nodeValue.length),(O=H.firstChild)!==null;)C=H,H=O;for(;;){if(H===e)break t;if(C===a&&++D===n&&(p=s),C===i&&++N===l&&(S=s),(O=H.nextSibling)!==null)break;H=C,C=H.parentNode}H=O}a=p===-1||S===-1?null:{start:p,end:S}}else a=null}a=a||{start:0,end:0}}else a=null;for(Bc={focusedElem:e,selectionRange:a},dr=!1,Ze=t;Ze!==null;)if(t=Ze,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,Ze=e;else for(;Ze!==null;){switch(t=Ze,i=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,a=t,n=i.memoizedProps,i=i.memoizedState,l=a.stateNode;try{var ae=$a(a.type,n,a.elementType===a.type);e=l.getSnapshotBeforeUpdate(ae,i),l.__reactInternalSnapshotBeforeUpdate=e}catch(ee){Te(a,a.return,ee)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)qc(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":qc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(u(163))}if(e=t.sibling,e!==null){e.return=t.return,Ze=e;break}Ze=t.return}}function wd(e,t,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:xa(e,a),l&4&&Dn(5,a);break;case 1:if(xa(e,a),l&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){Te(a,a.return,s)}else{var n=$a(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Te(a,a.return,s)}}l&64&&gd(a),l&512&&Cn(a,a.return);break;case 3:if(xa(e,a),l&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{lf(e,t)}catch(s){Te(a,a.return,s)}}break;case 27:t===null&&l&4&&Sd(a);case 26:case 5:xa(e,a),t===null&&l&4&&bd(a),l&512&&Cn(a,a.return);break;case 12:xa(e,a);break;case 13:xa(e,a),l&4&&Ad(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=kv.bind(null,a),lg(e,a))));break;case 22:if(l=a.memoizedState!==null||ta,!l){t=t!==null&&t.memoizedState!==null||Ue,n=ta;var i=Ue;ta=l,(Ue=t)&&!i?Sa(e,a,(a.subtreeFlags&8772)!==0):xa(e,a),ta=n,Ue=i}break;case 30:break;default:xa(e,a)}}function Td(e){var t=e.alternate;t!==null&&(e.alternate=null,Td(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Xr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ce=null,nt=!1;function aa(e,t,a){for(a=a.child;a!==null;)jd(e,t,a),a=a.sibling}function jd(e,t,a){if(ot&&typeof ot.onCommitFiberUnmount=="function")try{ot.onCommitFiberUnmount($l,a)}catch(i){}switch(a.tag){case 26:Ue||Gt(a,t),aa(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ue||Gt(a,t);var l=Ce,n=nt;Ma(a.type)&&(Ce=a.stateNode,nt=!1),aa(e,t,a),kn(a.stateNode),Ce=l,nt=n;break;case 5:Ue||Gt(a,t);case 6:if(l=Ce,n=nt,Ce=null,aa(e,t,a),Ce=l,nt=n,Ce!==null)if(nt)try{(Ce.nodeType===9?Ce.body:Ce.nodeName==="HTML"?Ce.ownerDocument.body:Ce).removeChild(a.stateNode)}catch(i){Te(a,t,i)}else try{Ce.removeChild(a.stateNode)}catch(i){Te(a,t,i)}break;case 18:Ce!==null&&(nt?(e=Ce,mm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Kn(e)):mm(Ce,a.stateNode));break;case 4:l=Ce,n=nt,Ce=a.stateNode.containerInfo,nt=!0,aa(e,t,a),Ce=l,nt=n;break;case 0:case 11:case 14:case 15:Ue||ba(2,a,t),Ue||ba(4,a,t),aa(e,t,a);break;case 1:Ue||(Gt(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"&&yd(a,t,l)),aa(e,t,a);break;case 21:aa(e,t,a);break;case 22:Ue=(l=Ue)||a.memoizedState!==null,aa(e,t,a),Ue=l;break;default:aa(e,t,a)}}function Ad(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Kn(e)}catch(a){Te(t,t.return,a)}}function Ov(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ed),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ed),t;default:throw Error(u(435,e.tag))}}function mc(e,t){var a=Ov(e);t.forEach(function(l){var n=qv.bind(null,e,l);a.has(l)||(a.add(l),l.then(n,n))})}function ft(e,t){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l],i=e,s=t,p=s;e:for(;p!==null;){switch(p.tag){case 27:if(Ma(p.type)){Ce=p.stateNode,nt=!1;break e}break;case 5:Ce=p.stateNode,nt=!1;break e;case 3:case 4:Ce=p.stateNode.containerInfo,nt=!0;break e}p=p.return}if(Ce===null)throw Error(u(160));jd(i,s,n),Ce=null,nt=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)Md(t,e),t=t.sibling}var Ct=null;function Md(e,t){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ft(t,e),dt(e),l&4&&(ba(3,e,e.return),Dn(3,e),ba(5,e,e.return));break;case 1:ft(t,e),dt(e),l&512&&(Ue||a===null||Gt(a,a.return)),l&64&&ta&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?l:a.concat(l))));break;case 26:var n=Ct;if(ft(t,e),dt(e),l&512&&(Ue||a===null||Gt(a,a.return)),l&4){var i=a!==null?a.memoizedState:null;if(l=e.memoizedState,a===null)if(l===null)if(e.stateNode===null){e:{l=e.type,a=e.memoizedProps,n=n.ownerDocument||n;t:switch(l){case"title":i=n.getElementsByTagName("title")[0],(!i||i[Il]||i[We]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=n.createElement(l),n.head.insertBefore(i,n.querySelector("head > title"))),$e(i,l,a),i[We]=e,Xe(i),l=i;break e;case"link":var s=Sm("link","href",n).get(l+(a.href||""));if(s){for(var p=0;p<s.length;p++)if(i=s[p],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(p,1);break t}}i=n.createElement(l),$e(i,l,a),n.head.appendChild(i);break;case"meta":if(s=Sm("meta","content",n).get(l+(a.content||""))){for(p=0;p<s.length;p++)if(i=s[p],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(p,1);break t}}i=n.createElement(l),$e(i,l,a),n.head.appendChild(i);break;default:throw Error(u(468,l))}i[We]=e,Xe(i),l=i}e.stateNode=l}else Em(n,e.type,e.stateNode);else e.stateNode=xm(n,l,e.memoizedProps);else i!==l?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,l===null?Em(n,e.type,e.stateNode):xm(n,l,e.memoizedProps)):l===null&&e.stateNode!==null&&uc(e,e.memoizedProps,a.memoizedProps)}break;case 27:ft(t,e),dt(e),l&512&&(Ue||a===null||Gt(a,a.return)),a!==null&&l&4&&uc(e,e.memoizedProps,a.memoizedProps);break;case 5:if(ft(t,e),dt(e),l&512&&(Ue||a===null||Gt(a,a.return)),e.flags&32){n=e.stateNode;try{fl(n,"")}catch(O){Te(e,e.return,O)}}l&4&&e.stateNode!=null&&(n=e.memoizedProps,uc(e,n,a!==null?a.memoizedProps:n)),l&1024&&(dc=!0);break;case 6:if(ft(t,e),dt(e),l&4){if(e.stateNode===null)throw Error(u(162));l=e.memoizedProps,a=e.stateNode;try{a.nodeValue=l}catch(O){Te(e,e.return,O)}}break;case 3:if(ur=null,n=Ct,Ct=or(t.containerInfo),ft(t,e),Ct=n,dt(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Kn(t.containerInfo)}catch(O){Te(e,e.return,O)}dc&&(dc=!1,Rd(e));break;case 4:l=Ct,Ct=or(e.stateNode.containerInfo),ft(t,e),dt(e),Ct=l;break;case 12:ft(t,e),dt(e);break;case 13:ft(t,e),dt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(bc=Ut()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,mc(e,l)));break;case 22:n=e.memoizedState!==null;var S=a!==null&&a.memoizedState!==null,D=ta,N=Ue;if(ta=D||n,Ue=N||S,ft(t,e),Ue=N,ta=D,dt(e),l&8192)e:for(t=e.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(a===null||S||ta||Ue||Wa(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){S=a=t;try{if(i=S.stateNode,n)s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{p=S.stateNode;var H=S.memoizedProps.style,C=H!=null&&H.hasOwnProperty("display")?H.display:null;p.style.display=C==null||typeof C=="boolean"?"":(""+C).trim()}}catch(O){Te(S,S.return,O)}}}else if(t.tag===6){if(a===null){S=t;try{S.stateNode.nodeValue=n?"":S.memoizedProps}catch(O){Te(S,S.return,O)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}l&4&&(l=e.updateQueue,l!==null&&(a=l.retryQueue,a!==null&&(l.retryQueue=null,mc(e,a))));break;case 19:ft(t,e),dt(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,mc(e,l)));break;case 30:break;case 21:break;default:ft(t,e),dt(e)}}function dt(e){var t=e.flags;if(t&2){try{for(var a,l=e.return;l!==null;){if(xd(l)){a=l;break}l=l.return}if(a==null)throw Error(u(160));switch(a.tag){case 27:var n=a.stateNode,i=sc(e);Ji(e,i,n);break;case 5:var s=a.stateNode;a.flags&32&&(fl(s,""),a.flags&=-33);var p=sc(e);Ji(e,p,s);break;case 3:case 4:var S=a.stateNode.containerInfo,D=sc(e);fc(e,D,S);break;default:throw Error(u(161))}}catch(N){Te(e,e.return,N)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Rd(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Rd(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)wd(e,t.alternate,t),t=t.sibling}function Wa(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:ba(4,t,t.return),Wa(t);break;case 1:Gt(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&yd(t,t.return,a),Wa(t);break;case 27:kn(t.stateNode);case 26:case 5:Gt(t,t.return),Wa(t);break;case 22:t.memoizedState===null&&Wa(t);break;case 30:Wa(t);break;default:Wa(t)}e=e.sibling}}function Sa(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var l=t.alternate,n=e,i=t,s=i.flags;switch(i.tag){case 0:case 11:case 15:Sa(n,i,a),Dn(4,i);break;case 1:if(Sa(n,i,a),l=i,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(D){Te(l,l.return,D)}if(l=i,n=l.updateQueue,n!==null){var p=l.stateNode;try{var S=n.shared.hiddenCallbacks;if(S!==null)for(n.shared.hiddenCallbacks=null,n=0;n<S.length;n++)af(S[n],p)}catch(D){Te(l,l.return,D)}}a&&s&64&&gd(i),Cn(i,i.return);break;case 27:Sd(i);case 26:case 5:Sa(n,i,a),a&&l===null&&s&4&&bd(i),Cn(i,i.return);break;case 12:Sa(n,i,a);break;case 13:Sa(n,i,a),a&&s&4&&Ad(n,i);break;case 22:i.memoizedState===null&&Sa(n,i,a),Cn(i,i.return);break;case 30:break;default:Sa(n,i,a)}t=t.sibling}}function pc(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&hn(a))}function hc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&hn(e))}function Yt(e,t,a,l){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dd(e,t,a,l),t=t.sibling}function Dd(e,t,a,l){var n=t.flags;switch(t.tag){case 0:case 11:case 15:Yt(e,t,a,l),n&2048&&Dn(9,t);break;case 1:Yt(e,t,a,l);break;case 3:Yt(e,t,a,l),n&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&hn(e)));break;case 12:if(n&2048){Yt(e,t,a,l),e=t.stateNode;try{var i=t.memoizedProps,s=i.id,p=i.onPostCommit;typeof p=="function"&&p(s,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(S){Te(t,t.return,S)}}else Yt(e,t,a,l);break;case 13:Yt(e,t,a,l);break;case 23:break;case 22:i=t.stateNode,s=t.alternate,t.memoizedState!==null?i._visibility&2?Yt(e,t,a,l):On(e,t):i._visibility&2?Yt(e,t,a,l):(i._visibility|=2,Cl(e,t,a,l,(t.subtreeFlags&10256)!==0)),n&2048&&pc(s,t);break;case 24:Yt(e,t,a,l),n&2048&&hc(t.alternate,t);break;default:Yt(e,t,a,l)}}function Cl(e,t,a,l,n){for(n=n&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var i=e,s=t,p=a,S=l,D=s.flags;switch(s.tag){case 0:case 11:case 15:Cl(i,s,p,S,n),Dn(8,s);break;case 23:break;case 22:var N=s.stateNode;s.memoizedState!==null?N._visibility&2?Cl(i,s,p,S,n):On(i,s):(N._visibility|=2,Cl(i,s,p,S,n)),n&&D&2048&&pc(s.alternate,s);break;case 24:Cl(i,s,p,S,n),n&&D&2048&&hc(s.alternate,s);break;default:Cl(i,s,p,S,n)}t=t.sibling}}function On(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,l=t,n=l.flags;switch(l.tag){case 22:On(a,l),n&2048&&pc(l.alternate,l);break;case 24:On(a,l),n&2048&&hc(l.alternate,l);break;default:On(a,l)}t=t.sibling}}var _n=8192;function Ol(e){if(e.subtreeFlags&_n)for(e=e.child;e!==null;)Cd(e),e=e.sibling}function Cd(e){switch(e.tag){case 26:Ol(e),e.flags&_n&&e.memoizedState!==null&&vg(Ct,e.memoizedState,e.memoizedProps);break;case 5:Ol(e);break;case 3:case 4:var t=Ct;Ct=or(e.stateNode.containerInfo),Ol(e),Ct=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=_n,_n=16777216,Ol(e),_n=t):Ol(e));break;default:Ol(e)}}function Od(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function zn(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Ze=l,zd(l,e)}Od(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)_d(e),e=e.sibling}function _d(e){switch(e.tag){case 0:case 11:case 15:zn(e),e.flags&2048&&ba(9,e,e.return);break;case 3:zn(e);break;case 12:zn(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Pi(e)):zn(e);break;default:zn(e)}}function Pi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Ze=l,zd(l,e)}Od(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ba(8,t,t.return),Pi(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Pi(t));break;default:Pi(t)}e=e.sibling}}function zd(e,t){for(;Ze!==null;){var a=Ze;switch(a.tag){case 0:case 11:case 15:ba(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:hn(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,Ze=l;else e:for(a=e;Ze!==null;){l=Ze;var n=l.sibling,i=l.return;if(Td(l),l===a){Ze=null;break e}if(n!==null){n.return=i,Ze=n;break e}Ze=i}}}var _v={getCacheForType:function(e){var t=Fe(Ye),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a}},zv=typeof WeakMap=="function"?WeakMap:Map,ye=0,Re=null,se=null,me=0,be=0,mt=null,Ea=!1,_l=!1,vc=!1,la=0,Le=0,wa=0,Fa=0,gc=0,jt=0,zl=0,Nn=null,it=null,yc=!1,bc=0,$i=1/0,Wi=null,Ta=null,Pe=0,ja=null,Nl=null,Ll=0,xc=0,Sc=null,Nd=null,Ln=0,Ec=null;function pt(){if((ye&2)!==0&&me!==0)return me&-me;if(R.T!==null){var e=El;return e!==0?e:Dc()}return Pu()}function Ld(){jt===0&&(jt=(me&536870912)===0||ge?Qu():536870912);var e=Tt.current;return e!==null&&(e.flags|=32),jt}function ht(e,t,a){(e===Re&&(be===2||be===9)||e.cancelPendingCommit!==null)&&(Hl(e,0),Aa(e,me,jt,!1)),Fl(e,a),((ye&2)===0||e!==Re)&&(e===Re&&((ye&2)===0&&(Fa|=a),Le===4&&Aa(e,me,jt,!1)),Vt(e))}function Hd(e,t,a){if((ye&6)!==0)throw Error(u(327));var l=!a&&(t&124)===0&&(t&e.expiredLanes)===0||Wl(e,t),n=l?Hv(e,t):jc(e,t,!0),i=l;do{if(n===0){_l&&!l&&Aa(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!Nv(a)){n=jc(e,t,!1),i=!1;continue}if(n===2){if(i=t,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var p=e;n=Nn;var S=p.current.memoizedState.isDehydrated;if(S&&(Hl(p,s).flags|=256),s=jc(p,s,!1),s!==2){if(vc&&!S){p.errorRecoveryDisabledLanes|=i,Fa|=i,n=4;break e}i=it,it=n,i!==null&&(it===null?it=i:it.push.apply(it,i))}n=s}if(i=!1,n!==2)continue}}if(n===1){Hl(e,0),Aa(e,t,0,!0);break}e:{switch(l=e,i=n,i){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t)break;case 6:Aa(l,t,jt,!Ea);break e;case 2:it=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(n=bc+300-Ut(),10<n)){if(Aa(l,t,jt,!Ea),ci(l,0,!0)!==0)break e;l.timeoutHandle=fm(Bd.bind(null,l,a,it,Wi,yc,t,jt,Fa,zl,Ea,i,2,-0,0),n);break e}Bd(l,a,it,Wi,yc,t,jt,Fa,zl,Ea,i,0,-0,0)}}break}while(!0);Vt(e)}function Bd(e,t,a,l,n,i,s,p,S,D,N,H,C,O){if(e.timeoutHandle=-1,H=t.subtreeFlags,(H&8192||(H&16785408)===16785408)&&(Yn={stylesheets:null,count:0,unsuspend:hg},Cd(t),H=gg(),H!==null)){e.cancelPendingCommit=H(Xd.bind(null,e,t,i,a,l,n,s,p,S,N,1,C,O)),Aa(e,i,s,!D);return}Xd(e,t,i,a,l,n,s,p,S)}function Nv(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],i=n.getSnapshot;n=n.value;try{if(!ut(i(),n))return!1}catch(s){return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Aa(e,t,a,l){t&=~gc,t&=~Fa,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var n=t;0<n;){var i=31-ct(n),s=1<<i;l[i]=-1,n&=~s}a!==0&&Ku(e,a,t)}function Fi(){return(ye&6)===0?(Hn(0),!1):!0}function wc(){if(se!==null){if(be===0)var e=se.return;else e=se,Pt=Za=null,qo(e),Rl=null,An=0,e=se;for(;e!==null;)vd(e.alternate,e),e=e.return;se=null}}function Hl(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Fv(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),wc(),Re=e,se=a=Zt(e.current,null),me=t,be=0,mt=null,Ea=!1,_l=Wl(e,t),vc=!1,zl=jt=gc=Fa=wa=Le=0,it=Nn=null,yc=!1,(t&8)!==0&&(t|=t&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=t;0<l;){var n=31-ct(l),i=1<<n;t|=e[n],l&=~i}return la=t,xi(),a}function Ud(e,t){ce=null,R.H=ki,t===gn||t===Di?(t=ef(),be=3):t===Ws?(t=ef(),be=4):be=t===ad?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,mt=t,se===null&&(Le=1,Xi(e,xt(t,e.current)))}function kd(){var e=R.H;return R.H=ki,e===null?ki:e}function qd(){var e=R.A;return R.A=_v,e}function Tc(){Le=4,Ea||(me&4194048)!==me&&Tt.current!==null||(_l=!0),(wa&134217727)===0&&(Fa&134217727)===0||Re===null||Aa(Re,me,jt,!1)}function jc(e,t,a){var l=ye;ye|=2;var n=kd(),i=qd();(Re!==e||me!==t)&&(Wi=null,Hl(e,t)),t=!1;var s=Le;e:do try{if(be!==0&&se!==null){var p=se,S=mt;switch(be){case 8:wc(),s=6;break e;case 3:case 2:case 9:case 6:Tt.current===null&&(t=!0);var D=be;if(be=0,mt=null,Bl(e,p,S,D),a&&_l){s=0;break e}break;default:D=be,be=0,mt=null,Bl(e,p,S,D)}}Lv(),s=Le;break}catch(N){Ud(e,N)}while(!0);return t&&e.shellSuspendCounter++,Pt=Za=null,ye=l,R.H=n,R.A=i,se===null&&(Re=null,me=0,xi()),s}function Lv(){for(;se!==null;)Gd(se)}function Hv(e,t){var a=ye;ye|=2;var l=kd(),n=qd();Re!==e||me!==t?(Wi=null,$i=Ut()+500,Hl(e,t)):_l=Wl(e,t);e:do try{if(be!==0&&se!==null){t=se;var i=mt;t:switch(be){case 1:be=0,mt=null,Bl(e,t,i,1);break;case 2:case 9:if(Fs(i)){be=0,mt=null,Yd(t);break}t=function(){be!==2&&be!==9||Re!==e||(be=7),Vt(e)},i.then(t,t);break e;case 3:be=7;break e;case 4:be=5;break e;case 7:Fs(i)?(be=0,mt=null,Yd(t)):(be=0,mt=null,Bl(e,t,i,7));break;case 5:var s=null;switch(se.tag){case 26:s=se.memoizedState;case 5:case 27:var p=se;if(!s||wm(s)){be=0,mt=null;var S=p.sibling;if(S!==null)se=S;else{var D=p.return;D!==null?(se=D,Ii(D)):se=null}break t}}be=0,mt=null,Bl(e,t,i,5);break;case 6:be=0,mt=null,Bl(e,t,i,6);break;case 8:wc(),Le=6;break e;default:throw Error(u(462))}}Bv();break}catch(N){Ud(e,N)}while(!0);return Pt=Za=null,R.H=l,R.A=n,ye=a,se!==null?0:(Re=null,me=0,xi(),Le)}function Bv(){for(;se!==null&&!ih();)Gd(se)}function Gd(e){var t=pd(e.alternate,e,la);e.memoizedProps=e.pendingProps,t===null?Ii(e):se=t}function Yd(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=cd(a,t,t.pendingProps,t.type,void 0,me);break;case 11:t=cd(a,t,t.pendingProps,t.type.render,t.ref,me);break;case 5:qo(t);default:vd(a,t),t=se=Ys(t,la),t=pd(a,t,la)}e.memoizedProps=e.pendingProps,t===null?Ii(e):se=t}function Bl(e,t,a,l){Pt=Za=null,qo(t),Rl=null,An=0;var n=t.return;try{if(Av(e,n,t,a,me)){Le=1,Xi(e,xt(a,e.current)),se=null;return}}catch(i){if(n!==null)throw se=n,i;Le=1,Xi(e,xt(a,e.current)),se=null;return}t.flags&32768?(ge||l===1?e=!0:_l||(me&536870912)!==0?e=!1:(Ea=e=!0,(l===2||l===9||l===3||l===6)&&(l=Tt.current,l!==null&&l.tag===13&&(l.flags|=16384))),Vd(t,e)):Ii(t)}function Ii(e){var t=e;do{if((t.flags&32768)!==0){Vd(t,Ea);return}e=t.return;var a=Rv(t.alternate,t,la);if(a!==null){se=a;return}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);Le===0&&(Le=5)}function Vd(e,t){do{var a=Dv(e.alternate,e);if(a!==null){a.flags&=32767,se=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){se=e;return}se=e=a}while(e!==null);Le=6,se=null}function Xd(e,t,a,l,n,i,s,p,S){e.cancelPendingCommit=null;do er();while(Pe!==0);if((ye&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));if(i=t.lanes|t.childLanes,i|=ho,hh(e,a,i,s,p,S),e===Re&&(se=Re=null,me=0),Nl=t,ja=e,Ll=a,xc=i,Sc=n,Nd=l,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Gv(ii,function(){return Pd(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=R.T,R.T=null,n=U.p,U.p=2,s=ye,ye|=4;try{Cv(e,t,a)}finally{ye=s,U.p=n,R.T=l}}Pe=1,Qd(),Zd(),Kd()}}function Qd(){if(Pe===1){Pe=0;var e=ja,t=Nl,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=R.T,R.T=null;var l=U.p;U.p=2;var n=ye;ye|=4;try{Md(t,e);var i=Bc,s=_s(e.containerInfo),p=i.focusedElem,S=i.selectionRange;if(s!==p&&p&&p.ownerDocument&&Os(p.ownerDocument.documentElement,p)){if(S!==null&&uo(p)){var D=S.start,N=S.end;if(N===void 0&&(N=D),"selectionStart"in p)p.selectionStart=D,p.selectionEnd=Math.min(N,p.value.length);else{var H=p.ownerDocument||document,C=H&&H.defaultView||window;if(C.getSelection){var O=C.getSelection(),ae=p.textContent.length,ee=Math.min(S.start,ae),Ee=S.end===void 0?ee:Math.min(S.end,ae);!O.extend&&ee>Ee&&(s=Ee,Ee=ee,ee=s);var j=Cs(p,ee),E=Cs(p,Ee);if(j&&E&&(O.rangeCount!==1||O.anchorNode!==j.node||O.anchorOffset!==j.offset||O.focusNode!==E.node||O.focusOffset!==E.offset)){var A=H.createRange();A.setStart(j.node,j.offset),O.removeAllRanges(),ee>Ee?(O.addRange(A),O.extend(E.node,E.offset)):(A.setEnd(E.node,E.offset),O.addRange(A))}}}}for(H=[],O=p;O=O.parentNode;)O.nodeType===1&&H.push({element:O,left:O.scrollLeft,top:O.scrollTop});for(typeof p.focus=="function"&&p.focus(),p=0;p<H.length;p++){var L=H[p];L.element.scrollLeft=L.left,L.element.scrollTop=L.top}}dr=!!Hc,Bc=Hc=null}finally{ye=n,U.p=l,R.T=a}}e.current=t,Pe=2}}function Zd(){if(Pe===2){Pe=0;var e=ja,t=Nl,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=R.T,R.T=null;var l=U.p;U.p=2;var n=ye;ye|=4;try{wd(e,t.alternate,t)}finally{ye=n,U.p=l,R.T=a}}Pe=3}}function Kd(){if(Pe===4||Pe===3){Pe=0,rh();var e=ja,t=Nl,a=Ll,l=Nd;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Pe=5:(Pe=0,Nl=ja=null,Jd(e,e.pendingLanes));var n=e.pendingLanes;if(n===0&&(Ta=null),Yr(a),t=t.stateNode,ot&&typeof ot.onCommitFiberRoot=="function")try{ot.onCommitFiberRoot($l,t,void 0,(t.current.flags&128)===128)}catch(S){}if(l!==null){t=R.T,n=U.p,U.p=2,R.T=null;try{for(var i=e.onRecoverableError,s=0;s<l.length;s++){var p=l[s];i(p.value,{componentStack:p.stack})}}finally{R.T=t,U.p=n}}(Ll&3)!==0&&er(),Vt(e),n=e.pendingLanes,(a&4194090)!==0&&(n&42)!==0?e===Ec?Ln++:(Ln=0,Ec=e):Ln=0,Hn(0)}}function Jd(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,hn(t)))}function er(e){return Qd(),Zd(),Kd(),Pd()}function Pd(){if(Pe!==5)return!1;var e=ja,t=xc;xc=0;var a=Yr(Ll),l=R.T,n=U.p;try{U.p=32>a?32:a,R.T=null,a=Sc,Sc=null;var i=ja,s=Ll;if(Pe=0,Nl=ja=null,Ll=0,(ye&6)!==0)throw Error(u(331));var p=ye;if(ye|=4,_d(i.current),Dd(i,i.current,s,a),ye=p,Hn(0,!1),ot&&typeof ot.onPostCommitFiberRoot=="function")try{ot.onPostCommitFiberRoot($l,i)}catch(S){}return!0}finally{U.p=n,R.T=l,Jd(e,t)}}function $d(e,t,a){t=xt(a,t),t=ec(e.stateNode,t,2),e=ha(e,t,2),e!==null&&(Fl(e,2),Vt(e))}function Te(e,t,a){if(e.tag===3)$d(e,e,a);else for(;t!==null;){if(t.tag===3){$d(t,e,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Ta===null||!Ta.has(l))){e=xt(a,e),a=ed(2),l=ha(t,a,2),l!==null&&(td(a,l,t,e),Fl(l,2),Vt(l));break}}t=t.return}}function Ac(e,t,a){var l=e.pingCache;if(l===null){l=e.pingCache=new zv;var n=new Set;l.set(t,n)}else n=l.get(t),n===void 0&&(n=new Set,l.set(t,n));n.has(a)||(vc=!0,n.add(a),e=Uv.bind(null,e,t,a),t.then(e,e))}function Uv(e,t,a){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Re===e&&(me&a)===a&&(Le===4||Le===3&&(me&62914560)===me&&300>Ut()-bc?(ye&2)===0&&Hl(e,0):gc|=a,zl===me&&(zl=0)),Vt(e)}function Wd(e,t){t===0&&(t=Zu()),e=yl(e,t),e!==null&&(Fl(e,t),Vt(e))}function kv(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Wd(e,a)}function qv(e,t){var a=0;switch(e.tag){case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(u(314))}l!==null&&l.delete(t),Wd(e,a)}function Gv(e,t){return Ur(e,t)}var tr=null,Ul=null,Mc=!1,ar=!1,Rc=!1,Ia=0;function Vt(e){e!==Ul&&e.next===null&&(Ul===null?tr=Ul=e:Ul=Ul.next=e),ar=!0,Mc||(Mc=!0,Vv())}function Hn(e,t){if(!Rc&&ar){Rc=!0;do for(var a=!1,l=tr;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var i=0;else{var s=l.suspendedLanes,p=l.pingedLanes;i=(1<<31-ct(42|e)+1)-1,i&=n&~(s&~p),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,tm(l,i))}else i=me,i=ci(l,l===Re?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||Wl(l,i)||(a=!0,tm(l,i));l=l.next}while(a);Rc=!1}}function Yv(){Fd()}function Fd(){ar=Mc=!1;var e=0;Ia!==0&&(Wv()&&(e=Ia),Ia=0);for(var t=Ut(),a=null,l=tr;l!==null;){var n=l.next,i=Id(l,t);i===0?(l.next=null,a===null?tr=n:a.next=n,n===null&&(Ul=a)):(a=l,(e!==0||(i&3)!==0)&&(ar=!0)),l=n}Hn(e)}function Id(e,t){for(var a=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var s=31-ct(i),p=1<<s,S=n[s];S===-1?((p&a)===0||(p&l)!==0)&&(n[s]=ph(p,t)):S<=t&&(e.expiredLanes|=p),i&=~p}if(t=Re,a=me,a=ci(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===t&&(be===2||be===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&kr(l),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Wl(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(l!==null&&kr(l),Yr(a)){case 2:case 8:a=Vu;break;case 32:a=ii;break;case 268435456:a=Xu;break;default:a=ii}return l=em.bind(null,e),a=Ur(a,l),e.callbackPriority=t,e.callbackNode=a,t}return l!==null&&l!==null&&kr(l),e.callbackPriority=2,e.callbackNode=null,2}function em(e,t){if(Pe!==0&&Pe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(er()&&e.callbackNode!==a)return null;var l=me;return l=ci(e,e===Re?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Hd(e,l,t),Id(e,Ut()),e.callbackNode!=null&&e.callbackNode===a?em.bind(null,e):null)}function tm(e,t){if(er())return null;Hd(e,t,!0)}function Vv(){Iv(function(){(ye&6)!==0?Ur(Yu,Yv):Fd()})}function Dc(){return Ia===0&&(Ia=Qu()),Ia}function am(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:mi(""+e)}function lm(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function Xv(e,t,a,l,n){if(t==="submit"&&a&&a.stateNode===n){var i=am((n[tt]||null).action),s=l.submitter;s&&(t=(t=s[tt]||null)?am(t.formAction):s.getAttribute("formAction"),t!==null&&(i=t,s=null));var p=new gi("action","action",null,l,n);e.push({event:p,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Ia!==0){var S=s?lm(n,s):new FormData(n);Po(a,{pending:!0,data:S,method:n.method,action:i},null,S)}}else typeof i=="function"&&(p.preventDefault(),S=s?lm(n,s):new FormData(n),Po(a,{pending:!0,data:S,method:n.method,action:i},i,S))},currentTarget:n}]})}}for(var Cc=0;Cc<po.length;Cc++){var Oc=po[Cc],Qv=Oc.toLowerCase(),Zv=Oc[0].toUpperCase()+Oc.slice(1);Dt(Qv,"on"+Zv)}Dt(Ls,"onAnimationEnd"),Dt(Hs,"onAnimationIteration"),Dt(Bs,"onAnimationStart"),Dt("dblclick","onDoubleClick"),Dt("focusin","onFocus"),Dt("focusout","onBlur"),Dt(uv,"onTransitionRun"),Dt(sv,"onTransitionStart"),Dt(fv,"onTransitionCancel"),Dt(Us,"onTransitionEnd"),cl("onMouseEnter",["mouseout","mouseover"]),cl("onMouseLeave",["mouseout","mouseover"]),cl("onPointerEnter",["pointerout","pointerover"]),cl("onPointerLeave",["pointerout","pointerover"]),Ba("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ba("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ba("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ba("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ba("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ba("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Bn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Kv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Bn));function nm(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],n=l.event;l=l.listeners;e:{var i=void 0;if(t)for(var s=l.length-1;0<=s;s--){var p=l[s],S=p.instance,D=p.currentTarget;if(p=p.listener,S!==i&&n.isPropagationStopped())break e;i=p,n.currentTarget=D;try{i(n)}catch(N){Vi(N)}n.currentTarget=null,i=S}else for(s=0;s<l.length;s++){if(p=l[s],S=p.instance,D=p.currentTarget,p=p.listener,S!==i&&n.isPropagationStopped())break e;i=p,n.currentTarget=D;try{i(n)}catch(N){Vi(N)}n.currentTarget=null,i=S}}}}function fe(e,t){var a=t[Vr];a===void 0&&(a=t[Vr]=new Set);var l=e+"__bubble";a.has(l)||(im(t,e,2,!1),a.add(l))}function _c(e,t,a){var l=0;t&&(l|=4),im(a,e,l,t)}var lr="_reactListening"+Math.random().toString(36).slice(2);function zc(e){if(!e[lr]){e[lr]=!0,Wu.forEach(function(a){a!=="selectionchange"&&(Kv.has(a)||_c(a,!1,e),_c(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[lr]||(t[lr]=!0,_c("selectionchange",!1,t))}}function im(e,t,a,l){switch(Dm(t)){case 2:var n=xg;break;case 8:n=Sg;break;default:n=Kc}a=n.bind(null,t,a,e),n=void 0,!eo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function Nc(e,t,a,l,n){var i=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var s=l.tag;if(s===3||s===4){var p=l.stateNode.containerInfo;if(p===n)break;if(s===4)for(s=l.return;s!==null;){var S=s.tag;if((S===3||S===4)&&s.stateNode.containerInfo===n)return;s=s.return}for(;p!==null;){if(s=il(p),s===null)return;if(S=s.tag,S===5||S===6||S===26||S===27){l=i=s;continue e}p=p.parentNode}}l=l.return}fs(function(){var D=i,N=Fr(a),H=[];e:{var C=ks.get(e);if(C!==void 0){var O=gi,ae=e;switch(e){case"keypress":if(hi(a)===0)break e;case"keydown":case"keyup":O=Gh;break;case"focusin":ae="focus",O=no;break;case"focusout":ae="blur",O=no;break;case"beforeblur":case"afterblur":O=no;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":O=ps;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":O=Dh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":O=Xh;break;case Ls:case Hs:case Bs:O=_h;break;case Us:O=Zh;break;case"scroll":case"scrollend":O=Mh;break;case"wheel":O=Jh;break;case"copy":case"cut":case"paste":O=Nh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":O=vs;break;case"toggle":case"beforetoggle":O=$h}var ee=(t&4)!==0,Ee=!ee&&(e==="scroll"||e==="scrollend"),j=ee?C!==null?C+"Capture":null:C;ee=[];for(var E=D,A;E!==null;){var L=E;if(A=L.stateNode,L=L.tag,L!==5&&L!==26&&L!==27||A===null||j===null||(L=tn(E,j),L!=null&&ee.push(Un(E,L,A))),Ee)break;E=E.return}0<ee.length&&(C=new O(C,ae,null,a,N),H.push({event:C,listeners:ee}))}}if((t&7)===0){e:{if(C=e==="mouseover"||e==="pointerover",O=e==="mouseout"||e==="pointerout",C&&a!==Wr&&(ae=a.relatedTarget||a.fromElement)&&(il(ae)||ae[nl]))break e;if((O||C)&&(C=N.window===N?N:(C=N.ownerDocument)?C.defaultView||C.parentWindow:window,O?(ae=a.relatedTarget||a.toElement,O=D,ae=ae?il(ae):null,ae!==null&&(Ee=d(ae),ee=ae.tag,ae!==Ee||ee!==5&&ee!==27&&ee!==6)&&(ae=null)):(O=null,ae=D),O!==ae)){if(ee=ps,L="onMouseLeave",j="onMouseEnter",E="mouse",(e==="pointerout"||e==="pointerover")&&(ee=vs,L="onPointerLeave",j="onPointerEnter",E="pointer"),Ee=O==null?C:en(O),A=ae==null?C:en(ae),C=new ee(L,E+"leave",O,a,N),C.target=Ee,C.relatedTarget=A,L=null,il(N)===D&&(ee=new ee(j,E+"enter",ae,a,N),ee.target=A,ee.relatedTarget=Ee,L=ee),Ee=L,O&&ae)t:{for(ee=O,j=ae,E=0,A=ee;A;A=kl(A))E++;for(A=0,L=j;L;L=kl(L))A++;for(;0<E-A;)ee=kl(ee),E--;for(;0<A-E;)j=kl(j),A--;for(;E--;){if(ee===j||j!==null&&ee===j.alternate)break t;ee=kl(ee),j=kl(j)}ee=null}else ee=null;O!==null&&rm(H,C,O,ee,!1),ae!==null&&Ee!==null&&rm(H,Ee,ae,ee,!0)}}e:{if(C=D?en(D):window,O=C.nodeName&&C.nodeName.toLowerCase(),O==="select"||O==="input"&&C.type==="file")var J=Ts;else if(Es(C))if(js)J=rv;else{J=nv;var ue=lv}else O=C.nodeName,!O||O.toLowerCase()!=="input"||C.type!=="checkbox"&&C.type!=="radio"?D&&$r(D.elementType)&&(J=Ts):J=iv;if(J&&(J=J(e,D))){ws(H,J,a,N);break e}ue&&ue(e,C,D),e==="focusout"&&D&&C.type==="number"&&D.memoizedProps.value!=null&&Pr(C,"number",C.value)}switch(ue=D?en(D):window,e){case"focusin":(Es(ue)||ue.contentEditable==="true")&&(hl=ue,so=D,sn=null);break;case"focusout":sn=so=hl=null;break;case"mousedown":fo=!0;break;case"contextmenu":case"mouseup":case"dragend":fo=!1,zs(H,a,N);break;case"selectionchange":if(cv)break;case"keydown":case"keyup":zs(H,a,N)}var $;if(ro)e:{switch(e){case"compositionstart":var te="onCompositionStart";break e;case"compositionend":te="onCompositionEnd";break e;case"compositionupdate":te="onCompositionUpdate";break e}te=void 0}else pl?xs(e,a)&&(te="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(te="onCompositionStart");te&&(gs&&a.locale!=="ko"&&(pl||te!=="onCompositionStart"?te==="onCompositionEnd"&&pl&&($=ds()):(fa=N,to="value"in fa?fa.value:fa.textContent,pl=!0)),ue=nr(D,te),0<ue.length&&(te=new hs(te,e,null,a,N),H.push({event:te,listeners:ue}),$?te.data=$:($=Ss(a),$!==null&&(te.data=$)))),($=Fh?Ih(e,a):ev(e,a))&&(te=nr(D,"onBeforeInput"),0<te.length&&(ue=new hs("onBeforeInput","beforeinput",null,a,N),H.push({event:ue,listeners:te}),ue.data=$)),Xv(H,e,D,a,N)}nm(H,t)})}function Un(e,t,a){return{instance:e,listener:t,currentTarget:a}}function nr(e,t){for(var a=t+"Capture",l=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=tn(e,a),n!=null&&l.unshift(Un(e,n,i)),n=tn(e,t),n!=null&&l.push(Un(e,n,i))),e.tag===3)return l;e=e.return}return[]}function kl(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function rm(e,t,a,l,n){for(var i=t._reactName,s=[];a!==null&&a!==l;){var p=a,S=p.alternate,D=p.stateNode;if(p=p.tag,S!==null&&S===l)break;p!==5&&p!==26&&p!==27||D===null||(S=D,n?(D=tn(a,i),D!=null&&s.unshift(Un(a,D,S))):n||(D=tn(a,i),D!=null&&s.push(Un(a,D,S)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var Jv=/\r\n?/g,Pv=/\u0000|\uFFFD/g;function om(e){return(typeof e=="string"?e:""+e).replace(Jv,`
`).replace(Pv,"")}function cm(e,t){return t=om(t),om(e)===t}function ir(){}function Se(e,t,a,l,n,i){switch(a){case"children":typeof l=="string"?t==="body"||t==="textarea"&&l===""||fl(e,l):(typeof l=="number"||typeof l=="bigint")&&t!=="body"&&fl(e,""+l);break;case"className":si(e,"class",l);break;case"tabIndex":si(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":si(e,a,l);break;case"style":us(e,l,i);break;case"data":if(t!=="object"){si(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=mi(""+l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&Se(e,t,"name",n.name,n,null),Se(e,t,"formEncType",n.formEncType,n,null),Se(e,t,"formMethod",n.formMethod,n,null),Se(e,t,"formTarget",n.formTarget,n,null)):(Se(e,t,"encType",n.encType,n,null),Se(e,t,"method",n.method,n,null),Se(e,t,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=mi(""+l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=ir);break;case"onScroll":l!=null&&fe("scroll",e);break;case"onScrollEnd":l!=null&&fe("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(u(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(u(60));e.innerHTML=a}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=mi(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""+l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":fe("beforetoggle",e),fe("toggle",e),ui(e,"popover",l);break;case"xlinkActuate":Xt(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Xt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Xt(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Xt(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Xt(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Xt(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Xt(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Xt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Xt(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":ui(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=jh.get(a)||a,ui(e,a,l))}}function Lc(e,t,a,l,n,i){switch(a){case"style":us(e,l,i);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(u(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(u(60));e.innerHTML=a}}break;case"children":typeof l=="string"?fl(e,l):(typeof l=="number"||typeof l=="bigint")&&fl(e,""+l);break;case"onScroll":l!=null&&fe("scroll",e);break;case"onScrollEnd":l!=null&&fe("scrollend",e);break;case"onClick":l!=null&&(e.onclick=ir);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Fu.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),t=a.slice(2,n?a.length-7:void 0),i=e[tt]||null,i=i!=null?i[a]:null,typeof i=="function"&&e.removeEventListener(t,i,n),typeof l=="function")){typeof i!="function"&&i!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,l,n);break e}a in e?e[a]=l:l===!0?e.setAttribute(a,""):ui(e,a,l)}}}function $e(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":fe("error",e),fe("load",e);var l=!1,n=!1,i;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];if(s!=null)switch(i){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Se(e,t,i,s,a,null)}}n&&Se(e,t,"srcSet",a.srcSet,a,null),l&&Se(e,t,"src",a.src,a,null);return;case"input":fe("invalid",e);var p=i=s=n=null,S=null,D=null;for(l in a)if(a.hasOwnProperty(l)){var N=a[l];if(N!=null)switch(l){case"name":n=N;break;case"type":s=N;break;case"checked":S=N;break;case"defaultChecked":D=N;break;case"value":i=N;break;case"defaultValue":p=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(u(137,t));break;default:Se(e,t,l,N,a,null)}}is(e,i,p,S,D,s,n,!1),fi(e);return;case"select":fe("invalid",e),l=s=i=null;for(n in a)if(a.hasOwnProperty(n)&&(p=a[n],p!=null))switch(n){case"value":i=p;break;case"defaultValue":s=p;break;case"multiple":l=p;default:Se(e,t,n,p,a,null)}t=i,a=s,e.multiple=!!l,t!=null?sl(e,!!l,t,!1):a!=null&&sl(e,!!l,a,!0);return;case"textarea":fe("invalid",e),i=n=l=null;for(s in a)if(a.hasOwnProperty(s)&&(p=a[s],p!=null))switch(s){case"value":l=p;break;case"defaultValue":n=p;break;case"children":i=p;break;case"dangerouslySetInnerHTML":if(p!=null)throw Error(u(91));break;default:Se(e,t,s,p,a,null)}os(e,l,n,i),fi(e);return;case"option":for(S in a)if(a.hasOwnProperty(S)&&(l=a[S],l!=null))switch(S){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Se(e,t,S,l,a,null)}return;case"dialog":fe("beforetoggle",e),fe("toggle",e),fe("cancel",e),fe("close",e);break;case"iframe":case"object":fe("load",e);break;case"video":case"audio":for(l=0;l<Bn.length;l++)fe(Bn[l],e);break;case"image":fe("error",e),fe("load",e);break;case"details":fe("toggle",e);break;case"embed":case"source":case"link":fe("error",e),fe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(D in a)if(a.hasOwnProperty(D)&&(l=a[D],l!=null))switch(D){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Se(e,t,D,l,a,null)}return;default:if($r(t)){for(N in a)a.hasOwnProperty(N)&&(l=a[N],l!==void 0&&Lc(e,t,N,l,a,void 0));return}}for(p in a)a.hasOwnProperty(p)&&(l=a[p],l!=null&&Se(e,t,p,l,a,null))}function $v(e,t,a,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,s=null,p=null,S=null,D=null,N=null;for(O in a){var H=a[O];if(a.hasOwnProperty(O)&&H!=null)switch(O){case"checked":break;case"value":break;case"defaultValue":S=H;default:l.hasOwnProperty(O)||Se(e,t,O,null,l,H)}}for(var C in l){var O=l[C];if(H=a[C],l.hasOwnProperty(C)&&(O!=null||H!=null))switch(C){case"type":i=O;break;case"name":n=O;break;case"checked":D=O;break;case"defaultChecked":N=O;break;case"value":s=O;break;case"defaultValue":p=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(u(137,t));break;default:O!==H&&Se(e,t,C,O,l,H)}}Jr(e,s,p,S,D,N,i,n);return;case"select":O=s=p=C=null;for(i in a)if(S=a[i],a.hasOwnProperty(i)&&S!=null)switch(i){case"value":break;case"multiple":O=S;default:l.hasOwnProperty(i)||Se(e,t,i,null,l,S)}for(n in l)if(i=l[n],S=a[n],l.hasOwnProperty(n)&&(i!=null||S!=null))switch(n){case"value":C=i;break;case"defaultValue":p=i;break;case"multiple":s=i;default:i!==S&&Se(e,t,n,i,l,S)}t=p,a=s,l=O,C!=null?sl(e,!!a,C,!1):!!l!=!!a&&(t!=null?sl(e,!!a,t,!0):sl(e,!!a,a?[]:"",!1));return;case"textarea":O=C=null;for(p in a)if(n=a[p],a.hasOwnProperty(p)&&n!=null&&!l.hasOwnProperty(p))switch(p){case"value":break;case"children":break;default:Se(e,t,p,null,l,n)}for(s in l)if(n=l[s],i=a[s],l.hasOwnProperty(s)&&(n!=null||i!=null))switch(s){case"value":C=n;break;case"defaultValue":O=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(u(91));break;default:n!==i&&Se(e,t,s,n,l,i)}rs(e,C,O);return;case"option":for(var ae in a)if(C=a[ae],a.hasOwnProperty(ae)&&C!=null&&!l.hasOwnProperty(ae))switch(ae){case"selected":e.selected=!1;break;default:Se(e,t,ae,null,l,C)}for(S in l)if(C=l[S],O=a[S],l.hasOwnProperty(S)&&C!==O&&(C!=null||O!=null))switch(S){case"selected":e.selected=C&&typeof C!="function"&&typeof C!="symbol";break;default:Se(e,t,S,C,l,O)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ee in a)C=a[ee],a.hasOwnProperty(ee)&&C!=null&&!l.hasOwnProperty(ee)&&Se(e,t,ee,null,l,C);for(D in l)if(C=l[D],O=a[D],l.hasOwnProperty(D)&&C!==O&&(C!=null||O!=null))switch(D){case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(u(137,t));break;default:Se(e,t,D,C,l,O)}return;default:if($r(t)){for(var Ee in a)C=a[Ee],a.hasOwnProperty(Ee)&&C!==void 0&&!l.hasOwnProperty(Ee)&&Lc(e,t,Ee,void 0,l,C);for(N in l)C=l[N],O=a[N],!l.hasOwnProperty(N)||C===O||C===void 0&&O===void 0||Lc(e,t,N,C,l,O);return}}for(var j in a)C=a[j],a.hasOwnProperty(j)&&C!=null&&!l.hasOwnProperty(j)&&Se(e,t,j,null,l,C);for(H in l)C=l[H],O=a[H],!l.hasOwnProperty(H)||C===O||C==null&&O==null||Se(e,t,H,C,l,O)}var Hc=null,Bc=null;function rr(e){return e.nodeType===9?e:e.ownerDocument}function um(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function sm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Uc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var kc=null;function Wv(){var e=window.event;return e&&e.type==="popstate"?e===kc?!1:(kc=e,!0):(kc=null,!1)}var fm=typeof setTimeout=="function"?setTimeout:void 0,Fv=typeof clearTimeout=="function"?clearTimeout:void 0,dm=typeof Promise=="function"?Promise:void 0,Iv=typeof queueMicrotask=="function"?queueMicrotask:typeof dm!="undefined"?function(e){return dm.resolve(null).then(e).catch(eg)}:fm;function eg(e){setTimeout(function(){throw e})}function Ma(e){return e==="head"}function mm(e,t){var a=t,l=0,n=0;do{var i=a.nextSibling;if(e.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"){if(0<l&&8>l){a=l;var s=e.ownerDocument;if(a&1&&kn(s.documentElement),a&2&&kn(s.body),a&4)for(a=s.head,kn(a),s=a.firstChild;s;){var p=s.nextSibling,S=s.nodeName;s[Il]||S==="SCRIPT"||S==="STYLE"||S==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=p}}if(n===0){e.removeChild(i),Kn(t);return}n--}else a==="$"||a==="$?"||a==="$!"?n++:l=a.charCodeAt(0)-48;else l=0;a=i}while(a);Kn(t)}function qc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":qc(a),Xr(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function tg(e,t,a,l){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Il])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Ot(e.nextSibling),e===null)break}return null}function ag(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ot(e.nextSibling),e===null))return null;return e}function Gc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function lg(e,t){var a=e.ownerDocument;if(e.data!=="$?"||a.readyState==="complete")t();else{var l=function(){t(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var Yc=null;function pm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}function hm(e,t,a){switch(t=rr(a),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function kn(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Xr(e)}var At=new Map,vm=new Set;function or(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var na=U.d;U.d={f:ng,r:ig,D:rg,C:og,L:cg,m:ug,X:fg,S:sg,M:dg};function ng(){var e=na.f(),t=Fi();return e||t}function ig(e){var t=rl(e);t!==null&&t.tag===5&&t.type==="form"?Hf(t):na.r(e)}var ql=typeof document=="undefined"?null:document;function gm(e,t,a){var l=ql;if(l&&typeof t=="string"&&t){var n=bt(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),vm.has(n)||(vm.add(n),e={rel:e,crossOrigin:a,href:t},l.querySelector(n)===null&&(t=l.createElement("link"),$e(t,"link",e),Xe(t),l.head.appendChild(t)))}}function rg(e){na.D(e),gm("dns-prefetch",e,null)}function og(e,t){na.C(e,t),gm("preconnect",e,t)}function cg(e,t,a){na.L(e,t,a);var l=ql;if(l&&e&&t){var n='link[rel="preload"][as="'+bt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+bt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+bt(a.imageSizes)+'"]')):n+='[href="'+bt(e)+'"]';var i=n;switch(t){case"style":i=Gl(e);break;case"script":i=Yl(e)}At.has(i)||(e=y({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),At.set(i,e),l.querySelector(n)!==null||t==="style"&&l.querySelector(qn(i))||t==="script"&&l.querySelector(Gn(i))||(t=l.createElement("link"),$e(t,"link",e),Xe(t),l.head.appendChild(t)))}}function ug(e,t){na.m(e,t);var a=ql;if(a&&e){var l=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+bt(l)+'"][href="'+bt(e)+'"]',i=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Yl(e)}if(!At.has(i)&&(e=y({rel:"modulepreload",href:e},t),At.set(i,e),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Gn(i)))return}l=a.createElement("link"),$e(l,"link",e),Xe(l),a.head.appendChild(l)}}}function sg(e,t,a){na.S(e,t,a);var l=ql;if(l&&e){var n=ol(l).hoistableStyles,i=Gl(e);t=t||"default";var s=n.get(i);if(!s){var p={loading:0,preload:null};if(s=l.querySelector(qn(i)))p.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":t},a),(a=At.get(i))&&Vc(e,a);var S=s=l.createElement("link");Xe(S),$e(S,"link",e),S._p=new Promise(function(D,N){S.onload=D,S.onerror=N}),S.addEventListener("load",function(){p.loading|=1}),S.addEventListener("error",function(){p.loading|=2}),p.loading|=4,cr(s,t,l)}s={type:"stylesheet",instance:s,count:1,state:p},n.set(i,s)}}}function fg(e,t){na.X(e,t);var a=ql;if(a&&e){var l=ol(a).hoistableScripts,n=Yl(e),i=l.get(n);i||(i=a.querySelector(Gn(n)),i||(e=y({src:e,async:!0},t),(t=At.get(n))&&Xc(e,t),i=a.createElement("script"),Xe(i),$e(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function dg(e,t){na.M(e,t);var a=ql;if(a&&e){var l=ol(a).hoistableScripts,n=Yl(e),i=l.get(n);i||(i=a.querySelector(Gn(n)),i||(e=y({src:e,async:!0,type:"module"},t),(t=At.get(n))&&Xc(e,t),i=a.createElement("script"),Xe(i),$e(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function ym(e,t,a,l){var n=(n=ne.current)?or(n):null;if(!n)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=Gl(a.href),a=ol(n).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Gl(a.href);var i=ol(n).hoistableStyles,s=i.get(e);if(s||(n=n.ownerDocument||n,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=n.querySelector(qn(e)))&&!i._p&&(s.instance=i,s.state.loading=5),At.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},At.set(e,a),i||mg(n,e,a,s.state))),t&&l===null)throw Error(u(528,""));return s}if(t&&l!==null)throw Error(u(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Yl(a),a=ol(n).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function Gl(e){return'href="'+bt(e)+'"'}function qn(e){return'link[rel="stylesheet"]['+e+"]"}function bm(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function mg(e,t,a,l){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?l.loading=1:(t=e.createElement("link"),l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2}),$e(t,"link",a),Xe(t),e.head.appendChild(t))}function Yl(e){return'[src="'+bt(e)+'"]'}function Gn(e){return"script[async]"+e}function xm(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+bt(a.href)+'"]');if(l)return t.instance=l,Xe(l),l;var n=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Xe(l),$e(l,"style",n),cr(l,a.precedence,e),t.instance=l;case"stylesheet":n=Gl(a.href);var i=e.querySelector(qn(n));if(i)return t.state.loading|=4,t.instance=i,Xe(i),i;l=bm(a),(n=At.get(n))&&Vc(l,n),i=(e.ownerDocument||e).createElement("link"),Xe(i);var s=i;return s._p=new Promise(function(p,S){s.onload=p,s.onerror=S}),$e(i,"link",l),t.state.loading|=4,cr(i,a.precedence,e),t.instance=i;case"script":return i=Yl(a.src),(n=e.querySelector(Gn(i)))?(t.instance=n,Xe(n),n):(l=a,(n=At.get(i))&&(l=y({},a),Xc(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),Xe(n),$e(n,"link",l),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,cr(l,a.precedence,e));return t.instance}function cr(e,t,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,i=n,s=0;s<l.length;s++){var p=l[s];if(p.dataset.precedence===t)i=p;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Vc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Xc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ur=null;function Sm(e,t,a){if(ur===null){var l=new Map,n=ur=new Map;n.set(a,l)}else n=ur,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var i=a[n];if(!(i[Il]||i[We]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(t)||"";s=e+s;var p=l.get(s);p?p.push(i):l.set(s,[i])}}return l}function Em(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function pg(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function wm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Yn=null;function hg(){}function vg(e,t,a){if(Yn===null)throw Error(u(475));var l=Yn;if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var n=Gl(a.href),i=e.querySelector(qn(n));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(l.count++,l=sr.bind(l),e.then(l,l)),t.state.loading|=4,t.instance=i,Xe(i);return}i=e.ownerDocument||e,a=bm(a),(n=At.get(n))&&Vc(a,n),i=i.createElement("link"),Xe(i);var s=i;s._p=new Promise(function(p,S){s.onload=p,s.onerror=S}),$e(i,"link",a),t.instance=i}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(l.count++,t=sr.bind(l),e.addEventListener("load",t),e.addEventListener("error",t))}}function gg(){if(Yn===null)throw Error(u(475));var e=Yn;return e.stylesheets&&e.count===0&&Qc(e,e.stylesheets),0<e.count?function(t){var a=setTimeout(function(){if(e.stylesheets&&Qc(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a)}}:null}function sr(){if(this.count--,this.count===0){if(this.stylesheets)Qc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var fr=null;function Qc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,fr=new Map,t.forEach(yg,e),fr=null,sr.call(e))}function yg(e,t){if(!(t.state.loading&4)){var a=fr.get(e);if(a)var l=a.get(null);else{a=new Map,fr.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var s=n[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),l=s)}l&&a.set(null,l)}n=t.instance,s=n.getAttribute("data-precedence"),i=a.get(s)||l,i===l&&a.set(null,n),a.set(s,n),this.count++,l=sr.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var Vn={$$typeof:P,Provider:null,Consumer:null,_currentValue:_,_currentValue2:_,_threadCount:0};function bg(e,t,a,l,n,i,s,p){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=qr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qr(0),this.hiddenUpdates=qr(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=p,this.incompleteTransitions=new Map}function Tm(e,t,a,l,n,i,s,p,S,D,N,H){return e=new bg(e,t,a,s,p,S,D,H),t=1,i===!0&&(t|=24),i=st(3,null,null,t),e.current=i,i.stateNode=e,t=Ao(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:l,isDehydrated:a,cache:t},Co(i),e}function jm(e){return e?(e=bl,e):bl}function Am(e,t,a,l,n,i){n=jm(n),l.context===null?l.context=n:l.pendingContext=n,l=pa(t),l.payload={element:a},i=i===void 0?null:i,i!==null&&(l.callback=i),a=ha(e,l,t),a!==null&&(ht(a,e,t),bn(a,e,t))}function Mm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Zc(e,t){Mm(e,t),(e=e.alternate)&&Mm(e,t)}function Rm(e){if(e.tag===13){var t=yl(e,67108864);t!==null&&ht(t,e,67108864),Zc(e,67108864)}}var dr=!0;function xg(e,t,a,l){var n=R.T;R.T=null;var i=U.p;try{U.p=2,Kc(e,t,a,l)}finally{U.p=i,R.T=n}}function Sg(e,t,a,l){var n=R.T;R.T=null;var i=U.p;try{U.p=8,Kc(e,t,a,l)}finally{U.p=i,R.T=n}}function Kc(e,t,a,l){if(dr){var n=Jc(l);if(n===null)Nc(e,t,l,mr,a),Cm(e,l);else if(wg(n,e,t,a,l))l.stopPropagation();else if(Cm(e,l),t&4&&-1<Eg.indexOf(e)){for(;n!==null;){var i=rl(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=Ha(i.pendingLanes);if(s!==0){var p=i;for(p.pendingLanes|=2,p.entangledLanes|=2;s;){var S=1<<31-ct(s);p.entanglements[1]|=S,s&=~S}Vt(i),(ye&6)===0&&($i=Ut()+500,Hn(0))}}break;case 13:p=yl(i,2),p!==null&&ht(p,i,2),Fi(),Zc(i,2)}if(i=Jc(l),i===null&&Nc(e,t,l,mr,a),i===n)break;n=i}n!==null&&l.stopPropagation()}else Nc(e,t,l,null,a)}}function Jc(e){return e=Fr(e),Pc(e)}var mr=null;function Pc(e){if(mr=null,e=il(e),e!==null){var t=d(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=g(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return mr=e,null}function Dm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(oh()){case Yu:return 2;case Vu:return 8;case ii:case ch:return 32;case Xu:return 268435456;default:return 32}default:return 32}}var $c=!1,Ra=null,Da=null,Ca=null,Xn=new Map,Qn=new Map,Oa=[],Eg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Cm(e,t){switch(e){case"focusin":case"focusout":Ra=null;break;case"dragenter":case"dragleave":Da=null;break;case"mouseover":case"mouseout":Ca=null;break;case"pointerover":case"pointerout":Xn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Qn.delete(t.pointerId)}}function Zn(e,t,a,l,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:i,targetContainers:[n]},t!==null&&(t=rl(t),t!==null&&Rm(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function wg(e,t,a,l,n){switch(t){case"focusin":return Ra=Zn(Ra,e,t,a,l,n),!0;case"dragenter":return Da=Zn(Da,e,t,a,l,n),!0;case"mouseover":return Ca=Zn(Ca,e,t,a,l,n),!0;case"pointerover":var i=n.pointerId;return Xn.set(i,Zn(Xn.get(i)||null,e,t,a,l,n)),!0;case"gotpointercapture":return i=n.pointerId,Qn.set(i,Zn(Qn.get(i)||null,e,t,a,l,n)),!0}return!1}function Om(e){var t=il(e.target);if(t!==null){var a=d(t);if(a!==null){if(t=a.tag,t===13){if(t=g(a),t!==null){e.blockedOn=t,vh(e.priority,function(){if(a.tag===13){var l=pt();l=Gr(l);var n=yl(a,l);n!==null&&ht(n,a,l),Zc(a,l)}});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function pr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Jc(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);Wr=l,a.target.dispatchEvent(l),Wr=null}else return t=rl(a),t!==null&&Rm(t),e.blockedOn=a,!1;t.shift()}return!0}function _m(e,t,a){pr(e)&&a.delete(t)}function Tg(){$c=!1,Ra!==null&&pr(Ra)&&(Ra=null),Da!==null&&pr(Da)&&(Da=null),Ca!==null&&pr(Ca)&&(Ca=null),Xn.forEach(_m),Qn.forEach(_m)}function hr(e,t){e.blockedOn===t&&(e.blockedOn=null,$c||($c=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Tg)))}var vr=null;function zm(e){vr!==e&&(vr=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){vr===e&&(vr=null);for(var t=0;t<e.length;t+=3){var a=e[t],l=e[t+1],n=e[t+2];if(typeof l!="function"){if(Pc(l||a)===null)continue;break}var i=rl(a);i!==null&&(e.splice(t,3),t-=3,Po(i,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function Kn(e){function t(S){return hr(S,e)}Ra!==null&&hr(Ra,e),Da!==null&&hr(Da,e),Ca!==null&&hr(Ca,e),Xn.forEach(t),Qn.forEach(t);for(var a=0;a<Oa.length;a++){var l=Oa[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Oa.length&&(a=Oa[0],a.blockedOn===null);)Om(a),a.blockedOn===null&&Oa.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],i=a[l+1],s=n[tt]||null;if(typeof i=="function")s||zm(a);else if(s){var p=null;if(i&&i.hasAttribute("formAction")){if(n=i,s=i[tt]||null)p=s.formAction;else if(Pc(n)!==null)continue}else p=s.action;typeof p=="function"?a[l+1]=p:(a.splice(l,3),l-=3),zm(a)}}}function Wc(e){this._internalRoot=e}gr.prototype.render=Wc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var a=t.current,l=pt();Am(a,l,e,t,null,null)},gr.prototype.unmount=Wc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Am(e.current,2,null,e,null,null),Fi(),t[nl]=null}};function gr(e){this._internalRoot=e}gr.prototype.unstable_scheduleHydration=function(e){if(e){var t=Pu();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Oa.length&&t!==0&&t<Oa[a].priority;a++);Oa.splice(a,0,e),a===0&&Om(e)}};var Nm=c.version;if(Nm!=="19.1.0")throw Error(u(527,Nm,"19.1.0"));U.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=v(t),e=e!==null?h(e):null,e=e===null?null:e.stateNode,e};var jg={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:R,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"){var yr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yr.isDisabled&&yr.supportsFiber)try{$l=yr.inject(jg),ot=yr}catch(e){}}return Pn.createRoot=function(e,t){if(!f(e))throw Error(u(299));var a=!1,l="",n=$f,i=Wf,s=Ff,p=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(p=t.unstable_transitionCallbacks)),t=Tm(e,1,!1,null,null,a,l,n,i,s,p,null),e[nl]=t.current,zc(e),new Wc(t)},Pn.hydrateRoot=function(e,t,a){if(!f(e))throw Error(u(299));var l=!1,n="",i=$f,s=Wf,p=Ff,S=null,D=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(p=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(S=a.unstable_transitionCallbacks),a.formState!==void 0&&(D=a.formState)),t=Tm(e,1,!0,t,a!=null?a:null,l,n,i,s,p,S,D),t.context=jm(null),a=t.current,l=pt(),l=Gr(l),n=pa(l),n.callback=null,ha(a,n,l),a=l,t.current.lanes=a,Fl(t,a),Vt(t),e[nl]=t.current,zc(e),new gr(t)},Pn.version="19.1.0",Pn}var Zm;function Bg(){if(Zm)return tu.exports;Zm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(c){console.error(c)}}return r(),tu.exports=Hg(),tu.exports}var Ug=Bg();const kg=al(Ug);/**
 * react-router v7.18.8
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Dr=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,hp=/^[\\/]{2}/;function qg(r,c){return c+r.replace(/\\/g,"/")}var Km="popstate";function Jm(r){return typeof r=="object"&&r!=null&&"pathname"in r&&"search"in r&&"hash"in r&&"state"in r&&"key"in r}function Gg(r={}){function c(f,d){let{pathname:g="/",search:x="",hash:v=""}=ll(f.location.hash.substring(1));return!g.startsWith("/")&&!g.startsWith(".")&&(g="/"+g),Su("",{pathname:g,search:x,hash:v},d.state&&d.state.usr||null,d.state&&d.state.key||"default")}function o(f,d){let g=f.document.querySelector("base"),x="";if(g&&g.getAttribute("href")){let v=f.location.href,h=v.indexOf("#");x=h===-1?v:v.slice(0,h)}return x+"#"+(typeof d=="string"?d:Zl(d))}function u(f,d){Lt(f.pathname.charAt(0)==="/",`relative pathnames are not supported in hash history.push(${JSON.stringify(d)})`)}return Vg(c,o,u,r)}function Oe(r,c){if(r===!1||r===null||typeof r=="undefined")throw new Error(c)}function Lt(r,c){if(!r){typeof console!="undefined"&&console.warn(c);try{throw new Error(c)}catch(o){}}}function Yg(){return Math.random().toString(36).substring(2,10)}function Pm(r,c){return{usr:r.state,key:r.key,idx:c,masked:r.mask?{pathname:r.pathname,search:r.search,hash:r.hash}:void 0}}function Su(r,c,o=null,u,f){return we(W({pathname:typeof r=="string"?r:r.pathname,search:"",hash:""},typeof c=="string"?ll(c):c),{state:o,key:c&&c.key||u||Yg(),mask:f})}function Zl({pathname:r="/",search:c="",hash:o=""}){return c&&c!=="?"&&(r+=c.charAt(0)==="?"?c:"?"+c),o&&o!=="#"&&(r+=o.charAt(0)==="#"?o:"#"+o),r}function ll(r){let c={};if(r){let o=r.indexOf("#");o>=0&&(c.hash=r.substring(o),r=r.substring(0,o));let u=r.indexOf("?");u>=0&&(c.search=r.substring(u),r=r.substring(0,u)),r&&(c.pathname=r)}return c}function Vg(r,c,o,u={}){let{window:f=document.defaultView,v5Compat:d=!1}=u,g=f.history,x="POP",v=null,h=y();h==null&&(h=0,g.replaceState(we(W({},g.state),{idx:h}),""));function y(){return(g.state||{idx:null}).idx}function T(){x="POP";let Y=y(),q=Y==null?null:Y-h;h=Y,v&&v({action:x,location:Q.location,delta:q})}function M(Y,q){x="PUSH";let F=Jm(Y)?Y:Su(Q.location,Y,q);o&&o(F,Y),h=y()+1;let P=Pm(F,h),le=Q.createHref(F.mask||F);try{g.pushState(P,"",le)}catch(Z){if(Z instanceof DOMException&&Z.name==="DataCloneError")throw Z;f.location.assign(le)}d&&v&&v({action:x,location:Q.location,delta:1})}function B(Y,q){x="REPLACE";let F=Jm(Y)?Y:Su(Q.location,Y,q);o&&o(F,Y),h=y();let P=Pm(F,h),le=Q.createHref(F.mask||F);g.replaceState(P,"",le),d&&v&&v({action:x,location:Q.location,delta:0})}function k(Y){return Xg(f,Y)}let Q={get action(){return x},get location(){return r(f,g)},listen(Y){if(v)throw new Error("A history only accepts one active listener");return f.addEventListener(Km,T),v=Y,()=>{f.removeEventListener(Km,T),v=null}},createHref(Y){return c(f,Y)},createURL:k,encodeLocation(Y){let q=k(Y);return{pathname:q.pathname,search:q.search,hash:q.hash}},push:M,replace:B,go(Y){return g.go(Y)}};return Q}function Xg(r,c,o=!1){let u="http://localhost";r&&(u=r.location.origin!=="null"?r.location.origin:r.location.href),Oe(u,"No window.location.(origin|href) available to create URL");let f=typeof c=="string"?c:Zl(c);return f=f.replace(/ $/,"%20"),!o&&hp.test(f)&&(f=u+f),new URL(f,u)}var Eu=new URL("http://localhost");function vp(r){if(r.createURL)return r.createURL("/");try{return new URL(r.createHref("/"),Eu)}catch(c){return Eu}}function iu(r,c){return r.origin===c.origin&&(r.origin!=="null"||r.protocol===c.protocol&&r.host===c.host)}var Qg=/^\/\/[^\\/]/;function $m(r){return Qg.test(r.replace(/[\t\n\r]/g,""))}function gp(r,c){if(r.startsWith("//"))return $m(r);let o=c.protocol.toLowerCase();if(!r.toLowerCase().startsWith(o))return!1;let u=r.slice(o.length);return c.host===""||u.startsWith("//")&&$m(u)}function yp(r){let c=r.replace(/[\t\n\r]/g,""),o=0;for(;c.charCodeAt(o)<=32;)o++;if(c=c.slice(o),!Dr.test(c))return;let u;try{u=new URL(r,Eu)}catch(f){return}if(!gp(r,u))throw new Error("External navigation is not allowed")}function bp(r,c,o,u){let f=null;try{f=r==null?null:new URL(r,o)}catch(v){}let d=new URL(c,o),g=f!=null&&!iu(f,o),x=!iu(d,o);if(u==="reject"){if(g||x)throw new Error("External navigation is not allowed")}else if(x&&(f==null||!gp(r,f)||!iu(f,d)))throw new Error("External navigation is not allowed")}function xp(r,c,o="/"){return Zg(r,c,o,!1)}function Zg(r,c,o,u,f){let d=typeof c=="string"?ll(c):c,g=oa(d.pathname||"/",o);if(g==null)return null;let x=Kg(r),v=null,h=iy(g);for(let y=0;v==null&&y<x.length;++y)v=ly(x[y],h,u);return v}function Kg(r){let c=Sp(r);return Jg(c),c}function Sp(r,c=[],o=[],u="",f=!1){let d=(g,x,v=f,h)=>{let y={relativePath:h===void 0?g.path||"":h,caseSensitive:g.caseSensitive===!0,childrenIndex:x,route:g};if(y.relativePath.startsWith("/")){if(!y.relativePath.startsWith(u)&&v)return;Oe(y.relativePath.startsWith(u),`Absolute route path "${y.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),y.relativePath=y.relativePath.slice(u.length)}let T=Nt([u,y.relativePath]),M=o.concat(y);g.children&&g.children.length>0&&(Oe(g.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${T}".`),Sp(g.children,c,M,T,v)),!(g.path==null&&!g.index)&&c.push({path:T,score:ty(T,g.index),routesMeta:M.map((B,k)=>{let[Q,Y]=Tp(B.relativePath,B.caseSensitive,k===M.length-1);return we(W({},B),{matcher:Q,compiledParams:Y})})})};return r.forEach((g,x)=>{var v;if(ny(g,o),g.path===""||!((v=g.path)!=null&&v.includes("?")))d(g,x);else for(let h of Ep(g.path))d(g,x,!0,h)}),c}function Ep(r){let c=r.split("/");if(c.length===0)return[];let[o,...u]=c,f=o.endsWith("?"),d=o.replace(/\?$/,"");if(u.length===0)return f?[d,""]:[d];let g=Ep(u.join("/")),x=[];return x.push(...g.map(v=>v===""?d:[d,v].join("/"))),f&&x.push(...g),x.map(v=>r.startsWith("/")&&v===""?"/":v)}function Jg(r){r.sort((c,o)=>c.score!==o.score?o.score-c.score:ay(c.routesMeta.map(u=>u.childrenIndex),o.routesMeta.map(u=>u.childrenIndex)))}var Pg=/^:[\w-]+$/,$g=3,Wg=2,Fg=1,Ig=10,ey=-2,Wm=r=>r==="*";function ty(r,c){let o=r.split("/"),u=o.length;return o.some(Wm)&&(u+=ey),c&&(u+=Wg),o.filter(f=>!Wm(f)).reduce((f,d)=>f+(Pg.test(d)?$g:d===""?Fg:Ig),u)}function ay(r,c){return r.length===c.length&&r.slice(0,-1).every((u,f)=>u===c[f])?r[r.length-1]-c[c.length-1]:0}function ly(r,c,o=!1){let{routesMeta:u}=r,f={},d="/",g=[];for(let x=0;x<u.length;++x){let v=u[x],h=x===u.length-1,y=d==="/"?c:c.slice(d.length)||"/",T={path:v.relativePath,caseSensitive:v.caseSensitive,end:h},M=v.matcher&&v.compiledParams?wp(T,y,v.matcher,v.compiledParams):Rr(T,y),B=v.route;if(!M&&h&&o&&!u[u.length-1].route.index&&(M=Rr({path:v.relativePath,caseSensitive:v.caseSensitive,end:!1},y)),!M)return null;Object.assign(f,M.params),g.push({params:f,pathname:Nt([d,M.pathname]),pathnameBase:cy(Nt([d,M.pathnameBase])),route:B}),M.pathnameBase!=="/"&&(d=Nt([d,M.pathnameBase]))}return g}var Mr=12;function ny(r,c){let o=wu(r.path);for(let u of c)o+=wu(u.route.path);Oe(o<=Mr,`Route path ${JSON.stringify(r.path)} exceeds the limit of ${Mr} optional segments, counting its parent routes.`)}function wu(r){return r?r.split("?").length-1:0}function Rr(r,c){typeof r=="string"&&(r={path:r,caseSensitive:!1,end:!0});let{path:o}=r;if(wu(o)>Mr)throw new Error(`Path pattern ${JSON.stringify(o)} exceeds the limit of ${Mr} optional segments.`);let[u,f]=Tp(o,r.caseSensitive,r.end);return wp(r,c,u,f)}function wp(r,c,o,u){let f=c.match(o);if(!f)return null;let d=f[0],g=Kl(d,1),x=f.slice(1);return{params:u.reduce((h,{paramName:y,isOptional:T},M)=>{if(y==="*"){let k=x[M]||"";g=Kl(d.slice(0,d.length-k.length),1)}const B=x[M];return T&&!B?h[y]=void 0:h[y]=(B||"").replace(/%2F/g,"/"),h},{}),pathname:d,pathnameBase:g,pattern:r}}function Tp(r,c=!1,o=!0){Lt(r==="*"||!r.endsWith("*")||r.endsWith("/*"),`Route path "${r}" will be treated as if it were "${r.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${r.replace(/\*$/,"/*")}".`);let u=[],f="^"+r.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(g,x,v,h,y)=>{if(u.push({paramName:x,isOptional:v!=null}),v){let T=y.charAt(h+g.length);return T&&T!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return r.endsWith("*")?(u.push({paramName:"*"}),f+=r==="*"||r==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):o?f+="\\/*$":r!==""&&r!=="/"&&(f+="(?:(?=\\/|$))"),[new RegExp(f,c?void 0:"i"),u]}function iy(r){try{return r.split("/").map(c=>decodeURIComponent(c).replace(/\//g,"%2F")).join("/")}catch(c){return Lt(!1,`The URL path "${r}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${c}).`),r}}function oa(r,c){if(c==="/")return r;if(!r.toLowerCase().startsWith(c.toLowerCase()))return null;let o=c.endsWith("/")?c.length-1:c.length,u=r.charAt(o);return u&&u!=="/"?null:r.slice(o)||"/"}function ry(r,c="/"){let{pathname:o,search:u="",hash:f=""}=typeof r=="string"?ll(r):r,d;return o?(o=Ap(o),o.startsWith("/")||o.startsWith("\\")?d=Fm(o.substring(1),"/"):d=Fm(o,c)):d=c,{pathname:d,search:uy(u),hash:sy(f)}}function Fm(r,c){let o=Kl(c).split("/");return r.split("/").forEach(f=>{f===".."?o.length>1&&o.pop():f!=="."&&o.push(f)}),o.length>1?o.join("/"):"/"}function ru(r,c,o,u){return`Cannot include a '${r}' character in a manually specified \`to.${c}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${o}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function oy(r){return r.filter((c,o)=>o===0||c.route.path&&c.route.path.length>0)}function jp(r){let c=oy(r);return c.map((o,u)=>u===c.length-1?o.pathname:o.pathnameBase)}function _u(r,c,o,u=!1){let f;typeof r=="string"?f=ll(r):(f=W({},r),Oe(!f.pathname||!f.pathname.includes("?"),ru("?","pathname","search",f)),Oe(!f.pathname||!f.pathname.includes("#"),ru("#","pathname","hash",f)),Oe(!f.search||!f.search.includes("#"),ru("#","search","hash",f)));let d=r===""||f.pathname==="",g=d?"/":f.pathname,x;if(g==null)x=o;else{let T=c.length-1;if(!u&&g.startsWith("..")){let M=g.split("/");for(;M[0]==="..";)M.shift(),T-=1;f.pathname=M.join("/")}x=T>=0?c[T]:"/"}let v=ry(f,x),h=g&&g!=="/"&&g.endsWith("/"),y=(d||g===".")&&o.endsWith("/");return!v.pathname.endsWith("/")&&(h||y)&&(v.pathname+="/"),v}var Ap=r=>r.replace(/[\\/]{2,}/g,"/"),Nt=r=>Ap(r.join("/"));function Kl(r,c=0){let o=r.length;for(;o>c&&r.charCodeAt(o-1)===47;)o--;return o===r.length?r:r.slice(0,o)}var cy=r=>Kl(r).replace(/^\/*/,"/"),uy=r=>!r||r==="?"?"":r.startsWith("?")?r:"?"+r,sy=r=>!r||r==="#"?"":r.startsWith("#")?r:"#"+r,fy=class{constructor(r,c,o,u=!1){this.status=r,this.statusText=c||"",this.internal=u,o instanceof Error?(this.data=o.toString(),this.error=o):this.data=o}};function dy(r){return r!=null&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.internal=="boolean"&&"data"in r}function my(r){let c=r.map(o=>o.route.path).filter(Boolean);return Nt(c)||"/"}var Mp=typeof window!="undefined"&&typeof window.document!="undefined"&&typeof window.document.createElement!="undefined";function Rp(r,c){let o=r;if(typeof o!="string"||!Dr.test(o))return{absoluteURL:void 0,isExternal:!1,to:o};let u=o,f=!1;if(Mp)try{let d=new URL(window.location.href),g=hp.test(o)?new URL(qg(o,d.protocol)):new URL(o),x=oa(g.pathname,c);g.origin===d.origin&&x!=null?o=x+g.search+g.hash:f=!0}catch(d){Lt(!1,`<Link to="${o}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:u,isExternal:f,to:o}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Dp=["POST","PUT","PATCH","DELETE"];new Set(Dp);var py=["GET",...Dp];new Set(py);var hy=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function vy(r){try{return hy.includes(new URL(r).protocol)}catch(c){return!1}}var Jl=w.createContext(null);Jl.displayName="DataRouter";var Cr=w.createContext(null);Cr.displayName="DataRouterState";var Cp=w.createContext(!1);function gy(){return w.useContext(Cp)}var Op=w.createContext({isTransitioning:!1});Op.displayName="ViewTransition";var yy=w.createContext(new Map);yy.displayName="Fetchers";var by=w.createContext(null);by.displayName="Await";var Rt=w.createContext(null);Rt.displayName="Navigation";var ti=w.createContext(null);ti.displayName="Location";var Ht=w.createContext({outlet:null,matches:[],isDataRoute:!1});Ht.displayName="Route";var zu=w.createContext(null);zu.displayName="RouteError";var _p="REACT_ROUTER_ERROR",xy="REDIRECT",Sy="ROUTE_ERROR_RESPONSE";function Ey(r){if(r.startsWith(`${_p}:${xy}:{`))try{let c=JSON.parse(r.slice(28));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string"&&typeof c.location=="string"&&typeof c.reloadDocument=="boolean"&&typeof c.replace=="boolean")return c}catch(c){}}function wy(r){if(r.startsWith(`${_p}:${Sy}:{`))try{let c=JSON.parse(r.slice(40));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string")return new fy(c.status,c.statusText,c.data)}catch(c){}}function Ty(r,{relative:c}={}){Oe(ai(),"useHref() may be used only in the context of a <Router> component.");let{basename:o,navigator:u}=w.useContext(Rt),{hash:f,pathname:d,search:g}=li(r,{relative:c}),x=d;return o!=="/"&&(x=d==="/"?o:Nt([o,d])),u.createHref({pathname:x,search:g,hash:f})}function ai(){return w.useContext(ti)!=null}function Bt(){return Oe(ai(),"useLocation() may be used only in the context of a <Router> component."),w.useContext(ti).location}var zp="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Np(r){w.useContext(Rt).static||w.useLayoutEffect(r)}function jy(){let{isDataRoute:r}=w.useContext(Ht);return r?Gy():Ay()}function Ay(){Oe(ai(),"useNavigate() may be used only in the context of a <Router> component.");let r=w.useContext(Jl),{basename:c,navigator:o}=w.useContext(Rt),{matches:u}=w.useContext(Ht),{pathname:f}=Bt(),d=JSON.stringify(jp(u)),g=w.useRef(!1);return Np(()=>{g.current=!0}),w.useCallback((v,h={})=>{if(Lt(g.current,zp),!g.current)return;if(typeof v=="number"){o.go(v);return}let y=_u(v,JSON.parse(d),f,h.relative==="path");r==null&&c!=="/"&&(y.pathname=y.pathname==="/"?c:Nt([c,y.pathname])),bp(typeof v=="string"?v:Zl(v),o.createHref(y),vp(o),"reject"),(h.replace?o.replace:o.push)(y,h.state,h)},[c,o,d,f,r])}var My=w.createContext(null);function Ry(r){let c=w.useContext(Ht).outlet;return w.useMemo(()=>c&&w.createElement(My.Provider,{value:r},c),[c,r])}function Dy(){var o;let{matches:r}=w.useContext(Ht),c=r[r.length-1];return(o=c==null?void 0:c.params)!=null?o:{}}function li(r,{relative:c}={}){let{matches:o}=w.useContext(Ht),{pathname:u}=Bt(),f=JSON.stringify(jp(o));return w.useMemo(()=>_u(r,JSON.parse(f),u,c==="path"),[r,f,u,c])}function Cy(r,c){return Lp(r,c)}function Lp(r,c,o){var Y;Oe(ai(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=w.useContext(Rt),{matches:f}=w.useContext(Ht),d=f[f.length-1],g=d?d.params:{},x=d?d.pathname:"/",v=d?d.pathnameBase:"/",h=d&&d.route;{let q=h&&h.path||"";Bp(x,!h||q.endsWith("*")||q.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${x}" (under <Route path="${q}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${q}"> to <Route path="${q==="/"?"*":`${q}/*`}">.`)}let y=Bt(),T;if(c){let q=typeof c=="string"?ll(c):c;Oe(v==="/"||((Y=q.pathname)==null?void 0:Y.startsWith(v)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${v}" but pathname "${q.pathname}" was given in the \`location\` prop.`),T=q}else T=y;let M=T.pathname||"/",B=M;if(v!=="/"){let q=v.replace(/^\//,"").split("/");B="/"+M.replace(/^\//,"").split("/").slice(q.length).join("/")}let k=o&&o.state.matches.length?o.state.matches.map(q=>Object.assign(q,{route:o.manifest[q.route.id]||q.route})):xp(r,{pathname:B});Lt(h||k!=null,`No routes matched location "${T.pathname}${T.search}${T.hash}" `),Lt(k==null||k[k.length-1].route.element!==void 0||k[k.length-1].route.Component!==void 0||k[k.length-1].route.lazy!==void 0,`Matched leaf route at location "${T.pathname}${T.search}${T.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let Q=Ly(k&&k.map(q=>Object.assign({},q,{params:Object.assign({},g,q.params),pathname:Nt([v,u.encodeLocation?u.encodeLocation(q.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:q.pathname]),pathnameBase:q.pathnameBase==="/"?v:Nt([v,u.encodeLocation?u.encodeLocation(q.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:q.pathnameBase])})),f,o);return c&&Q?w.createElement(ti.Provider,{value:{location:W({pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0},T),navigationType:"POP"}},Q):Q}function Oy(){let r=qy(),c=dy(r)?`${r.status} ${r.statusText}`:r instanceof Error?r.message:JSON.stringify(r),o=r instanceof Error?r.stack:null,u="rgba(200,200,200, 0.5)",f={padding:"0.5rem",backgroundColor:u},d={padding:"2px 4px",backgroundColor:u},g=null;return console.error("Error handled by React Router default ErrorBoundary:",r),g=w.createElement(w.Fragment,null,w.createElement("p",null,"💿 Hey developer 👋"),w.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",w.createElement("code",{style:d},"ErrorBoundary")," or"," ",w.createElement("code",{style:d},"errorElement")," prop on your route.")),w.createElement(w.Fragment,null,w.createElement("h2",null,"Unexpected Application Error!"),w.createElement("h3",{style:{fontStyle:"italic"}},c),o?w.createElement("pre",{style:f},o):null,g)}var _y=w.createElement(Oy,null),Hp=class extends w.Component{constructor(r){super(r),this.state={location:r.location,revalidation:r.revalidation,error:r.error}}static getDerivedStateFromError(r){return{error:r}}static getDerivedStateFromProps(r,c){return c.location!==r.location||c.revalidation!=="idle"&&r.revalidation==="idle"?{error:r.error,location:r.location,revalidation:r.revalidation}:{error:r.error!==void 0?r.error:c.error,location:c.location,revalidation:r.revalidation||c.revalidation}}componentDidCatch(r,c){this.props.onError?this.props.onError(r,c):console.error("React Router caught the following error during render",r)}render(){let r=this.state.error;if(this.context&&typeof r=="object"&&r&&"digest"in r&&typeof r.digest=="string"){const o=wy(r.digest);o&&(r=o)}let c=r!==void 0?w.createElement(Ht.Provider,{value:this.props.routeContext},w.createElement(zu.Provider,{value:r,children:this.props.component})):this.props.children;return this.context?w.createElement(zy,{error:r},c):c}};Hp.contextType=Cp;var ou=new WeakMap;function zy({children:r,error:c}){let{basename:o,navigator:u}=w.useContext(Rt);if(typeof c=="object"&&c&&"digest"in c&&typeof c.digest=="string"){let f=Ey(c.digest);if(f){let d=ou.get(c);if(d)throw d;let g=Rp(f.location,o),x=g.absoluteURL||g.to;if(bp(f.location,x,vp(u),"allow-explicit"),vy(x))throw new Error("Invalid redirect location");if(Mp&&!ou.get(c))if(g.isExternal||f.reloadDocument)window.location.href=x;else{const v=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(g.to,{replace:f.replace}));throw ou.set(c,v),v}return w.createElement("meta",{httpEquiv:"refresh",content:`0;url=${x}`})}}return r}function Ny({routeContext:r,match:c,children:o}){let u=w.useContext(Jl);return u&&u.static&&u.staticContext&&(c.route.errorElement||c.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=c.route.id),w.createElement(Ht.Provider,{value:r},o)}function Ly(r,c=[],o){let u=o==null?void 0:o.state;if(r==null){if(!u)return null;if(u.errors)r=u.matches;else if(c.length===0&&!u.initialized&&u.matches.length>0)r=u.matches;else return null}let f=r,d=u==null?void 0:u.errors;if(d!=null){let y=f.findIndex(T=>T.route.id&&(d==null?void 0:d[T.route.id])!==void 0);Oe(y>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`),f=f.slice(0,Math.min(f.length,y+1))}let g=!1,x=-1;if(o&&u){g=u.renderFallback;for(let y=0;y<f.length;y++){let T=f[y];if((T.route.HydrateFallback||T.route.hydrateFallbackElement)&&(x=y),T.route.id){let{loaderData:M,errors:B}=u,k=T.route.loader&&!M.hasOwnProperty(T.route.id)&&(!B||B[T.route.id]===void 0);if(T.route.lazy||k){o.isStatic&&(g=!0),x>=0?f=f.slice(0,x+1):f=[f[0]];break}}}}let v=o==null?void 0:o.onError,h=u&&v?(y,T)=>{var M,B,k;v(y,{location:u.location,params:(k=(B=(M=u.matches)==null?void 0:M[0])==null?void 0:B.params)!=null?k:{},pattern:my(u.matches),errorInfo:T})}:void 0;return f.reduceRight((y,T,M)=>{let B,k=!1,Q=null,Y=null;u&&(B=d&&T.route.id?d[T.route.id]:void 0,Q=T.route.errorElement||_y,g&&(x<0&&M===0?(Bp("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),k=!0,Y=null):x===M&&(k=!0,Y=T.route.hydrateFallbackElement||null)));let q=c.concat(f.slice(0,M+1)),F=()=>{let P;return B?P=Q:k?P=Y:T.route.Component?P=w.createElement(T.route.Component,null):T.route.element?P=T.route.element:P=y,w.createElement(Ny,{match:T,routeContext:{outlet:y,matches:q,isDataRoute:u!=null},children:P})};return u&&(T.route.ErrorBoundary||T.route.errorElement||M===0)?w.createElement(Hp,{location:u.location,revalidation:u.revalidation,component:Q,error:B,children:F(),routeContext:{outlet:null,matches:q,isDataRoute:!0},onError:h}):F()},null)}function Nu(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Hy(r){let c=w.useContext(Jl);return Oe(c,Nu(r)),c}function By(r){let c=w.useContext(Cr);return Oe(c,Nu(r)),c}function Uy(r){let c=w.useContext(Ht);return Oe(c,Nu(r)),c}function Lu(r){let c=Uy(r),o=c.matches[c.matches.length-1];return Oe(o.route.id,`${r} can only be used on routes that contain a unique "id"`),o.route.id}function ky(){return Lu("useRouteId")}function qy(){var u;let r=w.useContext(zu),c=By("useRouteError"),o=Lu("useRouteError");return r!==void 0?r:(u=c.errors)==null?void 0:u[o]}function Gy(){let{router:r}=Hy("useNavigate"),c=Lu("useNavigate"),o=w.useRef(!1);return Np(()=>{o.current=!0}),w.useCallback((g,...x)=>ze(this,[g,...x],function*(f,d={}){Lt(o.current,zp),o.current&&(typeof f=="number"?yield r.navigate(f):yield r.navigate(f,W({fromRouteId:c},d)))}),[r,c])}var Im={};function Bp(r,c,o){!c&&!Im[r]&&(Im[r]=!0,Lt(!1,o))}w.memo(Yy);function Yy({routes:r,manifest:c,future:o,state:u,isStatic:f,onError:d}){return Lp(r,void 0,{manifest:c,state:u,isStatic:f,onError:d})}function Vy(r){return Ry(r.context)}function el(r){Oe(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Xy({basename:r="/",children:c=null,location:o,navigationType:u="POP",navigator:f,static:d=!1,useTransitions:g}){Oe(!ai(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let x=r.replace(/^\/*/,"/"),v=w.useMemo(()=>({basename:x,navigator:f,static:d,useTransitions:g,future:{}}),[x,f,d,g]);typeof o=="string"&&(o=ll(o));let{pathname:h="/",search:y="",hash:T="",state:M=null,key:B="default",mask:k}=o,Q=w.useMemo(()=>{let Y=oa(h,x);return Y==null?null:{location:{pathname:Y,search:y,hash:T,state:M,key:B,mask:k},navigationType:u}},[x,h,y,T,M,B,u,k]);return Lt(Q!=null,`<Router basename="${x}"> is not able to match the URL "${h}${y}${T}" because it does not start with the basename, so the <Router> won't render anything.`),Q==null?null:w.createElement(Rt.Provider,{value:v},w.createElement(ti.Provider,{children:c,value:Q}))}function Qy({children:r,location:c}){return Cy(Tu(r),c)}function Tu(r,c=[]){let o=[];return w.Children.forEach(r,(u,f)=>{if(!w.isValidElement(u))return;let d=[...c,f];if(u.type===w.Fragment){o.push.apply(o,Tu(u.props.children,d));return}Oe(u.type===el,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Oe(!u.props.index||!u.props.children,"An index route cannot have child routes.");let g={id:u.props.id||d.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,middleware:u.props.middleware,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(g.children=Tu(u.props.children,d)),o.push(g)}),o}var Er="get",wr="application/x-www-form-urlencoded";function Or(r){return typeof HTMLElement!="undefined"&&r instanceof HTMLElement}function Zy(r){return Or(r)&&r.tagName.toLowerCase()==="button"}function Ky(r){return Or(r)&&r.tagName.toLowerCase()==="form"}function Jy(r){return Or(r)&&r.tagName.toLowerCase()==="input"}function Py(r){return!!(r.metaKey||r.altKey||r.ctrlKey||r.shiftKey)}function $y(r,c){return r.button===0&&(!c||c==="_self")&&!Py(r)}var xr=null;function Wy(){if(xr===null)try{new FormData(document.createElement("form"),0),xr=!1}catch(r){xr=!0}return xr}var Fy=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function cu(r){return r!=null&&!Fy.has(r)?(Lt(!1,`"${r}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${wr}"`),null):r}function Iy(r,c){let o,u,f,d,g;if(Ky(r)){let x=r.getAttribute("action");u=x?oa(x,c):null,o=r.getAttribute("method")||Er,f=cu(r.getAttribute("enctype"))||wr,d=new FormData(r)}else if(Zy(r)||Jy(r)&&(r.type==="submit"||r.type==="image")){let x=r.form;if(x==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let v=r.getAttribute("formaction")||x.getAttribute("action");if(u=v?oa(v,c):null,o=r.getAttribute("formmethod")||x.getAttribute("method")||Er,f=cu(r.getAttribute("formenctype"))||cu(x.getAttribute("enctype"))||wr,d=new FormData(x,r),!Wy()){let{name:h,type:y,value:T}=r;if(y==="image"){let M=h?`${h}.`:"";d.append(`${M}x`,"0"),d.append(`${M}y`,"0")}else h&&d.append(h,T)}}else{if(Or(r))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');o=Er,u=null,f=wr,g=r}return d&&f==="text/plain"&&(g=d,d=void 0),{action:u,method:o.toLowerCase(),encType:f,formData:d,body:g}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Hu(r,c){if(r===!1||r===null||typeof r=="undefined")throw new Error(c)}function Up(r,c,o,u){let f=typeof r=="string"?new URL(r,typeof window=="undefined"?"server://singlefetch/":window.location.origin):r;return o?f.pathname.endsWith("/")?f.pathname=`${f.pathname}_.${u}`:f.pathname=`${f.pathname}.${u}`:f.pathname==="/"?f.pathname=`_root.${u}`:c&&oa(f.pathname,c)==="/"?f.pathname=`${Kl(c)}/_root.${u}`:f.pathname=`${Kl(f.pathname)}.${u}`,f}function e0(r,c){return ze(this,null,function*(){if(r.id in c)return c[r.id];try{let o=yield import(r.module);return c[r.id]=o,o}catch(o){return console.error(`Error loading route module \`${r.module}\`, reloading page...`),console.error(o),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}})}function t0(r){return r==null?!1:r.href==null?r.rel==="preload"&&typeof r.imageSrcSet=="string"&&typeof r.imageSizes=="string":typeof r.rel=="string"&&typeof r.href=="string"}function a0(r,c,o){return ze(this,null,function*(){let u=yield Promise.all(r.map(f=>ze(this,null,function*(){let d=c.routes[f.route.id];if(d){let g=yield e0(d,o);return g.links?g.links():[]}return[]})));return r0(u.flat(1).filter(t0).filter(f=>f.rel==="stylesheet"||f.rel==="preload").map(f=>f.rel==="stylesheet"?we(W({},f),{rel:"prefetch",as:"style"}):we(W({},f),{rel:"prefetch"})))})}function ep(r,c,o,u,f,d){let g=(v,h)=>o[h]?v.route.id!==o[h].route.id:!0,x=(v,h)=>{var y;return o[h].pathname!==v.pathname||((y=o[h].route.path)==null?void 0:y.endsWith("*"))&&o[h].params["*"]!==v.params["*"]};return d==="assets"?c.filter((v,h)=>g(v,h)||x(v,h)):d==="data"?c.filter((v,h)=>{var T;let y=u.routes[v.route.id];if(!y||!y.hasLoader)return!1;if(g(v,h)||x(v,h))return!0;if(v.route.shouldRevalidate){let M=v.route.shouldRevalidate({currentUrl:new URL(f.pathname+f.search+f.hash,window.origin),currentParams:((T=o[0])==null?void 0:T.params)||{},nextUrl:new URL(r,window.origin),nextParams:v.params,defaultShouldRevalidate:!0});if(typeof M=="boolean")return M}return!0}):[]}function l0(r,c,{includeHydrateFallback:o}={}){return n0(r.map(u=>{let f=c.routes[u.route.id];if(!f)return[];let d=[f.module];return f.clientActionModule&&(d=d.concat(f.clientActionModule)),f.clientLoaderModule&&(d=d.concat(f.clientLoaderModule)),o&&f.hydrateFallbackModule&&(d=d.concat(f.hydrateFallbackModule)),f.imports&&(d=d.concat(f.imports)),d}).flat(1))}function n0(r){return[...new Set(r)]}function i0(r){let c={},o=Object.keys(r).sort();for(let u of o)c[u]=r[u];return c}function r0(r,c){let o=new Set;return new Set(c),r.reduce((u,f)=>{let d=JSON.stringify(i0(f));return o.has(d)||(o.add(d),u.push({key:d,link:f})),u},[])}function Bu(){let r=w.useContext(Jl);return Hu(r,"You must render this element inside a <DataRouterContext.Provider> element"),r}function o0(){let r=w.useContext(Cr);return Hu(r,"You must render this element inside a <DataRouterStateContext.Provider> element"),r}var Uu=w.createContext(void 0);Uu.displayName="FrameworkContext";function _r(){let r=w.useContext(Uu);return Hu(r,"You must render this element inside a <HydratedRouter> element"),r}function c0(r,c){let o=w.useContext(Uu),[u,f]=w.useState(!1),[d,g]=w.useState(!1),{onFocus:x,onBlur:v,onMouseEnter:h,onMouseLeave:y,onTouchStart:T}=c,M=w.useRef(null);w.useEffect(()=>{if(r==="render"&&g(!0),r==="viewport"){let Q=q=>{q.forEach(F=>{g(F.isIntersecting)})},Y=new IntersectionObserver(Q,{threshold:.5});return M.current&&Y.observe(M.current),()=>{Y.disconnect()}}},[r]),w.useEffect(()=>{if(u){let Q=setTimeout(()=>{g(!0)},100);return()=>{clearTimeout(Q)}}},[u]);let B=()=>{f(!0)},k=()=>{f(!1),g(!1)};return o?r!=="intent"?[d,M,{}]:[d,M,{onFocus:$n(x,B),onBlur:$n(v,k),onMouseEnter:$n(h,B),onMouseLeave:$n(y,k),onTouchStart:$n(T,B)}]:[!1,M,{}]}function $n(r,c){return o=>{r&&r(o),o.defaultPrevented||c(o)}}function u0(o){var u=o,{page:r}=u,c=ia(u,["page"]);let f=gy(),{nonce:d}=_r(),{router:g}=Bu(),x=w.useMemo(()=>xp(g.routes,r,g.basename),[g.routes,r,g.basename]);return x?(c.nonce==null&&d&&(c=we(W({},c),{nonce:d})),f?w.createElement(f0,W({page:r,matches:x},c)):w.createElement(d0,W({page:r,matches:x},c))):null}function s0(r){let{manifest:c,routeModules:o}=_r(),[u,f]=w.useState([]);return w.useEffect(()=>{let d=!1;return a0(r,c,o).then(g=>{d||f(g)}),()=>{d=!0}},[r,c,o]),u}function f0(u){var f=u,{page:r,matches:c}=f,o=ia(f,["page","matches"]);let d=Bt(),{future:g}=_r(),{basename:x}=Bu(),v=w.useMemo(()=>{if(r===d.pathname+d.search+d.hash)return[];let h=Up(r,x,g.v8_trailingSlashAwareDataRequests,"rsc"),y=!1,T=[];for(let M of c)typeof M.route.shouldRevalidate=="function"?y=!0:T.push(M.route.id);return y&&T.length>0&&h.searchParams.set("_routes",T.join(",")),[h.pathname+h.search]},[x,g.v8_trailingSlashAwareDataRequests,r,d,c]);return w.createElement(w.Fragment,null,v.map(h=>w.createElement("link",W({key:h,rel:"prefetch",as:"fetch",href:h},o))))}function d0(u){var f=u,{page:r,matches:c}=f,o=ia(f,["page","matches"]);let d=Bt(),{future:g,manifest:x,routeModules:v}=_r(),{basename:h}=Bu(),{loaderData:y,matches:T}=o0(),M=w.useMemo(()=>ep(r,c,T,x,d,"data"),[r,c,T,x,d]),B=w.useMemo(()=>ep(r,c,T,x,d,"assets"),[r,c,T,x,d]),k=w.useMemo(()=>{if(r===d.pathname+d.search+d.hash)return[];let q=new Set,F=!1;if(c.forEach(le=>{var ve;let Z=x.routes[le.route.id];!Z||!Z.hasLoader||(!M.some(ie=>ie.route.id===le.route.id)&&le.route.id in y&&((ve=v[le.route.id])!=null&&ve.shouldRevalidate)||Z.hasClientLoader?F=!0:q.add(le.route.id))}),q.size===0)return[];let P=Up(r,h,g.v8_trailingSlashAwareDataRequests,"data");return F&&q.size>0&&P.searchParams.set("_routes",c.filter(le=>q.has(le.route.id)).map(le=>le.route.id).join(",")),[P.pathname+P.search]},[h,g.v8_trailingSlashAwareDataRequests,y,d,x,M,c,r,v]),Q=w.useMemo(()=>l0(B,x),[B,x]),Y=s0(B);return w.createElement(w.Fragment,null,k.map(q=>w.createElement("link",W({key:q,rel:"prefetch",as:"fetch",href:q},o))),Q.map(q=>w.createElement("link",W({key:q,rel:"modulepreload",href:q},o))),Y.map(({key:q,link:F})=>{var P;return w.createElement("link",we(W({key:q,nonce:o.nonce},F),{crossOrigin:(P=F.crossOrigin)!=null?P:o.crossOrigin}))}))}function m0(...r){return c=>{r.forEach(o=>{typeof o=="function"?o(c):o!=null&&(o.current=c)})}}var p0=typeof window!="undefined"&&typeof window.document!="undefined"&&typeof window.document.createElement!="undefined";try{p0&&(window.__reactRouterVersion="7.18.8")}catch(r){}function h0({basename:r,children:c,useTransitions:o,window:u}){let f=w.useRef();f.current==null&&(f.current=Gg({window:u,v5Compat:!0}));let d=f.current,[g,x]=w.useState({action:d.action,location:d.location}),v=w.useCallback(h=>{o===!1?x(h):w.startTransition(()=>x(h))},[o]);return w.useLayoutEffect(()=>d.listen(v),[d,v]),w.createElement(Xy,{basename:r,children:c,location:g.location,navigationType:g.action,navigator:d,useTransitions:o})}var Na=w.forwardRef(function(Y,Q){var q=Y,{onClick:c,discover:o="render",prefetch:u="none",relative:f,reloadDocument:d,replace:g,mask:x,state:v,target:h,to:y,preventScrollReset:T,viewTransition:M,defaultShouldRevalidate:B}=q,k=ia(q,["onClick","discover","prefetch","relative","reloadDocument","replace","mask","state","target","to","preventScrollReset","viewTransition","defaultShouldRevalidate"]);let{basename:F,navigator:P,useTransitions:le}=w.useContext(Rt),Z=typeof y=="string"&&Dr.test(y),ve=Rp(y,F);y=ve.to;let ie=Ty(y,{relative:f}),I=Bt(),oe=null;if(x){let _=_u(x,[],I.mask?I.mask.pathname:"/",!0);F!=="/"&&(_.pathname=_.pathname==="/"?F:Nt([F,_.pathname])),oe=P.createHref(_)}let[je,pe,Ae]=c0(u,k),He=b0(y,{replace:g,mask:x,state:v,target:h,preventScrollReset:T,relative:f,viewTransition:M,defaultShouldRevalidate:B,useTransitions:le});function Ge(_){c&&c(_),_.defaultPrevented||He(_)}let Me=!(ve.isExternal||d),R=(Me?oe:void 0)||ve.absoluteURL||ie;yp(R);let U=w.createElement("a",we(W(W({},k),Ae),{href:R,onClick:Me?Ge:c,ref:m0(Q,pe),target:h,"data-discover":!Z&&o==="render"?"true":void 0}));return je&&!Z?w.createElement(w.Fragment,null,U,w.createElement(u0,{page:ie})):U});Na.displayName="Link";var v0=w.forwardRef(function(T,y){var M=T,{"aria-current":c="page",caseSensitive:o=!1,className:u="",end:f=!1,style:d,to:g,viewTransition:x,children:v}=M,h=ia(M,["aria-current","caseSensitive","className","end","style","to","viewTransition","children"]);let B=li(g,{relative:h.relative}),k=Bt(),Q=w.useContext(Cr),{navigator:Y,basename:q}=w.useContext(Rt),F=Q!=null&&T0(B)&&x===!0,P=Y.encodeLocation?Y.encodeLocation(B).pathname:B.pathname,le=k.pathname,Z=Q&&Q.navigation&&Q.navigation.location?Q.navigation.location.pathname:null;o||(le=le.toLowerCase(),Z=Z?Z.toLowerCase():null,P=P.toLowerCase()),Z&&q&&(Z=oa(Z,q)||Z);const ve=P!=="/"&&P.endsWith("/")?P.length-1:P.length;let ie=le===P||!f&&le.startsWith(P)&&le.charAt(ve)==="/",I=Z!=null&&(Z===P||!f&&Z.startsWith(P)&&Z.charAt(P.length)==="/"),oe={isActive:ie,isPending:I,isTransitioning:F},je=ie?c:void 0,pe;typeof u=="function"?pe=u(oe):pe=[u,ie?"active":null,I?"pending":null,F?"transitioning":null].filter(Boolean).join(" ");let Ae=typeof d=="function"?d(oe):d;return w.createElement(Na,we(W({},h),{"aria-current":je,className:pe,ref:y,style:Ae,to:g,viewTransition:x}),typeof v=="function"?v(oe):v)});v0.displayName="NavLink";var g0=w.forwardRef((Q,k)=>{var Y=Q,{discover:r="render",fetcherKey:c,navigate:o,reloadDocument:u,replace:f,state:d,method:g=Er,action:x,onSubmit:v,relative:h,preventScrollReset:y,viewTransition:T,defaultShouldRevalidate:M}=Y,B=ia(Y,["discover","fetcherKey","navigate","reloadDocument","replace","state","method","action","onSubmit","relative","preventScrollReset","viewTransition","defaultShouldRevalidate"]);let{useTransitions:q}=w.useContext(Rt),F=E0(),P=w0(x,{relative:h}),le=g.toLowerCase()==="get"?"get":"post",Z=typeof x=="string"&&Dr.test(x),ve=ie=>{if(v&&v(ie),ie.defaultPrevented)return;ie.preventDefault();let I=ie.nativeEvent.submitter,oe=(I==null?void 0:I.getAttribute("formmethod"))||g,je=()=>F(I||ie.currentTarget,{fetcherKey:c,method:oe,navigate:o,replace:f,state:d,relative:h,preventScrollReset:y,viewTransition:T,defaultShouldRevalidate:M});q&&o!==!1?w.startTransition(()=>je()):je()};return w.createElement("form",we(W({ref:k,method:le,action:P,onSubmit:u?v:ve},B),{"data-discover":!Z&&r==="render"?"true":void 0}))});g0.displayName="Form";function y0(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function kp(r){let c=w.useContext(Jl);return Oe(c,y0(r)),c}function b0(r,{target:c,replace:o,mask:u,state:f,preventScrollReset:d,relative:g,viewTransition:x,defaultShouldRevalidate:v,useTransitions:h}={}){let y=jy(),T=Bt(),M=li(r,{relative:g});return w.useCallback(B=>{if($y(B,c)){B.preventDefault();let k=o!==void 0?o:Zl(T)===Zl(M),Q=()=>y(r,{replace:k,mask:u,state:f,preventScrollReset:d,relative:g,viewTransition:x,defaultShouldRevalidate:v});h?w.startTransition(()=>Q()):Q()}},[T,y,M,o,u,f,c,r,d,g,x,v,h])}var x0=0,S0=()=>`__${String(++x0)}__`;function E0(){let{router:r}=kp("useSubmit"),{basename:c}=w.useContext(Rt),o=ky(),u=r.fetch,f=r.navigate;return w.useCallback((x,...v)=>ze(this,[x,...v],function*(d,g={}){let{action:h,method:y,encType:T,formData:M,body:B}=Iy(d,c);if(g.navigate===!1){let k=g.fetcherKey||S0();yield u(k,o,g.action||h,{defaultShouldRevalidate:g.defaultShouldRevalidate,preventScrollReset:g.preventScrollReset,formData:M,body:B,formMethod:g.method||y,formEncType:g.encType||T,flushSync:g.flushSync})}else yield f(g.action||h,{defaultShouldRevalidate:g.defaultShouldRevalidate,preventScrollReset:g.preventScrollReset,formData:M,body:B,formMethod:g.method||y,formEncType:g.encType||T,replace:g.replace,state:g.state,fromRouteId:o,flushSync:g.flushSync,viewTransition:g.viewTransition})}),[u,f,c,o])}function w0(r,{relative:c}={}){let{basename:o}=w.useContext(Rt),u=w.useContext(Ht);Oe(u,"useFormAction must be used inside a RouteContext");let[f]=u.matches.slice(-1),d=W({},li(r||".",{relative:c})),g=Bt();if(r==null){d.search=g.search;let v=new URLSearchParams(d.search),h=v.getAll("index");if(h.some(T=>T==="")){v.delete("index"),h.filter(M=>M).forEach(M=>v.append("index",M));let T=v.toString();d.search=T?`?${T}`:""}}(!r||r===".")&&f.route.index&&(d.search=d.search?d.search.replace(/^\?/,"?index&"):"?index"),o!=="/"&&(d.pathname=d.pathname==="/"?o:Nt([o,d.pathname]));let x=Zl(d);return yp(x),x}function T0(r,{relative:c}={}){let o=w.useContext(Op);Oe(o!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=kp("useViewTransitionState"),f=li(r,{relative:c});if(!o.isTransitioning)return!1;let d=oa(o.currentLocation.pathname,u)||o.currentLocation.pathname,g=oa(o.nextLocation.pathname,u)||o.nextLocation.pathname;return Rr(f.pathname,g)!=null||Rr(f.pathname,d)!=null}var j0=pp();const A0=al(j0);var uu,tp;function M0(){if(tp)return uu;tp=1;var r=typeof Element!="undefined",c=typeof Map=="function",o=typeof Set=="function",u=typeof ArrayBuffer=="function"&&!!ArrayBuffer.isView;function f(d,g){if(d===g)return!0;if(d&&g&&typeof d=="object"&&typeof g=="object"){if(d.constructor!==g.constructor)return!1;var x,v,h;if(Array.isArray(d)){if(x=d.length,x!=g.length)return!1;for(v=x;v--!==0;)if(!f(d[v],g[v]))return!1;return!0}var y;if(c&&d instanceof Map&&g instanceof Map){if(d.size!==g.size)return!1;for(y=d.entries();!(v=y.next()).done;)if(!g.has(v.value[0]))return!1;for(y=d.entries();!(v=y.next()).done;)if(!f(v.value[1],g.get(v.value[0])))return!1;return!0}if(o&&d instanceof Set&&g instanceof Set){if(d.size!==g.size)return!1;for(y=d.entries();!(v=y.next()).done;)if(!g.has(v.value[0]))return!1;return!0}if(u&&ArrayBuffer.isView(d)&&ArrayBuffer.isView(g)){if(x=d.length,x!=g.length)return!1;for(v=x;v--!==0;)if(d[v]!==g[v])return!1;return!0}if(d.constructor===RegExp)return d.source===g.source&&d.flags===g.flags;if(d.valueOf!==Object.prototype.valueOf&&typeof d.valueOf=="function"&&typeof g.valueOf=="function")return d.valueOf()===g.valueOf();if(d.toString!==Object.prototype.toString&&typeof d.toString=="function"&&typeof g.toString=="function")return d.toString()===g.toString();if(h=Object.keys(d),x=h.length,x!==Object.keys(g).length)return!1;for(v=x;v--!==0;)if(!Object.prototype.hasOwnProperty.call(g,h[v]))return!1;if(r&&d instanceof Element)return!1;for(v=x;v--!==0;)if(!((h[v]==="_owner"||h[v]==="__v"||h[v]==="__o")&&d.$$typeof)&&!f(d[h[v]],g[h[v]]))return!1;return!0}return d!==d&&g!==g}return uu=function(g,x){try{return f(g,x)}catch(v){if((v.message||"").match(/stack|recursion/i))return console.warn("react-fast-compare cannot handle circular refs"),!1;throw v}},uu}var R0=M0();const D0=al(R0);var su,ap;function C0(){if(ap)return su;ap=1;var r=function(c,o,u,f,d,g,x,v){if(!c){var h;if(o===void 0)h=new Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");else{var y=[u,f,d,g,x,v],T=0;h=new Error(o.replace(/%s/g,function(){return y[T++]})),h.name="Invariant Violation"}throw h.framesToPop=1,h}};return su=r,su}var O0=C0();const lp=al(O0);var fu,np;function _0(){return np||(np=1,fu=function(c,o,u,f){var d=u?u.call(f,c,o):void 0;if(d!==void 0)return!!d;if(c===o)return!0;if(typeof c!="object"||!c||typeof o!="object"||!o)return!1;var g=Object.keys(c),x=Object.keys(o);if(g.length!==x.length)return!1;for(var v=Object.prototype.hasOwnProperty.bind(o),h=0;h<g.length;h++){var y=g[h];if(!v(y))return!1;var T=c[y],M=o[y];if(d=u?u.call(f,T,M,y):void 0,d===!1||d===void 0&&T!==M)return!1}return!0}),fu}var z0=_0();const N0=al(z0);var qp=(r=>(r.BASE="base",r.BODY="body",r.HEAD="head",r.HTML="html",r.LINK="link",r.META="meta",r.NOSCRIPT="noscript",r.SCRIPT="script",r.STYLE="style",r.TITLE="title",r.FRAGMENT="Symbol(react.fragment)",r))(qp||{}),du={link:{rel:["amphtml","canonical","alternate"]},script:{type:["application/ld+json"]},meta:{charset:"",name:["generator","robots","description"],property:["og:type","og:title","og:url","og:image","og:image:alt","og:description","twitter:url","twitter:title","twitter:description","twitter:image","twitter:image:alt","twitter:card","twitter:site"]}},ip=Object.values(qp),ku={accesskey:"accessKey",charset:"charSet",class:"className",contenteditable:"contentEditable",contextmenu:"contextMenu","http-equiv":"httpEquiv",itemprop:"itemProp",tabindex:"tabIndex"},L0=Object.entries(ku).reduce((r,[c,o])=>(r[o]=c,r),{}),zt="data-rh",Xl={DEFAULT_TITLE:"defaultTitle",DEFER:"defer",ENCODE_SPECIAL_CHARACTERS:"encodeSpecialCharacters",ON_CHANGE_CLIENT_STATE:"onChangeClientState",TITLE_TEMPLATE:"titleTemplate",PRIORITIZE_SEO_TAGS:"prioritizeSeoTags"},Ql=(r,c)=>{for(let o=r.length-1;o>=0;o-=1){const u=r[o];if(Object.prototype.hasOwnProperty.call(u,c))return u[c]}return null},H0=r=>{let c=Ql(r,"title");const o=Ql(r,Xl.TITLE_TEMPLATE);if(Array.isArray(c)&&(c=c.join("")),o&&c)return o.replace(/%s/g,()=>c);const u=Ql(r,Xl.DEFAULT_TITLE);return c||u||void 0},B0=r=>Ql(r,Xl.ON_CHANGE_CLIENT_STATE)||(()=>{}),mu=(r,c)=>c.filter(o=>typeof o[r]!="undefined").map(o=>o[r]).reduce((o,u)=>W(W({},o),u),{}),U0=(r,c)=>c.filter(o=>typeof o.base!="undefined").map(o=>o.base).reverse().reduce((o,u)=>{if(!o.length){const f=Object.keys(u);for(let d=0;d<f.length;d+=1){const x=f[d].toLowerCase();if(r.indexOf(x)!==-1&&u[x])return o.concat(u)}}return o},[]),k0=r=>console&&typeof console.warn=="function"&&console.warn(r),Wn=(r,c,o)=>{const u={};return o.filter(f=>Array.isArray(f[r])?!0:(typeof f[r]!="undefined"&&k0(`Helmet: ${r} should be of type "Array". Instead found type "${typeof f[r]}"`),!1)).map(f=>f[r]).reverse().reduce((f,d)=>{const g={};d.filter(v=>{let h;const y=Object.keys(v);for(let M=0;M<y.length;M+=1){const B=y[M],k=B.toLowerCase();c.indexOf(k)!==-1&&!(h==="rel"&&v[h].toLowerCase()==="canonical")&&!(k==="rel"&&v[k].toLowerCase()==="stylesheet")&&(h=k),c.indexOf(B)!==-1&&(B==="innerHTML"||B==="cssText"||B==="itemprop")&&(h=B)}if(!h||!v[h])return!1;const T=v[h].toLowerCase();return u[h]||(u[h]={}),g[h]||(g[h]={}),u[h][T]?!1:(g[h][T]=!0,!0)}).reverse().forEach(v=>f.push(v));const x=Object.keys(g);for(let v=0;v<x.length;v+=1){const h=x[v],y=W(W({},u[h]),g[h]);u[h]=y}return f},[]).reverse()},q0=(r,c)=>{if(Array.isArray(r)&&r.length){for(let o=0;o<r.length;o+=1)if(r[o][c])return!0}return!1},G0=r=>({baseTag:U0(["href"],r),bodyAttributes:mu("bodyAttributes",r),defer:Ql(r,Xl.DEFER),encode:Ql(r,Xl.ENCODE_SPECIAL_CHARACTERS),htmlAttributes:mu("htmlAttributes",r),linkTags:Wn("link",["rel","href"],r),metaTags:Wn("meta",["name","charset","http-equiv","property","itemprop"],r),noscriptTags:Wn("noscript",["innerHTML"],r),onChangeClientState:B0(r),scriptTags:Wn("script",["src","innerHTML"],r),styleTags:Wn("style",["cssText"],r),title:H0(r),titleAttributes:mu("titleAttributes",r),prioritizeSeoTags:q0(r,Xl.PRIORITIZE_SEO_TAGS)}),Gp=r=>Array.isArray(r)?r.join(""):r,Y0=(r,c)=>{const o=Object.keys(r);for(let u=0;u<o.length;u+=1)if(c[o[u]]&&c[o[u]].includes(r[o[u]]))return!0;return!1},pu=(r,c)=>Array.isArray(r)?r.reduce((o,u)=>(Y0(u,c)?o.priority.push(u):o.default.push(u),o),{priority:[],default:[]}):{default:r,priority:[]},rp=(r,c)=>we(W({},r),{[c]:void 0}),V0=["noscript","script","style"],ju=(r,c=!0)=>c===!1?String(r):String(r).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"),Yp=r=>Object.keys(r).reduce((c,o)=>{const u=typeof r[o]!="undefined"?`${o}="${r[o]}"`:`${o}`;return c?`${c} ${u}`:u},""),X0=(r,c,o,u)=>{const f=Yp(o),d=Gp(c);return f?`<${r} ${zt}="true" ${f}>${ju(d,u)}</${r}>`:`<${r} ${zt}="true">${ju(d,u)}</${r}>`},Q0=(r,c,o=!0)=>c.reduce((u,f)=>{const d=f,g=Object.keys(d).filter(h=>!(h==="innerHTML"||h==="cssText")).reduce((h,y)=>{const T=typeof d[y]=="undefined"?y:`${y}="${ju(d[y],o)}"`;return h?`${h} ${T}`:T},""),x=d.innerHTML||d.cssText||"",v=V0.indexOf(r)===-1;return`${u}<${r} ${zt}="true" ${g}${v?"/>":`>${x}</${r}>`}`},""),Vp=(r,c={})=>Object.keys(r).reduce((o,u)=>{const f=ku[u];return o[f||u]=r[u],o},c),Z0=(r,c,o)=>{const u={key:c,[zt]:!0},f=Vp(o,u);return[_t.createElement("title",f,c)]},Tr=(r,c)=>c.map((o,u)=>{const f={key:u,[zt]:!0};return Object.keys(o).forEach(d=>{const x=ku[d]||d;if(x==="innerHTML"||x==="cssText"){const v=o.innerHTML||o.cssText;f.dangerouslySetInnerHTML={__html:v}}else f[x]=o[d]}),_t.createElement(r,f)}),Mt=(r,c,o=!0)=>{switch(r){case"title":return{toComponent:()=>Z0(r,c.title,c.titleAttributes),toString:()=>X0(r,c.title,c.titleAttributes,o)};case"bodyAttributes":case"htmlAttributes":return{toComponent:()=>Vp(c),toString:()=>Yp(c)};default:return{toComponent:()=>Tr(r,c),toString:()=>Q0(r,c,o)}}},K0=({metaTags:r,linkTags:c,scriptTags:o,encode:u})=>{const f=pu(r,du.meta),d=pu(c,du.link),g=pu(o,du.script);return{priorityMethods:{toComponent:()=>[...Tr("meta",f.priority),...Tr("link",d.priority),...Tr("script",g.priority)],toString:()=>`${Mt("meta",f.priority,u)} ${Mt("link",d.priority,u)} ${Mt("script",g.priority,u)}`},metaTags:f.default,linkTags:d.default,scriptTags:g.default}},J0=r=>{const{baseTag:c,bodyAttributes:o,encode:u=!0,htmlAttributes:f,noscriptTags:d,styleTags:g,title:x="",titleAttributes:v,prioritizeSeoTags:h}=r;let{linkTags:y,metaTags:T,scriptTags:M}=r,B={toComponent:()=>{},toString:()=>""};return h&&({priorityMethods:B,linkTags:y,metaTags:T,scriptTags:M}=K0(r)),{priority:B,base:Mt("base",c,u),bodyAttributes:Mt("bodyAttributes",o,u),htmlAttributes:Mt("htmlAttributes",f,u),link:Mt("link",y,u),meta:Mt("meta",T,u),noscript:Mt("noscript",d,u),script:Mt("script",M,u),style:Mt("style",g,u),title:Mt("title",{title:x,titleAttributes:v},u)}},Au=J0,Sr=[],Xp=!!(typeof window!="undefined"&&window.document&&window.document.createElement),Mu=class{constructor(r,c){ra(this,"instances",[]);ra(this,"canUseDOM",Xp);ra(this,"context");ra(this,"value",{setHelmet:r=>{this.context.helmet=r},helmetInstances:{get:()=>this.canUseDOM?Sr:this.instances,add:r=>{(this.canUseDOM?Sr:this.instances).push(r)},remove:r=>{const c=(this.canUseDOM?Sr:this.instances).indexOf(r);(this.canUseDOM?Sr:this.instances).splice(c,1)}}});this.context=r,this.canUseDOM=c||!1,c||(r.helmet=Au({baseTag:[],bodyAttributes:{},htmlAttributes:{},linkTags:[],metaTags:[],noscriptTags:[],scriptTags:[],styleTags:[],title:"",titleAttributes:{}}))}},P0={},Qp=_t.createContext(P0),tl,Zp=(tl=class extends w.Component{constructor(o){super(o);ra(this,"helmetData");this.helmetData=new Mu(this.props.context||{},tl.canUseDOM)}render(){return _t.createElement(Qp.Provider,{value:this.helmetData.value},this.props.children)}},ra(tl,"canUseDOM",Xp),tl),Vl=(r,c)=>{const o=document.head||document.querySelector("head"),u=o.querySelectorAll(`${r}[${zt}]`),f=[].slice.call(u),d=[];let g;return c&&c.length&&c.forEach(x=>{const v=document.createElement(r);for(const h in x)if(Object.prototype.hasOwnProperty.call(x,h))if(h==="innerHTML")v.innerHTML=x.innerHTML;else if(h==="cssText")v.styleSheet?v.styleSheet.cssText=x.cssText:v.appendChild(document.createTextNode(x.cssText));else{const y=h,T=typeof x[y]=="undefined"?"":x[y];v.setAttribute(h,T)}v.setAttribute(zt,"true"),f.some((h,y)=>(g=y,v.isEqualNode(h)))?f.splice(g,1):d.push(v)}),f.forEach(x=>{var v;return(v=x.parentNode)==null?void 0:v.removeChild(x)}),d.forEach(x=>o.appendChild(x)),{oldTags:f,newTags:d}},Ru=(r,c)=>{const o=document.getElementsByTagName(r)[0];if(!o)return;const u=o.getAttribute(zt),f=u?u.split(","):[],d=[...f],g=Object.keys(c);for(const x of g){const v=c[x]||"";o.getAttribute(x)!==v&&o.setAttribute(x,v),f.indexOf(x)===-1&&f.push(x);const h=d.indexOf(x);h!==-1&&d.splice(h,1)}for(let x=d.length-1;x>=0;x-=1)o.removeAttribute(d[x]);f.length===d.length?o.removeAttribute(zt):o.getAttribute(zt)!==g.join(",")&&o.setAttribute(zt,g.join(","))},$0=(r,c)=>{typeof r!="undefined"&&document.title!==r&&(document.title=Gp(r)),Ru("title",c)},op=(r,c)=>{const{baseTag:o,bodyAttributes:u,htmlAttributes:f,linkTags:d,metaTags:g,noscriptTags:x,onChangeClientState:v,scriptTags:h,styleTags:y,title:T,titleAttributes:M}=r;Ru("body",u),Ru("html",f),$0(T,M);const B={baseTag:Vl("base",o),linkTags:Vl("link",d),metaTags:Vl("meta",g),noscriptTags:Vl("noscript",x),scriptTags:Vl("script",h),styleTags:Vl("style",y)},k={},Q={};Object.keys(B).forEach(Y=>{const{newTags:q,oldTags:F}=B[Y];q.length&&(k[Y]=q),F.length&&(Q[Y]=B[Y].oldTags)}),c&&c(),v(r,k,Q)},Fn=null,W0=r=>{Fn&&cancelAnimationFrame(Fn),r.defer?Fn=requestAnimationFrame(()=>{op(r,()=>{Fn=null})}):(op(r),Fn=null)},F0=W0,cp=class extends w.Component{constructor(){super(...arguments);ra(this,"rendered",!1)}shouldComponentUpdate(c){return!N0(c,this.props)}componentDidUpdate(){this.emitChange()}componentWillUnmount(){const{helmetInstances:c}=this.props.context;c.remove(this),this.emitChange()}emitChange(){const{helmetInstances:c,setHelmet:o}=this.props.context;let u=null;const f=G0(c.get().map(d=>{const g=W({},d.props);return delete g.context,g}));Zp.canUseDOM?F0(f):Au&&(u=Au(f)),o(u)}init(){if(this.rendered)return;this.rendered=!0;const{helmetInstances:c}=this.props.context;c.add(this),this.emitChange()}render(){return this.init(),null}},xu,Pl=(xu=class extends w.Component{shouldComponentUpdate(r){return!D0(rp(this.props,"helmetData"),rp(r,"helmetData"))}mapNestedChildrenToProps(r,c){if(!c)return null;switch(r.type){case"script":case"noscript":return{innerHTML:c};case"style":return{cssText:c};default:throw new Error(`<${r.type} /> elements are self-closing and can not contain children. Refer to our API for more information.`)}}flattenArrayTypeChildren(r,c,o,u){return we(W({},c),{[r.type]:[...c[r.type]||[],W(W({},o),this.mapNestedChildrenToProps(r,u))]})}mapObjectTypeChildren(r,c,o,u){switch(r.type){case"title":return we(W({},c),{[r.type]:u,titleAttributes:W({},o)});case"body":return we(W({},c),{bodyAttributes:W({},o)});case"html":return we(W({},c),{htmlAttributes:W({},o)});default:return we(W({},c),{[r.type]:W({},o)})}}mapArrayTypeChildrenToProps(r,c){let o=W({},c);return Object.keys(r).forEach(u=>{o=we(W({},o),{[u]:r[u]})}),o}warnOnInvalidChildren(r,c){return lp(ip.some(o=>r.type===o),typeof r.type=="function"?"You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information.":`Only elements types ${ip.join(", ")} are allowed. Helmet does not support rendering <${r.type}> elements. Refer to our API for more information.`),lp(!c||typeof c=="string"||Array.isArray(c)&&!c.some(o=>typeof o!="string"),`Helmet expects a string as a child of <${r.type}>. Did you forget to wrap your children in braces? ( <${r.type}>{\`\`}</${r.type}> ) Refer to our API for more information.`),!0}mapChildrenToProps(r,c){let o={};return _t.Children.forEach(r,u=>{if(!u||!u.props)return;const v=u.props,{children:f}=v,d=ia(v,["children"]),g=Object.keys(d).reduce((h,y)=>(h[L0[y]||y]=d[y],h),{});let{type:x}=u;switch(typeof x=="symbol"?x=x.toString():this.warnOnInvalidChildren(u,f),x){case"Symbol(react.fragment)":c=this.mapChildrenToProps(f,c);break;case"link":case"meta":case"noscript":case"script":case"style":o=this.flattenArrayTypeChildren(u,o,g,f);break;default:c=this.mapObjectTypeChildren(u,c,g,f);break}}),this.mapArrayTypeChildrenToProps(o,c)}render(){const f=this.props,{children:r}=f,c=ia(f,["children"]);let o=W({},c),{helmetData:u}=c;if(r&&(o=this.mapChildrenToProps(r,o)),u&&!(u instanceof Mu)){const d=u;u=new Mu(d.context,!0),delete o.helmetData}return u?_t.createElement(cp,we(W({},o),{context:u.value})):_t.createElement(Qp.Consumer,null,d=>_t.createElement(cp,we(W({},o),{context:d})))}},ra(xu,"defaultProps",{defer:!0,encodeSpecialCharacters:!0,prioritizeSeoTags:!1}),xu);const Kp={html:`<!DOCTYPE html>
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
}`},I0=Object.freeze(Object.defineProperty({__proto__:null,cinevisionDemo:Kp},Symbol.toStringTag,{value:"Module"})),Jp={html:`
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
  });`},eb=Object.freeze(Object.defineProperty({__proto__:null,crealabDemo:Jp},Symbol.toStringTag,{value:"Module"})),Pp={html:`<!DOCTYPE html>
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
});`},tb=Object.freeze(Object.defineProperty({__proto__:null,portfolioDemo:Pp},Symbol.toStringTag,{value:"Module"})),ab={},vt=typeof import.meta!="undefined"&&ab?"/":"",jr={web:[{id:1,category:"final",title:"KUMO CREATIVE",titleMin:"Kumo Creative Project",slug:"kumo-creative-project",finished:!0,description:"Kumo Creative is a video production company. For this project, they asked me to help with the responsive development of the website. The site was already built, so I focused on making it look good on all devices.",previewImage:vt+"img/LandingPreview_KumoCreative.webp",video:vt+"vids/KumoCreativeProject.webm",poster:vt+"vids/PosterKumoCreativeProject.webp",url:"https://kumocreativeproject.com",keywords:"Kumo Creative, Kumo Creative Project, Video Producer, Portfolio, Web Development, Responsive Design, HTML, CSS, JavaScript, React, Kumo Creative Project Website, Kumo Creative Project Website, Kumo Creative Project Website React, Kumo Creative Project Website HTML, Kumo Creative Project Website CSS, Kumo Creative Project Website JavaScript"},{id:2,category:"demo",title:"CREALAB",titleMin:"Crealab",slug:"crealab",finished:!0,description:"Crealab is an imaginary advertising and branding studio. This demo features an infinite grid of projects, with modals to view the details of each one. It's a more creative and different website, but simple at the same time",previewImage:vt+"img/LandingPreview_Crealab.webp",files:Jp,keywords:"Crealab, Crealab Project, Research, Development, Software, Portfolio, Web Development, Responsive Design, HTML, CSS, JavaScript, React, Crealab Project Website, Crealab Project Website Demo, Crealab Project Website React, Crealab Project Website HTML, Crealab Project Website CSS, Crealab Project Website JavaScript"},{id:3,category:"demo",title:"CINEVISION STUDIOS",titleMin:"CineVision Studios",slug:"cinevision-studios",finished:!0,description:"CineVision Studios is an imaginary indie studio that produces movies and series. This is a demo of their website where you can see their code. It's a simple and classic website with necessary data for the client.",previewImage:vt+"img/LandingPreview_CineVision.webp",files:Kp,keywords:"Video production, Videos, Movie Studio, Portfolio, Web Development, Responsive Design, HTML, CSS, JavaScript, React, CineVision Studios, CineVision Studios Website, CineVision Studios Website Demo, CineVision Studios Website React, CineVision Studios Website HTML, CineVision Studios Website CSS, CineVision Studios Website JavaScript"},{id:4,category:"demo",title:"PORTFOLIO DEMO",titleMin:"Portfolio",slug:"portfolio-demo",finished:!0,description:"This is a demo of a portfolio website. The images work as a carousel and the details are hidden in a modal. This solution is based on Esmeralda Devlin's portfolio.",previewImage:vt+"img/LandingPreview_Portfolio.webp",files:Pp,keywords:"Portfolio, Web Development, Responsive Design, HTML, CSS, JavaScript, React, Portfolio Demo, Portfolio Website, Portfolio Website Demo, Portfolio Website React, Portfolio Website HTML, Portfolio Website CSS, Portfolio Website JavaScript"}],games:[{id:5,title:"CONSTELLATIONS",titleMin:"Constellations",slug:"constellations",finished:!0,description:"This small Pygame game draws moving points and connects those that are within a certain distance. The user can adjust the speed, number of points, and connection distance. With Pygbag, it can run as a WebAssembly application.",previewImage:vt+"img/LandingPreview_Constellations.webp",video:vt+"vids/ProjectVideo_Constellations.webm",poster:vt+"img/LandingPreview_Constellations.webp",url:"/games/Constelations/build/web/index.html",git:"https://github.com/MarcBasas/Constelations_pygame",keywords:"Pygame, WebAssembly, Game, Portfolio, Video Game, Games Development, pygame, pywebview, pyinstaller, constellations pygame, constellations webassembly, constellations game, constellations portfolio, constellations pygame game, constellations webassembly game, constellations portfolio game"},{id:6,title:"CHESSEXCEL",titleMin:"ChessExcel",slug:"chessExcel",finished:!0,description:"This Excel-based chess game developed in VBA allows users to play chess in a different environment. Packaged as a workbook, it attempts to demonstrate Excel's capabilities.",previewImage:vt+"img/LandingPreview_ChessExcel.webp",video:vt+"vids/ChessExcell.webm",poster:vt+"img/LandingPreview_ChessExcel.webp",git:"https://github.com/MarcBasas/ChessExcel",keywords:"Excel, VBA, Game, Portfolio, Video Game, Games Development, Chess, Excel VBA, Excel VBA Game, Excel VBA Chess, Chess Excel, Chess Excel Game, Chess Excel VBA, Chess Excel VBA Game"},{id:7,title:"HOBO",titleMin:"Hobo",slug:"hobo",finished:!1,description:"Hobo is a 2D platformer game based on Unity developed in C# that procedurally generates a random map in each session, allowing players to run, jump and navigate through platforms to collect all the food items scattered throughout the level.",previewImage:vt+"img/LandingPreview_Hobo.webp",keywords:"Unity, C#, Game, Portfolio, Video Game, Games Development, Hobo, Unity C#, Unity C# Game, Unity C# Hobo, map generation, random map, platformer, 2D platformer"}]},lb=/(BASE \+ )?("(?:[^"\\]|\\.)*")|([A-Za-z_$][\w$]*)(\s*:)?/g,nb=(r,c,o)=>{var d;const u=(d=r.match(/export const projects = ({[\s\S]*?});/))==null?void 0:d[1];if(!u)throw new Error("No se pudo extraer los datos de proyectos del servidor");const f=u.replace(lb,(g,x,v,h,y)=>{if(v)return x?JSON.stringify(o+JSON.parse(v)):v;if(y)return`"${h}":`;if(h==="true"||h==="false")return h;const T=Object.prototype.hasOwnProperty.call(c,h);return JSON.stringify(T?c[h]:h)});return JSON.parse(f)},zr="https://portfolio-admin-server-76sn.onrender.com",ib=Object.assign({},...Object.values([I0,eb,tb]));let za=null,Du=0;const rb=5*60*1e3,ob=(r=!1)=>ze(void 0,null,function*(){if(!r&&za&&Date.now()-Du<rb)return za;try{const c=yield fetch(`${zr}/api/projects?t=${Date.now()}`,{cache:"no-store",signal:AbortSignal.timeout(8e3)});if(!c.ok)throw new Error(`Error del servidor: ${c.status}`);za=nb(yield c.text(),ib,"/")}catch(c){if(console.warn("ERROR CARGANDO DESDE SERVIDOR, USANDO FALLBACK ESTÁTICO:",c.message),za)return za;za=jr}return Du=Date.now(),za}),up=()=>{za=null,Du=0},$p=w.createContext(),Nr=()=>{const r=w.useContext($p);if(!r)throw new Error("useProjects debe usarse dentro de ProjectsProvider");return r},cb=({children:r})=>{const[c,o]=w.useState(jr),[u,f]=w.useState(!1),[d,g]=w.useState(null),[x,v]=w.useState(!1),h=(B=!1)=>ze(void 0,null,function*(){f(!0),g(null);try{const k=yield ob(B);o(Q=>{const Y=JSON.stringify(Q),q=JSON.stringify(k);return Y===q?Q:k}),v(k!==jr)}catch(k){console.error("Error cargando proyectos:",k),g(k.message),o(jr),v(!1)}finally{f(!1)}}),y=()=>ze(void 0,null,function*(){up(),yield h(!0)}),T=()=>ze(void 0,null,function*(){up(),setTimeout(()=>ze(void 0,null,function*(){yield h(!0)}),1e3)});w.useEffect(()=>{h()},[]);const M={projects:c,loading:u,error:d,isFromServer:x,refresh:y,refreshAfterAdminChange:T,getProjectBySlug:B=>[...c.web,...c.games].find(Q=>Q.slug===B),getProjectById:B=>[...c.web,...c.games].find(Q=>Q.id===B)};return m.jsx($p.Provider,{value:M,children:r})};function La(r=768){const[c,o]=w.useState(!1),[u,f]=w.useState(!1);return w.useEffect(()=>{const d=window.innerWidth<=r;o(d),f(!0);const g=()=>{const x=window.innerWidth<=r;o(x)};return window.addEventListener("resize",g),()=>window.removeEventListener("resize",g)},[r]),u?c:!1}const ub=()=>{const{pathname:r}=Bt(),c=La();return w.useEffect(()=>{const o=()=>{try{if((c||r==="/")&&(window.scrollTo(0,0),window.scrollTo({top:0,left:0,behavior:"instant"})),!c&&r==="/"){const f=document.querySelector(".left-column"),d=document.querySelector(".right-column");f&&(f.scrollTo({top:0,behavior:"instant"}),f.scrollTop=0),d&&(d.scrollTo({top:0,behavior:"instant"}),d.scrollTop=0)}if(c){const f=document.getElementById("mobile-scroll-container");f&&(f.scrollTo({top:0,behavior:"instant"}),f.scrollTop=0),typeof window!="undefined"&&window.scrollY>0&&(window.scrollTo(0,0),document.body.scrollTop=0,document.documentElement.scrollTop=0)}c&&(document.querySelectorAll('[style*="overflow-y: auto"], [style*="overflow: auto"]').forEach(d=>{d.scrollTo({top:0,behavior:"instant"}),d.scrollTop=0}),document.body&&(document.body.scrollTop=0),document.documentElement&&(document.documentElement.scrollTop=0))}catch(f){console.warn("ScrollToTop: Error resetting scroll position",f);try{window.scrollTo(0,0)}catch(d){}}};o();const u=setTimeout(o,100);return()=>clearTimeout(u)},[r]),null},Wp=w.createContext(),sb=({children:r})=>{const[c,o]=w.useState(!1),u=()=>o(!0),f=()=>o(!1),d=()=>o(!c);return m.jsx(Wp.Provider,{value:{showContact:c,openContact:u,closeContact:f,toggleContact:d},children:r})},qu=()=>{const r=w.useContext(Wp);if(!r)throw new Error("useContact debe ser usado dentro de ContactProvider");return r},fb=({allProjects:r,onClose:c})=>{const{closeContact:o}=qu(),u=()=>{o(),c()};return A0.createPortal(m.jsx("div",{className:"header__mobile-menu",children:r.map(f=>m.jsx(Na,{to:`/project/${f.slug}/`,className:"header__mobile-menu-link",onClick:u,translate:"no",children:f.title},f.id))}),document.body)},db=()=>{const[r,c]=w.useState(!1),o=Bt(),{projects:u}=Nr(),f=[...u.web,...u.games],d=w.useRef(null),g=w.useRef(null),x=La(),{closeContact:v}=qu(),h=()=>{v(),c(!r)};return w.useEffect(()=>{const y=T=>{r&&d.current&&!d.current.contains(T.target)&&!g.current.contains(T.target)&&c(!1)};return document.addEventListener("mousedown",y),()=>{document.removeEventListener("mousedown",y)}},[r]),w.useEffect(()=>{const y=T=>{var M;x&&r&&!((M=g.current)!=null&&M.contains(T.target))&&!T.target.closest(".header__mobile-menu-link")&&c(!1)};if(x)return document.addEventListener("click",y),()=>{document.removeEventListener("click",y)}},[x,r]),m.jsx("header",{className:"header",role:"banner","aria-label":"Portfolio header with navigation - Marc Basas - Web Developer Portfolio",children:m.jsxs("nav",{className:"header__nav",role:"navigation","aria-label":"Main navigation",itemScope:!0,itemType:"https://schema.org/SiteNavigationElement",children:[m.jsx(Na,{to:"/about/",className:"header__link",onClick:v,"aria-label":"Go to About page - Marc Basas Portfolio","aria-current":o.pathname==="/about"?"page":void 0,itemProp:"url",children:m.jsx("span",{itemProp:"name",translate:"no",children:"ABOUT"})}),!x&&m.jsx(Na,{to:"/",className:"header__link header__logo",onClick:v,"aria-label":"Go to Home page - Marc Basas Portfolio","aria-current":o.pathname==="/"?"page":void 0,itemProp:"url",children:m.jsx("img",{src:"/img/Logo_temporal_web_marc-03_converted.webp",alt:"Logo",style:{width:"64px",marginTop:"10px"}})}),m.jsxs("div",{className:"header__projects-container",itemScope:!0,itemType:"https://schema.org/ItemList",children:[m.jsx("button",{ref:g,className:"header__link",onClick:h,"aria-label":r?"Close projects list":"Show projects list","aria-expanded":r,"aria-controls":"projects-dropdown",itemProp:"name",translate:"no",children:x&&r?"CLOSE":"PROJECTS"}),r&&(x?m.jsx(fb,{allProjects:f,onClose:()=>c(!1)}):m.jsx("div",{ref:d,className:"header__projects-dropdown",id:"projects-dropdown",role:"menu","aria-label":"Projects list",children:f.map((y,T)=>m.jsxs(Na,{to:`/project/${y.slug}/`,className:"header__project-link",onClick:()=>{v(),c(!1)},role:"menuitem","aria-label":`Go to ${y.title} project - Marc Basas Portfolio`,itemProp:"itemListElement",itemScope:!0,itemType:"https://schema.org/ListItem",children:[m.jsx("span",{itemProp:"name",translate:"no",children:y.title}),m.jsx("meta",{itemProp:"position",content:T+1})]},y.id))}))]})]})})},mb=()=>{const{showContact:r,toggleContact:c,closeContact:o}=qu(),u=La(),f=()=>{c()},d=g=>{g.target.classList.contains("contact-overlay")&&o()};return m.jsxs(m.Fragment,{children:[m.jsxs("footer",{className:"footer",role:"contentinfo","aria-label":"Portfolio footer - contact information and copyright - Marc Basas - Web Developer Portfolio",itemScope:!0,itemType:"https://schema.org/WPFooter",children:[m.jsx("div",{className:"footer__left",itemScope:!0,itemType:"https://schema.org/ContactPoint",children:m.jsx("button",{className:"footer_contact",onClick:f,"aria-label":"Show contact information and about details - Marc Basas Portfolio","aria-expanded":r,"aria-controls":"about-content",itemProp:"name",children:"CONTACT"})}),m.jsx("div",{className:"footer__right",itemScope:!0,itemType:"https://schema.org/CreativeWork",children:u?m.jsx(Na,{to:"/",className:"footer__copyright",onClick:o,"aria-label":"Go to Home page - Marc Basas Portfolio",itemProp:"url",children:"HOME"}):m.jsxs("p",{className:"footer__copyright","aria-label":`Copyright Marc Basas Portfolio ${new Date().getFullYear()}`,itemProp:"copyrightYear",children:["© ",new Date().getFullYear()]})})]}),r&&m.jsx("div",{className:"contact-overlay",onClick:d,role:"dialog","aria-modal":"true","aria-labelledby":"contact-title",children:m.jsxs("div",{className:"contact-content",id:"about-content",itemScope:!0,itemType:"https://schema.org/ContactPoint",children:[m.jsx("h2",{id:"contact-title",className:"visually-hidden",itemProp:"name",children:"Marc Basas - Contact Information - Portfolio Details - Web Developer - REACT Developer - FrontEnd Developer - Web Designer - Game Developer"}),m.jsxs("p",{itemProp:"description",children:["For inquiries and orders:",m.jsx("br",{}),m.jsx("p",{children:m.jsx("br",{})}),m.jsxs("a",{href:"mailto:marcbasasdev@gmail.com",itemProp:"email",children:["marcbasasdev@gmail.com ",m.jsx("br",{})]}),m.jsxs("a",{href:"https://github.com/MarcBasas",itemProp:"GitHub",target:"_blank",rel:"noopener noreferrer",children:["https://github.com/MarcBasas ",m.jsx("br",{})]})]}),m.jsx("p",{itemProp:"description",children:"¡Thanks for visiting!"})]})})]})},pb=()=>m.jsxs(sb,{children:[m.jsxs(Pl,{children:[m.jsx("html",{lang:"en"}),m.jsx("meta",{name:"theme-color",content:"#e5ff70"})]}),m.jsxs("div",{className:"layout",role:"document",children:[m.jsx(db,{}),m.jsx("main",{role:"main",children:m.jsx(Vy,{})}),m.jsx(mb,{})]})]});var hu={exports:{}},vu,sp;function hb(){if(sp)return vu;sp=1;var r="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return vu=r,vu}var gu,fp;function vb(){if(fp)return gu;fp=1;var r=hb();function c(){}function o(){}return o.resetWarningCache=c,gu=function(){function u(g,x,v,h,y,T){if(T!==r){var M=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw M.name="Invariant Violation",M}}u.isRequired=u;function f(){return u}var d={array:u,bigint:u,bool:u,func:u,number:u,object:u,string:u,symbol:u,any:u,arrayOf:f,element:u,elementType:u,instanceOf:f,node:u,objectOf:f,oneOf:f,oneOfType:f,shape:f,exact:f,checkPropTypes:o,resetWarningCache:c};return d.PropTypes=d,d},gu}var dp;function gb(){return dp||(dp=1,hu.exports=vb()()),hu.exports}var yb=gb();const gt=al(yb),Ar=({data:r})=>{const{title:c,description:o,previewImage:u,slug:f}=r;return m.jsxs(Na,{to:`/project/${f}/`,className:"project-card","aria-label":`View ${c} project - Marc Basas Portfolio - Web Developer Portfolio`,itemScope:!0,itemType:"https://schema.org/CreativeWork",children:[m.jsxs("div",{className:"project-image-container",children:[m.jsx("img",{src:u,alt:`Preview of ${c} project - Marc Basas Portfolio - Web Developer Portfolio`,loading:"eager",decoding:"async",className:"project-image",itemProp:"image"}),m.jsx("div",{className:"overlay"})]}),m.jsxs("div",{className:"project-text",children:[m.jsx("h3",{itemProp:"name",children:c}),m.jsx("meta",{itemProp:"description",content:o})]})]})};Ar.propTypes={data:gt.shape({title:gt.string.isRequired,description:gt.string.isRequired,previewImage:gt.string.isRequired,slug:gt.string.isRequired}).isRequired};const In=3,ei=(...r)=>{typeof window!="undefined"&&window.__SCROLL_DEBUG__&&console.log("[scroll]",...r)},yu=(r,c)=>Array.from({length:c},()=>r).flat(),bb=()=>{const r=w.useRef(null),c=w.useRef(null),o=w.useRef(!1),u=w.useRef(!1),f=w.useRef(0),d=w.useRef(0),g=La(),{projects:x}=Nr(),v=w.useMemo(()=>yu(x.web,In),[x.web]),h=w.useMemo(()=>yu(x.games,In),[x.games]),y=w.useMemo(()=>yu([...x.web,...x.games],In),[x.web,x.games]);return w.useEffect(()=>{if(g)return;const T=r.current,M=c.current;if(!T||!M)return;const B=I=>I.clientHeight*(I.children.length/In),k=(I,oe)=>{const pe=((I-oe)%oe+oe)%oe;return oe+pe},Q=setTimeout(()=>{const I=B(T),oe=B(M);o.current=!0,u.current=!0,T.scrollTop=I,M.scrollTop=oe,f.current=T.scrollTop,d.current=M.scrollTop,ei("init",{lch:I,rch:oe,leftTop:T.scrollTop,rightTop:M.scrollTop})},50),Y=(I,oe,je,pe,Ae,He,Ge)=>{if(He.current){He.current=!1,pe.current=oe.scrollTop,ei(I,"echo consumed",{top:oe.scrollTop});return}const Me=B(oe),R=B(je),U=oe.scrollTop,_=U-pe.current;pe.current=U;const X=k(je.scrollTop+_,R),b=je.scrollTop;X!==je.scrollTop&&(Ge.current=!0,je.scrollTop=X,Ae.current=X);const z=k(U,Me),G=z!==U;G&&(He.current=!0,oe.scrollTop=z,pe.current=z),ei(I,{delta:_.toFixed(2),srcTop:U.toFixed(2),srcWrap:G?`${U.toFixed(1)}→${z.toFixed(1)}`:"—",tgtBefore:b.toFixed(2),tgtAfter:X.toFixed(2),srcCopyH:Me,tgtCopyH:R})};let q=!1,F=!1,P=0;const le=()=>{P=0,q&&(q=!1,Y("L",T,M,f,d,o,u)),F&&(F=!1,Y("R",M,T,d,f,u,o))},Z=()=>{P===0&&(P=requestAnimationFrame(le))},ve=()=>{q=!0,Z()},ie=()=>{F=!0,Z()};return T.addEventListener("scroll",ve,{passive:!0}),M.addEventListener("scroll",ie,{passive:!0}),()=>{clearTimeout(Q),P!==0&&cancelAnimationFrame(P),T.removeEventListener("scroll",ve),M.removeEventListener("scroll",ie)}},[g]),w.useEffect(()=>{if(!g)return;const T=document.getElementById("mobile-scroll-container");if(!T)return;const M=q=>q.clientHeight*(q.children.length/In),B=setTimeout(()=>{T.scrollTop=M(T)},50);let k=0;const Q=()=>{k=0;const q=M(T);T.scrollTop>=2*q?(ei("M wrap down",{from:T.scrollTop,to:T.scrollTop-q}),T.scrollTop-=q):T.scrollTop<q&&(ei("M wrap up",{from:T.scrollTop,to:T.scrollTop+q}),T.scrollTop+=q)},Y=()=>{k===0&&(k=requestAnimationFrame(Q))};return T.addEventListener("scroll",Y,{passive:!0}),()=>{clearTimeout(B),k!==0&&cancelAnimationFrame(k),T.removeEventListener("scroll",Y)}},[g]),m.jsxs(m.Fragment,{children:[m.jsxs(Pl,{children:[m.jsx("title",{children:"Marc Basas - Web Developer & Game Developer Barcelona | Portfolio Frontend & Fullstack"}),m.jsx("meta",{name:"description",content:"Portfolio de Marc Basas, programador web autónomo en Barcelona. Especializado en desarrollo frontend y fullstack, servicios de programación web para empresas y proyectos personalizados. Descubre mis proyectos de desarrollo web y aplicaciones interactivas."}),m.jsx("meta",{name:"keywords",content:"programador autonomo, programador web autonomo, programador barcelona, portfolio programador, desarrollo web barcelona, programador freelance barcelona, servicios programacion web, frontend barcelona, fullstack barcelona, proyectos web barcelona, Marc Basas, desarrollador independiente"}),m.jsx("meta",{name:"author",content:"Marc Basas"}),m.jsx("meta",{property:"og:title",content:"Marc Basas - Programador Web Autónomo Barcelona | Portfolio"}),m.jsx("meta",{property:"og:description",content:"Portfolio de programador web autónomo en Barcelona. Proyectos de desarrollo frontend y fullstack, aplicaciones web interactivas y servicios de programación para empresas."}),m.jsx("meta",{property:"og:type",content:"website"}),m.jsx("meta",{property:"og:url",content:"https://www.marcbasas.com"}),m.jsx("meta",{property:"og:site_name",content:"Marc Basas - Programador Web Autónomo Barcelona"}),m.jsx("meta",{property:"og:locale",content:"es_ES"}),m.jsx("meta",{name:"twitter:card",content:"summary_large_image"}),m.jsx("meta",{name:"twitter:title",content:"Marc Basas - Programador Web Autónomo Barcelona"}),m.jsx("meta",{name:"twitter:description",content:"Portfolio de programador web autónomo en Barcelona. Servicios de desarrollo frontend y fullstack para empresas y proyectos personalizados."}),m.jsx("meta",{name:"twitter:url",content:"https://www.marcbasas.com"}),m.jsx("link",{rel:"canonical",href:"https://www.marcbasas.com/"})]}),g?m.jsx("div",{id:"mobile-scroll-container",className:"mobile-landing-container",role:"main","aria-label":"Lista de proyectos",children:y.map((T,M)=>m.jsx(Ar,{data:T,"aria-label":`Proyecto: ${T.title}`,translate:"no"},`mobile-${M}`))}):m.jsxs("div",{className:"landing-container",role:"main","aria-label":"Lista de proyectos",children:[m.jsx("div",{className:"column left-column",ref:r,role:"region","aria-label":"Proyectos web",children:v.map((T,M)=>m.jsx(Ar,{data:T,"aria-label":`Proyecto web: ${T.title}`},`web-${M}`))}),m.jsx("div",{className:"column right-column",ref:c,role:"region","aria-label":"Proyectos de videojuegos",children:h.map((T,M)=>m.jsx(Ar,{data:T,"aria-label":`Proyecto de videojuego: ${T.title}`},`game-${M}`))})]})]})},xb="modulepreload",Sb=function(r){return"/"+r},mp={},Fp=function(c,o,u){let f=Promise.resolve();if(o&&o.length>0){let g=function(h){return Promise.all(h.map(y=>Promise.resolve(y).then(T=>({status:"fulfilled",value:T}),T=>({status:"rejected",reason:T}))))};document.getElementsByTagName("link");const x=document.querySelector("meta[property=csp-nonce]"),v=(x==null?void 0:x.nonce)||(x==null?void 0:x.getAttribute("nonce"));f=g(o.map(h=>{if(h=Sb(h),h in mp)return;mp[h]=!0;const y=h.endsWith(".css"),T=y?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${T}`))return;const M=document.createElement("link");if(M.rel=y?"stylesheet":xb,y||(M.as="script"),M.crossOrigin="",M.href=h,v&&M.setAttribute("nonce",v),document.head.appendChild(M),y)return new Promise((B,k)=>{M.addEventListener("load",B),M.addEventListener("error",()=>k(new Error(`Unable to preload CSS for ${h}`)))})}))}function d(g){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=g,window.dispatchEvent(x),!x.defaultPrevented)throw g}return f.then(g=>{for(const x of g||[])x.status==="rejected"&&d(x.reason);return c().catch(d)})};class Eb extends _t.Component{constructor(c){super(c),this.state={hasError:!1,error:null}}static getDerivedStateFromError(c){return{hasError:!0,error:c}}componentDidCatch(c,o){console.error("LiveEditor Error Boundary caught an error:",c,o)}render(){var c;return this.state.hasError?m.jsxs("div",{className:"live-editor-error",children:[m.jsx("h3",{children:"Error en el Live Editor"}),m.jsx("p",{children:"Ha ocurrido un error al cargar el editor de código."}),m.jsxs("details",{style:{marginTop:"1rem",fontSize:"0.8rem",color:"#666"},children:[m.jsx("summary",{children:"Detalles del error"}),m.jsx("pre",{style:{marginTop:"0.5rem",whiteSpace:"pre-wrap"},children:(c=this.state.error)==null?void 0:c.toString()})]}),m.jsx("button",{onClick:()=>this.setState({hasError:!1,error:null}),style:{marginTop:"1rem",padding:"0.5rem 1rem",backgroundColor:"#1b1b1b",color:"#dbd9c3",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Intentar de nuevo"})]}):this.props.children}}const wb=w.lazy(()=>Fp(()=>import("./LiveEditorDesktop-ULZpcT4r.js"),__vite__mapDeps([0,1]))),Tb=w.lazy(()=>Fp(()=>import("./LiveEditorMobile-BtUSL0VF.js"),__vite__mapDeps([2,1]))),jb=({project:r})=>{const c=La(),[o,u]=w.useState(!1),[f,d]=w.useState(!1);w.useEffect(()=>{typeof window!="undefined"&&typeof document!="undefined"&&!window.navigator.userAgent.includes("Chrome-Lighthouse")&&d(!0)},[]),w.useEffect(()=>{if(f){const x=setTimeout(()=>u(!0),200);return()=>clearTimeout(x)}},[f]);const g=()=>m.jsx("div",{style:{padding:"2rem",textAlign:"center",color:"#666",minHeight:"400px",display:"flex",alignItems:"center",justifyContent:"center",backgroundColor:"var(--color-background)",border:"1px solid #ddd",borderRadius:"8px"},children:m.jsx("p",{children:"Loading Live Editor..."})});return!f||!o?m.jsx(g,{}):!r||!r.files?m.jsx("div",{style:{padding:"2rem",textAlign:"center",color:"#666",minHeight:"400px",display:"flex",alignItems:"center",justifyContent:"center",backgroundColor:"var(--color-background)",border:"1px solid #ddd",borderRadius:"8px"},children:m.jsx("p",{children:"No hay demo disponible para este proyecto."})}):m.jsx(Eb,{children:m.jsx(w.Suspense,{fallback:m.jsx(g,{}),children:c?m.jsx(Tb,{project:r}):m.jsx(wb,{project:r})})})},Ip=({title:r,url:c})=>m.jsxs("div",{className:"game-frame-container",role:"region","aria-label":`${r} game container`,itemScope:!0,itemType:"https://schema.org/VideoGame",children:[m.jsx("meta",{itemProp:"name",content:r}),m.jsx("meta",{itemProp:"gamePlatform",content:"Web Browser"}),m.jsx("iframe",{src:c,title:`${r} - Game`,className:"game-frame",allow:"fullscreen",sandbox:"allow-scripts allow-same-origin allow-popups allow-pointer-lock allow-forms","aria-label":`${r} game content`,itemProp:"gameItem",loading:"eager"})]});Ip.propTypes={title:gt.string.isRequired,url:gt.string.isRequired};const Cu=_t.memo(function({src:c,poster:o,title:u="Video de Marc Basas"}){const f=w.useRef(null),d=w.useRef(null),g=w.useRef(null),[x,v]=w.useState(!1),[h,y]=w.useState(!1),[T,M]=w.useState(!1),[B,k]=w.useState(!1),Q=w.useRef(null),[Y,q]=w.useState(0),[F,P]=w.useState(!1),le=La(),Z=/iPad|iPhone|iPod/.test(navigator.userAgent)&&!window.MSStream,ve=w.useCallback(()=>{d.current&&(d.current.paused?(d.current.play(),v(!0)):(d.current.pause(),v(!1)))},[]),ie=w.useCallback(()=>{y(Z?!!document.webkitFullscreenElement:!!document.fullscreenElement)},[Z]),I=w.useCallback(()=>{d.current&&(Z?d.current.webkitDisplayingFullscreen?d.current.webkitExitFullscreen():d.current.webkitEnterFullscreen():document.fullscreenElement?document.exitFullscreen():f.current.requestFullscreen().catch(R=>{console.warn("Error al intentar pantalla completa:",R)}))},[Z]),oe=()=>{M(!0),Q.current&&clearTimeout(Q.current)},je=()=>{Q.current=setTimeout(()=>{M(!1)},1500)};w.useEffect(()=>{const R=U=>{var _;U.key==="Escape"&&(Z&&((_=d.current)!=null&&_.webkitDisplayingFullscreen)?d.current.webkitExitFullscreen():document.fullscreenElement&&document.exitFullscreen())};return window.addEventListener("keydown",R),()=>{window.removeEventListener("keydown",R)}},[Z]),w.useEffect(()=>{const R=d.current;if(!R)return;const U=()=>v(!0),_=()=>v(!1),X=()=>y(!0),b=()=>y(!1);return R.addEventListener("play",U),R.addEventListener("pause",_),Z?(R.addEventListener("webkitbeginfullscreen",X),R.addEventListener("webkitendfullscreen",b),document.addEventListener("webkitfullscreenchange",ie)):document.addEventListener("fullscreenchange",ie),()=>{R.removeEventListener("play",U),R.removeEventListener("pause",_),Z?(R.removeEventListener("webkitbeginfullscreen",X),R.removeEventListener("webkitendfullscreen",b),document.removeEventListener("webkitfullscreenchange",ie)):document.removeEventListener("fullscreenchange",ie)}},[ie,Z]),w.useEffect(()=>()=>{Q.current&&clearTimeout(Q.current)},[]),w.useEffect(()=>{const R=d.current;if(!R)return;const U=()=>{F||q(R.currentTime/R.duration||0)};return R.addEventListener("timeupdate",U),R.addEventListener("loadedmetadata",U),()=>{R.removeEventListener("timeupdate",U),R.removeEventListener("loadedmetadata",U)}},[F]);const pe=R=>{var z;const U=(z=g.current)==null?void 0:z.getBoundingClientRect();if(!U)return;const{clientX:_}=R.changedTouches?R.changedTouches[0]:R,X=_-U.left,b=Math.max(0,Math.min(1,X/U.width));d.current&&d.current.duration&&(d.current.currentTime=b*d.current.duration),q(b)},Ae=R=>{P(!0),pe(R),window.addEventListener("mousemove",He),window.addEventListener("mouseup",Ge),window.addEventListener("touchmove",He),window.addEventListener("touchend",Ge)},He=R=>{pe(R)},Ge=R=>{pe(R),P(!1),window.removeEventListener("mousemove",He),window.removeEventListener("mouseup",Ge),window.removeEventListener("touchmove",He),window.removeEventListener("touchend",Ge)},Me=()=>{k(!0)};return m.jsxs("section",{className:`video-player-container${h?" fullscreen":""}`,"aria-label":"Reproductor de video de Marc Basas",lang:"es",tabIndex:-1,role:"region",itemScope:!0,itemType:"https://schema.org/VideoObject",children:[m.jsx("meta",{itemProp:"author",content:"Marc Basas"}),m.jsxs("div",{className:"video-wrapper",ref:f,onMouseEnter:le?void 0:oe,onMouseLeave:le?void 0:je,onTouchStart:le?oe:void 0,onTouchEnd:le?je:void 0,children:[B?m.jsx("div",{className:"video-error-fallback",role:"alert",style:{color:"red",width:"100%",textAlign:"center",padding:"2rem"},children:"No se pudo cargar el video. Por favor, inténtalo más tarde."}):m.jsx("video",{ref:d,src:c,poster:o,className:"video-element",autoPlay:!0,muted:!0,playsInline:!0,controls:!1,title:u,"aria-label":u,tabIndex:0,itemProp:"contentUrl",onError:Me}),!B&&m.jsxs(m.Fragment,{children:[m.jsxs("div",{ref:g,className:"video-progress-bar",onClick:pe,onMouseDown:Ae,style:{position:"absolute",left:0,right:0,bottom:0,height:"4px",cursor:"pointer",zIndex:10},role:"slider","aria-valuenow":Y*100,"aria-valuemin":0,"aria-valuemax":100,tabIndex:0,children:[m.jsx("div",{className:"video-progress-bar-inner",style:{width:`${Y*100}%`,height:"100%",background:"var(--color-menu)",transition:F?"none":"width 0.35s cubic-bezier(0.4,0,0.2,1)"}}),m.jsx("div",{className:"video-progress-bar-bg",style:{position:"absolute",left:0,top:0,width:"100%",height:"100%",background:"rgba(19,19,19,0.3)",pointerEvents:"none"}})]}),m.jsxs("nav",{className:`video-controls${h?" fullscreen":""}${T?" visible":""}`,"aria-label":"Controles de video",tabIndex:-1,children:[m.jsx("div",{className:"controls-left",children:m.jsx("button",{onClick:ve,className:"video-btn","aria-label":x?"Pausar video":"Reproducir video",title:x?"Pausar video":"Reproducir video",type:"button",tabIndex:0,role:"button",children:x?"[  PAUSE  ]":"[  PLAY  ]"})}),m.jsx("div",{className:"controls-right",children:m.jsx("button",{onClick:I,className:"video-btn","aria-label":"Pantalla completa",title:"Pantalla completa",type:"button",tabIndex:0,role:"button",children:"[  FULLSCREEN  ]"})})]})]})]})]})});Cu.propTypes={src:gt.string.isRequired,poster:gt.string,title:gt.string};const eh=({previewImage:r})=>m.jsx(m.Fragment,{children:m.jsxs("div",{className:"project-notfound-container",children:[m.jsx("div",{className:"project-notfound-background",style:{backgroundImage:r?`url(${r})`:"none"}}),m.jsxs("div",{className:"project-notfound-content",children:[m.jsx("h1",{className:"project-notfound-title",children:"Proyecto en desarrollo."}),m.jsx("p",{className:"project-notfound-text",children:"El proyecto que buscas aún está en construcción."})]})]})});eh.propTypes={previewImage:gt.string};const th=()=>m.jsxs(m.Fragment,{children:[m.jsx(Pl,{children:m.jsx("meta",{name:"robots",content:"noindex, nofollow"})}),m.jsxs("div",{className:"notfound-container",children:[m.jsx("h1",{className:"notfound-title",children:"Page not found"}),m.jsx("p",{className:"notfound-text",children:"Sorry, the page you are looking for does not exist or has been deleted."})]})]}),ah=({style:r})=>m.jsxs("svg",{width:"1em",height:"1em",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",style:r,"aria-hidden":"true",focusable:"false",children:[m.jsx("path",{d:"M10.5 2H14v3.5M6 10l7.5-7.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),m.jsx("rect",{x:"2",y:"6",width:"8",height:"8",rx:"2",stroke:"currentColor",strokeWidth:"1.5"})]}),lh=({url:r})=>m.jsxs("a",{href:r,target:"_blank",rel:"noopener noreferrer",className:"project-link",children:["Visit the web ",m.jsx(ah,{style:{marginLeft:4,verticalAlign:"middle"}})]});lh.propTypes={url:gt.string.isRequired};const nh=({git:r})=>m.jsxs("a",{href:r,target:"_blank",rel:"noopener noreferrer",className:"project-link",children:["Here is the code in GitHub ",m.jsx(ah,{style:{marginLeft:4,verticalAlign:"middle"}})]});nh.propTypes={git:gt.string.isRequired};const Ab=()=>{var g,x,v;const{slug:r}=Dy(),{projects:c}=Nr(),o=w.useMemo(()=>[...c.web,...c.games].find(T=>T.slug===r),[r,c]),u=w.useMemo(()=>o?we(W({},o),{files:o.files?W({},o.files):void 0}):null,[o==null?void 0:o.id,o==null?void 0:o.title,(g=o==null?void 0:o.files)==null?void 0:g.html,(x=o==null?void 0:o.files)==null?void 0:x.css,(v=o==null?void 0:o.files)==null?void 0:v.js,o==null?void 0:o.slug,o==null?void 0:o.category]),f=La();if(!o)return m.jsx(th,{});const d=o.slug==="constellations";return m.jsxs("div",{className:"project-page",role:"main","aria-label":`${o.title} - Project Details - Marc Basas Portfolio`,itemScope:!0,itemType:"https://schema.org/CreativeWork",children:[m.jsxs(Pl,{children:[m.jsxs("title",{translate:"no",children:[o.title," | Marc Basas"]}),m.jsx("meta",{name:"description",content:o.description}),m.jsx("meta",{name:"keywords",content:o.keywords}),m.jsx("meta",{name:"author",content:"Marc Basas"}),m.jsx("meta",{property:"og:title",content:`${o.title} | Portfolio de Marc Basas`}),m.jsx("meta",{property:"og:description",content:o.description}),o.previewImage&&m.jsx("meta",{property:"og:image",content:o.previewImage}),m.jsx("meta",{name:"twitter:card",content:"summary_large_image"}),m.jsx("meta",{name:"twitter:title",content:`${o.title} | Portfolio de Marc Basas`}),m.jsx("meta",{name:"twitter:description",content:o.description}),o.previewImage&&m.jsx("meta",{name:"twitter:image",content:o.previewImage}),m.jsx("link",{rel:"canonical",href:`https://www.marcbasas.com/project/${o.slug}/`})]}),m.jsxs("div",{className:"project-content",itemScope:!0,itemType:"https://schema.org/WebPage",children:[m.jsx("h1",{className:"project-title",itemProp:"name",translate:"no",children:o.titleMin}),m.jsx("p",{className:"project-description",itemProp:"description",children:o.description}),m.jsxs("div",{className:"project-dynamic-content",children:[o.finished===!1&&m.jsx(eh,{previewImage:o.previewImage}),o.finished!==!1&&m.jsxs(m.Fragment,{children:[d&&f&&o.video&&m.jsx(Cu,{src:o.video,poster:o.poster||o.previewImage}),!d&&o.video&&m.jsx(Cu,{src:o.video,poster:o.poster||o.previewImage}),o.category==="demo"&&typeof o.files=="object"&&m.jsx(jb,{project:u}),(d&&!f||!d&&o.url&&o.slug&&o.category!=="demo"&&o.category!=="final")&&m.jsx(Ip,{title:o.title,url:o.url}),m.jsxs("div",{className:"project-links-row",children:[o.git&&(o.category===void 0||o.category==="games")&&m.jsx(nh,{git:o.git}),o.category==="final"&&o.url&&m.jsx(lh,{url:o.url})]})]})]})]})]})},Mb=_t.memo(Ab),Rb=()=>{const r=La();return m.jsxs(m.Fragment,{children:[m.jsxs(Pl,{children:[m.jsx("title",{children:"About | Marc Basas - Web Developer & Game Developer Barcelona"}),m.jsx("meta",{name:"description",content:"Conoce a Marc Basas, programador web autónomo en Barcelona especializado en desarrollo frontend y fullstack. Experiencia en servicios de programación web para empresas, desarrollo de aplicaciones a medida y soluciones digitales. Freelancer con formación en desarrollo web y videojuegos."}),m.jsx("meta",{name:"keywords",content:"programador autonomo barcelona, programador web autonomo, Marc Basas, freelancer barcelona, desarrollador independiente barcelona, servicios programacion web barcelona, experiencia programador web, formacion desarrollo web, programador frontend barcelona, programador fullstack barcelona"}),m.jsx("meta",{name:"author",content:"Marc Basas"}),m.jsx("meta",{property:"og:title",content:"About | Marc Basas - Web Developer & Game Developer Barcelona"}),m.jsx("meta",{property:"og:description",content:"Conoce la experiencia y formación de Marc Basas, programador web autónomo en Barcelona. Especializado en desarrollo frontend y fullstack, con servicios de programación para empresas."}),m.jsx("meta",{property:"og:type",content:"website"}),m.jsx("meta",{property:"og:url",content:"https://www.marcbasas.com/about"}),m.jsx("meta",{property:"og:site_name",content:"Marc Basas - Programador Web Autónomo Barcelona"}),m.jsx("meta",{property:"og:locale",content:"es_ES"}),m.jsx("meta",{name:"twitter:card",content:"summary_large_image"}),m.jsx("meta",{name:"twitter:title",content:"About | Marc Basas - Web Developer & Game Developer Barcelona"}),m.jsx("meta",{name:"twitter:description",content:"Programador web autónomo en Barcelona con experiencia en desarrollo frontend y fullstack. Servicios de programación web para empresas y proyectos personalizados."}),m.jsx("meta",{name:"twitter:url",content:"https://www.marcbasas.com/about"}),m.jsx("link",{rel:"canonical",href:"https://www.marcbasas.com/about/"})]}),m.jsxs("main",{className:`about-page${r?" about-page--mobile":""}`,role:"main","aria-label":"About Marc Basas - Professional Background and Experience - Web Developer Portfolio",itemScope:!0,itemType:"https://schema.org/AboutPage",children:[m.jsxs("div",{className:"about-content",itemScope:!0,itemType:"https://schema.org/Person",children:[m.jsxs("section",{className:"about-section1","aria-labelledby":"about-title",itemProp:"description",children:[m.jsx("h2",{id:"about-title",itemProp:"name",children:"About"}),m.jsx("p",{children:"I'm a freelance web developer based in Barcelona, specializing in frontend and fullstack development. I create functional websites using fundamental technologies like HTML, CSS, and JavaScript, along with modern tools like React, Angular, or Vue when they add value and efficiency to the project."}),m.jsx("p",{children:"As a freelance developer, I focus on providing practical solutions that help businesses and creatives materialize their projects."}),m.jsx("p",{children:"In my free time, I develop small games with Unity, Pygame, or pure JavaScript for fun."}),m.jsx("p",{children:"I also worked for two years at a consulting company. The first year I developed backend systems in Java, and the second year I worked on web applications with React and Node.js from Figma designs. This experience solidified me as a web developer before becoming a freelancer."})]}),m.jsxs("section",{className:"about-section2","aria-labelledby":"experience-title",itemProp:"knowsAbout",children:[m.jsx("h2",{id:"experience-title",itemProp:"jobTitle",children:"Education and Experience"}),m.jsx("p",{children:"2024–2025, Currently working as a freelance web developer in Barcelona."}),m.jsxs("p",{children:["2023-2024, NTTDATA",m.jsx("br",{}),"Frontend Developer. ",m.jsx("br",{}),"Developed web applications using React, JavaScript/TypeScript. Collaborated with design and backend teams to ensure seamless UX/UI."]}),m.jsxs("p",{children:["2022-2023, NTTDATA",m.jsx("br",{}),"Backend Developer. ",m.jsx("br",{}),"Built microservices with Spring Boot, Apache Kafka, and MongoDB. Automated CI/CD pipelines with Jenkins for deployment."]}),m.jsxs("p",{children:["2023–Present, Universitat Oberta de Catalunya",m.jsx("br",{}),"Master's Degree in Design and Programming of Video Games."]}),m.jsxs("p",{children:["2015 - 2019, Universitat de Vic",m.jsx("br",{}),"Bachelor’s Degree in Multimedia, Applications and Video Games."]})]})]}),m.jsx("div",{className:"about-image-container",children:m.jsx("img",{src:"/img/About_img.webp",alt:"",className:"about-image",itemProp:"image"})})]})]})},Lr=(f,d)=>ze(void 0,[f,d],function*(r,{method:c="POST",body:o,errorMessage:u}){const g=o instanceof FormData;try{const x=yield fetch(`${zr}${r}`,{method:c,headers:W({Authorization:`Bearer ${localStorage.getItem("adminToken")}`},o&&!g&&{"Content-Type":"application/json"}),body:g?o:o&&JSON.stringify(o)});if(!x.ok){const v=yield x.json().catch(()=>({}));throw new Error(v.error||u)}return yield x.json()}catch(x){throw console.error(`${u}:`,x),x}}),Gu=(r,c,o,u)=>{const f=new FormData;return f.append(c,o),Lr(r,{body:f,errorMessage:u})},Db=r=>ze(void 0,null,function*(){return(yield fetch(`${zr}/api/auth/validate`,{method:"POST",headers:{Authorization:`Bearer ${r}`}})).ok}),bu=(r,c)=>Lr("/api/admin/save-projects",{body:{projects:r,deletedProject:c},errorMessage:"Error al guardar los proyectos"}),Cb=r=>Gu("/api/admin/upload-image","image",r,"Error al subir la imagen"),Ob=r=>Gu("/api/admin/upload-video","video",r,"Error al subir el video"),_b=r=>Gu("/api/admin/upload-demo","demoFile",r,"Error al subir el archivo demo"),zb=()=>Lr("/api/admin/backups",{method:"GET",errorMessage:"Error al cargar los backups"}),Nb=r=>Lr(`/api/admin/backups/${encodeURIComponent(r)}/restore`,{errorMessage:"Error al restaurar el backup"}),Lb=({onLogin:r})=>{const[c,o]=w.useState(""),[u,f]=w.useState(!1),[d,g]=w.useState(""),x=v=>ze(void 0,null,function*(){v.preventDefault(),f(!0),g("");try{const h=yield fetch(`${zr}/api/auth/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pin:c})}),y=yield h.json();h.ok?(localStorage.setItem("adminToken",y.token),localStorage.setItem("adminTokenExpiry",Date.now()+y.expiresIn),r(y.token)):g(y.error||"PIN incorrecto")}catch(h){g("Error de conexión. Verifica que el servidor esté funcionando.")}finally{f(!1)}});return m.jsx("div",{className:"admin-login",children:m.jsxs("div",{className:"admin-login__container",children:[m.jsx("h1",{className:"admin-login__title",children:"PANELL D'ADMINISTRACIÓ"}),m.jsxs("form",{onSubmit:x,className:"admin-login__form",children:[m.jsx("div",{className:"admin-login__input-group",children:m.jsx("input",{type:"password",value:c,onChange:v=>o(v.target.value),placeholder:"PIN d'accés",className:"admin-login__input",required:!0,autoFocus:!0})}),d&&m.jsx("div",{className:"admin-login__error",children:d}),m.jsx("button",{type:"submit",className:"admin-login__button",disabled:u,children:u?"Verificant...":"ACCEDIR"})]})]})})},Hb=()=>{const[r,c]=w.useState(!1),{projects:o,refreshAfterAdminChange:u}=Nr(),[f,d]=w.useState(o),[g,x]=w.useState(!1),[v,h]=w.useState(null),[y,T]=w.useState({type:"web",category:"final",title:"",titleMin:"",slug:"",finished:!0,description:"",previewImage:"",video:"",poster:"",url:"",git:"",keywords:"",files:""}),[M,B]=w.useState({previewImage:!1,video:!1,poster:!1,demo:!1}),[k,Q]=w.useState(!1),[Y,q]=w.useState([]),[F,P]=w.useState(!1);w.useEffect(()=>{ze(void 0,null,function*(){const X=localStorage.getItem("adminToken"),b=localStorage.getItem("adminTokenExpiry");if(X&&b&&Date.now()<parseInt(b))try{(yield Db(X))?(c(!0),Z()):(localStorage.removeItem("adminToken"),localStorage.removeItem("adminTokenExpiry"))}catch(z){console.error("Error verificando token:",z),localStorage.removeItem("adminToken"),localStorage.removeItem("adminTokenExpiry")}})},[]),w.useEffect(()=>{d(o)},[o]);const le=()=>ze(void 0,null,function*(){c(!0),yield Z()}),Z=()=>ze(void 0,null,function*(){try{yield u()}catch(_){console.error("Error refrescando proyectos:",_)}}),ve=()=>{localStorage.removeItem("adminToken"),localStorage.removeItem("adminTokenExpiry"),c(!1)},ie=()=>{T({type:"web",category:"final",title:"",titleMin:"",slug:"",finished:!0,description:"",previewImage:"",video:"",poster:"",url:"",git:"",keywords:"",files:""}),B({previewImage:!1,video:!1,poster:!1,demo:!1}),h(null),x(!1)},I=_=>{const{name:X,value:b,type:z,checked:G}=_.target;T(V=>{const K=we(W({},V),{[X]:z==="checkbox"?G:b});return X==="type"&&(b==="web"?(K.category="final",K.git=""):b==="games"&&(K.category="games",K.files="")),X==="finished"&&!G&&(K.video="",K.poster="",K.url="",K.git="",K.files=""),K})},oe=_=>_.toLowerCase().replace(/[^a-z0-9\s-]/g,"").replace(/\s+/g,"-").replace(/-+/g,"-").trim(),je=()=>{const _=[...f.web,...f.games];return Math.max(..._.map(b=>b.id),0)+1},pe=(_,X)=>ze(void 0,null,function*(){B(b=>we(W({},b),{[X]:!0}));try{let b;switch(X){case"previewImage":case"poster":b=yield Cb(_);break;case"video":b=yield Ob(_);break;case"demo":b=yield _b(_);break;default:throw new Error("Tipo de archivo no válido")}T(z=>W(W({},z),X==="demo"?{files:b.exportName}:{[X]:b.path})),alert(`${b.message}`)}catch(b){alert(`Error en pujar arxiu: ${b.message}`)}finally{B(b=>we(W({},b),{[X]:!1}))}}),Ae=_=>ze(void 0,null,function*(){if(_.preventDefault(),y.finished){if(y.type==="web"&&y.category==="final"){if(!y.video||!y.poster||!y.url){alert("Els projectes web finals han de tenir vídeo, poster i URL");return}}else if(y.type==="web"&&y.category==="demo"){if(!y.files){alert("Els projectes web demo han de tenir un arxiu de demo");return}}else if(y.type==="games"&&(!y.video||!y.poster||!y.url||!y.git)){alert("Els jocs han de tenir vídeo, poster, URL i GitHub");return}}const X=we(W({},y),{id:v?v.id:je(),slug:y.slug||oe(y.title)});y.finished?y.type==="web"?y.category==="final"?(delete X.files,delete X.git):y.category==="demo"&&(delete X.git,delete X.url,delete X.video,delete X.poster):y.type==="games"&&(delete X.files,X.category="games"):(delete X.video,delete X.poster,delete X.url,delete X.git,delete X.files),delete X.type;try{const b=W({},f);if(v){const{id:z,type:G}=v;y.type===G?b[G]=b[G].map(V=>V.id===z?X:V):(b[G]=b[G].filter(V=>V.id!==z),b[y.type]=[...b[y.type],X])}else b[y.type]=[...b[y.type],X];yield bu(b),d(b),u(),ie(),alert(v?"Projecte actualitzat correctament":"Projecte afegit correctament")}catch(b){alert("Error en desar el projecte: "+b.message)}}),He=(_,X)=>{h(we(W({},_),{type:X}));let b="final";X==="web"&&_.files?b="demo":X==="games"&&(b="games"),T(we(W({},_),{type:X,category:b,video:_.video||"",poster:_.poster||"",url:_.url||"",git:_.git||"",files:_.files||""})),x(!0)},Ge=(_,X)=>ze(void 0,null,function*(){var b;if(window.confirm("Estàs segur que vols eliminar aquest projecte?"))try{const z=f[X].find(de=>de.id===_),G=W({},f);G[X]=G[X].filter(de=>de.id!==_);const V=yield bu(G,z);d(G),u();let K="Projecte eliminat correctament";(b=V.backup)!=null&&b.created&&(K+=`
Backup creat: ${V.backup.backupId}`),alert(K)}catch(z){alert("Error en eliminar el projecte: "+z.message)}}),Me=()=>ze(void 0,null,function*(){P(!0);try{const _=yield zb();q(_.backups||[])}catch(_){alert("Error carregant backups: "+_.message)}finally{P(!1)}}),R=()=>ze(void 0,null,function*(){Q(!0),yield Me()}),U=(_,X)=>ze(void 0,null,function*(){if(window.confirm(`Estàs segur que vols restaurar el projecte "${X}"?`))try{const{project:b}=yield Nb(_);delete b.originalFiles;const z=[...f.web,...f.games];if(!z.some(G=>G.slug===b.slug)){const G=["final","demo"].includes(b.category)?"web":"games";z.some(V=>V.id===b.id)&&(b.id=je()),yield bu(we(W({},f),{[G]:[...f[G],b]}))}yield u(),alert(`Projecte "${X}" restaurat correctament`),Q(!1)}catch(b){alert("Error restaurant el backup: "+b.message)}});return r?m.jsxs(m.Fragment,{children:[m.jsxs(Pl,{children:[m.jsx("title",{children:"Panell d'Administració - Portfolio"}),m.jsx("meta",{name:"robots",content:"noindex, nofollow"}),m.jsx("style",{children:`
          body {
            margin: 0;
            padding: 0;
            overflow: auto !important;
            height: auto !important;
          }
          #root {
            height: auto !important;
            overflow: visible !important;
          }
        `})]}),m.jsxs("div",{className:"admin-page",children:[m.jsxs("div",{className:"admin-header",children:[m.jsx("a",{href:"/",className:"btn-back-portfolio",children:"← TORNAR AL PORTFOLIO"}),m.jsx("h1",{children:"PANELL D'ADMINISTRACIÓ"}),m.jsxs("div",{className:"admin-header-actions",children:[m.jsx("button",{className:"btn-backup-history",onClick:R,title:"Veure historial de backups",children:"HISTORIAL"}),m.jsx("button",{className:"btn-logout",onClick:ve,title:"Cerrar sesión",children:"SORTIR"})]})]}),g&&m.jsx("div",{className:"modal-overlay",children:m.jsxs("div",{className:"project-form-modal",children:[m.jsxs("div",{className:"modal-header",children:[m.jsx("h2",{children:v?"EDITAR PROJECTE":"AFEGIR NOU PROJECTE"}),m.jsx("button",{className:"btn-close",onClick:ie,children:"×"})]}),m.jsxs("form",{onSubmit:Ae,className:"project-form",children:[m.jsxs("div",{className:"form-group",children:[m.jsx("label",{children:"Tipus:"}),m.jsxs("select",{name:"type",value:y.type,onChange:I,required:!0,children:[m.jsx("option",{value:"web",children:"Web"}),m.jsx("option",{value:"games",children:"Jocs"})]})]}),y.type==="web"&&m.jsxs("div",{className:"form-group",children:[m.jsx("label",{children:"Categoria:"}),m.jsxs("select",{name:"category",value:y.category,onChange:I,required:!0,children:[m.jsx("option",{value:"final",children:"Final"}),m.jsx("option",{value:"demo",children:"Demo"})]})]}),m.jsxs("div",{className:"form-group",children:[m.jsx("label",{children:"Títol:"}),m.jsx("input",{type:"text",name:"title",value:y.title,onChange:I,required:!0})]}),m.jsxs("div",{className:"form-group",children:[m.jsx("label",{children:"Títol Curt:"}),m.jsx("input",{type:"text",name:"titleMin",value:y.titleMin,onChange:I,required:!0})]}),m.jsxs("div",{className:"form-group",children:[m.jsx("label",{children:"Slug (URL):"}),m.jsx("input",{type:"text",name:"slug",value:y.slug,onChange:I,placeholder:"Es genera automàticament del títol"})]}),m.jsx("div",{className:"form-group",children:m.jsxs("label",{children:[m.jsx("input",{type:"checkbox",name:"finished",checked:y.finished,onChange:I}),"Projecte acabat"]})}),m.jsxs("div",{className:"form-group",children:[m.jsx("label",{children:"Descripció:"}),m.jsx("textarea",{name:"description",value:y.description,onChange:I,rows:"4",required:!0})]}),m.jsxs("div",{className:"form-group",children:[m.jsx("label",{children:"Imatge de previsualització:"}),m.jsx("input",{type:"text",name:"previewImage",value:y.previewImage,onChange:I,placeholder:"ex: img/LandingPreview_ElMeuProjecte.webp",required:!0}),m.jsxs("div",{className:"file-upload-simple",children:[m.jsxs("label",{className:"file-button",children:["Seleccionar arxiu",m.jsx("input",{type:"file",accept:"image/*",onChange:_=>_.target.files[0]&&pe(_.target.files[0],"previewImage"),className:"file-input-hidden",disabled:M.previewImage})]}),m.jsx("span",{className:`file-status ${M.previewImage?"uploading":""}`,children:M.previewImage?"Pujant...":"Cap arxiu seleccionat"})]})]}),y.finished&&m.jsxs(m.Fragment,{children:[(y.type==="games"||y.type==="web"&&y.category==="final")&&m.jsxs("div",{className:"form-group",children:[m.jsxs("label",{children:["Vídeo ",y.type==="games"||y.type==="web"&&y.category==="final"?"*":"(opcional)",":"]}),m.jsx("input",{type:"text",name:"video",value:y.video,onChange:I,placeholder:"ex: vids/ElMeuProjecte.webm",required:y.type==="games"||y.type==="web"&&y.category==="final"}),m.jsxs("div",{className:"file-upload-simple",children:[m.jsxs("label",{className:"file-button",children:["Seleccionar arxiu",m.jsx("input",{type:"file",accept:"video/*",onChange:_=>_.target.files[0]&&pe(_.target.files[0],"video"),className:"file-input-hidden",disabled:M.video})]}),m.jsx("span",{className:`file-status ${M.video?"uploading":""}`,children:M.video?"Pujant...":"Cap arxiu seleccionat"})]})]}),(y.type==="games"||y.type==="web"&&y.category==="final")&&m.jsxs("div",{className:"form-group",children:[m.jsx("label",{children:"Poster del vídeo *:"}),m.jsx("input",{type:"text",name:"poster",value:y.poster,onChange:I,placeholder:"ex: vids/PosterElMeuProjecte.webp",required:!0}),m.jsxs("div",{className:"file-upload-simple",children:[m.jsxs("label",{className:"file-button",children:["Seleccionar arxiu",m.jsx("input",{type:"file",accept:"image/*",onChange:_=>_.target.files[0]&&pe(_.target.files[0],"poster"),className:"file-input-hidden",disabled:M.poster})]}),m.jsx("span",{className:`file-status ${M.poster?"uploading":""}`,children:M.poster?"Pujant...":"Cap arxiu seleccionat"})]})]}),(y.type==="games"||y.type==="web"&&y.category==="final")&&m.jsxs("div",{className:"form-group",children:[m.jsx("label",{children:"URL del projecte *:"}),m.jsx("input",{type:y.type==="games"?"text":"url",name:"url",value:y.url,onChange:I,placeholder:"https://elmeuprojecte.com",required:!0})]}),y.type==="games"&&m.jsxs("div",{className:"form-group",children:[m.jsx("label",{children:"URL de GitHub *:"}),m.jsx("input",{type:"url",name:"git",value:y.git,onChange:I,placeholder:"https://github.com/usuari/projecte",required:!0})]}),y.type==="web"&&y.category==="demo"&&m.jsxs("div",{className:"form-group",children:[m.jsx("label",{children:"Arxiu demo (.js) *:"}),m.jsxs("div",{className:"file-upload-simple",children:[m.jsxs("label",{className:"file-button",children:["Seleccionar arxiu",m.jsx("input",{type:"file",accept:".js",onChange:_=>_.target.files[0]&&pe(_.target.files[0],"demo"),className:"file-input-hidden",disabled:M.demo})]}),m.jsx("span",{className:`file-status ${M.demo?"uploading":""}`,children:M.demo?"Pujant arxiu demo...":"Cap arxiu seleccionat"})]}),y.files&&m.jsxs("div",{style:{marginTop:"0.5rem",padding:"0.5rem",backgroundColor:"#e8f5e8",borderRadius:"4px",fontSize:"0.9rem"},children:[m.jsx("strong",{children:"Referència del demo:"})," ",typeof y.files=="string"?y.files:"demo actual"]}),m.jsx("small",{style:{display:"block",marginTop:"0.5rem",color:"#1b1b1b",fontSize:"0.8rem",opacity:"0.7"},children:`L'arxiu ha d'exportar: export const elMeuDemo = { html: "...", css: "...", js: "..." }`})]})]}),m.jsxs("div",{className:"form-group",children:[m.jsx("label",{children:"Paraules clau (separades per comes):"}),m.jsx("textarea",{name:"keywords",value:y.keywords,onChange:I,rows:"2",placeholder:"React, JavaScript, Desenvolupament Web, Portfolio"})]}),m.jsxs("div",{className:"form-actions",children:[m.jsx("button",{type:"button",onClick:ie,className:"btn-cancel",children:"Cancel·lar"}),m.jsxs("button",{type:"submit",className:"btn-save",children:[v?"Actualitzar":"Desar"," Projecte"]})]})]})]})}),m.jsxs("div",{className:"projects-section",children:[m.jsx("h2",{children:"Projectes Web"}),m.jsx("div",{className:"projects-list",children:f.web.map(_=>m.jsxs("div",{className:"project-item",children:[m.jsxs("div",{className:"project-info",children:[m.jsx("h3",{children:_.title}),m.jsx("p",{children:_.titleMin}),m.jsx("span",{className:`status ${_.finished?"finished":"in-progress"}`,children:_.finished?"Acabat":"En desenvolupament"})]}),m.jsxs("div",{className:"project-actions",children:[m.jsx("button",{onClick:()=>He(_,"web"),className:"btn-edit",children:"Editar"}),m.jsx("button",{onClick:()=>Ge(_.id,"web"),className:"btn-delete",children:"Eliminar"})]})]},_.id))})]}),m.jsxs("div",{className:"projects-section",children:[m.jsx("h2",{children:"Jocs"}),m.jsx("div",{className:"projects-list",children:f.games.map(_=>m.jsxs("div",{className:"project-item",children:[m.jsxs("div",{className:"project-info",children:[m.jsx("h3",{children:_.title}),m.jsx("p",{children:_.titleMin}),m.jsx("span",{className:`status ${_.finished?"finished":"in-progress"}`,children:_.finished?"Acabat":"En desenvolupament"})]}),m.jsxs("div",{className:"project-actions",children:[m.jsx("button",{onClick:()=>He(_,"games"),className:"btn-edit",children:"Editar"}),m.jsx("button",{onClick:()=>Ge(_.id,"games"),className:"btn-delete",children:"Eliminar"})]})]},_.id))})]}),k&&m.jsx("div",{className:"modal-overlay",children:m.jsxs("div",{className:"backup-modal",children:[m.jsxs("div",{className:"modal-header",children:[m.jsx("h2",{children:"HISTORIAL DE BACKUPS"}),m.jsx("button",{className:"btn-close",onClick:()=>Q(!1),children:"×"})]}),m.jsx("div",{className:"backup-modal-content",children:F?m.jsx("div",{className:"loading-backups",children:m.jsx("p",{children:"Carregant backups..."})}):Y.length===0?m.jsx("div",{className:"no-backups",children:m.jsx("p",{children:"No hi ha backups disponibles"})}):m.jsx("div",{className:"backups-list",children:Y.map(_=>m.jsxs("div",{className:"backup-item",children:[m.jsxs("div",{className:"backup-column-1",children:[m.jsx("div",{className:"backup-title",children:_.project.title}),m.jsx("div",{className:"backup-date",children:new Date(_.timestamp).toLocaleString("ca-ES")})]}),m.jsxs("div",{className:"backup-column-2",children:[m.jsx("div",{className:`backup-operation operation-${_.operation}`,children:_.operation==="delete"?"Eliminació":_.operation==="manual"?"Manual":"Actualització"}),m.jsx("div",{className:`backup-files ${_.hasFiles?"has-files":"no-files"}`,children:_.hasFiles?"Amb arxius":"Només metadades"})]}),m.jsx("div",{className:"backup-column-3",children:m.jsx("button",{onClick:()=>U(_.id,_.project.title),className:"btn-restore-only",title:"Restaurar aquest projecte",children:"RESTAURAR"})})]},_.id))})}),m.jsx("div",{className:"backup-modal-footer",children:m.jsxs("p",{className:"backup-info-text",children:["Els backups es creen automàticament quan elimines projectes. Es mantenen ",Y.length>0?`${Math.min(10,Y.length)}`:"10"," backups màxim."]})})]})}),m.jsx("button",{className:"btn-floating-add",onClick:()=>x(!0),title:"Afegir nou projecte",children:"+"})]})]}):m.jsx(Lb,{onLogin:le})};kg.createRoot(document.getElementById("root")).render(m.jsx(Zp,{children:m.jsx(cb,{children:m.jsxs(h0,{children:[m.jsx(ub,{}),m.jsxs(Qy,{children:[m.jsx(el,{path:"/Admin1997",element:m.jsx(Hb,{})}),m.jsxs(el,{element:m.jsx(pb,{}),children:[m.jsx(el,{path:"/",element:m.jsx(bb,{})}),m.jsx(el,{path:"/project/:slug",element:m.jsx(Mb,{})}),m.jsx(el,{path:"/about",element:m.jsx(Rb,{})}),m.jsx(el,{path:"*",element:m.jsx(th,{})})]})]})]})})}));export{m as j,w as r};
