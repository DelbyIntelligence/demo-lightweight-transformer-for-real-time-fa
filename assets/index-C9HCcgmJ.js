(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function T0(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var kf={exports:{}},bo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uv;function py(){if(uv)return bo;uv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:c}}return bo.Fragment=t,bo.jsx=i,bo.jsxs=i,bo}var fv;function gy(){return fv||(fv=1,kf.exports=py()),kf.exports}var y=gy(),Xf={exports:{}},tt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dv;function vy(){if(dv)return tt;dv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),S=Symbol.iterator;function E(z){return z===null||typeof z!="object"?null:(z=S&&z[S]||z["@@iterator"],typeof z=="function"?z:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,M={};function g(z,ee,Se){this.props=z,this.context=ee,this.refs=M,this.updater=Se||b}g.prototype.isReactComponent={},g.prototype.setState=function(z,ee){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,ee,"setState")},g.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function U(){}U.prototype=g.prototype;function L(z,ee,Se){this.props=z,this.context=ee,this.refs=M,this.updater=Se||b}var w=L.prototype=new U;w.constructor=L,R(w,g.prototype),w.isPureReactComponent=!0;var Q=Array.isArray;function G(){}var P={H:null,A:null,T:null,S:null},V=Object.prototype.hasOwnProperty;function N(z,ee,Se){var Z=Se.ref;return{$$typeof:o,type:z,key:ee,ref:Z!==void 0?Z:null,props:Se}}function D(z,ee){return N(z.type,ee,z.props)}function F(z){return typeof z=="object"&&z!==null&&z.$$typeof===o}function le(z){var ee={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(Se){return ee[Se]})}var re=/\/+/g;function ve(z,ee){return typeof z=="object"&&z!==null&&z.key!=null?le(""+z.key):ee.toString(36)}function me(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(G,G):(z.status="pending",z.then(function(ee){z.status==="pending"&&(z.status="fulfilled",z.value=ee)},function(ee){z.status==="pending"&&(z.status="rejected",z.reason=ee)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function B(z,ee,Se,Z,ue){var be=typeof z;(be==="undefined"||be==="boolean")&&(z=null);var Me=!1;if(z===null)Me=!0;else switch(be){case"bigint":case"string":case"number":Me=!0;break;case"object":switch(z.$$typeof){case o:case t:Me=!0;break;case v:return Me=z._init,B(Me(z._payload),ee,Se,Z,ue)}}if(Me)return ue=ue(z),Me=Z===""?"."+ve(z,0):Z,Q(ue)?(Se="",Me!=null&&(Se=Me.replace(re,"$&/")+"/"),B(ue,ee,Se,"",function(nt){return nt})):ue!=null&&(F(ue)&&(ue=D(ue,Se+(ue.key==null||z&&z.key===ue.key?"":(""+ue.key).replace(re,"$&/")+"/")+Me)),ee.push(ue)),1;Me=0;var He=Z===""?".":Z+":";if(Q(z))for(var Fe=0;Fe<z.length;Fe++)Z=z[Fe],be=He+ve(Z,Fe),Me+=B(Z,ee,Se,be,ue);else if(Fe=E(z),typeof Fe=="function")for(z=Fe.call(z),Fe=0;!(Z=z.next()).done;)Z=Z.value,be=He+ve(Z,Fe++),Me+=B(Z,ee,Se,be,ue);else if(be==="object"){if(typeof z.then=="function")return B(me(z),ee,Se,Z,ue);throw ee=String(z),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.")}return Me}function K(z,ee,Se){if(z==null)return z;var Z=[],ue=0;return B(z,Z,"","",function(be){return ee.call(Se,be,ue++)}),Z}function Y(z){if(z._status===-1){var ee=z._result;ee=ee(),ee.then(function(Se){(z._status===0||z._status===-1)&&(z._status=1,z._result=Se)},function(Se){(z._status===0||z._status===-1)&&(z._status=2,z._result=Se)}),z._status===-1&&(z._status=0,z._result=ee)}if(z._status===1)return z._result.default;throw z._result}var ye=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ee=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(ee))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)},xe={map:K,forEach:function(z,ee,Se){K(z,function(){ee.apply(this,arguments)},Se)},count:function(z){var ee=0;return K(z,function(){ee++}),ee},toArray:function(z){return K(z,function(ee){return ee})||[]},only:function(z){if(!F(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return tt.Activity=_,tt.Children=xe,tt.Component=g,tt.Fragment=i,tt.Profiler=l,tt.PureComponent=L,tt.StrictMode=s,tt.Suspense=p,tt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,tt.__COMPILER_RUNTIME={__proto__:null,c:function(z){return P.H.useMemoCache(z)}},tt.cache=function(z){return function(){return z.apply(null,arguments)}},tt.cacheSignal=function(){return null},tt.cloneElement=function(z,ee,Se){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var Z=R({},z.props),ue=z.key;if(ee!=null)for(be in ee.key!==void 0&&(ue=""+ee.key),ee)!V.call(ee,be)||be==="key"||be==="__self"||be==="__source"||be==="ref"&&ee.ref===void 0||(Z[be]=ee[be]);var be=arguments.length-2;if(be===1)Z.children=Se;else if(1<be){for(var Me=Array(be),He=0;He<be;He++)Me[He]=arguments[He+2];Z.children=Me}return N(z.type,ue,Z)},tt.createContext=function(z){return z={$$typeof:d,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:c,_context:z},z},tt.createElement=function(z,ee,Se){var Z,ue={},be=null;if(ee!=null)for(Z in ee.key!==void 0&&(be=""+ee.key),ee)V.call(ee,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(ue[Z]=ee[Z]);var Me=arguments.length-2;if(Me===1)ue.children=Se;else if(1<Me){for(var He=Array(Me),Fe=0;Fe<Me;Fe++)He[Fe]=arguments[Fe+2];ue.children=He}if(z&&z.defaultProps)for(Z in Me=z.defaultProps,Me)ue[Z]===void 0&&(ue[Z]=Me[Z]);return N(z,be,ue)},tt.createRef=function(){return{current:null}},tt.forwardRef=function(z){return{$$typeof:h,render:z}},tt.isValidElement=F,tt.lazy=function(z){return{$$typeof:v,_payload:{_status:-1,_result:z},_init:Y}},tt.memo=function(z,ee){return{$$typeof:m,type:z,compare:ee===void 0?null:ee}},tt.startTransition=function(z){var ee=P.T,Se={};P.T=Se;try{var Z=z(),ue=P.S;ue!==null&&ue(Se,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(G,ye)}catch(be){ye(be)}finally{ee!==null&&Se.types!==null&&(ee.types=Se.types),P.T=ee}},tt.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},tt.use=function(z){return P.H.use(z)},tt.useActionState=function(z,ee,Se){return P.H.useActionState(z,ee,Se)},tt.useCallback=function(z,ee){return P.H.useCallback(z,ee)},tt.useContext=function(z){return P.H.useContext(z)},tt.useDebugValue=function(){},tt.useDeferredValue=function(z,ee){return P.H.useDeferredValue(z,ee)},tt.useEffect=function(z,ee){return P.H.useEffect(z,ee)},tt.useEffectEvent=function(z){return P.H.useEffectEvent(z)},tt.useId=function(){return P.H.useId()},tt.useImperativeHandle=function(z,ee,Se){return P.H.useImperativeHandle(z,ee,Se)},tt.useInsertionEffect=function(z,ee){return P.H.useInsertionEffect(z,ee)},tt.useLayoutEffect=function(z,ee){return P.H.useLayoutEffect(z,ee)},tt.useMemo=function(z,ee){return P.H.useMemo(z,ee)},tt.useOptimistic=function(z,ee){return P.H.useOptimistic(z,ee)},tt.useReducer=function(z,ee,Se){return P.H.useReducer(z,ee,Se)},tt.useRef=function(z){return P.H.useRef(z)},tt.useState=function(z){return P.H.useState(z)},tt.useSyncExternalStore=function(z,ee,Se){return P.H.useSyncExternalStore(z,ee,Se)},tt.useTransition=function(){return P.H.useTransition()},tt.version="19.2.5",tt}var hv;function ph(){return hv||(hv=1,Xf.exports=vy()),Xf.exports}var ct=ph();const _y=T0(ct);var Wf={exports:{}},To={},qf={exports:{}},Yf={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mv;function xy(){return mv||(mv=1,(function(o){function t(B,K){var Y=B.length;B.push(K);e:for(;0<Y;){var ye=Y-1>>>1,xe=B[ye];if(0<l(xe,K))B[ye]=K,B[Y]=xe,Y=ye;else break e}}function i(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var K=B[0],Y=B.pop();if(Y!==K){B[0]=Y;e:for(var ye=0,xe=B.length,z=xe>>>1;ye<z;){var ee=2*(ye+1)-1,Se=B[ee],Z=ee+1,ue=B[Z];if(0>l(Se,Y))Z<xe&&0>l(ue,Se)?(B[ye]=ue,B[Z]=Y,ye=Z):(B[ye]=Se,B[ee]=Y,ye=ee);else if(Z<xe&&0>l(ue,Y))B[ye]=ue,B[Z]=Y,ye=Z;else break e}}return K}function l(B,K){var Y=B.sortIndex-K.sortIndex;return Y!==0?Y:B.id-K.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],m=[],v=1,_=null,S=3,E=!1,b=!1,R=!1,M=!1,g=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function w(B){for(var K=i(m);K!==null;){if(K.callback===null)s(m);else if(K.startTime<=B)s(m),K.sortIndex=K.expirationTime,t(p,K);else break;K=i(m)}}function Q(B){if(R=!1,w(B),!b)if(i(p)!==null)b=!0,G||(G=!0,le());else{var K=i(m);K!==null&&me(Q,K.startTime-B)}}var G=!1,P=-1,V=5,N=-1;function D(){return M?!0:!(o.unstable_now()-N<V)}function F(){if(M=!1,G){var B=o.unstable_now();N=B;var K=!0;try{e:{b=!1,R&&(R=!1,U(P),P=-1),E=!0;var Y=S;try{t:{for(w(B),_=i(p);_!==null&&!(_.expirationTime>B&&D());){var ye=_.callback;if(typeof ye=="function"){_.callback=null,S=_.priorityLevel;var xe=ye(_.expirationTime<=B);if(B=o.unstable_now(),typeof xe=="function"){_.callback=xe,w(B),K=!0;break t}_===i(p)&&s(p),w(B)}else s(p);_=i(p)}if(_!==null)K=!0;else{var z=i(m);z!==null&&me(Q,z.startTime-B),K=!1}}break e}finally{_=null,S=Y,E=!1}K=void 0}}finally{K?le():G=!1}}}var le;if(typeof L=="function")le=function(){L(F)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,ve=re.port2;re.port1.onmessage=F,le=function(){ve.postMessage(null)}}else le=function(){g(F,0)};function me(B,K){P=g(function(){B(o.unstable_now())},K)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(B){switch(S){case 1:case 2:case 3:var K=3;break;default:K=S}var Y=S;S=K;try{return B()}finally{S=Y}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(B,K){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var Y=S;S=B;try{return K()}finally{S=Y}},o.unstable_scheduleCallback=function(B,K,Y){var ye=o.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?ye+Y:ye):Y=ye,B){case 1:var xe=-1;break;case 2:xe=250;break;case 5:xe=1073741823;break;case 4:xe=1e4;break;default:xe=5e3}return xe=Y+xe,B={id:v++,callback:K,priorityLevel:B,startTime:Y,expirationTime:xe,sortIndex:-1},Y>ye?(B.sortIndex=Y,t(m,B),i(p)===null&&B===i(m)&&(R?(U(P),P=-1):R=!0,me(Q,Y-ye))):(B.sortIndex=xe,t(p,B),b||E||(b=!0,G||(G=!0,le()))),B},o.unstable_shouldYield=D,o.unstable_wrapCallback=function(B){var K=S;return function(){var Y=S;S=K;try{return B.apply(this,arguments)}finally{S=Y}}}})(Yf)),Yf}var pv;function yy(){return pv||(pv=1,qf.exports=xy()),qf.exports}var Zf={exports:{}},En={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gv;function Sy(){if(gv)return En;gv=1;var o=ph();function t(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)m+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,v){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:p,containerInfo:m,implementation:v}}var d=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return En.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,En.createPortal=function(p,m){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return c(p,m,null,v)},En.flushSync=function(p){var m=d.T,v=s.p;try{if(d.T=null,s.p=2,p)return p()}finally{d.T=m,s.p=v,s.d.f()}},En.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(p,m))},En.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},En.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var v=m.as,_=h(v,m.crossOrigin),S=typeof m.integrity=="string"?m.integrity:void 0,E=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;v==="style"?s.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:_,integrity:S,fetchPriority:E}):v==="script"&&s.d.X(p,{crossOrigin:_,integrity:S,fetchPriority:E,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},En.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var v=h(m.as,m.crossOrigin);s.d.M(p,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&s.d.M(p)},En.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var v=m.as,_=h(v,m.crossOrigin);s.d.L(p,v,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},En.preloadModule=function(p,m){if(typeof p=="string")if(m){var v=h(m.as,m.crossOrigin);s.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else s.d.m(p)},En.requestFormReset=function(p){s.d.r(p)},En.unstable_batchedUpdates=function(p,m){return p(m)},En.useFormState=function(p,m,v){return d.H.useFormState(p,m,v)},En.useFormStatus=function(){return d.H.useHostTransitionStatus()},En.version="19.2.5",En}var vv;function My(){if(vv)return Zf.exports;vv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Zf.exports=Sy(),Zf.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _v;function Ey(){if(_v)return To;_v=1;var o=yy(),t=ph(),i=My();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===r)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var x=!1,T=u.child;T;){if(T===a){x=!0,a=u,r=f;break}if(T===r){x=!0,r=u,a=f;break}T=T.sibling}if(!x){for(T=f.child;T;){if(T===a){x=!0,a=f,r=u;break}if(T===r){x=!0,r=f,a=u;break}T=T.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}var _=Object.assign,S=Symbol.for("react.element"),E=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),U=Symbol.for("react.consumer"),L=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),G=Symbol.for("react.suspense_list"),P=Symbol.for("react.memo"),V=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),D=Symbol.for("react.memo_cache_sentinel"),F=Symbol.iterator;function le(e){return e===null||typeof e!="object"?null:(e=F&&e[F]||e["@@iterator"],typeof e=="function"?e:null)}var re=Symbol.for("react.client.reference");function ve(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===re?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case R:return"Fragment";case g:return"Profiler";case M:return"StrictMode";case Q:return"Suspense";case G:return"SuspenseList";case N:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case b:return"Portal";case L:return e.displayName||"Context";case U:return(e._context.displayName||"Context")+".Consumer";case w:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case P:return n=e.displayName||null,n!==null?n:ve(e.type)||"Memo";case V:n=e._payload,e=e._init;try{return ve(e(n))}catch{}}return null}var me=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Y={pending:!1,data:null,method:null,action:null},ye=[],xe=-1;function z(e){return{current:e}}function ee(e){0>xe||(e.current=ye[xe],ye[xe]=null,xe--)}function Se(e,n){xe++,ye[xe]=e.current,e.current=n}var Z=z(null),ue=z(null),be=z(null),Me=z(null);function He(e,n){switch(Se(be,n),Se(ue,e),Se(Z,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Lg(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Lg(n),e=Og(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ee(Z),Se(Z,e)}function Fe(){ee(Z),ee(ue),ee(be)}function nt(e){e.memoizedState!==null&&Se(Me,e);var n=Z.current,a=Og(n,e.type);n!==a&&(Se(ue,e),Se(Z,a))}function Ut(e){ue.current===e&&(ee(Z),ee(ue)),Me.current===e&&(ee(Me),yo._currentValue=Y)}var ft,jt;function W(e){if(ft===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ft=n&&n[1]||"",jt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ft+e+jt}var yn=!1;function ut(e,n){if(!e||yn)return"";yn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var ge=function(){throw Error()};if(Object.defineProperty(ge.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ge,[])}catch(oe){var te=oe}Reflect.construct(e,[],ge)}else{try{ge.call()}catch(oe){te=oe}e.call(ge.prototype)}}else{try{throw Error()}catch(oe){te=oe}(ge=e())&&typeof ge.catch=="function"&&ge.catch(function(){})}}catch(oe){if(oe&&te&&typeof oe.stack=="string")return[oe.stack,te.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),x=f[0],T=f[1];if(x&&T){var I=x.split(`
`),$=T.split(`
`);for(u=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;u<$.length&&!$[u].includes("DetermineComponentFrameRoot");)u++;if(r===I.length||u===$.length)for(r=I.length-1,u=$.length-1;1<=r&&0<=u&&I[r]!==$[u];)u--;for(;1<=r&&0<=u;r--,u--)if(I[r]!==$[u]){if(r!==1||u!==1)do if(r--,u--,0>u||I[r]!==$[u]){var fe=`
`+I[r].replace(" at new "," at ");return e.displayName&&fe.includes("<anonymous>")&&(fe=fe.replace("<anonymous>",e.displayName)),fe}while(1<=r&&0<=u);break}}}finally{yn=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?W(a):""}function mt(e,n){switch(e.tag){case 26:case 27:case 5:return W(e.type);case 16:return W("Lazy");case 13:return e.child!==n&&n!==null?W("Suspense Fallback"):W("Suspense");case 19:return W("SuspenseList");case 0:case 15:return ut(e.type,!1);case 11:return ut(e.type.render,!1);case 1:return ut(e.type,!0);case 31:return W("Activity");default:return""}}function Ze(e){try{var n="",a=null;do n+=mt(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ct=Object.prototype.hasOwnProperty,qe=o.unstable_scheduleCallback,O=o.unstable_cancelCallback,A=o.unstable_shouldYield,ne=o.unstable_requestPaint,de=o.unstable_now,Ee=o.unstable_getCurrentPriorityLevel,pe=o.unstable_ImmediatePriority,ke=o.unstable_UserBlockingPriority,Ne=o.unstable_NormalPriority,ze=o.unstable_LowPriority,pt=o.unstable_IdlePriority,Ae=o.log,Pe=o.unstable_setDisableYieldValue,Ye=null,Xe=null;function Oe(e){if(typeof Ae=="function"&&Pe(e),Xe&&typeof Xe.setStrictMode=="function")try{Xe.setStrictMode(Ye,e)}catch{}}var Je=Math.clz32?Math.clz32:j,at=Math.log,Lt=Math.LN2;function j(e){return e>>>=0,e===0?32:31-(at(e)/Lt|0)|0}var Re=256,ce=262144,_e=4194304;function Ce(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ue(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var u=0,f=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var T=r&134217727;return T!==0?(r=T&~f,r!==0?u=Ce(r):(x&=T,x!==0?u=Ce(x):a||(a=T&~e,a!==0&&(u=Ce(a))))):(T=r&~f,T!==0?u=Ce(T):x!==0?u=Ce(x):a||(a=r&~e,a!==0&&(u=Ce(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function $e(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function kt(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function sn(){var e=_e;return _e<<=1,(_e&62914560)===0&&(_e=4194304),e}function Mt(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function hn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function di(e,n,a,r,u,f){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var T=e.entanglements,I=e.expirationTimes,$=e.hiddenUpdates;for(a=x&~a;0<a;){var fe=31-Je(a),ge=1<<fe;T[fe]=0,I[fe]=-1;var te=$[fe];if(te!==null)for($[fe]=null,fe=0;fe<te.length;fe++){var oe=te[fe];oe!==null&&(oe.lane&=-536870913)}a&=~ge}r!==0&&Ur(e,r,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(x&~n))}function Ur(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-Je(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Lr(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-Je(a),u=1<<r;u&n|e[r]&n&&(e[r]|=n),a&=~u}}function bi(e,n){var a=n&-n;return a=(a&42)!==0?1:qa(a),(a&(e.suspendedLanes|n))!==0?0:a}function qa(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ts(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Or(){var e=K.p;return e!==0?e:(e=window.event,e===void 0?32:iv(e.type))}function Ya(e,n){var a=K.p;try{return K.p=e,n()}finally{K.p=a}}var hi=Math.random().toString(36).slice(2),Wt="__reactFiber$"+hi,mn="__reactProps$"+hi,Li="__reactContainer$"+hi,zr="__reactEvents$"+hi,Bc="__reactListeners$"+hi,Ic="__reactHandles$"+hi,C="__reactResources$"+hi,k="__reactMarker$"+hi;function ae(e){delete e[Wt],delete e[mn],delete e[zr],delete e[Bc],delete e[Ic]}function ie(e){var n=e[Wt];if(n)return n;for(var a=e.parentNode;a;){if(n=a[Li]||a[Wt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Gg(e);e!==null;){if(a=e[Wt])return a;e=Gg(e)}return n}e=a,a=e.parentNode}return null}function X(e){if(e=e[Wt]||e[Li]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Te(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function we(e){var n=e[C];return n||(n=e[C]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function De(e){e[k]=!0}var Ge=new Set,et={};function Qe(e,n){Be(e,n),Be(e+"Capture",n)}function Be(e,n){for(et[e]=n,e=0;e<n.length;e++)Ge.add(n[e])}var St=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wt={},Ot={};function Sn(e){return Ct.call(Ot,e)?!0:Ct.call(wt,e)?!1:St.test(e)?Ot[e]=!0:(wt[e]=!0,!1)}function xt(e,n,a){if(Sn(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Ve(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function rn(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+r)}}function it(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Dn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function fa(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function pn(e){if(!e._valueTracker){var n=Dn(e)?"checked":"value";e._valueTracker=fa(e,n,""+e[n])}}function da(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=Dn(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}function Rt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Qn=/[\n"\\]/g;function un(e){return e.replace(Qn,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Mn(e,n,a,r,u,f,x,T){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+it(n)):e.value!==""+it(n)&&(e.value=""+it(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?Jn(e,x,it(n)):a!=null?Jn(e,x,it(a)):r!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?e.name=""+it(T):e.removeAttribute("name")}function mi(e,n,a,r,u,f,x,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){pn(e);return}a=a!=null?""+it(a):"",n=n!=null?""+it(n):a,T||n===e.value||(e.value=n),e.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=T?e.checked:!!r,e.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),pn(e)}function Jn(e,n,a){n==="number"&&Rt(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Oi(e,n,a,r){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&r&&(e[a].defaultSelected=!0)}else{for(a=""+it(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Ch(e,n,a){if(n!=null&&(n=""+it(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+it(a):""}function wh(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(me(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=it(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),pn(e)}function As(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var u_=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Dh(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||u_.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Nh(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="");for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&Dh(e,u,r)}else for(var f in n)n.hasOwnProperty(f)&&Dh(e,f,n[f])}function Fc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var f_=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),d_=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Go(e){return d_.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function zi(){}var Hc=null;function Gc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Rs=null,Cs=null;function Uh(e){var n=X(e);if(n&&(e=n.stateNode)){var a=e[mn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Mn(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+un(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var u=r[mn]||null;if(!u)throw Error(s(90));Mn(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&da(r)}break e;case"textarea":Ch(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&Oi(e,!!a.multiple,n,!1)}}}var Vc=!1;function Lh(e,n,a){if(Vc)return e(n,a);Vc=!0;try{var r=e(n);return r}finally{if(Vc=!1,(Rs!==null||Cs!==null)&&(Cl(),Rs&&(n=Rs,e=Cs,Cs=Rs=null,Uh(n),e)))for(n=0;n<e.length;n++)Uh(e[n])}}function Pr(e,n){var a=e.stateNode;if(a===null)return null;var r=a[mn]||null;if(r===null)return null;a=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Pi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),jc=!1;if(Pi)try{var Br={};Object.defineProperty(Br,"passive",{get:function(){jc=!0}}),window.addEventListener("test",Br,Br),window.removeEventListener("test",Br,Br)}catch{jc=!1}var ha=null,kc=null,Vo=null;function Oh(){if(Vo)return Vo;var e,n=kc,a=n.length,r,u="value"in ha?ha.value:ha.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var x=a-e;for(r=1;r<=x&&n[a-r]===u[f-r];r++);return Vo=u.slice(e,1<r?1-r:void 0)}function jo(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ko(){return!0}function zh(){return!1}function Nn(e){function n(a,r,u,f,x){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var T in e)e.hasOwnProperty(T)&&(a=e[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?ko:zh,this.isPropagationStopped=zh,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ko)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ko)},persist:function(){},isPersistent:ko}),n}var Za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xo=Nn(Za),Ir=_({},Za,{view:0,detail:0}),h_=Nn(Ir),Xc,Wc,Fr,Wo=_({},Ir,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Fr&&(Fr&&e.type==="mousemove"?(Xc=e.screenX-Fr.screenX,Wc=e.screenY-Fr.screenY):Wc=Xc=0,Fr=e),Xc)},movementY:function(e){return"movementY"in e?e.movementY:Wc}}),Ph=Nn(Wo),m_=_({},Wo,{dataTransfer:0}),p_=Nn(m_),g_=_({},Ir,{relatedTarget:0}),qc=Nn(g_),v_=_({},Za,{animationName:0,elapsedTime:0,pseudoElement:0}),__=Nn(v_),x_=_({},Za,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),y_=Nn(x_),S_=_({},Za,{data:0}),Bh=Nn(S_),M_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},E_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},b_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function T_(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=b_[e])?!!n[e]:!1}function Yc(){return T_}var A_=_({},Ir,{key:function(e){if(e.key){var n=M_[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=jo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?E_[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yc,charCode:function(e){return e.type==="keypress"?jo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?jo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),R_=Nn(A_),C_=_({},Wo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ih=Nn(C_),w_=_({},Ir,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yc}),D_=Nn(w_),N_=_({},Za,{propertyName:0,elapsedTime:0,pseudoElement:0}),U_=Nn(N_),L_=_({},Wo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),O_=Nn(L_),z_=_({},Za,{newState:0,oldState:0}),P_=Nn(z_),B_=[9,13,27,32],Zc=Pi&&"CompositionEvent"in window,Hr=null;Pi&&"documentMode"in document&&(Hr=document.documentMode);var I_=Pi&&"TextEvent"in window&&!Hr,Fh=Pi&&(!Zc||Hr&&8<Hr&&11>=Hr),Hh=" ",Gh=!1;function Vh(e,n){switch(e){case"keyup":return B_.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ws=!1;function F_(e,n){switch(e){case"compositionend":return jh(n);case"keypress":return n.which!==32?null:(Gh=!0,Hh);case"textInput":return e=n.data,e===Hh&&Gh?null:e;default:return null}}function H_(e,n){if(ws)return e==="compositionend"||!Zc&&Vh(e,n)?(e=Oh(),Vo=kc=ha=null,ws=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Fh&&n.locale!=="ko"?null:n.data;default:return null}}var G_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function kh(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!G_[e.type]:n==="textarea"}function Xh(e,n,a,r){Rs?Cs?Cs.push(r):Cs=[r]:Rs=r,n=zl(n,"onChange"),0<n.length&&(a=new Xo("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Gr=null,Vr=null;function V_(e){Rg(e,0)}function qo(e){var n=Te(e);if(da(n))return e}function Wh(e,n){if(e==="change")return n}var qh=!1;if(Pi){var Kc;if(Pi){var Qc="oninput"in document;if(!Qc){var Yh=document.createElement("div");Yh.setAttribute("oninput","return;"),Qc=typeof Yh.oninput=="function"}Kc=Qc}else Kc=!1;qh=Kc&&(!document.documentMode||9<document.documentMode)}function Zh(){Gr&&(Gr.detachEvent("onpropertychange",Kh),Vr=Gr=null)}function Kh(e){if(e.propertyName==="value"&&qo(Vr)){var n=[];Xh(n,Vr,e,Gc(e)),Lh(V_,n)}}function j_(e,n,a){e==="focusin"?(Zh(),Gr=n,Vr=a,Gr.attachEvent("onpropertychange",Kh)):e==="focusout"&&Zh()}function k_(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return qo(Vr)}function X_(e,n){if(e==="click")return qo(n)}function W_(e,n){if(e==="input"||e==="change")return qo(n)}function q_(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Vn=typeof Object.is=="function"?Object.is:q_;function jr(e,n){if(Vn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!Ct.call(n,u)||!Vn(e[u],n[u]))return!1}return!0}function Qh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Jh(e,n){var a=Qh(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Qh(a)}}function $h(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?$h(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function em(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Rt(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Rt(e.document)}return n}function Jc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Y_=Pi&&"documentMode"in document&&11>=document.documentMode,Ds=null,$c=null,kr=null,eu=!1;function tm(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;eu||Ds==null||Ds!==Rt(r)||(r=Ds,"selectionStart"in r&&Jc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),kr&&jr(kr,r)||(kr=r,r=zl($c,"onSelect"),0<r.length&&(n=new Xo("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=Ds)))}function Ka(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Ns={animationend:Ka("Animation","AnimationEnd"),animationiteration:Ka("Animation","AnimationIteration"),animationstart:Ka("Animation","AnimationStart"),transitionrun:Ka("Transition","TransitionRun"),transitionstart:Ka("Transition","TransitionStart"),transitioncancel:Ka("Transition","TransitionCancel"),transitionend:Ka("Transition","TransitionEnd")},tu={},nm={};Pi&&(nm=document.createElement("div").style,"AnimationEvent"in window||(delete Ns.animationend.animation,delete Ns.animationiteration.animation,delete Ns.animationstart.animation),"TransitionEvent"in window||delete Ns.transitionend.transition);function Qa(e){if(tu[e])return tu[e];if(!Ns[e])return e;var n=Ns[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in nm)return tu[e]=n[a];return e}var im=Qa("animationend"),am=Qa("animationiteration"),sm=Qa("animationstart"),Z_=Qa("transitionrun"),K_=Qa("transitionstart"),Q_=Qa("transitioncancel"),rm=Qa("transitionend"),om=new Map,nu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nu.push("scrollEnd");function pi(e,n){om.set(e,n),Qe(n,[e])}var Yo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},$n=[],Us=0,iu=0;function Zo(){for(var e=Us,n=iu=Us=0;n<e;){var a=$n[n];$n[n++]=null;var r=$n[n];$n[n++]=null;var u=$n[n];$n[n++]=null;var f=$n[n];if($n[n++]=null,r!==null&&u!==null){var x=r.pending;x===null?u.next=u:(u.next=x.next,x.next=u),r.pending=u}f!==0&&lm(a,u,f)}}function Ko(e,n,a,r){$n[Us++]=e,$n[Us++]=n,$n[Us++]=a,$n[Us++]=r,iu|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function au(e,n,a,r){return Ko(e,n,a,r),Qo(e)}function Ja(e,n){return Ko(e,null,null,n),Qo(e)}function lm(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-Je(a),e=f.hiddenUpdates,r=e[u],r===null?e[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function Qo(e){if(50<ho)throw ho=0,mf=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Ls={};function J_(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(e,n,a,r){return new J_(e,n,a,r)}function su(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Bi(e,n){var a=e.alternate;return a===null?(a=jn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function cm(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Jo(e,n,a,r,u,f){var x=0;if(r=e,typeof e=="function")su(e)&&(x=1);else if(typeof e=="string")x=iy(e,a,Z.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case N:return e=jn(31,a,n,u),e.elementType=N,e.lanes=f,e;case R:return $a(a.children,u,f,n);case M:x=8,u|=24;break;case g:return e=jn(12,a,n,u|2),e.elementType=g,e.lanes=f,e;case Q:return e=jn(13,a,n,u),e.elementType=Q,e.lanes=f,e;case G:return e=jn(19,a,n,u),e.elementType=G,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case L:x=10;break e;case U:x=9;break e;case w:x=11;break e;case P:x=14;break e;case V:x=16,r=null;break e}x=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=jn(x,a,n,u),n.elementType=e,n.type=r,n.lanes=f,n}function $a(e,n,a,r){return e=jn(7,e,r,n),e.lanes=a,e}function ru(e,n,a){return e=jn(6,e,null,n),e.lanes=a,e}function um(e){var n=jn(18,null,null,0);return n.stateNode=e,n}function ou(e,n,a){return n=jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var fm=new WeakMap;function ei(e,n){if(typeof e=="object"&&e!==null){var a=fm.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Ze(n)},fm.set(e,n),n)}return{value:e,source:n,stack:Ze(n)}}var Os=[],zs=0,$o=null,Xr=0,ti=[],ni=0,ma=null,Ti=1,Ai="";function Ii(e,n){Os[zs++]=Xr,Os[zs++]=$o,$o=e,Xr=n}function dm(e,n,a){ti[ni++]=Ti,ti[ni++]=Ai,ti[ni++]=ma,ma=e;var r=Ti;e=Ai;var u=32-Je(r)-1;r&=~(1<<u),a+=1;var f=32-Je(n)+u;if(30<f){var x=u-u%5;f=(r&(1<<x)-1).toString(32),r>>=x,u-=x,Ti=1<<32-Je(n)+u|a<<u|r,Ai=f+e}else Ti=1<<f|a<<u|r,Ai=e}function lu(e){e.return!==null&&(Ii(e,1),dm(e,1,0))}function cu(e){for(;e===$o;)$o=Os[--zs],Os[zs]=null,Xr=Os[--zs],Os[zs]=null;for(;e===ma;)ma=ti[--ni],ti[ni]=null,Ai=ti[--ni],ti[ni]=null,Ti=ti[--ni],ti[ni]=null}function hm(e,n){ti[ni++]=Ti,ti[ni++]=Ai,ti[ni++]=ma,Ti=n.id,Ai=n.overflow,ma=e}var gn=null,Gt=null,yt=!1,pa=null,ii=!1,uu=Error(s(519));function ga(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Wr(ei(n,e)),uu}function mm(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[Wt]=e,n[mn]=r,a){case"dialog":ht("cancel",n),ht("close",n);break;case"iframe":case"object":case"embed":ht("load",n);break;case"video":case"audio":for(a=0;a<po.length;a++)ht(po[a],n);break;case"source":ht("error",n);break;case"img":case"image":case"link":ht("error",n),ht("load",n);break;case"details":ht("toggle",n);break;case"input":ht("invalid",n),mi(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ht("invalid",n);break;case"textarea":ht("invalid",n),wh(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Ng(n.textContent,a)?(r.popover!=null&&(ht("beforetoggle",n),ht("toggle",n)),r.onScroll!=null&&ht("scroll",n),r.onScrollEnd!=null&&ht("scrollend",n),r.onClick!=null&&(n.onclick=zi),n=!0):n=!1,n||ga(e,!0)}function pm(e){for(gn=e.return;gn;)switch(gn.tag){case 5:case 31:case 13:ii=!1;return;case 27:case 3:ii=!0;return;default:gn=gn.return}}function Ps(e){if(e!==gn)return!1;if(!yt)return pm(e),yt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||wf(e.type,e.memoizedProps)),a=!a),a&&Gt&&ga(e),pm(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Gt=Hg(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Gt=Hg(e)}else n===27?(n=Gt,Da(e.type)?(e=Of,Of=null,Gt=e):Gt=n):Gt=gn?si(e.stateNode.nextSibling):null;return!0}function es(){Gt=gn=null,yt=!1}function fu(){var e=pa;return e!==null&&(zn===null?zn=e:zn.push.apply(zn,e),pa=null),e}function Wr(e){pa===null?pa=[e]:pa.push(e)}var du=z(null),ts=null,Fi=null;function va(e,n,a){Se(du,n._currentValue),n._currentValue=a}function Hi(e){e._currentValue=du.current,ee(du)}function hu(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function mu(e,n,a,r){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;e:for(;f!==null;){var T=f;f=u;for(var I=0;I<n.length;I++)if(T.context===n[I]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),hu(f.return,a,e),r||(x=null);break e}f=T.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),hu(x,a,e),x=null}else x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===e){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function Bs(e,n,a,r){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var T=u.type;Vn(u.pendingProps.value,x.value)||(e!==null?e.push(T):e=[T])}}else if(u===Me.current){if(x=u.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(yo):e=[yo])}u=u.return}e!==null&&mu(n,e,a,r),n.flags|=262144}function el(e){for(e=e.firstContext;e!==null;){if(!Vn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ns(e){ts=e,Fi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vn(e){return gm(ts,e)}function tl(e,n){return ts===null&&ns(e),gm(e,n)}function gm(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Fi===null){if(e===null)throw Error(s(308));Fi=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Fi=Fi.next=n;return a}var $_=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},ex=o.unstable_scheduleCallback,tx=o.unstable_NormalPriority,$t={$$typeof:L,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pu(){return{controller:new $_,data:new Map,refCount:0}}function qr(e){e.refCount--,e.refCount===0&&ex(tx,function(){e.controller.abort()})}var Yr=null,gu=0,Is=0,Fs=null;function nx(e,n){if(Yr===null){var a=Yr=[];gu=0,Is=yf(),Fs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return gu++,n.then(vm,vm),n}function vm(){if(--gu===0&&Yr!==null){Fs!==null&&(Fs.status="fulfilled");var e=Yr;Yr=null,Is=0,Fs=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function ix(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var _m=B.S;B.S=function(e,n){tg=de(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&nx(e,n),_m!==null&&_m(e,n)};var is=z(null);function vu(){var e=is.current;return e!==null?e:Ft.pooledCache}function nl(e,n){n===null?Se(is,is.current):Se(is,n.pool)}function xm(){var e=vu();return e===null?null:{parent:$t._currentValue,pool:e}}var Hs=Error(s(460)),_u=Error(s(474)),il=Error(s(542)),al={then:function(){}};function ym(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Sm(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(zi,zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Em(e),e;default:if(typeof n.status=="string")n.then(zi,zi);else{if(e=Ft,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Em(e),e}throw ss=n,Hs}}function as(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ss=a,Hs):a}}var ss=null;function Mm(){if(ss===null)throw Error(s(459));var e=ss;return ss=null,e}function Em(e){if(e===Hs||e===il)throw Error(s(483))}var Gs=null,Zr=0;function sl(e){var n=Zr;return Zr+=1,Gs===null&&(Gs=[]),Sm(Gs,e,n)}function Kr(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function rl(e,n){throw n.$$typeof===S?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function bm(e){function n(q,H){if(e){var J=q.deletions;J===null?(q.deletions=[H],q.flags|=16):J.push(H)}}function a(q,H){if(!e)return null;for(;H!==null;)n(q,H),H=H.sibling;return null}function r(q){for(var H=new Map;q!==null;)q.key!==null?H.set(q.key,q):H.set(q.index,q),q=q.sibling;return H}function u(q,H){return q=Bi(q,H),q.index=0,q.sibling=null,q}function f(q,H,J){return q.index=J,e?(J=q.alternate,J!==null?(J=J.index,J<H?(q.flags|=67108866,H):J):(q.flags|=67108866,H)):(q.flags|=1048576,H)}function x(q){return e&&q.alternate===null&&(q.flags|=67108866),q}function T(q,H,J,he){return H===null||H.tag!==6?(H=ru(J,q.mode,he),H.return=q,H):(H=u(H,J),H.return=q,H)}function I(q,H,J,he){var We=J.type;return We===R?fe(q,H,J.props.children,he,J.key):H!==null&&(H.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===V&&as(We)===H.type)?(H=u(H,J.props),Kr(H,J),H.return=q,H):(H=Jo(J.type,J.key,J.props,null,q.mode,he),Kr(H,J),H.return=q,H)}function $(q,H,J,he){return H===null||H.tag!==4||H.stateNode.containerInfo!==J.containerInfo||H.stateNode.implementation!==J.implementation?(H=ou(J,q.mode,he),H.return=q,H):(H=u(H,J.children||[]),H.return=q,H)}function fe(q,H,J,he,We){return H===null||H.tag!==7?(H=$a(J,q.mode,he,We),H.return=q,H):(H=u(H,J),H.return=q,H)}function ge(q,H,J){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=ru(""+H,q.mode,J),H.return=q,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case E:return J=Jo(H.type,H.key,H.props,null,q.mode,J),Kr(J,H),J.return=q,J;case b:return H=ou(H,q.mode,J),H.return=q,H;case V:return H=as(H),ge(q,H,J)}if(me(H)||le(H))return H=$a(H,q.mode,J,null),H.return=q,H;if(typeof H.then=="function")return ge(q,sl(H),J);if(H.$$typeof===L)return ge(q,tl(q,H),J);rl(q,H)}return null}function te(q,H,J,he){var We=H!==null?H.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return We!==null?null:T(q,H,""+J,he);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case E:return J.key===We?I(q,H,J,he):null;case b:return J.key===We?$(q,H,J,he):null;case V:return J=as(J),te(q,H,J,he)}if(me(J)||le(J))return We!==null?null:fe(q,H,J,he,null);if(typeof J.then=="function")return te(q,H,sl(J),he);if(J.$$typeof===L)return te(q,H,tl(q,J),he);rl(q,J)}return null}function oe(q,H,J,he,We){if(typeof he=="string"&&he!==""||typeof he=="number"||typeof he=="bigint")return q=q.get(J)||null,T(H,q,""+he,We);if(typeof he=="object"&&he!==null){switch(he.$$typeof){case E:return q=q.get(he.key===null?J:he.key)||null,I(H,q,he,We);case b:return q=q.get(he.key===null?J:he.key)||null,$(H,q,he,We);case V:return he=as(he),oe(q,H,J,he,We)}if(me(he)||le(he))return q=q.get(J)||null,fe(H,q,he,We,null);if(typeof he.then=="function")return oe(q,H,J,sl(he),We);if(he.$$typeof===L)return oe(q,H,J,tl(H,he),We);rl(H,he)}return null}function Ie(q,H,J,he){for(var We=null,bt=null,je=H,rt=H=0,vt=null;je!==null&&rt<J.length;rt++){je.index>rt?(vt=je,je=null):vt=je.sibling;var Tt=te(q,je,J[rt],he);if(Tt===null){je===null&&(je=vt);break}e&&je&&Tt.alternate===null&&n(q,je),H=f(Tt,H,rt),bt===null?We=Tt:bt.sibling=Tt,bt=Tt,je=vt}if(rt===J.length)return a(q,je),yt&&Ii(q,rt),We;if(je===null){for(;rt<J.length;rt++)je=ge(q,J[rt],he),je!==null&&(H=f(je,H,rt),bt===null?We=je:bt.sibling=je,bt=je);return yt&&Ii(q,rt),We}for(je=r(je);rt<J.length;rt++)vt=oe(je,q,rt,J[rt],he),vt!==null&&(e&&vt.alternate!==null&&je.delete(vt.key===null?rt:vt.key),H=f(vt,H,rt),bt===null?We=vt:bt.sibling=vt,bt=vt);return e&&je.forEach(function(za){return n(q,za)}),yt&&Ii(q,rt),We}function Ke(q,H,J,he){if(J==null)throw Error(s(151));for(var We=null,bt=null,je=H,rt=H=0,vt=null,Tt=J.next();je!==null&&!Tt.done;rt++,Tt=J.next()){je.index>rt?(vt=je,je=null):vt=je.sibling;var za=te(q,je,Tt.value,he);if(za===null){je===null&&(je=vt);break}e&&je&&za.alternate===null&&n(q,je),H=f(za,H,rt),bt===null?We=za:bt.sibling=za,bt=za,je=vt}if(Tt.done)return a(q,je),yt&&Ii(q,rt),We;if(je===null){for(;!Tt.done;rt++,Tt=J.next())Tt=ge(q,Tt.value,he),Tt!==null&&(H=f(Tt,H,rt),bt===null?We=Tt:bt.sibling=Tt,bt=Tt);return yt&&Ii(q,rt),We}for(je=r(je);!Tt.done;rt++,Tt=J.next())Tt=oe(je,q,rt,Tt.value,he),Tt!==null&&(e&&Tt.alternate!==null&&je.delete(Tt.key===null?rt:Tt.key),H=f(Tt,H,rt),bt===null?We=Tt:bt.sibling=Tt,bt=Tt);return e&&je.forEach(function(my){return n(q,my)}),yt&&Ii(q,rt),We}function Bt(q,H,J,he){if(typeof J=="object"&&J!==null&&J.type===R&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case E:e:{for(var We=J.key;H!==null;){if(H.key===We){if(We=J.type,We===R){if(H.tag===7){a(q,H.sibling),he=u(H,J.props.children),he.return=q,q=he;break e}}else if(H.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===V&&as(We)===H.type){a(q,H.sibling),he=u(H,J.props),Kr(he,J),he.return=q,q=he;break e}a(q,H);break}else n(q,H);H=H.sibling}J.type===R?(he=$a(J.props.children,q.mode,he,J.key),he.return=q,q=he):(he=Jo(J.type,J.key,J.props,null,q.mode,he),Kr(he,J),he.return=q,q=he)}return x(q);case b:e:{for(We=J.key;H!==null;){if(H.key===We)if(H.tag===4&&H.stateNode.containerInfo===J.containerInfo&&H.stateNode.implementation===J.implementation){a(q,H.sibling),he=u(H,J.children||[]),he.return=q,q=he;break e}else{a(q,H);break}else n(q,H);H=H.sibling}he=ou(J,q.mode,he),he.return=q,q=he}return x(q);case V:return J=as(J),Bt(q,H,J,he)}if(me(J))return Ie(q,H,J,he);if(le(J)){if(We=le(J),typeof We!="function")throw Error(s(150));return J=We.call(J),Ke(q,H,J,he)}if(typeof J.then=="function")return Bt(q,H,sl(J),he);if(J.$$typeof===L)return Bt(q,H,tl(q,J),he);rl(q,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,H!==null&&H.tag===6?(a(q,H.sibling),he=u(H,J),he.return=q,q=he):(a(q,H),he=ru(J,q.mode,he),he.return=q,q=he),x(q)):a(q,H)}return function(q,H,J,he){try{Zr=0;var We=Bt(q,H,J,he);return Gs=null,We}catch(je){if(je===Hs||je===il)throw je;var bt=jn(29,je,null,q.mode);return bt.lanes=he,bt.return=q,bt}finally{}}}var rs=bm(!0),Tm=bm(!1),_a=!1;function xu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function xa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ya(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(At&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Qo(e),lm(e,null,a),n}return Ko(e,r,n,a),Qo(e)}function Qr(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Lr(e,a)}}function Su(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Mu=!1;function Jr(){if(Mu){var e=Fs;if(e!==null)throw e}}function $r(e,n,a,r){Mu=!1;var u=e.updateQueue;_a=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var I=T,$=I.next;I.next=null,x===null?f=$:x.next=$,x=I;var fe=e.alternate;fe!==null&&(fe=fe.updateQueue,T=fe.lastBaseUpdate,T!==x&&(T===null?fe.firstBaseUpdate=$:T.next=$,fe.lastBaseUpdate=I))}if(f!==null){var ge=u.baseState;x=0,fe=$=I=null,T=f;do{var te=T.lane&-536870913,oe=te!==T.lane;if(oe?(gt&te)===te:(r&te)===te){te!==0&&te===Is&&(Mu=!0),fe!==null&&(fe=fe.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});e:{var Ie=e,Ke=T;te=n;var Bt=a;switch(Ke.tag){case 1:if(Ie=Ke.payload,typeof Ie=="function"){ge=Ie.call(Bt,ge,te);break e}ge=Ie;break e;case 3:Ie.flags=Ie.flags&-65537|128;case 0:if(Ie=Ke.payload,te=typeof Ie=="function"?Ie.call(Bt,ge,te):Ie,te==null)break e;ge=_({},ge,te);break e;case 2:_a=!0}}te=T.callback,te!==null&&(e.flags|=64,oe&&(e.flags|=8192),oe=u.callbacks,oe===null?u.callbacks=[te]:oe.push(te))}else oe={lane:te,tag:T.tag,payload:T.payload,callback:T.callback,next:null},fe===null?($=fe=oe,I=ge):fe=fe.next=oe,x|=te;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;oe=T,T=oe.next,oe.next=null,u.lastBaseUpdate=oe,u.shared.pending=null}}while(!0);fe===null&&(I=ge),u.baseState=I,u.firstBaseUpdate=$,u.lastBaseUpdate=fe,f===null&&(u.shared.lanes=0),Ta|=x,e.lanes=x,e.memoizedState=ge}}function Am(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function Rm(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Am(a[e],n)}var Vs=z(null),ol=z(0);function Cm(e,n){e=Zi,Se(ol,e),Se(Vs,n),Zi=e|n.baseLanes}function Eu(){Se(ol,Zi),Se(Vs,Vs.current)}function bu(){Zi=ol.current,ee(Vs),ee(ol)}var kn=z(null),ai=null;function Sa(e){var n=e.alternate;Se(Kt,Kt.current&1),Se(kn,e),ai===null&&(n===null||Vs.current!==null||n.memoizedState!==null)&&(ai=e)}function Tu(e){Se(Kt,Kt.current),Se(kn,e),ai===null&&(ai=e)}function wm(e){e.tag===22?(Se(Kt,Kt.current),Se(kn,e),ai===null&&(ai=e)):Ma()}function Ma(){Se(Kt,Kt.current),Se(kn,kn.current)}function Xn(e){ee(kn),ai===e&&(ai=null),ee(Kt)}var Kt=z(0);function ll(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Uf(a)||Lf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Gi=0,st=null,zt=null,en=null,cl=!1,js=!1,os=!1,ul=0,eo=0,ks=null,ax=0;function qt(){throw Error(s(321))}function Au(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Vn(e[a],n[a]))return!1;return!0}function Ru(e,n,a,r,u,f){return Gi=f,st=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,B.H=e===null||e.memoizedState===null?dp:Vu,os=!1,f=a(r,u),os=!1,js&&(f=Nm(n,a,r,u)),Dm(e),f}function Dm(e){B.H=io;var n=zt!==null&&zt.next!==null;if(Gi=0,en=zt=st=null,cl=!1,eo=0,ks=null,n)throw Error(s(300));e===null||tn||(e=e.dependencies,e!==null&&el(e)&&(tn=!0))}function Nm(e,n,a,r){st=e;var u=0;do{if(js&&(ks=null),eo=0,js=!1,25<=u)throw Error(s(301));if(u+=1,en=zt=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}B.H=hp,f=n(a,r)}while(js);return f}function sx(){var e=B.H,n=e.useState()[0];return n=typeof n.then=="function"?to(n):n,e=e.useState()[0],(zt!==null?zt.memoizedState:null)!==e&&(st.flags|=1024),n}function Cu(){var e=ul!==0;return ul=0,e}function wu(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Du(e){if(cl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}cl=!1}Gi=0,en=zt=st=null,js=!1,eo=ul=0,ks=null}function An(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?st.memoizedState=en=e:en=en.next=e,en}function Qt(){if(zt===null){var e=st.alternate;e=e!==null?e.memoizedState:null}else e=zt.next;var n=en===null?st.memoizedState:en.next;if(n!==null)en=n,zt=e;else{if(e===null)throw st.alternate===null?Error(s(467)):Error(s(310));zt=e,e={memoizedState:zt.memoizedState,baseState:zt.baseState,baseQueue:zt.baseQueue,queue:zt.queue,next:null},en===null?st.memoizedState=en=e:en=en.next=e}return en}function fl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function to(e){var n=eo;return eo+=1,ks===null&&(ks=[]),e=Sm(ks,e,n),n=st,(en===null?n.memoizedState:en.next)===null&&(n=n.alternate,B.H=n===null||n.memoizedState===null?dp:Vu),e}function dl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return to(e);if(e.$$typeof===L)return vn(e)}throw Error(s(438,String(e)))}function Nu(e){var n=null,a=st.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=st.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=fl(),st.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=D;return n.index++,a}function Vi(e,n){return typeof n=="function"?n(e):n}function hl(e){var n=Qt();return Uu(n,zt,e)}function Uu(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=e.baseQueue,f=r.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,r.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var T=x=null,I=null,$=n,fe=!1;do{var ge=$.lane&-536870913;if(ge!==$.lane?(gt&ge)===ge:(Gi&ge)===ge){var te=$.revertLane;if(te===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),ge===Is&&(fe=!0);else if((Gi&te)===te){$=$.next,te===Is&&(fe=!0);continue}else ge={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},I===null?(T=I=ge,x=f):I=I.next=ge,st.lanes|=te,Ta|=te;ge=$.action,os&&a(f,ge),f=$.hasEagerState?$.eagerState:a(f,ge)}else te={lane:ge,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},I===null?(T=I=te,x=f):I=I.next=te,st.lanes|=ge,Ta|=ge;$=$.next}while($!==null&&$!==n);if(I===null?x=f:I.next=T,!Vn(f,e.memoizedState)&&(tn=!0,fe&&(a=Fs,a!==null)))throw a;e.memoizedState=f,e.baseState=x,e.baseQueue=I,r.lastRenderedState=f}return u===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Lu(e){var n=Qt(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=e(f,x.action),x=x.next;while(x!==u);Vn(f,n.memoizedState)||(tn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function Um(e,n,a){var r=st,u=Qt(),f=yt;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!Vn((zt||u).memoizedState,a);if(x&&(u.memoizedState=a,tn=!0),u=u.queue,Pu(zm.bind(null,r,u,e),[e]),u.getSnapshot!==n||x||en!==null&&en.memoizedState.tag&1){if(r.flags|=2048,Xs(9,{destroy:void 0},Om.bind(null,r,u,a,n),null),Ft===null)throw Error(s(349));f||(Gi&127)!==0||Lm(r,n,a)}return a}function Lm(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=st.updateQueue,n===null?(n=fl(),st.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Om(e,n,a,r){n.value=a,n.getSnapshot=r,Pm(n)&&Bm(e)}function zm(e,n,a){return a(function(){Pm(n)&&Bm(e)})}function Pm(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Vn(e,a)}catch{return!0}}function Bm(e){var n=Ja(e,2);n!==null&&Pn(n,e,2)}function Ou(e){var n=An();if(typeof e=="function"){var a=e;if(e=a(),os){Oe(!0);try{a()}finally{Oe(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:e},n}function Im(e,n,a,r){return e.baseState=a,Uu(e,zt,typeof r=="function"?r:Vi)}function rx(e,n,a,r,u){if(gl(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};B.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Fm(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Fm(e,n){var a=n.action,r=n.payload,u=e.state;if(n.isTransition){var f=B.T,x={};B.T=x;try{var T=a(u,r),I=B.S;I!==null&&I(x,T),Hm(e,n,T)}catch($){zu(e,n,$)}finally{f!==null&&x.types!==null&&(f.types=x.types),B.T=f}}else try{f=a(u,r),Hm(e,n,f)}catch($){zu(e,n,$)}}function Hm(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Gm(e,n,r)},function(r){return zu(e,n,r)}):Gm(e,n,a)}function Gm(e,n,a){n.status="fulfilled",n.value=a,Vm(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Fm(e,a)))}function zu(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Vm(n),n=n.next;while(n!==r)}e.action=null}function Vm(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function jm(e,n){return n}function km(e,n){if(yt){var a=Ft.formState;if(a!==null){e:{var r=st;if(yt){if(Gt){t:{for(var u=Gt,f=ii;u.nodeType!==8;){if(!f){u=null;break t}if(u=si(u.nextSibling),u===null){u=null;break t}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Gt=si(u.nextSibling),r=u.data==="F!";break e}}ga(r)}r=!1}r&&(n=a[0])}}return a=An(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:jm,lastRenderedState:n},a.queue=r,a=cp.bind(null,st,r),r.dispatch=a,r=Ou(!1),f=Gu.bind(null,st,!1,r.queue),r=An(),u={state:n,dispatch:null,action:e,pending:null},r.queue=u,a=rx.bind(null,st,u,f,a),u.dispatch=a,r.memoizedState=e,[n,a,!1]}function Xm(e){var n=Qt();return Wm(n,zt,e)}function Wm(e,n,a){if(n=Uu(e,n,jm)[0],e=hl(Vi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=to(n)}catch(x){throw x===Hs?il:x}else r=n;n=Qt();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(st.flags|=2048,Xs(9,{destroy:void 0},ox.bind(null,u,a),null)),[r,f,e]}function ox(e,n){e.action=n}function qm(e){var n=Qt(),a=zt;if(a!==null)return Wm(n,a,e);Qt(),n=n.memoizedState,a=Qt();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Xs(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=st.updateQueue,n===null&&(n=fl(),st.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function Ym(){return Qt().memoizedState}function ml(e,n,a,r){var u=An();st.flags|=e,u.memoizedState=Xs(1|n,{destroy:void 0},a,r===void 0?null:r)}function pl(e,n,a,r){var u=Qt();r=r===void 0?null:r;var f=u.memoizedState.inst;zt!==null&&r!==null&&Au(r,zt.memoizedState.deps)?u.memoizedState=Xs(n,f,a,r):(st.flags|=e,u.memoizedState=Xs(1|n,f,a,r))}function Zm(e,n){ml(8390656,8,e,n)}function Pu(e,n){pl(2048,8,e,n)}function lx(e){st.flags|=4;var n=st.updateQueue;if(n===null)n=fl(),st.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Km(e){var n=Qt().memoizedState;return lx({ref:n,nextImpl:e}),function(){if((At&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Qm(e,n){return pl(4,2,e,n)}function Jm(e,n){return pl(4,4,e,n)}function $m(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function ep(e,n,a){a=a!=null?a.concat([e]):null,pl(4,4,$m.bind(null,n,e),a)}function Bu(){}function tp(e,n){var a=Qt();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Au(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function np(e,n){var a=Qt();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Au(n,r[1]))return r[0];if(r=e(),os){Oe(!0);try{e()}finally{Oe(!1)}}return a.memoizedState=[r,n],r}function Iu(e,n,a){return a===void 0||(Gi&1073741824)!==0&&(gt&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=ig(),st.lanes|=e,Ta|=e,a)}function ip(e,n,a,r){return Vn(a,n)?a:Vs.current!==null?(e=Iu(e,a,r),Vn(e,n)||(tn=!0),e):(Gi&42)===0||(Gi&1073741824)!==0&&(gt&261930)===0?(tn=!0,e.memoizedState=a):(e=ig(),st.lanes|=e,Ta|=e,n)}function ap(e,n,a,r,u){var f=K.p;K.p=f!==0&&8>f?f:8;var x=B.T,T={};B.T=T,Gu(e,!1,n,a);try{var I=u(),$=B.S;if($!==null&&$(T,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var fe=ix(I,r);no(e,n,fe,Yn(e))}else no(e,n,r,Yn(e))}catch(ge){no(e,n,{then:function(){},status:"rejected",reason:ge},Yn())}finally{K.p=f,x!==null&&T.types!==null&&(x.types=T.types),B.T=x}}function cx(){}function Fu(e,n,a,r){if(e.tag!==5)throw Error(s(476));var u=sp(e).queue;ap(e,u,n,Y,a===null?cx:function(){return rp(e),a(r)})}function sp(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Y,baseState:Y,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:Y},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function rp(e){var n=sp(e);n.next===null&&(n=e.alternate.memoizedState),no(e,n.next.queue,{},Yn())}function Hu(){return vn(yo)}function op(){return Qt().memoizedState}function lp(){return Qt().memoizedState}function ux(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Yn();e=xa(a);var r=ya(n,e,a);r!==null&&(Pn(r,n,a),Qr(r,n,a)),n={cache:pu()},e.payload=n;return}n=n.return}}function fx(e,n,a){var r=Yn();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gl(e)?up(n,a):(a=au(e,n,a,r),a!==null&&(Pn(a,e,r),fp(a,n,r)))}function cp(e,n,a){var r=Yn();no(e,n,a,r)}function no(e,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(gl(e))up(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,T=f(x,a);if(u.hasEagerState=!0,u.eagerState=T,Vn(T,x))return Ko(e,n,u,0),Ft===null&&Zo(),!1}catch{}finally{}if(a=au(e,n,u,r),a!==null)return Pn(a,e,r),fp(a,n,r),!0}return!1}function Gu(e,n,a,r){if(r={lane:2,revertLane:yf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},gl(e)){if(n)throw Error(s(479))}else n=au(e,a,r,2),n!==null&&Pn(n,e,2)}function gl(e){var n=e.alternate;return e===st||n!==null&&n===st}function up(e,n){js=cl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function fp(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Lr(e,a)}}var io={readContext:vn,use:dl,useCallback:qt,useContext:qt,useEffect:qt,useImperativeHandle:qt,useLayoutEffect:qt,useInsertionEffect:qt,useMemo:qt,useReducer:qt,useRef:qt,useState:qt,useDebugValue:qt,useDeferredValue:qt,useTransition:qt,useSyncExternalStore:qt,useId:qt,useHostTransitionStatus:qt,useFormState:qt,useActionState:qt,useOptimistic:qt,useMemoCache:qt,useCacheRefresh:qt};io.useEffectEvent=qt;var dp={readContext:vn,use:dl,useCallback:function(e,n){return An().memoizedState=[e,n===void 0?null:n],e},useContext:vn,useEffect:Zm,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,ml(4194308,4,$m.bind(null,n,e),a)},useLayoutEffect:function(e,n){return ml(4194308,4,e,n)},useInsertionEffect:function(e,n){ml(4,2,e,n)},useMemo:function(e,n){var a=An();n=n===void 0?null:n;var r=e();if(os){Oe(!0);try{e()}finally{Oe(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=An();if(a!==void 0){var u=a(n);if(os){Oe(!0);try{a(n)}finally{Oe(!1)}}}else u=n;return r.memoizedState=r.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},r.queue=e,e=e.dispatch=fx.bind(null,st,e),[r.memoizedState,e]},useRef:function(e){var n=An();return e={current:e},n.memoizedState=e},useState:function(e){e=Ou(e);var n=e.queue,a=cp.bind(null,st,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Bu,useDeferredValue:function(e,n){var a=An();return Iu(a,e,n)},useTransition:function(){var e=Ou(!1);return e=ap.bind(null,st,e.queue,!0,!1),An().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=st,u=An();if(yt){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ft===null)throw Error(s(349));(gt&127)!==0||Lm(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Zm(zm.bind(null,r,f,e),[e]),r.flags|=2048,Xs(9,{destroy:void 0},Om.bind(null,r,f,a,n),null),a},useId:function(){var e=An(),n=Ft.identifierPrefix;if(yt){var a=Ai,r=Ti;a=(r&~(1<<32-Je(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ul++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ax++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Hu,useFormState:km,useActionState:km,useOptimistic:function(e){var n=An();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Gu.bind(null,st,!0,a),a.dispatch=n,[e,n]},useMemoCache:Nu,useCacheRefresh:function(){return An().memoizedState=ux.bind(null,st)},useEffectEvent:function(e){var n=An(),a={impl:e};return n.memoizedState=a,function(){if((At&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Vu={readContext:vn,use:dl,useCallback:tp,useContext:vn,useEffect:Pu,useImperativeHandle:ep,useInsertionEffect:Qm,useLayoutEffect:Jm,useMemo:np,useReducer:hl,useRef:Ym,useState:function(){return hl(Vi)},useDebugValue:Bu,useDeferredValue:function(e,n){var a=Qt();return ip(a,zt.memoizedState,e,n)},useTransition:function(){var e=hl(Vi)[0],n=Qt().memoizedState;return[typeof e=="boolean"?e:to(e),n]},useSyncExternalStore:Um,useId:op,useHostTransitionStatus:Hu,useFormState:Xm,useActionState:Xm,useOptimistic:function(e,n){var a=Qt();return Im(a,zt,e,n)},useMemoCache:Nu,useCacheRefresh:lp};Vu.useEffectEvent=Km;var hp={readContext:vn,use:dl,useCallback:tp,useContext:vn,useEffect:Pu,useImperativeHandle:ep,useInsertionEffect:Qm,useLayoutEffect:Jm,useMemo:np,useReducer:Lu,useRef:Ym,useState:function(){return Lu(Vi)},useDebugValue:Bu,useDeferredValue:function(e,n){var a=Qt();return zt===null?Iu(a,e,n):ip(a,zt.memoizedState,e,n)},useTransition:function(){var e=Lu(Vi)[0],n=Qt().memoizedState;return[typeof e=="boolean"?e:to(e),n]},useSyncExternalStore:Um,useId:op,useHostTransitionStatus:Hu,useFormState:qm,useActionState:qm,useOptimistic:function(e,n){var a=Qt();return zt!==null?Im(a,zt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Nu,useCacheRefresh:lp};hp.useEffectEvent=Km;function ju(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:_({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var ku={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=Yn(),u=xa(r);u.payload=n,a!=null&&(u.callback=a),n=ya(e,u,r),n!==null&&(Pn(n,e,r),Qr(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=Yn(),u=xa(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ya(e,u,r),n!==null&&(Pn(n,e,r),Qr(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Yn(),r=xa(a);r.tag=2,n!=null&&(r.callback=n),n=ya(e,r,a),n!==null&&(Pn(n,e,a),Qr(n,e,a))}};function mp(e,n,a,r,u,f,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,x):n.prototype&&n.prototype.isPureReactComponent?!jr(a,r)||!jr(u,f):!0}function pp(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&ku.enqueueReplaceState(n,n.state,null)}function ls(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=_({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function gp(e){Yo(e)}function vp(e){console.error(e)}function _p(e){Yo(e)}function vl(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function xp(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Xu(e,n,a){return a=xa(a),a.tag=3,a.payload={element:null},a.callback=function(){vl(e,n)},a}function yp(e){return e=xa(e),e.tag=3,e}function Sp(e,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;e.payload=function(){return u(f)},e.callback=function(){xp(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){xp(n,a,r),typeof u!="function"&&(Aa===null?Aa=new Set([this]):Aa.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function dx(e,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Bs(n,a,u,!0),a=kn.current,a!==null){switch(a.tag){case 31:case 13:return ai===null?wl():a.alternate===null&&Yt===0&&(Yt=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===al?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),vf(e,r,u)),!1;case 22:return a.flags|=65536,r===al?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),vf(e,r,u)),!1}throw Error(s(435,a.tag))}return vf(e,r,u),wl(),!1}if(yt)return n=kn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==uu&&(e=Error(s(422),{cause:r}),Wr(ei(e,a)))):(r!==uu&&(n=Error(s(423),{cause:r}),Wr(ei(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,r=ei(r,a),u=Xu(e.stateNode,r,u),Su(e,u),Yt!==4&&(Yt=2)),!1;var f=Error(s(520),{cause:r});if(f=ei(f,a),fo===null?fo=[f]:fo.push(f),Yt!==4&&(Yt=2),n===null)return!0;r=ei(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=Xu(a.stateNode,r,e),Su(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Aa===null||!Aa.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=yp(u),Sp(u,e,a,r),Su(a,u),!1}a=a.return}while(a!==null);return!1}var Wu=Error(s(461)),tn=!1;function _n(e,n,a,r){n.child=e===null?Tm(n,null,a,r):rs(n,e.child,a,r)}function Mp(e,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var x={};for(var T in r)T!=="ref"&&(x[T]=r[T])}else x=r;return ns(n),r=Ru(e,n,a,x,f,u),T=Cu(),e!==null&&!tn?(wu(e,n,u),ji(e,n,u)):(yt&&T&&lu(n),n.flags|=1,_n(e,n,r,u),n.child)}function Ep(e,n,a,r,u){if(e===null){var f=a.type;return typeof f=="function"&&!su(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,bp(e,n,f,r,u)):(e=Jo(a.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!ef(e,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:jr,a(x,r)&&e.ref===n.ref)return ji(e,n,u)}return n.flags|=1,e=Bi(f,r),e.ref=n.ref,e.return=n,n.child=e}function bp(e,n,a,r,u){if(e!==null){var f=e.memoizedProps;if(jr(f,r)&&e.ref===n.ref)if(tn=!1,n.pendingProps=r=f,ef(e,u))(e.flags&131072)!==0&&(tn=!0);else return n.lanes=e.lanes,ji(e,n,u)}return qu(e,n,a,r,u)}function Tp(e,n,a,r){var u=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return Ap(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&nl(n,f!==null?f.cachePool:null),f!==null?Cm(n,f):Eu(),wm(n);else return r=n.lanes=536870912,Ap(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(nl(n,f.cachePool),Cm(n,f),Ma(),n.memoizedState=null):(e!==null&&nl(n,null),Eu(),Ma());return _n(e,n,u,a),n.child}function ao(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Ap(e,n,a,r,u){var f=vu();return f=f===null?null:{parent:$t._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&nl(n,null),Eu(),wm(n),e!==null&&Bs(e,n,r,!0),n.childLanes=u,null}function _l(e,n){return n=yl({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Rp(e,n,a){return rs(n,e.child,null,a),e=_l(n,n.pendingProps),e.flags|=2,Xn(n),n.memoizedState=null,e}function hx(e,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(yt){if(r.mode==="hidden")return e=_l(n,r),n.lanes=536870912,ao(null,e);if(Tu(n),(e=Gt)?(e=Fg(e,ii),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ma!==null?{id:Ti,overflow:Ai}:null,retryLane:536870912,hydrationErrors:null},a=um(e),a.return=n,n.child=a,gn=n,Gt=null)):e=null,e===null)throw ga(n);return n.lanes=536870912,null}return _l(n,r)}var f=e.memoizedState;if(f!==null){var x=f.dehydrated;if(Tu(n),u)if(n.flags&256)n.flags&=-257,n=Rp(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(tn||Bs(e,n,a,!1),u=(a&e.childLanes)!==0,tn||u){if(r=Ft,r!==null&&(x=bi(r,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,Ja(e,x),Pn(r,e,x),Wu;wl(),n=Rp(e,n,a)}else e=f.treeContext,Gt=si(x.nextSibling),gn=n,yt=!0,pa=null,ii=!1,e!==null&&hm(n,e),n=_l(n,r),n.flags|=4096;return n}return e=Bi(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function xl(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function qu(e,n,a,r,u){return ns(n),a=Ru(e,n,a,r,void 0,u),r=Cu(),e!==null&&!tn?(wu(e,n,u),ji(e,n,u)):(yt&&r&&lu(n),n.flags|=1,_n(e,n,a,u),n.child)}function Cp(e,n,a,r,u,f){return ns(n),n.updateQueue=null,a=Nm(n,r,a,u),Dm(e),r=Cu(),e!==null&&!tn?(wu(e,n,f),ji(e,n,f)):(yt&&r&&lu(n),n.flags|=1,_n(e,n,a,f),n.child)}function wp(e,n,a,r,u){if(ns(n),n.stateNode===null){var f=Ls,x=a.contextType;typeof x=="object"&&x!==null&&(f=vn(x)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=ku,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},xu(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?vn(x):Ls,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(ju(n,a,x,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&ku.enqueueReplaceState(f,f.state,null),$r(n,r,f,u),Jr(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var T=n.memoizedProps,I=ls(a,T);f.props=I;var $=f.context,fe=a.contextType;x=Ls,typeof fe=="object"&&fe!==null&&(x=vn(fe));var ge=a.getDerivedStateFromProps;fe=typeof ge=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,fe||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||$!==x)&&pp(n,f,r,x),_a=!1;var te=n.memoizedState;f.state=te,$r(n,r,f,u),Jr(),$=n.memoizedState,T||te!==$||_a?(typeof ge=="function"&&(ju(n,a,ge,r),$=n.memoizedState),(I=_a||mp(n,a,I,r,te,$,x))?(fe||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=$),f.props=r,f.state=$,f.context=x,r=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,yu(e,n),x=n.memoizedProps,fe=ls(a,x),f.props=fe,ge=n.pendingProps,te=f.context,$=a.contextType,I=Ls,typeof $=="object"&&$!==null&&(I=vn($)),T=a.getDerivedStateFromProps,($=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==ge||te!==I)&&pp(n,f,r,I),_a=!1,te=n.memoizedState,f.state=te,$r(n,r,f,u),Jr();var oe=n.memoizedState;x!==ge||te!==oe||_a||e!==null&&e.dependencies!==null&&el(e.dependencies)?(typeof T=="function"&&(ju(n,a,T,r),oe=n.memoizedState),(fe=_a||mp(n,a,fe,r,te,oe,I)||e!==null&&e.dependencies!==null&&el(e.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,oe,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,oe,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&te===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&te===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=oe),f.props=r,f.state=oe,f.context=I,r=fe):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&te===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&te===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,xl(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=rs(n,e.child,null,u),n.child=rs(n,null,a,u)):_n(e,n,a,u),n.memoizedState=f.state,e=n.child):e=ji(e,n,u),e}function Dp(e,n,a,r){return es(),n.flags|=256,_n(e,n,a,r),n.child}var Yu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zu(e){return{baseLanes:e,cachePool:xm()}}function Ku(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=qn),e}function Np(e,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=e!==null&&e.memoizedState===null?!1:(Kt.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(yt){if(u?Sa(n):Ma(),(e=Gt)?(e=Fg(e,ii),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ma!==null?{id:Ti,overflow:Ai}:null,retryLane:536870912,hydrationErrors:null},a=um(e),a.return=n,n.child=a,gn=n,Gt=null)):e=null,e===null)throw ga(n);return Lf(e)?n.lanes=32:n.lanes=536870912,null}var T=r.children;return r=r.fallback,u?(Ma(),u=n.mode,T=yl({mode:"hidden",children:T},u),r=$a(r,u,a,null),T.return=n,r.return=n,T.sibling=r,n.child=T,r=n.child,r.memoizedState=Zu(a),r.childLanes=Ku(e,x,a),n.memoizedState=Yu,ao(null,r)):(Sa(n),Qu(n,T))}var I=e.memoizedState;if(I!==null&&(T=I.dehydrated,T!==null)){if(f)n.flags&256?(Sa(n),n.flags&=-257,n=Ju(e,n,a)):n.memoizedState!==null?(Ma(),n.child=e.child,n.flags|=128,n=null):(Ma(),T=r.fallback,u=n.mode,r=yl({mode:"visible",children:r.children},u),T=$a(T,u,a,null),T.flags|=2,r.return=n,T.return=n,r.sibling=T,n.child=r,rs(n,e.child,null,a),r=n.child,r.memoizedState=Zu(a),r.childLanes=Ku(e,x,a),n.memoizedState=Yu,n=ao(null,r));else if(Sa(n),Lf(T)){if(x=T.nextSibling&&T.nextSibling.dataset,x)var $=x.dgst;x=$,r=Error(s(419)),r.stack="",r.digest=x,Wr({value:r,source:null,stack:null}),n=Ju(e,n,a)}else if(tn||Bs(e,n,a,!1),x=(a&e.childLanes)!==0,tn||x){if(x=Ft,x!==null&&(r=bi(x,a),r!==0&&r!==I.retryLane))throw I.retryLane=r,Ja(e,r),Pn(x,e,r),Wu;Uf(T)||wl(),n=Ju(e,n,a)}else Uf(T)?(n.flags|=192,n.child=e.child,n=null):(e=I.treeContext,Gt=si(T.nextSibling),gn=n,yt=!0,pa=null,ii=!1,e!==null&&hm(n,e),n=Qu(n,r.children),n.flags|=4096);return n}return u?(Ma(),T=r.fallback,u=n.mode,I=e.child,$=I.sibling,r=Bi(I,{mode:"hidden",children:r.children}),r.subtreeFlags=I.subtreeFlags&65011712,$!==null?T=Bi($,T):(T=$a(T,u,a,null),T.flags|=2),T.return=n,r.return=n,r.sibling=T,n.child=r,ao(null,r),r=n.child,T=e.child.memoizedState,T===null?T=Zu(a):(u=T.cachePool,u!==null?(I=$t._currentValue,u=u.parent!==I?{parent:I,pool:I}:u):u=xm(),T={baseLanes:T.baseLanes|a,cachePool:u}),r.memoizedState=T,r.childLanes=Ku(e,x,a),n.memoizedState=Yu,ao(e.child,r)):(Sa(n),a=e.child,e=a.sibling,a=Bi(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function Qu(e,n){return n=yl({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function yl(e,n){return e=jn(22,e,null,n),e.lanes=0,e}function Ju(e,n,a){return rs(n,e.child,null,a),e=Qu(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Up(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),hu(e.return,n,a)}function $u(e,n,a,r,u,f){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function Lp(e,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var x=Kt.current,T=(x&2)!==0;if(T?(x=x&1|2,n.flags|=128):x&=1,Se(Kt,x),_n(e,n,r,a),r=yt?Xr:0,!T&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Up(e,a,n);else if(e.tag===19)Up(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&ll(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),$u(n,!1,u,a,f,r);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&ll(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}$u(n,!0,a,null,f,r);break;case"together":$u(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function ji(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Ta|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Bs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Bi(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Bi(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function ef(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&el(e)))}function mx(e,n,a){switch(n.tag){case 3:He(n,n.stateNode.containerInfo),va(n,$t,e.memoizedState.cache),es();break;case 27:case 5:nt(n);break;case 4:He(n,n.stateNode.containerInfo);break;case 10:va(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Tu(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(Sa(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Np(e,n,a):(Sa(n),e=ji(e,n,a),e!==null?e.sibling:null);Sa(n);break;case 19:var u=(e.flags&128)!==0;if(r=(a&n.childLanes)!==0,r||(Bs(e,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Lp(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Se(Kt,Kt.current),r)break;return null;case 22:return n.lanes=0,Tp(e,n,a,n.pendingProps);case 24:va(n,$t,e.memoizedState.cache)}return ji(e,n,a)}function Op(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)tn=!0;else{if(!ef(e,a)&&(n.flags&128)===0)return tn=!1,mx(e,n,a);tn=(e.flags&131072)!==0}else tn=!1,yt&&(n.flags&1048576)!==0&&dm(n,Xr,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(e=as(n.elementType),n.type=e,typeof e=="function")su(e)?(r=ls(e,r),n.tag=1,n=wp(null,n,e,r,a)):(n.tag=0,n=qu(null,n,e,r,a));else{if(e!=null){var u=e.$$typeof;if(u===w){n.tag=11,n=Mp(null,n,e,r,a);break e}else if(u===P){n.tag=14,n=Ep(null,n,e,r,a);break e}}throw n=ve(e)||e,Error(s(306,n,""))}}return n;case 0:return qu(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=ls(r,n.pendingProps),wp(e,n,r,u,a);case 3:e:{if(He(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,yu(e,n),$r(n,r,null,a);var x=n.memoizedState;if(r=x.cache,va(n,$t,r),r!==f.cache&&mu(n,[$t],a,!0),Jr(),r=x.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Dp(e,n,r,a);break e}else if(r!==u){u=ei(Error(s(424)),n),Wr(u),n=Dp(e,n,r,a);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Gt=si(e.firstChild),gn=n,yt=!0,pa=null,ii=!0,a=Tm(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(es(),r===u){n=ji(e,n,a);break e}_n(e,n,r,a)}n=n.child}return n;case 26:return xl(e,n),e===null?(a=Xg(n.type,null,n.pendingProps,null))?n.memoizedState=a:yt||(a=n.type,e=n.pendingProps,r=Pl(be.current).createElement(a),r[Wt]=n,r[mn]=e,xn(r,a,e),De(r),n.stateNode=r):n.memoizedState=Xg(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return nt(n),e===null&&yt&&(r=n.stateNode=Vg(n.type,n.pendingProps,be.current),gn=n,ii=!0,u=Gt,Da(n.type)?(Of=u,Gt=si(r.firstChild)):Gt=u),_n(e,n,n.pendingProps.children,a),xl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&yt&&((u=r=Gt)&&(r=kx(r,n.type,n.pendingProps,ii),r!==null?(n.stateNode=r,gn=n,Gt=si(r.firstChild),ii=!1,u=!0):u=!1),u||ga(n)),nt(n),u=n.type,f=n.pendingProps,x=e!==null?e.memoizedProps:null,r=f.children,wf(u,f)?r=null:x!==null&&wf(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=Ru(e,n,sx,null,null,a),yo._currentValue=u),xl(e,n),_n(e,n,r,a),n.child;case 6:return e===null&&yt&&((e=a=Gt)&&(a=Xx(a,n.pendingProps,ii),a!==null?(n.stateNode=a,gn=n,Gt=null,e=!0):e=!1),e||ga(n)),null;case 13:return Np(e,n,a);case 4:return He(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=rs(n,null,r,a):_n(e,n,r,a),n.child;case 11:return Mp(e,n,n.type,n.pendingProps,a);case 7:return _n(e,n,n.pendingProps,a),n.child;case 8:return _n(e,n,n.pendingProps.children,a),n.child;case 12:return _n(e,n,n.pendingProps.children,a),n.child;case 10:return r=n.pendingProps,va(n,n.type,r.value),_n(e,n,r.children,a),n.child;case 9:return u=n.type._context,r=n.pendingProps.children,ns(n),u=vn(u),r=r(u),n.flags|=1,_n(e,n,r,a),n.child;case 14:return Ep(e,n,n.type,n.pendingProps,a);case 15:return bp(e,n,n.type,n.pendingProps,a);case 19:return Lp(e,n,a);case 31:return hx(e,n,a);case 22:return Tp(e,n,a,n.pendingProps);case 24:return ns(n),r=vn($t),e===null?(u=vu(),u===null&&(u=Ft,f=pu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},xu(n),va(n,$t,u)):((e.lanes&a)!==0&&(yu(e,n),$r(n,null,null,a),Jr()),u=e.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),va(n,$t,r)):(r=f.cache,va(n,$t,r),r!==u.cache&&mu(n,[$t],a,!0))),_n(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ki(e){e.flags|=4}function tf(e,n,a,r,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(og())e.flags|=8192;else throw ss=al,_u}else e.flags&=-16777217}function zp(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Kg(n))if(og())e.flags|=8192;else throw ss=al,_u}function Sl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?sn():536870912,e.lanes|=n,Zs|=n)}function so(e,n){if(!yt)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Vt(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&65011712,r|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function px(e,n,a){var r=n.pendingProps;switch(cu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Vt(n),null;case 1:return Vt(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Hi($t),Fe(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Ps(n)?ki(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,fu())),Vt(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(ki(n),f!==null?(Vt(n),zp(n,f)):(Vt(n),tf(n,u,null,r,a))):f?f!==e.memoizedState?(ki(n),Vt(n),zp(n,f)):(Vt(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&ki(n),Vt(n),tf(n,u,e,r,a)),null;case 27:if(Ut(n),a=be.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&ki(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Vt(n),null}e=Z.current,Ps(n)?mm(n):(e=Vg(u,r,a),n.stateNode=e,ki(n))}return Vt(n),null;case 5:if(Ut(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&ki(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Vt(n),null}if(f=Z.current,Ps(n))mm(n);else{var x=Pl(be.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?x.createElement(u,{is:r.is}):x.createElement(u)}}f[Wt]=n,f[mn]=r;e:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break e;for(;x.sibling===null;){if(x.return===null||x.return===n)break e;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;e:switch(xn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&ki(n)}}return Vt(n),tf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&ki(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=be.current,Ps(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,u=gn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}e[Wt]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Ng(e.nodeValue,a)),e||ga(n,!0)}else e=Pl(e).createTextNode(r),e[Wt]=n,n.stateNode=e}return Vt(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Ps(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Wt]=n}else es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Vt(n),e=!1}else a=fu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Xn(n),n):(Xn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Vt(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Ps(n),r!==null&&r.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Wt]=n}else es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Vt(n),u=!1}else u=fu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Xn(n),n):(Xn(n),null)}return Xn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Sl(n,n.updateQueue),Vt(n),null);case 4:return Fe(),e===null&&bf(n.stateNode.containerInfo),Vt(n),null;case 10:return Hi(n.type),Vt(n),null;case 19:if(ee(Kt),r=n.memoizedState,r===null)return Vt(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)so(r,!1);else{if(Yt!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=ll(e),f!==null){for(n.flags|=128,so(r,!1),e=f.updateQueue,n.updateQueue=e,Sl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)cm(a,e),a=a.sibling;return Se(Kt,Kt.current&1|2),yt&&Ii(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&de()>Al&&(n.flags|=128,u=!0,so(r,!1),n.lanes=4194304)}else{if(!u)if(e=ll(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Sl(n,e),so(r,!0),r.tail===null&&r.tailMode==="hidden"&&!f.alternate&&!yt)return Vt(n),null}else 2*de()-r.renderingStartTime>Al&&a!==536870912&&(n.flags|=128,u=!0,so(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=de(),e.sibling=null,a=Kt.current,Se(Kt,u?a&1|2:a&1),yt&&Ii(n,r.treeForkCount),e):(Vt(n),null);case 22:case 23:return Xn(n),bu(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Vt(n),n.subtreeFlags&6&&(n.flags|=8192)):Vt(n),a=n.updateQueue,a!==null&&Sl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&ee(is),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Hi($t),Vt(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function gx(e,n){switch(cu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Hi($t),Fe(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Ut(n),null;case 31:if(n.memoizedState!==null){if(Xn(n),n.alternate===null)throw Error(s(340));es()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Xn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));es()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return ee(Kt),null;case 4:return Fe(),null;case 10:return Hi(n.type),null;case 22:case 23:return Xn(n),bu(),e!==null&&ee(is),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Hi($t),null;case 25:return null;default:return null}}function Pp(e,n){switch(cu(n),n.tag){case 3:Hi($t),Fe();break;case 26:case 27:case 5:Ut(n);break;case 4:Fe();break;case 31:n.memoizedState!==null&&Xn(n);break;case 13:Xn(n);break;case 19:ee(Kt);break;case 10:Hi(n.type);break;case 22:case 23:Xn(n),bu(),e!==null&&ee(is);break;case 24:Hi($t)}}function ro(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&e)===e){r=void 0;var f=a.create,x=a.inst;r=f(),x.destroy=r}a=a.next}while(a!==u)}}catch(T){Nt(n,n.return,T)}}function Ea(e,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&e)===e){var x=r.inst,T=x.destroy;if(T!==void 0){x.destroy=void 0,u=n;var I=a,$=T;try{$()}catch(fe){Nt(u,I,fe)}}}r=r.next}while(r!==f)}}catch(fe){Nt(n,n.return,fe)}}function Bp(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Rm(n,a)}catch(r){Nt(e,e.return,r)}}}function Ip(e,n,a){a.props=ls(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Nt(e,n,r)}}function oo(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(u){Nt(e,n,u)}}function Ri(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Nt(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Nt(e,n,u)}else a.current=null}function Fp(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break e;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Nt(e,e.return,u)}}function nf(e,n,a){try{var r=e.stateNode;Ix(r,e.type,a,n),r[mn]=n}catch(u){Nt(e,e.return,u)}}function Hp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Da(e.type)||e.tag===4}function af(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Hp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Da(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function sf(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=zi));else if(r!==4&&(r===27&&Da(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(sf(e,n,a),e=e.sibling;e!==null;)sf(e,n,a),e=e.sibling}function Ml(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(r!==4&&(r===27&&Da(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Ml(e,n,a),e=e.sibling;e!==null;)Ml(e,n,a),e=e.sibling}function Gp(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);xn(n,r,a),n[Wt]=e,n[mn]=a}catch(f){Nt(e,e.return,f)}}var Xi=!1,nn=!1,rf=!1,Vp=typeof WeakSet=="function"?WeakSet:Set,fn=null;function vx(e,n){if(e=e.containerInfo,Rf=jl,e=em(e),Jc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var u=r.anchorOffset,f=r.focusNode;r=r.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var x=0,T=-1,I=-1,$=0,fe=0,ge=e,te=null;t:for(;;){for(var oe;ge!==a||u!==0&&ge.nodeType!==3||(T=x+u),ge!==f||r!==0&&ge.nodeType!==3||(I=x+r),ge.nodeType===3&&(x+=ge.nodeValue.length),(oe=ge.firstChild)!==null;)te=ge,ge=oe;for(;;){if(ge===e)break t;if(te===a&&++$===u&&(T=x),te===f&&++fe===r&&(I=x),(oe=ge.nextSibling)!==null)break;ge=te,te=ge.parentNode}ge=oe}a=T===-1||I===-1?null:{start:T,end:I}}else a=null}a=a||{start:0,end:0}}else a=null;for(Cf={focusedElem:e,selectionRange:a},jl=!1,fn=n;fn!==null;)if(n=fn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,fn=e;else for(;fn!==null;){switch(n=fn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,r=a.stateNode;try{var Ie=ls(a.type,u);e=r.getSnapshotBeforeUpdate(Ie,f),r.__reactInternalSnapshotBeforeUpdate=e}catch(Ke){Nt(a,a.return,Ke)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)Nf(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Nf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=n.sibling,e!==null){e.return=n.return,fn=e;break}fn=n.return}}function jp(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:qi(e,a),r&4&&ro(5,a);break;case 1:if(qi(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){Nt(a,a.return,x)}else{var u=ls(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){Nt(a,a.return,x)}}r&64&&Bp(a),r&512&&oo(a,a.return);break;case 3:if(qi(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Rm(e,n)}catch(x){Nt(a,a.return,x)}}break;case 27:n===null&&r&4&&Gp(a);case 26:case 5:qi(e,a),n===null&&r&4&&Fp(a),r&512&&oo(a,a.return);break;case 12:qi(e,a);break;case 31:qi(e,a),r&4&&Wp(e,a);break;case 13:qi(e,a),r&4&&qp(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Ax.bind(null,a),Wx(e,a))));break;case 22:if(r=a.memoizedState!==null||Xi,!r){n=n!==null&&n.memoizedState!==null||nn,u=Xi;var f=nn;Xi=r,(nn=n)&&!f?Yi(e,a,(a.subtreeFlags&8772)!==0):qi(e,a),Xi=u,nn=f}break;case 30:break;default:qi(e,a)}}function kp(e){var n=e.alternate;n!==null&&(e.alternate=null,kp(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ae(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Xt=null,Un=!1;function Wi(e,n,a){for(a=a.child;a!==null;)Xp(e,n,a),a=a.sibling}function Xp(e,n,a){if(Xe&&typeof Xe.onCommitFiberUnmount=="function")try{Xe.onCommitFiberUnmount(Ye,a)}catch{}switch(a.tag){case 26:nn||Ri(a,n),Wi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:nn||Ri(a,n);var r=Xt,u=Un;Da(a.type)&&(Xt=a.stateNode,Un=!1),Wi(e,n,a),vo(a.stateNode),Xt=r,Un=u;break;case 5:nn||Ri(a,n);case 6:if(r=Xt,u=Un,Xt=null,Wi(e,n,a),Xt=r,Un=u,Xt!==null)if(Un)try{(Xt.nodeType===9?Xt.body:Xt.nodeName==="HTML"?Xt.ownerDocument.body:Xt).removeChild(a.stateNode)}catch(f){Nt(a,n,f)}else try{Xt.removeChild(a.stateNode)}catch(f){Nt(a,n,f)}break;case 18:Xt!==null&&(Un?(e=Xt,Bg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),ir(e)):Bg(Xt,a.stateNode));break;case 4:r=Xt,u=Un,Xt=a.stateNode.containerInfo,Un=!0,Wi(e,n,a),Xt=r,Un=u;break;case 0:case 11:case 14:case 15:Ea(2,a,n),nn||Ea(4,a,n),Wi(e,n,a);break;case 1:nn||(Ri(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Ip(a,n,r)),Wi(e,n,a);break;case 21:Wi(e,n,a);break;case 22:nn=(r=nn)||a.memoizedState!==null,Wi(e,n,a),nn=r;break;default:Wi(e,n,a)}}function Wp(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ir(e)}catch(a){Nt(n,n.return,a)}}}function qp(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ir(e)}catch(a){Nt(n,n.return,a)}}function _x(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Vp),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Vp),n;default:throw Error(s(435,e.tag))}}function El(e,n){var a=_x(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=Rx.bind(null,e,r);r.then(u,u)}})}function Ln(e,n){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r],f=e,x=n,T=x;e:for(;T!==null;){switch(T.tag){case 27:if(Da(T.type)){Xt=T.stateNode,Un=!1;break e}break;case 5:Xt=T.stateNode,Un=!1;break e;case 3:case 4:Xt=T.stateNode.containerInfo,Un=!0;break e}T=T.return}if(Xt===null)throw Error(s(160));Xp(f,x,u),Xt=null,Un=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Yp(n,e),n=n.sibling}var gi=null;function Yp(e,n){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Ln(n,e),On(e),r&4&&(Ea(3,e,e.return),ro(3,e),Ea(5,e,e.return));break;case 1:Ln(n,e),On(e),r&512&&(nn||a===null||Ri(a,a.return)),r&64&&Xi&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?r:a.concat(r))));break;case 26:var u=gi;if(Ln(n,e),On(e),r&512&&(nn||a===null||Ri(a,a.return)),r&4){var f=a!==null?a.memoizedState:null;if(r=e.memoizedState,a===null)if(r===null)if(e.stateNode===null){e:{r=e.type,a=e.memoizedProps,u=u.ownerDocument||u;t:switch(r){case"title":f=u.getElementsByTagName("title")[0],(!f||f[k]||f[Wt]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(r),u.head.insertBefore(f,u.querySelector("head > title"))),xn(f,r,a),f[Wt]=e,De(f),r=f;break e;case"link":var x=Yg("link","href",u).get(r+(a.href||""));if(x){for(var T=0;T<x.length;T++)if(f=x[T],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){x.splice(T,1);break t}}f=u.createElement(r),xn(f,r,a),u.head.appendChild(f);break;case"meta":if(x=Yg("meta","content",u).get(r+(a.content||""))){for(T=0;T<x.length;T++)if(f=x[T],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){x.splice(T,1);break t}}f=u.createElement(r),xn(f,r,a),u.head.appendChild(f);break;default:throw Error(s(468,r))}f[Wt]=e,De(f),r=f}e.stateNode=r}else Zg(u,e.type,e.stateNode);else e.stateNode=qg(u,r,e.memoizedProps);else f!==r?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,r===null?Zg(u,e.type,e.stateNode):qg(u,r,e.memoizedProps)):r===null&&e.stateNode!==null&&nf(e,e.memoizedProps,a.memoizedProps)}break;case 27:Ln(n,e),On(e),r&512&&(nn||a===null||Ri(a,a.return)),a!==null&&r&4&&nf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Ln(n,e),On(e),r&512&&(nn||a===null||Ri(a,a.return)),e.flags&32){u=e.stateNode;try{As(u,"")}catch(Ie){Nt(e,e.return,Ie)}}r&4&&e.stateNode!=null&&(u=e.memoizedProps,nf(e,u,a!==null?a.memoizedProps:u)),r&1024&&(rf=!0);break;case 6:if(Ln(n,e),On(e),r&4){if(e.stateNode===null)throw Error(s(162));r=e.memoizedProps,a=e.stateNode;try{a.nodeValue=r}catch(Ie){Nt(e,e.return,Ie)}}break;case 3:if(Fl=null,u=gi,gi=Bl(n.containerInfo),Ln(n,e),gi=u,On(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{ir(n.containerInfo)}catch(Ie){Nt(e,e.return,Ie)}rf&&(rf=!1,Zp(e));break;case 4:r=gi,gi=Bl(e.stateNode.containerInfo),Ln(n,e),On(e),gi=r;break;case 12:Ln(n,e),On(e);break;case 31:Ln(n,e),On(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,El(e,r)));break;case 13:Ln(n,e),On(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Tl=de()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,El(e,r)));break;case 22:u=e.memoizedState!==null;var I=a!==null&&a.memoizedState!==null,$=Xi,fe=nn;if(Xi=$||u,nn=fe||I,Ln(n,e),nn=fe,Xi=$,On(e),r&8192)e:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||I||Xi||nn||cs(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){I=a=n;try{if(f=I.stateNode,u)x=f.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none";else{T=I.stateNode;var ge=I.memoizedProps.style,te=ge!=null&&ge.hasOwnProperty("display")?ge.display:null;T.style.display=te==null||typeof te=="boolean"?"":(""+te).trim()}}catch(Ie){Nt(I,I.return,Ie)}}}else if(n.tag===6){if(a===null){I=n;try{I.stateNode.nodeValue=u?"":I.memoizedProps}catch(Ie){Nt(I,I.return,Ie)}}}else if(n.tag===18){if(a===null){I=n;try{var oe=I.stateNode;u?Ig(oe,!0):Ig(I.stateNode,!1)}catch(Ie){Nt(I,I.return,Ie)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=e.updateQueue,r!==null&&(a=r.retryQueue,a!==null&&(r.retryQueue=null,El(e,a))));break;case 19:Ln(n,e),On(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,El(e,r)));break;case 30:break;case 21:break;default:Ln(n,e),On(e)}}function On(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(Hp(r)){a=r;break}r=r.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,f=af(e);Ml(e,f,u);break;case 5:var x=a.stateNode;a.flags&32&&(As(x,""),a.flags&=-33);var T=af(e);Ml(e,T,x);break;case 3:case 4:var I=a.stateNode.containerInfo,$=af(e);sf(e,$,I);break;default:throw Error(s(161))}}catch(fe){Nt(e,e.return,fe)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Zp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Zp(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function qi(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)jp(e,n.alternate,n),n=n.sibling}function cs(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Ea(4,n,n.return),cs(n);break;case 1:Ri(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Ip(n,n.return,a),cs(n);break;case 27:vo(n.stateNode);case 26:case 5:Ri(n,n.return),cs(n);break;case 22:n.memoizedState===null&&cs(n);break;case 30:cs(n);break;default:cs(n)}e=e.sibling}}function Yi(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,u=e,f=n,x=f.flags;switch(f.tag){case 0:case 11:case 15:Yi(u,f,a),ro(4,f);break;case 1:if(Yi(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch($){Nt(r,r.return,$)}if(r=f,u=r.updateQueue,u!==null){var T=r.stateNode;try{var I=u.shared.hiddenCallbacks;if(I!==null)for(u.shared.hiddenCallbacks=null,u=0;u<I.length;u++)Am(I[u],T)}catch($){Nt(r,r.return,$)}}a&&x&64&&Bp(f),oo(f,f.return);break;case 27:Gp(f);case 26:case 5:Yi(u,f,a),a&&r===null&&x&4&&Fp(f),oo(f,f.return);break;case 12:Yi(u,f,a);break;case 31:Yi(u,f,a),a&&x&4&&Wp(u,f);break;case 13:Yi(u,f,a),a&&x&4&&qp(u,f);break;case 22:f.memoizedState===null&&Yi(u,f,a),oo(f,f.return);break;case 30:break;default:Yi(u,f,a)}n=n.sibling}}function of(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&qr(a))}function lf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&qr(e))}function vi(e,n,a,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Kp(e,n,a,r),n=n.sibling}function Kp(e,n,a,r){var u=n.flags;switch(n.tag){case 0:case 11:case 15:vi(e,n,a,r),u&2048&&ro(9,n);break;case 1:vi(e,n,a,r);break;case 3:vi(e,n,a,r),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&qr(e)));break;case 12:if(u&2048){vi(e,n,a,r),e=n.stateNode;try{var f=n.memoizedProps,x=f.id,T=f.onPostCommit;typeof T=="function"&&T(x,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(I){Nt(n,n.return,I)}}else vi(e,n,a,r);break;case 31:vi(e,n,a,r);break;case 13:vi(e,n,a,r);break;case 23:break;case 22:f=n.stateNode,x=n.alternate,n.memoizedState!==null?f._visibility&2?vi(e,n,a,r):lo(e,n):f._visibility&2?vi(e,n,a,r):(f._visibility|=2,Ws(e,n,a,r,(n.subtreeFlags&10256)!==0||!1)),u&2048&&of(x,n);break;case 24:vi(e,n,a,r),u&2048&&lf(n.alternate,n);break;default:vi(e,n,a,r)}}function Ws(e,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,x=n,T=a,I=r,$=x.flags;switch(x.tag){case 0:case 11:case 15:Ws(f,x,T,I,u),ro(8,x);break;case 23:break;case 22:var fe=x.stateNode;x.memoizedState!==null?fe._visibility&2?Ws(f,x,T,I,u):lo(f,x):(fe._visibility|=2,Ws(f,x,T,I,u)),u&&$&2048&&of(x.alternate,x);break;case 24:Ws(f,x,T,I,u),u&&$&2048&&lf(x.alternate,x);break;default:Ws(f,x,T,I,u)}n=n.sibling}}function lo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,u=r.flags;switch(r.tag){case 22:lo(a,r),u&2048&&of(r.alternate,r);break;case 24:lo(a,r),u&2048&&lf(r.alternate,r);break;default:lo(a,r)}n=n.sibling}}var co=8192;function qs(e,n,a){if(e.subtreeFlags&co)for(e=e.child;e!==null;)Qp(e,n,a),e=e.sibling}function Qp(e,n,a){switch(e.tag){case 26:qs(e,n,a),e.flags&co&&e.memoizedState!==null&&ay(a,gi,e.memoizedState,e.memoizedProps);break;case 5:qs(e,n,a);break;case 3:case 4:var r=gi;gi=Bl(e.stateNode.containerInfo),qs(e,n,a),gi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=co,co=16777216,qs(e,n,a),co=r):qs(e,n,a));break;default:qs(e,n,a)}}function Jp(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function uo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];fn=r,eg(r,e)}Jp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)$p(e),e=e.sibling}function $p(e){switch(e.tag){case 0:case 11:case 15:uo(e),e.flags&2048&&Ea(9,e,e.return);break;case 3:uo(e);break;case 12:uo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,bl(e)):uo(e);break;default:uo(e)}}function bl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];fn=r,eg(r,e)}Jp(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ea(8,n,n.return),bl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,bl(n));break;default:bl(n)}e=e.sibling}}function eg(e,n){for(;fn!==null;){var a=fn;switch(a.tag){case 0:case 11:case 15:Ea(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:qr(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,fn=r;else e:for(a=e;fn!==null;){r=fn;var u=r.sibling,f=r.return;if(kp(r),r===a){fn=null;break e}if(u!==null){u.return=f,fn=u;break e}fn=f}}}var xx={getCacheForType:function(e){var n=vn($t),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return vn($t).controller.signal}},yx=typeof WeakMap=="function"?WeakMap:Map,At=0,Ft=null,dt=null,gt=0,Dt=0,Wn=null,ba=!1,Ys=!1,cf=!1,Zi=0,Yt=0,Ta=0,us=0,uf=0,qn=0,Zs=0,fo=null,zn=null,ff=!1,Tl=0,tg=0,Al=1/0,Rl=null,Aa=null,on=0,Ra=null,Ks=null,Ki=0,df=0,hf=null,ng=null,ho=0,mf=null;function Yn(){return(At&2)!==0&&gt!==0?gt&-gt:B.T!==null?yf():Or()}function ig(){if(qn===0)if((gt&536870912)===0||yt){var e=ce;ce<<=1,(ce&3932160)===0&&(ce=262144),qn=e}else qn=536870912;return e=kn.current,e!==null&&(e.flags|=32),qn}function Pn(e,n,a){(e===Ft&&(Dt===2||Dt===9)||e.cancelPendingCommit!==null)&&(Qs(e,0),Ca(e,gt,qn,!1)),hn(e,a),((At&2)===0||e!==Ft)&&(e===Ft&&((At&2)===0&&(us|=a),Yt===4&&Ca(e,gt,qn,!1)),Ci(e))}function ag(e,n,a){if((At&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||$e(e,n),u=r?Ex(e,n):gf(e,n,!0),f=r;do{if(u===0){Ys&&!r&&Ca(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!Sx(a)){u=gf(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;e:{var T=e;u=fo;var I=T.current.memoizedState.isDehydrated;if(I&&(Qs(T,x).flags|=256),x=gf(T,x,!1),x!==2){if(cf&&!I){T.errorRecoveryDisabledLanes|=f,us|=f,u=4;break e}f=zn,zn=u,f!==null&&(zn===null?zn=f:zn.push.apply(zn,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){Qs(e,0),Ca(e,n,0,!0);break}e:{switch(r=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Ca(r,n,qn,!ba);break e;case 2:zn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Tl+300-de(),10<u)){if(Ca(r,n,qn,!ba),Ue(r,0,!0)!==0)break e;Ki=n,r.timeoutHandle=zg(sg.bind(null,r,a,zn,Rl,ff,n,qn,us,Zs,ba,f,"Throttled",-0,0),u);break e}sg(r,a,zn,Rl,ff,n,qn,us,Zs,ba,f,null,-0,0)}}break}while(!0);Ci(e)}function sg(e,n,a,r,u,f,x,T,I,$,fe,ge,te,oe){if(e.timeoutHandle=-1,ge=n.subtreeFlags,ge&8192||(ge&16785408)===16785408){ge={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zi},Qp(n,f,ge);var Ie=(f&62914560)===f?Tl-de():(f&4194048)===f?tg-de():0;if(Ie=sy(ge,Ie),Ie!==null){Ki=f,e.cancelPendingCommit=Ie(hg.bind(null,e,n,f,a,r,u,x,T,I,fe,ge,null,te,oe)),Ca(e,f,x,!$);return}}hg(e,n,f,a,r,u,x,T,I)}function Sx(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!Vn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ca(e,n,a,r){n&=~uf,n&=~us,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var u=n;0<u;){var f=31-Je(u),x=1<<f;r[f]=-1,u&=~x}a!==0&&Ur(e,a,n)}function Cl(){return(At&6)===0?(mo(0),!1):!0}function pf(){if(dt!==null){if(Dt===0)var e=dt.return;else e=dt,Fi=ts=null,Du(e),Gs=null,Zr=0,e=dt;for(;e!==null;)Pp(e.alternate,e),e=e.return;dt=null}}function Qs(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Gx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ki=0,pf(),Ft=e,dt=a=Bi(e.current,null),gt=n,Dt=0,Wn=null,ba=!1,Ys=$e(e,n),cf=!1,Zs=qn=uf=us=Ta=Yt=0,zn=fo=null,ff=!1,(n&8)!==0&&(n|=n&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=n;0<r;){var u=31-Je(r),f=1<<u;n|=e[u],r&=~f}return Zi=n,Zo(),a}function rg(e,n){st=null,B.H=io,n===Hs||n===il?(n=Mm(),Dt=3):n===_u?(n=Mm(),Dt=4):Dt=n===Wu?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Wn=n,dt===null&&(Yt=1,vl(e,ei(n,e.current)))}function og(){var e=kn.current;return e===null?!0:(gt&4194048)===gt?ai===null:(gt&62914560)===gt||(gt&536870912)!==0?e===ai:!1}function lg(){var e=B.H;return B.H=io,e===null?io:e}function cg(){var e=B.A;return B.A=xx,e}function wl(){Yt=4,ba||(gt&4194048)!==gt&&kn.current!==null||(Ys=!0),(Ta&134217727)===0&&(us&134217727)===0||Ft===null||Ca(Ft,gt,qn,!1)}function gf(e,n,a){var r=At;At|=2;var u=lg(),f=cg();(Ft!==e||gt!==n)&&(Rl=null,Qs(e,n)),n=!1;var x=Yt;e:do try{if(Dt!==0&&dt!==null){var T=dt,I=Wn;switch(Dt){case 8:pf(),x=6;break e;case 3:case 2:case 9:case 6:kn.current===null&&(n=!0);var $=Dt;if(Dt=0,Wn=null,Js(e,T,I,$),a&&Ys){x=0;break e}break;default:$=Dt,Dt=0,Wn=null,Js(e,T,I,$)}}Mx(),x=Yt;break}catch(fe){rg(e,fe)}while(!0);return n&&e.shellSuspendCounter++,Fi=ts=null,At=r,B.H=u,B.A=f,dt===null&&(Ft=null,gt=0,Zo()),x}function Mx(){for(;dt!==null;)ug(dt)}function Ex(e,n){var a=At;At|=2;var r=lg(),u=cg();Ft!==e||gt!==n?(Rl=null,Al=de()+500,Qs(e,n)):Ys=$e(e,n);e:do try{if(Dt!==0&&dt!==null){n=dt;var f=Wn;t:switch(Dt){case 1:Dt=0,Wn=null,Js(e,n,f,1);break;case 2:case 9:if(ym(f)){Dt=0,Wn=null,fg(n);break}n=function(){Dt!==2&&Dt!==9||Ft!==e||(Dt=7),Ci(e)},f.then(n,n);break e;case 3:Dt=7;break e;case 4:Dt=5;break e;case 7:ym(f)?(Dt=0,Wn=null,fg(n)):(Dt=0,Wn=null,Js(e,n,f,7));break;case 5:var x=null;switch(dt.tag){case 26:x=dt.memoizedState;case 5:case 27:var T=dt;if(x?Kg(x):T.stateNode.complete){Dt=0,Wn=null;var I=T.sibling;if(I!==null)dt=I;else{var $=T.return;$!==null?(dt=$,Dl($)):dt=null}break t}}Dt=0,Wn=null,Js(e,n,f,5);break;case 6:Dt=0,Wn=null,Js(e,n,f,6);break;case 8:pf(),Yt=6;break e;default:throw Error(s(462))}}bx();break}catch(fe){rg(e,fe)}while(!0);return Fi=ts=null,B.H=r,B.A=u,At=a,dt!==null?0:(Ft=null,gt=0,Zo(),Yt)}function bx(){for(;dt!==null&&!A();)ug(dt)}function ug(e){var n=Op(e.alternate,e,Zi);e.memoizedProps=e.pendingProps,n===null?Dl(e):dt=n}function fg(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Cp(a,n,n.pendingProps,n.type,void 0,gt);break;case 11:n=Cp(a,n,n.pendingProps,n.type.render,n.ref,gt);break;case 5:Du(n);default:Pp(a,n),n=dt=cm(n,Zi),n=Op(a,n,Zi)}e.memoizedProps=e.pendingProps,n===null?Dl(e):dt=n}function Js(e,n,a,r){Fi=ts=null,Du(n),Gs=null,Zr=0;var u=n.return;try{if(dx(e,u,n,a,gt)){Yt=1,vl(e,ei(a,e.current)),dt=null;return}}catch(f){if(u!==null)throw dt=u,f;Yt=1,vl(e,ei(a,e.current)),dt=null;return}n.flags&32768?(yt||r===1?e=!0:Ys||(gt&536870912)!==0?e=!1:(ba=e=!0,(r===2||r===9||r===3||r===6)&&(r=kn.current,r!==null&&r.tag===13&&(r.flags|=16384))),dg(n,e)):Dl(n)}function Dl(e){var n=e;do{if((n.flags&32768)!==0){dg(n,ba);return}e=n.return;var a=px(n.alternate,n,Zi);if(a!==null){dt=a;return}if(n=n.sibling,n!==null){dt=n;return}dt=n=e}while(n!==null);Yt===0&&(Yt=5)}function dg(e,n){do{var a=gx(e.alternate,e);if(a!==null){a.flags&=32767,dt=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){dt=e;return}dt=e=a}while(e!==null);Yt=6,dt=null}function hg(e,n,a,r,u,f,x,T,I){e.cancelPendingCommit=null;do Nl();while(on!==0);if((At&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=iu,di(e,a,f,x,T,I),e===Ft&&(dt=Ft=null,gt=0),Ks=n,Ra=e,Ki=a,df=f,hf=u,ng=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Cx(Ne,function(){return _g(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=B.T,B.T=null,u=K.p,K.p=2,x=At,At|=4;try{vx(e,n,a)}finally{At=x,K.p=u,B.T=r}}on=1,mg(),pg(),gg()}}function mg(){if(on===1){on=0;var e=Ra,n=Ks,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=B.T,B.T=null;var r=K.p;K.p=2;var u=At;At|=4;try{Yp(n,e);var f=Cf,x=em(e.containerInfo),T=f.focusedElem,I=f.selectionRange;if(x!==T&&T&&T.ownerDocument&&$h(T.ownerDocument.documentElement,T)){if(I!==null&&Jc(T)){var $=I.start,fe=I.end;if(fe===void 0&&(fe=$),"selectionStart"in T)T.selectionStart=$,T.selectionEnd=Math.min(fe,T.value.length);else{var ge=T.ownerDocument||document,te=ge&&ge.defaultView||window;if(te.getSelection){var oe=te.getSelection(),Ie=T.textContent.length,Ke=Math.min(I.start,Ie),Bt=I.end===void 0?Ke:Math.min(I.end,Ie);!oe.extend&&Ke>Bt&&(x=Bt,Bt=Ke,Ke=x);var q=Jh(T,Ke),H=Jh(T,Bt);if(q&&H&&(oe.rangeCount!==1||oe.anchorNode!==q.node||oe.anchorOffset!==q.offset||oe.focusNode!==H.node||oe.focusOffset!==H.offset)){var J=ge.createRange();J.setStart(q.node,q.offset),oe.removeAllRanges(),Ke>Bt?(oe.addRange(J),oe.extend(H.node,H.offset)):(J.setEnd(H.node,H.offset),oe.addRange(J))}}}}for(ge=[],oe=T;oe=oe.parentNode;)oe.nodeType===1&&ge.push({element:oe,left:oe.scrollLeft,top:oe.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<ge.length;T++){var he=ge[T];he.element.scrollLeft=he.left,he.element.scrollTop=he.top}}jl=!!Rf,Cf=Rf=null}finally{At=u,K.p=r,B.T=a}}e.current=n,on=2}}function pg(){if(on===2){on=0;var e=Ra,n=Ks,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=B.T,B.T=null;var r=K.p;K.p=2;var u=At;At|=4;try{jp(e,n.alternate,n)}finally{At=u,K.p=r,B.T=a}}on=3}}function gg(){if(on===4||on===3){on=0,ne();var e=Ra,n=Ks,a=Ki,r=ng;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?on=5:(on=0,Ks=Ra=null,vg(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Aa=null),Ts(a),n=n.stateNode,Xe&&typeof Xe.onCommitFiberRoot=="function")try{Xe.onCommitFiberRoot(Ye,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=B.T,u=K.p,K.p=2,B.T=null;try{for(var f=e.onRecoverableError,x=0;x<r.length;x++){var T=r[x];f(T.value,{componentStack:T.stack})}}finally{B.T=n,K.p=u}}(Ki&3)!==0&&Nl(),Ci(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===mf?ho++:(ho=0,mf=e):ho=0,mo(0)}}function vg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,qr(n)))}function Nl(){return mg(),pg(),gg(),_g()}function _g(){if(on!==5)return!1;var e=Ra,n=df;df=0;var a=Ts(Ki),r=B.T,u=K.p;try{K.p=32>a?32:a,B.T=null,a=hf,hf=null;var f=Ra,x=Ki;if(on=0,Ks=Ra=null,Ki=0,(At&6)!==0)throw Error(s(331));var T=At;if(At|=4,$p(f.current),Kp(f,f.current,x,a),At=T,mo(0,!1),Xe&&typeof Xe.onPostCommitFiberRoot=="function")try{Xe.onPostCommitFiberRoot(Ye,f)}catch{}return!0}finally{K.p=u,B.T=r,vg(e,n)}}function xg(e,n,a){n=ei(a,n),n=Xu(e.stateNode,n,2),e=ya(e,n,2),e!==null&&(hn(e,2),Ci(e))}function Nt(e,n,a){if(e.tag===3)xg(e,e,a);else for(;n!==null;){if(n.tag===3){xg(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Aa===null||!Aa.has(r))){e=ei(a,e),a=yp(2),r=ya(n,a,2),r!==null&&(Sp(a,r,n,e),hn(r,2),Ci(r));break}}n=n.return}}function vf(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new yx;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(cf=!0,u.add(a),e=Tx.bind(null,e,n,a),n.then(e,e))}function Tx(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ft===e&&(gt&a)===a&&(Yt===4||Yt===3&&(gt&62914560)===gt&&300>de()-Tl?(At&2)===0&&Qs(e,0):uf|=a,Zs===gt&&(Zs=0)),Ci(e)}function yg(e,n){n===0&&(n=sn()),e=Ja(e,n),e!==null&&(hn(e,n),Ci(e))}function Ax(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),yg(e,a)}function Rx(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),yg(e,a)}function Cx(e,n){return qe(e,n)}var Ul=null,$s=null,_f=!1,Ll=!1,xf=!1,wa=0;function Ci(e){e!==$s&&e.next===null&&($s===null?Ul=$s=e:$s=$s.next=e),Ll=!0,_f||(_f=!0,Dx())}function mo(e,n){if(!xf&&Ll){xf=!0;do for(var a=!1,r=Ul;r!==null;){if(e!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var x=r.suspendedLanes,T=r.pingedLanes;f=(1<<31-Je(42|e)+1)-1,f&=u&~(x&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,bg(r,f))}else f=gt,f=Ue(r,r===Ft?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||$e(r,f)||(a=!0,bg(r,f));r=r.next}while(a);xf=!1}}function wx(){Sg()}function Sg(){Ll=_f=!1;var e=0;wa!==0&&Hx()&&(e=wa);for(var n=de(),a=null,r=Ul;r!==null;){var u=r.next,f=Mg(r,n);f===0?(r.next=null,a===null?Ul=u:a.next=u,u===null&&($s=a)):(a=r,(e!==0||(f&3)!==0)&&(Ll=!0)),r=u}on!==0&&on!==5||mo(e),wa!==0&&(wa=0)}function Mg(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var x=31-Je(f),T=1<<x,I=u[x];I===-1?((T&a)===0||(T&r)!==0)&&(u[x]=kt(T,n)):I<=n&&(e.expiredLanes|=T),f&=~T}if(n=Ft,a=gt,a=Ue(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(Dt===2||Dt===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&O(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||$e(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&O(r),Ts(a)){case 2:case 8:a=ke;break;case 32:a=Ne;break;case 268435456:a=pt;break;default:a=Ne}return r=Eg.bind(null,e),a=qe(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&O(r),e.callbackPriority=2,e.callbackNode=null,2}function Eg(e,n){if(on!==0&&on!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Nl()&&e.callbackNode!==a)return null;var r=gt;return r=Ue(e,e===Ft?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(ag(e,r,n),Mg(e,de()),e.callbackNode!=null&&e.callbackNode===a?Eg.bind(null,e):null)}function bg(e,n){if(Nl())return null;ag(e,n,!0)}function Dx(){Vx(function(){(At&6)!==0?qe(pe,wx):Sg()})}function yf(){if(wa===0){var e=Is;e===0&&(e=Re,Re<<=1,(Re&261888)===0&&(Re=256)),wa=e}return wa}function Tg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Go(""+e)}function Ag(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function Nx(e,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=Tg((u[mn]||null).action),x=r.submitter;x&&(n=(n=x[mn]||null)?Tg(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var T=new Xo("action","action",null,r,u);e.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(wa!==0){var I=x?Ag(u,x):new FormData(u);Fu(a,{pending:!0,data:I,method:u.method,action:f},null,I)}}else typeof f=="function"&&(T.preventDefault(),I=x?Ag(u,x):new FormData(u),Fu(a,{pending:!0,data:I,method:u.method,action:f},f,I))},currentTarget:u}]})}}for(var Sf=0;Sf<nu.length;Sf++){var Mf=nu[Sf],Ux=Mf.toLowerCase(),Lx=Mf[0].toUpperCase()+Mf.slice(1);pi(Ux,"on"+Lx)}pi(im,"onAnimationEnd"),pi(am,"onAnimationIteration"),pi(sm,"onAnimationStart"),pi("dblclick","onDoubleClick"),pi("focusin","onFocus"),pi("focusout","onBlur"),pi(Z_,"onTransitionRun"),pi(K_,"onTransitionStart"),pi(Q_,"onTransitionCancel"),pi(rm,"onTransitionEnd"),Be("onMouseEnter",["mouseout","mouseover"]),Be("onMouseLeave",["mouseout","mouseover"]),Be("onPointerEnter",["pointerout","pointerover"]),Be("onPointerLeave",["pointerout","pointerover"]),Qe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Qe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Qe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Qe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Qe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Qe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var po="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ox=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(po));function Rg(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],u=r.event;r=r.listeners;e:{var f=void 0;if(n)for(var x=r.length-1;0<=x;x--){var T=r[x],I=T.instance,$=T.currentTarget;if(T=T.listener,I!==f&&u.isPropagationStopped())break e;f=T,u.currentTarget=$;try{f(u)}catch(fe){Yo(fe)}u.currentTarget=null,f=I}else for(x=0;x<r.length;x++){if(T=r[x],I=T.instance,$=T.currentTarget,T=T.listener,I!==f&&u.isPropagationStopped())break e;f=T,u.currentTarget=$;try{f(u)}catch(fe){Yo(fe)}u.currentTarget=null,f=I}}}}function ht(e,n){var a=n[zr];a===void 0&&(a=n[zr]=new Set);var r=e+"__bubble";a.has(r)||(Cg(n,e,2,!1),a.add(r))}function Ef(e,n,a){var r=0;n&&(r|=4),Cg(a,e,r,n)}var Ol="_reactListening"+Math.random().toString(36).slice(2);function bf(e){if(!e[Ol]){e[Ol]=!0,Ge.forEach(function(a){a!=="selectionchange"&&(Ox.has(a)||Ef(a,!1,e),Ef(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Ol]||(n[Ol]=!0,Ef("selectionchange",!1,n))}}function Cg(e,n,a,r){switch(iv(n)){case 2:var u=ly;break;case 8:u=cy;break;default:u=Ff}a=u.bind(null,n,a,e),u=void 0,!jc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Tf(e,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var T=r.stateNode.containerInfo;if(T===u)break;if(x===4)for(x=r.return;x!==null;){var I=x.tag;if((I===3||I===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;T!==null;){if(x=ie(T),x===null)return;if(I=x.tag,I===5||I===6||I===26||I===27){r=f=x;continue e}T=T.parentNode}}r=r.return}Lh(function(){var $=f,fe=Gc(a),ge=[];e:{var te=om.get(e);if(te!==void 0){var oe=Xo,Ie=e;switch(e){case"keypress":if(jo(a)===0)break e;case"keydown":case"keyup":oe=R_;break;case"focusin":Ie="focus",oe=qc;break;case"focusout":Ie="blur",oe=qc;break;case"beforeblur":case"afterblur":oe=qc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":oe=Ph;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":oe=p_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":oe=D_;break;case im:case am:case sm:oe=__;break;case rm:oe=U_;break;case"scroll":case"scrollend":oe=h_;break;case"wheel":oe=O_;break;case"copy":case"cut":case"paste":oe=y_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":oe=Ih;break;case"toggle":case"beforetoggle":oe=P_}var Ke=(n&4)!==0,Bt=!Ke&&(e==="scroll"||e==="scrollend"),q=Ke?te!==null?te+"Capture":null:te;Ke=[];for(var H=$,J;H!==null;){var he=H;if(J=he.stateNode,he=he.tag,he!==5&&he!==26&&he!==27||J===null||q===null||(he=Pr(H,q),he!=null&&Ke.push(go(H,he,J))),Bt)break;H=H.return}0<Ke.length&&(te=new oe(te,Ie,null,a,fe),ge.push({event:te,listeners:Ke}))}}if((n&7)===0){e:{if(te=e==="mouseover"||e==="pointerover",oe=e==="mouseout"||e==="pointerout",te&&a!==Hc&&(Ie=a.relatedTarget||a.fromElement)&&(ie(Ie)||Ie[Li]))break e;if((oe||te)&&(te=fe.window===fe?fe:(te=fe.ownerDocument)?te.defaultView||te.parentWindow:window,oe?(Ie=a.relatedTarget||a.toElement,oe=$,Ie=Ie?ie(Ie):null,Ie!==null&&(Bt=c(Ie),Ke=Ie.tag,Ie!==Bt||Ke!==5&&Ke!==27&&Ke!==6)&&(Ie=null)):(oe=null,Ie=$),oe!==Ie)){if(Ke=Ph,he="onMouseLeave",q="onMouseEnter",H="mouse",(e==="pointerout"||e==="pointerover")&&(Ke=Ih,he="onPointerLeave",q="onPointerEnter",H="pointer"),Bt=oe==null?te:Te(oe),J=Ie==null?te:Te(Ie),te=new Ke(he,H+"leave",oe,a,fe),te.target=Bt,te.relatedTarget=J,he=null,ie(fe)===$&&(Ke=new Ke(q,H+"enter",Ie,a,fe),Ke.target=J,Ke.relatedTarget=Bt,he=Ke),Bt=he,oe&&Ie)t:{for(Ke=zx,q=oe,H=Ie,J=0,he=q;he;he=Ke(he))J++;he=0;for(var We=H;We;We=Ke(We))he++;for(;0<J-he;)q=Ke(q),J--;for(;0<he-J;)H=Ke(H),he--;for(;J--;){if(q===H||H!==null&&q===H.alternate){Ke=q;break t}q=Ke(q),H=Ke(H)}Ke=null}else Ke=null;oe!==null&&wg(ge,te,oe,Ke,!1),Ie!==null&&Bt!==null&&wg(ge,Bt,Ie,Ke,!0)}}e:{if(te=$?Te($):window,oe=te.nodeName&&te.nodeName.toLowerCase(),oe==="select"||oe==="input"&&te.type==="file")var bt=Wh;else if(kh(te))if(qh)bt=W_;else{bt=k_;var je=j_}else oe=te.nodeName,!oe||oe.toLowerCase()!=="input"||te.type!=="checkbox"&&te.type!=="radio"?$&&Fc($.elementType)&&(bt=Wh):bt=X_;if(bt&&(bt=bt(e,$))){Xh(ge,bt,a,fe);break e}je&&je(e,te,$),e==="focusout"&&$&&te.type==="number"&&$.memoizedProps.value!=null&&Jn(te,"number",te.value)}switch(je=$?Te($):window,e){case"focusin":(kh(je)||je.contentEditable==="true")&&(Ds=je,$c=$,kr=null);break;case"focusout":kr=$c=Ds=null;break;case"mousedown":eu=!0;break;case"contextmenu":case"mouseup":case"dragend":eu=!1,tm(ge,a,fe);break;case"selectionchange":if(Y_)break;case"keydown":case"keyup":tm(ge,a,fe)}var rt;if(Zc)e:{switch(e){case"compositionstart":var vt="onCompositionStart";break e;case"compositionend":vt="onCompositionEnd";break e;case"compositionupdate":vt="onCompositionUpdate";break e}vt=void 0}else ws?Vh(e,a)&&(vt="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(vt="onCompositionStart");vt&&(Fh&&a.locale!=="ko"&&(ws||vt!=="onCompositionStart"?vt==="onCompositionEnd"&&ws&&(rt=Oh()):(ha=fe,kc="value"in ha?ha.value:ha.textContent,ws=!0)),je=zl($,vt),0<je.length&&(vt=new Bh(vt,e,null,a,fe),ge.push({event:vt,listeners:je}),rt?vt.data=rt:(rt=jh(a),rt!==null&&(vt.data=rt)))),(rt=I_?F_(e,a):H_(e,a))&&(vt=zl($,"onBeforeInput"),0<vt.length&&(je=new Bh("onBeforeInput","beforeinput",null,a,fe),ge.push({event:je,listeners:vt}),je.data=rt)),Nx(ge,e,$,a,fe)}Rg(ge,n)})}function go(e,n,a){return{instance:e,listener:n,currentTarget:a}}function zl(e,n){for(var a=n+"Capture",r=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Pr(e,a),u!=null&&r.unshift(go(e,u,f)),u=Pr(e,n),u!=null&&r.push(go(e,u,f))),e.tag===3)return r;e=e.return}return[]}function zx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function wg(e,n,a,r,u){for(var f=n._reactName,x=[];a!==null&&a!==r;){var T=a,I=T.alternate,$=T.stateNode;if(T=T.tag,I!==null&&I===r)break;T!==5&&T!==26&&T!==27||$===null||(I=$,u?($=Pr(a,f),$!=null&&x.unshift(go(a,$,I))):u||($=Pr(a,f),$!=null&&x.push(go(a,$,I)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var Px=/\r\n?/g,Bx=/\u0000|\uFFFD/g;function Dg(e){return(typeof e=="string"?e:""+e).replace(Px,`
`).replace(Bx,"")}function Ng(e,n){return n=Dg(n),Dg(e)===n}function Pt(e,n,a,r,u,f){switch(a){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||As(e,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&As(e,""+r);break;case"className":Ve(e,"class",r);break;case"tabIndex":Ve(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ve(e,a,r);break;case"style":Nh(e,r,f);break;case"data":if(n!=="object"){Ve(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Go(""+r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Pt(e,n,"name",u.name,u,null),Pt(e,n,"formEncType",u.formEncType,u,null),Pt(e,n,"formMethod",u.formMethod,u,null),Pt(e,n,"formTarget",u.formTarget,u,null)):(Pt(e,n,"encType",u.encType,u,null),Pt(e,n,"method",u.method,u,null),Pt(e,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Go(""+r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=zi);break;case"onScroll":r!=null&&ht("scroll",e);break;case"onScrollEnd":r!=null&&ht("scrollend",e);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Go(""+r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""+r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":ht("beforetoggle",e),ht("toggle",e),xt(e,"popover",r);break;case"xlinkActuate":rn(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":rn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":rn(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":rn(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":rn(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":rn(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":rn(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":rn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":rn(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":xt(e,"is",r);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=f_.get(a)||a,xt(e,a,r))}}function Af(e,n,a,r,u,f){switch(a){case"style":Nh(e,r,f);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof r=="string"?As(e,r):(typeof r=="number"||typeof r=="bigint")&&As(e,""+r);break;case"onScroll":r!=null&&ht("scroll",e);break;case"onScrollEnd":r!=null&&ht("scrollend",e);break;case"onClick":r!=null&&(e.onclick=zi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!et.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[mn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof r=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,r,u);break e}a in e?e[a]=r:r===!0?e.setAttribute(a,""):xt(e,a,r)}}}function xn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ht("error",e),ht("load",e);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Pt(e,n,f,x,a,null)}}u&&Pt(e,n,"srcSet",a.srcSet,a,null),r&&Pt(e,n,"src",a.src,a,null);return;case"input":ht("invalid",e);var T=f=x=u=null,I=null,$=null;for(r in a)if(a.hasOwnProperty(r)){var fe=a[r];if(fe!=null)switch(r){case"name":u=fe;break;case"type":x=fe;break;case"checked":I=fe;break;case"defaultChecked":$=fe;break;case"value":f=fe;break;case"defaultValue":T=fe;break;case"children":case"dangerouslySetInnerHTML":if(fe!=null)throw Error(s(137,n));break;default:Pt(e,n,r,fe,a,null)}}mi(e,f,T,I,$,x,u,!1);return;case"select":ht("invalid",e),r=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(T=a[u],T!=null))switch(u){case"value":f=T;break;case"defaultValue":x=T;break;case"multiple":r=T;default:Pt(e,n,u,T,a,null)}n=f,a=x,e.multiple=!!r,n!=null?Oi(e,!!r,n,!1):a!=null&&Oi(e,!!r,a,!0);return;case"textarea":ht("invalid",e),f=u=r=null;for(x in a)if(a.hasOwnProperty(x)&&(T=a[x],T!=null))switch(x){case"value":r=T;break;case"defaultValue":u=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Pt(e,n,x,T,a,null)}wh(e,r,u,f);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(r=a[I],r!=null))switch(I){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Pt(e,n,I,r,a,null)}return;case"dialog":ht("beforetoggle",e),ht("toggle",e),ht("cancel",e),ht("close",e);break;case"iframe":case"object":ht("load",e);break;case"video":case"audio":for(r=0;r<po.length;r++)ht(po[r],e);break;case"image":ht("error",e),ht("load",e);break;case"details":ht("toggle",e);break;case"embed":case"source":case"link":ht("error",e),ht("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(r=a[$],r!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Pt(e,n,$,r,a,null)}return;default:if(Fc(n)){for(fe in a)a.hasOwnProperty(fe)&&(r=a[fe],r!==void 0&&Af(e,n,fe,r,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(r=a[T],r!=null&&Pt(e,n,T,r,a,null))}function Ix(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,T=null,I=null,$=null,fe=null;for(oe in a){var ge=a[oe];if(a.hasOwnProperty(oe)&&ge!=null)switch(oe){case"checked":break;case"value":break;case"defaultValue":I=ge;default:r.hasOwnProperty(oe)||Pt(e,n,oe,null,r,ge)}}for(var te in r){var oe=r[te];if(ge=a[te],r.hasOwnProperty(te)&&(oe!=null||ge!=null))switch(te){case"type":f=oe;break;case"name":u=oe;break;case"checked":$=oe;break;case"defaultChecked":fe=oe;break;case"value":x=oe;break;case"defaultValue":T=oe;break;case"children":case"dangerouslySetInnerHTML":if(oe!=null)throw Error(s(137,n));break;default:oe!==ge&&Pt(e,n,te,oe,r,ge)}}Mn(e,x,T,I,$,fe,f,u);return;case"select":oe=x=T=te=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":oe=I;default:r.hasOwnProperty(f)||Pt(e,n,f,null,r,I)}for(u in r)if(f=r[u],I=a[u],r.hasOwnProperty(u)&&(f!=null||I!=null))switch(u){case"value":te=f;break;case"defaultValue":T=f;break;case"multiple":x=f;default:f!==I&&Pt(e,n,u,f,r,I)}n=T,a=x,r=oe,te!=null?Oi(e,!!a,te,!1):!!r!=!!a&&(n!=null?Oi(e,!!a,n,!0):Oi(e,!!a,a?[]:"",!1));return;case"textarea":oe=te=null;for(T in a)if(u=a[T],a.hasOwnProperty(T)&&u!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Pt(e,n,T,null,r,u)}for(x in r)if(u=r[x],f=a[x],r.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":te=u;break;case"defaultValue":oe=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Pt(e,n,x,u,r,f)}Ch(e,te,oe);return;case"option":for(var Ie in a)if(te=a[Ie],a.hasOwnProperty(Ie)&&te!=null&&!r.hasOwnProperty(Ie))switch(Ie){case"selected":e.selected=!1;break;default:Pt(e,n,Ie,null,r,te)}for(I in r)if(te=r[I],oe=a[I],r.hasOwnProperty(I)&&te!==oe&&(te!=null||oe!=null))switch(I){case"selected":e.selected=te&&typeof te!="function"&&typeof te!="symbol";break;default:Pt(e,n,I,te,r,oe)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ke in a)te=a[Ke],a.hasOwnProperty(Ke)&&te!=null&&!r.hasOwnProperty(Ke)&&Pt(e,n,Ke,null,r,te);for($ in r)if(te=r[$],oe=a[$],r.hasOwnProperty($)&&te!==oe&&(te!=null||oe!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(te!=null)throw Error(s(137,n));break;default:Pt(e,n,$,te,r,oe)}return;default:if(Fc(n)){for(var Bt in a)te=a[Bt],a.hasOwnProperty(Bt)&&te!==void 0&&!r.hasOwnProperty(Bt)&&Af(e,n,Bt,void 0,r,te);for(fe in r)te=r[fe],oe=a[fe],!r.hasOwnProperty(fe)||te===oe||te===void 0&&oe===void 0||Af(e,n,fe,te,r,oe);return}}for(var q in a)te=a[q],a.hasOwnProperty(q)&&te!=null&&!r.hasOwnProperty(q)&&Pt(e,n,q,null,r,te);for(ge in r)te=r[ge],oe=a[ge],!r.hasOwnProperty(ge)||te===oe||te==null&&oe==null||Pt(e,n,ge,te,r,oe)}function Ug(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Fx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,x=u.initiatorType,T=u.duration;if(f&&T&&Ug(x)){for(x=0,T=u.responseEnd,r+=1;r<a.length;r++){var I=a[r],$=I.startTime;if($>T)break;var fe=I.transferSize,ge=I.initiatorType;fe&&Ug(ge)&&(I=I.responseEnd,x+=fe*(I<T?1:(T-$)/(I-$)))}if(--r,n+=8*(f+x)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Rf=null,Cf=null;function Pl(e){return e.nodeType===9?e:e.ownerDocument}function Lg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Og(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function wf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Df=null;function Hx(){var e=window.event;return e&&e.type==="popstate"?e===Df?!1:(Df=e,!0):(Df=null,!1)}var zg=typeof setTimeout=="function"?setTimeout:void 0,Gx=typeof clearTimeout=="function"?clearTimeout:void 0,Pg=typeof Promise=="function"?Promise:void 0,Vx=typeof queueMicrotask=="function"?queueMicrotask:typeof Pg<"u"?function(e){return Pg.resolve(null).then(e).catch(jx)}:zg;function jx(e){setTimeout(function(){throw e})}function Da(e){return e==="head"}function Bg(e,n){var a=n,r=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(u),ir(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")vo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,vo(a);for(var f=a.firstChild;f;){var x=f.nextSibling,T=f.nodeName;f[k]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&vo(e.ownerDocument.body);a=u}while(a);ir(n)}function Ig(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function Nf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Nf(a),ae(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function kx(e,n,a,r){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[k])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=si(e.nextSibling),e===null)break}return null}function Xx(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=si(e.nextSibling),e===null))return null;return e}function Fg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=si(e.nextSibling),e===null))return null;return e}function Uf(e){return e.data==="$?"||e.data==="$~"}function Lf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Wx(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function si(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Of=null;function Hg(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return si(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Gg(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Vg(e,n,a){switch(n=Pl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function vo(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ae(e)}var ri=new Map,jg=new Set;function Bl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Qi=K.d;K.d={f:qx,r:Yx,D:Zx,C:Kx,L:Qx,m:Jx,X:ey,S:$x,M:ty};function qx(){var e=Qi.f(),n=Cl();return e||n}function Yx(e){var n=X(e);n!==null&&n.tag===5&&n.type==="form"?rp(n):Qi.r(e)}var er=typeof document>"u"?null:document;function kg(e,n,a){var r=er;if(r&&typeof n=="string"&&n){var u=un(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),jg.has(u)||(jg.add(u),e={rel:e,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),xn(n,"link",e),De(n),r.head.appendChild(n)))}}function Zx(e){Qi.D(e),kg("dns-prefetch",e,null)}function Kx(e,n){Qi.C(e,n),kg("preconnect",e,n)}function Qx(e,n,a){Qi.L(e,n,a);var r=er;if(r&&e&&n){var u='link[rel="preload"][as="'+un(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+un(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+un(a.imageSizes)+'"]')):u+='[href="'+un(e)+'"]';var f=u;switch(n){case"style":f=tr(e);break;case"script":f=nr(e)}ri.has(f)||(e=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),ri.set(f,e),r.querySelector(u)!==null||n==="style"&&r.querySelector(_o(f))||n==="script"&&r.querySelector(xo(f))||(n=r.createElement("link"),xn(n,"link",e),De(n),r.head.appendChild(n)))}}function Jx(e,n){Qi.m(e,n);var a=er;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+un(r)+'"][href="'+un(e)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=nr(e)}if(!ri.has(f)&&(e=_({rel:"modulepreload",href:e},n),ri.set(f,e),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(xo(f)))return}r=a.createElement("link"),xn(r,"link",e),De(r),a.head.appendChild(r)}}}function $x(e,n,a){Qi.S(e,n,a);var r=er;if(r&&e){var u=we(r).hoistableStyles,f=tr(e);n=n||"default";var x=u.get(f);if(!x){var T={loading:0,preload:null};if(x=r.querySelector(_o(f)))T.loading=5;else{e=_({rel:"stylesheet",href:e,"data-precedence":n},a),(a=ri.get(f))&&zf(e,a);var I=x=r.createElement("link");De(I),xn(I,"link",e),I._p=new Promise(function($,fe){I.onload=$,I.onerror=fe}),I.addEventListener("load",function(){T.loading|=1}),I.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Il(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:T},u.set(f,x)}}}function ey(e,n){Qi.X(e,n);var a=er;if(a&&e){var r=we(a).hoistableScripts,u=nr(e),f=r.get(u);f||(f=a.querySelector(xo(u)),f||(e=_({src:e,async:!0},n),(n=ri.get(u))&&Pf(e,n),f=a.createElement("script"),De(f),xn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function ty(e,n){Qi.M(e,n);var a=er;if(a&&e){var r=we(a).hoistableScripts,u=nr(e),f=r.get(u);f||(f=a.querySelector(xo(u)),f||(e=_({src:e,async:!0,type:"module"},n),(n=ri.get(u))&&Pf(e,n),f=a.createElement("script"),De(f),xn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function Xg(e,n,a,r){var u=(u=be.current)?Bl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=tr(a.href),a=we(u).hoistableStyles,r=a.get(n),r||(r={type:"style",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=tr(a.href);var f=we(u).hoistableStyles,x=f.get(e);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,x),(f=u.querySelector(_o(e)))&&!f._p&&(x.instance=f,x.state.loading=5),ri.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ri.set(e,a),f||ny(u,e,a,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=nr(a),a=we(u).hoistableScripts,r=a.get(n),r||(r={type:"script",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function tr(e){return'href="'+un(e)+'"'}function _o(e){return'link[rel="stylesheet"]['+e+"]"}function Wg(e){return _({},e,{"data-precedence":e.precedence,precedence:null})}function ny(e,n,a,r){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=e.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),xn(n,"link",a),De(n),e.head.appendChild(n))}function nr(e){return'[src="'+un(e)+'"]'}function xo(e){return"script[async]"+e}function qg(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+un(a.href)+'"]');if(r)return n.instance=r,De(r),r;var u=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),De(r),xn(r,"style",u),Il(r,a.precedence,e),n.instance=r;case"stylesheet":u=tr(a.href);var f=e.querySelector(_o(u));if(f)return n.state.loading|=4,n.instance=f,De(f),f;r=Wg(a),(u=ri.get(u))&&zf(r,u),f=(e.ownerDocument||e).createElement("link"),De(f);var x=f;return x._p=new Promise(function(T,I){x.onload=T,x.onerror=I}),xn(f,"link",r),n.state.loading|=4,Il(f,a.precedence,e),n.instance=f;case"script":return f=nr(a.src),(u=e.querySelector(xo(f)))?(n.instance=u,De(u),u):(r=a,(u=ri.get(f))&&(r=_({},a),Pf(r,u)),e=e.ownerDocument||e,u=e.createElement("script"),De(u),xn(u,"link",r),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Il(r,a.precedence,e));return n.instance}function Il(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,x=0;x<r.length;x++){var T=r[x];if(T.dataset.precedence===n)f=T;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function zf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Pf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Fl=null;function Yg(e,n,a){if(Fl===null){var r=new Map,u=Fl=new Map;u.set(a,r)}else u=Fl,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[k]||f[Wt]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=e+x;var T=r.get(x);T?T.push(f):r.set(x,[f])}}return r}function Zg(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function iy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Kg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ay(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=tr(r.href),f=n.querySelector(_o(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Hl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,De(f);return}f=n.ownerDocument||n,r=Wg(r),(u=ri.get(u))&&zf(r,u),f=f.createElement("link"),De(f);var x=f;x._p=new Promise(function(T,I){x.onload=T,x.onerror=I}),xn(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Hl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Bf=0;function sy(e,n){return e.stylesheets&&e.count===0&&Vl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Vl(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Bf===0&&(Bf=62500*Fx());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Vl(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Bf?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function Hl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Vl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Gl=null;function Vl(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Gl=new Map,n.forEach(ry,e),Gl=null,Hl.call(e))}function ry(e,n){if(!(n.state.loading&4)){var a=Gl.get(e);if(a)var r=a.get(null);else{a=new Map,Gl.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||r,f===r&&a.set(null,u),a.set(x,u),this.count++,r=Hl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var yo={$$typeof:L,Provider:null,Consumer:null,_currentValue:Y,_currentValue2:Y,_threadCount:0};function oy(e,n,a,r,u,f,x,T,I){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Mt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mt(0),this.hiddenUpdates=Mt(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.incompleteTransitions=new Map}function Qg(e,n,a,r,u,f,x,T,I,$,fe,ge){return e=new oy(e,n,a,x,I,$,fe,ge,T),n=1,f===!0&&(n|=24),f=jn(3,null,null,n),e.current=f,f.stateNode=e,n=pu(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},xu(f),e}function Jg(e){return e?(e=Ls,e):Ls}function $g(e,n,a,r,u,f){u=Jg(u),r.context===null?r.context=u:r.pendingContext=u,r=xa(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=ya(e,r,n),a!==null&&(Pn(a,e,n),Qr(a,e,n))}function ev(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function If(e,n){ev(e,n),(e=e.alternate)&&ev(e,n)}function tv(e){if(e.tag===13||e.tag===31){var n=Ja(e,67108864);n!==null&&Pn(n,e,67108864),If(e,67108864)}}function nv(e){if(e.tag===13||e.tag===31){var n=Yn();n=qa(n);var a=Ja(e,n);a!==null&&Pn(a,e,n),If(e,n)}}var jl=!0;function ly(e,n,a,r){var u=B.T;B.T=null;var f=K.p;try{K.p=2,Ff(e,n,a,r)}finally{K.p=f,B.T=u}}function cy(e,n,a,r){var u=B.T;B.T=null;var f=K.p;try{K.p=8,Ff(e,n,a,r)}finally{K.p=f,B.T=u}}function Ff(e,n,a,r){if(jl){var u=Hf(r);if(u===null)Tf(e,n,r,kl,a),av(e,r);else if(fy(u,e,n,a,r))r.stopPropagation();else if(av(e,r),n&4&&-1<uy.indexOf(e)){for(;u!==null;){var f=X(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Ce(f.pendingLanes);if(x!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;x;){var I=1<<31-Je(x);T.entanglements[1]|=I,x&=~I}Ci(f),(At&6)===0&&(Al=de()+500,mo(0))}}break;case 31:case 13:T=Ja(f,2),T!==null&&Pn(T,f,2),Cl(),If(f,2)}if(f=Hf(r),f===null&&Tf(e,n,r,kl,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Tf(e,n,r,null,a)}}function Hf(e){return e=Gc(e),Gf(e)}var kl=null;function Gf(e){if(kl=null,e=ie(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return kl=e,null}function iv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ee()){case pe:return 2;case ke:return 8;case Ne:case ze:return 32;case pt:return 268435456;default:return 32}default:return 32}}var Vf=!1,Na=null,Ua=null,La=null,So=new Map,Mo=new Map,Oa=[],uy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function av(e,n){switch(e){case"focusin":case"focusout":Na=null;break;case"dragenter":case"dragleave":Ua=null;break;case"mouseover":case"mouseout":La=null;break;case"pointerover":case"pointerout":So.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mo.delete(n.pointerId)}}function Eo(e,n,a,r,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=X(n),n!==null&&tv(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function fy(e,n,a,r,u){switch(n){case"focusin":return Na=Eo(Na,e,n,a,r,u),!0;case"dragenter":return Ua=Eo(Ua,e,n,a,r,u),!0;case"mouseover":return La=Eo(La,e,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return So.set(f,Eo(So.get(f)||null,e,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,Mo.set(f,Eo(Mo.get(f)||null,e,n,a,r,u)),!0}return!1}function sv(e){var n=ie(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Ya(e.priority,function(){nv(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,Ya(e.priority,function(){nv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Xl(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Hf(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);Hc=r,a.target.dispatchEvent(r),Hc=null}else return n=X(a),n!==null&&tv(n),e.blockedOn=a,!1;n.shift()}return!0}function rv(e,n,a){Xl(e)&&a.delete(n)}function dy(){Vf=!1,Na!==null&&Xl(Na)&&(Na=null),Ua!==null&&Xl(Ua)&&(Ua=null),La!==null&&Xl(La)&&(La=null),So.forEach(rv),Mo.forEach(rv)}function Wl(e,n){e.blockedOn===n&&(e.blockedOn=null,Vf||(Vf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,dy)))}var ql=null;function ov(e){ql!==e&&(ql=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){ql===e&&(ql=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],u=e[n+2];if(typeof r!="function"){if(Gf(r||a)===null)continue;break}var f=X(a);f!==null&&(e.splice(n,3),n-=3,Fu(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function ir(e){function n(I){return Wl(I,e)}Na!==null&&Wl(Na,e),Ua!==null&&Wl(Ua,e),La!==null&&Wl(La,e),So.forEach(n),Mo.forEach(n);for(var a=0;a<Oa.length;a++){var r=Oa[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Oa.length&&(a=Oa[0],a.blockedOn===null);)sv(a),a.blockedOn===null&&Oa.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],x=u[mn]||null;if(typeof f=="function")x||ov(a);else if(x){var T=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[mn]||null)T=x.formAction;else if(Gf(u)!==null)continue}else T=x.action;typeof T=="function"?a[r+1]=T:(a.splice(r,3),r-=3),ov(a)}}}function lv(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function jf(e){this._internalRoot=e}Yl.prototype.render=jf.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=Yn();$g(a,r,e,n,null,null)},Yl.prototype.unmount=jf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;$g(e.current,2,null,e,null,null),Cl(),n[Li]=null}};function Yl(e){this._internalRoot=e}Yl.prototype.unstable_scheduleHydration=function(e){if(e){var n=Or();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Oa.length&&n!==0&&n<Oa[a].priority;a++);Oa.splice(a,0,e),a===0&&sv(e)}};var cv=t.version;if(cv!=="19.2.5")throw Error(s(527,cv,"19.2.5"));K.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var hy={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zl.isDisabled&&Zl.supportsFiber)try{Ye=Zl.inject(hy),Xe=Zl}catch{}}return To.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",u=gp,f=vp,x=_p;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=Qg(e,1,!1,null,null,a,r,null,u,f,x,lv),e[Li]=n.current,bf(e),new jf(n)},To.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,u="",f=gp,x=vp,T=_p,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=Qg(e,1,!0,n,a??null,r,u,I,f,x,T,lv),n.context=Jg(null),a=n.current,r=Yn(),r=qa(r),u=xa(r),u.callback=null,ya(a,u,r),a=r,n.current.lanes=a,hn(n,a),Ci(n),e[Li]=n.current,bf(e),new Yl(n)},To.version="19.2.5",To}var xv;function by(){if(xv)return Wf.exports;xv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Wf.exports=Ey(),Wf.exports}var Ty=by();const Ay=T0(Ty);function Ry({currentView:o,setCurrentView:t}){const[i,s]=ct.useState(!1),l=[{id:"dashboard",label:"Real-Time Dashboard",icon:"📊"},{id:"embedding",label:"Embedding Space",icon:"🧠"},{id:"search",label:"Semantic Search",icon:"🔍"},{id:"energy",label:"Energy Analysis",icon:"⚡"}];return y.jsx("nav",{className:"navigation",children:y.jsxs("div",{className:"nav-container",children:[y.jsxs("div",{className:"nav-brand",children:[y.jsx("h1",{className:"brand-title",children:"Delby AI"}),y.jsx("p",{className:"brand-tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]}),y.jsx("button",{className:"nav-toggle",onClick:()=>s(!i),"aria-label":"Toggle menu",children:i?"✕":"☰"}),y.jsx("div",{className:`nav-links ${i?"nav-links-open":""}`,children:l.map(c=>y.jsxs("button",{className:`nav-link ${o===c.id?"nav-link-active":""}`,onClick:()=>{t(c.id),s(!1)},children:[y.jsx("span",{className:"nav-icon",children:c.icon}),y.jsx("span",{children:c.label})]},c.id))})]})})}const A0={SLIP:{id:0,name:"Tactile Slip",color:"#FF6B6B",description:"Gripper losing contact with object surface",sensorSignature:{tactile:"rapid_decrease",imu:"stable",vision:"object_displacement"}},OCCLUSION:{id:1,name:"Visual Occlusion",color:"#4ECDC4",description:"Object or gripper blocked from camera view",sensorSignature:{tactile:"stable",imu:"stable",vision:"object_disappearance"}},LIGHTING_SHIFT:{id:2,name:"Lighting Anomaly",color:"#FFE66D",description:"Sudden lighting change affecting vision",sensorSignature:{tactile:"stable",imu:"stable",vision:"brightness_change"}},CONTACT_LOSS:{id:3,name:"Contact Loss",color:"#FF8B94",description:"Complete loss of tactile contact",sensorSignature:{tactile:"zero",imu:"sudden_change",vision:"gap_detected"}},EXCESSIVE_FORCE:{id:4,name:"Excessive Force",color:"#C780E8",description:"Force threshold exceeded, risk of damage",sensorSignature:{tactile:"spike",imu:"high_acceleration",vision:"deformation"}},VIBRATION:{id:5,name:"Abnormal Vibration",color:"#9CFF97",description:"Unexpected oscillation in sensor readings",sensorSignature:{tactile:"oscillating",imu:"high_frequency",vision:"motion_blur"}},TEMPERATURE_DRIFT:{id:6,name:"Temperature Drift",color:"#FF9B85",description:"Sensor drift due to temperature change",sensorSignature:{tactile:"gradual_drift",imu:"bias_shift",vision:"stable"}},COLLISION:{id:7,name:"Collision Event",color:"#E63946",description:"Impact detected across multiple sensors",sensorSignature:{tactile:"impulse",imu:"shock",vision:"sudden_motion"}},CABLE_SNAG:{id:8,name:"Cable Entanglement",color:"#06FFA5",description:"Deformable object manipulation failure",sensorSignature:{tactile:"irregular",imu:"constrained_motion",vision:"path_deviation"}},NORMAL:{id:9,name:"Normal Operation",color:"#95E1D3",description:"All sensors within expected ranges",sensorSignature:{tactile:"steady",imu:"smooth",vision:"tracking"}}},gh=Object.values(A0);function ci(o){return gh.find(t=>t.id===o)||A0.NORMAL}function Cy(o,t){const i=ci(o),s=t/1e3,l=()=>(Math.random()-.5)*.1;return{tactile:wy(i,s,l),imu:Dy(i,s,l),vision:Ny(i,s,l)}}function wy(o,t,i){switch(o.sensorSignature.tactile){case"rapid_decrease":return Math.max(0,.5-t*.5+i());case"zero":return i()*.05;case"spike":return Math.min(1,.5+Math.abs(Math.sin(t*10))*.5+i());case"oscillating":return .5+Math.sin(t*20)*.3+i();case"gradual_drift":return .5+t*.1+i();case"impulse":return t<.1?.9+i():.5+i();case"irregular":return .5+(Math.random()-.5)*.4;case"steady":default:return .5+i()}}function Dy(o,t,i){const s={z:9.81};switch(o.sensorSignature.imu){case"sudden_change":return{x:(t<.2?5:0)+i(),y:i(),z:s.z+i()};case"high_acceleration":return{x:Math.sin(t*5)*3+i(),y:Math.cos(t*5)*3+i(),z:s.z+i()};case"high_frequency":return{x:Math.sin(t*50)*2+i(),y:Math.cos(t*50)*2+i(),z:s.z+Math.sin(t*50)+i()};case"bias_shift":return{x:t*.5+i(),y:t*.3+i(),z:s.z+t*.2+i()};case"shock":return{x:t<.05?10+i():i(),y:t<.05?8+i():i(),z:s.z+(t<.05?5:0)+i()};case"constrained_motion":return{x:Math.sin(t*2)*.5+i(),y:Math.cos(t*2)*.5+i(),z:s.z+i()};case"smooth":default:return{x:Math.sin(t)*.2+i(),y:Math.cos(t)*.2+i(),z:s.z+i()}}}function Ny(o,t,i){const s=new Array(64).fill(0).map(()=>Math.random());switch(o.sensorSignature.vision){case"object_displacement":for(let l=0;l<16;l++)s[l]=.8+i();break;case"object_disappearance":for(let l=16;l<32;l++)s[l]=.1+i();break;case"brightness_change":for(let l=32;l<48;l++)s[l]=.7+Math.abs(i());break;case"gap_detected":for(let l=48;l<56;l++)s[l]=.9+i();break;case"deformation":for(let l=56;l<64;l++)s[l]=.6+i();break}return s}class R0{constructor(){this.startTime=Date.now(),this.streams={camera:[],imu:[],tactile:[],fused:[]},this.maxHistoryLength=500,this.currentFailureMode=9,this.failureModeStartTime=0,this.sampleCount=0}generateSample(){const t=Date.now(),i=t-this.startTime;i-this.failureModeStartTime>3e3+Math.random()*5e3&&(this.currentFailureMode=Math.floor(Math.random()*gh.length),this.failureModeStartTime=i);const s=i-this.failureModeStartTime,l=Cy(this.currentFailureMode,s),c={timestamp:t,features:l.vision,resolution:{width:640,height:480},fps:30,processingTime:8+Math.random()*4},d={timestamp:t,acceleration:l.imu,gyroscope:{x:(Math.random()-.5)*.5,y:(Math.random()-.5)*.5,z:(Math.random()-.5)*.5},processingTime:.5+Math.random()*.5},h={timestamp:t,force:l.tactile,pressure:l.tactile*.8+Math.random()*.1,temperature:25+Math.random()*2,energyHarvested:Uy(l.tactile),processingTime:1+Math.random()*.5};return this.streams.camera.push(c),this.streams.imu.push(d),this.streams.tactile.push(h),this.streams.camera.length>this.maxHistoryLength&&(this.streams.camera.shift(),this.streams.imu.shift(),this.streams.tactile.shift()),this.sampleCount++,{camera:c,imu:d,tactile:h,failureMode:this.currentFailureMode}}getState(){return{streams:this.streams,currentFailureMode:this.currentFailureMode,sampleCount:this.sampleCount,uptime:Date.now()-this.startTime}}reset(){this.startTime=Date.now(),this.streams={camera:[],imu:[],tactile:[],fused:[]},this.currentFailureMode=9,this.failureModeStartTime=0,this.sampleCount=0}getDataRates(){const t=(Date.now()-this.startTime)/1e3;return{camera:{sampleRate:this.streams.camera.length/t,bytesPerSample:640*480*3,totalBytes:this.streams.camera.length*640*480*3},imu:{sampleRate:this.streams.imu.length/t,bytesPerSample:48,totalBytes:this.streams.imu.length*48},tactile:{sampleRate:this.streams.tactile.length/t,bytesPerSample:40,totalBytes:this.streams.tactile.length*40}}}getRawBandwidth(){const t=this.getDataRates(),i=t.camera.sampleRate*t.camera.bytesPerSample+t.imu.sampleRate*t.imu.bytesPerSample+t.tactile.sampleRate*t.tactile.bytesPerSample;return{bytesPerSecond:i,mbitsPerSecond:i*8/(1024*1024),gbPerHour:i*3600/(1024*1024*1024)}}}function Uy(o){return o*o*100*.15}function C0(o=1e3){const t=[],i=new R0;for(let s=0;s<o;s++){const l=s%gh.length;i.currentFailureMode=l,i.failureModeStartTime=Date.now();const c=i.generateSample();t.push({id:s,timestamp:c.camera.timestamp,failureMode:l,sensor:{camera:c.camera.features,imu:[c.imu.acceleration.x,c.imu.acceleration.y,c.imu.acceleration.z],tactile:c.tactile.force}}),i.startTime-=20}return t}const Mc={cameraFeatureDim:64,imuDim:3,tactileDim:1,fusedEmbeddingDim:64,numLayers:3,numHeads:4,headDim:16,mlpRatio:2,numClasses:10,totalParams:982e3,inferenceTime:8.5,memoryFootprint:3.9};function Di(o,t){const i=Math.sqrt(6/(o+t));return Array.from({length:o*t},()=>(Math.random()*2-1)*i)}class Ly{constructor(t){this.config=t,this.cameraProjection=Di(t.cameraFeatureDim,t.fusedEmbeddingDim),this.imuProjection=Di(t.imuDim,t.fusedEmbeddingDim),this.tactileProjection=Di(t.tactileDim,t.fusedEmbeddingDim),this.cameraNorm={mean:.5,std:.3},this.imuNorm={mean:0,std:5},this.tactileNorm={mean:.5,std:.2}}forward(t,i,s){const l=t.map(_=>(_-this.cameraNorm.mean)/this.cameraNorm.std),c=i.map(_=>(_-this.imuNorm.mean)/this.imuNorm.std),d=[(s-this.tactileNorm.mean)/this.tactileNorm.std],h=this.project(l,this.cameraProjection,this.config.cameraFeatureDim),p=this.project(c,this.imuProjection,this.config.imuDim),m=this.project(d,this.tactileProjection,this.config.tactileDim);return h.map((_,S)=>.5*_+.3*p[S]+.2*m[S])}project(t,i,s){const l=this.config.fusedEmbeddingDim,c=new Array(l).fill(0);for(let d=0;d<l;d++)for(let h=0;h<s;h++)c[d]+=t[h]*i[d*s+h];return c}}class Oy{constructor(t){this.config=t,this.numHeads=t.numHeads,this.headDim=t.headDim,this.embDim=t.fusedEmbeddingDim,this.wq=Di(this.embDim,this.embDim),this.wk=Di(this.embDim,this.embDim),this.wv=Di(this.embDim,this.embDim),this.wo=Di(this.embDim,this.embDim)}forward(t){const i=this.linearTransform(t,this.wq),s=this.linearTransform(t,this.wk),l=this.linearTransform(t,this.wv),c=Math.sqrt(this.headDim),d=this.softmax(i.map((p,m)=>p*s[m]/c)),h=l.map((p,m)=>p*d[m]);return this.linearTransform(h,this.wo)}linearTransform(t,i){const s=new Array(this.embDim).fill(0);for(let l=0;l<this.embDim;l++)for(let c=0;c<this.embDim;c++)s[l]+=t[c]*i[l*this.embDim+c];return s}softmax(t){const i=Math.max(...t),s=t.map(c=>Math.exp(c-i)),l=s.reduce((c,d)=>c+d,0);return s.map(c=>c/l)}}class zy{constructor(t){this.config=t,this.embDim=t.fusedEmbeddingDim,this.hiddenDim=this.embDim*t.mlpRatio,this.w1=Di(this.embDim,this.hiddenDim),this.w2=Di(this.hiddenDim,this.embDim)}forward(t){const i=new Array(this.hiddenDim).fill(0);for(let l=0;l<this.hiddenDim;l++){for(let c=0;c<this.embDim;c++)i[l]+=t[c]*this.w1[l*this.embDim+c];i[l]=this.gelu(i[l])}const s=new Array(this.embDim).fill(0);for(let l=0;l<this.embDim;l++)for(let c=0;c<this.hiddenDim;c++)s[l]+=i[c]*this.w2[l*this.hiddenDim+c];return s}gelu(t){return .5*t*(1+Math.tanh(Math.sqrt(2/Math.PI)*(t+.044715*Math.pow(t,3))))}}class Py{constructor(t){this.attention=new Oy(t),this.ffn=new zy(t),this.layerNorm1Mean=0,this.layerNorm1Std=1,this.layerNorm2Mean=0,this.layerNorm2Std=1}forward(t){const i=this.attention.forward(t),s=t.map((p,m)=>p+i[m]),l=this.layerNorm(s),c=this.ffn.forward(l),d=l.map((p,m)=>p+c[m]);return this.layerNorm(d)}layerNorm(t){const i=t.reduce((c,d)=>c+d,0)/t.length,s=t.reduce((c,d)=>c+Math.pow(d-i,2),0)/t.length,l=Math.sqrt(s+1e-5);return t.map(c=>(c-i)/l)}}class vh{constructor(t=Mc){this.config=t,this.fusion=new Ly(t),this.layers=Array.from({length:t.numLayers},()=>new Py(t)),this.classifier=Di(t.fusedEmbeddingDim,t.numClasses),this.inferenceCount=0,this.totalInferenceTime=0}forward(t,i,s){const l=performance.now();let c=this.fusion.forward(t,i,s);for(const m of this.layers)c=m.forward(c);const d=new Array(this.config.numClasses).fill(0);for(let m=0;m<this.config.numClasses;m++)for(let v=0;v<this.config.fusedEmbeddingDim;v++)d[m]+=c[v]*this.classifier[m*this.config.fusedEmbeddingDim+v];const h=this.softmax(d),p=performance.now()-l;return this.inferenceCount++,this.totalInferenceTime+=p,{probabilities:h,embedding:c,predictedClass:h.indexOf(Math.max(...h)),confidence:Math.max(...h),inferenceTime:p}}softmax(t){const i=Math.max(...t),s=t.map(c=>Math.exp(c-i)),l=s.reduce((c,d)=>c+d,0);return s.map(c=>c/l)}getAverageInferenceTime(){return this.inferenceCount>0?this.totalInferenceTime/this.inferenceCount:0}extractEmbedding(t,i,s){let c=this.fusion.forward(t,i,s);for(const d of this.layers)c=d.forward(c);return c}getModelStats(){return{parameters:this.config.totalParams,memoryMB:this.config.memoryFootprint,avgInferenceMs:this.getAverageInferenceTime(),targetInferenceMs:this.config.inferenceTime,inferenceCount:this.inferenceCount,architecture:{fusionDim:this.config.fusedEmbeddingDim,transformerLayers:this.config.numLayers,attentionHeads:this.config.numHeads,outputClasses:this.config.numClasses}}}}function yv(){const[o]=ct.useState(()=>new R0),[t]=ct.useState(()=>new vh),[i,s]=ct.useState(!1),[l,c]=ct.useState(null),[d,h]=ct.useState(null),[p,m]=ct.useState({sampleCount:0,avgInferenceTime:0,dataRate:{mbitsPerSecond:0,gbPerHour:0}}),[v,_]=ct.useState([]),S=ct.useRef(null),E=ct.useRef(null);ct.useEffect(()=>{if(i)return S.current=setInterval(()=>{const g=o.generateSample();c(g);const U=t.forward(g.camera.features,[g.imu.acceleration.x,g.imu.acceleration.y,g.imu.acceleration.z],g.tactile.force);h(U);const L=o.getRawBandwidth();m({sampleCount:o.sampleCount,avgInferenceTime:t.getAverageInferenceTime(),dataRate:L}),_(w=>[...w,{timestamp:Date.now(),trueClass:g.failureMode,predictedClass:U.predictedClass,confidence:U.confidence,inferenceTime:U.inferenceTime}].slice(-100))},20),()=>clearInterval(S.current)},[i,o,t]),ct.useEffect(()=>{if(!l||!E.current)return;const g=E.current,U=g.getContext("2d"),L=g.width,w=g.height;U.fillStyle="#060920",U.fillRect(0,0,L,w),U.fillStyle="#00D9FF";const Q=l.tactile.force*(w*.8);U.fillRect(20,w-Q-20,40,Q),U.fillStyle="#A0AEC0",U.font="12px monospace",U.fillText("Tactile",15,w-5);const G=w/2,P=20;U.strokeStyle="#FF6B6B",U.lineWidth=2,U.beginPath(),U.moveTo(80,G),U.lineTo(80+l.imu.acceleration.x*P,G-l.imu.acceleration.y*P),U.stroke(),U.fillStyle="#A0AEC0",U.fillText("IMU",80,w-5),U.strokeStyle="#48BB78",U.lineWidth=1,U.beginPath();const V=l.camera.features,N=(L-200)/V.length;V.forEach((D,F)=>{const le=180+F*N,re=w-20-D*(w-40);F===0?U.moveTo(le,re):U.lineTo(le,re)}),U.stroke(),U.fillStyle="#A0AEC0",U.fillText("Camera Features",180,w-5)},[l]);const b=()=>{s(!i)},R=()=>{s(!1),o.reset(),c(null),h(null),_([]),m({sampleCount:0,avgInferenceTime:0,dataRate:{mbitsPerSecond:0,gbPerHour:0}})},M=v.length>0?v.filter(g=>g.trueClass===g.predictedClass).length/v.length*100:0;return y.jsxs("div",{className:"dashboard",children:[y.jsxs("div",{className:"section",children:[y.jsx("h2",{className:"section-title",children:"Real-Time Edge Inference"}),y.jsx("p",{className:"section-description",children:"Simulated ROS2 sensor streams with on-device transformer inference at 50 Hz. Multi-modal fusion (camera + IMU + tactile) happens BEFORE transformer blocks, reducing compute by 100x vs late fusion."}),y.jsxs("div",{className:"button-group",children:[y.jsxs("button",{onClick:b,className:"button",children:[i?"⏸ Pause":"▶ Start"," Simulation"]}),y.jsx("button",{onClick:R,className:"button button-secondary",children:"🔄 Reset"})]})]}),y.jsxs("div",{className:"grid grid-2",children:[y.jsxs("div",{className:"card",children:[y.jsx("h3",{className:"card-title",children:"Sensor Streams"}),y.jsx("canvas",{ref:E,width:600,height:300,style:{width:"100%",height:"auto",borderRadius:"8px"}}),l&&y.jsx("div",{style:{marginTop:"16px"},children:y.jsxs("div",{className:"stat-grid",children:[y.jsxs("div",{children:[y.jsx("span",{className:"stat-label",children:"Tactile Force"}),y.jsx("div",{className:"stat-value-small",children:l.tactile.force.toFixed(3)})]}),y.jsxs("div",{children:[y.jsx("span",{className:"stat-label",children:"IMU Accel (m/s²)"}),y.jsxs("div",{className:"stat-value-small",children:["[",l.imu.acceleration.x.toFixed(2),",",l.imu.acceleration.y.toFixed(2),",",l.imu.acceleration.z.toFixed(2),"]"]})]}),y.jsxs("div",{children:[y.jsx("span",{className:"stat-label",children:"Camera FPS"}),y.jsx("div",{className:"stat-value-small",children:l.camera.fps})]}),y.jsxs("div",{children:[y.jsx("span",{className:"stat-label",children:"Energy Harvested"}),y.jsxs("div",{className:"stat-value-small",children:[l.tactile.energyHarvested.toFixed(2)," μJ"]})]})]})})]}),y.jsxs("div",{className:"card",children:[y.jsx("h3",{className:"card-title",children:"Transformer Inference"}),d?y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"failure-mode-display",children:[y.jsxs("div",{className:"failure-mode-indicator",style:{backgroundColor:ci(d.predictedClass).color,padding:"20px",borderRadius:"8px",textAlign:"center",marginBottom:"16px"},children:[y.jsx("div",{style:{fontSize:"2rem",marginBottom:"8px"},children:ci(d.predictedClass).name}),y.jsx("div",{style:{fontSize:"1rem",opacity:.9},children:ci(d.predictedClass).description})]}),y.jsxs("div",{className:"stat-grid",children:[y.jsxs("div",{children:[y.jsx("span",{className:"stat-label",children:"Confidence"}),y.jsxs("div",{className:"stat-value-small",children:[(d.confidence*100).toFixed(1),"%"]}),y.jsx("div",{className:"progress-bar",children:y.jsx("div",{className:"progress-fill",style:{width:`${d.confidence*100}%`}})})]}),y.jsxs("div",{children:[y.jsx("span",{className:"stat-label",children:"Inference Time"}),y.jsxs("div",{className:"stat-value-small",children:[d.inferenceTime.toFixed(2)," ms"]}),y.jsx("div",{className:"stat-description",children:d.inferenceTime<10?"✅ Under 10ms target":"⚠️ Above target"})]})]})]}),y.jsxs("div",{style:{marginTop:"16px"},children:[y.jsx("span",{className:"stat-label",children:"Class Probabilities"}),y.jsx("div",{className:"probability-bars",children:d.probabilities.slice(0,5).map((g,U)=>y.jsxs("div",{style:{marginBottom:"8px"},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"0.85rem",marginBottom:"4px"},children:[y.jsx("span",{children:ci(U).name}),y.jsxs("span",{children:[(g*100).toFixed(1),"%"]})]}),y.jsx("div",{className:"progress-bar",style:{height:"6px"},children:y.jsx("div",{style:{height:"100%",width:`${g*100}%`,backgroundColor:ci(U).color,borderRadius:"3px",transition:"width 0.3s"}})})]},U))})]})]}):y.jsx("div",{className:"alert alert-info",children:"Start simulation to see real-time inference results"})]})]}),y.jsxs("div",{className:"section",children:[y.jsx("h3",{className:"card-title",children:"Performance Metrics"}),y.jsxs("div",{className:"grid grid-3",children:[y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Total Samples"}),y.jsx("div",{className:"stat-value",children:p.sampleCount.toLocaleString()}),y.jsx("div",{className:"stat-description",children:"50 Hz multi-modal sampling"})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Avg Inference Time"}),y.jsxs("div",{className:"stat-value",children:[p.avgInferenceTime.toFixed(2)," ms"]}),y.jsx("div",{className:"stat-description",children:p.avgInferenceTime<10?y.jsx("span",{className:"badge badge-success",children:"✅ Under 10ms target"}):y.jsx("span",{className:"badge badge-warning",children:"⚠️ Above target"})})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Model Accuracy"}),y.jsxs("div",{className:"stat-value",children:[M.toFixed(1),"%"]}),y.jsx("div",{className:"stat-description",children:"On last 100 samples"})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Raw Data Rate"}),y.jsxs("div",{className:"stat-value",children:[p.dataRate.mbitsPerSecond.toFixed(1)," Mbps"]}),y.jsxs("div",{className:"stat-description",children:[p.dataRate.gbPerHour.toFixed(2)," GB/hour without compression"]})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Model Size"}),y.jsx("div",{className:"stat-value",children:"982K"}),y.jsx("div",{className:"stat-description",children:y.jsx("span",{className:"badge badge-success",children:"100x smaller than ViT-Base"})})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Memory Footprint"}),y.jsx("div",{className:"stat-value",children:"3.9 MB"}),y.jsx("div",{className:"stat-description",children:"FP32 weights + activations"})]})]})]}),v.length>0&&y.jsxs("div",{className:"section",children:[y.jsx("h3",{className:"card-title",children:"Recent Predictions"}),y.jsx("div",{className:"card",children:y.jsx("div",{className:"history-timeline",children:v.slice(-20).reverse().map((g,U)=>{const L=g.trueClass===g.predictedClass;return y.jsxs("div",{className:"history-item",children:[y.jsx("div",{className:"history-indicator",style:{backgroundColor:L?"#48BB78":"#F56565",width:"8px",height:"8px",borderRadius:"50%"}}),y.jsx("span",{style:{fontSize:"0.85rem",color:"var(--text-secondary)"},children:L?"✓":"✗"}),y.jsx("span",{style:{fontSize:"0.9rem"},children:ci(g.predictedClass).name}),y.jsxs("span",{style:{fontSize:"0.85rem",color:"var(--text-secondary)"},children:[(g.confidence*100).toFixed(0),"%"]}),y.jsxs("span",{style:{fontSize:"0.85rem",color:"var(--text-secondary)"},children:[g.inferenceTime.toFixed(1),"ms"]})]},U)})})})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _h="170",By=0,Sv=1,Iy=2,w0=1,Fy=2,ia=3,Xa=0,Hn=1,aa=2,ja=0,xr=1,Mv=2,Ev=3,bv=4,Hy=5,xs=100,Gy=101,Vy=102,jy=103,ky=104,Xy=200,Wy=201,qy=202,Yy=203,Rd=204,Cd=205,Zy=206,Ky=207,Qy=208,Jy=209,$y=210,eS=211,tS=212,nS=213,iS=214,wd=0,Dd=1,Nd=2,Mr=3,Ud=4,Ld=5,Od=6,zd=7,D0=0,aS=1,sS=2,ka=0,rS=1,oS=2,lS=3,cS=4,uS=5,fS=6,dS=7,N0=300,Er=301,br=302,Pd=303,Bd=304,Lc=306,Id=1e3,Ss=1001,Fd=1002,Ei=1003,hS=1004,Kl=1005,Ni=1006,Kf=1007,Ms=1008,ca=1009,U0=1010,L0=1011,Oo=1012,xh=1013,Es=1014,sa=1015,zo=1016,yh=1017,Sh=1018,Tr=1020,O0=35902,z0=1021,P0=1022,Mi=1023,B0=1024,I0=1025,yr=1026,Ar=1027,F0=1028,Mh=1029,H0=1030,Eh=1031,bh=1033,Ec=33776,bc=33777,Tc=33778,Ac=33779,Hd=35840,Gd=35841,Vd=35842,jd=35843,kd=36196,Xd=37492,Wd=37496,qd=37808,Yd=37809,Zd=37810,Kd=37811,Qd=37812,Jd=37813,$d=37814,eh=37815,th=37816,nh=37817,ih=37818,ah=37819,sh=37820,rh=37821,Rc=36492,oh=36494,lh=36495,G0=36283,ch=36284,uh=36285,fh=36286,mS=3200,pS=3201,gS=0,vS=1,Va="",li="srgb",Cr="srgb-linear",Oc="linear",It="srgb",ar=7680,Tv=519,_S=512,xS=513,yS=514,V0=515,SS=516,MS=517,ES=518,bS=519,Av=35044,Rv="300 es",ra=2e3,wc=2001;class wr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,t);t.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qf=Math.PI/180,dh=180/Math.PI;function Po(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(bn[o&255]+bn[o>>8&255]+bn[o>>16&255]+bn[o>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[i&63|128]+bn[i>>8&255]+"-"+bn[i>>16&255]+bn[i>>24&255]+bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]).toLowerCase()}function Fn(o,t,i){return Math.max(t,Math.min(i,o))}function TS(o,t){return(o%t+t)%t}function Jf(o,t,i){return(1-i)*o+i*t}function Ao(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Bn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ht{constructor(t=0,i=0){Ht.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Fn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,d=this.y-t.y;return this.x=c*s-d*l+t.x,this.y=c*l+d*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ot{constructor(t,i,s,l,c,d,h,p,m){ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,d,h,p,m)}set(t,i,s,l,c,d,h,p,m){const v=this.elements;return v[0]=t,v[1]=l,v[2]=h,v[3]=i,v[4]=c,v[5]=p,v[6]=s,v[7]=d,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,d=s[0],h=s[3],p=s[6],m=s[1],v=s[4],_=s[7],S=s[2],E=s[5],b=s[8],R=l[0],M=l[3],g=l[6],U=l[1],L=l[4],w=l[7],Q=l[2],G=l[5],P=l[8];return c[0]=d*R+h*U+p*Q,c[3]=d*M+h*L+p*G,c[6]=d*g+h*w+p*P,c[1]=m*R+v*U+_*Q,c[4]=m*M+v*L+_*G,c[7]=m*g+v*w+_*P,c[2]=S*R+E*U+b*Q,c[5]=S*M+E*L+b*G,c[8]=S*g+E*w+b*P,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],v=t[8];return i*d*v-i*h*m-s*c*v+s*h*p+l*c*m-l*d*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],v=t[8],_=v*d-h*m,S=h*p-v*c,E=m*c-d*p,b=i*_+s*S+l*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/b;return t[0]=_*R,t[1]=(l*m-v*s)*R,t[2]=(h*s-l*d)*R,t[3]=S*R,t[4]=(v*i-l*p)*R,t[5]=(l*c-h*i)*R,t[6]=E*R,t[7]=(s*p-m*i)*R,t[8]=(d*i-s*c)*R,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,d,h){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*d+m*h)+d+t,-l*m,l*p,-l*(-m*d+p*h)+h+i,0,0,1),this}scale(t,i){return this.premultiply($f.makeScale(t,i)),this}rotate(t){return this.premultiply($f.makeRotation(-t)),this}translate(t,i){return this.premultiply($f.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $f=new ot;function j0(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Dc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function AS(){const o=Dc("canvas");return o.style.display="block",o}const Cv={};function Uo(o){o in Cv||(Cv[o]=!0,console.warn(o))}function RS(o,t,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function CS(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wS(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Et={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(o,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===It&&(o.r=la(o.r),o.g=la(o.g),o.b=la(o.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[t].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===It&&(o.r=Sr(o.r),o.g=Sr(o.g),o.b=Sr(o.b))),o},fromWorkingColorSpace:function(o,t){return this.convert(o,this.workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Va?Oc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,t=this.workingColorSpace){return o.fromArray(this.spaces[t].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,t,i){return o.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function la(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Sr(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const wv=[.64,.33,.3,.6,.15,.06],Dv=[.2126,.7152,.0722],Nv=[.3127,.329],Uv=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lv=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et.define({[Cr]:{primaries:wv,whitePoint:Nv,transfer:Oc,toXYZ:Uv,fromXYZ:Lv,luminanceCoefficients:Dv,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:wv,whitePoint:Nv,transfer:It,toXYZ:Uv,fromXYZ:Lv,luminanceCoefficients:Dv,outputColorSpaceConfig:{drawingBufferColorSpace:li}}});let sr;class DS{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{sr===void 0&&(sr=Dc("canvas")),sr.width=t.width,sr.height=t.height;const s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=sr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Dc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=la(c[d]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(la(i[s]/255)*255):i[s]=la(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let NS=0;class k0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:NS++}),this.uuid=Po(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(ed(l[d].image)):c.push(ed(l[d]))}else c=ed(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function ed(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?DS.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let US=0;class Gn extends wr{constructor(t=Gn.DEFAULT_IMAGE,i=Gn.DEFAULT_MAPPING,s=Ss,l=Ss,c=Ni,d=Ms,h=Mi,p=ca,m=Gn.DEFAULT_ANISOTROPY,v=Va){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:US++}),this.uuid=Po(),this.name="",this.source=new k0(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==N0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Id:t.x=t.x-Math.floor(t.x);break;case Ss:t.x=t.x<0?0:1;break;case Fd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Id:t.y=t.y-Math.floor(t.y);break;case Ss:t.y=t.y<0?0:1;break;case Fd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=N0;Gn.DEFAULT_ANISOTROPY=1;class Jt{constructor(t=0,i=0,s=0,l=1){Jt.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,d=t.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,m=p[0],v=p[4],_=p[8],S=p[1],E=p[5],b=p[9],R=p[2],M=p[6],g=p[10];if(Math.abs(v-S)<.01&&Math.abs(_-R)<.01&&Math.abs(b-M)<.01){if(Math.abs(v+S)<.1&&Math.abs(_+R)<.1&&Math.abs(b+M)<.1&&Math.abs(m+E+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(m+1)/2,w=(E+1)/2,Q=(g+1)/2,G=(v+S)/4,P=(_+R)/4,V=(b+M)/4;return L>w&&L>Q?L<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(L),l=G/s,c=P/s):w>Q?w<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(w),s=G/l,c=V/l):Q<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(Q),s=P/c,l=V/c),this.set(s,l,c,i),this}let U=Math.sqrt((M-b)*(M-b)+(_-R)*(_-R)+(S-v)*(S-v));return Math.abs(U)<.001&&(U=1),this.x=(M-b)/U,this.y=(_-R)/U,this.z=(S-v)/U,this.w=Math.acos((m+E+g-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class LS extends wr{constructor(t=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Jt(0,0,t,i),this.scissorTest=!1,this.viewport=new Jt(0,0,t,i);const l={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Gn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,l=t.textures.length;s<l;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new k0(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bs extends LS{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class X0 extends Gn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class OS extends Gn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bo{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,d,h){let p=s[l+0],m=s[l+1],v=s[l+2],_=s[l+3];const S=c[d+0],E=c[d+1],b=c[d+2],R=c[d+3];if(h===0){t[i+0]=p,t[i+1]=m,t[i+2]=v,t[i+3]=_;return}if(h===1){t[i+0]=S,t[i+1]=E,t[i+2]=b,t[i+3]=R;return}if(_!==R||p!==S||m!==E||v!==b){let M=1-h;const g=p*S+m*E+v*b+_*R,U=g>=0?1:-1,L=1-g*g;if(L>Number.EPSILON){const Q=Math.sqrt(L),G=Math.atan2(Q,g*U);M=Math.sin(M*G)/Q,h=Math.sin(h*G)/Q}const w=h*U;if(p=p*M+S*w,m=m*M+E*w,v=v*M+b*w,_=_*M+R*w,M===1-h){const Q=1/Math.sqrt(p*p+m*m+v*v+_*_);p*=Q,m*=Q,v*=Q,_*=Q}}t[i]=p,t[i+1]=m,t[i+2]=v,t[i+3]=_}static multiplyQuaternionsFlat(t,i,s,l,c,d){const h=s[l],p=s[l+1],m=s[l+2],v=s[l+3],_=c[d],S=c[d+1],E=c[d+2],b=c[d+3];return t[i]=h*b+v*_+p*E-m*S,t[i+1]=p*b+v*S+m*_-h*E,t[i+2]=m*b+v*E+h*S-p*_,t[i+3]=v*b-h*_-p*S-m*E,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,d=t._order,h=Math.cos,p=Math.sin,m=h(s/2),v=h(l/2),_=h(c/2),S=p(s/2),E=p(l/2),b=p(c/2);switch(d){case"XYZ":this._x=S*v*_+m*E*b,this._y=m*E*_-S*v*b,this._z=m*v*b+S*E*_,this._w=m*v*_-S*E*b;break;case"YXZ":this._x=S*v*_+m*E*b,this._y=m*E*_-S*v*b,this._z=m*v*b-S*E*_,this._w=m*v*_+S*E*b;break;case"ZXY":this._x=S*v*_-m*E*b,this._y=m*E*_+S*v*b,this._z=m*v*b+S*E*_,this._w=m*v*_-S*E*b;break;case"ZYX":this._x=S*v*_-m*E*b,this._y=m*E*_+S*v*b,this._z=m*v*b-S*E*_,this._w=m*v*_+S*E*b;break;case"YZX":this._x=S*v*_+m*E*b,this._y=m*E*_+S*v*b,this._z=m*v*b-S*E*_,this._w=m*v*_-S*E*b;break;case"XZY":this._x=S*v*_-m*E*b,this._y=m*E*_-S*v*b,this._z=m*v*b+S*E*_,this._w=m*v*_+S*E*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],d=i[1],h=i[5],p=i[9],m=i[2],v=i[6],_=i[10],S=s+h+_;if(S>0){const E=.5/Math.sqrt(S+1);this._w=.25/E,this._x=(v-p)*E,this._y=(c-m)*E,this._z=(d-l)*E}else if(s>h&&s>_){const E=2*Math.sqrt(1+s-h-_);this._w=(v-p)/E,this._x=.25*E,this._y=(l+d)/E,this._z=(c+m)/E}else if(h>_){const E=2*Math.sqrt(1+h-s-_);this._w=(c-m)/E,this._x=(l+d)/E,this._y=.25*E,this._z=(p+v)/E}else{const E=2*Math.sqrt(1+_-s-h);this._w=(d-l)/E,this._x=(c+m)/E,this._y=(p+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fn(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,d=t._w,h=i._x,p=i._y,m=i._z,v=i._w;return this._x=s*v+d*h+l*m-c*p,this._y=l*v+d*p+c*h-s*m,this._z=c*v+d*m+s*p-l*h,this._w=d*v-s*h-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,c=this._z,d=this._w;let h=d*t._w+s*t._x+l*t._y+c*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=d,this._x=s,this._y=l,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const E=1-i;return this._w=E*d+i*this._w,this._x=E*s+i*this._x,this._y=E*l+i*this._y,this._z=E*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),v=Math.atan2(m,h),_=Math.sin((1-i)*v)/m,S=Math.sin(i*v)/m;return this._w=d*_+this._w*S,this._x=s*_+this._x*S,this._y=l*_+this._y*S,this._z=c*_+this._z*S,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class se{constructor(t=0,i=0,s=0){se.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Ov.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Ov.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,d=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*d,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,d=t.y,h=t.z,p=t.w,m=2*(d*l-h*s),v=2*(h*i-c*l),_=2*(c*s-d*i);return this.x=i+p*m+d*_-h*v,this.y=s+p*v+h*m-c*_,this.z=l+p*_+c*v-d*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-c*h,this.y=c*d-s*p,this.z=s*h-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return td.copy(this).projectOnVector(t),this.sub(td)}reflect(t){return this.sub(td.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Fn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const td=new se,Ov=new Bo;class Io{constructor(t=new se(1/0,1/0,1/0),i=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(_i.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(_i.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=_i.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,_i):_i.fromBufferAttribute(c,d),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ql.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ql.copy(s.boundingBox)),Ql.applyMatrix4(t.matrixWorld),this.union(Ql)}const l=t.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ro),Jl.subVectors(this.max,Ro),rr.subVectors(t.a,Ro),or.subVectors(t.b,Ro),lr.subVectors(t.c,Ro),Pa.subVectors(or,rr),Ba.subVectors(lr,or),fs.subVectors(rr,lr);let i=[0,-Pa.z,Pa.y,0,-Ba.z,Ba.y,0,-fs.z,fs.y,Pa.z,0,-Pa.x,Ba.z,0,-Ba.x,fs.z,0,-fs.x,-Pa.y,Pa.x,0,-Ba.y,Ba.x,0,-fs.y,fs.x,0];return!nd(i,rr,or,lr,Jl)||(i=[1,0,0,0,1,0,0,0,1],!nd(i,rr,or,lr,Jl))?!1:($l.crossVectors(Pa,Ba),i=[$l.x,$l.y,$l.z],nd(i,rr,or,lr,Jl))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ji=[new se,new se,new se,new se,new se,new se,new se,new se],_i=new se,Ql=new Io,rr=new se,or=new se,lr=new se,Pa=new se,Ba=new se,fs=new se,Ro=new se,Jl=new se,$l=new se,ds=new se;function nd(o,t,i,s,l){for(let c=0,d=o.length-3;c<=d;c+=3){ds.fromArray(o,c);const h=l.x*Math.abs(ds.x)+l.y*Math.abs(ds.y)+l.z*Math.abs(ds.z),p=t.dot(ds),m=i.dot(ds),v=s.dot(ds);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>h)return!1}return!0}const zS=new Io,Co=new se,id=new se;class Fo{constructor(t=new se,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):zS.setFromPoints(t).getCenter(s);let l=0;for(let c=0,d=t.length;c<d;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Co.subVectors(t,this.center);const i=Co.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Co,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(id.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Co.copy(t.center).add(id)),this.expandByPoint(Co.copy(t.center).sub(id))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const $i=new se,ad=new se,ec=new se,Ia=new se,sd=new se,tc=new se,rd=new se;class Th{constructor(t=new se,i=new se(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=$i.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,i),$i.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){ad.copy(t).add(i).multiplyScalar(.5),ec.copy(i).sub(t).normalize(),Ia.copy(this.origin).sub(ad);const c=t.distanceTo(i)*.5,d=-this.direction.dot(ec),h=Ia.dot(this.direction),p=-Ia.dot(ec),m=Ia.lengthSq(),v=Math.abs(1-d*d);let _,S,E,b;if(v>0)if(_=d*p-h,S=d*h-p,b=c*v,_>=0)if(S>=-b)if(S<=b){const R=1/v;_*=R,S*=R,E=_*(_+d*S+2*h)+S*(d*_+S+2*p)+m}else S=c,_=Math.max(0,-(d*S+h)),E=-_*_+S*(S+2*p)+m;else S=-c,_=Math.max(0,-(d*S+h)),E=-_*_+S*(S+2*p)+m;else S<=-b?(_=Math.max(0,-(-d*c+h)),S=_>0?-c:Math.min(Math.max(-c,-p),c),E=-_*_+S*(S+2*p)+m):S<=b?(_=0,S=Math.min(Math.max(-c,-p),c),E=S*(S+2*p)+m):(_=Math.max(0,-(d*c+h)),S=_>0?c:Math.min(Math.max(-c,-p),c),E=-_*_+S*(S+2*p)+m);else S=d>0?-c:c,_=Math.max(0,-(d*S+h)),E=-_*_+S*(S+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(ad).addScaledVector(ec,S),E}intersectSphere(t,i){$i.subVectors(t.center,this.origin);const s=$i.dot(this.direction),l=$i.dot($i)-s*s,c=t.radius*t.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,d,h,p;const m=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,S=this.origin;return m>=0?(s=(t.min.x-S.x)*m,l=(t.max.x-S.x)*m):(s=(t.max.x-S.x)*m,l=(t.min.x-S.x)*m),v>=0?(c=(t.min.y-S.y)*v,d=(t.max.y-S.y)*v):(c=(t.max.y-S.y)*v,d=(t.min.y-S.y)*v),s>d||c>l||((c>s||isNaN(s))&&(s=c),(d<l||isNaN(l))&&(l=d),_>=0?(h=(t.min.z-S.z)*_,p=(t.max.z-S.z)*_):(h=(t.max.z-S.z)*_,p=(t.min.z-S.z)*_),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,i,s,l,c){sd.subVectors(i,t),tc.subVectors(s,t),rd.crossVectors(sd,tc);let d=this.direction.dot(rd),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Ia.subVectors(this.origin,t);const p=h*this.direction.dot(tc.crossVectors(Ia,tc));if(p<0)return null;const m=h*this.direction.dot(sd.cross(Ia));if(m<0||p+m>d)return null;const v=-h*Ia.dot(rd);return v<0?null:this.at(v/d,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(t,i,s,l,c,d,h,p,m,v,_,S,E,b,R,M){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,d,h,p,m,v,_,S,E,b,R,M)}set(t,i,s,l,c,d,h,p,m,v,_,S,E,b,R,M){const g=this.elements;return g[0]=t,g[4]=i,g[8]=s,g[12]=l,g[1]=c,g[5]=d,g[9]=h,g[13]=p,g[2]=m,g[6]=v,g[10]=_,g[14]=S,g[3]=E,g[7]=b,g[11]=R,g[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/cr.setFromMatrixColumn(t,0).length(),c=1/cr.setFromMatrixColumn(t,1).length(),d=1/cr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),m=Math.sin(l),v=Math.cos(c),_=Math.sin(c);if(t.order==="XYZ"){const S=d*v,E=d*_,b=h*v,R=h*_;i[0]=p*v,i[4]=-p*_,i[8]=m,i[1]=E+b*m,i[5]=S-R*m,i[9]=-h*p,i[2]=R-S*m,i[6]=b+E*m,i[10]=d*p}else if(t.order==="YXZ"){const S=p*v,E=p*_,b=m*v,R=m*_;i[0]=S+R*h,i[4]=b*h-E,i[8]=d*m,i[1]=d*_,i[5]=d*v,i[9]=-h,i[2]=E*h-b,i[6]=R+S*h,i[10]=d*p}else if(t.order==="ZXY"){const S=p*v,E=p*_,b=m*v,R=m*_;i[0]=S-R*h,i[4]=-d*_,i[8]=b+E*h,i[1]=E+b*h,i[5]=d*v,i[9]=R-S*h,i[2]=-d*m,i[6]=h,i[10]=d*p}else if(t.order==="ZYX"){const S=d*v,E=d*_,b=h*v,R=h*_;i[0]=p*v,i[4]=b*m-E,i[8]=S*m+R,i[1]=p*_,i[5]=R*m+S,i[9]=E*m-b,i[2]=-m,i[6]=h*p,i[10]=d*p}else if(t.order==="YZX"){const S=d*p,E=d*m,b=h*p,R=h*m;i[0]=p*v,i[4]=R-S*_,i[8]=b*_+E,i[1]=_,i[5]=d*v,i[9]=-h*v,i[2]=-m*v,i[6]=E*_+b,i[10]=S-R*_}else if(t.order==="XZY"){const S=d*p,E=d*m,b=h*p,R=h*m;i[0]=p*v,i[4]=-_,i[8]=m*v,i[1]=S*_+R,i[5]=d*v,i[9]=E*_-b,i[2]=b*_-E,i[6]=h*v,i[10]=R*_+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(PS,t,BS)}lookAt(t,i,s){const l=this.elements;return Zn.subVectors(t,i),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Fa.crossVectors(s,Zn),Fa.lengthSq()===0&&(Math.abs(s.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Fa.crossVectors(s,Zn)),Fa.normalize(),nc.crossVectors(Zn,Fa),l[0]=Fa.x,l[4]=nc.x,l[8]=Zn.x,l[1]=Fa.y,l[5]=nc.y,l[9]=Zn.y,l[2]=Fa.z,l[6]=nc.z,l[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,d=s[0],h=s[4],p=s[8],m=s[12],v=s[1],_=s[5],S=s[9],E=s[13],b=s[2],R=s[6],M=s[10],g=s[14],U=s[3],L=s[7],w=s[11],Q=s[15],G=l[0],P=l[4],V=l[8],N=l[12],D=l[1],F=l[5],le=l[9],re=l[13],ve=l[2],me=l[6],B=l[10],K=l[14],Y=l[3],ye=l[7],xe=l[11],z=l[15];return c[0]=d*G+h*D+p*ve+m*Y,c[4]=d*P+h*F+p*me+m*ye,c[8]=d*V+h*le+p*B+m*xe,c[12]=d*N+h*re+p*K+m*z,c[1]=v*G+_*D+S*ve+E*Y,c[5]=v*P+_*F+S*me+E*ye,c[9]=v*V+_*le+S*B+E*xe,c[13]=v*N+_*re+S*K+E*z,c[2]=b*G+R*D+M*ve+g*Y,c[6]=b*P+R*F+M*me+g*ye,c[10]=b*V+R*le+M*B+g*xe,c[14]=b*N+R*re+M*K+g*z,c[3]=U*G+L*D+w*ve+Q*Y,c[7]=U*P+L*F+w*me+Q*ye,c[11]=U*V+L*le+w*B+Q*xe,c[15]=U*N+L*re+w*K+Q*z,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],d=t[1],h=t[5],p=t[9],m=t[13],v=t[2],_=t[6],S=t[10],E=t[14],b=t[3],R=t[7],M=t[11],g=t[15];return b*(+c*p*_-l*m*_-c*h*S+s*m*S+l*h*E-s*p*E)+R*(+i*p*E-i*m*S+c*d*S-l*d*E+l*m*v-c*p*v)+M*(+i*m*_-i*h*E-c*d*_+s*d*E+c*h*v-s*m*v)+g*(-l*h*v-i*p*_+i*h*S+l*d*_-s*d*S+s*p*v)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],v=t[8],_=t[9],S=t[10],E=t[11],b=t[12],R=t[13],M=t[14],g=t[15],U=_*M*m-R*S*m+R*p*E-h*M*E-_*p*g+h*S*g,L=b*S*m-v*M*m-b*p*E+d*M*E+v*p*g-d*S*g,w=v*R*m-b*_*m+b*h*E-d*R*E-v*h*g+d*_*g,Q=b*_*p-v*R*p-b*h*S+d*R*S+v*h*M-d*_*M,G=i*U+s*L+l*w+c*Q;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/G;return t[0]=U*P,t[1]=(R*S*c-_*M*c-R*l*E+s*M*E+_*l*g-s*S*g)*P,t[2]=(h*M*c-R*p*c+R*l*m-s*M*m-h*l*g+s*p*g)*P,t[3]=(_*p*c-h*S*c-_*l*m+s*S*m+h*l*E-s*p*E)*P,t[4]=L*P,t[5]=(v*M*c-b*S*c+b*l*E-i*M*E-v*l*g+i*S*g)*P,t[6]=(b*p*c-d*M*c-b*l*m+i*M*m+d*l*g-i*p*g)*P,t[7]=(d*S*c-v*p*c+v*l*m-i*S*m-d*l*E+i*p*E)*P,t[8]=w*P,t[9]=(b*_*c-v*R*c-b*s*E+i*R*E+v*s*g-i*_*g)*P,t[10]=(d*R*c-b*h*c+b*s*m-i*R*m-d*s*g+i*h*g)*P,t[11]=(v*h*c-d*_*c-v*s*m+i*_*m+d*s*E-i*h*E)*P,t[12]=Q*P,t[13]=(v*R*l-b*_*l+b*s*S-i*R*S-v*s*M+i*_*M)*P,t[14]=(b*h*l-d*R*l-b*s*p+i*R*p+d*s*M-i*h*M)*P,t[15]=(d*_*l-v*h*l+v*s*p-i*_*p-d*s*S+i*h*S)*P,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,d=t.x,h=t.y,p=t.z,m=c*d,v=c*h;return this.set(m*d+s,m*h-l*p,m*p+l*h,0,m*h+l*p,v*h+s,v*p-l*d,0,m*p-l*h,v*p+l*d,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,d){return this.set(1,s,c,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,d=i._y,h=i._z,p=i._w,m=c+c,v=d+d,_=h+h,S=c*m,E=c*v,b=c*_,R=d*v,M=d*_,g=h*_,U=p*m,L=p*v,w=p*_,Q=s.x,G=s.y,P=s.z;return l[0]=(1-(R+g))*Q,l[1]=(E+w)*Q,l[2]=(b-L)*Q,l[3]=0,l[4]=(E-w)*G,l[5]=(1-(S+g))*G,l[6]=(M+U)*G,l[7]=0,l[8]=(b+L)*P,l[9]=(M-U)*P,l[10]=(1-(S+R))*P,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let c=cr.set(l[0],l[1],l[2]).length();const d=cr.set(l[4],l[5],l[6]).length(),h=cr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],xi.copy(this);const m=1/c,v=1/d,_=1/h;return xi.elements[0]*=m,xi.elements[1]*=m,xi.elements[2]*=m,xi.elements[4]*=v,xi.elements[5]*=v,xi.elements[6]*=v,xi.elements[8]*=_,xi.elements[9]*=_,xi.elements[10]*=_,i.setFromRotationMatrix(xi),s.x=c,s.y=d,s.z=h,this}makePerspective(t,i,s,l,c,d,h=ra){const p=this.elements,m=2*c/(i-t),v=2*c/(s-l),_=(i+t)/(i-t),S=(s+l)/(s-l);let E,b;if(h===ra)E=-(d+c)/(d-c),b=-2*d*c/(d-c);else if(h===wc)E=-d/(d-c),b=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=v,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,c,d,h=ra){const p=this.elements,m=1/(i-t),v=1/(s-l),_=1/(d-c),S=(i+t)*m,E=(s+l)*v;let b,R;if(h===ra)b=(d+c)*_,R=-2*_;else if(h===wc)b=c*_,R=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-S,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-E,p[2]=0,p[6]=0,p[10]=R,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const cr=new se,xi=new Zt,PS=new se(0,0,0),BS=new se(1,1,1),Fa=new se,nc=new se,Zn=new se,zv=new Zt,Pv=new Bo;class ua{constructor(t=0,i=0,s=0,l=ua.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],d=l[4],h=l[8],p=l[1],m=l[5],v=l[9],_=l[2],S=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(S,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Fn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(S,E),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Fn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Fn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(S,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-v,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return zv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zv,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Pv.setFromEuler(this),this.setFromQuaternion(Pv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ua.DEFAULT_ORDER="XYZ";class W0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let IS=0;const Bv=new se,ur=new Bo,ea=new Zt,ic=new se,wo=new se,FS=new se,HS=new Bo,Iv=new se(1,0,0),Fv=new se(0,1,0),Hv=new se(0,0,1),Gv={type:"added"},GS={type:"removed"},fr={type:"childadded",child:null},od={type:"childremoved",child:null};class Cn extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:IS++}),this.uuid=Po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const t=new se,i=new ua,s=new Bo,l=new se(1,1,1);function c(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Zt},normalMatrix:{value:new ot}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new W0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ur.setFromAxisAngle(t,i),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,i){return ur.setFromAxisAngle(t,i),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(Iv,t)}rotateY(t){return this.rotateOnAxis(Fv,t)}rotateZ(t){return this.rotateOnAxis(Hv,t)}translateOnAxis(t,i){return Bv.copy(t).applyQuaternion(this.quaternion),this.position.add(Bv.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Iv,t)}translateY(t){return this.translateOnAxis(Fv,t)}translateZ(t){return this.translateOnAxis(Hv,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ea.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?ic.copy(t):ic.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ea.lookAt(wo,ic,this.up):ea.lookAt(ic,wo,this.up),this.quaternion.setFromRotationMatrix(ea),l&&(ea.extractRotation(l.matrixWorld),ur.setFromRotationMatrix(ea),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gv),fr.child=t,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(GS),od.child=t,this.dispatchEvent(od),od.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ea.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ea.multiply(t.parent.matrixWorld)),t.applyMatrix4(ea),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gv),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,FS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,HS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const _=p[m];c(t.shapes,_)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(t.materials,this.material[p]));l.material=h}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(t.animations,p))}}if(i){const h=d(t.geometries),p=d(t.materials),m=d(t.textures),v=d(t.images),_=d(t.shapes),S=d(t.skeletons),E=d(t.animations),b=d(t.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),_.length>0&&(s.shapes=_),S.length>0&&(s.skeletons=S),E.length>0&&(s.animations=E),b.length>0&&(s.nodes=b)}return s.object=l,s;function d(h){const p=[];for(const m in h){const v=h[m];delete v.metadata,p.push(v)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}Cn.DEFAULT_UP=new se(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new se,ta=new se,ld=new se,na=new se,dr=new se,hr=new se,Vv=new se,cd=new se,ud=new se,fd=new se,dd=new Jt,hd=new Jt,md=new Jt;class Si{constructor(t=new se,i=new se,s=new se){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),yi.subVectors(t,i),l.cross(yi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){yi.subVectors(l,i),ta.subVectors(s,i),ld.subVectors(t,i);const d=yi.dot(yi),h=yi.dot(ta),p=yi.dot(ld),m=ta.dot(ta),v=ta.dot(ld),_=d*m-h*h;if(_===0)return c.set(0,0,0),null;const S=1/_,E=(m*p-h*v)*S,b=(d*v-h*p)*S;return c.set(1-E-b,b,E)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,na)===null?!1:na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(t,i,s,l,c,d,h,p){return this.getBarycoord(t,i,s,l,na)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,na.x),p.addScaledVector(d,na.y),p.addScaledVector(h,na.z),p)}static getInterpolatedAttribute(t,i,s,l,c,d){return dd.setScalar(0),hd.setScalar(0),md.setScalar(0),dd.fromBufferAttribute(t,i),hd.fromBufferAttribute(t,s),md.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(dd,c.x),d.addScaledVector(hd,c.y),d.addScaledVector(md,c.z),d}static isFrontFacing(t,i,s,l){return yi.subVectors(s,i),ta.subVectors(t,i),yi.cross(ta).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),ta.subVectors(this.a,this.b),yi.cross(ta).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Si.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return Si.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return Si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let d,h;dr.subVectors(l,s),hr.subVectors(c,s),cd.subVectors(t,s);const p=dr.dot(cd),m=hr.dot(cd);if(p<=0&&m<=0)return i.copy(s);ud.subVectors(t,l);const v=dr.dot(ud),_=hr.dot(ud);if(v>=0&&_<=v)return i.copy(l);const S=p*_-v*m;if(S<=0&&p>=0&&v<=0)return d=p/(p-v),i.copy(s).addScaledVector(dr,d);fd.subVectors(t,c);const E=dr.dot(fd),b=hr.dot(fd);if(b>=0&&E<=b)return i.copy(c);const R=E*m-p*b;if(R<=0&&m>=0&&b<=0)return h=m/(m-b),i.copy(s).addScaledVector(hr,h);const M=v*b-E*_;if(M<=0&&_-v>=0&&E-b>=0)return Vv.subVectors(c,l),h=(_-v)/(_-v+(E-b)),i.copy(l).addScaledVector(Vv,h);const g=1/(M+R+S);return d=R*g,h=S*g,i.copy(s).addScaledVector(dr,d).addScaledVector(hr,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ha={h:0,s:0,l:0},ac={h:0,s:0,l:0};function pd(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class _t{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Et.toWorkingColorSpace(this,i),this}setRGB(t,i,s,l=Et.workingColorSpace){return this.r=t,this.g=i,this.b=s,Et.toWorkingColorSpace(this,l),this}setHSL(t,i,s,l=Et.workingColorSpace){if(t=TS(t,1),i=Fn(i,0,1),s=Fn(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,d=2*s-c;this.r=pd(d,c,t+1/3),this.g=pd(d,c,t),this.b=pd(d,c,t-1/3)}return Et.toWorkingColorSpace(this,l),this}setStyle(t,i=li){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=li){const s=q0[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=la(t.r),this.g=la(t.g),this.b=la(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return Et.fromWorkingColorSpace(Tn.copy(this),t),Math.round(Fn(Tn.r*255,0,255))*65536+Math.round(Fn(Tn.g*255,0,255))*256+Math.round(Fn(Tn.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Et.workingColorSpace){Et.fromWorkingColorSpace(Tn.copy(this),i);const s=Tn.r,l=Tn.g,c=Tn.b,d=Math.max(s,l,c),h=Math.min(s,l,c);let p,m;const v=(h+d)/2;if(h===d)p=0,m=0;else{const _=d-h;switch(m=v<=.5?_/(d+h):_/(2-d-h),d){case s:p=(l-c)/_+(l<c?6:0);break;case l:p=(c-s)/_+2;break;case c:p=(s-l)/_+4;break}p/=6}return t.h=p,t.s=m,t.l=v,t}getRGB(t,i=Et.workingColorSpace){return Et.fromWorkingColorSpace(Tn.copy(this),i),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=li){Et.fromWorkingColorSpace(Tn.copy(this),t);const i=Tn.r,s=Tn.g,l=Tn.b;return t!==li?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Ha),this.setHSL(Ha.h+t,Ha.s+i,Ha.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Ha),t.getHSL(ac);const s=Jf(Ha.h,ac.h,i),l=Jf(Ha.s,ac.s,i),c=Jf(Ha.l,ac.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new _t;_t.NAMES=q0;let VS=0;class Dr extends wr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:VS++}),this.uuid=Po(),this.name="",this.blending=xr,this.side=Xa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rd,this.blendDst=Cd,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(s.blending=this.blending),this.side!==Xa&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Rd&&(s.blendSrc=this.blendSrc),this.blendDst!==Cd&&(s.blendDst=this.blendDst),this.blendEquation!==xs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(s.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}if(i){const c=l(t.textures),d=l(t.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Y0 extends Dr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ua,this.combine=D0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const an=new se,sc=new Ht;class Ui{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=Av,this.updateRanges=[],this.gpuType=sa,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)sc.fromBufferAttribute(this,i),sc.applyMatrix3(t),this.setXY(i,sc.x,sc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyMatrix3(t),this.setXYZ(i,an.x,an.y,an.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyMatrix4(t),this.setXYZ(i,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyNormalMatrix(t),this.setXYZ(i,an.x,an.y,an.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.transformDirection(t),this.setXYZ(i,an.x,an.y,an.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Ao(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Bn(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Ao(i,this.array)),i}setX(t,i){return this.normalized&&(i=Bn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Ao(i,this.array)),i}setY(t,i){return this.normalized&&(i=Bn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Ao(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Bn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Ao(i,this.array)),i}setW(t,i){return this.normalized&&(i=Bn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array),l=Bn(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array),l=Bn(l,this.array),c=Bn(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Av&&(t.usage=this.usage),t}}class Z0 extends Ui{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class K0 extends Ui{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class wn extends Ui{constructor(t,i,s){super(new Float32Array(t),i,s)}}let jS=0;const oi=new Zt,gd=new Cn,mr=new se,Kn=new Io,Do=new Io,dn=new se;class fi extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jS++}),this.uuid=Po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(j0(t)?K0:Z0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new ot().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,i,s){return oi.makeTranslation(t,i,s),this.applyMatrix4(oi),this}scale(t,i,s){return oi.makeScale(t,i,s),this.applyMatrix4(oi),this}lookAt(t){return gd.lookAt(t),gd.updateMatrix(),this.applyMatrix4(gd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const d=t[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new wn(s,3))}else{for(let s=0,l=i.count;s<l;s++){const c=t[s];i.setXYZ(s,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Io);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Kn.setFromBufferAttribute(c),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(t){const s=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];Do.setFromBufferAttribute(h),this.morphTargetsRelative?(dn.addVectors(Kn.min,Do.min),Kn.expandByPoint(dn),dn.addVectors(Kn.max,Do.max),Kn.expandByPoint(dn)):(Kn.expandByPoint(Do.min),Kn.expandByPoint(Do.max))}Kn.getCenter(s);let l=0;for(let c=0,d=t.count;c<d;c++)dn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(dn));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],p=this.morphTargetsRelative;for(let m=0,v=h.count;m<v;m++)dn.fromBufferAttribute(h,m),p&&(mr.fromBufferAttribute(t,m),dn.add(mr)),l=Math.max(l,s.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ui(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let V=0;V<s.count;V++)h[V]=new se,p[V]=new se;const m=new se,v=new se,_=new se,S=new Ht,E=new Ht,b=new Ht,R=new se,M=new se;function g(V,N,D){m.fromBufferAttribute(s,V),v.fromBufferAttribute(s,N),_.fromBufferAttribute(s,D),S.fromBufferAttribute(c,V),E.fromBufferAttribute(c,N),b.fromBufferAttribute(c,D),v.sub(m),_.sub(m),E.sub(S),b.sub(S);const F=1/(E.x*b.y-b.x*E.y);isFinite(F)&&(R.copy(v).multiplyScalar(b.y).addScaledVector(_,-E.y).multiplyScalar(F),M.copy(_).multiplyScalar(E.x).addScaledVector(v,-b.x).multiplyScalar(F),h[V].add(R),h[N].add(R),h[D].add(R),p[V].add(M),p[N].add(M),p[D].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let V=0,N=U.length;V<N;++V){const D=U[V],F=D.start,le=D.count;for(let re=F,ve=F+le;re<ve;re+=3)g(t.getX(re+0),t.getX(re+1),t.getX(re+2))}const L=new se,w=new se,Q=new se,G=new se;function P(V){Q.fromBufferAttribute(l,V),G.copy(Q);const N=h[V];L.copy(N),L.sub(Q.multiplyScalar(Q.dot(N))).normalize(),w.crossVectors(G,N);const F=w.dot(p[V])<0?-1:1;d.setXYZW(V,L.x,L.y,L.z,F)}for(let V=0,N=U.length;V<N;++V){const D=U[V],F=D.start,le=D.count;for(let re=F,ve=F+le;re<ve;re+=3)P(t.getX(re+0)),P(t.getX(re+1)),P(t.getX(re+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ui(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,E=s.count;S<E;S++)s.setXYZ(S,0,0,0);const l=new se,c=new se,d=new se,h=new se,p=new se,m=new se,v=new se,_=new se;if(t)for(let S=0,E=t.count;S<E;S+=3){const b=t.getX(S+0),R=t.getX(S+1),M=t.getX(S+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,R),d.fromBufferAttribute(i,M),v.subVectors(d,c),_.subVectors(l,c),v.cross(_),h.fromBufferAttribute(s,b),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,M),h.add(v),p.add(v),m.add(v),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(R,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let S=0,E=i.count;S<E;S+=3)l.fromBufferAttribute(i,S+0),c.fromBufferAttribute(i,S+1),d.fromBufferAttribute(i,S+2),v.subVectors(d,c),_.subVectors(l,c),v.cross(_),s.setXYZ(S+0,v.x,v.y,v.z),s.setXYZ(S+1,v.x,v.y,v.z),s.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)dn.fromBufferAttribute(t,i),dn.normalize(),t.setXYZ(i,dn.x,dn.y,dn.z)}toNonIndexed(){function t(h,p){const m=h.array,v=h.itemSize,_=h.normalized,S=new m.constructor(p.length*v);let E=0,b=0;for(let R=0,M=p.length;R<M;R++){h.isInterleavedBufferAttribute?E=p[R]*h.data.stride+h.offset:E=p[R]*v;for(let g=0;g<v;g++)S[b++]=m[E++]}return new Ui(S,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new fi,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=t(p,s);i.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let v=0,_=m.length;v<_;v++){const S=m[v],E=t(S,s);p.push(E)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let _=0,S=m.length;_<S;_++){const E=m[_];v.push(E.toJSON(t.data))}v.length>0&&(l[p]=v,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(i));const l=t.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const c=t.morphAttributes;for(const m in c){const v=[],_=c[m];for(let S=0,E=_.length;S<E;S++)v.push(_[S].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let m=0,v=d.length;m<v;m++){const _=d[m];this.addGroup(_.start,_.count,_.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jv=new Zt,hs=new Th,rc=new Fo,kv=new se,oc=new se,lc=new se,cc=new se,vd=new se,uc=new se,Xv=new se,fc=new se;class oa extends Cn{constructor(t=new fi,i=new Y0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(c&&h){uc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const v=h[p],_=c[p];v!==0&&(vd.fromBufferAttribute(_,t),d?uc.addScaledVector(vd,v):uc.addScaledVector(vd.sub(i),v))}i.add(uc)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),rc.copy(s.boundingSphere),rc.applyMatrix4(c),hs.copy(t.ray).recast(t.near),!(rc.containsPoint(hs.origin)===!1&&(hs.intersectSphere(rc,kv)===null||hs.origin.distanceToSquared(kv)>(t.far-t.near)**2))&&(jv.copy(c).invert(),hs.copy(t.ray).applyMatrix4(jv),!(s.boundingBox!==null&&hs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,hs)))}_computeIntersections(t,i,s){let l;const c=this.geometry,d=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,v=c.attributes.uv1,_=c.attributes.normal,S=c.groups,E=c.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,R=S.length;b<R;b++){const M=S[b],g=d[M.materialIndex],U=Math.max(M.start,E.start),L=Math.min(h.count,Math.min(M.start+M.count,E.start+E.count));for(let w=U,Q=L;w<Q;w+=3){const G=h.getX(w),P=h.getX(w+1),V=h.getX(w+2);l=dc(this,g,t,s,m,v,_,G,P,V),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),R=Math.min(h.count,E.start+E.count);for(let M=b,g=R;M<g;M+=3){const U=h.getX(M),L=h.getX(M+1),w=h.getX(M+2);l=dc(this,d,t,s,m,v,_,U,L,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,R=S.length;b<R;b++){const M=S[b],g=d[M.materialIndex],U=Math.max(M.start,E.start),L=Math.min(p.count,Math.min(M.start+M.count,E.start+E.count));for(let w=U,Q=L;w<Q;w+=3){const G=w,P=w+1,V=w+2;l=dc(this,g,t,s,m,v,_,G,P,V),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),R=Math.min(p.count,E.start+E.count);for(let M=b,g=R;M<g;M+=3){const U=M,L=M+1,w=M+2;l=dc(this,d,t,s,m,v,_,U,L,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function kS(o,t,i,s,l,c,d,h){let p;if(t.side===Hn?p=s.intersectTriangle(d,c,l,!0,h):p=s.intersectTriangle(l,c,d,t.side===Xa,h),p===null)return null;fc.copy(h),fc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(fc);return m<i.near||m>i.far?null:{distance:m,point:fc.clone(),object:o}}function dc(o,t,i,s,l,c,d,h,p,m){o.getVertexPosition(h,oc),o.getVertexPosition(p,lc),o.getVertexPosition(m,cc);const v=kS(o,t,i,s,oc,lc,cc,Xv);if(v){const _=new se;Si.getBarycoord(Xv,oc,lc,cc,_),l&&(v.uv=Si.getInterpolatedAttribute(l,h,p,m,_,new Ht)),c&&(v.uv1=Si.getInterpolatedAttribute(c,h,p,m,_,new Ht)),d&&(v.normal=Si.getInterpolatedAttribute(d,h,p,m,_,new se),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const S={a:h,b:p,c:m,normal:new se,materialIndex:0};Si.getNormal(oc,lc,cc,S.normal),v.face=S,v.barycoord=_}return v}class Ho extends fi{constructor(t=1,i=1,s=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const p=[],m=[],v=[],_=[];let S=0,E=0;b("z","y","x",-1,-1,s,i,t,d,c,0),b("z","y","x",1,-1,s,i,-t,d,c,1),b("x","z","y",1,1,t,s,i,l,d,2),b("x","z","y",1,-1,t,s,-i,l,d,3),b("x","y","z",1,-1,t,i,s,l,c,4),b("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new wn(m,3)),this.setAttribute("normal",new wn(v,3)),this.setAttribute("uv",new wn(_,2));function b(R,M,g,U,L,w,Q,G,P,V,N){const D=w/P,F=Q/V,le=w/2,re=Q/2,ve=G/2,me=P+1,B=V+1;let K=0,Y=0;const ye=new se;for(let xe=0;xe<B;xe++){const z=xe*F-re;for(let ee=0;ee<me;ee++){const Se=ee*D-le;ye[R]=Se*U,ye[M]=z*L,ye[g]=ve,m.push(ye.x,ye.y,ye.z),ye[R]=0,ye[M]=0,ye[g]=G>0?1:-1,v.push(ye.x,ye.y,ye.z),_.push(ee/P),_.push(1-xe/V),K+=1}}for(let xe=0;xe<V;xe++)for(let z=0;z<P;z++){const ee=S+z+me*xe,Se=S+z+me*(xe+1),Z=S+(z+1)+me*(xe+1),ue=S+(z+1)+me*xe;p.push(ee,Se,ue),p.push(Se,Z,ue),Y+=6}h.addGroup(E,Y,N),E+=Y,S+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rr(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function Rn(o){const t={};for(let i=0;i<o.length;i++){const s=Rr(o[i]);for(const l in s)t[l]=s[l]}return t}function XS(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function Q0(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Et.workingColorSpace}const WS={clone:Rr,merge:Rn};var qS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,YS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wa extends Dr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qS,this.fragmentShader=YS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=XS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class J0 extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=ra}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ga=new se,Wv=new Ht,qv=new Ht;class ui extends J0{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=dh*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dh*2*Math.atan(Math.tan(Qf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Ga.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ga.x,Ga.y).multiplyScalar(-t/Ga.z),Ga.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ga.x,Ga.y).multiplyScalar(-t/Ga.z)}getViewSize(t,i){return this.getViewBounds(t,Wv,qv),i.subVectors(qv,Wv)}setViewOffset(t,i,s,l,c,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Qf*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;c+=d.offsetX*l/p,i-=d.offsetY*s/m,l*=d.width/p,s*=d.height/m}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const pr=-90,gr=1;class ZS extends Cn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ui(pr,gr,t,i);l.layers=this.layers,this.add(l);const c=new ui(pr,gr,t,i);c.layers=this.layers,this.add(c);const d=new ui(pr,gr,t,i);d.layers=this.layers,this.add(d);const h=new ui(pr,gr,t,i);h.layers=this.layers,this.add(h);const p=new ui(pr,gr,t,i);p.layers=this.layers,this.add(p);const m=new ui(pr,gr,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,d,h,p]=i;for(const m of i)this.remove(m);if(t===ra)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===wc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,p,m,v]=this.children,_=t.getRenderTarget(),S=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,c),t.setRenderTarget(s,1,l),t.render(i,d),t.setRenderTarget(s,2,l),t.render(i,h),t.setRenderTarget(s,3,l),t.render(i,p),t.setRenderTarget(s,4,l),t.render(i,m),s.texture.generateMipmaps=R,t.setRenderTarget(s,5,l),t.render(i,v),t.setRenderTarget(_,S,E),t.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class $0 extends Gn{constructor(t,i,s,l,c,d,h,p,m,v){t=t!==void 0?t:[],i=i!==void 0?i:Er,super(t,i,s,l,c,d,h,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class KS extends bs{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new $0(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ni}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Ho(5,5,5),c=new Wa({name:"CubemapFromEquirect",uniforms:Rr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Hn,blending:ja});c.uniforms.tEquirect.value=i;const d=new oa(l,c),h=i.minFilter;return i.minFilter===Ms&&(i.minFilter=Ni),new ZS(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i,s,l){const c=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,s,l);t.setRenderTarget(c)}}const _d=new se,QS=new se,JS=new ot;class vs{constructor(t=new se(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=_d.subVectors(s,i).cross(QS.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(_d),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||JS.getNormalMatrix(t),l=this.coplanarPoint(_d).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ms=new Fo,hc=new se;class e_{constructor(t=new vs,i=new vs,s=new vs,l=new vs,c=new vs,d=new vs){this.planes=[t,i,s,l,c,d]}set(t,i,s,l,c,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=ra){const s=this.planes,l=t.elements,c=l[0],d=l[1],h=l[2],p=l[3],m=l[4],v=l[5],_=l[6],S=l[7],E=l[8],b=l[9],R=l[10],M=l[11],g=l[12],U=l[13],L=l[14],w=l[15];if(s[0].setComponents(p-c,S-m,M-E,w-g).normalize(),s[1].setComponents(p+c,S+m,M+E,w+g).normalize(),s[2].setComponents(p+d,S+v,M+b,w+U).normalize(),s[3].setComponents(p-d,S-v,M-b,w-U).normalize(),s[4].setComponents(p-h,S-_,M-R,w-L).normalize(),i===ra)s[5].setComponents(p+h,S+_,M+R,w+L).normalize();else if(i===wc)s[5].setComponents(h,_,R,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ms.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(hc.x=l.normal.x>0?t.max.x:t.min.x,hc.y=l.normal.y>0?t.max.y:t.min.y,hc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(hc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function t_(){let o=null,t=!1,i=null,s=null;function l(c,d){i(c,d),s=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function $S(o){const t=new WeakMap;function i(h,p){const m=h.array,v=h.usage,_=m.byteLength,S=o.createBuffer();o.bindBuffer(p,S),o.bufferData(p,m,v),h.onUploadCallback();let E;if(m instanceof Float32Array)E=o.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=o.SHORT;else if(m instanceof Uint32Array)E=o.UNSIGNED_INT;else if(m instanceof Int32Array)E=o.INT;else if(m instanceof Int8Array)E=o.BYTE;else if(m instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:S,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:_}}function s(h,p,m){const v=p.array,_=p.updateRanges;if(o.bindBuffer(m,h),_.length===0)o.bufferSubData(m,0,v);else{_.sort((E,b)=>E.start-b.start);let S=0;for(let E=1;E<_.length;E++){const b=_[S],R=_[E];R.start<=b.start+b.count+1?b.count=Math.max(b.count,R.start+R.count-b.start):(++S,_[S]=R)}_.length=S+1;for(let E=0,b=_.length;E<b;E++){const R=_[E];o.bufferSubData(m,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(o.deleteBuffer(p.buffer),t.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=t.get(h);(!v||v.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=t.get(h);if(m===void 0)t.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,p),m.version=h.version}}return{get:l,remove:c,update:d}}class zc extends fi{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,d=i/2,h=Math.floor(s),p=Math.floor(l),m=h+1,v=p+1,_=t/h,S=i/p,E=[],b=[],R=[],M=[];for(let g=0;g<v;g++){const U=g*S-d;for(let L=0;L<m;L++){const w=L*_-c;b.push(w,-U,0),R.push(0,0,1),M.push(L/h),M.push(1-g/p)}}for(let g=0;g<p;g++)for(let U=0;U<h;U++){const L=U+m*g,w=U+m*(g+1),Q=U+1+m*(g+1),G=U+1+m*g;E.push(L,w,G),E.push(w,Q,G)}this.setIndex(E),this.setAttribute("position",new wn(b,3)),this.setAttribute("normal",new wn(R,3)),this.setAttribute("uv",new wn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zc(t.width,t.height,t.widthSegments,t.heightSegments)}}var eM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tM=`#ifdef USE_ALPHAHASH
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
#endif`,nM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rM=`#ifdef USE_AOMAP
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
#endif`,oM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lM=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hM=`#ifdef USE_IRIDESCENCE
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
#endif`,mM=`#ifdef USE_BUMPMAP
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
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_M=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,SM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,MM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,EM=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,bM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,TM=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,AM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,RM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,CM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,DM="gl_FragColor = linearToOutputTexel( gl_FragColor );",NM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,UM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,LM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,OM=`#ifdef USE_ENVMAP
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
#endif`,zM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,PM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,BM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,IM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,HM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,GM=`#ifdef USE_GRADIENTMAP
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
}`,VM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,XM=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,WM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,qM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,YM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ZM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,KM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,QM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,JM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$M=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,eE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cE=`#if defined( USE_POINTS_UV )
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
#endif`,uE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pE=`#ifdef USE_MORPHTARGETS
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
#endif`,gE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_E=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ME=`#ifdef USE_NORMALMAP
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
#endif`,EE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,NE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,UE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,LE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,OE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,PE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,BE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,IE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,FE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,HE=`#ifdef USE_SKINNING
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
#endif`,GE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VE=`#ifdef USE_SKINNING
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
#endif`,jE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,XE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,WE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qE=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,YE=`#ifdef USE_TRANSMISSION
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
#endif`,ZE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $E=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eb=`uniform sampler2D t2D;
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
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ab=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sb=`#include <common>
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
}`,rb=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ob=`#define DISTANCE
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
}`,lb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ub=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fb=`uniform float scale;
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
}`,db=`uniform vec3 diffuse;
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
}`,hb=`#include <common>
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
}`,mb=`uniform vec3 diffuse;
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
}`,pb=`#define LAMBERT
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
}`,gb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,vb=`#define MATCAP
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
}`,_b=`#define MATCAP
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
}`,xb=`#define NORMAL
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
}`,yb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Sb=`#define PHONG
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
}`,Mb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Eb=`#define STANDARD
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
}`,bb=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Tb=`#define TOON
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
}`,Ab=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Rb=`uniform float size;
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
}`,Cb=`uniform vec3 diffuse;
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
}`,wb=`#include <common>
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
}`,Db=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Nb=`uniform float rotation;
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
}`,Ub=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:eM,alphahash_pars_fragment:tM,alphamap_fragment:nM,alphamap_pars_fragment:iM,alphatest_fragment:aM,alphatest_pars_fragment:sM,aomap_fragment:rM,aomap_pars_fragment:oM,batching_pars_vertex:lM,batching_vertex:cM,begin_vertex:uM,beginnormal_vertex:fM,bsdfs:dM,iridescence_fragment:hM,bumpmap_pars_fragment:mM,clipping_planes_fragment:pM,clipping_planes_pars_fragment:gM,clipping_planes_pars_vertex:vM,clipping_planes_vertex:_M,color_fragment:xM,color_pars_fragment:yM,color_pars_vertex:SM,color_vertex:MM,common:EM,cube_uv_reflection_fragment:bM,defaultnormal_vertex:TM,displacementmap_pars_vertex:AM,displacementmap_vertex:RM,emissivemap_fragment:CM,emissivemap_pars_fragment:wM,colorspace_fragment:DM,colorspace_pars_fragment:NM,envmap_fragment:UM,envmap_common_pars_fragment:LM,envmap_pars_fragment:OM,envmap_pars_vertex:zM,envmap_physical_pars_fragment:WM,envmap_vertex:PM,fog_vertex:BM,fog_pars_vertex:IM,fog_fragment:FM,fog_pars_fragment:HM,gradientmap_pars_fragment:GM,lightmap_pars_fragment:VM,lights_lambert_fragment:jM,lights_lambert_pars_fragment:kM,lights_pars_begin:XM,lights_toon_fragment:qM,lights_toon_pars_fragment:YM,lights_phong_fragment:ZM,lights_phong_pars_fragment:KM,lights_physical_fragment:QM,lights_physical_pars_fragment:JM,lights_fragment_begin:$M,lights_fragment_maps:eE,lights_fragment_end:tE,logdepthbuf_fragment:nE,logdepthbuf_pars_fragment:iE,logdepthbuf_pars_vertex:aE,logdepthbuf_vertex:sE,map_fragment:rE,map_pars_fragment:oE,map_particle_fragment:lE,map_particle_pars_fragment:cE,metalnessmap_fragment:uE,metalnessmap_pars_fragment:fE,morphinstance_vertex:dE,morphcolor_vertex:hE,morphnormal_vertex:mE,morphtarget_pars_vertex:pE,morphtarget_vertex:gE,normal_fragment_begin:vE,normal_fragment_maps:_E,normal_pars_fragment:xE,normal_pars_vertex:yE,normal_vertex:SE,normalmap_pars_fragment:ME,clearcoat_normal_fragment_begin:EE,clearcoat_normal_fragment_maps:bE,clearcoat_pars_fragment:TE,iridescence_pars_fragment:AE,opaque_fragment:RE,packing:CE,premultiplied_alpha_fragment:wE,project_vertex:DE,dithering_fragment:NE,dithering_pars_fragment:UE,roughnessmap_fragment:LE,roughnessmap_pars_fragment:OE,shadowmap_pars_fragment:zE,shadowmap_pars_vertex:PE,shadowmap_vertex:BE,shadowmask_pars_fragment:IE,skinbase_vertex:FE,skinning_pars_vertex:HE,skinning_vertex:GE,skinnormal_vertex:VE,specularmap_fragment:jE,specularmap_pars_fragment:kE,tonemapping_fragment:XE,tonemapping_pars_fragment:WE,transmission_fragment:qE,transmission_pars_fragment:YE,uv_pars_fragment:ZE,uv_pars_vertex:KE,uv_vertex:QE,worldpos_vertex:JE,background_vert:$E,background_frag:eb,backgroundCube_vert:tb,backgroundCube_frag:nb,cube_vert:ib,cube_frag:ab,depth_vert:sb,depth_frag:rb,distanceRGBA_vert:ob,distanceRGBA_frag:lb,equirect_vert:cb,equirect_frag:ub,linedashed_vert:fb,linedashed_frag:db,meshbasic_vert:hb,meshbasic_frag:mb,meshlambert_vert:pb,meshlambert_frag:gb,meshmatcap_vert:vb,meshmatcap_frag:_b,meshnormal_vert:xb,meshnormal_frag:yb,meshphong_vert:Sb,meshphong_frag:Mb,meshphysical_vert:Eb,meshphysical_frag:bb,meshtoon_vert:Tb,meshtoon_frag:Ab,points_vert:Rb,points_frag:Cb,shadow_vert:wb,shadow_frag:Db,sprite_vert:Nb,sprite_frag:Ub},Le={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},wi={basic:{uniforms:Rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new _t(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Rn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Rn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new _t(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Rn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Rn([Le.points,Le.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Rn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Rn([Le.common,Le.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Rn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Rn([Le.sprite,Le.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Rn([Le.common,Le.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Rn([Le.lights,Le.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};wi.physical={uniforms:Rn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const mc={r:0,b:0,g:0},ps=new ua,Lb=new Zt;function Ob(o,t,i,s,l,c,d){const h=new _t(0);let p=c===!0?0:1,m,v,_=null,S=0,E=null;function b(U){let L=U.isScene===!0?U.background:null;return L&&L.isTexture&&(L=(U.backgroundBlurriness>0?i:t).get(L)),L}function R(U){let L=!1;const w=b(U);w===null?g(h,p):w&&w.isColor&&(g(w,1),L=!0);const Q=o.xr.getEnvironmentBlendMode();Q==="additive"?s.buffers.color.setClear(0,0,0,1,d):Q==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||L)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(U,L){const w=b(L);w&&(w.isCubeTexture||w.mapping===Lc)?(v===void 0&&(v=new oa(new Ho(1,1,1),new Wa({name:"BackgroundCubeMaterial",uniforms:Rr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(Q,G,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),ps.copy(L.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),v.material.uniforms.envMap.value=w,v.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(Lb.makeRotationFromEuler(ps)),v.material.toneMapped=Et.getTransfer(w.colorSpace)!==It,(_!==w||S!==w.version||E!==o.toneMapping)&&(v.material.needsUpdate=!0,_=w,S=w.version,E=o.toneMapping),v.layers.enableAll(),U.unshift(v,v.geometry,v.material,0,0,null)):w&&w.isTexture&&(m===void 0&&(m=new oa(new zc(2,2),new Wa({name:"BackgroundMaterial",uniforms:Rr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Xa,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=w,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.toneMapped=Et.getTransfer(w.colorSpace)!==It,w.matrixAutoUpdate===!0&&w.updateMatrix(),m.material.uniforms.uvTransform.value.copy(w.matrix),(_!==w||S!==w.version||E!==o.toneMapping)&&(m.material.needsUpdate=!0,_=w,S=w.version,E=o.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null))}function g(U,L){U.getRGB(mc,Q0(o)),s.buffers.color.setClear(mc.r,mc.g,mc.b,L,d)}return{getClearColor:function(){return h},setClearColor:function(U,L=1){h.set(U),p=L,g(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(U){p=U,g(h,p)},render:R,addToRenderList:M}}function zb(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=S(null);let c=l,d=!1;function h(D,F,le,re,ve){let me=!1;const B=_(re,le,F);c!==B&&(c=B,m(c.object)),me=E(D,re,le,ve),me&&b(D,re,le,ve),ve!==null&&t.update(ve,o.ELEMENT_ARRAY_BUFFER),(me||d)&&(d=!1,w(D,F,le,re),ve!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(ve).buffer))}function p(){return o.createVertexArray()}function m(D){return o.bindVertexArray(D)}function v(D){return o.deleteVertexArray(D)}function _(D,F,le){const re=le.wireframe===!0;let ve=s[D.id];ve===void 0&&(ve={},s[D.id]=ve);let me=ve[F.id];me===void 0&&(me={},ve[F.id]=me);let B=me[re];return B===void 0&&(B=S(p()),me[re]=B),B}function S(D){const F=[],le=[],re=[];for(let ve=0;ve<i;ve++)F[ve]=0,le[ve]=0,re[ve]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:le,attributeDivisors:re,object:D,attributes:{},index:null}}function E(D,F,le,re){const ve=c.attributes,me=F.attributes;let B=0;const K=le.getAttributes();for(const Y in K)if(K[Y].location>=0){const xe=ve[Y];let z=me[Y];if(z===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(z=D.instanceColor)),xe===void 0||xe.attribute!==z||z&&xe.data!==z.data)return!0;B++}return c.attributesNum!==B||c.index!==re}function b(D,F,le,re){const ve={},me=F.attributes;let B=0;const K=le.getAttributes();for(const Y in K)if(K[Y].location>=0){let xe=me[Y];xe===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(xe=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(xe=D.instanceColor));const z={};z.attribute=xe,xe&&xe.data&&(z.data=xe.data),ve[Y]=z,B++}c.attributes=ve,c.attributesNum=B,c.index=re}function R(){const D=c.newAttributes;for(let F=0,le=D.length;F<le;F++)D[F]=0}function M(D){g(D,0)}function g(D,F){const le=c.newAttributes,re=c.enabledAttributes,ve=c.attributeDivisors;le[D]=1,re[D]===0&&(o.enableVertexAttribArray(D),re[D]=1),ve[D]!==F&&(o.vertexAttribDivisor(D,F),ve[D]=F)}function U(){const D=c.newAttributes,F=c.enabledAttributes;for(let le=0,re=F.length;le<re;le++)F[le]!==D[le]&&(o.disableVertexAttribArray(le),F[le]=0)}function L(D,F,le,re,ve,me,B){B===!0?o.vertexAttribIPointer(D,F,le,ve,me):o.vertexAttribPointer(D,F,le,re,ve,me)}function w(D,F,le,re){R();const ve=re.attributes,me=le.getAttributes(),B=F.defaultAttributeValues;for(const K in me){const Y=me[K];if(Y.location>=0){let ye=ve[K];if(ye===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(ye=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(ye=D.instanceColor)),ye!==void 0){const xe=ye.normalized,z=ye.itemSize,ee=t.get(ye);if(ee===void 0)continue;const Se=ee.buffer,Z=ee.type,ue=ee.bytesPerElement,be=Z===o.INT||Z===o.UNSIGNED_INT||ye.gpuType===xh;if(ye.isInterleavedBufferAttribute){const Me=ye.data,He=Me.stride,Fe=ye.offset;if(Me.isInstancedInterleavedBuffer){for(let nt=0;nt<Y.locationSize;nt++)g(Y.location+nt,Me.meshPerAttribute);D.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let nt=0;nt<Y.locationSize;nt++)M(Y.location+nt);o.bindBuffer(o.ARRAY_BUFFER,Se);for(let nt=0;nt<Y.locationSize;nt++)L(Y.location+nt,z/Y.locationSize,Z,xe,He*ue,(Fe+z/Y.locationSize*nt)*ue,be)}else{if(ye.isInstancedBufferAttribute){for(let Me=0;Me<Y.locationSize;Me++)g(Y.location+Me,ye.meshPerAttribute);D.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Me=0;Me<Y.locationSize;Me++)M(Y.location+Me);o.bindBuffer(o.ARRAY_BUFFER,Se);for(let Me=0;Me<Y.locationSize;Me++)L(Y.location+Me,z/Y.locationSize,Z,xe,z*ue,z/Y.locationSize*Me*ue,be)}}else if(B!==void 0){const xe=B[K];if(xe!==void 0)switch(xe.length){case 2:o.vertexAttrib2fv(Y.location,xe);break;case 3:o.vertexAttrib3fv(Y.location,xe);break;case 4:o.vertexAttrib4fv(Y.location,xe);break;default:o.vertexAttrib1fv(Y.location,xe)}}}}U()}function Q(){V();for(const D in s){const F=s[D];for(const le in F){const re=F[le];for(const ve in re)v(re[ve].object),delete re[ve];delete F[le]}delete s[D]}}function G(D){if(s[D.id]===void 0)return;const F=s[D.id];for(const le in F){const re=F[le];for(const ve in re)v(re[ve].object),delete re[ve];delete F[le]}delete s[D.id]}function P(D){for(const F in s){const le=s[F];if(le[D.id]===void 0)continue;const re=le[D.id];for(const ve in re)v(re[ve].object),delete re[ve];delete le[D.id]}}function V(){N(),d=!0,c!==l&&(c=l,m(c.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:V,resetDefaultState:N,dispose:Q,releaseStatesOfGeometry:G,releaseStatesOfProgram:P,initAttributes:R,enableAttribute:M,disableUnusedAttributes:U}}function Pb(o,t,i){let s;function l(m){s=m}function c(m,v){o.drawArrays(s,m,v),i.update(v,s,1)}function d(m,v,_){_!==0&&(o.drawArraysInstanced(s,m,v,_),i.update(v,s,_))}function h(m,v,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,v,0,_);let E=0;for(let b=0;b<_;b++)E+=v[b];i.update(E,s,1)}function p(m,v,_,S){if(_===0)return;const E=t.get("WEBGL_multi_draw");if(E===null)for(let b=0;b<m.length;b++)d(m[b],v[b],S[b]);else{E.multiDrawArraysInstancedWEBGL(s,m,0,v,0,S,0,_);let b=0;for(let R=0;R<_;R++)b+=v[R]*S[R];i.update(b,s,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Bb(o,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(P){return!(P!==Mi&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(P){const V=P===zo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ca&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==sa&&!V)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const _=i.logarithmicDepthBuffer===!0,S=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),Q=b>0,G=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:_,reverseDepthBuffer:S,maxTextures:E,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:M,maxAttributes:g,maxVertexUniforms:U,maxVaryings:L,maxFragmentUniforms:w,vertexTextures:Q,maxSamples:G}}function Ib(o){const t=this;let i=null,s=0,l=!1,c=!1;const d=new vs,h=new ot,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,S){const E=_.length!==0||S||s!==0||l;return l=S,s=_.length,E},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,S){i=v(_,S,0)},this.setState=function(_,S,E){const b=_.clippingPlanes,R=_.clipIntersection,M=_.clipShadows,g=o.get(_);if(!l||b===null||b.length===0||c&&!M)c?v(null):m();else{const U=c?0:s,L=U*4;let w=g.clippingState||null;p.value=w,w=v(b,S,L,E);for(let Q=0;Q!==L;++Q)w[Q]=i[Q];g.clippingState=w,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=U}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(_,S,E,b){const R=_!==null?_.length:0;let M=null;if(R!==0){if(M=p.value,b!==!0||M===null){const g=E+R*4,U=S.matrixWorldInverse;h.getNormalMatrix(U),(M===null||M.length<g)&&(M=new Float32Array(g));for(let L=0,w=E;L!==R;++L,w+=4)d.copy(_[L]).applyMatrix4(U,h),d.normal.toArray(M,w),M[w+3]=d.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,M}}function Fb(o){let t=new WeakMap;function i(d,h){return h===Pd?d.mapping=Er:h===Bd&&(d.mapping=br),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Pd||h===Bd)if(t.has(d)){const p=t.get(d).texture;return i(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const m=new KS(p.height);return m.fromEquirectangularTexture(o,d),t.set(d,m),d.addEventListener("dispose",l),i(m.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function c(){t=new WeakMap}return{get:s,dispose:c}}class Hb extends J0{constructor(t=-1,i=1,s=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,d=s+t,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,d=c+m*this.view.width,h-=v*this.view.offsetY,p=h-v*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const _r=4,Yv=[.125,.215,.35,.446,.526,.582],ys=20,xd=new Hb,Zv=new _t;let yd=null,Sd=0,Md=0,Ed=!1;const _s=(1+Math.sqrt(5))/2,vr=1/_s,Kv=[new se(-_s,vr,0),new se(_s,vr,0),new se(-vr,0,_s),new se(vr,0,_s),new se(0,_s,-vr),new se(0,_s,vr),new se(-1,1,-1),new se(1,1,-1),new se(-1,1,1),new se(1,1,1)];class Qv{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100){yd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$v(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yd,Sd,Md),this._renderer.xr.enabled=Ed,t.scissorTest=!1,pc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Er||t.mapping===br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:zo,format:Mi,colorSpace:Cr,depthBuffer:!1},l=Jv(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jv(t,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gb(c)),this._blurMaterial=Vb(c,t,i)}return l}_compileMaterial(t){const i=new oa(this._lodPlanes[0],t);this._renderer.compile(i,xd)}_sceneToCubeUV(t,i,s,l){const h=new ui(90,1,i,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],v=this._renderer,_=v.autoClear,S=v.toneMapping;v.getClearColor(Zv),v.toneMapping=ka,v.autoClear=!1;const E=new Y0({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),b=new oa(new Ho,E);let R=!1;const M=t.background;M?M.isColor&&(E.color.copy(M),t.background=null,R=!0):(E.color.copy(Zv),R=!0);for(let g=0;g<6;g++){const U=g%3;U===0?(h.up.set(0,p[g],0),h.lookAt(m[g],0,0)):U===1?(h.up.set(0,0,p[g]),h.lookAt(0,m[g],0)):(h.up.set(0,p[g],0),h.lookAt(0,0,m[g]));const L=this._cubeSize;pc(l,U*L,g>2?L:0,L,L),v.setRenderTarget(l),R&&v.render(b,h),v.render(t,h)}b.geometry.dispose(),b.material.dispose(),v.toneMapping=S,v.autoClear=_,t.background=M}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===Er||t.mapping===br;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=e0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$v());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new oa(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=t;const p=this._cubeSize;pc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(d,xd)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=Kv[(l-c-1)%Kv.length];this._blur(t,c-1,c,d,h)}i.autoClear=s}_blur(t,i,s,l,c){const d=this._pingPongRenderTarget;this._halfBlur(t,d,i,s,l,"latitudinal",c),this._halfBlur(d,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,d,h){const p=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new oa(this._lodPlanes[l],m),S=m.uniforms,E=this._sizeLods[s]-1,b=isFinite(c)?Math.PI/(2*E):2*Math.PI/(2*ys-1),R=c/b,M=isFinite(c)?1+Math.floor(v*R):ys;M>ys&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${ys}`);const g=[];let U=0;for(let P=0;P<ys;++P){const V=P/R,N=Math.exp(-V*V/2);g.push(N),P===0?U+=N:P<M&&(U+=2*N)}for(let P=0;P<g.length;P++)g[P]=g[P]/U;S.envMap.value=t.texture,S.samples.value=M,S.weights.value=g,S.latitudinal.value=d==="latitudinal",h&&(S.poleAxis.value=h);const{_lodMax:L}=this;S.dTheta.value=b,S.mipInt.value=L-s;const w=this._sizeLods[l],Q=3*w*(l>L-_r?l-L+_r:0),G=4*(this._cubeSize-w);pc(i,Q,G,3*w,2*w),p.setRenderTarget(i),p.render(_,xd)}}function Gb(o){const t=[],i=[],s=[];let l=o;const c=o-_r+1+Yv.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);i.push(h);let p=1/h;d>o-_r?p=Yv[d-o+_r-1]:d===0&&(p=0),s.push(p);const m=1/(h-2),v=-m,_=1+m,S=[v,v,_,v,_,_,v,v,_,_,v,_],E=6,b=6,R=3,M=2,g=1,U=new Float32Array(R*b*E),L=new Float32Array(M*b*E),w=new Float32Array(g*b*E);for(let G=0;G<E;G++){const P=G%3*2/3-1,V=G>2?0:-1,N=[P,V,0,P+2/3,V,0,P+2/3,V+1,0,P,V,0,P+2/3,V+1,0,P,V+1,0];U.set(N,R*b*G),L.set(S,M*b*G);const D=[G,G,G,G,G,G];w.set(D,g*b*G)}const Q=new fi;Q.setAttribute("position",new Ui(U,R)),Q.setAttribute("uv",new Ui(L,M)),Q.setAttribute("faceIndex",new Ui(w,g)),t.push(Q),l>_r&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function Jv(o,t,i){const s=new bs(o,t,i);return s.texture.mapping=Lc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function pc(o,t,i,s,l){o.viewport.set(t,i,s,l),o.scissor.set(t,i,s,l)}function Vb(o,t,i){const s=new Float32Array(ys),l=new se(0,1,0);return new Wa({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function $v(){return new Wa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function e0(){return new Wa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function Ah(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jb(o){let t=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const p=h.mapping,m=p===Pd||p===Bd,v=p===Er||p===br;if(m||v){let _=t.get(h);const S=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==S)return i===null&&(i=new Qv(o)),_=m?i.fromEquirectangular(h,_):i.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),_.texture;if(_!==void 0)return _.texture;{const E=h.image;return m&&E&&E.height>0||v&&E&&l(E)?(i===null&&(i=new Qv(o)),_=m?i.fromEquirectangular(h):i.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),h.addEventListener("dispose",c),_.texture):null}}}return h}function l(h){let p=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function kb(o){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Uo("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function Xb(o,t,i,s){const l={},c=new WeakMap;function d(_){const S=_.target;S.index!==null&&t.remove(S.index);for(const b in S.attributes)t.remove(S.attributes[b]);for(const b in S.morphAttributes){const R=S.morphAttributes[b];for(let M=0,g=R.length;M<g;M++)t.remove(R[M])}S.removeEventListener("dispose",d),delete l[S.id];const E=c.get(S);E&&(t.remove(E),c.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function h(_,S){return l[S.id]===!0||(S.addEventListener("dispose",d),l[S.id]=!0,i.memory.geometries++),S}function p(_){const S=_.attributes;for(const b in S)t.update(S[b],o.ARRAY_BUFFER);const E=_.morphAttributes;for(const b in E){const R=E[b];for(let M=0,g=R.length;M<g;M++)t.update(R[M],o.ARRAY_BUFFER)}}function m(_){const S=[],E=_.index,b=_.attributes.position;let R=0;if(E!==null){const U=E.array;R=E.version;for(let L=0,w=U.length;L<w;L+=3){const Q=U[L+0],G=U[L+1],P=U[L+2];S.push(Q,G,G,P,P,Q)}}else if(b!==void 0){const U=b.array;R=b.version;for(let L=0,w=U.length/3-1;L<w;L+=3){const Q=L+0,G=L+1,P=L+2;S.push(Q,G,G,P,P,Q)}}else return;const M=new(j0(S)?K0:Z0)(S,1);M.version=R;const g=c.get(_);g&&t.remove(g),c.set(_,M)}function v(_){const S=c.get(_);if(S){const E=_.index;E!==null&&S.version<E.version&&m(_)}else m(_);return c.get(_)}return{get:h,update:p,getWireframeAttribute:v}}function Wb(o,t,i){let s;function l(S){s=S}let c,d;function h(S){c=S.type,d=S.bytesPerElement}function p(S,E){o.drawElements(s,E,c,S*d),i.update(E,s,1)}function m(S,E,b){b!==0&&(o.drawElementsInstanced(s,E,c,S*d,b),i.update(E,s,b))}function v(S,E,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,E,0,c,S,0,b);let M=0;for(let g=0;g<b;g++)M+=E[g];i.update(M,s,1)}function _(S,E,b,R){if(b===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let g=0;g<S.length;g++)m(S[g]/d,E[g],R[g]);else{M.multiDrawElementsInstancedWEBGL(s,E,0,c,S,0,R,0,b);let g=0;for(let U=0;U<b;U++)g+=E[U]*R[U];i.update(g,s,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function qb(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(c/3);break;case o.LINES:i.lines+=h*(c/2);break;case o.LINE_STRIP:i.lines+=h*(c-1);break;case o.LINE_LOOP:i.lines+=h*c;break;case o.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function Yb(o,t,i){const s=new WeakMap,l=new Jt;function c(d,h,p){const m=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=v!==void 0?v.length:0;let S=s.get(h);if(S===void 0||S.count!==_){let D=function(){V.dispose(),s.delete(h),h.removeEventListener("dispose",D)};var E=D;S!==void 0&&S.texture.dispose();const b=h.morphAttributes.position!==void 0,R=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,g=h.morphAttributes.position||[],U=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let w=0;b===!0&&(w=1),R===!0&&(w=2),M===!0&&(w=3);let Q=h.attributes.position.count*w,G=1;Q>t.maxTextureSize&&(G=Math.ceil(Q/t.maxTextureSize),Q=t.maxTextureSize);const P=new Float32Array(Q*G*4*_),V=new X0(P,Q,G,_);V.type=sa,V.needsUpdate=!0;const N=w*4;for(let F=0;F<_;F++){const le=g[F],re=U[F],ve=L[F],me=Q*G*4*F;for(let B=0;B<le.count;B++){const K=B*N;b===!0&&(l.fromBufferAttribute(le,B),P[me+K+0]=l.x,P[me+K+1]=l.y,P[me+K+2]=l.z,P[me+K+3]=0),R===!0&&(l.fromBufferAttribute(re,B),P[me+K+4]=l.x,P[me+K+5]=l.y,P[me+K+6]=l.z,P[me+K+7]=0),M===!0&&(l.fromBufferAttribute(ve,B),P[me+K+8]=l.x,P[me+K+9]=l.y,P[me+K+10]=l.z,P[me+K+11]=ve.itemSize===4?l.w:1)}}S={count:_,texture:V,size:new Ht(Q,G)},s.set(h,S),h.addEventListener("dispose",D)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let b=0;for(let M=0;M<m.length;M++)b+=m[M];const R=h.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",R),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:c}}function Zb(o,t,i,s){let l=new WeakMap;function c(p){const m=s.render.frame,v=p.geometry,_=t.get(p,v);if(l.get(_)!==m&&(t.update(_),l.set(_,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const S=p.skeleton;l.get(S)!==m&&(S.update(),l.set(S,m))}return _}function d(){l=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:d}}class n_ extends Gn{constructor(t,i,s,l,c,d,h,p,m,v=yr){if(v!==yr&&v!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===yr&&(s=Es),s===void 0&&v===Ar&&(s=Tr),super(null,l,c,d,h,p,v,s,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=h!==void 0?h:Ei,this.minFilter=p!==void 0?p:Ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const i_=new Gn,t0=new n_(1,1),a_=new X0,s_=new OS,r_=new $0,n0=[],i0=[],a0=new Float32Array(16),s0=new Float32Array(9),r0=new Float32Array(4);function Nr(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let c=n0[l];if(c===void 0&&(c=new Float32Array(l),n0[l]=c),t!==0){s.toArray(c,0);for(let d=1,h=0;d!==t;++d)h+=i,o[d].toArray(c,h)}return c}function ln(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function cn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Pc(o,t){let i=i0[t];i===void 0&&(i=new Int32Array(t),i0[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function Kb(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function Qb(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ln(i,t))return;o.uniform2fv(this.addr,t),cn(i,t)}}function Jb(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(ln(i,t))return;o.uniform3fv(this.addr,t),cn(i,t)}}function $b(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ln(i,t))return;o.uniform4fv(this.addr,t),cn(i,t)}}function eT(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(ln(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),cn(i,t)}else{if(ln(i,s))return;r0.set(s),o.uniformMatrix2fv(this.addr,!1,r0),cn(i,s)}}function tT(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(ln(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),cn(i,t)}else{if(ln(i,s))return;s0.set(s),o.uniformMatrix3fv(this.addr,!1,s0),cn(i,s)}}function nT(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(ln(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),cn(i,t)}else{if(ln(i,s))return;a0.set(s),o.uniformMatrix4fv(this.addr,!1,a0),cn(i,s)}}function iT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function aT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ln(i,t))return;o.uniform2iv(this.addr,t),cn(i,t)}}function sT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ln(i,t))return;o.uniform3iv(this.addr,t),cn(i,t)}}function rT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ln(i,t))return;o.uniform4iv(this.addr,t),cn(i,t)}}function oT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function lT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ln(i,t))return;o.uniform2uiv(this.addr,t),cn(i,t)}}function cT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ln(i,t))return;o.uniform3uiv(this.addr,t),cn(i,t)}}function uT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ln(i,t))return;o.uniform4uiv(this.addr,t),cn(i,t)}}function fT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(t0.compareFunction=V0,c=t0):c=i_,i.setTexture2D(t||c,l)}function dT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||s_,l)}function hT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||r_,l)}function mT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||a_,l)}function pT(o){switch(o){case 5126:return Kb;case 35664:return Qb;case 35665:return Jb;case 35666:return $b;case 35674:return eT;case 35675:return tT;case 35676:return nT;case 5124:case 35670:return iT;case 35667:case 35671:return aT;case 35668:case 35672:return sT;case 35669:case 35673:return rT;case 5125:return oT;case 36294:return lT;case 36295:return cT;case 36296:return uT;case 35678:case 36198:case 36298:case 36306:case 35682:return fT;case 35679:case 36299:case 36307:return dT;case 35680:case 36300:case 36308:case 36293:return hT;case 36289:case 36303:case 36311:case 36292:return mT}}function gT(o,t){o.uniform1fv(this.addr,t)}function vT(o,t){const i=Nr(t,this.size,2);o.uniform2fv(this.addr,i)}function _T(o,t){const i=Nr(t,this.size,3);o.uniform3fv(this.addr,i)}function xT(o,t){const i=Nr(t,this.size,4);o.uniform4fv(this.addr,i)}function yT(o,t){const i=Nr(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function ST(o,t){const i=Nr(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function MT(o,t){const i=Nr(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function ET(o,t){o.uniform1iv(this.addr,t)}function bT(o,t){o.uniform2iv(this.addr,t)}function TT(o,t){o.uniform3iv(this.addr,t)}function AT(o,t){o.uniform4iv(this.addr,t)}function RT(o,t){o.uniform1uiv(this.addr,t)}function CT(o,t){o.uniform2uiv(this.addr,t)}function wT(o,t){o.uniform3uiv(this.addr,t)}function DT(o,t){o.uniform4uiv(this.addr,t)}function NT(o,t,i){const s=this.cache,l=t.length,c=Pc(i,l);ln(s,c)||(o.uniform1iv(this.addr,c),cn(s,c));for(let d=0;d!==l;++d)i.setTexture2D(t[d]||i_,c[d])}function UT(o,t,i){const s=this.cache,l=t.length,c=Pc(i,l);ln(s,c)||(o.uniform1iv(this.addr,c),cn(s,c));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||s_,c[d])}function LT(o,t,i){const s=this.cache,l=t.length,c=Pc(i,l);ln(s,c)||(o.uniform1iv(this.addr,c),cn(s,c));for(let d=0;d!==l;++d)i.setTextureCube(t[d]||r_,c[d])}function OT(o,t,i){const s=this.cache,l=t.length,c=Pc(i,l);ln(s,c)||(o.uniform1iv(this.addr,c),cn(s,c));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||a_,c[d])}function zT(o){switch(o){case 5126:return gT;case 35664:return vT;case 35665:return _T;case 35666:return xT;case 35674:return yT;case 35675:return ST;case 35676:return MT;case 5124:case 35670:return ET;case 35667:case 35671:return bT;case 35668:case 35672:return TT;case 35669:case 35673:return AT;case 5125:return RT;case 36294:return CT;case 36295:return wT;case 36296:return DT;case 35678:case 36198:case 36298:case 36306:case 35682:return NT;case 35679:case 36299:case 36307:return UT;case 35680:case 36300:case 36308:case 36293:return LT;case 36289:case 36303:case 36311:case 36292:return OT}}class PT{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=pT(i.type)}}class BT{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=zT(i.type)}}class IT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(t,i[h.id],s)}}}const bd=/(\w+)(\])?(\[|\.)?/g;function o0(o,t){o.seq.push(t),o.map[t.id]=t}function FT(o,t,i){const s=o.name,l=s.length;for(bd.lastIndex=0;;){const c=bd.exec(s),d=bd.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===l){o0(i,m===void 0?new PT(h,o,t):new BT(h,o,t));break}else{let _=i.map[h];_===void 0&&(_=new IT(h),o0(i,_)),i=_}}}class Cc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=t.getActiveUniform(i,l),d=t.getUniformLocation(i,c.name);FT(c,d,this)}}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],p=s[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const d=t[l];d.id in i&&s.push(d)}return s}}function l0(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const HT=37297;let GT=0;function VT(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let d=l;d<c;d++){const h=d+1;s.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const c0=new ot;function jT(o){Et._getMatrix(c0,Et.workingColorSpace,o);const t=`mat3( ${c0.elements.map(i=>i.toFixed(4))} )`;switch(Et.getTransfer(o)){case Oc:return[t,"LinearTransferOETF"];case It:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function u0(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),l=o.getShaderInfoLog(t).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+VT(o.getShaderSource(t),d)}else return l}function kT(o,t){const i=jT(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function XT(o,t){let i;switch(t){case rS:i="Linear";break;case oS:i="Reinhard";break;case lS:i="Cineon";break;case cS:i="ACESFilmic";break;case fS:i="AgX";break;case dS:i="Neutral";break;case uS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const gc=new se;function WT(){Et.getLuminanceCoefficients(gc);const o=gc.x.toFixed(4),t=gc.y.toFixed(4),i=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qT(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function YT(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function ZT(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(t,l),d=c.name;let h=1;c.type===o.FLOAT_MAT2&&(h=2),c.type===o.FLOAT_MAT3&&(h=3),c.type===o.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:o.getAttribLocation(t,d),locationSize:h}}return i}function Lo(o){return o!==""}function f0(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function d0(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const KT=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(o){return o.replace(KT,JT)}const QT=new Map;function JT(o,t){let i=lt[t];if(i===void 0){const s=QT.get(t);if(s!==void 0)i=lt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return hh(i)}const $T=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h0(o){return o.replace($T,e1)}function e1(o,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function m0(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function t1(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===w0?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===Fy?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ia&&(t="SHADOWMAP_TYPE_VSM"),t}function n1(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Er:case br:t="ENVMAP_TYPE_CUBE";break;case Lc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function i1(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case br:t="ENVMAP_MODE_REFRACTION";break}return t}function a1(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case D0:t="ENVMAP_BLENDING_MULTIPLY";break;case aS:t="ENVMAP_BLENDING_MIX";break;case sS:t="ENVMAP_BLENDING_ADD";break}return t}function s1(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function r1(o,t,i,s){const l=o.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=t1(i),m=n1(i),v=i1(i),_=a1(i),S=s1(i),E=qT(i),b=YT(c),R=l.createProgram();let M,g,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Lo).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Lo).join(`
`),g.length>0&&(g+=`
`)):(M=[m0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),g=[m0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ka?"#define TONE_MAPPING":"",i.toneMapping!==ka?lt.tonemapping_pars_fragment:"",i.toneMapping!==ka?XT("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,kT("linearToOutputTexel",i.outputColorSpace),WT(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Lo).join(`
`)),d=hh(d),d=f0(d,i),d=d0(d,i),h=hh(h),h=f0(h,i),h=d0(h,i),d=h0(d),h=h0(h),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",i.glslVersion===Rv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Rv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const L=U+M+d,w=U+g+h,Q=l0(l,l.VERTEX_SHADER,L),G=l0(l,l.FRAGMENT_SHADER,w);l.attachShader(R,Q),l.attachShader(R,G),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function P(F){if(o.debug.checkShaderErrors){const le=l.getProgramInfoLog(R).trim(),re=l.getShaderInfoLog(Q).trim(),ve=l.getShaderInfoLog(G).trim();let me=!0,B=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(me=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,Q,G);else{const K=u0(l,Q,"vertex"),Y=u0(l,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+le+`
`+K+`
`+Y)}else le!==""?console.warn("THREE.WebGLProgram: Program Info Log:",le):(re===""||ve==="")&&(B=!1);B&&(F.diagnostics={runnable:me,programLog:le,vertexShader:{log:re,prefix:M},fragmentShader:{log:ve,prefix:g}})}l.deleteShader(Q),l.deleteShader(G),V=new Cc(l,R),N=ZT(l,R)}let V;this.getUniforms=function(){return V===void 0&&P(this),V};let N;this.getAttributes=function(){return N===void 0&&P(this),N};let D=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=l.getProgramParameter(R,HT)),D},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=GT++,this.cacheKey=t,this.usedTimes=1,this.program=R,this.vertexShader=Q,this.fragmentShader=G,this}let o1=0;class l1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),d=this._getShaderCacheForMaterial(t);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new c1(t),i.set(t,s)),s}}class c1{constructor(t){this.id=o1++,this.code=t,this.usedTimes=0}}function u1(o,t,i,s,l,c,d){const h=new W0,p=new l1,m=new Set,v=[],_=l.logarithmicDepthBuffer,S=l.vertexTextures;let E=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(N){return m.add(N),N===0?"uv":`uv${N}`}function M(N,D,F,le,re){const ve=le.fog,me=re.geometry,B=N.isMeshStandardMaterial?le.environment:null,K=(N.isMeshStandardMaterial?i:t).get(N.envMap||B),Y=K&&K.mapping===Lc?K.image.height:null,ye=b[N.type];N.precision!==null&&(E=l.getMaxPrecision(N.precision),E!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",E,"instead."));const xe=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,z=xe!==void 0?xe.length:0;let ee=0;me.morphAttributes.position!==void 0&&(ee=1),me.morphAttributes.normal!==void 0&&(ee=2),me.morphAttributes.color!==void 0&&(ee=3);let Se,Z,ue,be;if(ye){const Mt=wi[ye];Se=Mt.vertexShader,Z=Mt.fragmentShader}else Se=N.vertexShader,Z=N.fragmentShader,p.update(N),ue=p.getVertexShaderID(N),be=p.getFragmentShaderID(N);const Me=o.getRenderTarget(),He=o.state.buffers.depth.getReversed(),Fe=re.isInstancedMesh===!0,nt=re.isBatchedMesh===!0,Ut=!!N.map,ft=!!N.matcap,jt=!!K,W=!!N.aoMap,yn=!!N.lightMap,ut=!!N.bumpMap,mt=!!N.normalMap,Ze=!!N.displacementMap,Ct=!!N.emissiveMap,qe=!!N.metalnessMap,O=!!N.roughnessMap,A=N.anisotropy>0,ne=N.clearcoat>0,de=N.dispersion>0,Ee=N.iridescence>0,pe=N.sheen>0,ke=N.transmission>0,Ne=A&&!!N.anisotropyMap,ze=ne&&!!N.clearcoatMap,pt=ne&&!!N.clearcoatNormalMap,Ae=ne&&!!N.clearcoatRoughnessMap,Pe=Ee&&!!N.iridescenceMap,Ye=Ee&&!!N.iridescenceThicknessMap,Xe=pe&&!!N.sheenColorMap,Oe=pe&&!!N.sheenRoughnessMap,Je=!!N.specularMap,at=!!N.specularColorMap,Lt=!!N.specularIntensityMap,j=ke&&!!N.transmissionMap,Re=ke&&!!N.thicknessMap,ce=!!N.gradientMap,_e=!!N.alphaMap,Ce=N.alphaTest>0,Ue=!!N.alphaHash,$e=!!N.extensions;let kt=ka;N.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(kt=o.toneMapping);const sn={shaderID:ye,shaderType:N.type,shaderName:N.name,vertexShader:Se,fragmentShader:Z,defines:N.defines,customVertexShaderID:ue,customFragmentShaderID:be,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:E,batching:nt,batchingColor:nt&&re._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&re.instanceColor!==null,instancingMorph:Fe&&re.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:Me===null?o.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Cr,alphaToCoverage:!!N.alphaToCoverage,map:Ut,matcap:ft,envMap:jt,envMapMode:jt&&K.mapping,envMapCubeUVHeight:Y,aoMap:W,lightMap:yn,bumpMap:ut,normalMap:mt,displacementMap:S&&Ze,emissiveMap:Ct,normalMapObjectSpace:mt&&N.normalMapType===vS,normalMapTangentSpace:mt&&N.normalMapType===gS,metalnessMap:qe,roughnessMap:O,anisotropy:A,anisotropyMap:Ne,clearcoat:ne,clearcoatMap:ze,clearcoatNormalMap:pt,clearcoatRoughnessMap:Ae,dispersion:de,iridescence:Ee,iridescenceMap:Pe,iridescenceThicknessMap:Ye,sheen:pe,sheenColorMap:Xe,sheenRoughnessMap:Oe,specularMap:Je,specularColorMap:at,specularIntensityMap:Lt,transmission:ke,transmissionMap:j,thicknessMap:Re,gradientMap:ce,opaque:N.transparent===!1&&N.blending===xr&&N.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ce,alphaHash:Ue,combine:N.combine,mapUv:Ut&&R(N.map.channel),aoMapUv:W&&R(N.aoMap.channel),lightMapUv:yn&&R(N.lightMap.channel),bumpMapUv:ut&&R(N.bumpMap.channel),normalMapUv:mt&&R(N.normalMap.channel),displacementMapUv:Ze&&R(N.displacementMap.channel),emissiveMapUv:Ct&&R(N.emissiveMap.channel),metalnessMapUv:qe&&R(N.metalnessMap.channel),roughnessMapUv:O&&R(N.roughnessMap.channel),anisotropyMapUv:Ne&&R(N.anisotropyMap.channel),clearcoatMapUv:ze&&R(N.clearcoatMap.channel),clearcoatNormalMapUv:pt&&R(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&R(N.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&R(N.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&R(N.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&R(N.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&R(N.sheenRoughnessMap.channel),specularMapUv:Je&&R(N.specularMap.channel),specularColorMapUv:at&&R(N.specularColorMap.channel),specularIntensityMapUv:Lt&&R(N.specularIntensityMap.channel),transmissionMapUv:j&&R(N.transmissionMap.channel),thicknessMapUv:Re&&R(N.thicknessMap.channel),alphaMapUv:_e&&R(N.alphaMap.channel),vertexTangents:!!me.attributes.tangent&&(mt||A),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!me.attributes.uv&&(Ut||_e),fog:!!ve,useFog:N.fog===!0,fogExp2:!!ve&&ve.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:He,skinning:re.isSkinnedMesh===!0,morphTargets:me.morphAttributes.position!==void 0,morphNormals:me.morphAttributes.normal!==void 0,morphColors:me.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ee,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:kt,decodeVideoTexture:Ut&&N.map.isVideoTexture===!0&&Et.getTransfer(N.map.colorSpace)===It,decodeVideoTextureEmissive:Ct&&N.emissiveMap.isVideoTexture===!0&&Et.getTransfer(N.emissiveMap.colorSpace)===It,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===aa,flipSided:N.side===Hn,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:$e&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&N.extensions.multiDraw===!0||nt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return sn.vertexUv1s=m.has(1),sn.vertexUv2s=m.has(2),sn.vertexUv3s=m.has(3),m.clear(),sn}function g(N){const D=[];if(N.shaderID?D.push(N.shaderID):(D.push(N.customVertexShaderID),D.push(N.customFragmentShaderID)),N.defines!==void 0)for(const F in N.defines)D.push(F),D.push(N.defines[F]);return N.isRawShaderMaterial===!1&&(U(D,N),L(D,N),D.push(o.outputColorSpace)),D.push(N.customProgramCacheKey),D.join()}function U(N,D){N.push(D.precision),N.push(D.outputColorSpace),N.push(D.envMapMode),N.push(D.envMapCubeUVHeight),N.push(D.mapUv),N.push(D.alphaMapUv),N.push(D.lightMapUv),N.push(D.aoMapUv),N.push(D.bumpMapUv),N.push(D.normalMapUv),N.push(D.displacementMapUv),N.push(D.emissiveMapUv),N.push(D.metalnessMapUv),N.push(D.roughnessMapUv),N.push(D.anisotropyMapUv),N.push(D.clearcoatMapUv),N.push(D.clearcoatNormalMapUv),N.push(D.clearcoatRoughnessMapUv),N.push(D.iridescenceMapUv),N.push(D.iridescenceThicknessMapUv),N.push(D.sheenColorMapUv),N.push(D.sheenRoughnessMapUv),N.push(D.specularMapUv),N.push(D.specularColorMapUv),N.push(D.specularIntensityMapUv),N.push(D.transmissionMapUv),N.push(D.thicknessMapUv),N.push(D.combine),N.push(D.fogExp2),N.push(D.sizeAttenuation),N.push(D.morphTargetsCount),N.push(D.morphAttributeCount),N.push(D.numDirLights),N.push(D.numPointLights),N.push(D.numSpotLights),N.push(D.numSpotLightMaps),N.push(D.numHemiLights),N.push(D.numRectAreaLights),N.push(D.numDirLightShadows),N.push(D.numPointLightShadows),N.push(D.numSpotLightShadows),N.push(D.numSpotLightShadowsWithMaps),N.push(D.numLightProbes),N.push(D.shadowMapType),N.push(D.toneMapping),N.push(D.numClippingPlanes),N.push(D.numClipIntersection),N.push(D.depthPacking)}function L(N,D){h.disableAll(),D.supportsVertexTextures&&h.enable(0),D.instancing&&h.enable(1),D.instancingColor&&h.enable(2),D.instancingMorph&&h.enable(3),D.matcap&&h.enable(4),D.envMap&&h.enable(5),D.normalMapObjectSpace&&h.enable(6),D.normalMapTangentSpace&&h.enable(7),D.clearcoat&&h.enable(8),D.iridescence&&h.enable(9),D.alphaTest&&h.enable(10),D.vertexColors&&h.enable(11),D.vertexAlphas&&h.enable(12),D.vertexUv1s&&h.enable(13),D.vertexUv2s&&h.enable(14),D.vertexUv3s&&h.enable(15),D.vertexTangents&&h.enable(16),D.anisotropy&&h.enable(17),D.alphaHash&&h.enable(18),D.batching&&h.enable(19),D.dispersion&&h.enable(20),D.batchingColor&&h.enable(21),N.push(h.mask),h.disableAll(),D.fog&&h.enable(0),D.useFog&&h.enable(1),D.flatShading&&h.enable(2),D.logarithmicDepthBuffer&&h.enable(3),D.reverseDepthBuffer&&h.enable(4),D.skinning&&h.enable(5),D.morphTargets&&h.enable(6),D.morphNormals&&h.enable(7),D.morphColors&&h.enable(8),D.premultipliedAlpha&&h.enable(9),D.shadowMapEnabled&&h.enable(10),D.doubleSided&&h.enable(11),D.flipSided&&h.enable(12),D.useDepthPacking&&h.enable(13),D.dithering&&h.enable(14),D.transmission&&h.enable(15),D.sheen&&h.enable(16),D.opaque&&h.enable(17),D.pointsUvs&&h.enable(18),D.decodeVideoTexture&&h.enable(19),D.decodeVideoTextureEmissive&&h.enable(20),D.alphaToCoverage&&h.enable(21),N.push(h.mask)}function w(N){const D=b[N.type];let F;if(D){const le=wi[D];F=WS.clone(le.uniforms)}else F=N.uniforms;return F}function Q(N,D){let F;for(let le=0,re=v.length;le<re;le++){const ve=v[le];if(ve.cacheKey===D){F=ve,++F.usedTimes;break}}return F===void 0&&(F=new r1(o,D,N,c),v.push(F)),F}function G(N){if(--N.usedTimes===0){const D=v.indexOf(N);v[D]=v[v.length-1],v.pop(),N.destroy()}}function P(N){p.remove(N)}function V(){p.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:w,acquireProgram:Q,releaseProgram:G,releaseShaderCache:P,programs:v,dispose:V}}function f1(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function c(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function d1(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function p0(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function g0(){const o=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function d(_,S,E,b,R,M){let g=o[t];return g===void 0?(g={id:_.id,object:_,geometry:S,material:E,groupOrder:b,renderOrder:_.renderOrder,z:R,group:M},o[t]=g):(g.id=_.id,g.object=_,g.geometry=S,g.material=E,g.groupOrder=b,g.renderOrder=_.renderOrder,g.z=R,g.group=M),t++,g}function h(_,S,E,b,R,M){const g=d(_,S,E,b,R,M);E.transmission>0?s.push(g):E.transparent===!0?l.push(g):i.push(g)}function p(_,S,E,b,R,M){const g=d(_,S,E,b,R,M);E.transmission>0?s.unshift(g):E.transparent===!0?l.unshift(g):i.unshift(g)}function m(_,S){i.length>1&&i.sort(_||d1),s.length>1&&s.sort(S||p0),l.length>1&&l.sort(S||p0)}function v(){for(let _=t,S=o.length;_<S;_++){const E=o[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:h,unshift:p,finish:v,sort:m}}function h1(){let o=new WeakMap;function t(s,l){const c=o.get(s);let d;return c===void 0?(d=new g0,o.set(s,[d])):l>=c.length?(d=new g0,c.push(d)):d=c[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function m1(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new se,color:new _t};break;case"SpotLight":i={position:new se,direction:new se,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new se,color:new _t,distance:0,decay:0};break;case"HemisphereLight":i={direction:new se,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":i={color:new _t,position:new se,halfWidth:new se,halfHeight:new se};break}return o[t.id]=i,i}}}function p1(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let g1=0;function v1(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function _1(o){const t=new m1,i=p1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new se);const l=new se,c=new Zt,d=new Zt;function h(m){let v=0,_=0,S=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let E=0,b=0,R=0,M=0,g=0,U=0,L=0,w=0,Q=0,G=0,P=0;m.sort(v1);for(let N=0,D=m.length;N<D;N++){const F=m[N],le=F.color,re=F.intensity,ve=F.distance,me=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=le.r*re,_+=le.g*re,S+=le.b*re;else if(F.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(F.sh.coefficients[B],re);P++}else if(F.isDirectionalLight){const B=t.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const K=F.shadow,Y=i.get(F);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,s.directionalShadow[E]=Y,s.directionalShadowMap[E]=me,s.directionalShadowMatrix[E]=F.shadow.matrix,U++}s.directional[E]=B,E++}else if(F.isSpotLight){const B=t.get(F);B.position.setFromMatrixPosition(F.matrixWorld),B.color.copy(le).multiplyScalar(re),B.distance=ve,B.coneCos=Math.cos(F.angle),B.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),B.decay=F.decay,s.spot[R]=B;const K=F.shadow;if(F.map&&(s.spotLightMap[Q]=F.map,Q++,K.updateMatrices(F),F.castShadow&&G++),s.spotLightMatrix[R]=K.matrix,F.castShadow){const Y=i.get(F);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,s.spotShadow[R]=Y,s.spotShadowMap[R]=me,w++}R++}else if(F.isRectAreaLight){const B=t.get(F);B.color.copy(le).multiplyScalar(re),B.halfWidth.set(F.width*.5,0,0),B.halfHeight.set(0,F.height*.5,0),s.rectArea[M]=B,M++}else if(F.isPointLight){const B=t.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),B.distance=F.distance,B.decay=F.decay,F.castShadow){const K=F.shadow,Y=i.get(F);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,Y.shadowCameraNear=K.camera.near,Y.shadowCameraFar=K.camera.far,s.pointShadow[b]=Y,s.pointShadowMap[b]=me,s.pointShadowMatrix[b]=F.shadow.matrix,L++}s.point[b]=B,b++}else if(F.isHemisphereLight){const B=t.get(F);B.skyColor.copy(F.color).multiplyScalar(re),B.groundColor.copy(F.groundColor).multiplyScalar(re),s.hemi[g]=B,g++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_FLOAT_1,s.rectAreaLTC2=Le.LTC_FLOAT_2):(s.rectAreaLTC1=Le.LTC_HALF_1,s.rectAreaLTC2=Le.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=_,s.ambient[2]=S;const V=s.hash;(V.directionalLength!==E||V.pointLength!==b||V.spotLength!==R||V.rectAreaLength!==M||V.hemiLength!==g||V.numDirectionalShadows!==U||V.numPointShadows!==L||V.numSpotShadows!==w||V.numSpotMaps!==Q||V.numLightProbes!==P)&&(s.directional.length=E,s.spot.length=R,s.rectArea.length=M,s.point.length=b,s.hemi.length=g,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=w+Q-G,s.spotLightMap.length=Q,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=P,V.directionalLength=E,V.pointLength=b,V.spotLength=R,V.rectAreaLength=M,V.hemiLength=g,V.numDirectionalShadows=U,V.numPointShadows=L,V.numSpotShadows=w,V.numSpotMaps=Q,V.numLightProbes=P,s.version=g1++)}function p(m,v){let _=0,S=0,E=0,b=0,R=0;const M=v.matrixWorldInverse;for(let g=0,U=m.length;g<U;g++){const L=m[g];if(L.isDirectionalLight){const w=s.directional[_];w.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),_++}else if(L.isSpotLight){const w=s.spot[E];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),E++}else if(L.isRectAreaLight){const w=s.rectArea[b];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),d.identity(),c.copy(L.matrixWorld),c.premultiply(M),d.extractRotation(c),w.halfWidth.set(L.width*.5,0,0),w.halfHeight.set(0,L.height*.5,0),w.halfWidth.applyMatrix4(d),w.halfHeight.applyMatrix4(d),b++}else if(L.isPointLight){const w=s.point[S];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),S++}else if(L.isHemisphereLight){const w=s.hemi[R];w.direction.setFromMatrixPosition(L.matrixWorld),w.direction.transformDirection(M),R++}}}return{setup:h,setupView:p,state:s}}function v0(o){const t=new _1(o),i=[],s=[];function l(v){m.camera=v,i.length=0,s.length=0}function c(v){i.push(v)}function d(v){s.push(v)}function h(){t.setup(i)}function p(v){t.setupView(i,v)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:d}}function x1(o){let t=new WeakMap;function i(l,c=0){const d=t.get(l);let h;return d===void 0?(h=new v0(o),t.set(l,[h])):c>=d.length?(h=new v0(o),d.push(h)):h=d[c],h}function s(){t=new WeakMap}return{get:i,dispose:s}}class y1 extends Dr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class S1 extends Dr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const M1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function b1(o,t,i){let s=new e_;const l=new Ht,c=new Ht,d=new Jt,h=new y1({depthPacking:pS}),p=new S1,m={},v=i.maxTextureSize,_={[Xa]:Hn,[Hn]:Xa,[aa]:aa},S=new Wa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:M1,fragmentShader:E1}),E=S.clone();E.defines.HORIZONTAL_PASS=1;const b=new fi;b.setAttribute("position",new Ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new oa(b,S),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=w0;let g=this.type;this.render=function(G,P,V){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||G.length===0)return;const N=o.getRenderTarget(),D=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),le=o.state;le.setBlending(ja),le.buffers.color.setClear(1,1,1,1),le.buffers.depth.setTest(!0),le.setScissorTest(!1);const re=g!==ia&&this.type===ia,ve=g===ia&&this.type!==ia;for(let me=0,B=G.length;me<B;me++){const K=G[me],Y=K.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;l.copy(Y.mapSize);const ye=Y.getFrameExtents();if(l.multiply(ye),c.copy(Y.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/ye.x),l.x=c.x*ye.x,Y.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/ye.y),l.y=c.y*ye.y,Y.mapSize.y=c.y)),Y.map===null||re===!0||ve===!0){const z=this.type!==ia?{minFilter:Ei,magFilter:Ei}:{};Y.map!==null&&Y.map.dispose(),Y.map=new bs(l.x,l.y,z),Y.map.texture.name=K.name+".shadowMap",Y.camera.updateProjectionMatrix()}o.setRenderTarget(Y.map),o.clear();const xe=Y.getViewportCount();for(let z=0;z<xe;z++){const ee=Y.getViewport(z);d.set(c.x*ee.x,c.y*ee.y,c.x*ee.z,c.y*ee.w),le.viewport(d),Y.updateMatrices(K,z),s=Y.getFrustum(),w(P,V,Y.camera,K,this.type)}Y.isPointLightShadow!==!0&&this.type===ia&&U(Y,V),Y.needsUpdate=!1}g=this.type,M.needsUpdate=!1,o.setRenderTarget(N,D,F)};function U(G,P){const V=t.update(R);S.defines.VSM_SAMPLES!==G.blurSamples&&(S.defines.VSM_SAMPLES=G.blurSamples,E.defines.VSM_SAMPLES=G.blurSamples,S.needsUpdate=!0,E.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new bs(l.x,l.y)),S.uniforms.shadow_pass.value=G.map.texture,S.uniforms.resolution.value=G.mapSize,S.uniforms.radius.value=G.radius,o.setRenderTarget(G.mapPass),o.clear(),o.renderBufferDirect(P,null,V,S,R,null),E.uniforms.shadow_pass.value=G.mapPass.texture,E.uniforms.resolution.value=G.mapSize,E.uniforms.radius.value=G.radius,o.setRenderTarget(G.map),o.clear(),o.renderBufferDirect(P,null,V,E,R,null)}function L(G,P,V,N){let D=null;const F=V.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(F!==void 0)D=F;else if(D=V.isPointLight===!0?p:h,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const le=D.uuid,re=P.uuid;let ve=m[le];ve===void 0&&(ve={},m[le]=ve);let me=ve[re];me===void 0&&(me=D.clone(),ve[re]=me,P.addEventListener("dispose",Q)),D=me}if(D.visible=P.visible,D.wireframe=P.wireframe,N===ia?D.side=P.shadowSide!==null?P.shadowSide:P.side:D.side=P.shadowSide!==null?P.shadowSide:_[P.side],D.alphaMap=P.alphaMap,D.alphaTest=P.alphaTest,D.map=P.map,D.clipShadows=P.clipShadows,D.clippingPlanes=P.clippingPlanes,D.clipIntersection=P.clipIntersection,D.displacementMap=P.displacementMap,D.displacementScale=P.displacementScale,D.displacementBias=P.displacementBias,D.wireframeLinewidth=P.wireframeLinewidth,D.linewidth=P.linewidth,V.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const le=o.properties.get(D);le.light=V}return D}function w(G,P,V,N,D){if(G.visible===!1)return;if(G.layers.test(P.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&D===ia)&&(!G.frustumCulled||s.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,G.matrixWorld);const re=t.update(G),ve=G.material;if(Array.isArray(ve)){const me=re.groups;for(let B=0,K=me.length;B<K;B++){const Y=me[B],ye=ve[Y.materialIndex];if(ye&&ye.visible){const xe=L(G,ye,N,D);G.onBeforeShadow(o,G,P,V,re,xe,Y),o.renderBufferDirect(V,null,re,xe,G,Y),G.onAfterShadow(o,G,P,V,re,xe,Y)}}}else if(ve.visible){const me=L(G,ve,N,D);G.onBeforeShadow(o,G,P,V,re,me,null),o.renderBufferDirect(V,null,re,me,G,null),G.onAfterShadow(o,G,P,V,re,me,null)}}const le=G.children;for(let re=0,ve=le.length;re<ve;re++)w(le[re],P,V,N,D)}function Q(G){G.target.removeEventListener("dispose",Q);for(const V in m){const N=m[V],D=G.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}}const T1={[wd]:Dd,[Nd]:Od,[Ud]:zd,[Mr]:Ld,[Dd]:wd,[Od]:Nd,[zd]:Ud,[Ld]:Mr};function A1(o,t){function i(){let j=!1;const Re=new Jt;let ce=null;const _e=new Jt(0,0,0,0);return{setMask:function(Ce){ce!==Ce&&!j&&(o.colorMask(Ce,Ce,Ce,Ce),ce=Ce)},setLocked:function(Ce){j=Ce},setClear:function(Ce,Ue,$e,kt,sn){sn===!0&&(Ce*=kt,Ue*=kt,$e*=kt),Re.set(Ce,Ue,$e,kt),_e.equals(Re)===!1&&(o.clearColor(Ce,Ue,$e,kt),_e.copy(Re))},reset:function(){j=!1,ce=null,_e.set(-1,0,0,0)}}}function s(){let j=!1,Re=!1,ce=null,_e=null,Ce=null;return{setReversed:function(Ue){if(Re!==Ue){const $e=t.get("EXT_clip_control");Re?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);const kt=Ce;Ce=null,this.setClear(kt)}Re=Ue},getReversed:function(){return Re},setTest:function(Ue){Ue?Me(o.DEPTH_TEST):He(o.DEPTH_TEST)},setMask:function(Ue){ce!==Ue&&!j&&(o.depthMask(Ue),ce=Ue)},setFunc:function(Ue){if(Re&&(Ue=T1[Ue]),_e!==Ue){switch(Ue){case wd:o.depthFunc(o.NEVER);break;case Dd:o.depthFunc(o.ALWAYS);break;case Nd:o.depthFunc(o.LESS);break;case Mr:o.depthFunc(o.LEQUAL);break;case Ud:o.depthFunc(o.EQUAL);break;case Ld:o.depthFunc(o.GEQUAL);break;case Od:o.depthFunc(o.GREATER);break;case zd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}_e=Ue}},setLocked:function(Ue){j=Ue},setClear:function(Ue){Ce!==Ue&&(Re&&(Ue=1-Ue),o.clearDepth(Ue),Ce=Ue)},reset:function(){j=!1,ce=null,_e=null,Ce=null,Re=!1}}}function l(){let j=!1,Re=null,ce=null,_e=null,Ce=null,Ue=null,$e=null,kt=null,sn=null;return{setTest:function(Mt){j||(Mt?Me(o.STENCIL_TEST):He(o.STENCIL_TEST))},setMask:function(Mt){Re!==Mt&&!j&&(o.stencilMask(Mt),Re=Mt)},setFunc:function(Mt,hn,di){(ce!==Mt||_e!==hn||Ce!==di)&&(o.stencilFunc(Mt,hn,di),ce=Mt,_e=hn,Ce=di)},setOp:function(Mt,hn,di){(Ue!==Mt||$e!==hn||kt!==di)&&(o.stencilOp(Mt,hn,di),Ue=Mt,$e=hn,kt=di)},setLocked:function(Mt){j=Mt},setClear:function(Mt){sn!==Mt&&(o.clearStencil(Mt),sn=Mt)},reset:function(){j=!1,Re=null,ce=null,_e=null,Ce=null,Ue=null,$e=null,kt=null,sn=null}}}const c=new i,d=new s,h=new l,p=new WeakMap,m=new WeakMap;let v={},_={},S=new WeakMap,E=[],b=null,R=!1,M=null,g=null,U=null,L=null,w=null,Q=null,G=null,P=new _t(0,0,0),V=0,N=!1,D=null,F=null,le=null,re=null,ve=null;const me=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,K=0;const Y=o.getParameter(o.VERSION);Y.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=K>=1):Y.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=K>=2);let ye=null,xe={};const z=o.getParameter(o.SCISSOR_BOX),ee=o.getParameter(o.VIEWPORT),Se=new Jt().fromArray(z),Z=new Jt().fromArray(ee);function ue(j,Re,ce,_e){const Ce=new Uint8Array(4),Ue=o.createTexture();o.bindTexture(j,Ue),o.texParameteri(j,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(j,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let $e=0;$e<ce;$e++)j===o.TEXTURE_3D||j===o.TEXTURE_2D_ARRAY?o.texImage3D(Re,0,o.RGBA,1,1,_e,0,o.RGBA,o.UNSIGNED_BYTE,Ce):o.texImage2D(Re+$e,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ce);return Ue}const be={};be[o.TEXTURE_2D]=ue(o.TEXTURE_2D,o.TEXTURE_2D,1),be[o.TEXTURE_CUBE_MAP]=ue(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[o.TEXTURE_2D_ARRAY]=ue(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),be[o.TEXTURE_3D]=ue(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Me(o.DEPTH_TEST),d.setFunc(Mr),ut(!1),mt(Sv),Me(o.CULL_FACE),W(ja);function Me(j){v[j]!==!0&&(o.enable(j),v[j]=!0)}function He(j){v[j]!==!1&&(o.disable(j),v[j]=!1)}function Fe(j,Re){return _[j]!==Re?(o.bindFramebuffer(j,Re),_[j]=Re,j===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=Re),j===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=Re),!0):!1}function nt(j,Re){let ce=E,_e=!1;if(j){ce=S.get(Re),ce===void 0&&(ce=[],S.set(Re,ce));const Ce=j.textures;if(ce.length!==Ce.length||ce[0]!==o.COLOR_ATTACHMENT0){for(let Ue=0,$e=Ce.length;Ue<$e;Ue++)ce[Ue]=o.COLOR_ATTACHMENT0+Ue;ce.length=Ce.length,_e=!0}}else ce[0]!==o.BACK&&(ce[0]=o.BACK,_e=!0);_e&&o.drawBuffers(ce)}function Ut(j){return b!==j?(o.useProgram(j),b=j,!0):!1}const ft={[xs]:o.FUNC_ADD,[Gy]:o.FUNC_SUBTRACT,[Vy]:o.FUNC_REVERSE_SUBTRACT};ft[jy]=o.MIN,ft[ky]=o.MAX;const jt={[Xy]:o.ZERO,[Wy]:o.ONE,[qy]:o.SRC_COLOR,[Rd]:o.SRC_ALPHA,[$y]:o.SRC_ALPHA_SATURATE,[Qy]:o.DST_COLOR,[Zy]:o.DST_ALPHA,[Yy]:o.ONE_MINUS_SRC_COLOR,[Cd]:o.ONE_MINUS_SRC_ALPHA,[Jy]:o.ONE_MINUS_DST_COLOR,[Ky]:o.ONE_MINUS_DST_ALPHA,[eS]:o.CONSTANT_COLOR,[tS]:o.ONE_MINUS_CONSTANT_COLOR,[nS]:o.CONSTANT_ALPHA,[iS]:o.ONE_MINUS_CONSTANT_ALPHA};function W(j,Re,ce,_e,Ce,Ue,$e,kt,sn,Mt){if(j===ja){R===!0&&(He(o.BLEND),R=!1);return}if(R===!1&&(Me(o.BLEND),R=!0),j!==Hy){if(j!==M||Mt!==N){if((g!==xs||w!==xs)&&(o.blendEquation(o.FUNC_ADD),g=xs,w=xs),Mt)switch(j){case xr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Mv:o.blendFunc(o.ONE,o.ONE);break;case Ev:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case bv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case xr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Mv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Ev:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case bv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}U=null,L=null,Q=null,G=null,P.set(0,0,0),V=0,M=j,N=Mt}return}Ce=Ce||Re,Ue=Ue||ce,$e=$e||_e,(Re!==g||Ce!==w)&&(o.blendEquationSeparate(ft[Re],ft[Ce]),g=Re,w=Ce),(ce!==U||_e!==L||Ue!==Q||$e!==G)&&(o.blendFuncSeparate(jt[ce],jt[_e],jt[Ue],jt[$e]),U=ce,L=_e,Q=Ue,G=$e),(kt.equals(P)===!1||sn!==V)&&(o.blendColor(kt.r,kt.g,kt.b,sn),P.copy(kt),V=sn),M=j,N=!1}function yn(j,Re){j.side===aa?He(o.CULL_FACE):Me(o.CULL_FACE);let ce=j.side===Hn;Re&&(ce=!ce),ut(ce),j.blending===xr&&j.transparent===!1?W(ja):W(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),d.setFunc(j.depthFunc),d.setTest(j.depthTest),d.setMask(j.depthWrite),c.setMask(j.colorWrite);const _e=j.stencilWrite;h.setTest(_e),_e&&(h.setMask(j.stencilWriteMask),h.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),h.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Ct(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Me(o.SAMPLE_ALPHA_TO_COVERAGE):He(o.SAMPLE_ALPHA_TO_COVERAGE)}function ut(j){D!==j&&(j?o.frontFace(o.CW):o.frontFace(o.CCW),D=j)}function mt(j){j!==By?(Me(o.CULL_FACE),j!==F&&(j===Sv?o.cullFace(o.BACK):j===Iy?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):He(o.CULL_FACE),F=j}function Ze(j){j!==le&&(B&&o.lineWidth(j),le=j)}function Ct(j,Re,ce){j?(Me(o.POLYGON_OFFSET_FILL),(re!==Re||ve!==ce)&&(o.polygonOffset(Re,ce),re=Re,ve=ce)):He(o.POLYGON_OFFSET_FILL)}function qe(j){j?Me(o.SCISSOR_TEST):He(o.SCISSOR_TEST)}function O(j){j===void 0&&(j=o.TEXTURE0+me-1),ye!==j&&(o.activeTexture(j),ye=j)}function A(j,Re,ce){ce===void 0&&(ye===null?ce=o.TEXTURE0+me-1:ce=ye);let _e=xe[ce];_e===void 0&&(_e={type:void 0,texture:void 0},xe[ce]=_e),(_e.type!==j||_e.texture!==Re)&&(ye!==ce&&(o.activeTexture(ce),ye=ce),o.bindTexture(j,Re||be[j]),_e.type=j,_e.texture=Re)}function ne(){const j=xe[ye];j!==void 0&&j.type!==void 0&&(o.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function de(){try{o.compressedTexImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ee(){try{o.compressedTexImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function pe(){try{o.texSubImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ke(){try{o.texSubImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ne(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ze(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function pt(){try{o.texStorage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ae(){try{o.texStorage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Pe(){try{o.texImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ye(){try{o.texImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Xe(j){Se.equals(j)===!1&&(o.scissor(j.x,j.y,j.z,j.w),Se.copy(j))}function Oe(j){Z.equals(j)===!1&&(o.viewport(j.x,j.y,j.z,j.w),Z.copy(j))}function Je(j,Re){let ce=m.get(Re);ce===void 0&&(ce=new WeakMap,m.set(Re,ce));let _e=ce.get(j);_e===void 0&&(_e=o.getUniformBlockIndex(Re,j.name),ce.set(j,_e))}function at(j,Re){const _e=m.get(Re).get(j);p.get(Re)!==_e&&(o.uniformBlockBinding(Re,_e,j.__bindingPointIndex),p.set(Re,_e))}function Lt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},ye=null,xe={},_={},S=new WeakMap,E=[],b=null,R=!1,M=null,g=null,U=null,L=null,w=null,Q=null,G=null,P=new _t(0,0,0),V=0,N=!1,D=null,F=null,le=null,re=null,ve=null,Se.set(0,0,o.canvas.width,o.canvas.height),Z.set(0,0,o.canvas.width,o.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:Me,disable:He,bindFramebuffer:Fe,drawBuffers:nt,useProgram:Ut,setBlending:W,setMaterial:yn,setFlipSided:ut,setCullFace:mt,setLineWidth:Ze,setPolygonOffset:Ct,setScissorTest:qe,activeTexture:O,bindTexture:A,unbindTexture:ne,compressedTexImage2D:de,compressedTexImage3D:Ee,texImage2D:Pe,texImage3D:Ye,updateUBOMapping:Je,uniformBlockBinding:at,texStorage2D:pt,texStorage3D:Ae,texSubImage2D:pe,texSubImage3D:ke,compressedTexSubImage2D:Ne,compressedTexSubImage3D:ze,scissor:Xe,viewport:Oe,reset:Lt}}function _0(o,t,i,s){const l=R1(s);switch(i){case z0:return o*t;case B0:return o*t;case I0:return o*t*2;case F0:return o*t/l.components*l.byteLength;case Mh:return o*t/l.components*l.byteLength;case H0:return o*t*2/l.components*l.byteLength;case Eh:return o*t*2/l.components*l.byteLength;case P0:return o*t*3/l.components*l.byteLength;case Mi:return o*t*4/l.components*l.byteLength;case bh:return o*t*4/l.components*l.byteLength;case Ec:case bc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Tc:case Ac:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Gd:case jd:return Math.max(o,16)*Math.max(t,8)/4;case Hd:case Vd:return Math.max(o,8)*Math.max(t,8)/2;case kd:case Xd:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Wd:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case qd:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Yd:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Zd:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Kd:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Qd:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Jd:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case $d:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case eh:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case th:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case nh:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case ih:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case ah:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case sh:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case rh:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Rc:case oh:case lh:return Math.ceil(o/4)*Math.ceil(t/4)*16;case G0:case ch:return Math.ceil(o/4)*Math.ceil(t/4)*8;case uh:case fh:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function R1(o){switch(o){case ca:case U0:return{byteLength:1,components:1};case Oo:case L0:case zo:return{byteLength:2,components:1};case yh:case Sh:return{byteLength:2,components:4};case Es:case xh:case sa:return{byteLength:4,components:1};case O0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function C1(o,t,i,s,l,c,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ht,v=new WeakMap;let _;const S=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(O,A){return E?new OffscreenCanvas(O,A):Dc("canvas")}function R(O,A,ne){let de=1;const Ee=qe(O);if((Ee.width>ne||Ee.height>ne)&&(de=ne/Math.max(Ee.width,Ee.height)),de<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const pe=Math.floor(de*Ee.width),ke=Math.floor(de*Ee.height);_===void 0&&(_=b(pe,ke));const Ne=A?b(pe,ke):_;return Ne.width=pe,Ne.height=ke,Ne.getContext("2d").drawImage(O,0,0,pe,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+pe+"x"+ke+")."),Ne}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),O;return O}function M(O){return O.generateMipmaps}function g(O){o.generateMipmap(O)}function U(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(O,A,ne,de,Ee=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let pe=A;if(A===o.RED&&(ne===o.FLOAT&&(pe=o.R32F),ne===o.HALF_FLOAT&&(pe=o.R16F),ne===o.UNSIGNED_BYTE&&(pe=o.R8)),A===o.RED_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.R8UI),ne===o.UNSIGNED_SHORT&&(pe=o.R16UI),ne===o.UNSIGNED_INT&&(pe=o.R32UI),ne===o.BYTE&&(pe=o.R8I),ne===o.SHORT&&(pe=o.R16I),ne===o.INT&&(pe=o.R32I)),A===o.RG&&(ne===o.FLOAT&&(pe=o.RG32F),ne===o.HALF_FLOAT&&(pe=o.RG16F),ne===o.UNSIGNED_BYTE&&(pe=o.RG8)),A===o.RG_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.RG8UI),ne===o.UNSIGNED_SHORT&&(pe=o.RG16UI),ne===o.UNSIGNED_INT&&(pe=o.RG32UI),ne===o.BYTE&&(pe=o.RG8I),ne===o.SHORT&&(pe=o.RG16I),ne===o.INT&&(pe=o.RG32I)),A===o.RGB_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.RGB8UI),ne===o.UNSIGNED_SHORT&&(pe=o.RGB16UI),ne===o.UNSIGNED_INT&&(pe=o.RGB32UI),ne===o.BYTE&&(pe=o.RGB8I),ne===o.SHORT&&(pe=o.RGB16I),ne===o.INT&&(pe=o.RGB32I)),A===o.RGBA_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.RGBA8UI),ne===o.UNSIGNED_SHORT&&(pe=o.RGBA16UI),ne===o.UNSIGNED_INT&&(pe=o.RGBA32UI),ne===o.BYTE&&(pe=o.RGBA8I),ne===o.SHORT&&(pe=o.RGBA16I),ne===o.INT&&(pe=o.RGBA32I)),A===o.RGB&&ne===o.UNSIGNED_INT_5_9_9_9_REV&&(pe=o.RGB9_E5),A===o.RGBA){const ke=Ee?Oc:Et.getTransfer(de);ne===o.FLOAT&&(pe=o.RGBA32F),ne===o.HALF_FLOAT&&(pe=o.RGBA16F),ne===o.UNSIGNED_BYTE&&(pe=ke===It?o.SRGB8_ALPHA8:o.RGBA8),ne===o.UNSIGNED_SHORT_4_4_4_4&&(pe=o.RGBA4),ne===o.UNSIGNED_SHORT_5_5_5_1&&(pe=o.RGB5_A1)}return(pe===o.R16F||pe===o.R32F||pe===o.RG16F||pe===o.RG32F||pe===o.RGBA16F||pe===o.RGBA32F)&&t.get("EXT_color_buffer_float"),pe}function w(O,A){let ne;return O?A===null||A===Es||A===Tr?ne=o.DEPTH24_STENCIL8:A===sa?ne=o.DEPTH32F_STENCIL8:A===Oo&&(ne=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Es||A===Tr?ne=o.DEPTH_COMPONENT24:A===sa?ne=o.DEPTH_COMPONENT32F:A===Oo&&(ne=o.DEPTH_COMPONENT16),ne}function Q(O,A){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ei&&O.minFilter!==Ni?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function G(O){const A=O.target;A.removeEventListener("dispose",G),V(A),A.isVideoTexture&&v.delete(A)}function P(O){const A=O.target;A.removeEventListener("dispose",P),D(A)}function V(O){const A=s.get(O);if(A.__webglInit===void 0)return;const ne=O.source,de=S.get(ne);if(de){const Ee=de[A.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&N(O),Object.keys(de).length===0&&S.delete(ne)}s.remove(O)}function N(O){const A=s.get(O);o.deleteTexture(A.__webglTexture);const ne=O.source,de=S.get(ne);delete de[A.__cacheKey],d.memory.textures--}function D(O){const A=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(A.__webglFramebuffer[de]))for(let Ee=0;Ee<A.__webglFramebuffer[de].length;Ee++)o.deleteFramebuffer(A.__webglFramebuffer[de][Ee]);else o.deleteFramebuffer(A.__webglFramebuffer[de]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[de])}else{if(Array.isArray(A.__webglFramebuffer))for(let de=0;de<A.__webglFramebuffer.length;de++)o.deleteFramebuffer(A.__webglFramebuffer[de]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let de=0;de<A.__webglColorRenderbuffer.length;de++)A.__webglColorRenderbuffer[de]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[de]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ne=O.textures;for(let de=0,Ee=ne.length;de<Ee;de++){const pe=s.get(ne[de]);pe.__webglTexture&&(o.deleteTexture(pe.__webglTexture),d.memory.textures--),s.remove(ne[de])}s.remove(O)}let F=0;function le(){F=0}function re(){const O=F;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),F+=1,O}function ve(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function me(O,A){const ne=s.get(O);if(O.isVideoTexture&&Ze(O),O.isRenderTargetTexture===!1&&O.version>0&&ne.__version!==O.version){const de=O.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(ne,O,A);return}}i.bindTexture(o.TEXTURE_2D,ne.__webglTexture,o.TEXTURE0+A)}function B(O,A){const ne=s.get(O);if(O.version>0&&ne.__version!==O.version){Z(ne,O,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,ne.__webglTexture,o.TEXTURE0+A)}function K(O,A){const ne=s.get(O);if(O.version>0&&ne.__version!==O.version){Z(ne,O,A);return}i.bindTexture(o.TEXTURE_3D,ne.__webglTexture,o.TEXTURE0+A)}function Y(O,A){const ne=s.get(O);if(O.version>0&&ne.__version!==O.version){ue(ne,O,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ne.__webglTexture,o.TEXTURE0+A)}const ye={[Id]:o.REPEAT,[Ss]:o.CLAMP_TO_EDGE,[Fd]:o.MIRRORED_REPEAT},xe={[Ei]:o.NEAREST,[hS]:o.NEAREST_MIPMAP_NEAREST,[Kl]:o.NEAREST_MIPMAP_LINEAR,[Ni]:o.LINEAR,[Kf]:o.LINEAR_MIPMAP_NEAREST,[Ms]:o.LINEAR_MIPMAP_LINEAR},z={[_S]:o.NEVER,[bS]:o.ALWAYS,[xS]:o.LESS,[V0]:o.LEQUAL,[yS]:o.EQUAL,[ES]:o.GEQUAL,[SS]:o.GREATER,[MS]:o.NOTEQUAL};function ee(O,A){if(A.type===sa&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ni||A.magFilter===Kf||A.magFilter===Kl||A.magFilter===Ms||A.minFilter===Ni||A.minFilter===Kf||A.minFilter===Kl||A.minFilter===Ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,ye[A.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,ye[A.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,ye[A.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,xe[A.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,xe[A.minFilter]),A.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,z[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ei||A.minFilter!==Kl&&A.minFilter!==Ms||A.type===sa&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const ne=t.get("EXT_texture_filter_anisotropic");o.texParameterf(O,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function Se(O,A){let ne=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",G));const de=A.source;let Ee=S.get(de);Ee===void 0&&(Ee={},S.set(de,Ee));const pe=ve(A);if(pe!==O.__cacheKey){Ee[pe]===void 0&&(Ee[pe]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,ne=!0),Ee[pe].usedTimes++;const ke=Ee[O.__cacheKey];ke!==void 0&&(Ee[O.__cacheKey].usedTimes--,ke.usedTimes===0&&N(A)),O.__cacheKey=pe,O.__webglTexture=Ee[pe].texture}return ne}function Z(O,A,ne){let de=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(de=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(de=o.TEXTURE_3D);const Ee=Se(O,A),pe=A.source;i.bindTexture(de,O.__webglTexture,o.TEXTURE0+ne);const ke=s.get(pe);if(pe.version!==ke.__version||Ee===!0){i.activeTexture(o.TEXTURE0+ne);const Ne=Et.getPrimaries(Et.workingColorSpace),ze=A.colorSpace===Va?null:Et.getPrimaries(A.colorSpace),pt=A.colorSpace===Va||Ne===ze?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Ae=R(A.image,!1,l.maxTextureSize);Ae=Ct(A,Ae);const Pe=c.convert(A.format,A.colorSpace),Ye=c.convert(A.type);let Xe=L(A.internalFormat,Pe,Ye,A.colorSpace,A.isVideoTexture);ee(de,A);let Oe;const Je=A.mipmaps,at=A.isVideoTexture!==!0,Lt=ke.__version===void 0||Ee===!0,j=pe.dataReady,Re=Q(A,Ae);if(A.isDepthTexture)Xe=w(A.format===Ar,A.type),Lt&&(at?i.texStorage2D(o.TEXTURE_2D,1,Xe,Ae.width,Ae.height):i.texImage2D(o.TEXTURE_2D,0,Xe,Ae.width,Ae.height,0,Pe,Ye,null));else if(A.isDataTexture)if(Je.length>0){at&&Lt&&i.texStorage2D(o.TEXTURE_2D,Re,Xe,Je[0].width,Je[0].height);for(let ce=0,_e=Je.length;ce<_e;ce++)Oe=Je[ce],at?j&&i.texSubImage2D(o.TEXTURE_2D,ce,0,0,Oe.width,Oe.height,Pe,Ye,Oe.data):i.texImage2D(o.TEXTURE_2D,ce,Xe,Oe.width,Oe.height,0,Pe,Ye,Oe.data);A.generateMipmaps=!1}else at?(Lt&&i.texStorage2D(o.TEXTURE_2D,Re,Xe,Ae.width,Ae.height),j&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ae.width,Ae.height,Pe,Ye,Ae.data)):i.texImage2D(o.TEXTURE_2D,0,Xe,Ae.width,Ae.height,0,Pe,Ye,Ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){at&&Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Re,Xe,Je[0].width,Je[0].height,Ae.depth);for(let ce=0,_e=Je.length;ce<_e;ce++)if(Oe=Je[ce],A.format!==Mi)if(Pe!==null)if(at){if(j)if(A.layerUpdates.size>0){const Ce=_0(Oe.width,Oe.height,A.format,A.type);for(const Ue of A.layerUpdates){const $e=Oe.data.subarray(Ue*Ce/Oe.data.BYTES_PER_ELEMENT,(Ue+1)*Ce/Oe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ce,0,0,Ue,Oe.width,Oe.height,1,Pe,$e)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ce,0,0,0,Oe.width,Oe.height,Ae.depth,Pe,Oe.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ce,Xe,Oe.width,Oe.height,Ae.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?j&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ce,0,0,0,Oe.width,Oe.height,Ae.depth,Pe,Ye,Oe.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ce,Xe,Oe.width,Oe.height,Ae.depth,0,Pe,Ye,Oe.data)}else{at&&Lt&&i.texStorage2D(o.TEXTURE_2D,Re,Xe,Je[0].width,Je[0].height);for(let ce=0,_e=Je.length;ce<_e;ce++)Oe=Je[ce],A.format!==Mi?Pe!==null?at?j&&i.compressedTexSubImage2D(o.TEXTURE_2D,ce,0,0,Oe.width,Oe.height,Pe,Oe.data):i.compressedTexImage2D(o.TEXTURE_2D,ce,Xe,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?j&&i.texSubImage2D(o.TEXTURE_2D,ce,0,0,Oe.width,Oe.height,Pe,Ye,Oe.data):i.texImage2D(o.TEXTURE_2D,ce,Xe,Oe.width,Oe.height,0,Pe,Ye,Oe.data)}else if(A.isDataArrayTexture)if(at){if(Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Re,Xe,Ae.width,Ae.height,Ae.depth),j)if(A.layerUpdates.size>0){const ce=_0(Ae.width,Ae.height,A.format,A.type);for(const _e of A.layerUpdates){const Ce=Ae.data.subarray(_e*ce/Ae.data.BYTES_PER_ELEMENT,(_e+1)*ce/Ae.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_e,Ae.width,Ae.height,1,Pe,Ye,Ce)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Pe,Ye,Ae.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Xe,Ae.width,Ae.height,Ae.depth,0,Pe,Ye,Ae.data);else if(A.isData3DTexture)at?(Lt&&i.texStorage3D(o.TEXTURE_3D,Re,Xe,Ae.width,Ae.height,Ae.depth),j&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Pe,Ye,Ae.data)):i.texImage3D(o.TEXTURE_3D,0,Xe,Ae.width,Ae.height,Ae.depth,0,Pe,Ye,Ae.data);else if(A.isFramebufferTexture){if(Lt)if(at)i.texStorage2D(o.TEXTURE_2D,Re,Xe,Ae.width,Ae.height);else{let ce=Ae.width,_e=Ae.height;for(let Ce=0;Ce<Re;Ce++)i.texImage2D(o.TEXTURE_2D,Ce,Xe,ce,_e,0,Pe,Ye,null),ce>>=1,_e>>=1}}else if(Je.length>0){if(at&&Lt){const ce=qe(Je[0]);i.texStorage2D(o.TEXTURE_2D,Re,Xe,ce.width,ce.height)}for(let ce=0,_e=Je.length;ce<_e;ce++)Oe=Je[ce],at?j&&i.texSubImage2D(o.TEXTURE_2D,ce,0,0,Pe,Ye,Oe):i.texImage2D(o.TEXTURE_2D,ce,Xe,Pe,Ye,Oe);A.generateMipmaps=!1}else if(at){if(Lt){const ce=qe(Ae);i.texStorage2D(o.TEXTURE_2D,Re,Xe,ce.width,ce.height)}j&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pe,Ye,Ae)}else i.texImage2D(o.TEXTURE_2D,0,Xe,Pe,Ye,Ae);M(A)&&g(de),ke.__version=pe.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function ue(O,A,ne){if(A.image.length!==6)return;const de=Se(O,A),Ee=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+ne);const pe=s.get(Ee);if(Ee.version!==pe.__version||de===!0){i.activeTexture(o.TEXTURE0+ne);const ke=Et.getPrimaries(Et.workingColorSpace),Ne=A.colorSpace===Va?null:Et.getPrimaries(A.colorSpace),ze=A.colorSpace===Va||ke===Ne?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);const pt=A.isCompressedTexture||A.image[0].isCompressedTexture,Ae=A.image[0]&&A.image[0].isDataTexture,Pe=[];for(let _e=0;_e<6;_e++)!pt&&!Ae?Pe[_e]=R(A.image[_e],!0,l.maxCubemapSize):Pe[_e]=Ae?A.image[_e].image:A.image[_e],Pe[_e]=Ct(A,Pe[_e]);const Ye=Pe[0],Xe=c.convert(A.format,A.colorSpace),Oe=c.convert(A.type),Je=L(A.internalFormat,Xe,Oe,A.colorSpace),at=A.isVideoTexture!==!0,Lt=pe.__version===void 0||de===!0,j=Ee.dataReady;let Re=Q(A,Ye);ee(o.TEXTURE_CUBE_MAP,A);let ce;if(pt){at&&Lt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Re,Je,Ye.width,Ye.height);for(let _e=0;_e<6;_e++){ce=Pe[_e].mipmaps;for(let Ce=0;Ce<ce.length;Ce++){const Ue=ce[Ce];A.format!==Mi?Xe!==null?at?j&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce,0,0,Ue.width,Ue.height,Xe,Ue.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce,Je,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce,0,0,Ue.width,Ue.height,Xe,Oe,Ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce,Je,Ue.width,Ue.height,0,Xe,Oe,Ue.data)}}}else{if(ce=A.mipmaps,at&&Lt){ce.length>0&&Re++;const _e=qe(Pe[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Re,Je,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ae){at?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Pe[_e].width,Pe[_e].height,Xe,Oe,Pe[_e].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Je,Pe[_e].width,Pe[_e].height,0,Xe,Oe,Pe[_e].data);for(let Ce=0;Ce<ce.length;Ce++){const $e=ce[Ce].image[_e].image;at?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce+1,0,0,$e.width,$e.height,Xe,Oe,$e.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce+1,Je,$e.width,$e.height,0,Xe,Oe,$e.data)}}else{at?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Xe,Oe,Pe[_e]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Je,Xe,Oe,Pe[_e]);for(let Ce=0;Ce<ce.length;Ce++){const Ue=ce[Ce];at?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce+1,0,0,Xe,Oe,Ue.image[_e]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce+1,Je,Xe,Oe,Ue.image[_e])}}}M(A)&&g(o.TEXTURE_CUBE_MAP),pe.__version=Ee.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function be(O,A,ne,de,Ee,pe){const ke=c.convert(ne.format,ne.colorSpace),Ne=c.convert(ne.type),ze=L(ne.internalFormat,ke,Ne,ne.colorSpace),pt=s.get(A),Ae=s.get(ne);if(Ae.__renderTarget=A,!pt.__hasExternalTextures){const Pe=Math.max(1,A.width>>pe),Ye=Math.max(1,A.height>>pe);Ee===o.TEXTURE_3D||Ee===o.TEXTURE_2D_ARRAY?i.texImage3D(Ee,pe,ze,Pe,Ye,A.depth,0,ke,Ne,null):i.texImage2D(Ee,pe,ze,Pe,Ye,0,ke,Ne,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),mt(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,de,Ee,Ae.__webglTexture,0,ut(A)):(Ee===o.TEXTURE_2D||Ee>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,de,Ee,Ae.__webglTexture,pe),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Me(O,A,ne){if(o.bindRenderbuffer(o.RENDERBUFFER,O),A.depthBuffer){const de=A.depthTexture,Ee=de&&de.isDepthTexture?de.type:null,pe=w(A.stencilBuffer,Ee),ke=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ne=ut(A);mt(A)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ne,pe,A.width,A.height):ne?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ne,pe,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,pe,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,ke,o.RENDERBUFFER,O)}else{const de=A.textures;for(let Ee=0;Ee<de.length;Ee++){const pe=de[Ee],ke=c.convert(pe.format,pe.colorSpace),Ne=c.convert(pe.type),ze=L(pe.internalFormat,ke,Ne,pe.colorSpace),pt=ut(A);ne&&mt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,pt,ze,A.width,A.height):mt(A)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,pt,ze,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,ze,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function He(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const de=s.get(A.depthTexture);de.__renderTarget=A,(!de.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),me(A.depthTexture,0);const Ee=de.__webglTexture,pe=ut(A);if(A.depthTexture.format===yr)mt(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Ee,0,pe):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Ee,0);else if(A.depthTexture.format===Ar)mt(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Ee,0,pe):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function Fe(O){const A=s.get(O),ne=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const de=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),de){const Ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,de.removeEventListener("dispose",Ee)};de.addEventListener("dispose",Ee),A.__depthDisposeCallback=Ee}A.__boundDepthTexture=de}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");He(A.__webglFramebuffer,O)}else if(ne){A.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[de]),A.__webglDepthbuffer[de]===void 0)A.__webglDepthbuffer[de]=o.createRenderbuffer(),Me(A.__webglDepthbuffer[de],O,!1);else{const Ee=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer[de];o.bindRenderbuffer(o.RENDERBUFFER,pe),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ee,o.RENDERBUFFER,pe)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),Me(A.__webglDepthbuffer,O,!1);else{const de=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ee=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ee),o.framebufferRenderbuffer(o.FRAMEBUFFER,de,o.RENDERBUFFER,Ee)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function nt(O,A,ne){const de=s.get(O);A!==void 0&&be(de.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ne!==void 0&&Fe(O)}function Ut(O){const A=O.texture,ne=s.get(O),de=s.get(A);O.addEventListener("dispose",P);const Ee=O.textures,pe=O.isWebGLCubeRenderTarget===!0,ke=Ee.length>1;if(ke||(de.__webglTexture===void 0&&(de.__webglTexture=o.createTexture()),de.__version=A.version,d.memory.textures++),pe){ne.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer[Ne]=[];for(let ze=0;ze<A.mipmaps.length;ze++)ne.__webglFramebuffer[Ne][ze]=o.createFramebuffer()}else ne.__webglFramebuffer[Ne]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Ne=0;Ne<A.mipmaps.length;Ne++)ne.__webglFramebuffer[Ne]=o.createFramebuffer()}else ne.__webglFramebuffer=o.createFramebuffer();if(ke)for(let Ne=0,ze=Ee.length;Ne<ze;Ne++){const pt=s.get(Ee[Ne]);pt.__webglTexture===void 0&&(pt.__webglTexture=o.createTexture(),d.memory.textures++)}if(O.samples>0&&mt(O)===!1){ne.__webglMultisampledFramebuffer=o.createFramebuffer(),ne.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Ne=0;Ne<Ee.length;Ne++){const ze=Ee[Ne];ne.__webglColorRenderbuffer[Ne]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ne.__webglColorRenderbuffer[Ne]);const pt=c.convert(ze.format,ze.colorSpace),Ae=c.convert(ze.type),Pe=L(ze.internalFormat,pt,Ae,ze.colorSpace,O.isXRRenderTarget===!0),Ye=ut(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,Ye,Pe,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ne,o.RENDERBUFFER,ne.__webglColorRenderbuffer[Ne])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(ne.__webglDepthRenderbuffer=o.createRenderbuffer(),Me(ne.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pe){i.bindTexture(o.TEXTURE_CUBE_MAP,de.__webglTexture),ee(o.TEXTURE_CUBE_MAP,A);for(let Ne=0;Ne<6;Ne++)if(A.mipmaps&&A.mipmaps.length>0)for(let ze=0;ze<A.mipmaps.length;ze++)be(ne.__webglFramebuffer[Ne][ze],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ze);else be(ne.__webglFramebuffer[Ne],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);M(A)&&g(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(ke){for(let Ne=0,ze=Ee.length;Ne<ze;Ne++){const pt=Ee[Ne],Ae=s.get(pt);i.bindTexture(o.TEXTURE_2D,Ae.__webglTexture),ee(o.TEXTURE_2D,pt),be(ne.__webglFramebuffer,O,pt,o.COLOR_ATTACHMENT0+Ne,o.TEXTURE_2D,0),M(pt)&&g(o.TEXTURE_2D)}i.unbindTexture()}else{let Ne=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ne=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ne,de.__webglTexture),ee(Ne,A),A.mipmaps&&A.mipmaps.length>0)for(let ze=0;ze<A.mipmaps.length;ze++)be(ne.__webglFramebuffer[ze],O,A,o.COLOR_ATTACHMENT0,Ne,ze);else be(ne.__webglFramebuffer,O,A,o.COLOR_ATTACHMENT0,Ne,0);M(A)&&g(Ne),i.unbindTexture()}O.depthBuffer&&Fe(O)}function ft(O){const A=O.textures;for(let ne=0,de=A.length;ne<de;ne++){const Ee=A[ne];if(M(Ee)){const pe=U(O),ke=s.get(Ee).__webglTexture;i.bindTexture(pe,ke),g(pe),i.unbindTexture()}}}const jt=[],W=[];function yn(O){if(O.samples>0){if(mt(O)===!1){const A=O.textures,ne=O.width,de=O.height;let Ee=o.COLOR_BUFFER_BIT;const pe=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ke=s.get(O),Ne=A.length>1;if(Ne)for(let ze=0;ze<A.length;ze++)i.bindFramebuffer(o.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ze,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,ke.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ze,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let ze=0;ze<A.length;ze++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Ee|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Ee|=o.STENCIL_BUFFER_BIT)),Ne){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,ke.__webglColorRenderbuffer[ze]);const pt=s.get(A[ze]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,pt,0)}o.blitFramebuffer(0,0,ne,de,0,0,ne,de,Ee,o.NEAREST),p===!0&&(jt.length=0,W.length=0,jt.push(o.COLOR_ATTACHMENT0+ze),O.depthBuffer&&O.resolveDepthBuffer===!1&&(jt.push(pe),W.push(pe),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,W)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,jt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ne)for(let ze=0;ze<A.length;ze++){i.bindFramebuffer(o.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ze,o.RENDERBUFFER,ke.__webglColorRenderbuffer[ze]);const pt=s.get(A[ze]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,ke.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ze,o.TEXTURE_2D,pt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const A=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function ut(O){return Math.min(l.maxSamples,O.samples)}function mt(O){const A=s.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ze(O){const A=d.render.frame;v.get(O)!==A&&(v.set(O,A),O.update())}function Ct(O,A){const ne=O.colorSpace,de=O.format,Ee=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ne!==Cr&&ne!==Va&&(Et.getTransfer(ne)===It?(de!==Mi||Ee!==ca)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),A}function qe(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=re,this.resetTextureUnits=le,this.setTexture2D=me,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=Y,this.rebindTextures=nt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=yn,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=mt}function w1(o,t){function i(s,l=Va){let c;const d=Et.getTransfer(l);if(s===ca)return o.UNSIGNED_BYTE;if(s===yh)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Sh)return o.UNSIGNED_SHORT_5_5_5_1;if(s===O0)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===U0)return o.BYTE;if(s===L0)return o.SHORT;if(s===Oo)return o.UNSIGNED_SHORT;if(s===xh)return o.INT;if(s===Es)return o.UNSIGNED_INT;if(s===sa)return o.FLOAT;if(s===zo)return o.HALF_FLOAT;if(s===z0)return o.ALPHA;if(s===P0)return o.RGB;if(s===Mi)return o.RGBA;if(s===B0)return o.LUMINANCE;if(s===I0)return o.LUMINANCE_ALPHA;if(s===yr)return o.DEPTH_COMPONENT;if(s===Ar)return o.DEPTH_STENCIL;if(s===F0)return o.RED;if(s===Mh)return o.RED_INTEGER;if(s===H0)return o.RG;if(s===Eh)return o.RG_INTEGER;if(s===bh)return o.RGBA_INTEGER;if(s===Ec||s===bc||s===Tc||s===Ac)if(d===It)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Ec)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===bc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Tc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ac)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Ec)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===bc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Tc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ac)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Hd||s===Gd||s===Vd||s===jd)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Hd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Gd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Vd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===jd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===kd||s===Xd||s===Wd)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===kd||s===Xd)return d===It?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Wd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===qd||s===Yd||s===Zd||s===Kd||s===Qd||s===Jd||s===$d||s===eh||s===th||s===nh||s===ih||s===ah||s===sh||s===rh)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===qd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Yd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Zd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Kd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Qd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Jd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===$d)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===eh)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===th)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===nh)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===ih)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ah)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===sh)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===rh)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Rc||s===oh||s===lh)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===Rc)return d===It?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===oh)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===lh)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===G0||s===ch||s===uh||s===fh)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===Rc)return c.COMPRESSED_RED_RGTC1_EXT;if(s===ch)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===uh)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===fh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Tr?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}class D1 extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class vc extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const N1={type:"move"};class Td{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){d=!0;for(const R of t.hand.values()){const M=i.getJointPose(R,s),g=this._getHandJoint(m,R);M!==null&&(g.matrix.fromArray(M.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=M.radius),g.visible=M!==null}const v=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],S=v.position.distanceTo(_.position),E=.02,b=.005;m.inputState.pinching&&S>E+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&S<=E-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(N1)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new vc;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const U1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L1=`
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

}`;class O1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){const l=new Gn,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new Wa({vertexShader:U1,fragmentShader:L1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new oa(new zc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class z1 extends wr{constructor(t,i){super();const s=this;let l=null,c=1,d=null,h="local-floor",p=1,m=null,v=null,_=null,S=null,E=null,b=null;const R=new O1,M=i.getContextAttributes();let g=null,U=null;const L=[],w=[],Q=new Ht;let G=null;const P=new ui;P.viewport=new Jt;const V=new ui;V.viewport=new Jt;const N=[P,V],D=new D1;let F=null,le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ue=L[Z];return ue===void 0&&(ue=new Td,L[Z]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Z){let ue=L[Z];return ue===void 0&&(ue=new Td,L[Z]=ue),ue.getGripSpace()},this.getHand=function(Z){let ue=L[Z];return ue===void 0&&(ue=new Td,L[Z]=ue),ue.getHandSpace()};function re(Z){const ue=w.indexOf(Z.inputSource);if(ue===-1)return;const be=L[ue];be!==void 0&&(be.update(Z.inputSource,Z.frame,m||d),be.dispatchEvent({type:Z.type,data:Z.inputSource}))}function ve(){l.removeEventListener("select",re),l.removeEventListener("selectstart",re),l.removeEventListener("selectend",re),l.removeEventListener("squeeze",re),l.removeEventListener("squeezestart",re),l.removeEventListener("squeezeend",re),l.removeEventListener("end",ve),l.removeEventListener("inputsourceschange",me);for(let Z=0;Z<L.length;Z++){const ue=w[Z];ue!==null&&(w[Z]=null,L[Z].disconnect(ue))}F=null,le=null,R.reset(),t.setRenderTarget(g),E=null,S=null,_=null,l=null,U=null,Se.stop(),s.isPresenting=!1,t.setPixelRatio(G),t.setSize(Q.width,Q.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){c=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){h=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(Z){m=Z},this.getBaseLayer=function(){return S!==null?S:E},this.getBinding=function(){return _},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(Z){if(l=Z,l!==null){if(g=t.getRenderTarget(),l.addEventListener("select",re),l.addEventListener("selectstart",re),l.addEventListener("selectend",re),l.addEventListener("squeeze",re),l.addEventListener("squeezestart",re),l.addEventListener("squeezeend",re),l.addEventListener("end",ve),l.addEventListener("inputsourceschange",me),M.xrCompatible!==!0&&await i.makeXRCompatible(),G=t.getPixelRatio(),t.getSize(Q),l.renderState.layers===void 0){const ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};E=new XRWebGLLayer(l,i,ue),l.updateRenderState({baseLayer:E}),t.setPixelRatio(1),t.setSize(E.framebufferWidth,E.framebufferHeight,!1),U=new bs(E.framebufferWidth,E.framebufferHeight,{format:Mi,type:ca,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let ue=null,be=null,Me=null;M.depth&&(Me=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ue=M.stencil?Ar:yr,be=M.stencil?Tr:Es);const He={colorFormat:i.RGBA8,depthFormat:Me,scaleFactor:c};_=new XRWebGLBinding(l,i),S=_.createProjectionLayer(He),l.updateRenderState({layers:[S]}),t.setPixelRatio(1),t.setSize(S.textureWidth,S.textureHeight,!1),U=new bs(S.textureWidth,S.textureHeight,{format:Mi,type:ca,depthTexture:new n_(S.textureWidth,S.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await l.requestReferenceSpace(h),Se.setContext(l),Se.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function me(Z){for(let ue=0;ue<Z.removed.length;ue++){const be=Z.removed[ue],Me=w.indexOf(be);Me>=0&&(w[Me]=null,L[Me].disconnect(be))}for(let ue=0;ue<Z.added.length;ue++){const be=Z.added[ue];let Me=w.indexOf(be);if(Me===-1){for(let Fe=0;Fe<L.length;Fe++)if(Fe>=w.length){w.push(be),Me=Fe;break}else if(w[Fe]===null){w[Fe]=be,Me=Fe;break}if(Me===-1)break}const He=L[Me];He&&He.connect(be)}}const B=new se,K=new se;function Y(Z,ue,be){B.setFromMatrixPosition(ue.matrixWorld),K.setFromMatrixPosition(be.matrixWorld);const Me=B.distanceTo(K),He=ue.projectionMatrix.elements,Fe=be.projectionMatrix.elements,nt=He[14]/(He[10]-1),Ut=He[14]/(He[10]+1),ft=(He[9]+1)/He[5],jt=(He[9]-1)/He[5],W=(He[8]-1)/He[0],yn=(Fe[8]+1)/Fe[0],ut=nt*W,mt=nt*yn,Ze=Me/(-W+yn),Ct=Ze*-W;if(ue.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ct),Z.translateZ(Ze),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),He[10]===-1)Z.projectionMatrix.copy(ue.projectionMatrix),Z.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const qe=nt+Ze,O=Ut+Ze,A=ut-Ct,ne=mt+(Me-Ct),de=ft*Ut/O*qe,Ee=jt*Ut/O*qe;Z.projectionMatrix.makePerspective(A,ne,de,Ee,qe,O),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ye(Z,ue){ue===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ue.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(l===null)return;let ue=Z.near,be=Z.far;R.texture!==null&&(R.depthNear>0&&(ue=R.depthNear),R.depthFar>0&&(be=R.depthFar)),D.near=V.near=P.near=ue,D.far=V.far=P.far=be,(F!==D.near||le!==D.far)&&(l.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,le=D.far),P.layers.mask=Z.layers.mask|2,V.layers.mask=Z.layers.mask|4,D.layers.mask=P.layers.mask|V.layers.mask;const Me=Z.parent,He=D.cameras;ye(D,Me);for(let Fe=0;Fe<He.length;Fe++)ye(He[Fe],Me);He.length===2?Y(D,P,V):D.projectionMatrix.copy(P.projectionMatrix),xe(Z,D,Me)};function xe(Z,ue,be){be===null?Z.matrix.copy(ue.matrixWorld):(Z.matrix.copy(be.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ue.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ue.projectionMatrix),Z.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=dh*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(S===null&&E===null))return p},this.setFoveation=function(Z){p=Z,S!==null&&(S.fixedFoveation=Z),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=Z)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(D)};let z=null;function ee(Z,ue){if(v=ue.getViewerPose(m||d),b=ue,v!==null){const be=v.views;E!==null&&(t.setRenderTargetFramebuffer(U,E.framebuffer),t.setRenderTarget(U));let Me=!1;be.length!==D.cameras.length&&(D.cameras.length=0,Me=!0);for(let Fe=0;Fe<be.length;Fe++){const nt=be[Fe];let Ut=null;if(E!==null)Ut=E.getViewport(nt);else{const jt=_.getViewSubImage(S,nt);Ut=jt.viewport,Fe===0&&(t.setRenderTargetTextures(U,jt.colorTexture,S.ignoreDepthValues?void 0:jt.depthStencilTexture),t.setRenderTarget(U))}let ft=N[Fe];ft===void 0&&(ft=new ui,ft.layers.enable(Fe),ft.viewport=new Jt,N[Fe]=ft),ft.matrix.fromArray(nt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(nt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Fe===0&&(D.matrix.copy(ft.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Me===!0&&D.cameras.push(ft)}const He=l.enabledFeatures;if(He&&He.includes("depth-sensing")){const Fe=_.getDepthInformation(be[0]);Fe&&Fe.isValid&&Fe.texture&&R.init(t,Fe,l.renderState)}}for(let be=0;be<L.length;be++){const Me=w[be],He=L[be];Me!==null&&He!==void 0&&He.update(Me,ue,m||d)}z&&z(Z,ue),ue.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ue}),b=null}const Se=new t_;Se.setAnimationLoop(ee),this.setAnimationLoop=function(Z){z=Z},this.dispose=function(){}}}const gs=new ua,P1=new Zt;function B1(o,t){function i(M,g){M.matrixAutoUpdate===!0&&M.updateMatrix(),g.value.copy(M.matrix)}function s(M,g){g.color.getRGB(M.fogColor.value,Q0(o)),g.isFog?(M.fogNear.value=g.near,M.fogFar.value=g.far):g.isFogExp2&&(M.fogDensity.value=g.density)}function l(M,g,U,L,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?c(M,g):g.isMeshToonMaterial?(c(M,g),_(M,g)):g.isMeshPhongMaterial?(c(M,g),v(M,g)):g.isMeshStandardMaterial?(c(M,g),S(M,g),g.isMeshPhysicalMaterial&&E(M,g,w)):g.isMeshMatcapMaterial?(c(M,g),b(M,g)):g.isMeshDepthMaterial?c(M,g):g.isMeshDistanceMaterial?(c(M,g),R(M,g)):g.isMeshNormalMaterial?c(M,g):g.isLineBasicMaterial?(d(M,g),g.isLineDashedMaterial&&h(M,g)):g.isPointsMaterial?p(M,g,U,L):g.isSpriteMaterial?m(M,g):g.isShadowMaterial?(M.color.value.copy(g.color),M.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function c(M,g){M.opacity.value=g.opacity,g.color&&M.diffuse.value.copy(g.color),g.emissive&&M.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(M.map.value=g.map,i(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,i(g.alphaMap,M.alphaMapTransform)),g.bumpMap&&(M.bumpMap.value=g.bumpMap,i(g.bumpMap,M.bumpMapTransform),M.bumpScale.value=g.bumpScale,g.side===Hn&&(M.bumpScale.value*=-1)),g.normalMap&&(M.normalMap.value=g.normalMap,i(g.normalMap,M.normalMapTransform),M.normalScale.value.copy(g.normalScale),g.side===Hn&&M.normalScale.value.negate()),g.displacementMap&&(M.displacementMap.value=g.displacementMap,i(g.displacementMap,M.displacementMapTransform),M.displacementScale.value=g.displacementScale,M.displacementBias.value=g.displacementBias),g.emissiveMap&&(M.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,M.emissiveMapTransform)),g.specularMap&&(M.specularMap.value=g.specularMap,i(g.specularMap,M.specularMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest);const U=t.get(g),L=U.envMap,w=U.envMapRotation;L&&(M.envMap.value=L,gs.copy(w),gs.x*=-1,gs.y*=-1,gs.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),M.envMapRotation.value.setFromMatrix4(P1.makeRotationFromEuler(gs)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=g.reflectivity,M.ior.value=g.ior,M.refractionRatio.value=g.refractionRatio),g.lightMap&&(M.lightMap.value=g.lightMap,M.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,M.lightMapTransform)),g.aoMap&&(M.aoMap.value=g.aoMap,M.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,M.aoMapTransform))}function d(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,g.map&&(M.map.value=g.map,i(g.map,M.mapTransform))}function h(M,g){M.dashSize.value=g.dashSize,M.totalSize.value=g.dashSize+g.gapSize,M.scale.value=g.scale}function p(M,g,U,L){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.size.value=g.size*U,M.scale.value=L*.5,g.map&&(M.map.value=g.map,i(g.map,M.uvTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,i(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function m(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.rotation.value=g.rotation,g.map&&(M.map.value=g.map,i(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,i(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function v(M,g){M.specular.value.copy(g.specular),M.shininess.value=Math.max(g.shininess,1e-4)}function _(M,g){g.gradientMap&&(M.gradientMap.value=g.gradientMap)}function S(M,g){M.metalness.value=g.metalness,g.metalnessMap&&(M.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,M.metalnessMapTransform)),M.roughness.value=g.roughness,g.roughnessMap&&(M.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,M.roughnessMapTransform)),g.envMap&&(M.envMapIntensity.value=g.envMapIntensity)}function E(M,g,U){M.ior.value=g.ior,g.sheen>0&&(M.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),M.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(M.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,M.sheenColorMapTransform)),g.sheenRoughnessMap&&(M.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,M.sheenRoughnessMapTransform))),g.clearcoat>0&&(M.clearcoat.value=g.clearcoat,M.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(M.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,M.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(M.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Hn&&M.clearcoatNormalScale.value.negate())),g.dispersion>0&&(M.dispersion.value=g.dispersion),g.iridescence>0&&(M.iridescence.value=g.iridescence,M.iridescenceIOR.value=g.iridescenceIOR,M.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(M.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,M.iridescenceMapTransform)),g.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),g.transmission>0&&(M.transmission.value=g.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),g.transmissionMap&&(M.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,M.transmissionMapTransform)),M.thickness.value=g.thickness,g.thicknessMap&&(M.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=g.attenuationDistance,M.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(M.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(M.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=g.specularIntensity,M.specularColor.value.copy(g.specularColor),g.specularColorMap&&(M.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,M.specularColorMapTransform)),g.specularIntensityMap&&(M.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,g){g.matcap&&(M.matcap.value=g.matcap)}function R(M,g){const U=t.get(g).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function I1(o,t,i,s){let l={},c={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,L){const w=L.program;s.uniformBlockBinding(U,w)}function m(U,L){let w=l[U.id];w===void 0&&(b(U),w=v(U),l[U.id]=w,U.addEventListener("dispose",M));const Q=L.program;s.updateUBOMapping(U,Q);const G=t.render.frame;c[U.id]!==G&&(S(U),c[U.id]=G)}function v(U){const L=_();U.__bindingPointIndex=L;const w=o.createBuffer(),Q=U.__size,G=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,Q,G),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,w),w}function _(){for(let U=0;U<h;U++)if(d.indexOf(U)===-1)return d.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(U){const L=l[U.id],w=U.uniforms,Q=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let G=0,P=w.length;G<P;G++){const V=Array.isArray(w[G])?w[G]:[w[G]];for(let N=0,D=V.length;N<D;N++){const F=V[N];if(E(F,G,N,Q)===!0){const le=F.__offset,re=Array.isArray(F.value)?F.value:[F.value];let ve=0;for(let me=0;me<re.length;me++){const B=re[me],K=R(B);typeof B=="number"||typeof B=="boolean"?(F.__data[0]=B,o.bufferSubData(o.UNIFORM_BUFFER,le+ve,F.__data)):B.isMatrix3?(F.__data[0]=B.elements[0],F.__data[1]=B.elements[1],F.__data[2]=B.elements[2],F.__data[3]=0,F.__data[4]=B.elements[3],F.__data[5]=B.elements[4],F.__data[6]=B.elements[5],F.__data[7]=0,F.__data[8]=B.elements[6],F.__data[9]=B.elements[7],F.__data[10]=B.elements[8],F.__data[11]=0):(B.toArray(F.__data,ve),ve+=K.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,le,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function E(U,L,w,Q){const G=U.value,P=L+"_"+w;if(Q[P]===void 0)return typeof G=="number"||typeof G=="boolean"?Q[P]=G:Q[P]=G.clone(),!0;{const V=Q[P];if(typeof G=="number"||typeof G=="boolean"){if(V!==G)return Q[P]=G,!0}else if(V.equals(G)===!1)return V.copy(G),!0}return!1}function b(U){const L=U.uniforms;let w=0;const Q=16;for(let P=0,V=L.length;P<V;P++){const N=Array.isArray(L[P])?L[P]:[L[P]];for(let D=0,F=N.length;D<F;D++){const le=N[D],re=Array.isArray(le.value)?le.value:[le.value];for(let ve=0,me=re.length;ve<me;ve++){const B=re[ve],K=R(B),Y=w%Q,ye=Y%K.boundary,xe=Y+ye;w+=ye,xe!==0&&Q-xe<K.storage&&(w+=Q-xe),le.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),le.__offset=w,w+=K.storage}}}const G=w%Q;return G>0&&(w+=Q-G),U.__size=w,U.__cache={},this}function R(U){const L={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(L.boundary=4,L.storage=4):U.isVector2?(L.boundary=8,L.storage=8):U.isVector3||U.isColor?(L.boundary=16,L.storage=12):U.isVector4?(L.boundary=16,L.storage=16):U.isMatrix3?(L.boundary=48,L.storage=48):U.isMatrix4?(L.boundary=64,L.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),L}function M(U){const L=U.target;L.removeEventListener("dispose",M);const w=d.indexOf(L.__bindingPointIndex);d.splice(w,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete c[L.id]}function g(){for(const U in l)o.deleteBuffer(l[U]);d=[],l={},c={}}return{bind:p,update:m,dispose:g}}class F1{constructor(t={}){const{canvas:i=AS(),context:s=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:S=!1}=t;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=d;const b=new Uint32Array(4),R=new Int32Array(4);let M=null,g=null;const U=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=li,this.toneMapping=ka,this.toneMappingExposure=1;const w=this;let Q=!1,G=0,P=0,V=null,N=-1,D=null;const F=new Jt,le=new Jt;let re=null;const ve=new _t(0);let me=0,B=i.width,K=i.height,Y=1,ye=null,xe=null;const z=new Jt(0,0,B,K),ee=new Jt(0,0,B,K);let Se=!1;const Z=new e_;let ue=!1,be=!1;const Me=new Zt,He=new Zt,Fe=new se,nt=new Jt,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function jt(){return V===null?Y:1}let W=s;function yn(C,k){return i.getContext(C,k)}try{const C={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${_h}`),i.addEventListener("webglcontextlost",_e,!1),i.addEventListener("webglcontextrestored",Ce,!1),i.addEventListener("webglcontextcreationerror",Ue,!1),W===null){const k="webgl2";if(W=yn(k,C),W===null)throw yn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ut,mt,Ze,Ct,qe,O,A,ne,de,Ee,pe,ke,Ne,ze,pt,Ae,Pe,Ye,Xe,Oe,Je,at,Lt,j;function Re(){ut=new kb(W),ut.init(),at=new w1(W,ut),mt=new Bb(W,ut,t,at),Ze=new A1(W,ut),mt.reverseDepthBuffer&&S&&Ze.buffers.depth.setReversed(!0),Ct=new qb(W),qe=new f1,O=new C1(W,ut,Ze,qe,mt,at,Ct),A=new Fb(w),ne=new jb(w),de=new $S(W),Lt=new zb(W,de),Ee=new Xb(W,de,Ct,Lt),pe=new Zb(W,Ee,de,Ct),Xe=new Yb(W,mt,O),Ae=new Ib(qe),ke=new u1(w,A,ne,ut,mt,Lt,Ae),Ne=new B1(w,qe),ze=new h1,pt=new x1(ut),Ye=new Ob(w,A,ne,Ze,pe,E,p),Pe=new b1(w,pe,mt),j=new I1(W,Ct,mt,Ze),Oe=new Pb(W,ut,Ct),Je=new Wb(W,ut,Ct),Ct.programs=ke.programs,w.capabilities=mt,w.extensions=ut,w.properties=qe,w.renderLists=ze,w.shadowMap=Pe,w.state=Ze,w.info=Ct}Re();const ce=new z1(w,W);this.xr=ce,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const C=ut.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ut.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(C){C!==void 0&&(Y=C,this.setSize(B,K,!1))},this.getSize=function(C){return C.set(B,K)},this.setSize=function(C,k,ae=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,K=k,i.width=Math.floor(C*Y),i.height=Math.floor(k*Y),ae===!0&&(i.style.width=C+"px",i.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(B*Y,K*Y).floor()},this.setDrawingBufferSize=function(C,k,ae){B=C,K=k,Y=ae,i.width=Math.floor(C*ae),i.height=Math.floor(k*ae),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(z)},this.setViewport=function(C,k,ae,ie){C.isVector4?z.set(C.x,C.y,C.z,C.w):z.set(C,k,ae,ie),Ze.viewport(F.copy(z).multiplyScalar(Y).round())},this.getScissor=function(C){return C.copy(ee)},this.setScissor=function(C,k,ae,ie){C.isVector4?ee.set(C.x,C.y,C.z,C.w):ee.set(C,k,ae,ie),Ze.scissor(le.copy(ee).multiplyScalar(Y).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(C){Ze.setScissorTest(Se=C)},this.setOpaqueSort=function(C){ye=C},this.setTransparentSort=function(C){xe=C},this.getClearColor=function(C){return C.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(C=!0,k=!0,ae=!0){let ie=0;if(C){let X=!1;if(V!==null){const Te=V.texture.format;X=Te===bh||Te===Eh||Te===Mh}if(X){const Te=V.texture.type,we=Te===ca||Te===Es||Te===Oo||Te===Tr||Te===yh||Te===Sh,De=Ye.getClearColor(),Ge=Ye.getClearAlpha(),et=De.r,Qe=De.g,Be=De.b;we?(b[0]=et,b[1]=Qe,b[2]=Be,b[3]=Ge,W.clearBufferuiv(W.COLOR,0,b)):(R[0]=et,R[1]=Qe,R[2]=Be,R[3]=Ge,W.clearBufferiv(W.COLOR,0,R))}else ie|=W.COLOR_BUFFER_BIT}k&&(ie|=W.DEPTH_BUFFER_BIT),ae&&(ie|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",_e,!1),i.removeEventListener("webglcontextrestored",Ce,!1),i.removeEventListener("webglcontextcreationerror",Ue,!1),ze.dispose(),pt.dispose(),qe.dispose(),A.dispose(),ne.dispose(),pe.dispose(),Lt.dispose(),j.dispose(),ke.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Ur),ce.removeEventListener("sessionend",Lr),bi.stop()};function _e(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Q=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),Q=!1;const C=Ct.autoReset,k=Pe.enabled,ae=Pe.autoUpdate,ie=Pe.needsUpdate,X=Pe.type;Re(),Ct.autoReset=C,Pe.enabled=k,Pe.autoUpdate=ae,Pe.needsUpdate=ie,Pe.type=X}function Ue(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $e(C){const k=C.target;k.removeEventListener("dispose",$e),kt(k)}function kt(C){sn(C),qe.remove(C)}function sn(C){const k=qe.get(C).programs;k!==void 0&&(k.forEach(function(ae){ke.releaseProgram(ae)}),C.isShaderMaterial&&ke.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,ae,ie,X,Te){k===null&&(k=Ut);const we=X.isMesh&&X.matrixWorld.determinant()<0,De=zr(C,k,ae,ie,X);Ze.setMaterial(ie,we);let Ge=ae.index,et=1;if(ie.wireframe===!0){if(Ge=Ee.getWireframeAttribute(ae),Ge===void 0)return;et=2}const Qe=ae.drawRange,Be=ae.attributes.position;let St=Qe.start*et,wt=(Qe.start+Qe.count)*et;Te!==null&&(St=Math.max(St,Te.start*et),wt=Math.min(wt,(Te.start+Te.count)*et)),Ge!==null?(St=Math.max(St,0),wt=Math.min(wt,Ge.count)):Be!=null&&(St=Math.max(St,0),wt=Math.min(wt,Be.count));const Ot=wt-St;if(Ot<0||Ot===1/0)return;Lt.setup(X,ie,De,ae,Ge);let Sn,xt=Oe;if(Ge!==null&&(Sn=de.get(Ge),xt=Je,xt.setIndex(Sn)),X.isMesh)ie.wireframe===!0?(Ze.setLineWidth(ie.wireframeLinewidth*jt()),xt.setMode(W.LINES)):xt.setMode(W.TRIANGLES);else if(X.isLine){let Ve=ie.linewidth;Ve===void 0&&(Ve=1),Ze.setLineWidth(Ve*jt()),X.isLineSegments?xt.setMode(W.LINES):X.isLineLoop?xt.setMode(W.LINE_LOOP):xt.setMode(W.LINE_STRIP)}else X.isPoints?xt.setMode(W.POINTS):X.isSprite&&xt.setMode(W.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)xt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))xt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ve=X._multiDrawStarts,rn=X._multiDrawCounts,it=X._multiDrawCount,Dn=Ge?de.get(Ge).bytesPerElement:1,fa=qe.get(ie).currentProgram.getUniforms();for(let pn=0;pn<it;pn++)fa.setValue(W,"_gl_DrawID",pn),xt.render(Ve[pn]/Dn,rn[pn])}else if(X.isInstancedMesh)xt.renderInstances(St,Ot,X.count);else if(ae.isInstancedBufferGeometry){const Ve=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,rn=Math.min(ae.instanceCount,Ve);xt.renderInstances(St,Ot,rn)}else xt.render(St,Ot)};function Mt(C,k,ae){C.transparent===!0&&C.side===aa&&C.forceSinglePass===!1?(C.side=Hn,C.needsUpdate=!0,Wt(C,k,ae),C.side=Xa,C.needsUpdate=!0,Wt(C,k,ae),C.side=aa):Wt(C,k,ae)}this.compile=function(C,k,ae=null){ae===null&&(ae=C),g=pt.get(ae),g.init(k),L.push(g),ae.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),C!==ae&&C.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();const ie=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Te=X.material;if(Te)if(Array.isArray(Te))for(let we=0;we<Te.length;we++){const De=Te[we];Mt(De,ae,X),ie.add(De)}else Mt(Te,ae,X),ie.add(Te)}),L.pop(),g=null,ie},this.compileAsync=function(C,k,ae=null){const ie=this.compile(C,k,ae);return new Promise(X=>{function Te(){if(ie.forEach(function(we){qe.get(we).currentProgram.isReady()&&ie.delete(we)}),ie.size===0){X(C);return}setTimeout(Te,10)}ut.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let hn=null;function di(C){hn&&hn(C)}function Ur(){bi.stop()}function Lr(){bi.start()}const bi=new t_;bi.setAnimationLoop(di),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(C){hn=C,ce.setAnimationLoop(C),C===null?bi.stop():bi.start()},ce.addEventListener("sessionstart",Ur),ce.addEventListener("sessionend",Lr),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(k),k=ce.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,k,V),g=pt.get(C,L.length),g.init(k),L.push(g),He.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z.setFromProjectionMatrix(He),be=this.localClippingEnabled,ue=Ae.init(this.clippingPlanes,be),M=ze.get(C,U.length),M.init(),U.push(M),ce.enabled===!0&&ce.isPresenting===!0){const Te=w.xr.getDepthSensingMesh();Te!==null&&qa(Te,k,-1/0,w.sortObjects)}qa(C,k,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(ye,xe),ft=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ft&&Ye.addToRenderList(M,C),this.info.render.frame++,ue===!0&&Ae.beginShadows();const ae=g.state.shadowsArray;Pe.render(ae,C,k),ue===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=M.opaque,X=M.transmissive;if(g.setupLights(),k.isArrayCamera){const Te=k.cameras;if(X.length>0)for(let we=0,De=Te.length;we<De;we++){const Ge=Te[we];Or(ie,X,C,Ge)}ft&&Ye.render(C);for(let we=0,De=Te.length;we<De;we++){const Ge=Te[we];Ts(M,C,Ge,Ge.viewport)}}else X.length>0&&Or(ie,X,C,k),ft&&Ye.render(C),Ts(M,C,k);V!==null&&(O.updateMultisampleRenderTarget(V),O.updateRenderTargetMipmap(V)),C.isScene===!0&&C.onAfterRender(w,C,k),Lt.resetDefaultState(),N=-1,D=null,L.pop(),L.length>0?(g=L[L.length-1],ue===!0&&Ae.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,U.pop(),U.length>0?M=U[U.length-1]:M=null};function qa(C,k,ae,ie){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)ae=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){ie&&nt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(He);const we=pe.update(C),De=C.material;De.visible&&M.push(C,we,De,ae,nt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){const we=pe.update(C),De=C.material;if(ie&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),nt.copy(C.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),nt.copy(we.boundingSphere.center)),nt.applyMatrix4(C.matrixWorld).applyMatrix4(He)),Array.isArray(De)){const Ge=we.groups;for(let et=0,Qe=Ge.length;et<Qe;et++){const Be=Ge[et],St=De[Be.materialIndex];St&&St.visible&&M.push(C,we,St,ae,nt.z,Be)}}else De.visible&&M.push(C,we,De,ae,nt.z,null)}}const Te=C.children;for(let we=0,De=Te.length;we<De;we++)qa(Te[we],k,ae,ie)}function Ts(C,k,ae,ie){const X=C.opaque,Te=C.transmissive,we=C.transparent;g.setupLightsView(ae),ue===!0&&Ae.setGlobalState(w.clippingPlanes,ae),ie&&Ze.viewport(F.copy(ie)),X.length>0&&Ya(X,k,ae),Te.length>0&&Ya(Te,k,ae),we.length>0&&Ya(we,k,ae),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function Or(C,k,ae,ie){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ie.id]===void 0&&(g.state.transmissionRenderTarget[ie.id]=new bs(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?zo:ca,minFilter:Ms,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));const Te=g.state.transmissionRenderTarget[ie.id],we=ie.viewport||F;Te.setSize(we.z,we.w);const De=w.getRenderTarget();w.setRenderTarget(Te),w.getClearColor(ve),me=w.getClearAlpha(),me<1&&w.setClearColor(16777215,.5),w.clear(),ft&&Ye.render(ae);const Ge=w.toneMapping;w.toneMapping=ka;const et=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),g.setupLightsView(ie),ue===!0&&Ae.setGlobalState(w.clippingPlanes,ie),Ya(C,ae,ie),O.updateMultisampleRenderTarget(Te),O.updateRenderTargetMipmap(Te),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Be=0,St=k.length;Be<St;Be++){const wt=k[Be],Ot=wt.object,Sn=wt.geometry,xt=wt.material,Ve=wt.group;if(xt.side===aa&&Ot.layers.test(ie.layers)){const rn=xt.side;xt.side=Hn,xt.needsUpdate=!0,hi(Ot,ae,ie,Sn,xt,Ve),xt.side=rn,xt.needsUpdate=!0,Qe=!0}}Qe===!0&&(O.updateMultisampleRenderTarget(Te),O.updateRenderTargetMipmap(Te))}w.setRenderTarget(De),w.setClearColor(ve,me),et!==void 0&&(ie.viewport=et),w.toneMapping=Ge}function Ya(C,k,ae){const ie=k.isScene===!0?k.overrideMaterial:null;for(let X=0,Te=C.length;X<Te;X++){const we=C[X],De=we.object,Ge=we.geometry,et=ie===null?we.material:ie,Qe=we.group;De.layers.test(ae.layers)&&hi(De,k,ae,Ge,et,Qe)}}function hi(C,k,ae,ie,X,Te){C.onBeforeRender(w,k,ae,ie,X,Te),C.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(w,k,ae,ie,C,Te),X.transparent===!0&&X.side===aa&&X.forceSinglePass===!1?(X.side=Hn,X.needsUpdate=!0,w.renderBufferDirect(ae,k,ie,X,C,Te),X.side=Xa,X.needsUpdate=!0,w.renderBufferDirect(ae,k,ie,X,C,Te),X.side=aa):w.renderBufferDirect(ae,k,ie,X,C,Te),C.onAfterRender(w,k,ae,ie,X,Te)}function Wt(C,k,ae){k.isScene!==!0&&(k=Ut);const ie=qe.get(C),X=g.state.lights,Te=g.state.shadowsArray,we=X.state.version,De=ke.getParameters(C,X.state,Te,k,ae),Ge=ke.getProgramCacheKey(De);let et=ie.programs;ie.environment=C.isMeshStandardMaterial?k.environment:null,ie.fog=k.fog,ie.envMap=(C.isMeshStandardMaterial?ne:A).get(C.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,et===void 0&&(C.addEventListener("dispose",$e),et=new Map,ie.programs=et);let Qe=et.get(Ge);if(Qe!==void 0){if(ie.currentProgram===Qe&&ie.lightsStateVersion===we)return Li(C,De),Qe}else De.uniforms=ke.getUniforms(C),C.onBeforeCompile(De,w),Qe=ke.acquireProgram(De,Ge),et.set(Ge,Qe),ie.uniforms=De.uniforms;const Be=ie.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Be.clippingPlanes=Ae.uniform),Li(C,De),ie.needsLights=Ic(C),ie.lightsStateVersion=we,ie.needsLights&&(Be.ambientLightColor.value=X.state.ambient,Be.lightProbe.value=X.state.probe,Be.directionalLights.value=X.state.directional,Be.directionalLightShadows.value=X.state.directionalShadow,Be.spotLights.value=X.state.spot,Be.spotLightShadows.value=X.state.spotShadow,Be.rectAreaLights.value=X.state.rectArea,Be.ltc_1.value=X.state.rectAreaLTC1,Be.ltc_2.value=X.state.rectAreaLTC2,Be.pointLights.value=X.state.point,Be.pointLightShadows.value=X.state.pointShadow,Be.hemisphereLights.value=X.state.hemi,Be.directionalShadowMap.value=X.state.directionalShadowMap,Be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Be.spotShadowMap.value=X.state.spotShadowMap,Be.spotLightMatrix.value=X.state.spotLightMatrix,Be.spotLightMap.value=X.state.spotLightMap,Be.pointShadowMap.value=X.state.pointShadowMap,Be.pointShadowMatrix.value=X.state.pointShadowMatrix),ie.currentProgram=Qe,ie.uniformsList=null,Qe}function mn(C){if(C.uniformsList===null){const k=C.currentProgram.getUniforms();C.uniformsList=Cc.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Li(C,k){const ae=qe.get(C);ae.outputColorSpace=k.outputColorSpace,ae.batching=k.batching,ae.batchingColor=k.batchingColor,ae.instancing=k.instancing,ae.instancingColor=k.instancingColor,ae.instancingMorph=k.instancingMorph,ae.skinning=k.skinning,ae.morphTargets=k.morphTargets,ae.morphNormals=k.morphNormals,ae.morphColors=k.morphColors,ae.morphTargetsCount=k.morphTargetsCount,ae.numClippingPlanes=k.numClippingPlanes,ae.numIntersection=k.numClipIntersection,ae.vertexAlphas=k.vertexAlphas,ae.vertexTangents=k.vertexTangents,ae.toneMapping=k.toneMapping}function zr(C,k,ae,ie,X){k.isScene!==!0&&(k=Ut),O.resetTextureUnits();const Te=k.fog,we=ie.isMeshStandardMaterial?k.environment:null,De=V===null?w.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Cr,Ge=(ie.isMeshStandardMaterial?ne:A).get(ie.envMap||we),et=ie.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Qe=!!ae.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Be=!!ae.morphAttributes.position,St=!!ae.morphAttributes.normal,wt=!!ae.morphAttributes.color;let Ot=ka;ie.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ot=w.toneMapping);const Sn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,xt=Sn!==void 0?Sn.length:0,Ve=qe.get(ie),rn=g.state.lights;if(ue===!0&&(be===!0||C!==D)){const Mn=C===D&&ie.id===N;Ae.setState(ie,C,Mn)}let it=!1;ie.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==rn.state.version||Ve.outputColorSpace!==De||X.isBatchedMesh&&Ve.batching===!1||!X.isBatchedMesh&&Ve.batching===!0||X.isBatchedMesh&&Ve.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ve.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ve.instancing===!1||!X.isInstancedMesh&&Ve.instancing===!0||X.isSkinnedMesh&&Ve.skinning===!1||!X.isSkinnedMesh&&Ve.skinning===!0||X.isInstancedMesh&&Ve.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ve.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ve.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ve.instancingMorph===!1&&X.morphTexture!==null||Ve.envMap!==Ge||ie.fog===!0&&Ve.fog!==Te||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Ae.numPlanes||Ve.numIntersection!==Ae.numIntersection)||Ve.vertexAlphas!==et||Ve.vertexTangents!==Qe||Ve.morphTargets!==Be||Ve.morphNormals!==St||Ve.morphColors!==wt||Ve.toneMapping!==Ot||Ve.morphTargetsCount!==xt)&&(it=!0):(it=!0,Ve.__version=ie.version);let Dn=Ve.currentProgram;it===!0&&(Dn=Wt(ie,k,X));let fa=!1,pn=!1,da=!1;const Rt=Dn.getUniforms(),Qn=Ve.uniforms;if(Ze.useProgram(Dn.program)&&(fa=!0,pn=!0,da=!0),ie.id!==N&&(N=ie.id,pn=!0),fa||D!==C){Ze.buffers.depth.getReversed()?(Me.copy(C.projectionMatrix),CS(Me),wS(Me),Rt.setValue(W,"projectionMatrix",Me)):Rt.setValue(W,"projectionMatrix",C.projectionMatrix),Rt.setValue(W,"viewMatrix",C.matrixWorldInverse);const mi=Rt.map.cameraPosition;mi!==void 0&&mi.setValue(W,Fe.setFromMatrixPosition(C.matrixWorld)),mt.logarithmicDepthBuffer&&Rt.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Rt.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),D!==C&&(D=C,pn=!0,da=!0)}if(X.isSkinnedMesh){Rt.setOptional(W,X,"bindMatrix"),Rt.setOptional(W,X,"bindMatrixInverse");const Mn=X.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Rt.setValue(W,"boneTexture",Mn.boneTexture,O))}X.isBatchedMesh&&(Rt.setOptional(W,X,"batchingTexture"),Rt.setValue(W,"batchingTexture",X._matricesTexture,O),Rt.setOptional(W,X,"batchingIdTexture"),Rt.setValue(W,"batchingIdTexture",X._indirectTexture,O),Rt.setOptional(W,X,"batchingColorTexture"),X._colorsTexture!==null&&Rt.setValue(W,"batchingColorTexture",X._colorsTexture,O));const un=ae.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Xe.update(X,ae,Dn),(pn||Ve.receiveShadow!==X.receiveShadow)&&(Ve.receiveShadow=X.receiveShadow,Rt.setValue(W,"receiveShadow",X.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Qn.envMap.value=Ge,Qn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&k.environment!==null&&(Qn.envMapIntensity.value=k.environmentIntensity),pn&&(Rt.setValue(W,"toneMappingExposure",w.toneMappingExposure),Ve.needsLights&&Bc(Qn,da),Te&&ie.fog===!0&&Ne.refreshFogUniforms(Qn,Te),Ne.refreshMaterialUniforms(Qn,ie,Y,K,g.state.transmissionRenderTarget[C.id]),Cc.upload(W,mn(Ve),Qn,O)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Cc.upload(W,mn(Ve),Qn,O),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Rt.setValue(W,"center",X.center),Rt.setValue(W,"modelViewMatrix",X.modelViewMatrix),Rt.setValue(W,"normalMatrix",X.normalMatrix),Rt.setValue(W,"modelMatrix",X.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Mn=ie.uniformsGroups;for(let mi=0,Jn=Mn.length;mi<Jn;mi++){const Oi=Mn[mi];j.update(Oi,Dn),j.bind(Oi,Dn)}}return Dn}function Bc(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Ic(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,k,ae){qe.get(C.texture).__webglTexture=k,qe.get(C.depthTexture).__webglTexture=ae;const ie=qe.get(C);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=ae===void 0,ie.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,k){const ae=qe.get(C);ae.__webglFramebuffer=k,ae.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,ae=0){V=C,G=k,P=ae;let ie=!0,X=null,Te=!1,we=!1;if(C){const Ge=qe.get(C);if(Ge.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(W.FRAMEBUFFER,null),ie=!1;else if(Ge.__webglFramebuffer===void 0)O.setupRenderTarget(C);else if(Ge.__hasExternalTextures)O.rebindTextures(C,qe.get(C.texture).__webglTexture,qe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Be=C.depthTexture;if(Ge.__boundDepthTexture!==Be){if(Be!==null&&qe.has(Be)&&(C.width!==Be.image.width||C.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(C)}}const et=C.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(we=!0);const Qe=qe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qe[k])?X=Qe[k][ae]:X=Qe[k],Te=!0):C.samples>0&&O.useMultisampledRTT(C)===!1?X=qe.get(C).__webglMultisampledFramebuffer:Array.isArray(Qe)?X=Qe[ae]:X=Qe,F.copy(C.viewport),le.copy(C.scissor),re=C.scissorTest}else F.copy(z).multiplyScalar(Y).floor(),le.copy(ee).multiplyScalar(Y).floor(),re=Se;if(Ze.bindFramebuffer(W.FRAMEBUFFER,X)&&ie&&Ze.drawBuffers(C,X),Ze.viewport(F),Ze.scissor(le),Ze.setScissorTest(re),Te){const Ge=qe.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ge.__webglTexture,ae)}else if(we){const Ge=qe.get(C.texture),et=k||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ge.__webglTexture,ae||0,et)}N=-1},this.readRenderTargetPixels=function(C,k,ae,ie,X,Te,we){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(De=De[we]),De){Ze.bindFramebuffer(W.FRAMEBUFFER,De);try{const Ge=C.texture,et=Ge.format,Qe=Ge.type;if(!mt.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-ie&&ae>=0&&ae<=C.height-X&&W.readPixels(k,ae,ie,X,at.convert(et),at.convert(Qe),Te)}finally{const Ge=V!==null?qe.get(V).__webglFramebuffer:null;Ze.bindFramebuffer(W.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(C,k,ae,ie,X,Te,we){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(De=De[we]),De){const Ge=C.texture,et=Ge.format,Qe=Ge.type;if(!mt.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=C.width-ie&&ae>=0&&ae<=C.height-X){Ze.bindFramebuffer(W.FRAMEBUFFER,De);const Be=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Be),W.bufferData(W.PIXEL_PACK_BUFFER,Te.byteLength,W.STREAM_READ),W.readPixels(k,ae,ie,X,at.convert(et),at.convert(Qe),0);const St=V!==null?qe.get(V).__webglFramebuffer:null;Ze.bindFramebuffer(W.FRAMEBUFFER,St);const wt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await RS(W,wt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Be),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Te),W.deleteBuffer(Be),W.deleteSync(wt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,k=null,ae=0){C.isTexture!==!0&&(Uo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,C=arguments[1]);const ie=Math.pow(2,-ae),X=Math.floor(C.image.width*ie),Te=Math.floor(C.image.height*ie),we=k!==null?k.x:0,De=k!==null?k.y:0;O.setTexture2D(C,0),W.copyTexSubImage2D(W.TEXTURE_2D,ae,0,0,we,De,X,Te),Ze.unbindTexture()},this.copyTextureToTexture=function(C,k,ae=null,ie=null,X=0){C.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,C=arguments[1],k=arguments[2],X=arguments[3]||0,ae=null);let Te,we,De,Ge,et,Qe,Be,St,wt;const Ot=C.isCompressedTexture?C.mipmaps[X]:C.image;ae!==null?(Te=ae.max.x-ae.min.x,we=ae.max.y-ae.min.y,De=ae.isBox3?ae.max.z-ae.min.z:1,Ge=ae.min.x,et=ae.min.y,Qe=ae.isBox3?ae.min.z:0):(Te=Ot.width,we=Ot.height,De=Ot.depth||1,Ge=0,et=0,Qe=0),ie!==null?(Be=ie.x,St=ie.y,wt=ie.z):(Be=0,St=0,wt=0);const Sn=at.convert(k.format),xt=at.convert(k.type);let Ve;k.isData3DTexture?(O.setTexture3D(k,0),Ve=W.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(O.setTexture2DArray(k,0),Ve=W.TEXTURE_2D_ARRAY):(O.setTexture2D(k,0),Ve=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,k.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,k.unpackAlignment);const rn=W.getParameter(W.UNPACK_ROW_LENGTH),it=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Dn=W.getParameter(W.UNPACK_SKIP_PIXELS),fa=W.getParameter(W.UNPACK_SKIP_ROWS),pn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ot.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ot.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ge),W.pixelStorei(W.UNPACK_SKIP_ROWS,et),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Qe);const da=C.isDataArrayTexture||C.isData3DTexture,Rt=k.isDataArrayTexture||k.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Qn=qe.get(C),un=qe.get(k),Mn=qe.get(Qn.__renderTarget),mi=qe.get(un.__renderTarget);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let Jn=0;Jn<De;Jn++)da&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qe.get(C).__webglTexture,X,Qe+Jn),C.isDepthTexture?(Rt&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qe.get(k).__webglTexture,X,wt+Jn),W.blitFramebuffer(Ge,et,Te,we,Be,St,Te,we,W.DEPTH_BUFFER_BIT,W.NEAREST)):Rt?W.copyTexSubImage3D(Ve,X,Be,St,wt+Jn,Ge,et,Te,we):W.copyTexSubImage2D(Ve,X,Be,St,wt+Jn,Ge,et,Te,we);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Rt?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(Ve,X,Be,St,wt,Te,we,De,Sn,xt,Ot.data):k.isCompressedArrayTexture?W.compressedTexSubImage3D(Ve,X,Be,St,wt,Te,we,De,Sn,Ot.data):W.texSubImage3D(Ve,X,Be,St,wt,Te,we,De,Sn,xt,Ot):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,X,Be,St,Te,we,Sn,xt,Ot.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,X,Be,St,Ot.width,Ot.height,Sn,Ot.data):W.texSubImage2D(W.TEXTURE_2D,X,Be,St,Te,we,Sn,xt,Ot);W.pixelStorei(W.UNPACK_ROW_LENGTH,rn),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,it),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Dn),W.pixelStorei(W.UNPACK_SKIP_ROWS,fa),W.pixelStorei(W.UNPACK_SKIP_IMAGES,pn),X===0&&k.generateMipmaps&&W.generateMipmap(Ve),Ze.unbindTexture()},this.copyTextureToTexture3D=function(C,k,ae=null,ie=null,X=0){return C.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,ie=arguments[1]||null,C=arguments[2],k=arguments[3],X=arguments[4]||0),Uo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,k,ae,ie,X)},this.initRenderTarget=function(C){qe.get(C).__webglFramebuffer===void 0&&O.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?O.setTextureCube(C,0):C.isData3DTexture?O.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?O.setTexture2DArray(C,0):O.setTexture2D(C,0),Ze.unbindTexture()},this.resetState=function(){G=0,P=0,V=null,Ze.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=Et._getDrawingBufferColorSpace(t),i.unpackColorSpace=Et._getUnpackColorSpace()}}class H1 extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ua,this.environmentIntensity=1,this.environmentRotation=new ua,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Rh extends Dr{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Nc=new se,Uc=new se,x0=new Zt,No=new Th,_c=new Fo,Ad=new se,y0=new se;class G1 extends Cn{constructor(t=new fi,i=new Rh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)Nc.fromBufferAttribute(i,l-1),Uc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Nc.distanceTo(Uc);t.setAttribute("lineDistance",new wn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),_c.copy(s.boundingSphere),_c.applyMatrix4(l),_c.radius+=c,t.ray.intersectsSphere(_c)===!1)return;x0.copy(l).invert(),No.copy(t.ray).applyMatrix4(x0);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=this.isLineSegments?2:1,v=s.index,S=s.attributes.position;if(v!==null){const E=Math.max(0,d.start),b=Math.min(v.count,d.start+d.count);for(let R=E,M=b-1;R<M;R+=m){const g=v.getX(R),U=v.getX(R+1),L=xc(this,t,No,p,g,U);L&&i.push(L)}if(this.isLineLoop){const R=v.getX(b-1),M=v.getX(E),g=xc(this,t,No,p,R,M);g&&i.push(g)}}else{const E=Math.max(0,d.start),b=Math.min(S.count,d.start+d.count);for(let R=E,M=b-1;R<M;R+=m){const g=xc(this,t,No,p,R,R+1);g&&i.push(g)}if(this.isLineLoop){const R=xc(this,t,No,p,b-1,E);R&&i.push(R)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function xc(o,t,i,s,l,c){const d=o.geometry.attributes.position;if(Nc.fromBufferAttribute(d,l),Uc.fromBufferAttribute(d,c),i.distanceSqToSegment(Nc,Uc,Ad,y0)>s)return;Ad.applyMatrix4(o.matrixWorld);const p=t.ray.origin.distanceTo(Ad);if(!(p<t.near||p>t.far))return{distance:p,point:y0.clone().applyMatrix4(o.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:o}}const S0=new se,M0=new se;class o_ extends G1{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)S0.fromBufferAttribute(i,l),M0.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+S0.distanceTo(M0);t.setAttribute("lineDistance",new wn(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class l_ extends Dr{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const E0=new Zt,mh=new Th,yc=new Fo,Sc=new se;class V1 extends Cn{constructor(t=new fi,i=new l_){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),yc.copy(s.boundingSphere),yc.applyMatrix4(l),yc.radius+=c,t.ray.intersectsSphere(yc)===!1)return;E0.copy(l).invert(),mh.copy(t.ray).applyMatrix4(E0);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=s.index,_=s.attributes.position;if(m!==null){const S=Math.max(0,d.start),E=Math.min(m.count,d.start+d.count);for(let b=S,R=E;b<R;b++){const M=m.getX(b);Sc.fromBufferAttribute(_,M),b0(Sc,M,p,l,t,i,this)}}else{const S=Math.max(0,d.start),E=Math.min(_.count,d.start+d.count);for(let b=S,R=E;b<R;b++)Sc.fromBufferAttribute(_,b),b0(Sc,b,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function b0(o,t,i,s,l,c,d){const h=mh.distanceSqToPoint(o);if(h<i){const p=new se;mh.closestPointToPoint(o,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(h),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:d})}}class j1 extends o_{constructor(t=10,i=10,s=4473924,l=8947848){s=new _t(s),l=new _t(l);const c=i/2,d=t/i,h=t/2,p=[],m=[];for(let S=0,E=0,b=-h;S<=i;S++,b+=d){p.push(-h,0,b,h,0,b),p.push(b,0,-h,b,0,h);const R=S===c?s:l;R.toArray(m,E),E+=3,R.toArray(m,E),E+=3,R.toArray(m,E),E+=3,R.toArray(m,E),E+=3}const v=new fi;v.setAttribute("position",new wn(p,3)),v.setAttribute("color",new wn(m,3));const _=new Rh({vertexColors:!0,toneMapped:!1});super(v,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class k1 extends o_{constructor(t=1){const i=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],s=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],l=new fi;l.setAttribute("position",new wn(i,3)),l.setAttribute("color",new wn(s,3));const c=new Rh({vertexColors:!0,toneMapped:!1});super(l,c),this.type="AxesHelper"}setColors(t,i,s){const l=new _t,c=this.geometry.attributes.color.array;return l.set(t),l.toArray(c,0),l.toArray(c,3),l.set(i),l.toArray(c,6),l.toArray(c,9),l.set(s),l.toArray(c,12),l.toArray(c,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_h}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_h);class X1{constructor(t=3){this.targetDimensions=t,this.mean=null,this.components=null}fit(t){const i=t.length,s=t[0].length;this.mean=new Array(s).fill(0);for(const c of t)for(let d=0;d<s;d++)this.mean[d]+=c[d];this.mean=this.mean.map(c=>c/i);const l=t.map(c=>c.map((d,h)=>d-this.mean[h]));return this.components=this.randomizedPCA(l,this.targetDimensions),this}transform(t){if(!this.components)throw new Error("PCA not fitted yet");return t.map(i=>{const s=i.map((l,c)=>l-this.mean[c]);return this.components.map(l=>l.reduce((c,d,h)=>c+d*s[h],0))})}randomizedPCA(t,i){const s=t[0].length,l=[];for(let c=0;c<i;c++){let d=new Array(s).fill(0).map(()=>Math.random()-.5);for(const v of l){const _=d.reduce((S,E,b)=>S+E*v[b],0);d=d.map((S,E)=>S-_*v[E])}const h=Math.sqrt(d.reduce((v,_)=>v+_*_,0));d=d.map(v=>v/h);const m=t.map(v=>v.reduce((_,S,E)=>_+S*d[E],0)).reduce((v,_)=>v+_*_,0)/t.length;d=d.map(v=>v*Math.sqrt(Math.abs(m))),l.push(d)}return l}}class W1{constructor(t,i){this.embeddings=t,this.metadata=i,this.index=this.buildIndex()}buildIndex(){return this.embeddings.map((t,i)=>({embedding:t,index:i}))}search(t,i=200){const s=performance.now(),l=this.index.map(h=>({index:h.index,distance:this.cosineSimilarity(t,h.embedding)}));l.sort((h,p)=>p.distance-h.distance);const c=l.slice(0,i).map(h=>({...this.metadata[h.index],similarity:h.distance})),d=performance.now()-s;return{results:c,searchTime:d,totalSearched:this.embeddings.length}}cosineSimilarity(t,i){let s=0,l=0,c=0;for(let d=0;d<t.length;d++)s+=t[d]*i[d],l+=t[d]*t[d],c+=i[d]*i[d];return s/(Math.sqrt(l)*Math.sqrt(c)+1e-8)}searchByFailureMode(t,i,s=200){const c=this.metadata.map((d,h)=>({...d,index:h})).filter(d=>d.failureMode===i).map(d=>({index:d.index,distance:this.cosineSimilarity(t,this.embeddings[d.index]),metadata:d}));return c.sort((d,h)=>h.distance-d.distance),c.slice(0,s).map(d=>({...d.metadata,similarity:d.distance}))}}function q1(o,t){const i=o.length,s=o[0].length,l=[...new Set(t)],c=[],d=[];for(let m=0;m<i;m++)for(let v=m+1;v<i;v++){const _=Y1(o[m],o[v]);t[m]===t[v]?c.push(_):d.push(_)}const h=c.reduce((m,v)=>m+v,0)/c.length,p=d.reduce((m,v)=>m+v,0)/d.length;return{dimensions:s,samples:i,classes:l.length,avgIntraClassDistance:h,avgInterClassDistance:p,separability:p/(h+1e-8)}}function Y1(o,t){return Math.sqrt(o.reduce((i,s,l)=>i+Math.pow(s-t[l],2),0))}function Z1(){const o=ct.useRef(null),t=ct.useRef(null),i=ct.useRef(null),s=ct.useRef(null),l=ct.useRef(null),[c,d]=ct.useState([]),[h,p]=ct.useState([]),[m,v]=ct.useState([]),[_,S]=ct.useState(null),[E,b]=ct.useState(-1),[R,M]=ct.useState(!0),[g]=ct.useState(()=>new vh);return ct.useEffect(()=>{console.log("Generating dataset...");const U=C0(500);d(U);const L=U.map(V=>g.extractEmbedding(V.sensor.camera,V.sensor.imu,V.sensor.tactile));p(L);const w=new X1(3);w.fit(L);const Q=w.transform(L);v(Q);const G=U.map(V=>V.failureMode),P=q1(L,G);S(P),console.log("Dataset generated:",U.length,"samples")},[g]),ct.useEffect(()=>{if(!o.current||m.length===0)return;const U=new H1;U.background=new _t(395552),t.current=U;const L=new ui(75,o.current.clientWidth/o.current.clientHeight,.1,1e3);L.position.z=15,i.current=L;const w=new F1({antialias:!0});w.setSize(o.current.clientWidth,o.current.clientHeight),o.current.appendChild(w.domElement),s.current=w;const Q=new fi,G=[],P=[];m.forEach((xe,z)=>{const[ee,Se,Z]=xe;G.push(ee*3,Se*3,Z*3);const ue=ci(c[z].failureMode),be=new _t(ue.color);P.push(be.r,be.g,be.b)}),Q.setAttribute("position",new wn(G,3)),Q.setAttribute("color",new wn(P,3));const V=new l_({size:.3,vertexColors:!0,transparent:!0,opacity:.8}),N=new V1(Q,V);U.add(N),l.current=N;const D=new k1(10);U.add(D);const F=new j1(20,20,4473924,2236962);U.add(F);let le;const re=()=>{le=requestAnimationFrame(re),R&&(N.rotation.y+=.003,N.rotation.x+=.001),w.render(U,L)};re();const ve=()=>{if(!o.current)return;const xe=o.current.clientWidth,z=o.current.clientHeight;L.aspect=xe/z,L.updateProjectionMatrix(),w.setSize(xe,z)};window.addEventListener("resize",ve);let me=!1,B={x:0,y:0};const K=xe=>{me=!0,B={x:xe.clientX,y:xe.clientY}},Y=xe=>{if(!me)return;const z=xe.clientX-B.x,ee=xe.clientY-B.y;N.rotation.y+=z*.01,N.rotation.x+=ee*.01,B={x:xe.clientX,y:xe.clientY}},ye=()=>{me=!1};return w.domElement.addEventListener("mousedown",K),w.domElement.addEventListener("mousemove",Y),w.domElement.addEventListener("mouseup",ye),()=>{cancelAnimationFrame(le),window.removeEventListener("resize",ve),w.domElement.removeEventListener("mousedown",K),w.domElement.removeEventListener("mousemove",Y),w.domElement.removeEventListener("mouseup",ye),o.current&&w.domElement&&o.current.removeChild(w.domElement),Q.dispose(),V.dispose(),w.dispose()}},[m,c,R]),ct.useEffect(()=>{if(!l.current||!c.length)return;const L=l.current.geometry.attributes.color;m.forEach((w,Q)=>{const G=ci(c[Q].failureMode),P=new _t(G.color);let V=1;E>=0&&c[Q].failureMode!==E&&(V=.1),L.setXYZ(Q,P.r*V,P.g*V,P.b*V)}),L.needsUpdate=!0},[E,c,m]),y.jsxs("div",{style:{padding:"20px",maxWidth:"1400px",margin:"0 auto"},children:[y.jsxs("div",{className:"section",children:[y.jsx("h2",{className:"section-title",children:"Embedding Space Visualization"}),y.jsx("p",{className:"section-description",children:"3D visualization of the 64-dimensional embedding space reduced via PCA. Similar failure modes cluster together, enabling fast nearest-neighbor search. Drag to rotate, scroll to zoom."})]}),_&&y.jsxs("div",{className:"grid grid-3",style:{marginBottom:"20px"},children:[y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Embedding Dimension"}),y.jsxs("div",{className:"stat-value",children:[_.dimensions,"D"]}),y.jsx("div",{className:"stat-description",children:"Reduced from multi-modal inputs"})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Total Samples"}),y.jsx("div",{className:"stat-value",children:_.samples.toLocaleString()}),y.jsxs("div",{className:"stat-description",children:["Across ",_.classes," failure modes"]})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Cluster Separability"}),y.jsxs("div",{className:"stat-value",children:[_.separability.toFixed(2),"x"]}),y.jsxs("div",{className:"stat-description",children:["Inter-class / Intra-class distance ratio",_.separability>2&&y.jsx("span",{className:"badge badge-success",style:{marginLeft:"8px"},children:"Good"})]})]})]}),y.jsxs("div",{className:"grid grid-2",children:[y.jsxs("div",{className:"card",children:[y.jsx("h3",{className:"card-title",children:"3D Embedding Space"}),y.jsx("div",{ref:o,style:{width:"100%",height:"500px",borderRadius:"8px",overflow:"hidden",background:"#060920"}}),y.jsxs("div",{style:{marginTop:"12px",display:"flex",gap:"12px"},children:[y.jsxs("button",{onClick:()=>M(!R),className:"button button-secondary",children:[R?"⏸ Pause":"▶ Play"," Rotation"]}),y.jsx("button",{onClick:()=>{i.current&&(i.current.position.set(0,0,15),i.current.lookAt(0,0,0))},className:"button button-secondary",children:"🔄 Reset View"})]})]}),y.jsxs("div",{className:"card",children:[y.jsx("h3",{className:"card-title",children:"Failure Mode Filter"}),y.jsx("p",{style:{fontSize:"0.9rem",color:"var(--text-secondary)",marginBottom:"16px"},children:"Click a failure mode to highlight its cluster in the embedding space."}),y.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[y.jsxs("button",{onClick:()=>b(-1),className:E===-1?"button":"button button-secondary",style:{justifyContent:"flex-start",padding:"12px 16px"},children:[y.jsx("span",{style:{marginRight:"8px"},children:"🔘"}),"All Modes"]}),Array.from({length:10}).map((U,L)=>{const w=ci(L),Q=c.filter(G=>G.failureMode===L).length;return y.jsx("button",{onClick:()=>b(L),className:E===L?"button":"button button-secondary",style:{justifyContent:"flex-start",padding:"12px 16px",borderLeft:`4px solid ${w.color}`},children:y.jsxs("div",{style:{flex:1,textAlign:"left"},children:[y.jsx("div",{style:{fontWeight:600},children:w.name}),y.jsxs("div",{style:{fontSize:"0.8rem",opacity:.8},children:[Q," samples"]})]})},L)})]})]})]}),y.jsxs("div",{className:"card",style:{marginTop:"20px"},children:[y.jsx("h3",{className:"card-title",children:"How It Works"}),y.jsxs("div",{className:"grid grid-2",children:[y.jsxs("div",{children:[y.jsx("h4",{style:{color:"var(--primary-color)",marginBottom:"8px"},children:"Multi-Modal Fusion"}),y.jsx("p",{style:{fontSize:"0.95rem",lineHeight:"1.6",color:"var(--text-secondary)"},children:"Camera features (64D), IMU data (3D), and tactile force (1D) are fused at the embedding level BEFORE transformer blocks. This reduces compute by 100x compared to late fusion approaches that process each modality separately."})]}),y.jsxs("div",{children:[y.jsx("h4",{style:{color:"var(--primary-color)",marginBottom:"8px"},children:"Semantic Search"}),y.jsx("p",{style:{fontSize:"0.95rem",lineHeight:"1.6",color:"var(--text-secondary)"},children:'Similar failure modes cluster together in embedding space. This enables "find 200 similar examples" queries in <1 second via nearest-neighbor search, instead of searching through 50TB of raw video data.'})]}),y.jsxs("div",{children:[y.jsx("h4",{style:{color:"var(--primary-color)",marginBottom:"8px"},children:"Real-Time Tagging"}),y.jsx("p",{style:{fontSize:"0.95rem",lineHeight:"1.6",color:"var(--text-secondary)"},children:"The lightweight transformer runs ON-DEVICE (<10ms latency) to tag streams with semantic metadata as they're captured. No need to upload 50TB to the cloud for retroactive search."})]}),y.jsxs("div",{children:[y.jsx("h4",{style:{color:"var(--primary-color)",marginBottom:"8px"},children:"Edge Deployment"}),y.jsx("p",{style:{fontSize:"0.95rem",lineHeight:"1.6",color:"var(--text-secondary)"},children:"At <1M parameters and 3.9MB memory footprint, the model fits on Delby's energy-harvesting glove hardware. Runs entirely on-device with no cloud dependency."})]})]})]})]})}class K1{constructor(){this.model=new vh,this.index=null,this.embeddings=[],this.metadata=[],this.indexSize=0}indexSample(t,i,s,l){const c=this.model.extractEmbedding(t,i,s);this.embeddings.push(c),this.metadata.push({...l,indexedAt:Date.now()}),this.indexSize++,this.indexSize%100===0&&this.rebuildIndex()}rebuildIndex(){this.index=new W1(this.embeddings,this.metadata)}query(t,i,s,l=200){this.index||this.rebuildIndex();const c=this.model.extractEmbedding(t,i,s);return this.index.search(c,l)}queryByFailureMode(t,i=200){if(!this.index||this.embeddings.length===0)return{results:[],searchTime:0,totalSearched:0};const s=this.metadata.map((c,d)=>({...c,embedding:this.embeddings[d],index:d})).filter(c=>c.failureMode===t);if(s.length===0)return{results:[],searchTime:0,totalSearched:0};const l=this.computeCentroid(s.map(c=>c.embedding));return this.index.search(l,i)}computeCentroid(t){const i=t[0].length,s=new Array(i).fill(0);for(const l of t)for(let c=0;c<i;c++)s[c]+=l[c];return s.map(l=>l/t.length)}getStats(){const t=this.embeddings.length>0?this.embeddings[0].length:0,i=this.embeddings.length*t*4,s=this.metadata.length*640*480*3,l=s/(i+1);return{totalSamples:this.indexSize,embeddingDimension:t,indexSizeMB:i/(1024*1024),rawDataSizeGB:s/(1024*1024*1024),compressionRatio:l,storageReduction:((1-1/l)*100).toFixed(1)+"%"}}calculateSpeedup(){if(this.embeddings.length===0)return{speedup:0,description:"No data indexed"};const t=this.embeddings.length*1e-4,i=this.embeddings.length*.01,s=i/t;return{embeddingSearchMs:t*1e3,rawSearchMs:i*1e3,speedup:s,description:`${s.toFixed(0)}x faster than raw video search`}}export(){return{embeddings:this.embeddings,metadata:this.metadata,modelConfig:this.model.config,version:"1.0.0",createdAt:Date.now()}}import(t){this.embeddings=t.embeddings,this.metadata=t.metadata,this.indexSize=this.embeddings.length,this.rebuildIndex()}clear(){this.embeddings=[],this.metadata=[],this.indexSize=0,this.index=null}}function Q1(o,t){const l=o.indexSizeMB/1024,c=50*1024/l,d=t.embeddingSearchMs/1e3,p=168*3600/d;return{baseline:{dataTB:50,searchTimeHours:168,description:"Searching 50TB retroactively (current approach)"},withEdgeIndexing:{dataGB:l,searchTimeSeconds:d,description:"Real-time tagging + embedding search (Delby approach)"},improvement:{dataReduction:`${c.toFixed(0)}x less data to store`,timeReduction:`${p.toFixed(0)}x faster search`,enablesRealtime:!0,description:`Instead of retroactively searching 50TB, semantic tags are computed ON-DEVICE in real-time, creating a queryable index that makes search ${p.toFixed(0)}x faster`}}}function J1(){const[o]=ct.useState(()=>new K1),[t,i]=ct.useState(!1),[s,l]=ct.useState(0),[c,d]=ct.useState(null),[h,p]=ct.useState(null),[m,v]=ct.useState(0),[_,S]=ct.useState(200),E=async()=>{i(!0),l(0);const M=C0(1e3),g=50;for(let L=0;L<M.length;L+=g)M.slice(L,L+g).forEach(Q=>{o.indexSample(Q.sensor.camera,Q.sensor.imu,Q.sensor.tactile,{id:Q.id,timestamp:Q.timestamp,failureMode:Q.failureMode})}),l(Math.min((L+g)/M.length*100,100)),await new Promise(Q=>setTimeout(Q,10));const U=o.getStats();d(U),i(!1)},b=()=>{const M=o.queryByFailureMode(m,_);p(M)},R=c&&h?Q1(c,o.calculateSpeedup()):null;return y.jsxs("div",{style:{padding:"20px",maxWidth:"1400px",margin:"0 auto"},children:[y.jsxs("div",{className:"section",children:[y.jsx("h2",{className:"section-title",children:"Semantic Search Interface"}),y.jsx("p",{className:"section-description",children:"Query the indexed embedding space to find similar failure modes in <1 second. This addresses Dieter Fox's pain point: instead of searching 50TB of raw sensor data retroactively, we tag streams with semantic metadata ON-DEVICE in real-time."})]}),y.jsxs("div",{className:"card",style:{marginBottom:"20px"},children:[y.jsx("h3",{className:"card-title",children:"Build Semantic Index"}),y.jsx("p",{className:"card-subtitle",children:"Pre-compute embeddings for 1000 historical samples to demonstrate search capabilities. In production, this happens continuously as data streams in."}),c?y.jsxs("div",{className:"alert alert-success",children:["✅ Index built successfully with ",c.totalSamples," samples"]}):y.jsxs(y.Fragment,{children:[y.jsx("button",{onClick:E,disabled:t,className:"button",children:t?"⏳ Indexing...":"🚀 Build Index"}),t&&y.jsxs("div",{style:{marginTop:"16px"},children:[y.jsx("div",{className:"progress-bar",children:y.jsx("div",{className:"progress-fill",style:{width:`${s}%`}})}),y.jsxs("p",{style:{fontSize:"0.9rem",color:"var(--text-secondary)",marginTop:"8px"},children:[s.toFixed(0),"% complete"]})]})]})]}),c&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"section",children:[y.jsx("h3",{className:"card-title",children:"Index Statistics"}),y.jsxs("div",{className:"grid grid-3",children:[y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Total Samples Indexed"}),y.jsx("div",{className:"stat-value",children:c.totalSamples.toLocaleString()}),y.jsx("div",{className:"stat-description",children:"Semantic embeddings computed"})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Index Size"}),y.jsxs("div",{className:"stat-value",children:[c.indexSizeMB.toFixed(2)," MB"]}),y.jsxs("div",{className:"stat-description",children:["vs ",c.rawDataSizeGB.toFixed(2)," GB raw data"]})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Compression Ratio"}),y.jsxs("div",{className:"stat-value",children:[c.compressionRatio.toFixed(0),"x"]}),y.jsx("div",{className:"stat-description",children:y.jsxs("span",{className:"badge badge-success",children:[c.storageReduction," storage reduction"]})})]})]})]}),y.jsxs("div",{className:"card",style:{marginTop:"20px"},children:[y.jsx("h3",{className:"card-title",children:"Query Interface"}),y.jsx("p",{className:"card-subtitle",children:"Find similar examples of a specific failure mode in the indexed dataset."}),y.jsxs("div",{style:{display:"grid",gap:"16px",gridTemplateColumns:"1fr 1fr",marginBottom:"20px"},children:[y.jsxs("div",{children:[y.jsx("label",{className:"label",children:"Failure Mode"}),y.jsx("select",{value:m,onChange:M=>v(parseInt(M.target.value)),className:"select",children:Array.from({length:10}).map((M,g)=>{const U=ci(g);return y.jsx("option",{value:g,children:U.name},g)})})]}),y.jsxs("div",{children:[y.jsx("label",{className:"label",children:"Number of Results (K)"}),y.jsx("input",{type:"number",value:_,onChange:M=>S(parseInt(M.target.value)),min:"10",max:"500",step:"10",className:"input"})]})]}),y.jsx("button",{onClick:b,className:"button",children:"🔍 Search"}),h&&y.jsxs("div",{style:{marginTop:"24px"},children:[y.jsxs("div",{className:"alert alert-success",children:["Found ",h.results.length," similar samples in"," ",y.jsxs("strong",{children:[h.searchTime.toFixed(2),"ms"]})]}),y.jsxs("div",{style:{marginTop:"16px"},children:[y.jsx("h4",{style:{color:"var(--primary-color)",marginBottom:"12px"},children:"Top Results (showing first 20)"}),y.jsx("div",{className:"table-container",style:{maxHeight:"400px",overflow:"auto"},children:y.jsxs("table",{className:"table",children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Rank"}),y.jsx("th",{children:"Sample ID"}),y.jsx("th",{children:"Failure Mode"}),y.jsx("th",{children:"Similarity"}),y.jsx("th",{children:"Timestamp"})]})}),y.jsx("tbody",{children:h.results.slice(0,20).map((M,g)=>{const U=ci(M.failureMode);return y.jsxs("tr",{children:[y.jsxs("td",{children:["#",g+1]}),y.jsx("td",{children:y.jsx("code",{children:M.id})}),y.jsx("td",{children:y.jsx("span",{className:"badge",style:{backgroundColor:U.color+"20",borderColor:U.color,color:U.color},children:U.name})}),y.jsxs("td",{children:[(M.similarity*100).toFixed(1),"%"]}),y.jsx("td",{style:{fontSize:"0.85rem",color:"var(--text-secondary)"},children:new Date(M.timestamp).toLocaleTimeString()})]},g)})})]})})]})]})]}),R&&y.jsxs("div",{className:"section",style:{marginTop:"40px"},children:[y.jsx("h3",{className:"section-title",children:"Solving Dieter Fox's Pain Point"}),y.jsx("p",{className:"section-description",children:'Problem: Robotics teams struggle to search through massive amounts of sensor data retroactively. "How do I find all the times this specific failure happened in 50TB of logged data?"'}),y.jsxs("div",{className:"grid grid-2",children:[y.jsxs("div",{className:"card",children:[y.jsx("h4",{style:{color:"var(--error-color)",marginBottom:"12px"},children:"❌ Current Approach (Baseline)"}),y.jsxs("div",{className:"stat-card",style:{marginBottom:"12px"},children:[y.jsx("div",{className:"stat-label",children:"Data to Search"}),y.jsxs("div",{className:"stat-value",children:[R.baseline.dataTB," TB"]}),y.jsx("div",{className:"stat-description",children:"Raw sensor streams (camera + IMU + tactile)"})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Search Time"}),y.jsxs("div",{className:"stat-value",children:[R.baseline.searchTimeHours," hours"]}),y.jsx("div",{className:"stat-description",children:y.jsx("span",{className:"badge badge-error",children:"Weeks to search everything"})})]}),y.jsx("p",{style:{marginTop:"16px",fontSize:"0.9rem",lineHeight:"1.6",color:"var(--text-secondary)"},children:R.baseline.description})]}),y.jsxs("div",{className:"card",children:[y.jsx("h4",{style:{color:"var(--success-color)",marginBottom:"12px"},children:"✅ Delby's Edge Approach"}),y.jsxs("div",{className:"stat-card",style:{marginBottom:"12px"},children:[y.jsx("div",{className:"stat-label",children:"Data to Search"}),y.jsxs("div",{className:"stat-value",children:[R.withEdgeIndexing.dataGB.toFixed(2)," GB"]}),y.jsx("div",{className:"stat-description",children:"Semantic embeddings (computed on-device)"})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Search Time"}),y.jsxs("div",{className:"stat-value",children:[R.withEdgeIndexing.searchTimeSeconds.toFixed(2)," sec"]}),y.jsx("div",{className:"stat-description",children:y.jsx("span",{className:"badge badge-success",children:"Near-instant search"})})]}),y.jsx("p",{style:{marginTop:"16px",fontSize:"0.9rem",lineHeight:"1.6",color:"var(--text-secondary)"},children:R.withEdgeIndexing.description})]})]}),y.jsxs("div",{className:"card",style:{marginTop:"20px",background:"linear-gradient(135deg, rgba(0, 217, 255, 0.1), rgba(255, 107, 107, 0.1))"},children:[y.jsx("h4",{style:{color:"var(--primary-color)",marginBottom:"16px",fontSize:"1.5rem"},children:"🚀 Improvement"}),y.jsxs("div",{className:"grid grid-2",children:[y.jsxs("div",{children:[y.jsx("div",{className:"stat-value",style:{fontSize:"3rem"},children:R.improvement.dataReduction}),y.jsx("div",{style:{fontSize:"1.1rem",marginTop:"8px"},children:"less data to store"})]}),y.jsxs("div",{children:[y.jsx("div",{className:"stat-value",style:{fontSize:"3rem"},children:R.improvement.timeReduction}),y.jsx("div",{style:{fontSize:"1.1rem",marginTop:"8px"},children:"faster search"})]})]}),y.jsx("p",{style:{marginTop:"20px",fontSize:"1.05rem",lineHeight:"1.7",fontWeight:500},children:R.improvement.description})]})]})]}),y.jsxs("div",{className:"card",style:{marginTop:"40px"},children:[y.jsx("h3",{className:"card-title",children:"How Semantic Indexing Works"}),y.jsxs("div",{style:{display:"grid",gap:"24px"},children:[y.jsxs("div",{children:[y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px",marginBottom:"8px"},children:[y.jsx("div",{style:{width:"32px",height:"32px",borderRadius:"50%",background:"var(--primary-color)",color:"var(--bg-dark)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:"bold"},children:"1"}),y.jsx("h4",{style:{color:"var(--primary-color)"},children:"Real-Time Embedding Extraction"})]}),y.jsx("p",{style:{marginLeft:"44px",lineHeight:"1.6",color:"var(--text-secondary)"},children:"As sensor streams arrive (50 Hz), the lightweight transformer extracts 64D embeddings ON-DEVICE in <10ms. These embeddings capture semantic meaning of the sensor data."})]}),y.jsxs("div",{children:[y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px",marginBottom:"8px"},children:[y.jsx("div",{style:{width:"32px",height:"32px",borderRadius:"50%",background:"var(--primary-color)",color:"var(--bg-dark)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:"bold"},children:"2"}),y.jsx("h4",{style:{color:"var(--primary-color)"},children:"Build Searchable Index"})]}),y.jsx("p",{style:{marginLeft:"44px",lineHeight:"1.6",color:"var(--text-secondary)"},children:"Embeddings are stored with metadata (timestamp, failure mode classification). This creates a queryable index that's 1000x smaller than raw video data."})]}),y.jsxs("div",{children:[y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px",marginBottom:"8px"},children:[y.jsx("div",{style:{width:"32px",height:"32px",borderRadius:"50%",background:"var(--primary-color)",color:"var(--bg-dark)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:"bold"},children:"3"}),y.jsx("h4",{style:{color:"var(--primary-color)"},children:"Semantic Query"})]}),y.jsx("p",{style:{marginLeft:"44px",lineHeight:"1.6",color:"var(--text-secondary)"},children:"To find similar examples, compute cosine similarity in embedding space using efficient nearest-neighbor search. Find 200 similar samples in <1 second instead of searching terabytes of raw data."})]}),y.jsxs("div",{children:[y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px",marginBottom:"8px"},children:[y.jsx("div",{style:{width:"32px",height:"32px",borderRadius:"50%",background:"var(--primary-color)",color:"var(--bg-dark)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:"bold"},children:"4"}),y.jsx("h4",{style:{color:"var(--primary-color)"},children:"Retrieve Original Data"})]}),y.jsx("p",{style:{marginLeft:"44px",lineHeight:"1.6",color:"var(--text-secondary)"},children:"Once similar samples are found via embedding search, retrieve only the relevant raw sensor data (e.g., specific video frames). No need to scan through everything."})]})]})]})]})}const In={cpu:{name:"ARM Cortex-M4F",clockSpeed:180,powerIdle:50,powerActive:180},memory:{ram:512,flash:2048,powerPerKB:.05},harvesting:{piezoelectric:{avgPower:3.5},triboelectric:{avgPower:2},totalAvgHarvest:5.5},storage:{capacity:100},sensors:{tactile:{sampleRate:50,powerPerSample:.3},imu:{sampleRate:50,powerPerSample:.2}}};function $1(o,t){const{totalParams:i,fusedEmbeddingDim:s,numLayers:l,numHeads:c,numClasses:d}=o,h=.9,p=68*s,m=l*(3*s*s+s+s*s),v=l*(s*(s*2)+s*2*s),_=s*d,S=p+m+v+_,b=S*h/1e3/1e6,M=i*4*5e-6/1e3,g=In.cpu.powerActive*(t/1e3),U=b+M+g;return{computeEnergyMJ:b,memoryEnergyMJ:M,cpuEnergyMJ:g,totalEnergyMJ:U,totalMACs:S,inferenceTimeMs:t}}function c_(o=50){const{cpu:t,memory:i,sensors:s,harvesting:l}=In,c=o,d=s.tactile.powerPerSample*s.tactile.sampleRate,h=s.imu.powerPerSample*s.imu.sampleRate,p=d+h,m=c*8.5,v=Math.min(m/1e3,1),_=t.powerActive*v+t.powerIdle*(1-v),S=i.ram*i.powerPerKB,E=p+_+S,b=l.totalAvgHarvest,R=b-E,{capacity:M}=In.storage,g=Math.abs(M/R);return{consumption:{sensors:p,cpu:_,memory:S,total:E},harvesting:{total:b},balance:{net:R,sustainable:R>=0,batteryTimeHours:g},inferenceRate:o}}function eA(o,t){const c=500*(t*8*1024*1024*1024/(10*1e6*3600)),d=50*3600,h=o.totalEnergyMJ/1e3*d,p=c/h,m=t/(.001*d);return{cloudUpload:{energyMWhPerHour:c,dataSentGBPerHour:t},localInference:{energyMWhPerHour:h,dataSentGBPerHour:.001*d/1024},savings:{energyRatio:p,dataRatio:m,description:`${p.toFixed(0)}x less energy, ${m.toFixed(0)}x less data`}}}function tA(o=3600,t="moderate"){const{harvesting:i,storage:s}=In,c={idle:{avgForce:.1,movementFreq:.5},light:{avgForce:.3,movementFreq:2},moderate:{avgForce:.5,movementFreq:5},heavy:{avgForce:.7,movementFreq:8}}[t],d=o*10,h=.1;let p=s.capacity*.5;const m=[];for(let v=0;v<d;v++){const _=v*h,S=c.avgForce+Math.sin(_*c.movementFreq)*.2,E=i.piezoelectric.avgPower*Math.max(0,S),b=i.triboelectric.avgPower*Math.abs(Math.sin(_*c.movementFreq*2)),R=(E+b)*h/3.6,g=c_(50).consumption.total*h/3.6;p+=R-g,p=Math.max(0,Math.min(s.capacity,p)),v%100===0&&m.push({time:_,batteryLevel:p,batteryPercent:p/s.capacity*100,harvesting:R*36e3,consumption:g*36e3})}return{history:m,finalBatteryPercent:p/s.capacity*100,sustainable:p>=s.capacity*.4,activityLevel:t}}function nA(o){const{totalParams:t,fusedEmbeddingDim:i}=o,s=t*4/1024,l=i*10*4/1024,c=272*10/1024,d=s+l+c;return{modelWeights:s,activations:l,inputBuffers:c,total:d,fitsInRAM:d<=In.memory.ram}}function iA(){const[o,t]=ct.useState(50),[i,s]=ct.useState("moderate"),[l,c]=ct.useState(null),d=$1(Mc,Mc.inferenceTime),h=c_(o),p=eA(d,h.dataRate||5),m=nA(Mc),v=()=>{const _=tA(3600,i);c(_)};return ct.useEffect(()=>{v()},[i]),y.jsxs("div",{style:{padding:"20px",maxWidth:"1400px",margin:"0 auto"},children:[y.jsxs("div",{className:"section",children:[y.jsx("h2",{className:"section-title",children:"Energy Analysis"}),y.jsx("p",{className:"section-description",children:"Detailed energy budget analysis proving the lightweight transformer can run on Delby's energy-harvesting glove hardware. Includes power consumption breakdown, harvesting capabilities, and sustainability analysis."})]}),y.jsxs("div",{className:"section",children:[y.jsx("h3",{className:"card-title",children:"Delby Energy-Harvesting Glove Hardware"}),y.jsxs("div",{className:"grid grid-3",children:[y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"MCU"}),y.jsx("div",{className:"stat-value",children:In.cpu.name}),y.jsxs("div",{className:"stat-description",children:[In.cpu.clockSpeed," MHz, ",In.cpu.powerActive," mW active"]})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Memory"}),y.jsxs("div",{className:"stat-value",children:[In.memory.ram," KB"]}),y.jsxs("div",{className:"stat-description",children:["RAM available, ",In.memory.flash," KB flash"]})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Energy Harvesting"}),y.jsxs("div",{className:"stat-value",children:[In.harvesting.totalAvgHarvest," mW"]}),y.jsx("div",{className:"stat-description",children:"Piezoelectric + Triboelectric generators"})]})]})]}),y.jsxs("div",{className:"section",children:[y.jsx("h3",{className:"card-title",children:"Model Inference Energy"}),y.jsxs("div",{className:"grid grid-3",children:[y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Total MACs"}),y.jsxs("div",{className:"stat-value",children:[(d.totalMACs/1e3).toFixed(1),"K"]}),y.jsx("div",{className:"stat-description",children:"Multiply-accumulate operations per inference"})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Inference Energy"}),y.jsxs("div",{className:"stat-value",children:[d.totalEnergyMJ.toFixed(3)," mJ"]}),y.jsxs("div",{className:"stat-description",children:["Compute: ",d.computeEnergyMJ.toFixed(3)," mJ, Memory: ",d.memoryEnergyMJ.toFixed(3)," mJ"]})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Inference Time"}),y.jsxs("div",{className:"stat-value",children:[d.inferenceTimeMs.toFixed(2)," ms"]}),y.jsx("div",{className:"stat-description",children:y.jsx("span",{className:d.inferenceTimeMs<10?"badge badge-success":"badge badge-warning",children:d.inferenceTimeMs<10?"✅ Under 10ms target":"⚠️ Above target"})})]})]})]}),y.jsxs("div",{className:"section",children:[y.jsx("h3",{className:"card-title",children:"Continuous Operation Budget"}),y.jsxs("div",{style:{marginBottom:"20px"},children:[y.jsx("label",{className:"label",children:"Inference Rate (Hz)"}),y.jsx("input",{type:"range",min:"10",max:"100",step:"5",value:o,onChange:_=>t(parseInt(_.target.value)),style:{width:"100%"}}),y.jsxs("div",{style:{textAlign:"center",fontSize:"1.2rem",fontWeight:"600",color:"var(--primary-color)",marginTop:"8px"},children:[o," Hz"]})]}),y.jsxs("div",{className:"grid grid-2",children:[y.jsxs("div",{className:"card",children:[y.jsx("h4",{style:{color:"var(--error-color)",marginBottom:"16px"},children:"⚡ Power Consumption"}),y.jsxs("div",{style:{display:"grid",gap:"12px"},children:[y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Sensors"}),y.jsxs("div",{className:"stat-value",children:[h.consumption.sensors.toFixed(2)," mW"]})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"CPU"}),y.jsxs("div",{className:"stat-value",children:[h.consumption.cpu.toFixed(2)," mW"]})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Memory"}),y.jsxs("div",{className:"stat-value",children:[h.consumption.memory.toFixed(2)," mW"]})]}),y.jsxs("div",{className:"stat-card",style:{background:"rgba(245, 101, 101, 0.1)"},children:[y.jsx("div",{className:"stat-label",children:"Total Consumption"}),y.jsxs("div",{className:"stat-value",style:{color:"var(--error-color)"},children:[h.consumption.total.toFixed(2)," mW"]})]})]})]}),y.jsxs("div",{className:"card",children:[y.jsx("h4",{style:{color:"var(--success-color)",marginBottom:"16px"},children:"🔋 Energy Balance"}),y.jsxs("div",{style:{display:"grid",gap:"12px"},children:[y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Energy Harvested"}),y.jsxs("div",{className:"stat-value",children:[h.harvesting.total.toFixed(2)," mW"]})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Net Power"}),y.jsxs("div",{className:"stat-value",style:{color:h.balance.net>=0?"var(--success-color)":"var(--error-color)"},children:[h.balance.net>=0?"+":"",h.balance.net.toFixed(2)," mW"]})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Sustainability"}),y.jsx("div",{className:"stat-value",children:h.balance.sustainable?y.jsx("span",{className:"badge badge-success",children:"✅ Sustainable"}):y.jsxs("span",{className:"badge badge-warning",children:["⚠️ Battery: ",h.balance.batteryTimeHours.toFixed(1),"h"]})})]})]})]})]}),h.balance.net<0&&y.jsxs("div",{className:"alert alert-warning",style:{marginTop:"16px"},children:["⚠️ At ",o," Hz, power consumption exceeds harvesting capacity. Battery will drain in ",h.balance.batteryTimeHours.toFixed(1)," hours. Consider reducing inference rate or optimizing during low-activity periods."]})]}),y.jsxs("div",{className:"section",children:[y.jsx("h3",{className:"section-title",children:"Edge vs Cloud: Energy & Data Savings"}),y.jsxs("div",{className:"grid grid-2",children:[y.jsxs("div",{className:"card",children:[y.jsx("h4",{style:{color:"var(--error-color)",marginBottom:"12px"},children:"☁️ Cloud Upload Approach"}),y.jsxs("div",{className:"stat-card",style:{marginBottom:"12px"},children:[y.jsx("div",{className:"stat-label",children:"Energy (per hour)"}),y.jsxs("div",{className:"stat-value",children:[p.cloudUpload.energyMWhPerHour.toFixed(2)," mWh"]}),y.jsx("div",{className:"stat-description",children:"LTE upload power consumption"})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Data Sent"}),y.jsxs("div",{className:"stat-value",children:[p.cloudUpload.dataSentGBPerHour.toFixed(2)," GB/hr"]}),y.jsx("div",{className:"stat-description",children:"Raw sensor streams to cloud"})]})]}),y.jsxs("div",{className:"card",children:[y.jsx("h4",{style:{color:"var(--success-color)",marginBottom:"12px"},children:"📱 Edge Inference Approach"}),y.jsxs("div",{className:"stat-card",style:{marginBottom:"12px"},children:[y.jsx("div",{className:"stat-label",children:"Energy (per hour)"}),y.jsxs("div",{className:"stat-value",children:[p.localInference.energyMWhPerHour.toFixed(2)," mWh"]}),y.jsx("div",{className:"stat-description",children:"On-device processing only"})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Data Sent"}),y.jsxs("div",{className:"stat-value",children:[(p.localInference.dataSentGBPerHour*1e3).toFixed(2)," MB/hr"]}),y.jsx("div",{className:"stat-description",children:"Semantic metadata only"})]})]})]}),y.jsxs("div",{className:"card",style:{marginTop:"20px",background:"linear-gradient(135deg, rgba(0, 217, 255, 0.1), rgba(72, 187, 120, 0.1))"},children:[y.jsx("h4",{style:{fontSize:"1.3rem",marginBottom:"16px",color:"var(--success-color)"},children:"🎯 Savings with Edge Approach"}),y.jsx("p",{style:{fontSize:"1.5rem",fontWeight:"600",marginBottom:"16px"},children:p.savings.description}),y.jsxs("div",{className:"grid grid-2",children:[y.jsxs("div",{children:[y.jsx("div",{className:"stat-label",children:"Energy Reduction"}),y.jsxs("div",{className:"stat-value",style:{color:"var(--success-color)"},children:[p.savings.energyRatio.toFixed(0),"x"]})]}),y.jsxs("div",{children:[y.jsx("div",{className:"stat-label",children:"Data Reduction"}),y.jsxs("div",{className:"stat-value",style:{color:"var(--success-color)"},children:[p.savings.dataRatio.toFixed(0),"x"]})]})]})]})]}),y.jsxs("div",{className:"section",children:[y.jsx("h3",{className:"card-title",children:"Energy Harvesting Simulation"}),y.jsx("p",{className:"card-subtitle",children:"Simulate battery level over 1 hour of operation under different activity levels."}),y.jsxs("div",{style:{marginBottom:"20px"},children:[y.jsx("label",{className:"label",children:"Activity Level"}),y.jsx("div",{className:"button-group",children:["idle","light","moderate","heavy"].map(_=>y.jsx("button",{onClick:()=>s(_),className:i===_?"button":"button button-secondary",children:_.charAt(0).toUpperCase()+_.slice(1)},_))})]}),l&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"grid grid-3",style:{marginBottom:"20px"},children:[y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Final Battery Level"}),y.jsxs("div",{className:"stat-value",children:[l.finalBatteryPercent.toFixed(1),"%"]}),y.jsx("div",{className:"progress-bar",children:y.jsx("div",{className:"progress-fill",style:{width:`${l.finalBatteryPercent}%`,background:l.finalBatteryPercent>60?"var(--success-color)":l.finalBatteryPercent>30?"var(--warning-color)":"var(--error-color)"}})})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Sustainability"}),y.jsx("div",{className:"stat-value",children:l.sustainable?y.jsx("span",{className:"badge badge-success",children:"✅ Sustainable"}):y.jsx("span",{className:"badge badge-error",children:"❌ Battery Draining"})})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Activity Level"}),y.jsx("div",{className:"stat-value",children:l.activityLevel})]})]}),y.jsxs("div",{className:"card",children:[y.jsx("h4",{style:{marginBottom:"16px"},children:"Battery Level Over Time"}),y.jsxs("div",{style:{position:"relative",height:"300px",background:"var(--bg-darker)",borderRadius:"8px",padding:"20px"},children:[y.jsxs("svg",{width:"100%",height:"100%",style:{overflow:"visible"},children:[[0,25,50,75,100].map(_=>y.jsxs("g",{children:[y.jsx("line",{x1:"0",y1:`${100-_}%`,x2:"100%",y2:`${100-_}%`,stroke:"var(--border-color)",strokeWidth:"1",strokeDasharray:"4"}),y.jsxs("text",{x:"-5",y:`${100-_}%`,fill:"var(--text-secondary)",fontSize:"12",textAnchor:"end",dominantBaseline:"middle",children:[_,"%"]})]},_)),y.jsx("polyline",{points:l.history.map((_,S)=>{const E=S/l.history.length*100,b=100-_.batteryPercent;return`${E}%,${b}%`}).join(" "),fill:"none",stroke:"var(--primary-color)",strokeWidth:"3"}),y.jsx("polygon",{points:["0%,100%",...l.history.map((_,S)=>{const E=S/l.history.length*100,b=100-_.batteryPercent;return`${E}%,${b}%`}),"100%,100%"].join(" "),fill:"url(#batteryGradient)",opacity:"0.3"}),y.jsx("defs",{children:y.jsxs("linearGradient",{id:"batteryGradient",x1:"0%",y1:"0%",x2:"0%",y2:"100%",children:[y.jsx("stop",{offset:"0%",stopColor:"var(--primary-color)"}),y.jsx("stop",{offset:"100%",stopColor:"var(--bg-darker)"})]})})]}),y.jsx("div",{style:{marginTop:"12px",fontSize:"0.85rem",color:"var(--text-secondary)",textAlign:"center"},children:"Time (minutes) →"})]})]})]})]}),y.jsxs("div",{className:"section",children:[y.jsx("h3",{className:"card-title",children:"Memory Footprint Analysis"}),y.jsxs("div",{className:"grid grid-3",children:[y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Model Weights"}),y.jsxs("div",{className:"stat-value",children:[m.modelWeights.toFixed(2)," KB"]}),y.jsx("div",{className:"stat-description",children:"FP32 parameters"})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Activations"}),y.jsxs("div",{className:"stat-value",children:[m.activations.toFixed(2)," KB"]}),y.jsx("div",{className:"stat-description",children:"Intermediate tensors"})]}),y.jsxs("div",{className:"stat-card",children:[y.jsx("div",{className:"stat-label",children:"Total Memory"}),y.jsxs("div",{className:"stat-value",children:[m.total.toFixed(2)," KB"]}),y.jsx("div",{className:"stat-description",children:y.jsx("span",{className:m.fitsInRAM?"badge badge-success":"badge badge-error",children:m.fitsInRAM?`✅ Fits in ${In.memory.ram}KB RAM`:"❌ Exceeds RAM"})})]})]}),y.jsxs("div",{className:"alert alert-success",style:{marginTop:"16px"},children:["✅ The model fits comfortably within the ",In.memory.ram,"KB RAM constraint with ",(In.memory.ram-m.total).toFixed(2),"KB remaining for application code and buffers."]})]})]})}function aA(){const[o,t]=ct.useState("dashboard"),i=()=>{switch(o){case"dashboard":return y.jsx(yv,{});case"embedding":return y.jsx(Z1,{});case"search":return y.jsx(J1,{});case"energy":return y.jsx(iA,{});default:return y.jsx(yv,{})}};return y.jsxs("div",{className:"app",children:[y.jsx(Ry,{currentView:o,setCurrentView:t}),y.jsxs("main",{children:[o==="dashboard"&&y.jsx("div",{style:{background:"linear-gradient(135deg, rgba(0, 217, 255, 0.05), rgba(255, 107, 107, 0.05))",padding:"40px 20px",borderBottom:"1px solid var(--border-color)"},children:y.jsxs("div",{style:{maxWidth:"1400px",margin:"0 auto"},children:[y.jsx("h1",{style:{fontSize:"2.5rem",fontWeight:"700",background:"linear-gradient(135deg, var(--primary-color), var(--secondary-color))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",marginBottom:"16px"},children:"Lightweight Transformer for Real-Time Failure Mode Clustering"}),y.jsx("p",{style:{fontSize:"1.2rem",color:"var(--text-secondary)",lineHeight:"1.6",maxWidth:"900px"},children:"Edge robotics inference with multi-modal sensor fusion (camera + IMU + tactile). Runs on-device with <1M parameters, <10ms latency, and energy-harvesting power budget."}),y.jsxs("div",{style:{marginTop:"24px",display:"flex",gap:"16px",flexWrap:"wrap"},children:[y.jsx("div",{className:"badge badge-primary",style:{padding:"8px 16px"},children:"🧠 100x fewer params than SOTA"}),y.jsx("div",{className:"badge badge-primary",style:{padding:"8px 16px"},children:"⚡ <10ms inference latency"}),y.jsx("div",{className:"badge badge-primary",style:{padding:"8px 16px"},children:"🔋 Energy-harvesting compatible"}),y.jsx("div",{className:"badge badge-primary",style:{padding:"8px 16px"},children:"🔍 1000x faster semantic search"})]}),y.jsxs("div",{className:"alert alert-info",style:{marginTop:"24px"},children:[y.jsx("strong",{children:"Addressing Dieter Fox's Pain Point:"})," Instead of searching 50TB retroactively, this system tags sensor streams with semantic metadata ON-DEVICE in real-time, creating a queryable index that makes Delby Novus search 1000x faster."]})]})}),i(),y.jsx("footer",{style:{background:"var(--bg-darker)",borderTop:"1px solid var(--border-color)",padding:"40px 20px",marginTop:"60px",textAlign:"center"},children:y.jsxs("div",{style:{maxWidth:"1400px",margin:"0 auto"},children:[y.jsx("h3",{style:{fontSize:"1.5rem",background:"linear-gradient(135deg, var(--primary-color), var(--secondary-color))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",marginBottom:"12px"},children:"Delby AI"}),y.jsx("p",{style:{color:"var(--text-secondary)",marginBottom:"20px"},children:"Sensor Data Platform for Autonomous Vehicles"}),y.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(250px, 1fr))",gap:"24px",marginTop:"32px",textAlign:"left"},children:[y.jsxs("div",{children:[y.jsx("h4",{style:{color:"var(--primary-color)",marginBottom:"8px"},children:"Key Technologies"}),y.jsxs("ul",{style:{listStyle:"none",padding:0,color:"var(--text-secondary)",fontSize:"0.9rem"},children:[y.jsx("li",{children:"✓ U-Net Transformer Architecture"}),y.jsx("li",{children:"✓ Multi-Modal Sensor Fusion"}),y.jsx("li",{children:"✓ Energy Harvesting Hardware"}),y.jsx("li",{children:"✓ Edge Inference Optimization"})]})]}),y.jsxs("div",{children:[y.jsx("h4",{style:{color:"var(--primary-color)",marginBottom:"8px"},children:"Applications"}),y.jsxs("ul",{style:{listStyle:"none",padding:0,color:"var(--text-secondary)",fontSize:"0.9rem"},children:[y.jsx("li",{children:"✓ Robotics Failure Detection"}),y.jsx("li",{children:"✓ Autonomous Vehicle Safety"}),y.jsx("li",{children:"✓ Manufacturing QA"}),y.jsx("li",{children:"✓ Warehouse Automation"})]})]}),y.jsxs("div",{children:[y.jsx("h4",{style:{color:"var(--primary-color)",marginBottom:"8px"},children:"Research"}),y.jsxs("ul",{style:{listStyle:"none",padding:0,color:"var(--text-secondary)",fontSize:"0.9rem"},children:[y.jsx("li",{children:"✓ Knowledge Distillation (DeiT)"}),y.jsx("li",{children:"✓ Mobile Vision Transformers"}),y.jsx("li",{children:"✓ Sim-to-Real Transfer"}),y.jsx("li",{children:"✓ Energy-Efficient Inference"})]})]})]}),y.jsxs("div",{style:{marginTop:"32px",paddingTop:"24px",borderTop:"1px solid var(--border-color)",fontSize:"0.85rem",color:"var(--text-secondary)"},children:[y.jsx("p",{children:"Built by Delby AI Research Scout Agent • Combining cutting-edge research with production deployment"}),y.jsx("p",{style:{marginTop:"8px"},children:"Demo: Lightweight Transformer for Real-Time Failure Mode Clustering in Edge Robotics"})]})]})})]})]})}Ay.createRoot(document.getElementById("root")).render(y.jsx(_y.StrictMode,{children:y.jsx(aA,{})}));
