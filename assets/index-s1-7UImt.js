const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./NotesEditor-Bn9Xs888.js","./LanguageEditor-MzpdmbNt.js","./PracticeLab-D60dbNK_.js"])))=>i.map(i=>d[i]);
var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var ee=x.prototype=new b;ee.constructor=x,_(ee,y.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var S={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function C(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e,t){return C(e.type,t,e.props)}function w(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function T(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ae=/\/+/g;function E(e,t){return typeof e==`object`&&e&&e.key!=null?T(``+e.key):t.toString(36)}function oe(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function D(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,D(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+E(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(ae,`$&/`)+`/`),D(o,r,i,``,function(e){return e})):o!=null&&(w(o)&&(o=ie(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ae,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+E(a,u),c+=D(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+E(a,u++),c+=D(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return D(oe(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function O(e,t,n){if(e==null)return e;var r=[],i=0;return D(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function se(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var k=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ce(e){var t=S.T,n={};n.types=t===null?null:t.types,S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,k)}catch(e){k(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}}function A(e){var t=S.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ce(A.bind(null,e))}var le={map:O,forEach:function(e,t,n){O(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return O(e,function(){t++}),t},toArray:function(e){return O(e,function(e){return e})||[]},only:function(e){if(!w(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=le,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.addTransitionType=A,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return C(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return C(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=w,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:se}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ce,e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,ee||(ee=!0,ie());else{var t=n(l);t!==null&&ae(x,t.startTime-e)}}}var ee=!1,te=-1,ne=5,S=-1;function re(){return g?!0:!(e.unstable_now()-S<ne)}function C(){if(g=!1,ee){var t=e.unstable_now();S=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(te),te=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ae(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ie():ee=!1}}}var ie;if(typeof y==`function`)ie=function(){y(C)};else if(typeof MessageChannel<`u`){var w=new MessageChannel,T=w.port2;w.port1.onmessage=C,ie=function(){T.postMessage(null)}}else ie=function(){_(C,0)};function ae(t,n){te=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ne=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(te),te=-1):h=!0,ae(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,ie()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,ee=null;function te(e,t,n){return e===n||e===t&&(x=e,!0)}function ne(e,t,n){return e===n?(ee=e,!1):e===t&&(ee!==null&&(x=e),!0)}function S(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function re(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var C=Object.assign,ie=Symbol.for(`react.element`),w=Symbol.for(`react.transitional.element`),T=Symbol.for(`react.portal`),ae=Symbol.for(`react.fragment`),E=Symbol.for(`react.strict_mode`),oe=Symbol.for(`react.profiler`),D=Symbol.for(`react.consumer`),O=Symbol.for(`react.context`),se=Symbol.for(`react.forward_ref`),k=Symbol.for(`react.suspense`),ce=Symbol.for(`react.suspense_list`),A=Symbol.for(`react.memo`),le=Symbol.for(`react.lazy`),j=Symbol.for(`react.activity`),M=Symbol.for(`react.legacy_hidden`),N=Symbol.for(`react.memo_cache_sentinel`),ue=Symbol.for(`react.view_transition`),de=Symbol.for(`react.recoverable`),fe=Symbol.iterator;function pe(e){return typeof e!=`object`||!e?null:(e=fe&&e[fe]||e[`@@iterator`],typeof e==`function`?e:null)}var me=Symbol.for(`react.client.reference`);function he(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===me?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ae:return`Fragment`;case oe:return`Profiler`;case E:return`StrictMode`;case k:return`Suspense`;case ce:return`SuspenseList`;case j:return`Activity`;case ue:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case T:return`Portal`;case O:return e.displayName||`Context`;case D:return(e._context.displayName||`Context`)+`.Consumer`;case se:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case A:return t=e.displayName||null,t===null?he(e.type)||`Memo`:t;case le:t=e._payload,e=e._init;try{return he(e(t))}catch{}}return null}var ge=Array.isArray,P=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_e={pending:!1,data:null,method:null,action:null},ve=[],ye=-1;function I(e){return{current:e}}function be(e){0>ye||(e.current=ve[ye],ve[ye]=null,ye--)}function L(e,t){ye++,ve[ye]=e.current,e.current=t}var xe=I(null),Se=I(null),Ce=I(null),we=I(null);function Te(e,t){switch(L(Ce,t),L(Se,e),L(xe,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}be(xe),L(xe,e)}function Ee(){be(xe),be(Se),be(Ce)}function De(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,L(we,e)),t=xe.current;var n=dp(t,e.type);t!==n&&(L(Se,e),L(xe,n))}function Oe(e){Se.current===e&&(be(xe),be(Se)),we.current===e&&(be(we),sh._currentValue=_e)}var ke,Ae;function je(e){if(ke===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ke=t&&t[1]||``,Ae=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ke+e+Ae}var Me=!1;function Ne(e,t){if(!e||Me)return``;Me=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Me=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?je(n):``}function Pe(e,t){switch(e.tag){case 26:case 27:case 5:return je(e.type);case 16:return je(`Lazy`);case 13:return e.child!==t&&t!==null?je(`Suspense Fallback`):je(`Suspense`);case 19:return je(`SuspenseList`);case 0:case 15:return Ne(e.type,!1);case 11:return Ne(e.type.render,!1);case 1:return Ne(e.type,!0);case 31:return je(`Activity`);case 30:return je(`ViewTransition`);default:return``}}function R(e){try{var t=``,n=null;do t+=Pe(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Fe=Object.prototype.hasOwnProperty,z=t.unstable_scheduleCallback,Ie=t.unstable_cancelCallback,Le=t.unstable_shouldYield,Re=t.unstable_requestPaint,ze=t.unstable_now,Be=t.unstable_getCurrentPriorityLevel,Ve=t.unstable_ImmediatePriority,He=t.unstable_UserBlockingPriority,Ue=t.unstable_NormalPriority,We=t.unstable_LowPriority,Ge=t.unstable_IdlePriority,Ke=t.log,qe=t.unstable_setDisableYieldValue,Je=null,Ye=null;function Xe(e){if(typeof Ke==`function`&&qe(e),Ye&&typeof Ye.setStrictMode==`function`)try{Ye.setStrictMode(Je,e)}catch{}}var Ze=Math.clz32?Math.clz32:et,Qe=Math.log,$e=Math.LN2;function et(e){return e>>>=0,e===0?32:31-(Qe(e)/$e|0)|0}var tt=256,nt=262144,rt=4194304;function it(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function at(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=it(n))):i=it(o):i=it(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=it(n))):i=it(o)):i=it(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function ot(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function st(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-Ze(n),i=1<<r;t|=e[r],n&=~i}return t}function ct(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function lt(){var e=rt;return rt<<=1,!(rt&62914560)&&(rt=4194304),e}function ut(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function dt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ft(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ze(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&pt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function pt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ze(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function mt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ze(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ht(e,t){var n=t&-t;return n=n&42?1:gt(n),(n&(e.suspendedLanes|t))===0?n:0}function gt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function _t(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function vt(){var e=F.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function yt(e,t){var n=F.p;try{return F.p=e,t()}finally{F.p=n}}var bt=Math.random().toString(36).slice(2),xt=`__reactFiber$`+bt,St=`__reactProps$`+bt,Ct=`__reactContainer$`+bt,wt=`__reactEvents$`+bt,Tt=`__reactListeners$`+bt,Et=`__reactHandles$`+bt,Dt=`__reactResources$`+bt,Ot=`__reactMarker$`+bt,kt=`__reactLoad$`+bt;function At(e){delete e[xt],delete e[St],delete e[Tt],delete e[Et]}function jt(e){var t;if(t=e[xt])return t;for(var n=e.parentNode;n;){if(t=n[Ct]||n[xt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[xt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Mt(e){if(e=e[xt]||e[Ct]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Nt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Pt(e){var t=e[Dt];return t||=e[Dt]={hoistableStyles:new Map,hoistableScripts:new Map}}function Ft(e){e[Ot]=!0}function It(e){e[kt]=void 0}var Lt=new Set,Rt={};function zt(e,t){Bt(e,t),Bt(e+`Capture`,t)}function Bt(e,t){for(Rt[e]=t,e=0;e<t.length;e++)Lt.add(t[e])}var Vt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Ht={},Ut={};function Wt(e){return Fe.call(Ut,e)?!0:Fe.call(Ht,e)?!1:Vt.test(e)?Ut[e]=!0:(Ht[e]=!0,!1)}var B=!1;function Gt(){var e=B;return B=!1,e}function Kt(e,t,n){if(Wt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function qt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Jt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Yt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function Xt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Zt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Qt(e){if(!e._valueTracker){var t=Xt(e)?`checked`:`value`;e._valueTracker=Zt(e,t,``+e[t])}}function $t(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Xt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var en=/[\n"\\]/g;function tn(e){return e.replace(en,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function nn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Yt(t)):e.value!==``+Yt(t)&&(e.value=``+Yt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):an(e,Yt(n)):o===`number`&&e.value==t?an(e,Yt(e.value)):an(e,Yt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Yt(s):e.removeAttribute(`name`)}function rn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Qt(e);return}n=n==null?``:``+Yt(n),t=t==null?n:``+Yt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Qt(e)}function an(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function on(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Yt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function sn(e,t,n){t!=null&&(t=``+Yt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Yt(n)}function cn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ge(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Yt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Qt(e)}function ln(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var un=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function dn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||un.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function fn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,B=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(dn(e,a,r),B=!0)}else for(var o in t)t.hasOwnProperty(o)&&dn(e,o,t[o])}function pn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var mn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),hn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function gn(e){return hn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function _n(){}var vn=null;function yn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var bn=null,xn=null;function Sn(e){var t=Mt(e);if(t&&(e=t.stateNode)){var n=e[St]||null;switch(e=t.stateNode,t.type){case`input`:if(nn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+tn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[St]||null;if(!a)throw Error(i(90));nn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&$t(r)}break;case`textarea`:sn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&on(e,!!n.multiple,t,!1)}}}var Cn=!1;function wn(e,t,n){if(Cn)return e(t,n);Cn=!0;try{return e(t)}finally{if(Cn=!1,(bn!==null||xn!==null)&&(zd(),bn&&(t=bn,e=xn,xn=bn=null,Sn(t),e)))for(t=0;t<e.length;t++)Sn(e[t])}}function Tn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[St]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var En=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Dn=!1;if(En)try{var On={};Object.defineProperty(On,"passive",{get:function(){Dn=!0}}),window.addEventListener(`test`,On,On),window.removeEventListener(`test`,On,On)}catch{Dn=!1}var kn=null,An=null,jn=null;function Mn(){if(jn)return jn;var e,t=An,n=t.length,r,i=`value`in kn?kn.value:kn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return jn=i.slice(e,1<r?1-r:void 0)}function Nn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Pn(){return!0}function Fn(){return!1}function In(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Pn:Fn,this.isPropagationStopped=Fn,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Pn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Pn)},persist:function(){},isPersistent:Pn}),t}var Ln={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rn=In(Ln),zn=C({},Ln,{view:0,detail:0}),Bn=In(zn),Vn,Hn,Un,Wn=C({},zn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Un&&(Un&&e.type===`mousemove`?(Vn=e.screenX-Un.screenX,Hn=e.screenY-Un.screenY):Hn=Vn=0,Un=e),Vn)},movementY:function(e){return`movementY`in e?e.movementY:Hn}}),Gn=In(Wn),Kn=In(C({},Wn,{dataTransfer:0})),qn=In(C({},zn,{relatedTarget:0})),Jn=In(C({},Ln,{animationName:0,elapsedTime:0,pseudoElement:0})),Yn=In(C({},Ln,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Xn=In(C({},Ln,{data:0})),Zn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Qn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},$n={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function er(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=$n[e])?!!t[e]:!1}function tr(){return er}var nr=In(C({},zn,{key:function(e){if(e.key){var t=Zn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Nn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Qn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tr,charCode:function(e){return e.type===`keypress`?Nn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Nn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),rr=In(C({},Wn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),ir=In(C({},Ln,{submitter:0})),ar=In(C({},zn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tr})),or=In(C({},Ln,{propertyName:0,elapsedTime:0,pseudoElement:0})),sr=In(C({},Wn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),cr=In(C({},Ln,{newState:0,oldState:0,source:0})),lr=[9,13,27,32],ur=En&&`CompositionEvent`in window,dr=null;En&&`documentMode`in document&&(dr=document.documentMode);var fr=En&&`TextEvent`in window&&!dr,pr=En&&(!ur||dr&&8<dr&&11>=dr),mr=` `,hr=!1;function gr(e,t){switch(e){case`keyup`:return lr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function _r(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var vr=!1;function yr(e,t){switch(e){case`compositionend`:return _r(t);case`keypress`:return t.which===32?(hr=!0,mr):null;case`textInput`:return e=t.data,e===mr&&hr?null:e;default:return null}}function br(e,t){if(vr)return e===`compositionend`||!ur&&gr(e,t)?(e=Mn(),jn=An=kn=null,vr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return pr&&t.locale!==`ko`?null:t.data;default:return null}}var xr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!xr[e.type]:t===`textarea`}function Cr(e,t,n,r){bn?xn?xn.push(r):xn=[r]:bn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Rn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var wr=null,Tr=null;function Er(e){Vf(e,0)}function Dr(e){if($t(Nt(e)))return e}function Or(e,t){if(e===`change`)return t}var kr=!1;if(En){var Ar;if(En){var jr=`oninput`in document;if(!jr){var Mr=document.createElement(`div`);Mr.setAttribute(`oninput`,`return;`),jr=typeof Mr.oninput==`function`}Ar=jr}else Ar=!1;kr=Ar&&(!document.documentMode||9<document.documentMode)}function Nr(){wr&&(wr.detachEvent(`onpropertychange`,Pr),Tr=wr=null)}function Pr(e){if(e.propertyName===`value`&&Dr(Tr)){var t=[];Cr(t,Tr,e,yn(e)),wn(Er,t)}}function Fr(e,t,n){e===`focusin`?(Nr(),wr=t,Tr=n,wr.attachEvent(`onpropertychange`,Pr)):e===`focusout`&&Nr()}function Ir(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Dr(Tr)}function Lr(e,t){if(e===`click`)return Dr(t)}function Rr(e,t){if(e===`input`||e===`change`)return Dr(t)}function zr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Br=typeof Object.is==`function`?Object.is:zr;function Vr(e,t){if(Br(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Fe.call(t,i)||!Br(e[i],t[i]))return!1}return!0}function Hr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Ur(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Wr(e,t){var n=Ur(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ur(n)}}function Gr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Gr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Kr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Hr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Hr(e.document)}return t}function qr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Jr=En&&`documentMode`in document&&11>=document.documentMode,Yr=null,Xr=null,Zr=null,Qr=!1;function $r(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Qr||Yr==null||Yr!==Hr(r)||(r=Yr,`selectionStart`in r&&qr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Zr&&Vr(Zr,r)||(Zr=r,r=Jf(Xr,`onSelect`),0<r.length&&(t=new Rn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Yr)))}function ei(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ti={animationend:ei(`Animation`,`AnimationEnd`),animationiteration:ei(`Animation`,`AnimationIteration`),animationstart:ei(`Animation`,`AnimationStart`),transitionrun:ei(`Transition`,`TransitionRun`),transitionstart:ei(`Transition`,`TransitionStart`),transitioncancel:ei(`Transition`,`TransitionCancel`),transitionend:ei(`Transition`,`TransitionEnd`)},ni={},ri={};En&&(ri=document.createElement(`div`).style,`AnimationEvent`in window||(delete ti.animationend.animation,delete ti.animationiteration.animation,delete ti.animationstart.animation),`TransitionEvent`in window||delete ti.transitionend.transition);function ii(e){if(ni[e])return ni[e];if(!ti[e])return e;var t=ti[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ri)return ni[e]=t[n];return e}var ai=ii(`animationend`),oi=ii(`animationiteration`),si=ii(`animationstart`),ci=ii(`transitionrun`),li=ii(`transitionstart`),ui=ii(`transitioncancel`),di=ii(`transitionend`),fi=new Map,pi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);pi.push(`scrollEnd`);function mi(e,t){fi.set(e,t),zt(t,[e])}var hi=0;function gi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=hi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function _i(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function vi(e,t){return e=_i(e),t=_i(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var yi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},bi=[],xi=0,Si=0;function Ci(){for(var e=xi,t=Si=xi=0;t<e;){var n=bi[t];bi[t++]=null;var r=bi[t];bi[t++]=null;var i=bi[t];bi[t++]=null;var a=bi[t];if(bi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Di(n,i,a)}}function wi(e,t,n,r){bi[xi++]=e,bi[xi++]=t,bi[xi++]=n,bi[xi++]=r,Si|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ti(e,t,n,r){return wi(e,t,n,r),Oi(e)}function Ei(e,t){return wi(e,null,null,t),Oi(e)}function Di(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ze(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Oi(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ki={};function Ai(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ji(e,t,n,r){return new Ai(e,t,n,r)}function Mi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ni(e,t){var n=e.alternate;return n===null?(n=ji(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Pi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Fi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Mi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,xe.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case j:return e=ji(31,n,t,a),e.elementType=j,e.lanes=o,e;case ae:return Ii(n.children,a,o,t);case E:s=8,a|=24;break;case oe:return e=ji(12,n,t,a|2),e.elementType=oe,e.lanes=o,e;case k:return e=ji(13,n,t,a),e.elementType=k,e.lanes=o,e;case ce:return e=ji(19,n,t,a),e.elementType=ce,e.lanes=o,e;case M:case ue:return e=a|32,e=ji(30,n,t,e),e.elementType=ue,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case O:s=10;break e;case D:s=9;break e;case se:s=11;break e;case A:s=14;break e;case le:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=ji(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Ii(e,t,n,r){return e=ji(7,e,r,t),e.lanes=n,e}function Li(e,t,n){return e=ji(6,e,null,t),e.lanes=n,e}function Ri(e){var t=ji(18,null,null,0);return t.stateNode=e,t}function zi(e,t,n){return t=ji(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Bi=new WeakMap;function Vi(e,t){if(typeof e==`object`&&e){var n=Bi.get(e);return n===void 0?(t={value:e,source:t,stack:R(t)},Bi.set(e,t),t):n}return{value:e,source:t,stack:R(t)}}var Hi=[],Ui=0,Wi=null,Gi=0,Ki=[],qi=0,Ji=null,Yi=1,Xi=``;function Zi(e,t){Hi[Ui++]=Gi,Hi[Ui++]=Wi,Wi=e,Gi=t}function Qi(e,t,n){Ki[qi++]=Yi,Ki[qi++]=Xi,Ki[qi++]=Ji,Ji=e;var r=Yi;e=Xi;var i=32-Ze(r)-1;r&=~(1<<i),n+=1;var a=32-Ze(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Yi=1<<32-Ze(t)+i|n<<i|r,Xi=a+e}else Yi=1<<a|n<<i|r,Xi=e}function $i(e){e.return!==null&&(Zi(e,1),Qi(e,1,0))}function ea(e){for(;e===Wi;)Wi=Hi[--Ui],Hi[Ui]=null,Gi=Hi[--Ui],Hi[Ui]=null;for(;e===Ji;)Ji=Ki[--qi],Ki[qi]=null,Xi=Ki[--qi],Ki[qi]=null,Yi=Ki[--qi],Ki[qi]=null}function ta(e,t){Ki[qi++]=Yi,Ki[qi++]=Xi,Ki[qi++]=Ji,Yi=t.id,Xi=t.overflow,Ji=e}var na=null,V=null,H=!1,ra=null,ia=!1,aa=Error(i(519));function oa(e){throw fa(Vi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),aa}function sa(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[xt]=e,t[St]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),rn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),cn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=_n),t=!0):t=!1,t||oa(e,!0)}function ca(e){for(na=e.return;na;)switch(na.tag){case 5:case 31:case 13:ia=!1;return;case 27:case 3:ia=!0;return;default:na=na.return}}function la(e){if(e!==na)return!1;if(!H)return ca(e),H=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&V&&oa(e),ca(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));V=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));V=dm(e)}else t===27?(t=V,Sp(e.type)?(e=um,um=null,V=e):V=t):V=na?lm(e.stateNode.nextSibling):null;return!0}function ua(){V=na=null,H=!1}function da(){var e=ra;return e!==null&&(fd===null?fd=e:fd.push.apply(fd,e),ra=null),e}function fa(e){ra===null?ra=[e]:ra.push(e)}var pa=I(null),ma=null,ha=null;function ga(e,t,n){L(pa,t._currentValue),t._currentValue=n}function _a(e){e._currentValue=pa.current,be(pa)}function va(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ya(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),va(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),va(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),va(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ba(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Br(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===we.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&ya(t,e,n,r),t.flags|=262144,e!==null}function xa(e){for(e=e.firstContext;e!==null;){if(!Br(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Sa(e){ma=e,ha=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ca(e){return Ta(ma,e)}function wa(e,t){return ma===null&&Sa(e),Ta(e,t)}function Ta(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ha===null){if(e===null)throw Error(i(308));ha=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ha=ha.next=t;return n}var Ea=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Da=t.unstable_scheduleCallback,Oa=t.unstable_NormalPriority,ka={$$typeof:O,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Aa(){return{controller:new Ea,data:new Map,refCount:0}}function ja(e){e.refCount--,e.refCount===0&&Da(Oa,function(){e.controller.abort()})}function Ma(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Na=null;function Pa(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Fa=null,Ia=0,La=0,Ra=null;function za(e,t){if(Fa===null){var n=Fa=[];Ia=0,La=Pf(),Ra={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ia++,t.then(Ba,Ba),t}function Ba(){if(--Ia===0&&(Na=null,Fa!==null)){Ra!==null&&(Ra.status=`fulfilled`);var e=Fa;Fa=null,La=0,Ra=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Va(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ha=P.S;P.S=function(e,t){if(hd=ze(),typeof t==`object`&&t&&typeof t.then==`function`&&za(e,t),Na!==null)for(var n=bf;n!==null;)Ma(n,Na),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ma(r,n),r=r.next;if(La!==0){r=Na,r===null&&(r=Na=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ha!==null&&Ha(e,t)};var Ua=I(null);function Wa(){var e=Ua.current;return e===null?q.pooledCache:e}function Ga(e,t){t===null?L(Ua,Ua.current):L(Ua,t.pool)}function Ka(){var e=Wa();return e===null?null:{parent:ka._currentValue,pool:e}}var qa=Error(i(460)),Ja=Error(i(474)),Ya=Error(i(542)),Xa={then:function(){}};function Za(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Qa(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(_n,_n),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,no(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(_n,_n);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,no(e),e}throw eo=t,qa}}function $a(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(eo=e,qa):e}}var eo=null;function to(){if(eo===null)throw Error(i(459));var e=eo;return eo=null,e}function no(e){if(e===qa||e===Ya)throw Error(i(483))}var ro=null,io=0;function ao(e){var t=io;return io+=1,ro===null&&(ro=[]),Qa(ro,e,t)}function oo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function so(e,t){throw t.$$typeof===ie?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function co(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Ni(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Li(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ae?(e=d(e,t,n.props.children,r,n.key),oo(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===le&&$a(i)===t.type)?(t=a(t,n.props),oo(t,n),t.return=e,t):(t=Fi(n.type,n.key,n.props,null,e.mode,r),oo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=zi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Ii(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Li(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case w:return n=Fi(t.type,t.key,t.props,null,e.mode,n),oo(n,t),n.return=e,n;case T:return t=zi(t,e.mode,n),t.return=e,t;case le:return t=$a(t),f(e,t,n)}if(ge(t)||pe(t))return t=Ii(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,ao(t),n);if(t.$$typeof===O)return f(e,wa(e,t),n);so(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case w:return n.key===i?l(e,t,n,r):null;case T:return n.key===i?u(e,t,n,r):null;case le:return n=$a(n),p(e,t,n,r)}if(ge(n)||pe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,ao(n),r);if(n.$$typeof===O)return p(e,t,wa(e,n),r);so(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case w:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case T:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case le:return r=$a(r),m(e,t,n,r,i)}if(ge(r)||pe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,ao(r),i);if(r.$$typeof===O)return m(e,t,n,wa(t,r),i);so(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),H&&Zi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return H&&Zi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),H&&Zi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),H&&Zi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return H&&Zi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),H&&Zi(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===ae&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case w:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===ae){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),oo(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===le&&$a(l)===r.type){n(e,r.sibling),c=a(r,o.props),oo(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===ae?(c=Ii(o.props.children,e.mode,c,o.key),oo(c,o),c.return=e,e=c):(c=Fi(o.type,o.key,o.props,null,e.mode,c),oo(c,o),c.return=e,e=c)}return s(e);case T:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=zi(o,e.mode,c),c.return=e,e=c}return s(e);case le:return o=$a(o),_(e,r,o,c)}if(ge(o))return h(e,r,o,c);if(pe(o)){if(l=pe(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,ao(o),c);if(o.$$typeof===O)return _(e,r,wa(e,o),c);so(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Li(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{io=0;var i=_(e,t,n,r);return ro=null,i}catch(t){if(t===qa||t===Ya)throw t;var a=ji(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var lo=co(!0),uo=co(!1),fo=!1;function po(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ho(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function go(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Oi(e),Di(e,null,n),t}return wi(e,r,t,n),Oi(e)}function _o(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,mt(e,n)}}function vo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var yo=!1;function bo(){if(yo){var e=Ra;if(e!==null)throw e}}function xo(e,t,n,r){yo=!1;var i=e.updateQueue;fo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===La&&(yo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=C({},d,f);break e;case 2:fo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),od|=o,e.lanes=o,e.memoizedState=d}}function So(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Co(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)So(n[e],t)}var wo=I(null),To=I(0);function Eo(e,t){e=id,L(To,e),L(wo,t),id=e|t.baseLanes}function Do(){L(To,id),L(wo,wo.current)}function Oo(){id=To.current,be(wo),be(To)}var ko=I(null),Ao=null;function jo(e){var t=e.alternate;L(Io,Io.current&1),L(ko,e),Ao===null&&(t===null||wo.current!==null||t.memoizedState!==null)&&(Ao=e)}function Mo(e){L(Io,Io.current),L(ko,e),Ao===null&&(Ao=e)}function No(e){e.tag===22?(L(Io,Io.current),L(ko,e),Ao===null&&(Ao=e)):Po()}function Po(){L(Io,Io.current),L(ko,ko.current)}function Fo(e){be(ko),Ao===e&&(Ao=null),be(Io)}var Io=I(0);function Lo(e,t){L(ko,ko.current),L(Io,t)}function Ro(e){be(Io),be(ko),Ao===e&&(Ao=null)}function zo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Bo=0,U=null,W=null,Vo=null,Ho=!1,Uo=!1,Wo=!1,Go=0,Ko=0,qo=null,Jo=0;function Yo(){throw Error(i(321))}function Xo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Br(e[n],t[n]))return!1;return!0}function Zo(e,t,n,r,i,a){return Bo=a,U=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,P.H=e===null||e.memoizedState===null?mc:hc,Wo=!1,a=n(r,i),Wo=!1,Uo&&(a=$o(t,n,r,i)),Qo(e),a}function Qo(e){P.H=pc;var t=W!==null&&W.next!==null;if(Bo=0,Vo=W=U=null,Ho=!1,Ko=0,qo=null,t)throw Error(i(300));e===null||Mc||(e=e.dependencies,e!==null&&xa(e)&&(Mc=!0))}function $o(e,t,n,r){U=e;var a=0;do{if(Uo&&(qo=null),Ko=0,Uo=!1,25<=a)throw Error(i(301));if(a+=1,Vo=W=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}P.H=gc,o=t(n,r)}while(Uo);return o}function es(){var e=P.H,t=e.useState()[0];return t=typeof t.then==`function`?ss(t):t,e=e.useState()[0],(W===null?null:W.memoizedState)!==e&&(U.flags|=1024),t}function ts(){var e=Go!==0;return Go=0,e}function ns(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function rs(e){if(Ho){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ho=!1}Bo=0,Vo=W=U=null,Uo=!1,Ko=Go=0,qo=null}function is(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Vo===null?U.memoizedState=Vo=e:Vo=Vo.next=e,Vo}function as(){if(W===null){var e=U.alternate;e=e===null?null:e.memoizedState}else e=W.next;var t=Vo===null?U.memoizedState:Vo.next;if(t!==null)Vo=t,W=e;else{if(e===null)throw U.alternate===null?Error(i(467)):Error(i(310));W=e,e={memoizedState:W.memoizedState,baseState:W.baseState,baseQueue:W.baseQueue,queue:W.queue,next:null},Vo===null?U.memoizedState=Vo=e:Vo=Vo.next=e}return Vo}function os(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ss(e){var t=Ko;return Ko+=1,qo===null&&(qo=[]),e=Qa(qo,e,t),t=U,(Vo===null?t.memoizedState:Vo.next)===null&&(t=t.alternate,P.H=t===null||t.memoizedState===null?mc:hc),e}function cs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ss(e);if(e.$$typeof===de)return;if(e.$$typeof===O)return Ca(e)}throw Error(i(438,String(e)))}function ls(e){var t=null,n=U.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=U.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=os(),U.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=N;return t.index++,n}function us(e,t){return typeof t==`function`?t(e):t}function ds(e){return fs(as(),W,e)}function fs(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Bo&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===La&&(d=!0);else if((Bo&p)===p){u=u.next,p===La&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,U.lanes|=p,od|=p;f=u.action,Wo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,U.lanes|=f,od|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Br(o,e.memoizedState)&&(Mc=!0,d&&(n=Ra,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function ps(e){var t=as(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Br(o,t.memoizedState)||(Mc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ms(e,t,n){var r=U,a=as(),o=H;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Br((W||a).memoizedState,n);if(s&&(a.memoizedState=n,Mc=!0),a=a.queue,zs(_s.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Vo!==null&&!!(Vo.memoizedState.tag&1),Ps(e?9:8,{destroy:void 0},gs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,q===null)throw Error(i(349));o||Bo&127||hs(r,t,n)}return n}function hs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=U.updateQueue,t===null?(t=os(),U.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function gs(e,t,n,r){t.value=n,t.getSnapshot=r,vs(t)&&ys(e)}function _s(e,t,n){return n(function(){vs(t)&&ys(e)})}function vs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Br(e,n)}catch{return!0}}function ys(e){var t=Ei(e,2);t!==null&&Pd(t,e,2)}function bs(e){var t=is();if(typeof e==`function`){var n=e;if(e=n(),Wo){Xe(!0);try{n()}finally{Xe(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:us,lastRenderedState:e},t}function xs(e,t,n,r){return e.baseState=n,fs(e,W,typeof r==`function`?r:us)}function Ss(e,t,n,r,a){if(uc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};P.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Cs(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Cs(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=P.T,o={};o.types=a===null?null:a.types,P.T=o;try{var s=n(i,r),c=P.S;c!==null&&c(o,s),ws(e,t,s)}catch(n){Es(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),P.T=a}}else try{a=n(i,r),ws(e,t,a)}catch(n){Es(e,t,n)}}function ws(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ts(e,t,n)},function(n){return Es(e,t,n)}):Ts(e,t,n)}function Ts(e,t,n){t.status=`fulfilled`,t.value=n,Ds(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Cs(e,n)))}function Es(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ds(t),t=t.next;while(t!==r)}e.action=null}function Ds(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Os(e,t){return t}function ks(e,t){if(H){var n=q.formState;if(n!==null){e:{var r=U;if(H){if(V){t:{for(var i=V,a=ia;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){V=lm(i.nextSibling),r=i.data===`F!`;break e}}oa(r)}r=!1}r&&(t=n[0])}}return n=is(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Os,lastRenderedState:t},n.queue=r,n=sc.bind(null,U,r),r.dispatch=n,r=bs(!1),a=lc.bind(null,U,!1,r.queue),r=is(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ss.bind(null,U,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function As(e){return js(as(),W,e)}function js(e,t,n){if(t=fs(e,t,Os)[0],e=ds(us)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ss(t)}catch(e){throw e===qa?Ya:e}else r=t;t=as();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(U.flags|=2048,Ps(9,{destroy:void 0},Ms.bind(null,i,n),null)),[r,a,e]}function Ms(e,t){e.action=t}function Ns(e){var t=as(),n=W;if(n!==null)return js(t,n,e);as(),t=t.memoizedState,n=as();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ps(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=U.updateQueue,t===null&&(t=os(),U.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Fs(){return as().memoizedState}function Is(e,t,n,r){var i=is();U.flags|=e,i.memoizedState=Ps(1|t,{destroy:void 0},n,r===void 0?null:r)}function Ls(e,t,n,r){var i=as();r=r===void 0?null:r;var a=i.memoizedState.inst;W!==null&&r!==null&&Xo(r,W.memoizedState.deps)?i.memoizedState=Ps(t,a,n,r):(U.flags|=e,i.memoizedState=Ps(1|t,a,n,r))}function Rs(e,t){Is(8390656,8,e,t)}function zs(e,t){Ls(2048,8,e,t)}function Bs(e){U.flags|=4;var t=U.updateQueue;if(t===null)t=os(),U.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Vs(e){var t=as().memoizedState;return Bs({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Hs(e,t){return Ls(4,2,e,t)}function Us(e,t){return Ls(4,4,e,t)}function Ws(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Gs(e,t,n){n=n==null?null:n.concat([e]),Ls(4,4,Ws.bind(null,t,e),n)}function Ks(){}function qs(e,t){var n=as();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Xo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Js(e,t){var n=as();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Xo(t,r[1]))return r[0];if(r=e(),Wo){Xe(!0);try{e()}finally{Xe(!1)}}return n.memoizedState=[r,t],r}function Ys(e,t,n){return n===void 0||Bo&0x40000000&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),U.lanes|=e,od|=e,n)}function Xs(e,t,n,r){return Br(n,t)?n:wo.current===null?!(Bo&106)||Bo&0x40000000&&!(Y&261930)?(Mc=!0,e.memoizedState=n):(e=Md(),U.lanes|=e,od|=e,t):(e=Ys(e,n,r),Br(e,t)||(Mc=!0),e)}function Zs(e,t,n,r,i){var a=F.p;F.p=a!==0&&8>a?a:8;var o=P.T,s={};s.types=o===null?null:o.types,P.T=s,lc(e,!1,t,n);try{var c=i(),l=P.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?cc(e,t,Va(c,r),jd(e)):cc(e,t,r,jd(e))}catch(n){cc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{F.p=a,o!==null&&s.types!==null&&(o.types=s.types),P.T=o}}function Qs(){}function $s(e,t,n,r){if(e.tag!==5)throw Error(i(476));Zs(e,ec(e).queue,t,_e,n===null?Qs:function(){return tc(e),n(r)})}function ec(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:_e,baseState:_e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:us,lastRenderedState:_e},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:us,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function tc(e){var t=ec(e);t.next===null&&(t=e.alternate.memoizedState),cc(e,t.next.queue,{},jd())}function nc(){return Ca(sh)}function rc(){return as().memoizedState}function ic(){return as().memoizedState}function ac(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=ho(n);var r=go(t,e,n);r!==null&&(Pd(r,t,n),_o(r,t,n)),t={cache:Aa()},e.payload=t;return}t=t.return}}function oc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},uc(e)?dc(t,n):(n=Ti(e,t,n,r),n!==null&&(Pd(n,e,r),fc(n,t,r)))}function sc(e,t,n){cc(e,t,n,jd())}function cc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(uc(e))dc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Br(s,o))return wi(e,t,i,0),q===null&&Ci(),!1}catch{}if(n=Ti(e,t,i,r),n!==null)return Pd(n,e,r),fc(n,t,r),!0}return!1}function lc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},uc(e)){if(t)throw Error(i(479))}else t=Ti(e,n,r,2),t!==null&&Pd(t,e,2)}function uc(e){var t=e.alternate;return e===U||t!==null&&t===U}function dc(e,t){Uo=Ho=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function fc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,mt(e,n)}}var pc={readContext:Ca,use:cs,useCallback:Yo,useContext:Yo,useEffect:Yo,useImperativeHandle:Yo,useLayoutEffect:Yo,useInsertionEffect:Yo,useMemo:Yo,useReducer:Yo,useRef:Yo,useState:Yo,useDebugValue:Yo,useDeferredValue:Yo,useTransition:Yo,useSyncExternalStore:Yo,useId:Yo,useHostTransitionStatus:Yo,useFormState:Yo,useActionState:Yo,useOptimistic:Yo,useMemoCache:Yo,useCacheRefresh:Yo,useEffectEvent:Yo},mc={readContext:Ca,use:cs,useCallback:function(e,t){return is().memoizedState=[e,t===void 0?null:t],e},useContext:Ca,useEffect:Rs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Is(4194308,4,Ws.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Is(4194308,4,e,t)},useInsertionEffect:function(e,t){Is(4,2,e,t)},useMemo:function(e,t){var n=is();t=t===void 0?null:t;var r=e();if(Wo){Xe(!0);try{e()}finally{Xe(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=is();if(n!==void 0){var i=n(t);if(Wo){Xe(!0);try{n(t)}finally{Xe(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=oc.bind(null,U,e),[r.memoizedState,e]},useRef:function(e){var t=is();return e={current:e},t.memoizedState=e},useState:function(e){e=bs(e);var t=e.queue,n=sc.bind(null,U,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ks,useDeferredValue:function(e,t){return Ys(is(),e,t)},useTransition:function(){var e=bs(!1);return e=Zs.bind(null,U,e.queue,!0,!1),is().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=U,a=is();if(H){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||hs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Rs(_s.bind(null,r,o,e),[e]),r.flags|=2048,Ps(9,{destroy:void 0},gs.bind(null,r,o,n,t),null),n},useId:function(){var e=is(),t=q.identifierPrefix;if(H){var n=Xi,r=Yi;n=(r&~(1<<32-Ze(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Go++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Jo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:nc,useFormState:ks,useActionState:ks,useOptimistic:function(e){var t=is();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=lc.bind(null,U,!0,n),n.dispatch=t,[e,t]},useMemoCache:ls,useCacheRefresh:function(){return is().memoizedState=ac.bind(null,U)},useEffectEvent:function(e){var t=is(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},hc={readContext:Ca,use:cs,useCallback:qs,useContext:Ca,useEffect:zs,useImperativeHandle:Gs,useInsertionEffect:Hs,useLayoutEffect:Us,useMemo:Js,useReducer:ds,useRef:Fs,useState:function(){return ds(us)},useDebugValue:Ks,useDeferredValue:function(e,t){return Xs(as(),W.memoizedState,e,t)},useTransition:function(){var e=ds(us)[0],t=as().memoizedState;return[typeof e==`boolean`?e:ss(e),t]},useSyncExternalStore:ms,useId:rc,useHostTransitionStatus:nc,useFormState:As,useActionState:As,useOptimistic:function(e,t){return xs(as(),W,e,t)},useMemoCache:ls,useCacheRefresh:ic,useEffectEvent:Vs},gc={readContext:Ca,use:cs,useCallback:qs,useContext:Ca,useEffect:zs,useImperativeHandle:Gs,useInsertionEffect:Hs,useLayoutEffect:Us,useMemo:Js,useReducer:ps,useRef:Fs,useState:function(){return ps(us)},useDebugValue:Ks,useDeferredValue:function(e,t){var n=as();return W===null?Ys(n,e,t):Xs(n,W.memoizedState,e,t)},useTransition:function(){var e=ps(us)[0],t=as().memoizedState;return[typeof e==`boolean`?e:ss(e),t]},useSyncExternalStore:ms,useId:rc,useHostTransitionStatus:nc,useFormState:Ns,useActionState:Ns,useOptimistic:function(e,t){var n=as();return W===null?(n.baseState=e,[e,n.queue.dispatch]):xs(n,W,e,t)},useMemoCache:ls,useCacheRefresh:ic,useEffectEvent:Vs};function _c(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:C({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var vc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=ho(r);i.payload=t,n!=null&&(i.callback=n),t=go(e,i,r),t!==null&&(Pd(t,e,r),_o(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=ho(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=go(e,i,r),t!==null&&(Pd(t,e,r),_o(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=ho(n);r.tag=2,t!=null&&(r.callback=t),t=go(e,r,n),t!==null&&(Pd(t,e,n),_o(t,e,n))}};function yc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Vr(n,r)||!Vr(i,a):!0}function bc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&vc.enqueueReplaceState(t,t.state,null)}function xc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=C({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Sc(e){yi(e)}function Cc(e){console.error(e)}function wc(e){yi(e)}function Tc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Ec(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Dc(e,t,n){return n=ho(n),n.tag=3,n.payload={element:null},n.callback=function(){Tc(e,t)},n}function Oc(e){return e=ho(e),e.tag=3,e}function kc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Ec(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Ec(t,n,r),typeof i!=`function`&&(vd===null?vd=new Set([this]):vd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Ac(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ba(t,n,a,!0),n=ko.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ao===null?Kd():n.alternate===null&&ad===0&&(ad=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Xa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===Xa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(H)return t=ko.current,t===null?(r!==aa&&(t=Error(i(423),{cause:r}),fa(Vi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Vi(r,n),a=Dc(e.stateNode,r,a),vo(e,a),ad!==4&&(ad=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==aa&&(e=Error(i(422),{cause:r}),fa(Vi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Vi(o,n),dd===null?dd=[o]:dd.push(o),ad!==4&&(ad=2),t===null)return!0;r=Vi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Dc(n.stateNode,r,e),vo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(vd===null||!vd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Oc(a),kc(a,e,n,r),vo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var jc=Error(i(461)),Mc=!1;function Nc(e,t,n,r){t.child=e===null?uo(t,null,n,r):lo(t,e.child,n,r)}function Pc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Sa(t),r=Zo(e,t,n,o,a,i),s=ts(),e!==null&&!Mc?(ns(e,t,i),cl(e,t,i)):(H&&s&&$i(t),t.flags|=1,Nc(e,t,r,i),t.child)}function Fc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Mi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Ic(e,t,a,r,i)):(e=Fi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!ll(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Vr:n,n(o,r)&&e.ref===t.ref)return cl(e,t,i)}return t.flags|=1,e=Ni(a,r),e.ref=t.ref,e.return=t,t.child=e}function Ic(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Vr(a,r)&&e.ref===t.ref){if(Mc=!1,t.pendingProps=r=a,ll(e,i))e.flags&131072&&(Mc=!0);else return t.lanes=e.lanes,cl(e,t,i)}}return Wc(e,t,n,r,i)}function Lc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return zc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ga(t,a===null?null:a.cachePool),a===null?Do():Eo(t,a),No(t);else return r=t.lanes=536870912,zc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ga(t,null),Do(),Po()):(Ga(t,a.cachePool),Eo(t,a),Po(),t.memoizedState=null);return Nc(e,t,i,n),t.child}function Rc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function zc(e,t,n,r,i){var a=Wa();return a=a===null?null:{parent:ka._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ga(t,null),Do(),No(t),e!==null&&ba(e,t,r,!0),t.childLanes=i,null}function Bc(e,t){return t=$c({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Vc(e,t,n){return lo(t,e.child,null,n),e=Bc(t,t.pendingProps),e.flags|=2,Fo(t),t.memoizedState=null,e}function Hc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(H){if(r.mode===`hidden`)return e=Bc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Rc(null,e);if(Mo(t),(e=V)?(e=am(e,ia),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ji===null?null:{id:Yi,overflow:Xi},retryLane:536870912,hydrationErrors:null},n=Ri(e),n.return=t,t.child=n,na=t,V=null)):e=null,e===null)throw oa(t);return t.lanes=536870912,null}return Bc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Mo(t),a){if(t.flags&256)t.flags&=-257,t=Vc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Mc||ba(e,t,n,!1),a=(n&e.childLanes)!==0,Mc||a){if(wo.current===null){if(r=q,r!==null&&(s=ht(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Ei(e,s),Pd(r,e,s),jc;Kd()}t=Vc(e,t,n)}else e=o.treeContext,V=lm(s.nextSibling),na=t,H=!0,ra=null,ia=!1,e!==null&&ta(t,e),t=Bc(t,r),t.flags|=0x8001000;return t}return e=Ni(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Uc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Wc(e,t,n,r,i){return Sa(t),n=Zo(e,t,n,r,void 0,i),r=ts(),e!==null&&!Mc?(ns(e,t,i),cl(e,t,i)):(H&&r&&$i(t),t.flags|=1,Nc(e,t,n,i),t.child)}function Gc(e,t,n,r,i,a){return Sa(t),t.updateQueue=null,n=$o(t,r,n,i),Qo(e),r=ts(),e!==null&&!Mc?(ns(e,t,a),cl(e,t,a)):(H&&r&&$i(t),t.flags|=1,Nc(e,t,n,a),t.child)}function Kc(e,t,n,r,i){if(Sa(t),t.stateNode===null){var a=ki,o=n.contextType;typeof o==`object`&&o&&(a=Ca(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=vc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},po(t),o=n.contextType,a.context=typeof o==`object`&&o?Ca(o):ki,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(_c(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&vc.enqueueReplaceState(a,a.state,null),xo(t,r,a,i),bo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=xc(n,s);a.props=c;var l=a.context,u=n.contextType;o=ki,typeof u==`object`&&u&&(o=Ca(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&bc(t,a,r,o),fo=!1;var f=t.memoizedState;a.state=f,xo(t,r,a,i),bo(),l=t.memoizedState,s||f!==l||fo?(typeof d==`function`&&(_c(t,n,d,r),l=t.memoizedState),(c=fo||yc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,mo(e,t),o=t.memoizedProps,u=xc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ki,typeof l==`object`&&l&&(c=Ca(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&bc(t,a,r,c),fo=!1,f=t.memoizedState,a.state=f,xo(t,r,a,i),bo();var p=t.memoizedState;o!==d||f!==p||fo||e!==null&&e.dependencies!==null&&xa(e.dependencies)?(typeof s==`function`&&(_c(t,n,s,r),p=t.memoizedState),(u=fo||yc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&xa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Uc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=lo(t,e.child,null,i),t.child=lo(t,null,n,i)):Nc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=cl(e,t,i),e}function qc(e,t,n,r){return ua(),t.flags|=256,Nc(e,t,n,r),t.child}var Jc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yc(e){return{baseLanes:e,cachePool:Ka()}}function Xc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ld),e}function Zc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Io.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(H){if(i?jo(t):Po(),(e=V)?(e=am(e,ia),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ji===null?null:{id:Yi,overflow:Xi},retryLane:536870912,hydrationErrors:null},n=Ri(e),n.return=t,t.child=n,na=t,V=null)):e=null,e===null)throw oa(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Po(),i=t.mode,a=$c({mode:`hidden`,children:a},i),r=Ii(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Yc(n),r.childLanes=Xc(e,o,n),t.memoizedState=Jc,Rc(null,r)):(jo(t),Qc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return tl(e,t,a,o,r,c,s,n)}return i?(Po(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ni(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Ii(i,a,n,null),i.flags|=2):i=Ni(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Rc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Yc(n):(a=i.cachePool,a===null?a=Ka():(s=ka._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Xc(e,o,n),t.memoizedState=Jc,Rc(e.child,r)):(jo(t),n=e.child,e=n.sibling,n=Ni(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Qc(e,t){return t=$c({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function $c(e,t){return e=ji(22,e,null,t),e.lanes=0,e}function el(e,t,n){return lo(t,e.child,null,n),e=Qc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function tl(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(jo(t),t.flags&=-257,el(e,t,c)):t.memoizedState===null?(Po(),o=a.fallback,s=t.mode,a=$c({mode:`visible`,children:a.children},s),o=Ii(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,lo(t,e.child,null,c),a=t.child,a.memoizedState=Yc(c),a.childLanes=Xc(e,r,c),t.memoizedState=Jc,Rc(null,a)):(Po(),t.child=e.child,t.flags|=128,null);if(jo(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,fa({value:a,source:null,stack:null})),el(e,t,c)}if(Mc||ba(e,t,c,!1),r=(c&e.childLanes)!==0,Mc||r){if(wo.current!==null)return el(e,t,c);if(r=q,r!==null&&(a=ht(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Ei(e,a),Pd(r,e,a),jc;return om(o)||Kd(),el(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,V=lm(o.nextSibling),na=t,H=!0,ra=null,ia=!1,e!==null&&ta(t,e),t=Qc(t,a.children),t.flags|=0x8001000,t)}function nl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),va(e.return,t,n)}function rl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&zo(n)===null&&(t=e),e=e.sibling}return t}function il(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function al(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ol(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Io.current;if(t.flags&128)return Lo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Lo(t,o),i===`backwards`&&e!==null?(al(e),Nc(e,t,r,n),al(e)):Nc(e,t,r,n),r=H?Gi:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&nl(e,n,t);else if(e.tag===19)nl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=rl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,al(t)),il(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&zo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}il(t,!0,n,null,a,r);break;case`together`:il(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=rl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),il(t,!1,i,n,a,r)}return t.child}function sl(e,t,n){var r=t.pendingProps;return ga(t,t.type,r.value),Nc(e,t,r.children,n),t.child}function cl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),od|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ba(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Ni(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ni(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ll(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&xa(e)))}function ul(e,t,n){switch(t.tag){case 3:Te(t,t.stateNode.containerInfo),ga(t,ka,e.memoizedState.cache),ua();break;case 27:case 5:De(t);break;case 4:Te(t,t.stateNode.containerInfo);break;case 10:ga(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Mo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return jo(t),t.flags|=128,null;r=ba(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Zc(e,t,n):(jo(t),e=cl(e,t,n),e===null?null:e.sibling)}jo(t);break;case 19:if(t.flags&128)return ol(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ba(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ol(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Lo(t,Io.current),r)break;return null;case 22:return t.lanes=0,Lc(e,t,n,t.pendingProps);case 24:ga(t,ka,e.memoizedState.cache)}return cl(e,t,n)}function dl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Mc=!0;else{if(!ll(e,n)&&!(t.flags&128))return Mc=!1,ul(e,t,n);Mc=!!(e.flags&131072)}}else Mc=!1,H&&t.flags&1048576&&Qi(t,Gi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=$a(t.elementType),t.type=e,typeof e==`function`)Mi(e)?(r=xc(e,r),t.tag=1,t=Kc(null,t,e,r,n)):(t.tag=0,t=Wc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===se){t.tag=11,t=Pc(null,t,e,r,n);break e}if(a===A){t.tag=14,t=Fc(null,t,e,r,n);break e}if(a===O){t.tag=10,t.type=e,t=sl(null,t,n);break e}}throw t=he(e)||e,Error(i(306,t,``))}}return t;case 0:return Wc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=xc(r,t.pendingProps),Kc(e,t,r,a,n);case 3:e:{if(Te(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,mo(e,t),xo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ga(t,ka,r),r!==o.cache&&ya(t,[ka],n,!0),bo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=qc(e,t,r,n);break e}if(r!==a){a=Vi(Error(i(424)),t),fa(a),t=qc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,V=lm(e.firstChild),na=t,H=!0,ra=null,ia=!0,n=uo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ua(),r===a){t=cl(e,t,n);break e}Nc(e,t,r,n)}t=t.child}return t;case 26:return Uc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:H||(t.stateNode=fp(t.type,t.pendingProps,Ce.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return De(t),e===null&&H&&(r=t.stateNode=hm(t.type,t.pendingProps,Ce.current),na=t,ia=!0,a=V,Sp(t.type)?(um=a,V=lm(r.firstChild)):V=a),Nc(e,t,t.pendingProps.children,n),Uc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&H&&((a=r=V)&&(r=rm(r,t.type,t.pendingProps,ia),r===null?a=!1:(t.stateNode=r,na=t,V=lm(r.firstChild),ia=!1,a=!0)),a||oa(t)),De(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Zo(e,t,es,null,null,n),sh._currentValue=a),Uc(e,t),Nc(e,t,r,n),t.child;case 6:return e===null&&H&&((e=n=V)&&(n=im(n,t.pendingProps,ia),n===null?e=!1:(t.stateNode=n,na=t,V=null,e=!0)),e||oa(t)),null;case 13:return Zc(e,t,n);case 4:return Te(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=lo(t,null,r,n):Nc(e,t,r,n),t.child;case 11:return Pc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Uc(e,t),Nc(e,t,r,n),t.child;case 8:case 12:return Nc(e,t,t.pendingProps.children,n),t.child;case 10:return sl(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Sa(t),a=Ca(a),r=r(a),t.flags|=1,Nc(e,t,r,n),t.child;case 14:return Fc(e,t,t.type,t.pendingProps,n);case 15:return Ic(e,t,t.type,t.pendingProps,n);case 19:return ol(e,t,n);case 31:return Hc(e,t,n);case 22:return Lc(e,t,n,t.pendingProps);case 24:return Sa(t),r=Ca(ka),e===null?(a=Wa(),a===null&&(a=q,o=Aa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},po(t),ga(t,ka,a)):((e.lanes&n)!==0&&(mo(e,t),xo(t,null,null,n),bo()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,ga(t,ka,r),r!==a.cache&&ya(t,[ka],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ga(t,ka,r))),Nc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:H&&$i(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Uc(e,t),Nc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function fl(e){e.flags|=4}function pl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw eo=Xa,Ja}}else e.flags&=-16777217}function ml(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw eo=Xa,Ja}}function hl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:lt(),e.lanes|=t,ud|=t)}function gl(e,t){if(!H)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function _l(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function vl(e,t,n){var r=t.pendingProps;switch(ea(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return _l(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),_a(ka),Ee(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(la(t)?fl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,da())),_l(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(fl(t),o===null?(_l(t),pl(t,a,null,r,n)):(_l(t),ml(t,o))):o?o===e.memoizedState?(_l(t),t.flags&=-16777217):(fl(t),_l(t),ml(t,o)):(e=e.memoizedProps,e!==r&&fl(t),_l(t),pl(t,a,e,r,n)),null;case 27:if(Oe(t),n=Ce.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&fl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return _l(t),t.subtreeFlags&=-33554433,null}e=xe.current,la(t)?sa(t,e):(e=hm(a,r,n),t.stateNode=e,fl(t))}return _l(t),t.subtreeFlags&=-33554433,null;case 5:if(Oe(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&fl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return _l(t),t.subtreeFlags&=-33554433,null}if(o=xe.current,la(t))sa(t,o);else{var s=lp(Ce.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[xt]=t,o[St]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&fl(t)}}return _l(t),t.subtreeFlags&=-33554433,pl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&fl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Ce.current,la(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=na,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[xt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||oa(t,!0)}else e=lp(e).createTextNode(r),e[xt]=t,t.stateNode=e}return _l(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=la(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[xt]=t}else ua(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;_l(t),e=!1}else n=da(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Fo(t),t):(Fo(t),null);if(t.flags&128)throw Error(i(558))}return _l(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=la(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[xt]=t}else ua(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;_l(t),a=!1}else a=da(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Fo(t),t):(Fo(t),null)}return Fo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),hl(t,t.updateQueue),_l(t),null);case 4:return Ee(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,_l(t),null;case 10:return _a(t.type),_l(t),null;case 19:if(Ro(t),r=t.memoizedState,r===null)return _l(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)gl(r,!1);else{if(ad!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=zo(e),o!==null){for(t.flags|=128,gl(r,!1),e=o.updateQueue,t.updateQueue=e,hl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Pi(n,e),n=n.sibling;return Lo(t,Io.current&1|2),H&&Zi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&ze()>gd&&(t.flags|=128,a=!0,gl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=zo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,hl(t,e),gl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!H)return _l(t),null}else 2*ze()-r.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,a=!0,gl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=ze(),e.sibling=null,o=Io.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||H?Lo(t,o):(n=o,L(ko,t),L(Io,n),Ao===null&&(Ao=t)),H&&Zi(t,r.treeForkCount),e}return _l(t),null;case 22:case 23:return Fo(t),Oo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(_l(t),t.subtreeFlags&6&&(t.flags|=8192)):_l(t),n=t.updateQueue,n!==null&&hl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&be(Ua),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),_a(ka),_l(t),null;case 25:return null;case 30:return t.flags|=33554432,_l(t),null}throw Error(i(156,t.tag))}function yl(e,t){switch(ea(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return _a(ka),Ee(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Oe(t),null;case 31:if(t.memoizedState!==null){if(Fo(t),t.alternate===null)throw Error(i(340));ua()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Fo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ua()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ro(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ee(),null;case 10:return _a(t.type),null;case 22:case 23:return Fo(t),Oo(),e!==null&&be(Ua),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return _a(ka),null;default:return null}}function bl(e,t){switch(ea(t),t.tag){case 3:_a(ka),Ee();break;case 26:case 27:case 5:Oe(t);break;case 4:Ee();break;case 31:t.memoizedState!==null&&Fo(t);break;case 13:Fo(t);break;case 19:Ro(t);break;case 10:_a(t.type);break;case 22:case 23:Fo(t),Oo(),e!==null&&be(Ua);break;case 24:_a(ka)}}function xl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Sl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Cl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Co(t,n)}catch(t){Z(e,e.return,t)}}}function wl(e,t,n){n.props=xc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Tl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=gi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function El(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Dl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Ol(e){for(var t=e.return;t!==null&&(jl(t)&&em(e.stateNode,t.stateNode),!Al(t));)t=t.return}function kl(e){for(var t=e.return;t!==null&&(jl(t)&&tm(e.stateNode,t.stateNode),!Al(t));)t=t.return}function Al(e){return e.tag===5||e.tag===3||e.tag===27}function jl(e){return e&&e.tag===7&&e.stateNode!==null}function Ml(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Nl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[St]=t}catch(t){Z(e,e.return,t)}}function Pl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Fl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Pl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Il(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=_n)),Dl(e,r),B=!0;else if(i!==4&&(i===27&&(Dl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Il(e,t,n,r),e=e.sibling;e!==null;)Il(e,t,n,r),e=e.sibling}function Ll(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Dl(e,r),B=!0;else if(i!==4&&(i===27&&(Dl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Ll(e,t,n,r),e=e.sibling;e!==null;)Ll(e,t,n,r),e=e.sibling}function Rl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[xt]=e,t[St]=n}catch(t){Z(e,e.return,t)}}var zl=!1,Bl=null;function Vl(e){(e.tag===30||e.subtreeFlags&33554432)&&(zl=!0)}var Hl=null;function Ul(){var e=Hl;return Hl=null,e}var Wl=0;function Gl(e,t,n,r,i){return Wl=0,Kl(e.child,t,n,r,i)}function Kl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);zl=!0,Tp(o,Wl===0?t:t+`_`+Wl,n),Wl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Kl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function ql(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||ql(e.child,t),e=e.sibling}function Jl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Jl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=vi(t.default,t.share),t!==`none`&&(Gl(e,n,t,null,!1)||ql(e.child,!1))}e=e.sibling}}function Yl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=gi(r,n),a=vi(r.default,n.paired?r.share:r.enter);a===`none`?Jl(e):Gl(e,i,a,null,!1)?(Jl(e),n.paired||t||Nd(e,r.onEnter)):ql(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Yl(e,t),e=e.sibling;else Jl(e)}function Xl(e){if(Bl!==null&&Bl.size!==0){var t=Bl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=vi(n.default,n.share);if(a!==`none`&&(Gl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):ql(e.child,!1)),t.delete(r),t.size===0)break}}}Xl(e)}e=e.sibling}}}function Zl(e){if(e.tag===30){var t=e.memoizedProps,n=gi(t,e.stateNode),r=Bl===null?void 0:Bl.get(n),i=vi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Gl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Bl.delete(n),Nd(e,t.onShare)):ql(e.child,!1)),Bl!==null&&Xl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e),e=e.sibling;else Bl!==null&&Xl(e)}function Ql(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=gi(t,e.stateNode);t=vi(t.default,t.update),e.flags&=-5,t!==`none`&&Gl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Ql(e);e=e.sibling}}function $l(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,ql(e.child,!1))}$l(e)}e=e.sibling}}function eu(e){if(e.tag===30)e.stateNode.paired=null,ql(e.child,!1),$l(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else $l(e)}function tu(e){for(e=e.child;e!==null;)e.tag===30?ql(e.child,!1):e.subtreeFlags&33554432&&tu(e),e=e.sibling}function nu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Wl<a.length){var l=a[Wl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Wl===0?n:n+`_`+Wl,i),s&&e.flags&4||(Hl===null&&(Hl=[]),Hl.push(c,Wl===0?r:r+`_`+Wl,t.memoizedProps)),Wl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:nu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ru(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=gi(n,r),a=vi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Wl=0,i=nu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ru(e,t);e=e.sibling}}var iu=!1,G=!1,au=!1,ou=!1,su=typeof WeakSet==`function`?WeakSet:Set,cu=null,lu=!1,uu=!1,du=!1,fu=!1;function pu(e,t,n){if(e=e.containerInfo,sp=gh,e=Kr(e),qr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,cu=t,t=n?9270:1024;cu!==null;){if(e=cu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Zl(r[a]);if(e.alternate===null&&e.flags&2)n&&Vl(e),mu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Zl(r),mu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Vl(e),mu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,cu=r):(n&&Ql(e),mu(n))}}Bl=null}function mu(e){for(;cu!==null;){var t=cu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=xc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=gi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=vi(a.default,a.update),a!==`none`&&Gl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,cu=r;break}cu=t.return}}function hu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Fu(e,n),r&4&&xl(5,n);break;case 1:if(Fu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=xc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Cl(n),r&512&&Tl(n,n.return);break;case 3:if(Fu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Co(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Rl(n);case 26:case 5:Fu(e,n),t===null&&r&4&&Ml(n),r&512&&Tl(n,n.return);break;case 12:Fu(e,n);break;case 31:Fu(e,n),r&4&&wu(e,n);break;case 13:Fu(e,n),r&4&&Tu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||iu,!r){var a=t!==null&&t.memoizedState!==null||G;t=iu,i=G,iu=r,(G=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Lu(e,n,r)):Fu(e,n),iu=t,G=i}break;case 30:Fu(e,n),r&512&&Tl(n,n.return);break;case 7:r&512&&Tl(n,n.return);default:Fu(e,n)}}function gu(e,t){for(e=e.child;e!==null;)_u(e,t),e=e.sibling}function _u(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}vu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,B=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&gu(e,t);break;default:gu(e,t)}}function vu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:_u(n,r);break e;case 22:n.memoizedState===null&&vu(n,r);break e;default:vu(n,r)}}e=e.sibling}}function yu(e){var t=e.alternate;t!==null&&(e.alternate=null,yu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&At(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var bu=null,xu=!1;function Su(e,t,n){for(n=n.child;n!==null;)Cu(e,t,n),n=n.sibling}function Cu(e,t,n){if(Ye&&typeof Ye.onCommitFiberUnmount==`function`)try{Ye.onCommitFiberUnmount(Je,n)}catch{}switch(n.tag){case 26:G||El(n,t),Su(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!G&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:G||El(n,t),kl(n);var r=bu,i=xu;Sp(n.type)&&(bu=n.stateNode,xu=!1),Su(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),bu=r,xu=i;break;case 5:G||El(n,t),kl(n);case 6:if(n.tag===6&&kl(n),r=bu,i=xu,bu=null,Su(e,t,n),bu=r,xu=i,bu!==null){if(xu)try{(bu.nodeType===9?bu.body:bu.nodeName===`HTML`?bu.ownerDocument.body:bu).removeChild(n.stateNode),B=!0}catch(e){Z(n,t,e)}else try{bu.removeChild(n.stateNode),B=!0}catch(e){Z(n,t,e)}}break;case 18:bu!==null&&(xu?(e=bu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(bu,n.stateNode));break;case 4:r=bu,i=xu,bu=n.stateNode.containerInfo,xu=!0,Su(e,t,n),bu=r,xu=i;break;case 0:case 11:case 14:case 15:Sl(2,n,t),G||Sl(4,n,t),Su(e,t,n);break;case 1:G||(El(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&wl(n,t,r)),Su(e,t,n);break;case 21:Su(e,t,n);break;case 22:G=(r=G)||n.memoizedState!==null,Su(e,t,n),G=r;break;case 30:El(n,t),Su(e,t,n);break;case 7:G||El(n,t),Su(e,t,n);break;default:Su(e,t,n)}}function wu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Eu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new su),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new su),t;default:throw Error(i(435,e.tag))}}function Du(e,t){var n=Eu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Ou(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){bu=l.stateNode,xu=!1;break e}break;case 5:bu=l.stateNode,xu=!1;break e;case 3:case 4:bu=l.stateNode.containerInfo,xu=!0;break e}l=l.return}if(bu===null)throw Error(i(160));Cu(s,c,o),bu=null,xu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Au(t,e,n),t=t.sibling}var ku=null;function Au(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Ou(t,e,n),ju(e),a&4&&(Sl(3,e,e.return),xl(3,e),Sl(5,e,e.return));break;case 1:Ou(t,e,n),ju(e),a&512&&(G||r===null||El(r,r.return)),a&64&&iu&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ku,Ou(t,e,n),ju(e),a&512&&(G||r===null||El(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(iu)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Ot]||r[xt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[xt]=e,Ft(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[xt]=e,Ft(r),t=r}e.stateNode=t}}else iu||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Nl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||G||t.parentNode.removeChild(t)):a.count--,n===null?iu||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Ou(t,e,n),ju(e),a&512&&(G||r===null||El(r,r.return)),r!==null&&a&4&&Nl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=au,au=!1,Ou(t,e,n),au=o,ju(e),a&512&&(G||r===null||El(r,r.return)),e.flags&32){t=e.stateNode;try{ln(t,``),B=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Nl(e,t,r===null?t:r.memoizedProps)),a&1024&&(ou=!0);break;case 6:if(Ou(t,e,n),ju(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,B=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(B=!1,Wm=null,o=ku,ku=bm(t.containerInfo),Ou(t,e,n),ku=o,ju(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}ou&&(ou=!1,Mu(e)),B=!1;break;case 4:a=au,au=iu,r=Gt(),o=ku,ku=bm(e.stateNode.containerInfo),Ou(t,e,n),ju(e),ku=o,B&&uu&&(du=!0),B=r,au=a;break;case 12:Ou(t,e,n),ju(e);break;case 31:Ou(t,e,n),ju(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 13:Ou(t,e,n),ju(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=ze()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=iu,l=G,u=au;iu=c||o,au=u||o,G=l||s,Ou(t,e,n),G=l,au=u,iu=c,ju(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||iu||G||(t=s||G,n=iu,r=G,iu=o||iu,G=t,Iu(e,2),iu=n,G=r),!o&&au||gu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Du(e,n))));break;case 19:Ou(t,e,n),ju(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 30:a&512&&(G||r===null||El(r,r.return)),a=Gt(),o=uu,s=(n&335544064)===n,c=e.memoizedProps,uu=s&&vi(c.default,c.update)!==`none`,Ou(t,e,n),ju(e),s&&r!==null&&B&&(e.flags|=4),uu=o,B=a;break;case 21:break;case 7:a&512&&(G||r===null||El(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Ou(t,e,n),ju(e)}}function ju(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Pl(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(jl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Al(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Ll(e,Fl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(ln(l,``),n.flags&=-33),Ll(e,Fl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Il(e,Fl(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Mu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Mu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Nu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Pu(t,e),t=t.sibling;else ru(t,!1)}function Pu(e,t){var n=e.alternate;if(n===null)Yl(e,!1);else switch(e.tag){case 3:if(fu=lu=!1,Ul(),Nu(t,e),!lu&&!du){if(e=Hl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),fu=!0}Hl=null;break;case 5:Nu(t,e);break;case 4:r=lu,lu=!1,Nu(t,e),lu&&(du=!0),lu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Nu(t,e):Yl(e,!1));break;case 30:r=lu,i=Ul(),lu=!1,Nu(t,e),lu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=gi(a,o),o=gi(n.memoizedProps,o);var s=vi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Wl=0,t=nu(e,n,t,o,s,a,!0),Wl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Hl=i):i!==null&&(i.push.apply(i,Hl),Hl=i),lu=e.flags&32?!0:r;break;default:Nu(t,e)}}function Fu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hu(e,t.alternate,t),t=t.sibling}function Iu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Sl(4,n,n.return),Iu(n,r);break;case 1:El(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&wl(n,n.return,i),Iu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:El(n,n.return),n.tag!==5&&n.tag!==27||kl(n),Iu(n,r);break;case 6:kl(n);break;case 26:El(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||G||i.parentNode.removeChild(i),Iu(n,r);break;case 22:n.memoizedState===null&&Iu(n,r);break;case 30:El(n,n.return),Iu(n,r);break;case 7:El(n,n.return);default:Iu(n,r)}e=e.sibling}}function Lu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Lu(i,a,n),xl(4,a);break;case 1:if(Lu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)So(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Cl(a),Tl(a,a.return);break;case 27:n&2&&Rl(a);case 5:a.tag!==5&&a.tag!==27||Ol(a),Lu(i,a,n),s&&r===null&&o&4&&Ml(a),Tl(a,a.return);break;case 6:Ol(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||iu||Km(bm(c.ownerDocument),a.type,c),Lu(i,a,n),s&&r===null&&o&4&&Ml(a),Tl(a,a.return);break;case 12:Lu(i,a,n);break;case 31:Lu(i,a,n),s&&o&4&&wu(i,a);break;case 13:Lu(i,a,n),s&&o&4&&Tu(i,a);break;case 22:a.memoizedState===null&&Lu(i,a,n),Tl(a,a.return);break;case 30:Lu(i,a,n),Tl(a,a.return);break;case 7:Tl(a,a.return);default:Lu(i,a,n)}t=t.sibling}}function Ru(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ja(n))}function zu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ja(e))}function Bu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Vu(e,t,n,r),t=t.sibling;else i&&tu(t)}function Vu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&eu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Bu(e,t,n,r),a&2048&&xl(9,t);break;case 1:Bu(e,t,n,r);break;case 3:Bu(e,t,n,r),i&&fu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&ja(a)));break;case 12:if(a&2048){Bu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Bu(e,t,n,r);break;case 31:case 13:Bu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&eu(t),o._visibility&2?Bu(e,t,n,r):(o._visibility|=2,Hu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&eu(s),o._visibility&2?Bu(e,t,n,r):Uu(e,t)),a&2048&&Ru(s,t);break;case 24:Bu(e,t,n,r),a&2048&&zu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(ql(a.child,!0),ql(t.child,!0))),Bu(e,t,n,r);break;default:Bu(e,t,n,r)}}function Hu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Hu(a,o,s,c,i),xl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Hu(a,o,s,c,i)):u._visibility&2?Hu(a,o,s,c,i):Uu(a,o),i&&l&2048&&Ru(o.alternate,o);break;case 24:Hu(a,o,s,c,i),i&&l&2048&&zu(o.alternate,o);break;default:Hu(a,o,s,c,i)}t=t.sibling}}function Uu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Uu(n,r),i&2048&&Ru(r.alternate,r);break;case 24:Uu(n,r),i&2048&&zu(r.alternate,r);break;default:Uu(n,r)}t=t.sibling}}var Wu=8192;function Gu(e,t,n){if(e.subtreeFlags&Wu)for(e=e.child;e!==null;)Ku(e,t,n),e=e.sibling}function Ku(e,t,n){switch(e.tag){case 26:Gu(e,t,n),e.flags&Wu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ku,e.memoizedState,e.memoizedProps));break;case 5:Gu(e,t,n),e.flags&Wu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ku;ku=bm(e.stateNode.containerInfo),Gu(e,t,n),ku=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Wu,Wu=16777216,Gu(e,t,n),Wu=r):Gu(e,t,n));break;case 30:if((e.flags&Wu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Bl===null&&(Bl=new Map),Bl.set(r,i)}Gu(e,t,n);break;default:Gu(e,t,n)}}function qu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ju(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cu=r,Zu(r,e)}qu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Yu(e),e=e.sibling}function Yu(e){switch(e.tag){case 0:case 11:case 15:Ju(e),e.flags&2048&&Sl(9,e,e.return);break;case 3:case 12:Ju(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Xu(e)):Ju(e);break;default:Ju(e)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cu=r,Zu(r,e)}qu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Sl(8,t,t.return),Xu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Xu(t));break;default:Xu(t)}e=e.sibling}}function Zu(e,t){for(;cu!==null;){var n=cu;switch(n.tag){case 0:case 11:case 15:Sl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ja(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,cu=r;else for(n=e;cu!==null;){r=cu;var i=r.sibling,a=r.return;if(yu(r),r===n){cu=null;break}if(i!==null){i.return=a,cu=i;break}cu=a}}}var Qu={getCacheForType:function(e){var t=Ca(ka),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ca(ka).controller.signal}},$u=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,ed=null,td=!1,nd=!1,rd=!1,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=null,fd=null,pd=!1,md=0,hd=0,gd=1/0,_d=null,vd=null,yd=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return K&2&&Y!==0?Y&-Y:P.T===null?vt():Pf()}function Md(){if(ld===0){if(!(Y&536870912)||H){var e=nt;nt<<=1,!(nt&3932160)&&(nt=262144),ld=e}else ld=536870912}return e=ko.current,e!==null&&(e.flags|=32),ld}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(gi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,Y,ld,!1)),dt(e,n),K&2&&e===q||(e===q&&(!(K&2)&&(sd|=n),ad===4&&Rd(e,Y,ld,!1)),Ef(e))}function Fd(e,t,n){if(K&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||ot(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){nd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=dd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(rd&&!l){c.errorRecoveryDisabledLanes|=o,sd|=o,a=4;break e}o=fd,fd=a,o!==null&&(fd===null?fd=o:fd.push.apply(fd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ld,!td);break e;case 2:fd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=md+300-ze(),10<a)){if(Rd(r,t,ld,!td),at(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,fd,_d,pd,t,ld,sd,ud,td,o,`Throttled`,-0,0),a);break e}Id(r,n,fd,_d,pd,t,ld,sd,ud,td,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:_n},Bl=null,Ku(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?md-ze():(a&4194048)===a?hd-ze():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Br(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=st(e,t),t&=~cd,t&=~sd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ze(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&pt(e,n,t)}function zd(){return K&6?!0:(Df(0,!1),!1)}function Bd(){if(J!==null){if(X===0)var e=J.return;else e=J,ha=ma=null,rs(e),ro=null,io=0,e=J;for(;e!==null;)bl(e.alternate,e),e=e.return;J=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),q=e,J=n=Ni(e.current,null),Y=t,X=0,ed=null,td=!1,nd=ot(e,t),rd=!1,ud=ld=cd=sd=od=ad=0,fd=dd=null,pd=!1,id=st(e,t),Ci(),n}function Hd(e,t){U=null,P.H=pc,t===qa||t===Ya?(t=to(),X=3):t===Ja?(t=to(),X=4):X=t===jc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,ed=t,J===null&&(ad=1,Tc(e,Vi(t,e.current)))}function Ud(){var e=ko.current;return e===null?!0:(Y&4194048)===Y?Ao===null:(Y&62914560)===Y||Y&536870912?e===Ao:!1}function Wd(){var e=P.H;return P.H=pc,e===null?pc:e}function Gd(){var e=P.A;return P.A=Qu,e}function Kd(){ad=4,td||(Y&4194048)!==Y&&ko.current!==null||(nd=!0),!(od&0x7ffffff)&&!(sd&0x7ffffff)||q===null||Rd(q,Y,ld,!1)}function qd(e,t,n){var r=K;K|=2;var i=Wd(),a=Gd();(q!==e||Y!==t)&&(_d=null,Vd(e,t)),t=!1;var o=ad;e:do try{if(X!==0&&J!==null){var s=J,c=ed;switch(X){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:ko.current===null&&(t=!0);var l=X;if(X=0,ed=null,$d(e,s,c,l),n&&nd){o=0;break e}break;default:l=X,X=0,ed=null,$d(e,s,c,l)}}Jd(),o=ad;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,ha=ma=null,K=r,P.H=i,P.A=a,J===null&&(q=null,Y=0,Ci()),o}function Jd(){for(;J!==null;)Zd(J)}function Yd(e,t){var n=K;K|=2;var r=Wd(),a=Gd();q!==e||Y!==t?(_d=null,gd=ze()+500,Vd(e,t)):nd=ot(e,t);e:do try{if(X!==0&&J!==null){t=J;var o=ed;t:switch(X){case 1:X=0,ed=null,$d(e,t,o,1);break;case 2:case 9:if(Za(o)){X=0,ed=null,Qd(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),Ef(e)},o.then(t,t);break e;case 3:X=7;break e;case 4:X=5;break e;case 7:Za(o)?(X=0,ed=null,Qd(t)):(X=0,ed=null,$d(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Ym(s):c.stateNode.complete){X=0,ed=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,ef(u))}break t}}X=0,ed=null,$d(e,t,o,5);break;case 6:X=0,ed=null,$d(e,t,o,6);break;case 8:Bd(),ad=6;break e;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return ha=ma=null,P.H=r,P.A=a,K=n,J===null?(q=null,Y=0,Ci(),ad):0}function Xd(){for(;J!==null&&!Le();)Zd(J)}function Zd(e){var t=dl(e.alternate,e,id);e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Gc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=Gc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:rs(t);var r=t;r===na&&(H?(ca(r),r.tag===5&&r.stateNode!=null&&(V=r.stateNode)):(ca(r),H=!0));default:bl(n,t),t=J=Pi(t,id),t=dl(n,t,id)}e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function $d(e,t,n,r){ha=ma=null,rs(t),ro=null,io=0;var i=t.return;try{if(Ac(e,i,t,n,Y)){ad=1,Tc(e,Vi(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;ad=1,Tc(e,Vi(n,e.current)),J=null;return}t.flags&32768?(H||r===1?e=!0:nd||Y&536870912?e=!1:(td=e=!0,(r===2||r===9||r===3||r===6)&&(r=ko.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,td);return}e=t.return;var n=vl(t.alternate,t,id);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);ad===0&&(ad=5)}function tf(e,t){do{var n=yl(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);ad=6,J=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(yd!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===q&&(J=q=null,Y=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Si,ft(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Pa(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Ue,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),zl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=P.T,P.T=null,i=F.p,F.p=2,a=K,K|=4;try{pu(e,t,n)}finally{K=a,F.p=i,P.T=r}}yd=1,zl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){yd!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){yd===3&&(yd=0,Pu(xd,bd),yd=4)}function sf(){if(yd===1){yd=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=P.T,P.T=null;var i=F.p;F.p=2;var a=K;K|=4;try{uu=du=!1,Au(t,e,n),n=cp;var o=Kr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Gr(s.ownerDocument.documentElement,s)){if(c!==null&&qr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Wr(s,h),v=Wr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{K=a,F.p=i,P.T=r}}e.current=t,yd=2}}function cf(){if(yd===2){yd=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=P.T,P.T=null;var r=F.p;F.p=2;var i=K;K|=4;try{hu(e,t.alternate,t)}finally{K=i,F.p=r,P.T=n}}yd=3}}function lf(){if(yd===4||yd===3){yd=0;var e=Ed;Ed=null,Re();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?yd=5:(yd=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(vd=null),_t(r),n=n.stateNode,Ye&&typeof Ye.onCommitFiberRoot==`function`)try{Ye.onCommitFiberRoot(Je,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=P.T,a=F.p,F.p=2,P.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{P.T=n,F.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ja(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(yd!==5)return!1;var e=bd,t=Cd;Cd=0;var n=_t(Sd),r=P.T,a=F.p;try{F.p=32>n?32:n,P.T=null,n=wd,wd=null;var o=bd,s=Sd;if(yd=0,xd=bd=null,Sd=0,K&6)throw Error(i(331));var c=K;if(K|=4,Yu(o.current),Vu(o,o.current,s,n),K=c,Df(0,!1),Ye&&typeof Ye.onPostCommitFiberRoot==`function`)try{Ye.onPostCommitFiberRoot(Je,o)}catch{}return!0}finally{F.p=a,P.T=r,uf(e,t)}}function pf(e,t,n){t=Vi(n,t),t=Dc(e.stateNode,t,2),e=go(e,t,2),e!==null&&(dt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(vd===null||!vd.has(r))){e=Vi(n,e),n=Oc(2),r=go(t,n,2),r!==null&&(kc(n,r,t,e),dt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new $u;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(rd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(ad===4||ad===3&&(Y&62914560)===Y&&300>ze()-md?K&2?cd|=n:Vd(e,0):cd|=n,ud===Y&&(ud=0)),Ef(e)}function gf(e,t){t===0&&(t=lt()),e=Ei(e,t),e!==null&&(dt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return z(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ze(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=Y,a=at(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||ot(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=ze(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}yd!==0&&yd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ze(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=ct(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=at(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ie(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||ot(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ie(r),_t(n)){case 2:case 8:n=He;break;case 32:n=Ue;break;case 268435456:n=Ge;break;default:n=Ue}return r=jf.bind(null,e),n=z(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ie(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(yd!==0&&yd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=Y;return r=at(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,ze()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){K&6?z(Ve,Of):kf()})}function Pf(){if(Tf===0){var e=La;e===0&&(e=tt,tt<<=1,!(tt&261888)&&(tt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:gn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[St]||null).action),o=r.submitter;o&&(t=(t=o[St]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Rn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);$s(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),$s(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<pi.length;Lf++){var Rf=pi[Lf];mi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}mi(ai,`onAnimationEnd`),mi(oi,`onAnimationIteration`),mi(si,`onAnimationStart`),mi(`dblclick`,`onDoubleClick`),mi(`focusin`,`onFocus`),mi(`focusout`,`onBlur`),mi(ci,`onTransitionRun`),mi(li,`onTransitionStart`),mi(ui,`onTransitionCancel`),mi(di,`onTransitionEnd`),Bt(`onMouseEnter`,[`mouseout`,`mouseover`]),Bt(`onMouseLeave`,[`mouseout`,`mouseover`]),Bt(`onPointerEnter`,[`pointerout`,`pointerover`]),Bt(`onPointerLeave`,[`pointerout`,`pointerover`]),zt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),zt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),zt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),zt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),zt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),zt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){yi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){yi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[wt];n===void 0&&(n=t[wt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Lt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Dn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=jt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}wn(function(){var r=a,i=yn(n),s=[];e:{var c=fi.get(e);if(c!==void 0){var l=Rn,u=e;switch(e){case`keypress`:if(Nn(n)===0)break e;case`keydown`:case`keyup`:l=nr;break;case`focusin`:u=`focus`,l=qn;break;case`focusout`:u=`blur`,l=qn;break;case`beforeblur`:case`afterblur`:l=qn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Gn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Kn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=ar;break;case ai:case oi:case si:l=Jn;break;case di:l=or;break;case`scroll`:case`scrollend`:l=Bn;break;case`wheel`:l=sr;break;case`copy`:case`cut`:case`paste`:l=Yn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=rr;break;case`submit`:l=ir;break;case`toggle`:case`beforetoggle`:l=cr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Tn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==vn&&(u=n.relatedTarget||n.fromElement)&&(jt(u)||u[Ct]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?jt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=Gn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=rr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Nt(c),h=l==null?u:Nt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,jt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?re(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?Nt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Or;else if(Sr(c)){if(kr)_=Rr;else{_=Ir;var v=Fr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&pn(r.elementType)&&(_=Or):_=Lr;if(_&&=_(e,r)){Cr(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?Nt(r):window,e){case`focusin`:(Sr(v)||v.contentEditable===`true`)&&(Yr=v,Xr=r,Zr=null);break;case`focusout`:Zr=Xr=Yr=null;break;case`mousedown`:Qr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Qr=!1,$r(s,n,i);break;case`selectionchange`:if(Jr)break;case`keydown`:case`keyup`:$r(s,n,i)}var y;if(ur)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else vr?gr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(pr&&n.locale!==`ko`&&(vr||b!==`onCompositionStart`?b===`onCompositionEnd`&&vr&&(y=Mn()):(kn=i,An=`value`in kn?kn.value:kn.textContent,vr=!0)),v=Jf(r,b),0<v.length&&(b=new Xn(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=_r(n),y!==null&&(b.data=y)))),(y=fr?yr(e,n):br(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new Xn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Tn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Tn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Tn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Tn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||ln(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&ln(e,``+r);else return;break;case`className`:qt(e,`class`,r);break;case`tabIndex`:qt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:qt(e,n,r);break;case`style`:fn(e,r,o);return;case`data`:if(t!==`object`){qt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=gn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=gn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=_n);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=gn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Kt(e,`popover`,r);break;case`xlinkActuate`:Jt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Jt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Jt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Jt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Jt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Jt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Jt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Jt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Jt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Kt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=mn.get(n)||n,Kt(e,n,r);else return}B=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:fn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)ln(e,r);else if(typeof r==`number`||typeof r==`bigint`)ln(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=_n);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Rt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[St]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}B=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Kt(e,n,r)}return}B=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}rn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&on(e,!!r,n,!0):on(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}cn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(pn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(B=!0),o=m;break;case`name`:m!==f&&(B=!0),a=m;break;case`checked`:m!==f&&(B=!0),u=m;break;case`defaultChecked`:m!==f&&(B=!0),d=m;break;case`value`:m!==f&&(B=!0),s=m;break;case`defaultValue`:m!==f&&(B=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}nn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(B=!0),p=o;break;case`defaultValue`:o!==l&&(B=!0),c=o;break;case`multiple`:o!==l&&(B=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?on(e,!!n,n?[]:``,!1):on(e,!!n,t,!0)):on(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(B=!0),p=a;break;case`defaultValue`:a!==o&&(B=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}sn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(B=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(pn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[xt]=r,n[St]=t,np(n,e,t),Ft(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Ot]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:C({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=jt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=re(n,a,S),t===null?t=!1:(h(t,!0,te,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=re(r,a,S),t===null?t=!1:(h(t,!0,ne,a,r),a=x,ee=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),At(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Ot])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===_n&&(e.onclick=null),At(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);At(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=F.d;F.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Mt(e);t!==null&&t.tag===5&&t.type===`form`?tc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=tn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Ft(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+tn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+tn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+tn(n.imageSizes)+`"]`)):i+=`[href="`+tn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=C({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[kt]=!0,o.onload=o.onerror=function(){It(o)}),Ft(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+tn(r)+`"][href="`+tn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=C({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Ft(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Pt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=C({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Ft(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Pt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Ft(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Pt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Ft(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Ce.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Pt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Pt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Pt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+tn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[kt]){r.loading=1;return}}else t=e.createElement(`link`),t[kt]=!0,t.onload=t.onerror=It.bind(null,t),np(t,`link`,n),Ft(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+tn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+tn(n.href)+`"]`);if(r)return t.instance=r,Ft(r),r;var a=C({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Ft(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Ft(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Ft(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Ft(a),a):(r=n,(a=vm.get(o))&&(r=C({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Ft(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Ot]||a[xt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Ft(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Ft(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:O,Provider:null,Consumer:null,_currentValue:_e,_currentValue2:_e,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ut(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ut(0),this.hiddenUpdates=ut(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=ji(3,null,null,t),e.current=a,a.stateNode=e,t=Aa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},po(a),e}function uh(e){return e?e=ki:ki}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=ho(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=go(e,r,t),n!==null&&(Pd(n,e,t),_o(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Ei(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=gt(t);var n=Ei(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=P.T;P.T=null;var a=F.p;try{F.p=2,yh(e,t,n,r)}finally{F.p=a,P.T=i}}function vh(e,t,n,r){var i=P.T;P.T=null;var a=F.p;try{F.p=8,yh(e,t,n,r)}finally{F.p=a,P.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Mt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=it(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ze(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(K&6)&&(gd=ze()+500,Df(0,!1))}}break;case 31:case 13:s=Ei(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=yn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=jt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Be()){case Ve:return 2;case He:return 8;case Ue:case We:return 32;case Ge:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Mt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=jt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,yt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,yt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);vn=r,n.target.dispatchEvent(r),vn=null}else return t=Mt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Mt(n);a!==null&&(e.splice(t,3),t-=3,$s(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[St]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[St]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Ct]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=vt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));F.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:P,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{Je=Jh.inject(qh),Ye=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Sc,s=Cc,c=wc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Ct]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=g();function y(e,t,n){try{let r=localStorage.getItem(e);if(r===null)return{value:t,error:!1};let i=JSON.parse(r);return n(i)?{value:i,error:!1}:{value:t,error:!0}}catch{return{value:t,error:!0}}}function b(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}var x=e=>Array.isArray(e)&&e.every(e=>typeof e==`string`),ee=e=>typeof e==`object`&&!!e&&!Array.isArray(e)&&Object.values(e).every(e=>typeof e==`string`),te=c(o(((e,t)=>{function n(e){return e instanceof Map?e.clear=e.delete=e.set=function(){throw Error(`map is read-only`)}:e instanceof Set&&(e.add=e.clear=e.delete=function(){throw Error(`set is read-only`)}),Object.freeze(e),Object.getOwnPropertyNames(e).forEach(t=>{let r=e[t],i=typeof r;i!==`object`&&i!==`function`||Object.isFrozen(r)||n(r)}),e}var r=class{constructor(e){e.data===void 0&&(e.data={}),this.data=e.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}};function i(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#x27;`)}function a(e,...t){let n=Object.create(null);for(let t in e)n[t]=e[t];return t.forEach(function(e){for(let t in e)n[t]=e[t]}),n}var o=`</span>`,s=e=>!!e.scope,c=(e,{prefix:t})=>{if(e.startsWith(`language:`))return e.replace(`language:`,`language-`);if(e.includes(`.`)){let n=e.split(`.`);return[`${t}${n.shift()}`,...n.map((e,t)=>`${e}${`_`.repeat(t+1)}`)].join(` `)}return`${t}${e}`},l=class{constructor(e,t){this.buffer=``,this.classPrefix=t.classPrefix,e.walk(this)}addText(e){this.buffer+=i(e)}openNode(e){if(!s(e))return;let t=c(e.scope,{prefix:this.classPrefix});this.span(t)}closeNode(e){s(e)&&(this.buffer+=o)}value(){return this.buffer}span(e){this.buffer+=`<span class="${e}">`}},u=(e={})=>{let t={children:[]};return Object.assign(t,e),t},d=class e{constructor(){this.rootNode=u(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(e){this.top.children.push(e)}openNode(e){let t=u({scope:e});this.add(t),this.stack.push(t)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(e){return this.constructor._walk(e,this.rootNode)}static _walk(e,t){return typeof t==`string`?e.addText(t):t.children&&(e.openNode(t),t.children.forEach(t=>this._walk(e,t)),e.closeNode(t)),e}static _collapse(t){typeof t!=`string`&&t.children&&(t.children.every(e=>typeof e==`string`)?t.children=[t.children.join(``)]:t.children.forEach(t=>{e._collapse(t)}))}},f=class extends d{constructor(e){super(),this.options=e}addText(e){e!==``&&this.add(e)}startScope(e){this.openNode(e)}endScope(){this.closeNode()}__addSublanguage(e,t){let n=e.root;t&&(n.scope=`language:${t}`),this.add(n)}toHTML(){return new l(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}};function p(e){return e?typeof e==`string`?e:e.source:null}function m(e){return _(`(?=`,e,`)`)}function h(e){return _(`(?:`,e,`)*`)}function g(e){return _(`(?:`,e,`)?`)}function _(...e){return e.map(e=>p(e)).join(``)}function v(e){let t=e[e.length-1];return typeof t==`object`&&t.constructor===Object?(e.splice(e.length-1,1),t):{}}function y(...e){return`(`+(v(e).capture?``:`?:`)+e.map(e=>p(e)).join(`|`)+`)`}function b(e){return RegExp(e.toString()+`|`).exec(``).length-1}function x(e,t){let n=e&&e.exec(t);return n&&n.index===0}var ee=new RegExp(y(/\[(?:[^\\\]]|\\.)*\]/,/\(\?<(?![=!])[^>]+>/,/\(\?'[^']+'/,/\(\??/,/\\([1-9][0-9]*)/,/\\./));function te(e,{joinWith:t}){let n=0;return e.map(e=>{n+=1;let t=n,r=p(e),i=``;for(;r.length>0;){let e=ee.exec(r);if(!e){i+=r;break}i+=r.substring(0,e.index),r=r.substring(e.index+e[0].length),e[0][0]===`\\`&&e[1]?i+=`\\`+String(Number(e[1])+t):(i+=e[0],(e[0]===`(`||/^\(\?[<']/.test(e[0]))&&n++)}return i}).map(e=>`(${e})`).join(t)}var ne=/\b\B/,S=`[a-zA-Z]\\w*`,re=`[a-zA-Z_]\\w*`,C=`\\b\\d+(\\.\\d+)?`,ie=`(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)`,w=`\\b(0b[01]+)`,T=`!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~`,ae=(e={})=>{let t=/^#![ ]*\//;return e.binary&&(e.begin=_(t,/.*\b/,e.binary,/\b.*/)),a({scope:`meta`,begin:t,end:/$/,relevance:0,"on:begin":(e,t)=>{e.index!==0&&t.ignoreMatch()}},e)},E={begin:`\\\\[\\s\\S]`,relevance:0},oe={scope:`string`,begin:`'`,end:`'`,illegal:`\\n`,contains:[E]},D={scope:`string`,begin:`"`,end:`"`,illegal:`\\n`,contains:[E]},O={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},se=function(e,t,n={}){let r=a({scope:`comment`,begin:e,end:t,contains:[]},n);r.contains.push({scope:`doctag`,begin:`[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)`,end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});let i=y(`I`,`a`,`is`,`so`,`us`,`to`,`at`,`if`,`in`,`it`,`on`,/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return r.contains.push({begin:_(/[ ]+/,`(`,i,/[.]?[:]?([.][ ]|[ ])/,`){3}`)}),r},k=se(`//`,`$`),ce=se(`/\\*`,`\\*/`),A=se(`#`,`$`),le=Object.freeze({__proto__:null,APOS_STRING_MODE:oe,BACKSLASH_ESCAPE:E,BINARY_NUMBER_MODE:{scope:`number`,begin:w,relevance:0},BINARY_NUMBER_RE:w,COMMENT:se,C_BLOCK_COMMENT_MODE:ce,C_LINE_COMMENT_MODE:k,C_NUMBER_MODE:{scope:`number`,begin:ie,relevance:0},C_NUMBER_RE:ie,END_SAME_AS_BEGIN:function(e){return Object.assign(e,{"on:begin":(e,t)=>{t.data._beginMatch=e[1]},"on:end":(e,t)=>{t.data._beginMatch!==e[1]&&t.ignoreMatch()}})},HASH_COMMENT_MODE:A,IDENT_RE:S,MATCH_NOTHING_RE:ne,METHOD_GUARD:{begin:`\\.\\s*[a-zA-Z_]\\w*`,relevance:0},NUMBER_MODE:{scope:`number`,begin:C,relevance:0},NUMBER_RE:C,PHRASAL_WORDS_MODE:O,QUOTE_STRING_MODE:D,REGEXP_MODE:{scope:`regexp`,begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[E,{begin:/\[/,end:/\]/,relevance:0,contains:[E]}]},RE_STARTERS_RE:T,SHEBANG:ae,TITLE_MODE:{scope:`title`,begin:S,relevance:0},UNDERSCORE_IDENT_RE:re,UNDERSCORE_TITLE_MODE:{scope:`title`,begin:re,relevance:0}});function j(e,t){e.input[e.index-1]===`.`&&t.ignoreMatch()}function M(e,t){e.className!==void 0&&(e.scope=e.className,delete e.className)}function N(e,t){t&&e.beginKeywords&&(e.begin=`\\b(`+e.beginKeywords.split(` `).join(`|`)+`)(?!\\.)(?=\\b|\\s)`,e.__beforeBegin=j,e.keywords=e.keywords||e.beginKeywords,delete e.beginKeywords,e.relevance===void 0&&(e.relevance=0))}function ue(e,t){Array.isArray(e.illegal)&&(e.illegal=y(...e.illegal))}function de(e,t){if(e.match){if(e.begin||e.end)throw Error(`begin & end are not supported with match`);e.begin=e.match,delete e.match}}function fe(e,t){e.relevance===void 0&&(e.relevance=1)}var pe=(e,t)=>{if(!e.beforeMatch)return;if(e.starts)throw Error(`beforeMatch cannot be used with starts`);let n=Object.assign({},e);Object.keys(e).forEach(t=>{delete e[t]}),e.keywords=n.keywords,e.begin=_(n.beforeMatch,m(n.begin)),e.starts={relevance:0,contains:[Object.assign(n,{endsParent:!0})]},e.relevance=0,delete n.beforeMatch},me=[`of`,`and`,`for`,`in`,`not`,`or`,`if`,`then`,`parent`,`list`,`value`],he=`keyword`;function ge(e,t,n=he){let r=Object.create(null);return typeof e==`string`?i(n,e.split(` `)):Array.isArray(e)?i(n,e):Object.keys(e).forEach(function(n){Object.assign(r,ge(e[n],t,n))}),r;function i(e,n){t&&(n=n.map(e=>e.toLowerCase())),n.forEach(function(t){let n=t.split(`|`);r[n[0]]=[e,P(n[0],n[1])]})}}function P(e,t){return t?Number(t):+!F(e)}function F(e){return me.includes(e.toLowerCase())}var _e={},ve=e=>{console.error(e)},ye=(e,...t)=>{console.log(`WARN: ${e}`,...t)},I=(e,t)=>{_e[`${e}/${t}`]||(console.log(`Deprecated as of ${e}. ${t}`),_e[`${e}/${t}`]=!0)},be=Error();function L(e,t,{key:n}){let r=0,i=e[n],a={},o={};for(let e=1;e<=t.length;e++)o[e+r]=i[e],a[e+r]=!0,r+=b(t[e-1]);e[n]=o,e[n]._emit=a,e[n]._multi=!0}function xe(e){if(Array.isArray(e.begin)){if(e.skip||e.excludeBegin||e.returnBegin)throw ve(`skip, excludeBegin, returnBegin not compatible with beginScope: {}`),be;if(typeof e.beginScope!=`object`||e.beginScope===null)throw ve(`beginScope must be object`),be;L(e,e.begin,{key:`beginScope`}),e.begin=te(e.begin,{joinWith:``})}}function Se(e){if(Array.isArray(e.end)){if(e.skip||e.excludeEnd||e.returnEnd)throw ve(`skip, excludeEnd, returnEnd not compatible with endScope: {}`),be;if(typeof e.endScope!=`object`||e.endScope===null)throw ve(`endScope must be object`),be;L(e,e.end,{key:`endScope`}),e.end=te(e.end,{joinWith:``})}}function Ce(e){e.scope&&typeof e.scope==`object`&&e.scope!==null&&(e.beginScope=e.scope,delete e.scope)}function we(e){Ce(e),typeof e.beginScope==`string`&&(e.beginScope={_wrap:e.beginScope}),typeof e.endScope==`string`&&(e.endScope={_wrap:e.endScope}),xe(e),Se(e)}function Te(e){function t(t,n){return new RegExp(p(t),`m`+(e.case_insensitive?`i`:``)+(e.unicodeRegex?`u`:``)+(n?`g`:``))}class n{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(e,t){t.position=this.position++,this.matchIndexes[this.matchAt]=t,this.regexes.push([t,e]),this.matchAt+=b(e)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);let e=this.regexes.map(e=>e[1]);this.matcherRe=t(te(e,{joinWith:`|`}),!0),this.lastIndex=0}exec(e){this.matcherRe.lastIndex=this.lastIndex;let t=this.matcherRe.exec(e);if(!t)return null;let n=t.findIndex((e,t)=>t>0&&e!==void 0),r=this.matchIndexes[n];return t.splice(0,n),Object.assign(t,r)}}class r{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(e){if(this.multiRegexes[e])return this.multiRegexes[e];let t=new n;return this.rules.slice(e).forEach(([e,n])=>t.addRule(e,n)),t.compile(),this.multiRegexes[e]=t,t}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(e,t){this.rules.push([e,t]),t.type===`begin`&&this.count++}exec(e){let t=this.getMatcher(this.regexIndex);t.lastIndex=this.lastIndex;let n=t.exec(e);if(this.resumingScanAtSamePosition()&&!(n&&n.index===this.lastIndex)){let t=this.getMatcher(0);t.lastIndex=this.lastIndex+1,n=t.exec(e)}return n&&(this.regexIndex+=n.position+1,this.regexIndex===this.count&&this.considerAll()),n}}function i(e){let t=new r;return e.contains.forEach(e=>t.addRule(e.begin,{rule:e,type:`begin`})),e.terminatorEnd&&t.addRule(e.terminatorEnd,{type:`end`}),e.illegal&&t.addRule(e.illegal,{type:`illegal`}),t}function o(n,r){let a=n;if(n.isCompiled)return a;[M,de,we,pe].forEach(e=>e(n,r)),e.compilerExtensions.forEach(e=>e(n,r)),n.__beforeBegin=null,[N,ue,fe].forEach(e=>e(n,r)),n.isCompiled=!0;let s=null;return typeof n.keywords==`object`&&n.keywords.$pattern&&(n.keywords=Object.assign({},n.keywords),s=n.keywords.$pattern,delete n.keywords.$pattern),s||=/\w+/,n.keywords&&=ge(n.keywords,e.case_insensitive),a.keywordPatternRe=t(s,!0),r&&(n.begin||=/\B|\b/,a.beginRe=t(a.begin),!n.end&&!n.endsWithParent&&(n.end=/\B|\b/),n.end&&(a.endRe=t(a.end)),a.terminatorEnd=p(a.end)||``,n.endsWithParent&&r.terminatorEnd&&(a.terminatorEnd+=(n.end?`|`:``)+r.terminatorEnd)),n.illegal&&(a.illegalRe=t(n.illegal)),n.contains||=[],n.contains=[].concat(...n.contains.map(function(e){return De(e===`self`?n:e)})),n.contains.forEach(function(e){o(e,a)}),n.starts&&o(n.starts,r),a.matcher=i(a),a}if(e.compilerExtensions||=[],e.contains&&e.contains.includes(`self`))throw Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return e.classNameAliases=a(e.classNameAliases||{}),o(e)}function Ee(e){return e?e.endsWithParent||Ee(e.starts):!1}function De(e){return e.variants&&!e.cachedVariants&&(e.cachedVariants=e.variants.map(function(t){return a(e,{variants:null},t)})),e.cachedVariants?e.cachedVariants:Ee(e)?a(e,{starts:e.starts?a(e.starts):null}):Object.isFrozen(e)?a(e):e}var Oe=`11.12.0`,ke=class extends Error{constructor(e,t){super(e),this.name=`HTMLInjectionError`,this.html=t}},Ae=i,je=a,Me=Symbol(`nomatch`),Ne=7,Pe=function(e){let t=Object.create(null),i=Object.create(null),a=[],o=!0,s=`Could not find the language '{}', did you forget to load/include a language module?`,c={disableAutodetect:!0,name:`Plain text`,contains:[]},l={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:`hljs-`,cssSelector:`pre code`,languages:null,__emitter:f};function u(e){return l.noHighlightRe.test(e)}function d(e){let t=e.className+` `;t+=e.parentNode?e.parentNode.className:``;let n=l.languageDetectRe.exec(t);if(n){let t=oe(n[1]);return t||(ye(s.replace(`{}`,n[1])),ye(`Falling back to no-highlight mode for this block.`,e)),t?n[1]:`no-highlight`}return t.split(/\s+/).find(e=>u(e)||oe(e))}function p(e,t,n){let r=``,i=``;typeof t==`object`?(r=e,n=t.ignoreIllegals,i=t.language):(I(`10.7.0`,`highlight(lang, code, ...args) has been deprecated.`),I(`10.7.0`,`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),i=e,r=t),n===void 0&&(n=!0);let a={code:r,language:i};A(`before:highlight`,a);let o=a.result?a.result:v(a.language,a.code,n);return o.code=a.code,A(`after:highlight`,o),o}function v(e,n,i,a){let c=Object.create(null);function u(e,t){return e.keywords[t]}function d(){if(!T.keywords){E.addText(D);return}let e=0;T.keywordPatternRe.lastIndex=0;let t=T.keywordPatternRe.exec(D),n=``;for(;t;){n+=D.substring(e,t.index);let r=C.case_insensitive?t[0].toLowerCase():t[0],i=u(T,r);if(i){let[e,a]=i;if(E.addText(n),n=``,c[r]=(c[r]||0)+1,c[r]<=Ne&&(O+=a),e.startsWith(`_`))n+=t[0];else{let n=C.classNameAliases[e]||e;m(t[0],n)}}else n+=t[0];e=T.keywordPatternRe.lastIndex,t=T.keywordPatternRe.exec(D)}n+=D.substring(e),E.addText(n)}function f(){if(D===``)return;let e=null;if(typeof T.subLanguage==`string`){if(!t[T.subLanguage]){E.addText(D);return}e=v(T.subLanguage,D,!0,ae[T.subLanguage]),ae[T.subLanguage]=e._top}else e=ee(D,T.subLanguage.length?T.subLanguage:null);T.relevance>0&&(O+=e.relevance),E.__addSublanguage(e._emitter,e.language)}function p(){T.subLanguage==null?d():f(),D=``}function m(e,t){e!==``&&(E.startScope(t),E.addText(e),E.endScope())}function h(e,t){let n=1,r=t.length-1;for(;n<=r;){if(!e._emit[n]){n++;continue}let r=C.classNameAliases[e[n]]||e[n],i=t[n];r?m(i,r):(D=i,d(),D=``),n++}}function g(e,t){return e.scope&&typeof e.scope==`string`&&E.openNode(C.classNameAliases[e.scope]||e.scope),e.beginScope&&(e.beginScope._wrap?(m(D,C.classNameAliases[e.beginScope._wrap]||e.beginScope._wrap),D=``):e.beginScope._multi&&(h(e.beginScope,t),D=``)),T=Object.create(e,{parent:{value:T}})}function _(e,t,n){let i=x(e.endRe,n);if(i){if(e[`on:end`]){let n=new r(e);e[`on:end`](t,n),n.isMatchIgnored&&(i=!1)}if(i){for(;e.endsParent&&e.parent;)e=e.parent;return e}}if(e.endsWithParent)return _(e.parent,t,n)}function y(e){return T.matcher.regexIndex===0?(D+=e[0],1):(ce=!0,0)}function b(e){let t=e[0],n=e.rule,i=new r(n),a=[n.__beforeBegin,n[`on:begin`]];for(let n of a)if(n&&(n(e,i),i.isMatchIgnored))return y(t);return n.skip?D+=t:(n.excludeBegin&&(D+=t),p(),!n.returnBegin&&!n.excludeBegin&&(D=t)),g(n,e),n.returnBegin?0:t.length}function te(e){let t=e[0],r=n.substring(e.index),i=_(T,e,r);if(!i)return Me;let a=T;T.endScope&&T.endScope._wrap?(p(),m(t,T.endScope._wrap)):T.endScope&&T.endScope._multi?(p(),h(T.endScope,e)):a.skip?D+=t:(a.returnEnd||a.excludeEnd||(D+=t),p(),a.excludeEnd&&(D=t));do T.scope&&E.closeNode(),!T.skip&&!T.subLanguage&&(O+=T.relevance),T=T.parent;while(T!==i.parent);return i.starts&&g(i.starts,e),a.returnEnd?0:t.length}function ne(){let e=[];for(let t=T;t!==C;t=t.parent)t.scope&&e.unshift(t.scope);e.forEach(e=>E.openNode(e))}let S={};function re(t,r){let a=r&&r[0];if(D+=t,a==null)return p(),0;if(S.type===`begin`&&r.type===`end`&&S.index===r.index&&a===``){if(D+=n.slice(r.index,r.index+1),!o){let t=Error(`0 width match regex (${e})`);throw t.languageName=e,t.badRule=S.rule,t}return 1}if(S=r,r.type===`begin`)return b(r);if(r.type===`illegal`&&!i){let e=Error(`Illegal lexeme "`+a+`" for mode "`+(T.scope||`<unnamed>`)+`"`);throw e.mode=T,e}if(r.type===`end`){let e=te(r);if(e!==Me)return e}if(r.type===`illegal`&&a===``)return r.index===n.length||(D+=`
`),1;if(k>1e5&&k>r.index*3)throw Error(`potential infinite loop, way more iterations than matches`);return D+=a,a.length}let C=oe(e);if(!C)throw ve(s.replace(`{}`,e)),Error(`Unknown language: "`+e+`"`);let ie=Te(C),w=``,T=a||ie,ae={},E=new l.__emitter(l);ne();let D=``,O=0,se=0,k=0,ce=!1;try{if(C.__emitTokens)C.__emitTokens(n,E);else{for(T.matcher.considerAll();;){k++,ce?ce=!1:T.matcher.considerAll(),T.matcher.lastIndex=se;let e=T.matcher.exec(n);if(!e)break;let t=re(n.substring(se,e.index),e);se=e.index+t}re(n.substring(se))}return E.finalize(),w=E.toHTML(),{language:e,value:w,relevance:O,illegal:!1,_emitter:E,_top:T}}catch(t){if(t.message&&t.message.includes(`Illegal`))return{language:e,value:Ae(n),illegal:!0,relevance:0,_illegalBy:{message:t.message,index:se,context:n.slice(se-100,se+100),mode:t.mode,resultSoFar:w},_emitter:E};if(o)return{language:e,value:Ae(n),illegal:!1,relevance:0,errorRaised:t,_emitter:E,_top:T};throw t}}function b(e){let t={value:Ae(e),illegal:!1,relevance:0,_top:c,_emitter:new l.__emitter(l)};return t._emitter.addText(e),t}function ee(e,n){n=n||l.languages||Object.keys(t);let r=b(e),i=n.filter(oe).filter(O).map(t=>v(t,e,!1));i.unshift(r);let[a,o]=i.sort((e,t)=>{if(e.relevance!==t.relevance)return t.relevance-e.relevance;if(e.language&&t.language){if(oe(e.language).supersetOf===t.language)return 1;if(oe(t.language).supersetOf===e.language)return-1}return 0}),s=a;return s.secondBest=o,s}function te(e,t,n){let r=t&&i[t]||n;e.classList.add(`hljs`),e.classList.add(`language-${r}`)}function ne(e){let t=null,n=d(e);if(u(n))return;if(A(`before:highlightElement`,{el:e,language:n}),e.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",e);return}if(e.children.length>0&&(l.ignoreUnescapedHTML||(console.warn(`One of your code blocks includes unescaped HTML. This is a potentially serious security risk.`),console.warn(`https://github.com/highlightjs/highlight.js/wiki/security`),console.warn(`The element with unescaped HTML:`),console.warn(e)),l.throwUnescapedHTML))throw new ke(`One of your code blocks includes unescaped HTML.`,e.innerHTML);t=e;let r=t.textContent,i=n?p(r,{language:n,ignoreIllegals:!0}):ee(r);e.innerHTML=i.value,e.dataset.highlighted=`yes`,te(e,n,i.language),e.result={language:i.language,re:i.relevance,relevance:i.relevance},i.secondBest&&(e.secondBest={language:i.secondBest.language,relevance:i.secondBest.relevance}),A(`after:highlightElement`,{el:e,result:i,text:r})}function S(e){l=je(l,e)}let re=()=>{w(),I(`10.6.0`,`initHighlighting() deprecated.  Use highlightAll() now.`)};function C(){w(),I(`10.6.0`,`initHighlightingOnLoad() deprecated.  Use highlightAll() now.`)}let ie=!1;function w(){function e(){w()}document.readyState===`loading`?(ie||window.addEventListener(`DOMContentLoaded`,e,!1),ie=!0):document.querySelectorAll(l.cssSelector).forEach(ne)}function T(n,r){let i=null;try{i=r(e)}catch(e){if(ve(`Language definition for '{}' could not be registered.`.replace(`{}`,n)),o)ve(e);else throw e;i=c}i.name||(i.name=n),t[n]=i,i.rawDefinition=r.bind(null,e),i.aliases&&D(i.aliases,{languageName:n})}function ae(e){delete t[e];for(let t of Object.keys(i))i[t]===e&&delete i[t]}function E(){return Object.keys(t)}function oe(e){return e=(e||``).toLowerCase(),t[e]||t[i[e]]}function D(e,{languageName:t}){typeof e==`string`&&(e=[e]),e.forEach(e=>{i[e.toLowerCase()]=t})}function O(e){let t=oe(e);return t&&!t.disableAutodetect}function se(e){e[`before:highlightBlock`]&&!e[`before:highlightElement`]&&(e[`before:highlightElement`]=t=>{e[`before:highlightBlock`](Object.assign({block:t.el},t))}),e[`after:highlightBlock`]&&!e[`after:highlightElement`]&&(e[`after:highlightElement`]=t=>{e[`after:highlightBlock`](Object.assign({block:t.el},t))})}function k(e){se(e),a.push(e)}function ce(e){let t=a.indexOf(e);t!==-1&&a.splice(t,1)}function A(e,t){let n=e;a.forEach(function(e){e[n]&&e[n](t)})}function j(e){return I(`10.7.0`,`highlightBlock will be removed entirely in v12.0`),I(`10.7.0`,`Please use highlightElement now.`),ne(e)}Object.assign(e,{highlight:p,highlightAuto:ee,highlightAll:w,highlightElement:ne,highlightBlock:j,configure:S,initHighlighting:re,initHighlightingOnLoad:C,registerLanguage:T,unregisterLanguage:ae,listLanguages:E,getLanguage:oe,registerAliases:D,autoDetection:O,inherit:je,addPlugin:k,removePlugin:ce}),e.debugMode=function(){o=!1},e.safeMode=function(){o=!0},e.versionString=Oe,e.regex={concat:_,lookahead:m,either:y,optional:g,anyNumberOfTimes:h};for(let e in le)typeof le[e]==`object`&&n(le[e]);return Object.assign(e,le),e},R=Pe({});R.newInstance=()=>Pe({}),t.exports=R,R.HighlightJS=R,R.default=R}))()).default,ne=`[A-Za-z$_][0-9A-Za-z$_]*`,S=`as.in.of.if.for.while.finally.var.new.function.do.return.void.else.break.catch.instanceof.with.throw.case.default.try.switch.continue.typeof.delete.let.yield.const.class.debugger.async.await.static.import.from.export.extends.using`.split(`.`),re=[`true`,`false`,`null`,`undefined`,`NaN`,`Infinity`],C=`Object.Function.Boolean.Symbol.Math.Date.Number.BigInt.String.RegExp.Array.Float32Array.Float64Array.Int8Array.Uint8Array.Uint8ClampedArray.Int16Array.Int32Array.Uint16Array.Uint32Array.BigInt64Array.BigUint64Array.Set.Map.WeakSet.WeakMap.ArrayBuffer.SharedArrayBuffer.Atomics.DataView.JSON.Promise.Generator.GeneratorFunction.AsyncFunction.Reflect.Proxy.Intl.WebAssembly`.split(`.`),ie=[`Error`,`EvalError`,`InternalError`,`RangeError`,`ReferenceError`,`SyntaxError`,`TypeError`,`URIError`],w=[`setInterval`,`setTimeout`,`clearInterval`,`clearTimeout`,`require`,`exports`,`eval`,`isFinite`,`isNaN`,`parseFloat`,`parseInt`,`decodeURI`,`decodeURIComponent`,`encodeURI`,`encodeURIComponent`,`escape`,`unescape`],T=[`arguments`,`this`,`super`,`console`,`window`,`document`,`localStorage`,`sessionStorage`,`module`,`self`,`global`],ae=[].concat(w,C,ie);function E(e){let t=e.regex,n=(e,{after:t})=>{let n=`</`+e[0].slice(1);return e.input.indexOf(n,t)!==-1},r=ne,i={begin:`<>`,end:`</>`},a=/<[A-Za-z0-9\\._:-]+\s*\/>/,o={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(e,t)=>{let r=e[0].length+e.index,i=e.input[r];if(i===`<`||i===`,`){t.ignoreMatch();return}i===`>`&&(n(e,{after:r})||t.ignoreMatch());let a,o=e.input.substring(r);((a=o.match(/^\s*=/))||(a=o.match(/^\s+extends\s+/))&&a.index===0)&&t.ignoreMatch()}},s={$pattern:ne,keyword:S,literal:re,built_in:ae,"variable.language":T},c=`[0-9](_?[0-9])*`,l=`\\.(${c})`,u=`0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*`,d={className:`number`,variants:[{begin:`(\\b(${u})((${l})|\\.)?|(${l}))[eE][+-]?(${c})\\b`},{begin:`\\b(${u})\\b((${l})\\b|\\.)?|(${l})\\b`},{begin:`\\b(0|[1-9](_?[0-9])*)n\\b`},{begin:`\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b`},{begin:`\\b0[bB][0-1](_?[0-1])*n?\\b`},{begin:`\\b0[oO][0-7](_?[0-7])*n?\\b`},{begin:`\\b0[0-7]+n?\\b`}],relevance:0},f={className:`subst`,begin:`\\$\\{`,end:`\\}`,keywords:s,contains:[]},p={begin:".?html`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`xml`}},m={begin:".?css`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`css`}},h={begin:".?gql`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`graphql`}},g={className:`string`,begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,f]},_={className:`comment`,variants:[e.COMMENT(/\/\*\*(?!\/)/,`\\*/`,{relevance:0,contains:[{begin:`(?=@[A-Za-z]+)`,relevance:0,contains:[{className:`doctag`,begin:`@[A-Za-z]+`},{className:`type`,begin:`\\{`,end:`\\}`,excludeEnd:!0,excludeBegin:!0,relevance:0},{className:`variable`,begin:r+`(?=\\s*(-)|$)`,endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},v=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,{match:/\$\d+/},d];f.contains=v.concat({begin:/\{/,end:/\}/,keywords:s,contains:[`self`].concat(v)});let y=[].concat(_,f.contains),b=y.concat([{begin:/(\s*)\(/,end:/\)/,keywords:s,contains:[`self`].concat(y)}]),x={className:`params`,begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b},ee={variants:[{match:[/class/,/\s+/,r,/\s+/,/extends/,/\s+/,t.concat(r,`(`,t.concat(/\./,r),`)*`)],scope:{1:`keyword`,3:`title.class`,5:`keyword`,7:`title.class.inherited`}},{match:[/class/,/\s+/,r],scope:{1:`keyword`,3:`title.class`}}]},te={relevance:0,match:t.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:`title.class`,keywords:{_:[...C,...ie]}},E={label:`use_strict`,className:`meta`,relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},oe={variants:[{match:[/function/,/\s+/,r,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:`keyword`,3:`title.function`},label:`func.def`,contains:[x],illegal:/%/},D={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:`variable.constant`};function O(e){return t.concat(`(?!`,e.join(`|`),`)`)}let se={match:t.concat(/\b/,O([...w,`super`,`import`,`await`].map(e=>`${e}\\s*\\(`)),r,t.lookahead(/\s*\(/)),className:`title.function`,relevance:0},k={begin:t.concat(/\./,t.lookahead(t.concat(r,/(?![0-9A-Za-z$_(])/))),end:r,excludeBegin:!0,keywords:`prototype`,className:`property`,relevance:0},ce={match:[/get|set/,/\s+/,r,/(?=\()/],className:{1:`keyword`,3:`title.function`},contains:[{begin:/\(\)/},x]},A=`(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|`+e.UNDERSCORE_IDENT_RE+`)\\s*=>`,le={match:[/const|var|let/,/\s+/,r,/\s*/,/=\s*/,/(async\s*)?/,t.lookahead(A)],keywords:`async`,className:{1:`keyword`,3:`title.function`},contains:[x]};return{name:`JavaScript`,aliases:[`js`,`jsx`,`mjs`,`cjs`],keywords:s,exports:{PARAMS_CONTAINS:b,CLASS_REFERENCE:te},illegal:/#(?![$_A-Za-z])/,contains:[e.SHEBANG({label:`shebang`,binary:`node`,relevance:5}),E,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,_,{match:/\$\d+/},d,te,{scope:`attr`,match:r+t.lookahead(`:`),relevance:0},le,{begin:`(`+e.RE_STARTERS_RE+`|\\b(case|return|throw)\\b)\\s*`,keywords:`return throw case`,relevance:0,contains:[_,e.REGEXP_MODE,{className:`function`,begin:A,returnBegin:!0,end:`\\s*=>`,contains:[{className:`params`,variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:i.begin,end:i.end},{match:a},{begin:o.begin,"on:begin":o.isTrulyOpeningTag,end:o.end}],subLanguage:`xml`,contains:[{begin:o.begin,end:o.end,skip:!0,contains:[`self`]}]}]},oe,{beginKeywords:`while if switch catch for`},{begin:`\\b(?!function)`+e.UNDERSCORE_IDENT_RE+`\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{`,returnBegin:!0,label:`func.def`,contains:[x,e.inherit(e.TITLE_MODE,{begin:r,className:`title.function`})]},{match:/\.\.\./,relevance:0},k,{match:`\\$`+r,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:`title.function`},contains:[x]},se,D,ee,ce,{match:/\$[(.]/}]}}var oe=`[A-Za-z$_][0-9A-Za-z$_]*`,D=`as.in.of.if.for.while.finally.var.new.function.do.return.void.else.break.catch.instanceof.with.throw.case.default.try.switch.continue.typeof.delete.let.yield.const.class.debugger.async.await.static.import.from.export.extends.using`.split(`.`),O=[`true`,`false`,`null`,`undefined`,`NaN`,`Infinity`],se=`Object.Function.Boolean.Symbol.Math.Date.Number.BigInt.String.RegExp.Array.Float32Array.Float64Array.Int8Array.Uint8Array.Uint8ClampedArray.Int16Array.Int32Array.Uint16Array.Uint32Array.BigInt64Array.BigUint64Array.Set.Map.WeakSet.WeakMap.ArrayBuffer.SharedArrayBuffer.Atomics.DataView.JSON.Promise.Generator.GeneratorFunction.AsyncFunction.Reflect.Proxy.Intl.WebAssembly`.split(`.`),k=[`Error`,`EvalError`,`InternalError`,`RangeError`,`ReferenceError`,`SyntaxError`,`TypeError`,`URIError`],ce=[`setInterval`,`setTimeout`,`clearInterval`,`clearTimeout`,`require`,`exports`,`eval`,`isFinite`,`isNaN`,`parseFloat`,`parseInt`,`decodeURI`,`decodeURIComponent`,`encodeURI`,`encodeURIComponent`,`escape`,`unescape`],A=[`arguments`,`this`,`super`,`console`,`window`,`document`,`localStorage`,`sessionStorage`,`module`,`self`,`global`],le=[].concat(ce,se,k);function j(e){let t=e.regex,n=(e,{after:t})=>{let n=`</`+e[0].slice(1);return e.input.indexOf(n,t)!==-1},r=oe,i={begin:`<>`,end:`</>`},a=/<[A-Za-z0-9\\._:-]+\s*\/>/,o={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(e,t)=>{let r=e[0].length+e.index,i=e.input[r];if(i===`<`||i===`,`){t.ignoreMatch();return}i===`>`&&(n(e,{after:r})||t.ignoreMatch());let a,o=e.input.substring(r);((a=o.match(/^\s*=/))||(a=o.match(/^\s+extends\s+/))&&a.index===0)&&t.ignoreMatch()}},s={$pattern:oe,keyword:D,literal:O,built_in:le,"variable.language":A},c=`[0-9](_?[0-9])*`,l=`\\.(${c})`,u=`0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*`,d={className:`number`,variants:[{begin:`(\\b(${u})((${l})|\\.)?|(${l}))[eE][+-]?(${c})\\b`},{begin:`\\b(${u})\\b((${l})\\b|\\.)?|(${l})\\b`},{begin:`\\b(0|[1-9](_?[0-9])*)n\\b`},{begin:`\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b`},{begin:`\\b0[bB][0-1](_?[0-1])*n?\\b`},{begin:`\\b0[oO][0-7](_?[0-7])*n?\\b`},{begin:`\\b0[0-7]+n?\\b`}],relevance:0},f={className:`subst`,begin:`\\$\\{`,end:`\\}`,keywords:s,contains:[]},p={begin:".?html`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`xml`}},m={begin:".?css`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`css`}},h={begin:".?gql`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`graphql`}},g={className:`string`,begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,f]},_={className:`comment`,variants:[e.COMMENT(/\/\*\*(?!\/)/,`\\*/`,{relevance:0,contains:[{begin:`(?=@[A-Za-z]+)`,relevance:0,contains:[{className:`doctag`,begin:`@[A-Za-z]+`},{className:`type`,begin:`\\{`,end:`\\}`,excludeEnd:!0,excludeBegin:!0,relevance:0},{className:`variable`,begin:r+`(?=\\s*(-)|$)`,endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},v=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,{match:/\$\d+/},d];f.contains=v.concat({begin:/\{/,end:/\}/,keywords:s,contains:[`self`].concat(v)});let y=[].concat(_,f.contains),b=y.concat([{begin:/(\s*)\(/,end:/\)/,keywords:s,contains:[`self`].concat(y)}]),x={className:`params`,begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b},ee={variants:[{match:[/class/,/\s+/,r,/\s+/,/extends/,/\s+/,t.concat(r,`(`,t.concat(/\./,r),`)*`)],scope:{1:`keyword`,3:`title.class`,5:`keyword`,7:`title.class.inherited`}},{match:[/class/,/\s+/,r],scope:{1:`keyword`,3:`title.class`}}]},te={relevance:0,match:t.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:`title.class`,keywords:{_:[...se,...k]}},ne={label:`use_strict`,className:`meta`,relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},S={variants:[{match:[/function/,/\s+/,r,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:`keyword`,3:`title.function`},label:`func.def`,contains:[x],illegal:/%/},re={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:`variable.constant`};function C(e){return t.concat(`(?!`,e.join(`|`),`)`)}let ie={match:t.concat(/\b/,C([...ce,`super`,`import`,`await`].map(e=>`${e}\\s*\\(`)),r,t.lookahead(/\s*\(/)),className:`title.function`,relevance:0},w={begin:t.concat(/\./,t.lookahead(t.concat(r,/(?![0-9A-Za-z$_(])/))),end:r,excludeBegin:!0,keywords:`prototype`,className:`property`,relevance:0},T={match:[/get|set/,/\s+/,r,/(?=\()/],className:{1:`keyword`,3:`title.function`},contains:[{begin:/\(\)/},x]},ae=`(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|`+e.UNDERSCORE_IDENT_RE+`)\\s*=>`,E={match:[/const|var|let/,/\s+/,r,/\s*/,/=\s*/,/(async\s*)?/,t.lookahead(ae)],keywords:`async`,className:{1:`keyword`,3:`title.function`},contains:[x]};return{name:`JavaScript`,aliases:[`js`,`jsx`,`mjs`,`cjs`],keywords:s,exports:{PARAMS_CONTAINS:b,CLASS_REFERENCE:te},illegal:/#(?![$_A-Za-z])/,contains:[e.SHEBANG({label:`shebang`,binary:`node`,relevance:5}),ne,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,_,{match:/\$\d+/},d,te,{scope:`attr`,match:r+t.lookahead(`:`),relevance:0},E,{begin:`(`+e.RE_STARTERS_RE+`|\\b(case|return|throw)\\b)\\s*`,keywords:`return throw case`,relevance:0,contains:[_,e.REGEXP_MODE,{className:`function`,begin:ae,returnBegin:!0,end:`\\s*=>`,contains:[{className:`params`,variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:i.begin,end:i.end},{match:a},{begin:o.begin,"on:begin":o.isTrulyOpeningTag,end:o.end}],subLanguage:`xml`,contains:[{begin:o.begin,end:o.end,skip:!0,contains:[`self`]}]}]},S,{beginKeywords:`while if switch catch for`},{begin:`\\b(?!function)`+e.UNDERSCORE_IDENT_RE+`\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{`,returnBegin:!0,label:`func.def`,contains:[x,e.inherit(e.TITLE_MODE,{begin:r,className:`title.function`})]},{match:/\.\.\./,relevance:0},w,{match:`\\$`+r,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:`title.function`},contains:[x]},ie,re,ee,T,{match:/\$[(.]/}]}}function M(e){let t=e.regex,n=j(e),r=oe,i=[`any`,`void`,`number`,`boolean`,`string`,`object`,`never`,`symbol`,`bigint`,`unknown`],a={begin:[/namespace/,/\s+/,e.IDENT_RE],beginScope:{1:`keyword`,3:`title.class`}},o={beginKeywords:`interface`,end:/\{/,excludeEnd:!0,keywords:{keyword:`interface extends`,built_in:i},contains:[n.exports.CLASS_REFERENCE]},s={className:`meta`,relevance:10,begin:/^\s*['"]use strict['"]/},c={$pattern:oe,keyword:D.concat([`type`,`interface`,`public`,`private`,`protected`,`implements`,`declare`,`abstract`,`readonly`,`enum`,`override`,`satisfies`]),literal:O,built_in:le.concat(i),"variable.language":A},l={className:`meta`,begin:`@`+r},u=(e,t,n)=>{let r=e.contains.findIndex(e=>e.label===t);if(r===-1)throw Error(`can not find mode to replace`);e.contains.splice(r,1,n)};Object.assign(n.keywords,c),n.exports.PARAMS_CONTAINS.push(l);let d=n.contains.find(e=>e.scope===`attr`),f=Object.assign({},d,{match:t.concat(r,t.lookahead(/\s*\?:/))});n.exports.PARAMS_CONTAINS.push([n.exports.CLASS_REFERENCE,d,f]),n.contains=n.contains.concat([l,a,o,f]),u(n,`shebang`,e.SHEBANG()),u(n,`use_strict`,s);let p=n.contains.find(e=>e.label===`func.def`);return p.relevance=0,Object.assign(n,{name:`TypeScript`,aliases:[`ts`,`tsx`,`mts`,`cts`]}),n}function N(e){let t=e.regex,n=/[\p{XID_Start}_]\p{XID_Continue}*/u,r=`and.as.assert.async.await.break.case.class.continue.def.del.elif.else.except.finally.for.from.global.if.import.in.is.lambda.lazy.match.nonlocal|10.not.or.pass.raise.return.try.while.with.yield`.split(`.`),i={$pattern:/[A-Za-z]\w+|__\w+__/,keyword:r,built_in:`__import__.abs.aiter.all.anext.any.ascii.bin.bool.breakpoint.bytearray.bytes.callable.chr.classmethod.compile.complex.delattr.dict.dir.divmod.enumerate.eval.exec.filter.float.format.frozendict.frozenset.getattr.globals.hasattr.hash.help.hex.id.input.int.isinstance.issubclass.iter.len.list.locals.map.max.memoryview.min.next.object.oct.open.ord.pow.print.property.range.repr.reversed.round.sentinel.set.setattr.slice.sorted.staticmethod.str.sum.super.tuple.type.vars.zip`.split(`.`),literal:[`__debug__`,`Ellipsis`,`False`,`None`,`NotImplemented`,`True`],type:[`Any`,`Callable`,`Coroutine`,`Dict`,`List`,`Literal`,`Generic`,`Optional`,`Sequence`,`Set`,`Tuple`,`Type`,`Union`]},a={className:`meta`,begin:/^(>>>|\.\.\.) /},o={className:`subst`,begin:/\{/,end:/\}/,keywords:i,illegal:/#/},s={begin:/\{\{/,relevance:0},c={className:`string`,contains:[e.BACKSLASH_ESCAPE],variants:[{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,end:/'''/,contains:[e.BACKSLASH_ESCAPE,a],relevance:10},{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?"""/,end:/"""/,contains:[e.BACKSLASH_ESCAPE,a],relevance:10},{begin:/([fFtT][rR]|[rR][fFtT]|[fFtT])'''/,end:/'''/,contains:[e.BACKSLASH_ESCAPE,a,s,o]},{begin:/([fFtT][rR]|[rR][fFtT]|[fFtT])"""/,end:/"""/,contains:[e.BACKSLASH_ESCAPE,a,s,o]},{begin:/([uU]|[rR])'/,end:/'/,relevance:10},{begin:/([uU]|[rR])"/,end:/"/,relevance:10},{begin:/([bB]|[bB][rR]|[rR][bB])'/,end:/'/},{begin:/([bB]|[bB][rR]|[rR][bB])"/,end:/"/},{begin:/([fFtT][rR]|[rR][fFtT]|[fFtT])'/,end:/'/,contains:[e.BACKSLASH_ESCAPE,s,o]},{begin:/([fFtT][rR]|[rR][fFtT]|[fFtT])"/,end:/"/,contains:[e.BACKSLASH_ESCAPE,s,o]},e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},l=`[0-9](_?[0-9])*`,u=`(\\b(${l}))?\\.(${l})|\\b(${l})\\.`,d=`\\b|${r.join(`|`)}`,f={className:`number`,relevance:0,variants:[{begin:`(\\b(${l})|(${u}))[eE][+-]?(${l})[jJ]?(?=${d})`},{begin:`(${u})[jJ]?`},{begin:`\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${d})`},{begin:`\\b0[bB](_?[01])+[lL]?(?=${d})`},{begin:`\\b0[oO](_?[0-7])+[lL]?(?=${d})`},{begin:`\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${d})`},{begin:`\\b(${l})[jJ](?=${d})`}]},p={className:`comment`,begin:t.lookahead(/# type:/),end:/$/,keywords:i,contains:[{begin:/# type:/},{begin:/#/,end:/\b\B/,endsWithParent:!0}]},m={className:`params`,variants:[{className:``,begin:/\(\s*\)/,skip:!0},{begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:i,contains:[`self`,a,f,c,e.HASH_COMMENT_MODE]}]};return o.contains=[c,f,a],{name:`Python`,aliases:[`py`,`gyp`,`ipython`],unicodeRegex:!0,keywords:i,illegal:/(<\/|\?)|=>/,contains:[a,f,{scope:`variable.language`,match:/\bself\b/},{beginKeywords:`if`,relevance:0},{match:/\bor\b/,scope:`keyword`},c,p,e.HASH_COMMENT_MODE,{match:[/\bdef/,/\s+/,n],scope:{1:`keyword`,3:`title.function`},contains:[m]},{variants:[{match:[/\bclass/,/\s+/,n,/\s*/,/\(\s*/,n,/\s*\)/]},{match:[/\bclass/,/\s+/,n]}],scope:{1:`keyword`,3:`title.class`,6:`title.class.inherited`}},{className:`meta`,begin:/^[\t ]*@/,end:/(?=#)|$/,contains:[f,m,c]}]}}var ue=`[0-9](_*[0-9])*`,de=`\\.(${ue})`,fe=`[0-9a-fA-F](_*[0-9a-fA-F])*`,pe={className:`number`,variants:[{begin:`(\\b(${ue})((${de})|\\.)?|(${de}))[eE][+-]?(${ue})[fFdD]?\\b`},{begin:`\\b(${ue})((${de})[fFdD]?\\b|\\.([fFdD]\\b)?)`},{begin:`(${de})[fFdD]?\\b`},{begin:`\\b(${ue})[fFdD]\\b`},{begin:`\\b0[xX]((${fe})\\.?|(${fe})?\\.(${fe}))[pP][+-]?(${ue})[fFdD]?\\b`},{begin:`\\b(0|[1-9](_*[0-9])*)[lL]?\\b`},{begin:`\\b0[xX](${fe})[lL]?\\b`},{begin:`\\b0(_*[0-7])*[lL]?\\b`},{begin:`\\b0[bB][01](_*[01])*[lL]?\\b`}],relevance:0};function me(e,t,n){return n===-1?``:e.replace(t,r=>me(e,t,n-1))}function he(e){let t=e.regex,n=`[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*`,r=`(?:(?:\\s*\\[\\s*])+)?`,i=`(?:\\?(?:\\s+(?:extends|super)\\s+[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*<@@@>(?:(?:\\s*\\[\\s*])+)?)?|[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*<@@@>(?:(?:\\s*\\[\\s*])+)?)`,a=me(`(?:\\s*<\\s*`+i+`(?:\\s*,\\s*`+i+`)*\\s*>)?`,/<@@@>/g,2),o={keyword:`synchronized.abstract.private.var.static.if.const .for.while.strictfp.finally.protected.import.native.final.void.enum.else.break.transient.catch.instanceof.volatile.case.assert.package.default.public.try.switch.continue.throws.protected.public.private.module.requires.exports.do.sealed.yield.permits.goto.when`.split(`.`),literal:[`false`,`true`,`null`],type:[`char`,`boolean`,`long`,`float`,`int`,`byte`,`short`,`double`],built_in:[`super`,`this`]},s={className:`meta`,begin:`@`+n,contains:[{begin:/\(/,end:/\)/,contains:[`self`]}]},c={className:`params`,begin:/\(/,end:/\)/,keywords:o,relevance:0,contains:[e.C_BLOCK_COMMENT_MODE],endsParent:!0};return{name:`Java`,aliases:[`jsp`],keywords:o,illegal:/<\/|#/,contains:[e.COMMENT(`/\\*\\*`,`\\*/`,{relevance:0,contains:[{begin:/\w+@/,relevance:0},{className:`doctag`,begin:`@[A-Za-z]+`}]}),{begin:/import java\.[a-z]+\./,keywords:`import`,relevance:2},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,{begin:/"""/,end:/"""/,className:`string`,contains:[e.BACKSLASH_ESCAPE]},e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,{match:[/\b(?:class|interface|enum|extends|implements|new)/,/\s+/,n],className:{1:`keyword`,3:`title.class`}},{match:/non-sealed/,scope:`keyword`},{beginKeywords:`new throw return else yield assert`,relevance:0},{begin:[n,t.concat(a,r,/\s+/),n,r,/\s*/,/=(?!=)/],className:{1:`type`,3:`variable`,6:`operator`}},{begin:[/record/,/\s+/,n],className:{1:`keyword`,3:`title.class`},contains:[c,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{begin:[n,t.concat(a,r,/\s+/),n,/\s*(?=\()/],className:{1:`type`,3:`title.function`},keywords:o,contains:[{className:`params`,begin:/\(/,end:/\)/,keywords:o,relevance:0,contains:[s,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,pe,e.C_BLOCK_COMMENT_MODE]},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},pe,s]}}function ge(e){let t=e.regex,n=/(r#)?/,r=t.concat(n,e.UNDERSCORE_IDENT_RE),i=t.concat(n,e.IDENT_RE),a={scope:`title.function.invoke`,relevance:0,begin:t.concat(/\b/,/(?!(?:let|for|while|if|else|match)\b)/,i,t.lookahead(/\s*\(/))},o=`([ui](8|16|32|64|128|size)|f(16|32|64|128))?`,s=`abstract.as.async.await.become.box.break.const.continue.crate.do.dyn.else.enum.extern.false.final.fn.for.if.impl.in.let.loop.macro.match.mod.move.mut.override.priv.pub.raw.ref.return.self.Self.static.struct.super.trait.true.try.type.typeof.union.unsafe.unsized.use.virtual.where.while.yield`.split(`.`),c=[`true`,`false`,`Some`,`None`,`Ok`,`Err`],l=`drop .Copy.Send.Sized.Sync.Drop.Fn.FnMut.FnOnce.ToOwned.Clone.Debug.PartialEq.PartialOrd.Eq.Ord.AsRef.AsMut.Into.From.Default.Iterator.Extend.IntoIterator.DoubleEndedIterator.ExactSizeIterator.SliceConcatExt.ToString.assert!.assert_eq!.bitflags!.bytes!.cfg!.col!.concat!.concat_idents!.debug_assert!.debug_assert_eq!.env!.eprintln!.panic!.file!.format!.format_args!.include_bytes!.include_str!.line!.local_data_key!.module_path!.option_env!.print!.println!.select!.stringify!.try!.unimplemented!.unreachable!.vec!.write!.writeln!.macro_rules!.assert_ne!.debug_assert_ne!`.split(`.`),u=[`i8`,`i16`,`i32`,`i64`,`i128`,`isize`,`u8`,`u16`,`u32`,`u64`,`u128`,`usize`,`f16`,`f32`,`f64`,`f128`,`str`,`char`,`bool`,`Box`,`Option`,`Result`,`String`,`Vec`];return{name:`Rust`,aliases:[`rs`],keywords:{$pattern:e.IDENT_RE+`!?`,type:u,keyword:s,literal:c,built_in:l},illegal:`</`,contains:[e.C_LINE_COMMENT_MODE,e.COMMENT(`/\\*`,`\\*/`,{contains:[`self`]}),e.inherit(e.QUOTE_STRING_MODE,{begin:/b?"/,illegal:null}),{scope:`symbol`,begin:/'[a-zA-Z_][a-zA-Z0-9_]*(?!')/},{scope:`string`,variants:[{begin:/b?r(#*)"(.|\n)*?"\1(?!#)/},{begin:/b?'/,end:/'/,contains:[{scope:`char.escape`,match:/\\('|"|\\|\w|x\w{2}|u\w{4}|U\w{8})/}]}]},{scope:`number`,variants:[{begin:`\\b0b([01_]+)`+o},{begin:`\\b0o([0-7_]+)`+o},{begin:`\\b0x([A-Fa-f0-9_]+)`+o},{begin:`\\b(\\d[\\d_]*(\\.[0-9_]+)?([eE][+-]?[0-9_]+)?)`+o}],relevance:0},{begin:[/\bsafe/,/\s+/,/extern/],scope:{1:`keyword`,3:`keyword`}},{begin:[/fn/,/\s+/,r],scope:{1:`keyword`,3:`title.function`}},{scope:`meta`,begin:`#!?\\[`,end:`\\]`,contains:[{scope:`string`,begin:/"/,end:/"/,contains:[e.BACKSLASH_ESCAPE]}]},{begin:[/let/,/\s+/,/(?:mut\s+)?/,r],scope:{1:`keyword`,3:`keyword`,4:`variable`}},{begin:[/for/,/\s+/,r,/\s+/,/in/],scope:{1:`keyword`,3:`variable`,5:`keyword`}},{begin:[/type/,/\s+/,r],scope:{1:`keyword`,3:`title.class`}},{begin:[/(?:trait|enum|struct|union|impl|for)/,/\s+/,r],scope:{1:`keyword`,3:`title.class`}},{begin:e.IDENT_RE+`::`,keywords:{keyword:`Self`,built_in:l,type:u}},{scope:`punctuation`,begin:`->`},a]}}function P(e){let t=[`bool`,`byte`,`char`,`decimal`,`delegate`,`double`,`dynamic`,`enum`,`float`,`int`,`long`,`nint`,`nuint`,`object`,`sbyte`,`short`,`string`,`ulong`,`uint`,`ushort`],n=[`public`,`private`,`protected`,`static`,`internal`,`protected`,`abstract`,`async`,`extern`,`override`,`unsafe`,`virtual`,`new`,`sealed`,`partial`],r={keyword:`abstract.as.base.break.case.catch.class.const.continue.do.else.event.explicit.extern.finally.fixed.for.foreach.goto.if.implicit.in.interface.internal.is.lock.namespace.new.operator.out.override.params.private.protected.public.readonly.record.ref.return.scoped.sealed.sizeof.stackalloc.static.struct.switch.this.throw.try.typeof.unchecked.unsafe.using.virtual.void.volatile.while`.split(`.`).concat(`add.alias.and.ascending.args.async.await.by.descending.dynamic.equals.file.from.get.global.group.init.into.join.let.nameof.not.notnull.on.or.orderby.partial.record.remove.required.scoped.select.set.unmanaged.value|0.var.when.where.with.yield`.split(`.`)),built_in:t,literal:[`default`,`false`,`null`,`true`]},i=e.inherit(e.TITLE_MODE,{begin:`[a-zA-Z](\\.?\\w)*`}),a=`([uU][lL]?|[lL][uU]?)?`,o={className:`number`,variants:[{begin:`\\b0[bB]_*[01](_*[01])*`+a},{begin:`(-?)\\b0[xX]_*[a-fA-F0-9](_*[a-fA-F0-9])*`+a},{begin:`(-?)(\\b\\d(_*\\d)*(\\.(\\d(_*\\d)*)?)?|\\.\\d(_*\\d)*)([eE][-+]?\\d(_*\\d)*)?([fFdDmM]|[uU][lL]?|[lL][uU]?)?`}],relevance:0},s={className:`string`,begin:/"""("*)(?!")(.|\n)*?"""\1/,relevance:1},c={className:`string`,begin:`@"`,end:`"`,contains:[{begin:`""`}]},l=e.inherit(c,{illegal:/\n/}),u={className:`subst`,begin:/\{/,end:/\}/,keywords:r},d=e.inherit(u,{illegal:/\n/}),f={className:`string`,begin:/\$"/,end:`"`,illegal:/\n/,contains:[{begin:/\{\{/},{begin:/\}\}/},e.BACKSLASH_ESCAPE,d]},p={className:`string`,begin:/\$@"/,end:`"`,contains:[{begin:/\{\{/},{begin:/\}\}/},{begin:`""`},u]},m=e.inherit(p,{illegal:/\n/,contains:[{begin:/\{\{/},{begin:/\}\}/},{begin:`""`},d]});u.contains=[p,f,c,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,o,e.C_BLOCK_COMMENT_MODE],d.contains=[m,f,l,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,o,e.inherit(e.C_BLOCK_COMMENT_MODE,{illegal:/\n/})];let h={variants:[s,p,f,c,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},g={begin:`<`,end:`>`,contains:[{beginKeywords:`in out`},i]},_=e.IDENT_RE+`(<`+e.IDENT_RE+`(\\s*,\\s*`+e.IDENT_RE+`)*>)?(\\[\\])?`,v={begin:`@`+e.IDENT_RE,relevance:0};return{name:`C#`,aliases:[`cs`,`c#`],keywords:r,illegal:/::/,contains:[e.COMMENT(`///`,`$`,{returnBegin:!0,contains:[{className:`doctag`,variants:[{begin:`///`,relevance:0},{begin:`<!--|-->`},{begin:`</?`,end:`>`}]}]}),e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,{className:`meta`,begin:`#`,end:`$`,keywords:{keyword:`if else elif endif define undef warning error line region endregion pragma checksum`}},h,o,{beginKeywords:`class interface`,relevance:0,end:/[{;=]/,illegal:/[^\s:,]/,contains:[{beginKeywords:`where class`},i,g,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{beginKeywords:`namespace`,relevance:0,end:/[{;=]/,illegal:/[^\s:]/,contains:[i,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{beginKeywords:`record`,relevance:0,end:/[{;=]/,illegal:/[^\s:]/,contains:[i,g,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{className:`meta`,begin:`^\\s*\\[(?=[\\w])`,excludeBegin:!0,end:`\\]`,excludeEnd:!0,contains:[{className:`string`,begin:/"/,end:/"/}]},{beginKeywords:`new return throw await else`,relevance:0},{className:`function`,begin:`(`+_+`\\s+)+`+e.IDENT_RE+`\\s*(<[^=]+>\\s*)?\\(`,returnBegin:!0,end:/\s*[{;=]/,excludeEnd:!0,keywords:r,contains:[{beginKeywords:n.join(` `),relevance:0},{begin:e.IDENT_RE+`\\s*(<[^=]+>\\s*)?\\(`,returnBegin:!0,contains:[e.TITLE_MODE,g],relevance:0},{match:/\(\)/},{className:`params`,begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:r,relevance:0,contains:[h,o,e.C_BLOCK_COMMENT_MODE]},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},v]}}function F(e){let t=e.regex,n=e.COMMENT(`--`,`$`),r={scope:`string`,variants:[{begin:/'/,end:/'/,contains:[{match:/''/}]}]},i={begin:/"/,end:/"/,contains:[{match:/""/}]},a=[`true`,`false`,`unknown`],o=[`double precision`,`large object`,`with timezone`,`without timezone`],s=`bigint.binary.blob.boolean.char.character.clob.date.dec.decfloat.decimal.float.int.integer.interval.nchar.nclob.national.numeric.real.row.smallint.time.timestamp.varchar.varying.varbinary`.split(`.`),c=[`add`,`asc`,`collation`,`desc`,`final`,`first`,`last`,`view`],l=`abs.acos.all.allocate.alter.and.any.are.array.array_agg.array_max_cardinality.as.asensitive.asin.asymmetric.at.atan.atomic.authorization.avg.begin.begin_frame.begin_partition.between.bigint.binary.blob.boolean.both.by.call.called.cardinality.cascaded.case.cast.ceil.ceiling.char.char_length.character.character_length.check.classifier.clob.close.coalesce.collate.collect.column.commit.condition.connect.constraint.contains.convert.copy.corr.corresponding.cos.cosh.count.covar_pop.covar_samp.create.cross.cube.cume_dist.current.current_catalog.current_date.current_default_transform_group.current_path.current_role.current_row.current_schema.current_time.current_timestamp.current_path.current_role.current_transform_group_for_type.current_user.cursor.cycle.date.day.deallocate.dec.decimal.decfloat.declare.default.define.delete.dense_rank.deref.describe.deterministic.disconnect.distinct.double.drop.dynamic.each.element.else.empty.end.end_frame.end_partition.end-exec.equals.escape.every.except.exec.execute.exists.exp.external.extract.false.fetch.filter.first_value.float.floor.for.foreign.frame_row.free.from.full.function.fusion.get.global.grant.group.grouping.groups.having.hold.hour.identity.in.indicator.initial.inner.inout.insensitive.insert.int.integer.intersect.intersection.interval.into.is.join.json_array.json_arrayagg.json_exists.json_object.json_objectagg.json_query.json_table.json_table_primitive.json_value.lag.language.large.last_value.lateral.lead.leading.left.like.like_regex.listagg.ln.local.localtime.localtimestamp.log.log10.lower.match.match_number.match_recognize.matches.max.member.merge.method.min.minute.mod.modifies.module.month.multiset.national.natural.nchar.nclob.new.no.none.normalize.not.nth_value.ntile.null.nullif.numeric.octet_length.occurrences_regex.of.offset.old.omit.on.one.only.open.or.order.out.outer.over.overlaps.overlay.parameter.partition.pattern.per.percent.percent_rank.percentile_cont.percentile_disc.period.portion.position.position_regex.power.precedes.precision.prepare.primary.procedure.ptf.range.rank.reads.real.recursive.ref.references.referencing.regr_avgx.regr_avgy.regr_count.regr_intercept.regr_r2.regr_slope.regr_sxx.regr_sxy.regr_syy.release.result.return.returns.revoke.right.rollback.rollup.row.row_number.rows.running.savepoint.scope.scroll.search.second.seek.select.sensitive.session_user.set.show.similar.sin.sinh.skip.smallint.some.specific.specifictype.sql.sqlexception.sqlstate.sqlwarning.sqrt.start.static.stddev_pop.stddev_samp.submultiset.subset.substring.substring_regex.succeeds.sum.symmetric.system.system_time.system_user.table.tablesample.tan.tanh.then.time.timestamp.timezone_hour.timezone_minute.to.trailing.translate.translate_regex.translation.treat.trigger.trim.trim_array.true.truncate.uescape.union.unique.unknown.unnest.update.upper.user.using.value.values.value_of.var_pop.var_samp.varbinary.varchar.varying.versioning.when.whenever.where.width_bucket.window.with.within.without.year`.split(`.`),u=`abs.acos.array_agg.asin.atan.avg.cast.ceil.ceiling.coalesce.corr.cos.cosh.count.covar_pop.covar_samp.cume_dist.dense_rank.deref.element.exp.extract.first_value.floor.json_array.json_arrayagg.json_exists.json_object.json_objectagg.json_query.json_table.json_table_primitive.json_value.lag.last_value.lead.listagg.ln.log.log10.lower.max.min.mod.nth_value.ntile.nullif.percent_rank.percentile_cont.percentile_disc.position.position_regex.power.rank.regr_avgx.regr_avgy.regr_count.regr_intercept.regr_r2.regr_slope.regr_sxx.regr_sxy.regr_syy.row_number.sin.sinh.sqrt.stddev_pop.stddev_samp.substring.substring_regex.sum.tan.tanh.translate.translate_regex.treat.trim.trim_array.unnest.upper.value_of.var_pop.var_samp.width_bucket`.split(`.`),d=[`current_catalog`,`current_date`,`current_default_transform_group`,`current_path`,`current_role`,`current_schema`,`current_transform_group_for_type`,`current_user`,`session_user`,`system_time`,`system_user`,`current_time`,`localtime`,`current_timestamp`,`localtimestamp`],f=[`create table`,`insert into`,`primary key`,`foreign key`,`not null`,`alter table`,`add constraint`,`grouping sets`,`on overflow`,`character set`,`respect nulls`,`ignore nulls`,`nulls first`,`nulls last`,`depth first`,`breadth first`],p=u,m=[...l,...c].filter(e=>!u.includes(e)),h={scope:`variable`,match:/@[a-z0-9][a-z0-9_]*/},g={scope:`operator`,match:/[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?/,relevance:0},_={match:t.concat(/\b/,t.either(...p),/\s*\(/),relevance:0,keywords:{built_in:p}};function v(e){return t.concat(/\b/,t.either(...e.map(e=>e.replace(/\s+/,`\\s+`))),/\b/)}let y={scope:`keyword`,match:v(f),relevance:0};function b(e,{exceptions:t,when:n}={}){let r=n;return t||=[],e.map(e=>e.match(/\|\d+$/)||t.includes(e)?e:r(e)?`${e}|0`:e)}return{name:`SQL`,case_insensitive:!0,illegal:/[{}]|<\//,keywords:{$pattern:/\b[\w\.]+/,keyword:b(m,{when:e=>e.length<3}),literal:a,type:s,built_in:d},contains:[{scope:`type`,match:v(o)},y,_,h,r,i,e.C_NUMBER_MODE,e.C_BLOCK_COMMENT_MODE,n,g]}}function _e(e){let t={keyword:[`break`,`case`,`chan`,`const`,`continue`,`default`,`defer`,`else`,`fallthrough`,`for`,`func`,`go`,`goto`,`if`,`import`,`interface`,`map`,`package`,`range`,`return`,`select`,`struct`,`switch`,`type`,`var`],type:[`bool`,`byte`,`complex64`,`complex128`,`error`,`float32`,`float64`,`int8`,`int16`,`int32`,`int64`,`string`,`uint8`,`uint16`,`uint32`,`uint64`,`int`,`uint`,`uintptr`,`rune`],literal:[`true`,`false`,`iota`,`nil`],built_in:[`append`,`cap`,`close`,`complex`,`copy`,`imag`,`len`,`make`,`new`,`panic`,`print`,`println`,`real`,`recover`,`delete`]};return{name:`Go`,aliases:[`golang`],keywords:t,illegal:`</`,contains:[e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,{className:`string`,variants:[e.QUOTE_STRING_MODE,e.APOS_STRING_MODE,{begin:"`",end:"`"}]},{className:`number`,variants:[{match:/-?\b0[xX]\.[a-fA-F0-9](_?[a-fA-F0-9])*[pP][+-]?\d(_?\d)*i?/,relevance:0},{match:/-?\b0[xX](_?[a-fA-F0-9])+((\.([a-fA-F0-9](_?[a-fA-F0-9])*)?)?[pP][+-]?\d(_?\d)*)?i?/,relevance:0},{match:/-?\b0[oO](_?[0-7])*i?/,relevance:0},{match:/-?\b0[bB](_?[01])*i?/,relevance:0},{match:/-?\.\d(_?\d)*([eE][+-]?\d(_?\d)*)?i?/,relevance:0},{match:/-?\b\d(_?\d)*(\.(\d(_?\d)*)?)?([eE][+-]?\d(_?\d)*)?i?/,relevance:0}]},{begin:/:=/},{className:`function`,beginKeywords:`func`,end:`\\s*(\\{|$)`,excludeEnd:!0,contains:[e.TITLE_MODE,{className:`params`,begin:/\(/,end:/\)/,endsParent:!0,keywords:t,illegal:/["']/}]}]}}var ve=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),ye=o(((e,t)=>{t.exports=ve()})),I=ye(),be={javascript:E,typescript:M,python:N,java:he,rust:ge,csharp:P,sql:F,go:_e};for(let[e,t]of Object.entries(be))te.registerLanguage(e,t);function L(e,t){let n=t===`C#`?`csharp`:t?.toLowerCase();return n&&te.getLanguage(n)?te.highlight(e,{language:n,ignoreIllegals:!0}).value:e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function xe({code:e,language:t}){let n=(0,_.useMemo)(()=>L(e,t),[e,t]);return(0,I.jsx)(`pre`,{className:`syntax-block`,tabIndex:0,"aria-label":`${t??`Pseudocode`} code`,children:(0,I.jsx)(`code`,{className:`hljs`,dangerouslySetInnerHTML:{__html:n}})})}var Se=[{id:1,name:`Ada`,active:!0,score:9,city:`Bonn`},{id:2,name:`Mina`,active:!1,score:12,city:null},{id:3,name:`Lin`,active:!0,score:7,city:`Bonn`}];function Ce({label:e,value:t,onChange:n,min:r=0,max:i=100}){return(0,I.jsxs)(`label`,{className:`lab-control`,children:[e,(0,I.jsx)(`input`,{type:`number`,value:t,min:r,max:i,onChange:e=>n(Number(e.target.value))})]})}function we({label:e,value:t,onChange:n}){return(0,I.jsxs)(`label`,{className:`lab-control`,children:[e,(0,I.jsx)(`input`,{type:`text`,value:t,onChange:e=>n(e.target.value)})]})}function Te({children:e}){return(0,I.jsxs)(`div`,{className:`lab-output`,"aria-live":`polite`,children:[(0,I.jsx)(`span`,{children:`ERGEBNIS`}),(0,I.jsx)(`div`,{className:`lab-output-value`,children:e})]})}function Ee({language:e,lesson:t}){let[n,r]=(0,_.useState)(`Ada`),[i,a]=(0,_.useState)(4),[o,s]=(0,_.useState)(3),[c,l]=(0,_.useState)(`Hallo`),[u,d]=(0,_.useState)(0),[f,p]=(0,_.useState)(!0),[m,h]=(0,_.useState)(!1),[g,v]=(0,_.useState)(`&&`),[y,b]=(0,_.useState)(0),[x,ee]=(0,_.useState)(!0),[te,ne]=(0,_.useState)(8),[S,re]=(0,_.useState)(!1),[C,ie]=(0,_.useState)(`Preis`),[w,T]=(0,_.useState)(!1),[ae,E]=(0,_.useState)(2),[oe,D]=(0,_.useState)(!1),[O,se]=(0,_.useState)(`name`),[k,ce]=(0,_.useState)(Se),[A,le]=(0,_.useState)(`Sam`),j=`Werte verfolgen`,M=null,N=null;if(e===`SQL`){switch(j=`Erkunde die Abfrage`,t.id){case`select-first-value`:case`text-literals`:M=(0,I.jsx)(we,{label:`Textwert`,value:n,onChange:r}),N=(0,I.jsxs)(`table`,{className:`result-table`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsx)(`tr`,{children:(0,I.jsx)(`th`,{children:`name`})})}),(0,I.jsx)(`tbody`,{children:(0,I.jsx)(`tr`,{children:(0,I.jsx)(`td`,{children:n})})})]});break;case`select-integer`:M=(0,I.jsx)(Ce,{label:`Zahlenwert`,value:i,onChange:a}),N=(0,I.jsxs)(`table`,{className:`result-table`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsx)(`tr`,{children:(0,I.jsx)(`th`,{children:`wert`})})}),(0,I.jsx)(`tbody`,{children:(0,I.jsx)(`tr`,{children:(0,I.jsx)(`td`,{children:i})})})]});break;case`arithmetic-expressions`:M=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Ce,{label:`Linker Wert`,value:i,onChange:a}),(0,I.jsx)(Ce,{label:`Rechter Wert`,value:o,onChange:s})]}),N=(0,I.jsxs)(`table`,{className:`result-table`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsx)(`tr`,{children:(0,I.jsx)(`th`,{children:`summe`})})}),(0,I.jsx)(`tbody`,{children:(0,I.jsx)(`tr`,{children:(0,I.jsx)(`td`,{children:i+o})})})]});break;case`column-alias`:M=(0,I.jsx)(we,{label:`Spaltenname im Ergebnis`,value:O,onChange:se}),N=(0,I.jsxs)(`table`,{className:`result-table`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsx)(`tr`,{children:(0,I.jsx)(`th`,{children:O||`(ohne Namen)`})})}),(0,I.jsx)(`tbody`,{children:(0,I.jsx)(`tr`,{children:(0,I.jsx)(`td`,{children:n})})})]});break;case`multiple-values`:M=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(we,{label:`Name`,value:n,onChange:r}),(0,I.jsx)(Ce,{label:`Punktzahl`,value:i,onChange:a})]}),N=(0,I.jsxs)(`table`,{className:`result-table`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`th`,{children:`name`}),(0,I.jsx)(`th`,{children:`punkte`})]})}),(0,I.jsx)(`tbody`,{children:(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`td`,{children:n}),(0,I.jsx)(`td`,{children:i})]})})]});break;case`create-insert-read`:M=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(we,{label:`Name für die neue Zeile`,value:A,onChange:le}),(0,I.jsx)(`button`,{className:`outline-button`,onClick:()=>ce(e=>[...e,{id:Math.max(0,...e.map(e=>e.id))+1,name:A,active:!0,score:0,city:null}]),children:`Zeile einfügen`})]}),N=(0,I.jsxs)(`table`,{className:`result-table`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`th`,{children:`name`}),(0,I.jsx)(`th`,{children:`active`})]})}),(0,I.jsx)(`tbody`,{children:k.map(e=>(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`td`,{children:e.name}),(0,I.jsx)(`td`,{children:String(e.active)})]},e.id))})]});break;case`select-table-columns`:M=(0,I.jsxs)(`label`,{className:`lab-control`,children:[`Spalte`,(0,I.jsxs)(`select`,{value:y,onChange:e=>b(Number(e.target.value)),children:[(0,I.jsx)(`option`,{value:0,children:`name`}),(0,I.jsx)(`option`,{value:1,children:`score`}),(0,I.jsx)(`option`,{value:2,children:`city`})]})]}),N=(0,I.jsxs)(`table`,{className:`result-table`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsx)(`tr`,{children:(0,I.jsx)(`th`,{children:[`name`,`score`,`city`][y]})})}),(0,I.jsx)(`tbody`,{children:k.map(e=>(0,I.jsx)(`tr`,{children:(0,I.jsx)(`td`,{children:String(e[[`name`,`score`,`city`][y]]??`NULL`)})},e.id))})]});break;case`where-equality`:M=(0,I.jsx)(`div`,{className:`lab-toggles`,children:(0,I.jsxs)(`label`,{children:[(0,I.jsx)(`input`,{type:`checkbox`,checked:x,onChange:e=>ee(e.target.checked)}),`Nur aktive`]})}),N=(0,I.jsxs)(`table`,{className:`result-table`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`th`,{children:`name`}),(0,I.jsx)(`th`,{children:`active`})]})}),(0,I.jsx)(`tbody`,{children:k.filter(e=>!x||e.active).map(e=>(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`td`,{children:e.name}),(0,I.jsx)(`td`,{children:String(e.active)})]},e.id))})]});break;case`numeric-comparison`:M=(0,I.jsx)(Ce,{label:`Mindestpunktzahl`,value:te,onChange:ne}),N=(0,I.jsxs)(`table`,{className:`result-table`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`th`,{children:`name`}),(0,I.jsx)(`th`,{children:`score`})]})}),(0,I.jsx)(`tbody`,{children:k.filter(e=>e.score>=te).map(e=>(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`td`,{children:e.name}),(0,I.jsx)(`td`,{children:e.score})]},e.id))})]});break;case`and-or-conditions`:{let e=k.filter(e=>{let t=[];return x&&t.push(e.active),S&&t.push(e.score>=9),t.length?g===`&&`?t.every(Boolean):t.some(Boolean):!0});M=(0,I.jsxs)(`div`,{className:`lab-toggles`,children:[(0,I.jsxs)(`label`,{children:[(0,I.jsx)(`input`,{type:`checkbox`,checked:x,onChange:e=>ee(e.target.checked)}),`Aktiv`]}),(0,I.jsxs)(`label`,{children:[(0,I.jsx)(`input`,{type:`checkbox`,checked:S,onChange:e=>re(e.target.checked)}),`Mindestens 9 Punkte`]}),(0,I.jsxs)(`label`,{children:[`Verknüpfung`,(0,I.jsxs)(`select`,{value:g,onChange:e=>v(e.target.value),children:[(0,I.jsx)(`option`,{value:`&&`,children:`UND`}),(0,I.jsx)(`option`,{value:`||`,children:`ODER`})]})]})]}),N=(0,I.jsxs)(`table`,{className:`result-table`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`th`,{children:`name`}),(0,I.jsx)(`th`,{children:`active`}),(0,I.jsx)(`th`,{children:`score`})]})}),(0,I.jsx)(`tbody`,{children:e.map(e=>(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`td`,{children:e.name}),(0,I.jsx)(`td`,{children:String(e.active)}),(0,I.jsx)(`td`,{children:e.score})]},e.id))})]});break}case`order-results`:M=(0,I.jsx)(`div`,{className:`lab-toggles`,children:(0,I.jsxs)(`label`,{children:[`Sortierung`,(0,I.jsxs)(`select`,{value:w?`desc`:`asc`,onChange:e=>T(e.target.value===`desc`),children:[(0,I.jsx)(`option`,{value:`asc`,children:`Punkte aufsteigend`}),(0,I.jsx)(`option`,{value:`desc`,children:`Punkte absteigend`})]})]})}),N=(0,I.jsxs)(`table`,{className:`result-table`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`th`,{children:`name`}),(0,I.jsx)(`th`,{children:`score`})]})}),(0,I.jsx)(`tbody`,{children:[...k].sort((e,t)=>w?t.score-e.score:e.score-t.score).map(e=>(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`td`,{children:e.name}),(0,I.jsx)(`td`,{children:e.score})]},e.id))})]});break;case`limit-results`:{let e=[...k].sort((e,t)=>t.score-e.score||e.name.localeCompare(t.name));M=(0,I.jsx)(Ce,{label:`Anzahl der Zeilen`,value:ae,min:0,max:e.length,onChange:t=>E(Math.max(0,Math.min(e.length,Math.trunc(t))))}),N=(0,I.jsxs)(`table`,{className:`result-table`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`th`,{children:`name`}),(0,I.jsx)(`th`,{children:`score`})]})}),(0,I.jsx)(`tbody`,{children:e.slice(0,ae).map(e=>(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`td`,{children:e.name}),(0,I.jsx)(`td`,{children:e.score})]},e.id))})]});break}case`missing-values`:M=(0,I.jsx)(`div`,{className:`lab-toggles`,children:(0,I.jsxs)(`label`,{children:[(0,I.jsx)(`input`,{type:`checkbox`,checked:oe,onChange:e=>D(e.target.checked)}),`Nur fehlende Städte`]})}),N=(0,I.jsxs)(`table`,{className:`result-table`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`th`,{children:`name`}),(0,I.jsx)(`th`,{children:`city`})]})}),(0,I.jsx)(`tbody`,{children:k.filter(e=>oe?e.city===null:e.city!==null).map(e=>(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`td`,{children:e.name}),(0,I.jsx)(`td`,{children:e.city??`NULL`})]},e.id))})]})}return(0,I.jsxs)(De,{title:j,language:e,children:[M,(0,I.jsx)(Te,{children:N})]})}switch(t.id){case`variables-output`:case`go-first-program`:case`variable-output`:case`names-and-output`:case`variable-ausgeben`:case`name-ausgeben`:j=`Ändere den Wert von name`,M=(0,I.jsx)(we,{label:`Wert für name`,value:n,onChange:r}),N=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Oe,{label:`name enthält`,children:n}),(0,I.jsx)(Te,{children:n})]});break;case`number-values`:case`whole-and-decimal-numbers`:case`go-numbers-text`:case`integer-values`:case`double-values`:case`numeric-values`:case`zahlen-speichern`:j=`Verändere einen Zahlenwert`,M=(0,I.jsx)(Ce,{label:`Zahlenwert`,value:i,onChange:a}),N=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Oe,{label:`Gespeicherter Wert`,children:i}),(0,I.jsx)(Te,{children:i})]});break;case`text-values`:case`string-interpolation`:case`string-text`:case`join-text`:case`text-speichern`:case`ausgabe-formatieren`:case`texte-verbinden`:j=`Setze Textteile zusammen`,M=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(we,{label:`Nachricht`,value:c,onChange:l}),(0,I.jsx)(we,{label:`Name`,value:n,onChange:r})]}),N=(0,I.jsxs)(Te,{children:[c,` `,n]});break;case`mutable-state`:case`reassign-values`:case`go-declaration-reassignment`:case`reassignment`:case`werte-veraendern`:case`werte-mit-let-aendern`:j=`Verfolge die Änderung`,M=(0,I.jsxs)(`div`,{className:`trace-step`,children:[(0,I.jsxs)(`p`,{children:[(0,I.jsxs)(`strong`,{children:[`Schritt `,Math.min(u+1,2),` von 2:`]}),` `,u===0?`status bekommt zuerst den Wert „offen“.`:`status wird danach auf „fertig“ gesetzt.`]}),(0,I.jsx)(`button`,{className:`outline-button`,onClick:()=>d(+(u===0)),children:u===0?`Nächste Zuweisung`:`Von vorn`})]}),N=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Oe,{label:`Aktueller Wert von status`,children:u===0?`offen`:`fertig`}),(0,I.jsx)(Te,{children:u===0?`offen`:`fertig`})]});break;case`arithmetic`:case`go-arithmetic`:case`einfach-rechnen`:case`gesamtpreis-berechnen`:j=`Verfolge die Rechnung`,M=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Ce,{label:`Preis je Stück`,value:i,onChange:a}),(0,I.jsx)(Ce,{label:`Anzahl`,value:o,onChange:s})]}),N=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(Oe,{label:`Rechnung`,children:[i,` × `,o]}),(0,I.jsx)(Te,{children:i*o})]});break;case`comparisons`:case`booleans-comparisons`:case`go-comparisons`:case`boolean-values`:case`werte-vergleichen`:case`if-condition`:case`conditional-if`:case`bedingung-if`:case`mit-if-entscheiden`:j=`Verändere den Vergleichswert`,M=(0,I.jsx)(Ce,{label:`Alter`,value:i,onChange:a}),N=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(Oe,{label:`Bedingung`,children:[i,` >= 18`]}),(0,I.jsx)(Te,{children:i>=18?`wahr`:`falsch`})]});break;case`else-alternative`:case`conditional-else`:case`go-if-else`:case`alternative-else`:j=`Sieh dir beide Wege an`,M=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Ce,{label:`Punktzahl`,value:i,onChange:a,min:0}),(0,I.jsx)(Oe,{label:`Regel`,children:`ab 50 bestanden`})]}),N=(0,I.jsx)(Te,{children:i>=50?`if-Zweig: bestanden`:`else-Zweig: weiter üben`});break;case`boolean-logic`:case`boolean-rules`:case`go-booleans`:case`bedingungen-verbinden`:case`boolsche-regeln`:j=`Schalte Voraussetzungen um`,M=(0,I.jsxs)(`div`,{className:`lab-toggles`,children:[(0,I.jsxs)(`label`,{children:[(0,I.jsx)(`input`,{type:`checkbox`,checked:f,onChange:e=>p(e.target.checked)}),`Angemeldet`]}),(0,I.jsxs)(`label`,{children:[(0,I.jsx)(`input`,{type:`checkbox`,checked:m,onChange:e=>h(e.target.checked)}),`Freigeschaltet`]}),(0,I.jsxs)(`label`,{children:[`Verknüpfung`,(0,I.jsxs)(`select`,{value:g,onChange:e=>v(e.target.value),children:[(0,I.jsx)(`option`,{value:`&&`,children:`UND`}),(0,I.jsx)(`option`,{value:`||`,children:`ODER`})]})]})]}),N=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(Oe,{label:`Bedingung`,children:[String(f),` `,g,` `,String(m)]}),(0,I.jsx)(Te,{children:(g===`&&`?f&&m:f||m)?`Zugang erlaubt`:`Zugang gesperrt`})]});break;case`simple-arrays`:case`arrays`:case`go-slices`:case`lists`:case`arrays-kennenlernen`:case`listen-als-arrays`:{let e=[`Ada`,`Mina`,`Lin`];M=(0,I.jsx)(Ce,{label:`Index (Position ab 0)`,value:y,min:0,max:e.length-1,onChange:t=>b(Math.max(0,Math.min(e.length-1,t)))}),N=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`div`,{className:`array-cells`,children:e.map((e,t)=>(0,I.jsxs)(`span`,{className:y===t?`array-cell selected`:`array-cell`,children:[(0,I.jsxs)(`small`,{children:[`Index `,t]}),e]},e))}),(0,I.jsx)(Te,{children:e[y]})]});break}case`for-loop`:case`foreach`:case`go-for-loop`:case`loops`:case`for-loops`:case`for-wiederholen`:case`liste-durchlaufen`:{let e=t.id===`for-loop`?[`Ada`,`Grace`]:[`Ada`,`Mina`,`Lin`];M=(0,I.jsxs)(`div`,{className:`trace-step`,children:[(0,I.jsx)(`p`,{children:u<e.length?`Durchlauf ${u+1}: i = ${u}, Ausgabe ${e[u]}`:`Die Bedingung ist falsch. Die Schleife endet.`}),(0,I.jsxs)(`div`,{className:`trace-actions`,children:[(0,I.jsx)(`button`,{className:`outline-button`,onClick:()=>d(Math.min(e.length,u+1)),disabled:u>=e.length,children:`Nächster Durchlauf`}),(0,I.jsx)(`button`,{className:`outline-button`,onClick:()=>d(0),children:`Zurücksetzen`})]})]}),N=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Oe,{label:`Bisher ausgegeben`,children:e.slice(0,u).join(`, `)||`Noch nichts`}),(0,I.jsx)(Te,{children:u>=e.length?`Schleife beendet`:`Schleife läuft`})]});break}case`reading-errors`:j=`Welchen Namen liest console.log?`,M=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`code`,{children:`const preis = 12;`}),(0,I.jsxs)(`label`,{className:`lab-control`,children:[`Name in console.log`,(0,I.jsxs)(`select`,{value:C,onChange:e=>ie(e.target.value),children:[(0,I.jsx)(`option`,{children:`Preis`}),(0,I.jsx)(`option`,{children:`preis`})]})]})]}),N=(0,I.jsx)(Te,{children:C===`preis`?`12`:`ReferenceError: Preis is not defined`});break;case`parameters-return`:case`parameters-return-values`:case`go-functions-2`:case`parameters-and-return`:case`parameter-rueckgabe`:case`parameter-und-rueckgabe`:j=`Verfolge den Funktionsaufruf`,M=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Ce,{label:`Eingabewert`,value:i,onChange:a}),(0,I.jsxs)(Oe,{label:`Aufruf`,children:[`verdoppeln(`,i,`)`]})]}),N=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`div`,{className:`call-flow`,children:[(0,I.jsxs)(`span`,{children:[`Argument `,(0,I.jsx)(`b`,{children:i})]}),(0,I.jsx)(`i`,{children:`→`}),(0,I.jsxs)(`span`,{children:[`Parameter `,(0,I.jsxs)(`b`,{children:[`wert = `,i]})]}),(0,I.jsx)(`i`,{children:`→`}),(0,I.jsxs)(`span`,{children:[`Rückgabe `,(0,I.jsx)(`b`,{children:i*2})]})]}),(0,I.jsx)(Te,{children:i*2})]});break;default:j=`Was passiert im Startcode?`,M=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`pre`,{children:t.starter}),(0,I.jsx)(`button`,{className:`outline-button`,onClick:()=>d(+(u===0)),children:u===0?`Vorhersage vergleichen`:`Erklärung ausblenden`})]}),N=u>0&&(0,I.jsx)(Te,{children:t.explanation})}return(0,I.jsxs)(De,{title:j,language:e,children:[M,N]})}function De({title:e,language:t,children:n}){return(0,I.jsxs)(`section`,{className:`beginner-playground`,"aria-label":`Interaktive Mini-Übung`,children:[(0,I.jsxs)(`div`,{className:`beginner-playground-head`,children:[(0,I.jsx)(`span`,{children:`MINI-ÜBUNG`}),(0,I.jsx)(`strong`,{children:e})]}),(0,I.jsx)(`div`,{className:`beginner-playground-body`,children:n}),(0,I.jsxs)(`p`,{children:[`Vorschau zum Nachvollziehen — der Code wird nicht ausgeführt. `,t===`SQL`?`Die Tabelle enthält drei Beispieldatensätze.`:`Die Vorschau zeigt nur diese kleine Codeidee.`]})]})}function Oe({label:e,children:t}){return(0,I.jsxs)(`div`,{className:`value-row`,children:[(0,I.jsx)(`span`,{children:e}),(0,I.jsx)(`strong`,{children:t})]})}var ke={JavaScript:[`JavaScript-Datei`,`JavaScript-Engine im Browser`,`Browserkonsole`],TypeScript:[`TypeScript-Datei`,`TypeScript-Compiler erzeugt JavaScript`,`JavaScript-Engine`,`Konsole`],Python:[`Python-Datei`,`Python-Interpreter`,`Terminal`],Java:[`Java-Datei`,`Compiler erzeugt Bytecode`,`Java Virtual Machine`,`Terminal`],Rust:[`Rust-Datei`,`Compiler baut ein ausführbares Programm`,`Programm läuft`,`Terminal`],"C#":[`C#-Datei`,`Compiler erzeugt Zwischencode`,`.NET-Laufzeit`,`Terminal`],Go:[`Go-Datei`,`go run kompiliert das Programm`,`Programm läuft`,`Terminal`],SQL:[`SQL-Abfrage`,`Datenbank wertet SELECT aus`,`Ergebnistabelle`]};function Ae({language:e,code:t}){let[n,r]=(0,_.useState)(0),i=e===`SQL`,a=t.split(`
`),o=a.findIndex(e=>e.includes(`Ada`)),s=n===0?-1:o+(i?0:n-1),c=i?[`Die Abfrage liegt bereit.`,`SELECT wählt den Text Ada aus.`,`AS name gibt der Ergebnisspalte die Überschrift name.`]:[`Der Programmablauf hat noch nicht begonnen.`,`Die markierte Zeile bindet den Text Ada an den Namen name.`,`Die Ausgabe liest name. Der gespeicherte Text bleibt gleich.`];return(0,I.jsxs)(`section`,{className:`program-trace`,"aria-label":`Programmablauf`,children:[(0,I.jsx)(`h3`,{children:`Wie kommt Ada ins Ergebnis?`}),(0,I.jsx)(`div`,{className:`trace-source`,children:a.map((e,t)=>(0,I.jsxs)(`div`,{"aria-current":s===t?`step`:void 0,children:[(0,I.jsx)(`span`,{"aria-hidden":`true`,children:t+1}),(0,I.jsx)(`code`,{children:e})]},t))}),(0,I.jsxs)(`div`,{"aria-live":`polite`,children:[(0,I.jsxs)(`p`,{children:[`Schritt `,n+1,`/3 · `,c[n]]}),(0,I.jsxs)(`div`,{className:`trace-states`,children:[(0,I.jsxs)(`div`,{children:[(0,I.jsx)(`small`,{children:i?`Ausgewählter Wert`:`Variable name`}),(0,I.jsx)(`b`,{children:n>0?`Ada`:`—`})]}),(0,I.jsx)(`span`,{"aria-hidden":`true`,children:`→`}),(0,I.jsxs)(`div`,{children:[(0,I.jsx)(`small`,{children:i?`Ergebnistabelle`:`Ausgabe`}),i&&n===2?(0,I.jsxs)(`table`,{children:[(0,I.jsx)(`thead`,{children:(0,I.jsx)(`tr`,{children:(0,I.jsx)(`th`,{children:`name`})})}),(0,I.jsx)(`tbody`,{children:(0,I.jsx)(`tr`,{children:(0,I.jsx)(`td`,{children:`Ada`})})})]}):(0,I.jsx)(`b`,{children:n===2?`Ada`:`—`})]})]})]}),(0,I.jsxs)(`div`,{className:`trace-actions`,children:[(0,I.jsx)(`button`,{className:`outline-button`,disabled:n===0,onClick:()=>r(n-1),children:`Schritt zurück`}),(0,I.jsx)(`button`,{className:`outline-button`,disabled:n===2,onClick:()=>r(n+1),children:`Schritt weiter`})]}),(0,I.jsxs)(`details`,{children:[(0,I.jsxs)(`summary`,{children:[`Wie läuft `,e,`?`]}),(0,I.jsx)(`ol`,{className:`language-route`,children:ke[e].map(e=>(0,I.jsx)(`li`,{children:e},e))})]})]})}var je=[{id:`foundations`,title:`Deine ersten JavaScript-Schritte`,level:`Einstieg`,icon:`🌱`,description:`Vom ersten Wert bis zur eigenen Funktion: ein neuer Gedanke pro Lektion.`,lessons:[{id:`variables-output`,title:`Ein Wert, ein Name, eine Ausgabe`,minutes:8,body:`Ein Programm besteht aus Anweisungen, die der Reihe nach gelesen werden. Die erste Zeile legt mit const eine Variable an: einen Namen für einen Wert. Rechts vom Gleichheitszeichen steht der Text in Anführungszeichen. Links steht der Variablenname. console.log ist ein fertiger Ausgabebefehl von JavaScript. Du musst ihn nicht selbst bauen. Zwischen seine Klammern schreibst du den Wert, den du sehen möchtest. Das Semikolon markiert hier das Ende einer Anweisung.`,why:`Mit benannten Werten und sichtbaren Ausgaben kannst du erste Programme nachvollziehen.`,code:`const name = 'Ada';
console.log(name);`,codeNote:`In einer Browserkonsole oder mit Node.js ausführbar. Die Ausgabe erscheint in der jeweiligen Konsole.`,task:`Lies den Code von oben nach unten: Welcher Wert wird in name gespeichert, und welche Ausgabe sagst du voraus, bevor name gelesen wird? Optional als kleine Änderung: Ersetze nur den Text in name durch deinen eigenen Namen und lies die neue Ausgabe voraus.`,starter:`const name = 'Ada';
console.log(name);`,solution:`const name = 'Mina';
console.log(name); // Vorhersage: Mina`,explanation:`Zuerst erhält name den Text Ada als Wert. Erst die nächste Zeile liest diesen Wert mit console.log(name); die Ausgabe ist daher Ada und nicht der Bezeichner name. Ersetzt du den Text durch Mina, ändert sich nur dieser gespeicherte Wert und damit auch die Ausgabe.`,question:`Was erscheint bei console.log(name), wenn name den Text Ada enthält?`,choices:[`Ada`,`name`,`const`],answer:0,feedback:`Ohne Anführungszeichen liest JavaScript den Wert der Variable name. Es gibt nicht ihren Bezeichner aus.`},{id:`number-values`,title:`Zahlen als Werte`,minutes:6,body:`Eine Zahl schreibst du ohne Anführungszeichen. JavaScript erkennt dadurch einen Zahlenwert statt eines Textes. Dezimalstellen werden im Programm mit einem Punkt getrennt, auch wenn wir im Deutschen ein Komma schreiben. Ein Minuszeichen vor der Zahl kennzeichnet einen negativen Wert. Mit const kannst du auch Zahlen benennen und anschließend ausgeben. Wähle einen Namen, der die Bedeutung erklärt, damit du später nicht rätseln musst, wofür eine einzelne Zahl steht.`,why:`Preise, Temperaturen und Stückzahlen brauchen Zahlenwerte.`,code:`const temperatur = -2.5;
console.log(temperatur);`,codeNote:`Browserkonsole oder Node.js; Dezimalzahlen verwenden einen Punkt.`,task:`Verfolge den Wert in preis: Ist 12.5 hier eine Zahl oder Text, und welche Ausgabe erwartest du? Prüfe dabei, warum der Punkt und das Fehlen von Anführungszeichen die Bedeutung bestimmen. Optional: Ändere preis auf -2.5 und sage voraus, welche Ausgabe stattdessen erscheint.`,starter:`const preis = 12.5;
console.log(preis);`,solution:`const preis = 12.5;
console.log(preis); // Vorhersage: 12.5`,explanation:`12.5 steht ohne Anführungszeichen, also speichert preis den Zahlenwert 12.5; der Punkt trennt die Dezimalstellen. console.log gibt 12.5 aus. Aus 12.50 würde derselbe Zahlenwert gelesen, weil eine Null nach der letzten Dezimalstelle den Wert nicht ändert.`,question:`Welche Schreibweise ist eine Dezimalzahl in JavaScript?`,choices:[`'12.5'`,`12.5`,`12,5`],answer:1,feedback:`Der Punkt trennt Dezimalstellen. Anführungszeichen würden daraus Text machen; ein Komma ist kein Dezimaltrenner.`},{id:`text-values`,title:`Text zusammensetzen`,minutes:7,body:`Textwerte heißen auch Strings. Ihre Anführungszeichen grenzen den Inhalt ab und gehören nicht zur Ausgabe. Mit dem Pluszeichen kannst du zwei Texte aneinanderhängen. JavaScript ergänzt dabei keine Leerzeichen: Ein Abstand muss in einem der Texte stehen. Auch ein leerer Text ist ein gültiger Wert. Verwende zunächst auf beiden Seiten des Pluszeichens Text, damit die Bedeutung eindeutig bleibt. Ein verständlicher Variablenname hilft dir, den fertigen Text später wiederzuverwenden.`,why:`Begrüßungen und Beschriftungen bestehen oft aus festen und veränderlichen Textteilen.`,code:`const name = 'Ada';
const gruss = 'Hallo ' + name;
console.log(gruss);`,codeNote:`Browserkonsole oder Node.js.`,task:`Lies die Zusammensetzung von anzeige Schritt für Schritt: Welche Teiltexte werden verbunden, woher kommt das Leerzeichen, und welche Ausgabe sagst du voraus? Optional: Ändere nur ort auf einen anderen Namen und verfolge, welcher Teil der Ausgabe sich ändert und welcher gleich bleibt.`,starter:`const ort = 'Berlin';
const anzeige = 'Ziel: ' + ort;
console.log(anzeige);`,solution:`const ort = 'Berlin';
const anzeige = 'Ziel: ' + ort;
console.log(anzeige); // Vorhersage: Ziel: Berlin`,explanation:`Das Pluszeichen hängt den Inhalt von ort an den festen Text an. Das Leerzeichen steht bereits im ersten Text hinter dem Doppelpunkt; JavaScript ergänzt keines. Deshalb lautet die Ausgabe Ziel: Berlin. Ein anderer Wert in ort ersetzt nur den zweiten Teil.`,question:`Was ergibt 'Guten' + 'Tag'?`,choices:[`Guten Tag`,`Guten+Tag`,`GutenTag`],answer:2,feedback:`Beim Verbinden werden nur die vorhandenen Zeichen übernommen. Für einen Abstand brauchst du ein Leerzeichen im Text.`},{id:`mutable-state`,title:`Mit let einen Wert ändern`,minutes:7,body:`Manche Werte bleiben während eines Ablaufs gleich, andere ändern sich. Für eine Variable, der du später einen anderen Wert zuweisen möchtest, verwendest du let. Bei der ersten Zeile steht let vor dem Namen. Für eine spätere Zuweisung schreibst du nur noch den Namen und das Gleichheitszeichen. Der alte Wert wird ersetzt. const verhindert dagegen diese erneute Zuweisung. Verwende const als Ausgangspunkt und let dann, wenn dein Ablauf tatsächlich eine Änderung braucht.`,why:`Ein Bestellstatus kann sich während der Bearbeitung ändern.`,code:`let status = 'offen';
console.log(status);
status = 'fertig';
console.log(status);`,codeNote:`Die Anweisungen laufen in Browserkonsole oder Node.js von oben nach unten.`,task:`Verfolge status über beide Ausgaben: Welchen Wert hat die Variable bei der ersten Ausgabe, und welchen, nachdem die zweite Zuweisung gelaufen ist? Optional: Ändere nur den neuen Wert auf „versendet“ und sage voraus, dass die erste Ausgabe unverändert bleibt.`,starter:`let status = 'offen';
console.log(status);
status = 'fertig';
console.log(status);`,solution:`let status = 'offen';
console.log(status); // 1. Vorhersage: offen
status = 'versendet';
console.log(status); // 2. Vorhersage: versendet`,explanation:`Die erste Ausgabe liest offen, weil die Zuweisung zu fertig beziehungsweise versendet erst danach kommt. Diese spätere Zuweisung braucht kein neues let; sie ersetzt den vorhandenen Wert. Deshalb ist die zweite Ausgabe der neue Wert, während die erste schon ausgegeben wurde.`,question:`Welche Deklaration erlaubt später eine neue Zuweisung?`,choices:[`let`,`const`,`console.log`],answer:0,feedback:`let erlaubt eine neue Zuweisung. const bindet den Namen dauerhaft an den anfänglichen Wert.`},{id:`arithmetic`,title:`Mit Zahlen rechnen`,minutes:8,body:`Mit Zahlen bedeutet das Pluszeichen eine Addition. Weitere Rechenzeichen sind Minus, Stern für Multiplikation und Schrägstrich für Division. JavaScript berechnet zuerst den Ausdruck rechts vom Gleichheitszeichen und speichert dann das Ergebnis. Wie beim schriftlichen Rechnen gilt Punktrechnung vor Strichrechnung. Klammern legen eine andere Reihenfolge fest. Halte die verwendeten Werte zunächst alle als Zahlen fest: Text und Zahlen gemischt können beim Pluszeichen überraschende Ergebnisse liefern, weil Plus auch Texte verbindet.`,why:`Gesamtpreise und Mengen lassen sich aus wenigen Ausgangswerten berechnen.`,code:`const preis = 4;
const anzahl = 3;
const gesamt = preis * anzahl;
console.log(gesamt);`,codeNote:`Browserkonsole oder Node.js. Geldbeträge werden in späteren Anwendungen häufig in ganzen Cent gespeichert.`,task:`Rechne den Ausdruck in gesamt im Kopf nach: Welche Teilrechnung passiert zuerst, und welche Summe sagst du voraus? Prüfe danach den Grenzfall versand gleich 0 gedanklich mit. Optional: Ändere nur versand auf 0 und lies die neue Ausgabe voraus.`,starter:`const preis = 3;
const anzahl = 4;
const versand = 2;
const gesamt = preis * anzahl + versand;
console.log(gesamt);`,solution:`const preis = 3;
const anzahl = 4;
const versand = 2;
const gesamt = preis * anzahl + versand;
console.log(gesamt); // Vorhersage: 3 * 4 = 12, 12 + 2 = 14`,explanation:`Punktrechnung geht vor Strichrechnung: Zuerst ergibt preis mal anzahl den Wert 12, erst dann kommt versand hinzu. gesamt erhält 14 und genau diese Zahl wird ausgegeben. Eine Klammer, die eine andere Teilrechnung zuerst festlegt, veränderte das Ergebnis.`,question:`Welches Ergebnis hat (2 + 3) * 4?`,choices:[`14`,`20`,`24`],answer:1,feedback:`Die Klammer wird zuerst berechnet: 2 + 3 ergibt 5, anschließend ergibt 5 * 4 den Wert 20.`},{id:`comparisons`,title:`Werte vergleichen`,minutes:8,body:`Ein Vergleich beantwortet eine Frage mit true oder false, also wahr oder falsch. Diese beiden Werte heißen boolesche Werte und stehen ohne Anführungszeichen im Code. Mit === prüfst du, ob zwei Werte einschließlich ihres Typs gleich sind. Mit >, <, >= und <= vergleichst du Größen. Das einzelne Gleichheitszeichen bleibt eine Zuweisung und ist kein Vergleich. Speichere das Ergebnis ruhig in einer Variable, deren Name die beantwortete Frage erkennen lässt.`,why:`Regeln wie ein Mindestalter brauchen eindeutige Ja-oder-Nein-Ergebnisse.`,code:`const alter = 18;
const volljaehrig = alter >= 18;
console.log(volljaehrig);`,codeNote:`Browserkonsole oder Node.js. === vermeidet automatische Typumwandlungen beim Gleichheitsvergleich.`,task:`Lies den Vergleich in leer als Ja-oder-Nein-Frage: Welchen booleschen Wert erhält leer bei bestand gleich 0, und welchen bei bestand gleich 1? Sage beide Ausgaben voraus, bevor du die Variable prüfst. Optional: Ändere nur bestand auf 1 und verfolge die Wirkung.`,starter:`const bestand = 0;
const leer = bestand === 0;
console.log(leer);`,solution:`const bestand = 0;
const leer = bestand === 0;
console.log(leer); // Vorhersage: true; mit bestand = 1 wäre es false`,explanation:`Bei bestand gleich 0 sind rechter und linker Wert der Zahl 0 gleich; der Vergleich liefert true und leer erhält true. Mit bestand gleich 1 wäre dieselbe Frage falsch, also enthielte leer false. Der Textwert mit Anführungszeichen würde wegen des Typs ebenfalls nicht gleich sein.`,question:`Was ergibt 3 === '3'?`,choices:[`true`,`3`,`false`],answer:2,feedback:`Die linke Seite ist eine Zahl, die rechte Text. === berücksichtigt diesen Unterschied.`},{id:`boolean-logic`,title:`Bedingungen verbinden`,minutes:8,body:`Mehrere boolesche Werte lassen sich zu einer gemeinsamen Bedingung verbinden. && bedeutet bei booleschen Werten „und“: Beide Seiten müssen wahr sein. || bedeutet „oder“: Mindestens eine Seite muss wahr sein. Ein Ausrufezeichen kehrt einen booleschen Wert um. Beginne mit bereits benannten Wahrheitswerten, damit du die Regel lesen kannst. Wenn mehrere Verknüpfungen zusammenkommen, helfen Klammern bei der Verständlichkeit. In dieser Lektion verwenden wir bewusst nur true und false als Eingaben.`,why:`Zugänge hängen häufig von mehr als einer Voraussetzung ab.`,code:`const angemeldet = true;
const freigeschaltet = false;
const zugang = angemeldet && freigeschaltet;
console.log(zugang);`,codeNote:`Browserkonsole oder Node.js.`,task:`Verfolge die Bedingung für rabatt mit beiden Eingabewerten: Warum ergibt gutschein oder mitglied hier true, obwohl eine Seite false ist? Prüfe gedanklich auch beide false-Werte. Optional: Setze nur mitglied auf false und sage die neue Ausgabe voraus.`,starter:`const gutschein = false;
const mitglied = true;
const rabatt = gutschein || mitglied;
console.log(rabatt);`,solution:`const gutschein = false;
const mitglied = true;
const rabatt = gutschein || mitglied;
console.log(rabatt); // Vorhersage: true; mit mitglied = false wäre es false`,explanation:`Das Oder-Zeichen verlangt mindestens eine wahre Seite. mitglied ist true, also erhält rabatt true. Wären beide Seiten false, wäre auch das Ergebnis falsch. Beim Und-Zeichen dagegen müssten beide Seiten wahr sein.`,question:`Wann ergibt a && b bei booleschen Werten true?`,choices:[`Wenn beide wahr sind`,`Wenn mindestens einer wahr ist`,`Wenn beide falsch sind`],answer:0,feedback:`&& fordert beide Voraussetzungen gleichzeitig. Für mindestens eine wahre Voraussetzung verwendest du ||.`},{id:`if-condition`,title:`Eine Anweisung nur manchmal ausführen`,minutes:8,body:`Mit if entscheidest du, ob ein Abschnitt ausgeführt wird. Nach if steht eine Bedingung in runden Klammern. Die geschweiften Klammern umschließen die Anweisungen, die nur bei einer wahren Bedingung laufen. Ist die Bedingung falsch, wird dieser Abschnitt übersprungen. Danach geht es unterhalb des Blocks weiter. Rücke den Inhalt ein, damit die Zugehörigkeit sichtbar bleibt. Ein Vergleich aus der vorherigen Lektion kann direkt als Bedingung dienen, ohne zusätzliche Ergebnisvariable.`,why:`Ein Hinweis soll nur erscheinen, wenn seine Voraussetzung zutrifft.`,code:`const bestand = 0;
if (bestand === 0) {
  console.log('Bitte nachbestellen');
}
console.log('Prüfung beendet');`,codeNote:`Browserkonsole oder Node.js.`,task:`Prüfe die Bedingung mit temperatur gleich 7: Welche Zeile läuft, und welche Ausgabe sagst du voraus? Verfolge dann denselben Code gedanklich mit 15. Optional: Ändere nur temperatur auf 15 und lies voraus, was übrig bleibt.`,starter:`const temperatur = 7;
if (temperatur < 10) {
  console.log('Jacke mitnehmen');
}`,solution:`const temperatur = 15;
if (temperatur < 10) {
  console.log('Jacke mitnehmen');
} // Vorhersage für 15: keine Ausgabe aus dem Block`,explanation:`Bei 7 ist kleiner als 10 wahr, also läuft die Ausgabe im Block. Bei 15 ist die Bedingung falsch; der Block wird übersprungen und danach geht es unterhalb weiter. Die Bedingung schaltet nur den Block, nicht das ganze Programm ab.`,question:`Was passiert mit dem if-Block bei false?`,choices:[`Das ganze Programm endet`,`Der Block wird übersprungen`,`Der Block läuft zweimal`],answer:1,feedback:`Nur der bedingte Block wird übersprungen. Nachfolgende Anweisungen laufen weiter.`},{id:`else-alternative`,title:`Mit else eine Alternative wählen`,minutes:8,body:`Ein else-Block ergänzt eine Alternative zum if-Block. Wenn die Bedingung wahr ist, läuft der erste Block. Andernfalls läuft der zweite. Von diesen beiden Wegen wird genau einer gewählt. Hinter else steht keine neue Bedingung: Es deckt den anderen Fall der vorhandenen Prüfung ab. Gemeinsame Anweisungen kannst du hinter beide Blöcke schreiben. Achte besonders auf Grenzwerte, etwa ob ein Alter von genau 18 bereits zum ersten oder noch zum zweiten Weg gehört.`,why:`Viele Rückmeldungen brauchen sowohl einen Erfolgsfall als auch eine verständliche Alternative.`,code:`const alter = 18;
if (alter >= 18) {
  console.log('Volljährig');
} else {
  console.log('Noch nicht volljährig');
}`,codeNote:`Browserkonsole oder Node.js.`,task:`Verfolge beide Wege an der Grenze: Welche Ausgabe ergibt punkte gleich 49, welche ergibt genau 50? Sage voraus, warum genau ein Block läuft. Optional: Ändere punkte auf 50 und lies die neue Ausgabe voraus.`,starter:`const punkte = 49;
if (punkte >= 50) {
  console.log('Bestanden');
} else {
  console.log('Weiter üben');
}`,solution:`const punkte = 50;
if (punkte >= 50) {
  console.log('Bestanden');
} else {
  console.log('Weiter üben');
}`,explanation:`49 ist kleiner als 50, also läuft der else-Zweig mit „Weiter üben“. Das Zeichen größer gleich schließt 50 ein: Bei genau 50 ist die Bedingung wahr und nur der erste Block läuft. Beide Blöcke zusammen sind nie aktiv.`,question:`Wie viele der beiden Blöcke laufen bei einem if mit else?`,choices:[`Immer beide`,`Keiner`,`Genau einer`],answer:2,feedback:`Die Bedingung entscheidet zwischen zwei Wegen. else ist die Alternative, kein zusätzlicher unabhängiger Schritt.`},{id:`simple-arrays`,title:`Mehrere Werte in einer Liste`,minutes:8,body:`Ein Array fasst mehrere Werte in einer geordneten Liste zusammen. Du schreibst die Werte zwischen eckige Klammern und trennst sie durch Kommas. Jeder Eintrag hat eine Position, den Index. JavaScript beginnt beim Index 0, deshalb steht der zweite Eintrag an Position 1. Mit eckigen Klammern hinter dem Variablennamen liest du einen Eintrag. Die Eigenschaft length nennt die Anzahl der Einträge. Anzahl und letzter Index unterscheiden sich daher bei einer gefüllten Liste um eins.`,why:`Namen, Messwerte und Aufgaben lassen sich als zusammengehörige Sammlung bearbeiten.`,code:`const namen = ['Ada', 'Linus', 'Grace'];
console.log(namen[0]);
console.log(namen.length);`,codeNote:`Browserkonsole oder Node.js. Ein Zugriff außerhalb der Liste liefert undefined, also keinen vorhandenen Eintrag.`,task:`Lies Liste und Zugriffe getrennt: Welchen Eintrag liefert Index 1, und welche Zahl liefert length? Sage beide Ausgaben voraus. Optional: Ändere nur den Index auf 0 und verfolge, welcher Eintrag stattdessen erscheint.`,starter:`const orte = ['Bonn', 'Kiel', 'Ulm'];
console.log(orte[1]);
console.log(orte.length);`,solution:`const orte = ['Bonn', 'Kiel', 'Ulm'];
console.log(orte[1]); // Vorhersage: Kiel
console.log(orte.length); // Vorhersage: 3`,explanation:`Die Zählung beginnt bei 0: Bonn steht an Index 0, Kiel an Index 1 und Ulm an Index 2. length zählt dagegen alle drei Einträge und ist keine Position. Der letzte gültige Index ist daher um eins kleiner als length.`,question:`Welcher Index bezeichnet den ersten Eintrag?`,choices:[`0`,`1`,`length`],answer:0,feedback:`Indizes beginnen bei 0. length beschreibt die Anzahl und ist kein Index des ersten Eintrags.`},{id:`for-loop`,title:`Eine Liste mit for durchlaufen`,minutes:10,body:`Eine for-Schleife wiederholt einen Block. Ihr Kopf enthält drei Teile: einen Startwert, eine Bedingung und eine Änderung nach jedem Durchlauf. Hier beginnt der Index bei 0. Solange er kleiner als die Listenlänge ist, wird der passende Eintrag ausgegeben. Danach erhöht i = i + 1 den Index um eins. Vor dem nächsten Durchlauf wird die Bedingung erneut geprüft. Die strenge Kleiner-Prüfung verhindert einen Zugriff hinter das Ende der Liste und sorgt für ein Ende.`,why:`Du kannst beliebig lange Listen verarbeiten, ohne jede Ausgabe einzeln zu schreiben.`,code:`const namen = ['Ada', 'Grace'];
for (let i = 0; i < namen.length; i = i + 1) {
  console.log(namen[i]);
}`,codeNote:`Browserkonsole oder Node.js. Behalte die Erhöhung und die begrenzende Bedingung bei.`,task:`Verfolge i durch alle Durchläufe: Welche Werte nimmt i an, welcher Eintrag wird jeweils gelesen, und bei welchem Wert endet die Schleife? Sage die Ausgaben der Reihe nach voraus. Optional: Ändere nur einen Preis in der Liste und verfolge, welche Ausgabe sich ändert.`,starter:`const preise = [3, 5, 8];
for (let i = 0; i < preise.length; i = i + 1) {
  console.log(preise[i]);
}`,solution:`const preise = [3, 5, 8];
for (let i = 0; i < preise.length; i = i + 1) {
  console.log(preise[i]); // i = 0, 1, 2 ergeben der Reihe nach 3, 5, 8
}`,explanation:`i startet bei 0 und wird nach jedem Durchlauf um eins erhöht. Solange i kleiner als length ist, wird preise[i] gelesen: 3, dann 5, dann 8. Bei i gleich 3 ist die Bedingung falsch, weil Index 3 hinter der Liste liegt; die Schleife endet.`,question:`Warum steht hier i < preise.length statt <=?`,choices:[`Weil der erste Wert ausgelassen wird`,`Weil length schon hinter dem letzten Index liegt`,`Weil Arrays nur zwei Einträge erlauben`],answer:1,feedback:`Bei drei Einträgen sind nur 0, 1 und 2 gültige Indizes. Der Index 3 liegt bereits dahinter.`},{id:`reading-errors`,title:`Fehler lesen und eingrenzen`,minutes:10,body:`Eine Fehlermeldung ist ein Hinweis auf eine konkrete Stelle, kein Urteil über deine Fähigkeiten. Lies zuerst den Fehlertyp und die Nachricht, dann die angegebene Zeile in deinem Code. Ein ReferenceError kann auf einen unbekannten Variablennamen hinweisen. Groß- und Kleinschreibung zählen: preis und Preis sind verschiedene Namen. Vergleiche Verwendung und Deklaration Zeichen für Zeichen. Ändere zunächst nur die vermutete Ursache und führe den kleinen Ausschnitt erneut aus, damit du die Wirkung zuordnen kannst.`,why:`Systematisches Lesen spart wahllose Änderungen und macht Fehler behebbar.`,code:`const preis = 12;
console.log(preis);`,codeNote:`Das Beispiel läuft. Der Starter enthält absichtlich einen ReferenceError; die genaue Meldung hängt von der Runtime ab.`,task:`Lies Deklaration und Verwendung Zeichen für Zeichen: Welcher Name wird deklariert, welcher beim Ausgeben gelesen, und welche Fehlermeldung erwartest du? Nenne die kleinste Korrektur, ohne den Preis zu ändern. Optional: Korrigiere nur die Schreibweise in der zweiten Zeile und lies die Ausgabe voraus.`,starter:`const preis = 12;
console.log(Preis);`,solution:`const preis = 12;
console.log(preis); // Korrektur: dieselbe Schreibweise wie in der Deklaration`,explanation:`Deklariert ist preis mit kleinem Anfangsbuchstaben. Die zweite Zeile liest Preis mit großem P; dieser Name wurde nicht deklariert, also meldet JavaScript einen ReferenceError. Nach der Korrektur liest die Ausgabe dieselbe Variable preis, und der Wert 12 bleibt unverändert.`,question:`Was prüfst du bei „Preis is not defined“ zuerst?`,choices:[`Die Internetverbindung`,`Die Anzahl der Kommentare`,`Schreibweise und Deklaration von Preis`],answer:2,feedback:`Die Meldung betrifft einen nicht auflösbaren Namen. Prüfe zuerst, ob er korrekt deklariert und geschrieben wurde.`},{id:`first-function`,title:`Einen Ablauf selbst benennen`,minutes:10,body:`Eine eigene Funktion bündelt Anweisungen unter einem Namen. Mit function, einem Namen und runden Klammern legst du sie an. Ihr Körper steht zwischen geschweiften Klammern. Die Definition allein führt diesen Körper noch nicht aus. Erst ein Aufruf mit dem Namen und runden Klammern startet ihn. So kannst du denselben Ablauf mehrfach verwenden. Diese erste Funktion bekommt noch keine Eingaben und liefert kein eigenes Ergebnis zurück; sie führt lediglich ihre festgelegte Ausgabe aus.`,why:`Wiederkehrende Schritte brauchen nur noch eine gemeinsame Definition.`,code:`function begruessen() {
  console.log('Willkommen!');
}
begruessen();`,codeNote:`Browserkonsole oder Node.js. console.log bleibt der fertige Ausgabebefehl innerhalb deiner eigenen Funktion.`,task:`Lies Definition und Aufruf getrennt: Was geschieht beim Lesen der Definition allein, und was erst beim Aufruf hinweis? Sage die Ausgabe für einen Aufruf voraus. Optional: Füge einen zweiten Aufruf hinzu und verfolge, wie oft der Körper läuft.`,starter:`function hinweis() {
  console.log('Pause machen');
}
hinweis();`,solution:`function hinweis() {
  console.log('Pause machen');
}
hinweis();
hinweis(); // Vorhersage: Die Ausgabe erscheint zweimal`,explanation:`Die Definition legt nur fest, welche Anweisungen zum Namen hinweis gehören; sie gibt noch nichts aus. Jeder Aufruf startet den Körper erneut. Mit zwei Aufrufen erscheint „Pause machen“ daher zweimal, obwohl der Körper nur einmal geschrieben steht.`,question:`Wann läuft der Körper einer solchen Funktion?`,choices:[`Beim Aufruf`,`Nur beim Schreiben der Definition`,`Bei jedem Variablennamen`],answer:0,feedback:`Die Definition stellt die Funktion bereit. Ein Aufruf wie hinweis() startet ihre Anweisungen.`},{id:`parameters-return`,title:`Eingaben annehmen, Ergebnisse zurückgeben`,minutes:12,body:`Ein Parameter ist ein Name für eine Eingabe deiner Funktion. Er steht in den runden Klammern der Definition. Beim Aufruf setzt du dort einen konkreten Wert ein, das Argument. Mit return gibt die Funktion ein Ergebnis an die aufrufende Stelle zurück und beendet diesen Aufruf. Dieses Ergebnis kannst du speichern oder weiterverarbeiten. Eine Rückgabe ist keine Konsolenausgabe: console.log zeigt etwas an, während return einen Wert für das restliche Programm bereitstellt.`,why:`Eine Berechnung wird mit unterschiedlichen Eingaben wiederverwendbar und später gezielt testbar.`,code:`function verdoppeln(zahl) {
  return zahl * 2;
}
const ergebnis = verdoppeln(4);
console.log(ergebnis);`,codeNote:`Browserkonsole oder Node.js.`,task:`Verfolge den Aufruf brutto(100) durch die Funktion: Welcher Wert kommt als netto an, was liefert return an die Aufrufstelle, und welche Zeile macht das Ergebnis sichtbar? Sage die Ausgabe voraus. Optional: Ändere nur das Argument auf 50 und lies das neue Ergebnis begründet voraus.`,starter:`function brutto(netto) {
  return netto * 1.19;
}
console.log(brutto(100));`,solution:`function brutto(netto) {
  return netto * 1.19;
}
console.log(brutto(100)); // netto ist 100, return liefert 119, console.log zeigt 119`,explanation:`Beim Aufruf wird 100 zum Wert des Parameters netto. return beendet den Aufruf mit dem Wert 119; dieser Wert steht dann in der äußeren console.log-Anweisung und wird erst dort sichtbar. Parameter und Rückgabe transportieren den Wert, console.log zeigt ihn nur an.`,question:`Wozu dient return?`,choices:[`Zum automatischen Anzeigen`,`Zur Rückgabe an die aufrufende Stelle`,`Zum Umbenennen aller Variablen`],answer:1,feedback:`return liefert einen Wert und beendet den aktuellen Funktionsaufruf. Für eine sichtbare Ausgabe brauchst du weiterhin etwa console.log.`}]},{id:`core`,title:`JavaScript bewusst einsetzen`,level:`Aufbau`,icon:`🧩`,description:`Objekte, Referenzen, Datenverarbeitung und echte JavaScript-Module.`,lessons:[{id:`object-properties`,title:`Zusammengehörige Daten als Objekt`,minutes:10,body:`Ein Objekt fasst benannte Eigenschaften zusammen. Anders als bei einem Array greifst du nicht über eine nummerierte Position zu, sondern über einen passenden Namen. In geschweiften Klammern stehen Paare aus Schlüssel und Wert, getrennt durch einen Doppelpunkt. Mehrere Paare trennst du durch Kommas. Die Punktschreibweise liest eine Eigenschaft. Eine Eigenschaft kann wiederum Text, Zahl, Wahrheitswert oder eine Sammlung enthalten. Beginne mit wenigen Eigenschaften, die gemeinsam genau eine Sache beschreiben.`,why:`Ein Produkt braucht einen Namen und einen Preis, ohne dass ihre Zuordnung verloren geht.`,code:`const produkt = { name: 'Heft', preis: 3 };
console.log(produkt.name);
console.log(produkt.preis);`,codeNote:`Browserkonsole oder Node.js.`,task:`Lies das Objekt buch als Schlüssel-Wert-Paare: Welche Eigenschaft gehört zum Titel, welche zur Seitenzahl, und welche Ausgabe liefert buch.seiten? Prüfe auch, warum der Zugriff über den Namen sicherer zu lesen ist als über eine Position. Optional: Ändere nur die Seitenzahl und lies die neue Ausgabe voraus.`,starter:`const buch = { titel: 'JavaScript entdecken', seiten: 120 };
console.log(buch.seiten);`,solution:`const buch = { titel: 'JavaScript entdecken', seiten: 120 };
console.log(buch.seiten); // Vorhersage: 120`,explanation:`titel und seiten sind benannte Eigenschaften desselben Buches. Die Punktschreibweise buch.seiten sucht den Schlüssel seiten und liest seinen Wert 120. Anders als bei einer Liste hängt die Bedeutung nicht an einer nummerierten Position.`,question:`Wie liest du den Preis aus produkt?`,choices:[`produkt.preis`,`produkt[preis ohne Anführungszeichen]`,`preis.produkt`],answer:0,feedback:`Die Punktschreibweise nennt zuerst das Objekt und dann die Eigenschaft. Eine Alternative wäre produkt['preis'].`},{id:`reference-identity`,title:`Referenzen und gemeinsame Änderungen`,minutes:12,body:`Bei Objekten übernimmt eine Zuweisung keine unabhängige Kopie aller Inhalte. Zwei Variablen können auf dasselbe Objekt verweisen. Änderst du dann eine Eigenschaft über einen Namen, ist die Änderung auch über den anderen sichtbar. const verhindert nur eine neue Zuweisung an die Variable, nicht Änderungen am Objekt. Mit der Schreibweise { ...original } erzeugst du eine flache Kopie. Ihre direkten Eigenschaften werden übernommen; enthaltene Objekte bleiben allerdings gemeinsam referenziert.`,why:`Unbeabsichtigte gemeinsame Änderungen sind eine häufige Ursache schwer erklärbarer Programmfehler.`,code:`const original = { name: 'Ada' };
const alias = original;
alias.name = 'Grace';
console.log(original.name);`,codeNote:`Browserkonsole oder Node.js. Die drei Punkte sind hier die Spread-Syntax zum Kopieren direkter Eigenschaften.`,task:`Prüfe die Zeile kopie gleich original wie einen Review-Fund: Erzeugt sie eine zweite Kopie oder einen zweiten Namen für dasselbe Objekt? Sage die beiden Ausgaben voraus und benenne die Zeile, die original entgegen der Erwartung ändert. Optional: Ersetze nur diese Zuweisung durch eine flache Kopie und verfolge beide Werte erneut.`,starter:`const original = { preis: 3 };
const kopie = original;
kopie.preis = 5;
console.log(original.preis, kopie.preis);`,solution:`const original = { preis: 3 };
const kopie = { ...original };
kopie.preis = 5;
console.log(original.preis, kopie.preis); // Vorhersage: 3 und 5`,explanation:`Im Starter verweisen original und kopie auf dasselbe Objekt; kopie.preis gleich 5 ändert daher auch original und beide Ausgaben wären 5. Mit der Spread-Schreibweise entsteht eine neue flache Kopie: Nur ihre direkte Eigenschaft preis wird zu 5, original bleibt bei 3. Enthaltene Objekte würden bei einer flachen Kopie weiterhin gemeinsam sein.`,question:`Was schützt const bei einem Objekt?`,choices:[`Alle verschachtelten Eigenschaften`,`Die Bindung der Variable`,`Jede andere Referenz`],answer:1,feedback:`const verhindert beispielsweise original = einAnderesObjekt. original.preis = 5 bleibt erlaubt.`},{id:`array-transformations`,title:`Listen mit map und filter verarbeiten`,minutes:12,body:`Arrays bringen fertige Methoden für typische Aufgaben mit. map erzeugt für jeden Eintrag einen neuen Ergebniswert. filter behält nur Einträge, für die eine Prüfung true liefert. Beide Methoden erhalten eine Funktion, die sie für die Einträge aufrufen: einen Callback. Du kannst dafür eine bereits definierte Funktion übergeben, ohne sie selbst mit Klammern aufzurufen. Die Methoden erzeugen neue Arrays. Unsere Callbacks verändern ihre Eingaben nicht, damit die ursprüngliche Liste nachvollziehbar erhalten bleibt.`,why:`Preislisten und Suchergebnisse lassen sich mit klar benannten Verarbeitungsschritten aufbereiten.`,code:`function verdoppeln(zahl) {
  return zahl * 2;
}
const zahlen = [1, 2, 3];
const doppelte = zahlen.map(verdoppeln);
console.log(doppelte);`,codeNote:`Browserkonsole oder Node.js. map und filter sind Methoden von Arrays, keine zusätzlich installierten Bibliotheken.`,task:`Prüfe den Review-Vorschlag an jedem Eintrag von werte: Was liefert mindestensZehn für 4, 10 und 15 zurück, und was macht map mit diesen Ergebnissen, statt die Zahlen zu behalten? Sage die Ausgabe des Starters voraus, nenne die falsche Methode und den Grenzfall 10. Optional: Ersetze nur die Methode durch filter und verfolge die neue Liste.`,starter:`function mindestensZehn(zahl) {
  return zahl >= 10;
}
const werte = [4, 10, 15];
const auswahl = werte.map(mindestensZehn);
console.log(auswahl);`,solution:`function mindestensZehn(zahl) {
  return zahl >= 10;
}
const werte = [4, 10, 15];
const auswahl = werte.filter(mindestensZehn);
console.log(auswahl); // Vorhersage: [10, 15]`,explanation:`Die Prüffunktion liefert für 4 falsch, für 10 und 15 wahr. map verwandelt jeden Eintrag in genau dieses falsch oder wahr, also entstünde eine Liste aus Wahrheitswerten. filter behält dagegen die ursprünglichen Zahlen, deren Prüfung wahr ist; 10 ist wegen größer gleich enthalten, die Auswahl ist 10 und 15.`,question:`Warum steht bei filter(mindestensZehn) kein Aufruf hinter dem Namen?`,choices:[`Weil die Funktion nie läuft`,`Weil filter nur Texte annimmt`,`Weil filter die Funktion später selbst aufruft`],answer:2,feedback:`Übergeben wird die Funktion selbst. filter liefert bei seinen Aufrufen jeweils den aktuellen Eintrag.`},{id:`arrow-functions`,title:`Kurze Funktionen mit Pfeilschreibweise`,minutes:10,body:`Die Pfeilschreibweise ist eine weitere Art, eine Funktion zu erstellen. Links vom Pfeil stehen ihre Parameter, rechts steht der Körper. Bei genau einem Ausdruck ohne geschweifte Klammern wird dessen Wert direkt zurückgegeben. Mit geschweiften Klammern brauchst du für ein Ergebnis wieder return. Diese Form ist für kurze Callbacks üblich. Sie ist nicht überall mit einer normalen Funktion austauschbar, besonders beim Schlüsselwort this. Für unsere reinen Berechnungen spielt dieser Unterschied noch keine Rolle.`,why:`Du wirst Pfeilfunktionen in modernem JavaScript häufig lesen und möchtest ihre Rückgabe erkennen.`,code:`const preise = [3, 5];
const doppelte = preise.map((preis) => preis * 2);
console.log(doppelte);`,codeNote:`Browserkonsole oder Node.js. Eine Funktion ohne ausdrückliche oder implizite Rückgabe liefert undefined.`,task:`Lies den Callback als Reviewer: Wird zahl plus 1 nur berechnet oder auch zurückgegeben, und welche Liste sagst du für erhoeht voraus? Unterscheide dabei Blockkörper mit geschweiften Klammern von einem Ausdruckskörper ohne Klammern. Optional: Korrigiere nur den Callback mit return oder als Ausdruckskörper.`,starter:`const zahlen = [1, 4, 9];
const erhoeht = zahlen.map((zahl) => {
  zahl + 1;
});
console.log(erhoeht);`,solution:`const zahlen = [1, 4, 9];
const erhoeht = zahlen.map((zahl) => {
  return zahl + 1;
});
console.log(erhoeht); // Vorhersage: [2, 5, 10]`,explanation:`Im Starter steht zahl plus 1 als Anweisung im Block, aber ohne return. Der Ausdruck wird berechnet und verworfen; der Callback liefert undefined für jeden Eintrag. Mit return oder ohne Blockklammern als Ausdruckskörper wird der Wert dagegen zum Ergebnis von map.`,question:`Was liefert (zahl) => zahl * 2 bei der Eingabe 3?`,choices:[`6`,`undefined`,`zahl`],answer:0,feedback:`Ohne Blockklammern wird der Ausdruck rechts vom Pfeil automatisch zum Rückgabewert.`},{id:`missing-values`,title:`Fehlende Werte bewusst behandeln`,minutes:10,body:`JavaScript unterscheidet mehrere Arten von „nichts“. undefined entsteht etwa beim Lesen einer fehlenden Eigenschaft. null wird häufig bewusst als leerer Wert gesetzt. Die Zahl 0 und ein leerer Text sind dagegen vorhandene Werte. Der Operator ?? verwendet seinen rechten Ersatzwert nur dann, wenn links null oder undefined steht. Das unterscheidet ihn von ||, das auch bei 0, false und leerem Text ausweicht. Wähle die Regel nach der Bedeutung deiner Daten, nicht nach der kürzesten Schreibweise.`,why:`Eine gültige Menge von null Stück darf nicht versehentlich durch einen Standardwert ersetzt werden.`,code:`const einstellung = { menge: 0 };
console.log(einstellung.menge ?? 1);
console.log(einstellung.limit ?? 10);`,codeNote:`In aktuellen Browsern und aktuellen Node.js-Versionen ausführbar.`,task:`Prüfe den Vorschlag gegen zwei Fälle: limit ist ausdrücklich 0, und limit fehlt ganz. Welche Ausgabe liefert das Oder-Zeichen im ersten Fall, und warum widerspricht das dem Vertrag? Sage danach voraus, was der Nullish-Operator in beiden Fällen liefern muss.`,starter:`const optionen = { limit: 0 };
const limit = optionen.limit || 20;
console.log(limit);`,solution:`const optionen = { limit: 0 };
const limit = optionen.limit ?? 20;
console.log(limit); // Vorhersage: 0; fehlt limit ganz, wäre es undefined und der Ersatz 20`,explanation:`Das Oder-Zeichen weicht bei jedem falsy-Wert aus, also auch bei der vorhandenen Zahl 0; der Starter liefert 20 statt der gesetzten Grenze. Der Operator ?? weicht nur bei null oder undefined aus. Er erhält 0 und liefert nur bei fehlendem Wert den Ersatz 20.`,question:`Bei welchem linken Wert verwendet ?? den Ersatz?`,choices:[`0`,`undefined`,`''`],answer:1,feedback:`Nur null und undefined lösen den Ersatz aus. Auch leere Texte und false können gültige Eingaben sein.`},{id:`scope-closures`,title:`Gültigkeitsbereiche und Closures`,minutes:14,body:`Eine Variable ist nicht automatisch überall sichtbar. let und const gehören zum umgebenden Block; Parameter gehören zum Funktionsaufruf. Eine innere Funktion kann außerdem auf Variablen ihrer äußeren Funktion zugreifen. Dieser Zugriff bleibt erhalten, wenn die innere Funktion zurückgegeben wird. Das nennt man eine Closure. Jeder Aufruf der äußeren Funktion erzeugt dabei seinen eigenen Bereich. Damit kannst du eine Funktion mit einer festen Einstellung bauen, ohne diese Einstellung als globale Variable für das gesamte Programm abzulegen.`,why:`Unabhängige konfigurierte Funktionen vermeiden versehentlich geteilten globalen Zustand.`,code:`function mitAufschlag(aufschlag) {
  return (preis) => preis + aufschlag;
}
const mitVersand = mitAufschlag(3);
console.log(mitVersand(10));`,codeNote:`Browserkonsole oder Node.js. Die zurückgegebene Funktion behält Zugriff auf aufschlag.`,task:`Prüfe die innere Funktion auf ihren Gültigkeitsbereich: Benutzt sie den Parameter faktor aus mitFaktor oder einen festen Wert? Sage dreifach(4) für den Starter voraus und vergleiche mit der Erwartung aus dem Namen dreifach. Optional: Korrigiere nur den Ausdruck im Callback.`,starter:`function mitFaktor(faktor) {
  return (zahl) => zahl * 2;
}
const dreifach = mitFaktor(3);
console.log(dreifach(4));`,solution:`function mitFaktor(faktor) {
  return (zahl) => zahl * faktor;
}
const dreifach = mitFaktor(3);
console.log(dreifach(4)); // Vorhersage: 12`,explanation:`Der Starter ignoriert faktor und multipliziert fest mit 2; dreifach(4) wäre 8, nicht die Erwartung aus mitFaktor(3). In der Korrektur behält die zurückgegebene Funktion Zugriff auf den Parameter ihres eigenen Aufrufs, also auf faktor gleich 3. Jeder Aufruf von mitFaktor erzeugt dabei einen eigenen Bereich.`,question:`Was behält eine Closure?`,choices:[`Jede Variable des Computers`,`Nur ihren eigenen Quelltext`,`Zugriff auf ihren äußeren Gültigkeitsbereich`],answer:2,feedback:`Eine Closure verbindet eine Funktion mit ihrem umgebenden Gültigkeitsbereich, auch nach Ende des äußeren Aufrufs.`},{id:`es-modules`,title:`Code auf echte Module verteilen`,minutes:14,body:`Ein Modul ist eine Datei mit einem eigenen Gültigkeitsbereich. export macht ausgewählte Werte für andere Module verfügbar. import bindet diese Werte dort unter einem Namen ein. Ein relativer Pfad beginnt beispielsweise mit ./ und bezeichnet eine Nachbardatei. Benannte Exporte werden beim Import in geschweiften Klammern aufgeführt. So bleiben Hilfsdetails innerhalb einer Datei, während eine kleine öffentliche Schnittstelle sichtbar wird. In Node.js macht die Endung .mjs deutlich, dass die Datei als ECMAScript-Modul behandelt werden soll.`,why:`Getrennte Module halten wachsende Programme verständlich und machen Berechnungen wiederverwendbar.`,code:`// Datei: rechnen.mjs
export function doppelt(zahl) {
  return zahl * 2;
}

// Datei: start.mjs
import { doppelt } from './rechnen.mjs';
console.log(doppelt(5));`,codeNote:`Die beiden Abschnitte als getrennte Dateien im selben Ordner speichern. In Node.js mit node start.mjs ausführen, nicht gemeinsam in eine Konsole kopieren.`,task:`Prüfe beide Dateiabschnitte als Vertrag zwischen den Modulen: Wird halbieren bereitgestellt oder nur definiert, und kann start.mjs den Namen deshalb finden? Benenne das fehlende Wort und sage die Ausgabe nach der Korrektur voraus. Optional: Korrigiere nur die Exportzeile in rechnen.mjs.`,starter:`// Datei: rechnen.mjs
function halbieren(zahl) {
  return zahl / 2;
}

// Datei: start.mjs
import { halbieren } from './rechnen.mjs';
console.log(halbieren(10));`,solution:`// Datei: rechnen.mjs
export function halbieren(zahl) {
  return zahl / 2;
}

// Datei: start.mjs
import { halbieren } from './rechnen.mjs';
console.log(halbieren(10)); // Vorhersage: 5`,explanation:`Im Starter existiert halbieren nur innerhalb von rechnen.mjs; ohne export kann der benannte Import den Namen dort nicht finden. Mit export stellt die Datei genau diesen Namen bereit. Der Import in start.mjs nennt denselben Namen und den relativen Pfad, danach liefert halbieren(10) den Wert 5.`,question:`Was bedeutet ./rechnen.mjs in diesem Beispiel?`,choices:[`Eine Datei im selben Ordner`,`Ein Paket aus dem Internet`,`Eine globale Variable`],answer:0,feedback:`./ beginnt einen relativen Pfad vom importierenden Modul aus. Die Datei muss dort tatsächlich vorhanden sein.`},{id:`json-boundary`,title:`JSON ist Text, kein Objekt`,minutes:12,body:`JSON ist ein Textformat zum Austausch von Daten. Es ähnelt JavaScript-Objekten, verlangt aber beispielsweise doppelte Anführungszeichen für Eigenschaftsnamen. JSON.parse wandelt gültigen JSON-Text in JavaScript-Werte um. JSON.stringify erzeugt umgekehrt einen JSON-Text. Funktionen gehören nicht zum JSON-Datenmodell. Eine erfolgreiche Umwandlung garantiert außerdem noch keine fachlich passenden Daten: Ein Preis kann im Text weiterhin als falscher Typ stehen. Trenne deshalb das Lesen des Formats von der Prüfung der erwarteten Inhalte.`,why:`Gespeicherte Einstellungen und API-Antworten werden häufig als JSON transportiert.`,code:`const text = '{"name":"Heft","preis":3}';
const produkt = JSON.parse(text);
console.log(produkt.preis);
console.log(JSON.stringify(produkt));`,codeNote:`Browserkonsole oder Node.js. Ungültiger JSON-Text löst einen Fehler aus; gezieltes Abfangen folgt im nächsten Track.`,task:`Lies den JSON-Text und die Typen nach parse genau: Steht menge im Text als Zahl oder als Text, und was geschieht bei daten.menge plus 1 jeweils? Sage die Ausgabe des Starters voraus, benenne die ungesicherte Annahme und einen Prüfpunkt vor dem Rechnen.`,starter:`const text = '{"menge":"2"}';
const daten = JSON.parse(text);
daten.menge = daten.menge + 1;
console.log(JSON.stringify(daten));`,solution:`const text = '{"menge":"2"}';
const daten = JSON.parse(text);
if (typeof daten.menge !== 'number' || !Number.isFinite(daten.menge)) {
  throw new TypeError('menge muss eine endliche Zahl sein');
}
daten.menge = daten.menge + 1;
console.log(JSON.stringify(daten));`,explanation:`Im JSON-Text steht 2 in Anführungszeichen, also ist menge nach parse ein Text. Das Pluszeichen verbindet dann Text und ergibt den Text 21, nicht die Zahl 3. parse garantiert nur gültigen JSON-Text, nicht die fachlich erwarteten Typen; deshalb muss die Zahl vor dem Rechnen geprüft werden, bevor stringify überhaupt einen neuen Text erzeugen darf.`,question:`Was garantiert JSON.parse bei Erfolg?`,choices:[`Dass jedes Feld fachlich richtig ist`,`Dass der Text gültiges JSON war`,`Dass alle Zahlen positiv sind`],answer:1,feedback:`Das Format wurde gelesen. Welche Felder vorhanden sein müssen und welche Werte erlaubt sind, muss dein Programm prüfen.`}]},{id:`runtime`,title:`Laufzeit, Fehler und Schnittstellen`,level:`Fortgeschritten`,icon:`⚙️`,description:`Prüfbare Verträge, asynchrone Abläufe und verlässliche API-Grenzen.`,lessons:[{id:`input-contracts`,title:`Eingaben an der Grenze prüfen`,minutes:12,body:`Eine Funktion wird leichter benutzbar, wenn ihre erlaubten Eingaben klar sind. typeof prüft den grundlegenden JavaScript-Typ, Number.isFinite erkennt endliche Zahlen ohne Umwandlung von Text. Schlägt eine Voraussetzung fehl, kannst du mit throw new TypeError einen aussagekräftigen Fehler auslösen. Der normale Rückgabewert bleibt dadurch für den Erfolgsfall reserviert. Prüfe fremde Daten möglichst an der Eintrittsstelle. Innerhalb des bereits geprüften Ablaufs musst du dieselbe Bedingung dann nicht wahllos immer wieder einbauen.`,why:`Ungültige Eingaben sollen nahe an ihrer Ursache auffallen statt später falsche Ergebnisse zu erzeugen.`,code:`function doppelt(zahl) {
  if (!Number.isFinite(zahl)) {
    throw new TypeError('zahl muss endlich sein');
  }
  return zahl * 2;
}
console.log(doppelt(4));`,codeNote:`Browserkonsole oder Node.js. Das Beispiel verwendet gültige Daten; ein ausgelöster Fehler beendet ohne Behandlung den aktuellen Ablauf.`,task:`Prüfe die Funktion an der Eingabegrenze: Was liefert quadrat für eine endliche Zahl, und welche Eingaben wie Zahlentext, NaN oder Infinity rutschen ohne Prüfung durch die Multiplikation? Sage für Text und für Infinity das unerwünschte Verhalten voraus und benenne die fehlende Prüfung.`,starter:`function quadrat(zahl) {
  return zahl * zahl;
}
console.log(quadrat(3));`,solution:`function quadrat(zahl) {
  if (!Number.isFinite(zahl)) {
    throw new TypeError('zahl muss eine endliche Zahl sein');
  }
  return zahl * zahl;
}
console.log(quadrat(3)); // Vorhersage: 9`,explanation:`Ohne Prüfung würde der Zahlentext 3 durch die Multiplikation zu 9 umgewandelt und Infinity zu einem unendlichen Ergebnis; beides sähe wie ein gültiges Rechenergebnis aus, verletzt aber den Vertrag. Number.isFinite prüft ohne Umwandlung und lehnt Zahlentext, NaN und Infinity ab. Erst nach dieser Grenze darf multipliziert werden; quadrat(3) liefert daher 9, während ungültige Eingaben den TypeError an ihrer Ursache auslösen.`,question:`Was ergibt Number.isFinite('3')?`,choices:[`3`,`true`,`false`],answer:2,feedback:`Diese Prüfung wandelt Text nicht um. Der String '3' ist deshalb keine akzeptierte endliche Zahl.`},{id:`handling-errors`,title:`Fehler gezielt behandeln`,minutes:12,body:`try umschließt einen Abschnitt, in dem ein Fehler auftreten kann. Wird dort ein Fehler ausgelöst, springt die Ausführung in den zugehörigen catch-Block. Dessen Parameter enthält den Fehler. Nutze das Abfangen für eine konkrete Reaktion, etwa eine verständliche Meldung oder einen ausdrücklich erlaubten Ersatz. Ein leerer catch-Block versteckt dagegen Probleme. Halte den try-Abschnitt klein und unterscheide erwartete Fehler von unerwarteten. Unerwartete Fehler kannst du mit throw weiterreichen, damit ihre Ursache nicht verloren geht.`,why:`Ein beschädigter Datentext braucht eine hilfreiche Reaktion statt eines stillschweigend falschen Ergebnisses.`,code:`try {
  const daten = JSON.parse('{kaputt}');
  console.log(daten);
} catch (fehler) {
  if (!(fehler instanceof SyntaxError)) throw fehler;
  console.log('Der Text ist kein gültiges JSON.');
}`,codeNote:`Browserkonsole oder Node.js. instanceof prüft hier die Fehlerklasse; der absichtliche SyntaxError wird behandelt.`,task:`Lies try und catch wie eine Fehlerentscheidung: Welche Fehlerklasse entsteht bei diesem Text, und welche anderen Fehler würde ein allgemeiner catch fälschlich als JSON-Fehler ausgeben? Sage die Ausgabe für den Starter voraus und benenne die Prüfung, die erwartete von unerwarteten Fehlern trennt.`,starter:`const text = '{';
try {
  console.log(JSON.parse(text));
} catch (fehler) {
  console.log('Bitte JSON korrigieren');
}`,solution:`const text = '{';
try {
  console.log(JSON.parse(text));
} catch (fehler) {
  if (!(fehler instanceof SyntaxError)) throw fehler;
  console.log('Bitte JSON korrigieren');
}`,explanation:`Der Text mit nur einer öffnenden Klammer ist ungültiges JSON und erzeugt einen SyntaxError; dafür ist die Meldung im catch vorgesehen. Ein allgemeiner catch würde aber auch unerwartete Fehler verschlucken. Die Prüfung mit instanceof behandelt nur den SyntaxError gezielt und reicht alles andere mit throw weiter.`,question:`Warum ist ein leerer catch-Block problematisch?`,choices:[`Er kann Fehler unsichtbar machen`,`Er wiederholt try automatisch`,`Er verhindert jedes Modul`],answer:0,feedback:`Ohne Reaktion oder Weitergabe fehlt später der Hinweis, warum der Ablauf nicht erfolgreich war.`},{id:`node-tests`,title:`Verhalten mit echten Tests festhalten`,minutes:15,body:`Ein Test beschreibt eine überprüfbare Erwartung an beobachtbares Verhalten. Node.js enthält dafür einen Testläufer und ein Modul für Zusicherungen. test erhält einen beschreibenden Namen und eine Funktion. assert.equal vergleicht tatsächlichen und erwarteten Wert; assert.throws prüft einen erwarteten Fehler. Besonders nützlich sind Normalfälle, Grenzwerte und ungültige Eingaben. Schreibe Erwartungen aus der fachlichen Regel ab, nicht aus der Implementierung. Ein bestandener Test zeigt nur, dass die tatsächlich geprüften Fälle passen.`,why:`Tests machen Änderungen überprüfbar und bewahren wichtige Regeln vor unbeabsichtigten Regressionen.`,code:`import test from 'node:test';
import assert from 'node:assert/strict';

function versand(summe) {
  return summe >= 50 ? 0 : 5;
}

test('Versand ist ab 50 kostenlos', () => {
  assert.equal(versand(50), 0);
});`,codeNote:`Als versand.test.mjs speichern und mit einer aktuellen Node.js-LTS-Version über node --test versand.test.mjs starten. bedingung ? a : b ist die Ausdrucksform von if/else.`,task:`Lies den Test als Spezifikation: Welche Eingabe ist abgedeckt, welche Seite der Grenze fehlt, und welchen Versandwert verlangt die Regel für 49? Sage voraus, welche versehentliche Grenzänderung der vorhandene Test nicht erkennen würde. Optional: Ergänze nur den Testfall für 49.`,starter:`import test from 'node:test';
import assert from 'node:assert/strict';
function versand(summe) {
  return summe >= 50 ? 0 : 5;
}
test('Versand ist ab 50 kostenlos', () => {
  assert.equal(versand(50), 0);
});`,solution:`import test from 'node:test';
import assert from 'node:assert/strict';
function versand(summe) {
  return summe >= 50 ? 0 : 5;
}
test('Versand ist ab 50 kostenlos', () => {
  assert.equal(versand(50), 0);
});
test('Unter 50 kostet Versand 5', () => {
  assert.equal(versand(49), 5);
});`,explanation:`Der vorhandene Test prüft nur den Wert auf der Grenze: 50 erhält keinen Versand. Für 49 ist die Bedingung falsch, also verlangt die Regel 5 Euro. Zusammen erkennen 49 und 50 eine Verschiebung der Grenze in beide Richtungen, während ein einzelner Fall nur eine Seite sichert.`,question:`Welcher zusätzliche Wert prüft die Grenze ab 50 besonders sinnvoll?`,choices:[`Nur nochmals 50`,`49`,`Ein beliebiger Kommentar`],answer:1,feedback:`Ein Wert direkt unter der Grenze ergänzt den Wert auf der Grenze und prüft den anderen Entscheidungsweg.`},{id:`promises-await`,title:`Ergebnisse mit Promise und await`,minutes:14,body:`Ein Promise steht für ein Ergebnis, das bereitstehen oder später eintreffen kann. Es wird entweder erfüllt oder abgelehnt. Eine async-Funktion liefert immer ein Promise. Mit await wartest du innerhalb dieser Funktion auf dessen Ergebnis, ohne den gesamten JavaScript-Ablauf anzuhalten. Nach erfolgreicher Erfüllung bekommst du den Wert; eine Ablehnung verhält sich an dieser Stelle wie ein geworfener Fehler. Ein try mit catch kann diesen Fehler behandeln. Zunächst üben wir mit lokalen Daten statt mit Netzwerkzugriffen.`,why:`Dateizugriffe und Serveranfragen brauchen dieselbe verständliche Struktur für verzögerte Ergebnisse.`,code:`async function ladeName() {
  return 'Ada';
}
async function starten() {
  const name = await ladeName();
  console.log(name);
}
starten().catch((fehler) => console.error(fehler.message));`,codeNote:`Aktueller Browser oder Node.js. Die Daten sind lokal; async bedeutet nicht automatisch Netzwerkzugriff oder parallele CPU-Arbeit.`,task:`Verfolge den Typ von punkte durch anzeigen: Enthält die Variable den Zahlenwert oder ein Promise, und an welcher Zeile fehlt das Warten? Sage voraus, welcher Wert deshalb nicht als Zahl erscheint und was nach dem Hinzufügen von await ausgegeben wird.`,starter:`async function ladePunkte() {
  return 42;
}
async function anzeigen() {
  const punkte = ladePunkte();
  console.log(punkte);
}
anzeigen().catch((fehler) => console.error(fehler.message));`,solution:`async function ladePunkte() {
  return 42;
}
async function anzeigen() {
  const punkte = await ladePunkte();
  console.log(punkte); // Vorhersage: 42
}
anzeigen().catch((fehler) => console.error(fehler.message));`,explanation:`Der Aufruf einer async-Funktion liefert immer ein Promise, auch wenn im Körper nur return 42 steht. Ohne await enthält punkte deshalb dieses Promise und nicht die Zahl. Mit await wartet anzeigen auf die Erfüllung und erhält den Wert 42 für die Ausgabe.`,question:`Was liefert der Aufruf einer async-Funktion immer?`,choices:[`Sofort den endgültigen Zahlenwert`,`Einen neuen Betriebssystem-Thread`,`Ein Promise`],answer:2,feedback:`Auch ein einfaches return 42 wird bei async als erfülltes Promise verfügbar.`},{id:`event-loop-order`,title:`Die Reihenfolge im Eventloop verstehen`,minutes:14,body:`JavaScript führt den aktuellen synchronen Abschnitt zunächst zu Ende. Reaktionen auf erfüllte Promises kommen danach als Microtasks an die Reihe. Timer-Callbacks werden in einem späteren Schritt verarbeitet. Ein Timer mit null Millisekunden bedeutet deshalb nicht „sofort“ und garantiert auch keine exakt gemessene Wartezeit. Dieses Modell hilft dir, Ausgaben vorherzusagen. Ein langer synchroner Ablauf blockiert weiterhin die Verarbeitung weiterer Aufgaben. async allein verwandelt eine aufwendige Berechnung also nicht in Arbeit auf einem anderen Thread.`,why:`Reihenfolgefehler werden verständlicher, wenn du planst, wann ein Callback überhaupt laufen kann.`,code:`console.log('A');
setTimeout(() => console.log('D'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('B');`,codeNote:`In einem frischen Browser- oder Node.js-Skript ausführen. Für dieses Beispiel lautet die Reihenfolge A, B, C, D.`,task:`Sage die Reihenfolge aller drei Ausgaben voraus: Welche Zeilen laufen im sofortigen synchronen Abschnitt, und wann läuft die Promise-Reaktion relativ zu ihnen? Vergleiche gedanklich mit einem Timer mit 0 Millisekunden aus dem Beispiel oben.`,starter:`console.log('Start');
Promise.resolve().then(() => console.log('später'));
console.log('Ende');`,solution:`console.log('Start');
Promise.resolve().then(() => console.log('später'));
console.log('Ende'); // Reihenfolge: Start, Ende, später`,explanation:`Die beiden direkten console.log-Zeilen gehören zum synchronen Abschnitt und laufen zuerst zu Ende. then registriert die Reaktion nur; auch bei einem bereits erfüllten Promise läuft sie als Microtask erst danach. Deshalb erscheint später nach Ende, obwohl seine Zeile im Code davor steht.`,question:`Was bedeutet setTimeout(callback, 0)?`,choices:[`Den Callback für einen späteren Schritt einplanen`,`Den Callback synchron ausführen`,`Eine exakte Zeitgarantie geben`],answer:0,feedback:`Der aktuelle Abschnitt und anstehende Microtasks haben Vorrang. Null ist keine Garantie für sofortige Ausführung.`},{id:`async-composition`,title:`Unabhängige Aufgaben gemeinsam starten`,minutes:14,body:`Zwei unabhängige asynchrone Aufgaben müssen nicht nacheinander gestartet werden. Promise.all nimmt mehrere Promises entgegen und liefert ein Promise für ihre gemeinsamen Ergebnisse. Die Ergebnisreihenfolge entspricht der Eingabereihenfolge, nicht der Reihenfolge des Fertigwerdens. Wird eines abgelehnt, wird auch das gemeinsame Promise abgelehnt. Bereits gestartete Aufgaben werden dadurch nicht automatisch abgebrochen. Verwende diese Form nur, wenn die zweite Aufgabe nicht auf dem Ergebnis der ersten aufbaut und die Menge gleichzeitig gestarteter Arbeit überschaubar bleibt.`,why:`Unabhängiges Laden kann Wartezeit reduzieren, ohne Ergebnisse durcheinanderzubringen.`,code:`async function ladeName() { return 'Ada'; }
async function ladePunkte() { return 42; }
async function anzeigen() {
  const ergebnisse = await Promise.all([ladeName(), ladePunkte()]);
  console.log(ergebnisse[0], ergebnisse[1]);
}
anzeigen().catch((fehler) => console.error(fehler.message));`,codeNote:`Browser oder Node.js. Lokale async-Funktionen simulieren die Schnittstellen, ohne echte Verzögerung oder Netz.`,task:`Prüfe die Reihenfolge im Array von Promise.all gegen die Beschriftungen der Ausgabe: Welcher Wert steht an Index 0, welcher an Index 1, und welche Beschriftung ist dadurch falsch? Sage beide Ausgaben voraus. Optional: Bringe nur die Reihenfolge der Aufrufe mit den Beschriftungen in Übereinstimmung.`,starter:`async function ladePreis() { return 20; }
async function ladeVersand() { return 5; }
async function gesamt() {
  const werte = await Promise.all([ladeVersand(), ladePreis()]);
  console.log('Preis:', werte[0], 'Versand:', werte[1]);
}
gesamt().catch((fehler) => console.error(fehler.message));`,solution:`async function ladePreis() { return 20; }
async function ladeVersand() { return 5; }
async function gesamt() {
  const werte = await Promise.all([ladePreis(), ladeVersand()]);
  console.log('Preis:', werte[0], 'Versand:', werte[1]); // Vorhersage: Preis 20, Versand 5
}
gesamt().catch((fehler) => console.error(fehler.message));`,explanation:`Promise.all behält die Reihenfolge der Eingaben, nicht die Reihenfolge des Fertigwerdens. Im Starter steht deshalb der Versandwert 5 an Index 0 und wird fälschlich als Preis beschriftet. Nach der Umstellung passen Index und Bedeutung zusammen: Preis 20 an Index 0, Versand 5 an Index 1.`,question:`Bricht Promise.all bei einer Ablehnung automatisch alle anderen Aufgaben ab?`,choices:[`Ja, immer`,`Nein`,`Nur Aufgaben an geraden Indizes`],answer:1,feedback:`Die gemeinsame Erwartung schlägt fehl, aber gestartete Aufgaben laufen ohne eigenen Abbruchmechanismus weiter.`},{id:`api-response-validation`,title:`Eine API-Antwort nicht blind übernehmen`,minutes:16,body:`Eine API ist eine vereinbarte Schnittstelle zwischen Programmen. Bei HTTP-Anfragen liefert fetch zunächst eine Antwort mit Statusinformationen. Auch ein HTTP-Fehler wie 404 kann zu einem erfüllten Promise führen; deshalb prüfst du response.ok. Danach liest du den JSON-Inhalt und prüfst dessen Form. Diese Schritte beantworten verschiedene Fragen: War die Anfrage erfolgreich, war der Text lesbar, passen die Daten? Eine übergebene Anfragefunktion ermöglicht lokale Übungen und Tests, ohne dafür einen echten Server zu benötigen.`,why:`Eine technisch empfangene Antwort ist noch kein gültiger Datensatz für deine Anwendung.`,code:`async function ladePreis(anfrage) {
  const antwort = await anfrage('/preis');
  if (!antwort.ok) throw new Error('HTTP ' + antwort.status);
  const daten = await antwort.json();
  if (daten === null || typeof daten !== 'object' || !Number.isFinite(daten.preis)) {
    throw new TypeError('Ungültiger Preis');
  }
  return daten.preis;
}
const lokal = async () => ({ ok: true, status: 200, json: async () => ({ preis: 12 }) });
ladePreis(lokal).then(console.log).catch((fehler) => console.error(fehler.message));`,codeNote:`Browser oder Node.js, ohne Netzwerk: lokal ersetzt hier fetch. Für echte HTTP-Anfragen braucht es eine passende URL und eine Runtime mit fetch.`,task:`Lies ladePreis als drei Tore: erst Status, dann lesbares JSON, dann Datenform. Welche Antworten kommen durch den Starter, obwohl preis fehlt, null ist oder als Text statt Zahl kommt? Sage das Ergebnis für die lokale Antwort voraus und nenne das fehlende Tor vor der Rückgabe.`,starter:`async function ladePreis(anfrage) {
  const antwort = await anfrage('/preis');
  if (!antwort.ok) throw new Error('HTTP ' + antwort.status);
  const daten = await antwort.json();
  return daten.preis;
}
const lokal = async () => ({ ok: true, status: 200, json: async () => ({ preis: 12 }) });
ladePreis(lokal).then(console.log).catch((fehler) => console.error(fehler.message));`,solution:`async function ladePreis(anfrage) {
  const antwort = await anfrage('/preis');
  if (!antwort.ok) throw new Error('HTTP ' + antwort.status);
  const daten = await antwort.json();
  if (daten === null || typeof daten !== 'object' || !Number.isFinite(daten.preis)) {
    throw new TypeError('Ungültiger Preis');
  }
  return daten.preis;
}
const lokal = async () => ({ ok: true, status: 200, json: async () => ({ preis: 12 }) });
ladePreis(lokal).then(console.log).catch((fehler) => console.error(fehler.message));`,explanation:`Die lokale Antwort besteht alle Tore und liefert den Preis 12. Ohne das dritte Tor würde ein fehlender Preis als undefined durchrutschen und ein Textpreis als Text weitergegeben, obwohl die Funktion eine Zahl verspricht. Die Prüfung mit dem Oder-Zeichen stoppt bei null bereits, bevor preis gelesen wird; erst ein Objekt mit endlicher Zahl erreicht die Rückgabe.`,question:`Warum genügt ein erfülltes fetch-Promise nicht?`,choices:[`Weil JSON immer falsch ist`,`Weil Promises keine Daten enthalten`,`Weil auch HTTP-Fehler eine Antwort liefern können`],answer:2,feedback:`Prüfe Status und Datenform getrennt. Ein empfangenes HTTP-Ergebnis kann beispielsweise den Status 404 besitzen.`},{id:`async-race-results`,title:`Veraltete Ergebnisse erkennen`,minutes:16,body:`Bei mehreren gestarteten Anfragen kann eine ältere Anfrage später fertig werden als eine neuere. Wenn beide ungeprüft dieselbe Anzeige ersetzen, erscheint plötzlich wieder der alte Stand. Eine fortlaufende Nummer kann festhalten, welcher Auftrag aktuell ist. Jeder Aufruf merkt sich seine Nummer und prüft sie nach await erneut. Nur das weiterhin aktuelle Ergebnis wird übernommen. Das verhindert veraltete Veröffentlichungen, beendet aber nicht die alte Arbeit. Ein echter Abbruch wäre eine zusätzliche Fähigkeit der verwendeten Schnittstelle.`,why:`Suchfelder und Vorschauen sollen den neuesten Wunsch anzeigen, nicht das zufällig letzte Ergebnis.`,code:`let aktuell = 0;
async function anzeigen(laden) {
  const nummer = aktuell + 1;
  aktuell = nummer;
  const text = await laden();
  if (nummer === aktuell) console.log(text);
}
Promise.all([
  anzeigen(async () => 'alt'),
  anzeigen(async () => 'neu'),
]).catch((fehler) => console.error(fehler.message));`,codeNote:`Browser oder Node.js. Beide Aufrufe starten synchron vor den await-Fortsetzungen; hier wird nur neu veröffentlicht.`,task:`Verfolge nummer und aktuell über beide Aufrufe hinweg: Welche Nummer merkt sich der ältere Aufruf, welche der neuere, und was gibt der Starter aus? Sage dann voraus, welche Ausgabe die Nummernprüfung erlaubt und welche sie unterdrückt. Beachte dabei, was die Prüfung nicht leistet.`,starter:`let aktuell = 0;
async function anzeigen(laden) {
  const nummer = aktuell + 1;
  aktuell = nummer;
  const text = await laden();
  console.log(text);
}
Promise.all([
  anzeigen(async () => 'alt'),
  anzeigen(async () => 'neu'),
]).catch((fehler) => console.error(fehler.message));`,solution:`let aktuell = 0;
async function anzeigen(laden) {
  const nummer = aktuell + 1;
  aktuell = nummer;
  const text = await laden();
  if (nummer === aktuell) console.log(text);
}
Promise.all([
  anzeigen(async () => 'alt'),
  anzeigen(async () => 'neu'),
]).catch((fehler) => console.error(fehler.message)); // Vorhersage: nur neu wird ausgegeben`,explanation:`Der ältere Aufruf merkt sich Nummer 1, der neuere erhöht aktuell auf 2. Ohne Prüfung erscheinen beide Ergebnisse in der Reihenfolge ihres Eintreffens. Mit Prüfung darf nur der Aufruf veröffentlichen, dessen Nummer noch mit aktuell übereinstimmt; das ältere Ergebnis wird verworfen, aber seine Arbeit wird dadurch nicht abgebrochen.`,question:`Was bewirkt die Nummernprüfung?`,choices:[`Sie verhindert veraltete Ausgaben`,`Sie beendet jede ältere Anfrage`,`Sie garantiert die Fertigstellungsreihenfolge`],answer:0,feedback:`Die Prüfung steuert nur die Übernahme des Ergebnisses. Die zugrunde liegende ältere Aufgabe wird nicht automatisch abgebrochen.`}]},{id:`professional`,title:`Professionell ändern und liefern`,level:`Praxis`,icon:`🛠️`,description:`Verträge, aussagekräftige Prüfungen, KI-Reviews und ein eigenes Abschlussprojekt.`,lessons:[{id:`pure-domain-logic`,title:`Berechnung von Ein- und Ausgabe trennen`,minutes:14,body:`Eine reine Funktion berechnet ihr Ergebnis ausschließlich aus ihren Eingaben und verändert nichts außerhalb ihres Aufrufs. Dadurch kannst du dieselbe Logik in einer Konsole, einer Webseite oder einem Test verwenden. Die äußere Schicht übernimmt das Laden und Anzeigen, die innere Funktion die fachliche Regel. Vermeide dafür versteckte Abhängigkeiten von globalen Variablen, aktueller Uhrzeit oder zufälligen Werten. Wenn eine solche Information nötig ist, übergib sie ausdrücklich. Diese Trennung braucht keine große Klassenhierarchie und keine zusätzliche Bibliothek.`,why:`Fachliche Regeln werden leichter prüfbar, wenn sie nicht gleichzeitig Daten laden oder Anzeigen verändern.`,code:`function gesamt(preise) {
  let summe = 0;
  for (let i = 0; i < preise.length; i = i + 1) {
    summe = summe + preise[i];
  }
  return summe;
}
console.log(gesamt([3, 5]));`,codeNote:`Browser oder Node.js. Vertrag: preise enthält bereits geprüfte, endliche Zahlen.`,task:`Prüfe endpreis auf versteckte Eingaben: Welche Werte stehen im Aufruf und welche kommen von außen, sodass eine globale Änderung das Ergebnis ohne Codeänderung an der Funktion verändert? Sage die Wirkung einer anderen globalen Einstellung voraus und nenne die explizite Alternative.`,starter:`const rabatt = 2;
function endpreis(preis) {
  return preis - rabatt;
}
console.log(endpreis(10));`,solution:`function endpreis(preis, rabatt) {
  return preis - rabatt;
}
console.log(endpreis(10, 2)); // Vorhersage: 8`,explanation:`Im Starter hängt das Ergebnis von der globalen Variable rabatt ab: Mit dem Wert 2 liefert der Aufruf 8, mit einem anderen globalen Wert änderte sich die Ausgabe, ohne dass der Aufruf es zeigt. In der Korrektur stehen beide benötigten Werte im Aufruf; endpreis(10, 2) liefert unabhängig von globalen Einstellungen immer 8.`,question:`Welche Eigenschaft erleichtert das Testen einer Berechnung?`,choices:[`Eine versteckte globale Einstellung`,`Alle benötigten Werte als Eingaben`,`Eine Netzwerkanfrage in jeder Addition`],answer:1,feedback:`Explizite Eingaben machen Voraussetzungen sichtbar. Der Test muss keine fremden globalen Zustände vorbereiten.`},{id:`behavior-contract-tests`,title:`Grenzen und Eigenschaften prüfen`,minutes:18,body:`Einzelne Beispiele sind wichtig, beschreiben aber nicht immer die gesamte Regel. Ergänze Eigenschaften, die für viele gültige Eingaben gelten sollen. Bei einem nichtnegativen Rabatt darf der Endpreis beispielsweise nicht unter null fallen und nicht über dem Ausgangspreis liegen. Prüfe zusätzlich konkrete Grenzfälle, damit eine nutzlose Funktion, die immer null liefert, nicht durchrutscht. Kleine systematische Schleifen sind ein Einstieg; spezialisierte Property-Test-Werkzeuge erzeugen später mehr Fälle und verkleinern gefundene Gegenbeispiele. Beides ersetzt keinen klar formulierten Vertrag.`,why:`Kombinierte Beispiel- und Eigenschaftstests entdecken Fehler, die ein einzelner glücklicher Fall verdeckt.`,code:`import test from 'node:test';
import assert from 'node:assert/strict';
function endpreis(preis, rabatt) {
  return Math.max(0, preis - rabatt);
}
test('Rabatt macht Preise nicht negativ', () => {
  for (let rabatt = 0; rabatt <= 20; rabatt = rabatt + 1) {
    assert.ok(endpreis(10, rabatt) >= 0);
  }
  assert.equal(endpreis(10, 3), 7);
});`,codeNote:`Als rabatt.test.mjs speichern; node --test rabatt.test.mjs mit aktuellem Node.js ausführen. Math.max wählt den größten Wert, assert.ok erwartet einen wahren Wert.`,task:`Lies den Test als Vertrag mit Lücken: Welche Eigenschaft prüft die Schleife für Rabatte von 0 bis 20 schon, welche obere Grenze fehlt, und warum reicht der Wertebereich allein nicht? Sage voraus, ob eine Funktion, die immer 0 liefert, alle vorhandenen Prüfungen bestehen würde. Optional: Ergänze nur die fehlende Grenzprüfung.`,starter:`import test from 'node:test';
import assert from 'node:assert/strict';
function endpreis(preis, rabatt) {
  return Math.max(0, preis - rabatt);
}
test('Endpreis bleibt innerhalb der Grenzen', () => {
  for (let rabatt = 0; rabatt <= 20; rabatt = rabatt + 1) {
    const ergebnis = endpreis(10, rabatt);
    assert.ok(ergebnis >= 0);
  }
  assert.equal(endpreis(10, 3), 7);
});`,solution:`import test from 'node:test';
import assert from 'node:assert/strict';
function endpreis(preis, rabatt) {
  return Math.max(0, preis - rabatt);
}
test('Endpreis bleibt innerhalb der Grenzen', () => {
  for (let rabatt = 0; rabatt <= 20; rabatt = rabatt + 1) {
    const ergebnis = endpreis(10, rabatt);
    assert.ok(ergebnis >= 0);
    assert.ok(ergebnis <= 10);
  }
  assert.equal(endpreis(10, 3), 7);
});`,explanation:`Die Schleife sichert nur die untere Grenze: Kein Rabatt darf den Endpreis unter 0 drücken. Die fehlende obere Grenze verlangt zusätzlich, dass das Ergebnis höchstens dem Ausgangspreis 10 entspricht. Der konkrete Fall 10 minus 3 gleich 7 verhindert dabei, dass eine nutzlose Funktion, die immer 0 liefert, als richtig gilt.`,question:`Warum ergänzt der Test den konkreten Fall mit Ergebnis 7?`,choices:[`Damit die Schleife schneller wird`,`Damit keine Eingaben mehr nötig sind`,`Damit „immer 0“ nicht alle Prüfungen besteht`],answer:2,feedback:`Ein erlaubter Wertebereich allein beschreibt die Berechnung nicht vollständig. Ein konkretes erwartetes Ergebnis stärkt den Vertrag.`},{id:`ai-change-review`,title:`KI-Änderung prüfen`,minutes:18,body:`Eine plausibel formulierte KI-Antwort ist noch kein Nachweis für korrektes Verhalten. Prüfe eine vorgeschlagene Änderung zuerst gegen den ursprünglichen Auftrag und den bestehenden Vertrag. Lies dann den tatsächlichen Unterschied: Welche Eingaben werden anders behandelt, welche Seiteneffekte kommen hinzu, welche Annahmen bleiben unbelegt? Gerade kurze JavaScript-Ausdrücke können bei null, undefined oder 0 ihre Bedeutung ändern. Formuliere einen Gegenfall und führe passende Prüfungen in deiner Umgebung aus. Übernimm erst eine Änderung, deren Wirkung du selbst erklären kannst.`,why:`Ein scheinbar eleganter Vorschlag kann gültige Eingaben unbemerkt verändern.`,code:`function vorgeschlagen(menge) {
  return menge || 1;
}
function vereinbart(menge) {
  return menge ?? 1;
}
console.log(vorgeschlagen(0));
console.log(vereinbart(0));`,codeNote:`Browser oder Node.js. Vertrag: Nur null und undefined bekommen den Standard 1; eine Menge 0 ist gültig.`,task:`Prüfe diesen KI-Diff wie einen Audit gegen den Vertrag, Zeile für Zeile: Lege eine Tabelle für die Eingaben 0, undefined und null an, sage die Rückgabe des Vorschlags jeweils voraus und markiere die Eingabe, bei der der Diff den Vertrag bricht. Entscheide erst danach, ob du die Änderung übernimmst; als kleine Korrektur ersetzt du nur den Operator und ergänzt die Prüfung für undefined.`,starter:`import test from 'node:test';
import assert from 'node:assert/strict';
function mengeMitStandard(menge) {
  return menge || 1;
}
test('Standard erhält gültige Nullmenge', () => {
  assert.equal(mengeMitStandard(0), 0);
});`,solution:`import test from 'node:test';
import assert from 'node:assert/strict';
function mengeMitStandard(menge) {
  return menge ?? 1;
}
test('Standard erhält gültige Nullmenge', () => {
  assert.equal(mengeMitStandard(0), 0);
  assert.equal(mengeMitStandard(undefined), 1);
});`,explanation:`Die Tabelle zeigt den Bruch: Für 0 liefert das Oder-Zeichen 1, obwohl nur null und undefined den Standard bekommen sollen; der vorhandene Test auf 0 muss daher fehlschlagen. Für undefined und null liefern beide Operatoren 1. Mit ?? bleibt 0 erhalten, und der ergänzte Test sichert die Ersatzregel für einen fehlenden Wert ab.`,question:`Was ist der stärkste Beleg für die Korrektur?`,choices:[`Der erklärte Vertrag und passende erfolgreiche Prüfungen`,`Die selbstbewusste Formulierung der KI`,`Eine kürzere Zeilenzahl`],answer:0,feedback:`Prüfbare Erwartungen und nachvollziehbare Änderungen tragen die Entscheidung. Stil und Überzeugungskraft reichen nicht.`},{id:`behavior-preserving-refactoring`,title:`Refactoring ohne Verhaltensänderung`,minutes:18,body:`Refactoring verändert die innere Struktur, während das vereinbarte Verhalten erhalten bleibt. Sichere zuerst relevante Beispiele und Grenzen ab. Ändere dann einen überschaubaren Teil und prüfe erneut. Eine kleine benannte Funktion kann eine wiederholte fachliche Regel sichtbar machen. Zusätzliche Abstraktion ist aber kein Selbstzweck: Sie sollte das Lesen oder Ändern tatsächlich erleichtern. Vermische die Umstrukturierung möglichst nicht mit neuen Regeln, weil sonst unklar wird, ob ein Unterschied beabsichtigt ist oder durch die Umstellung entstanden ist.`,why:`Kleine, abgesicherte Umstrukturierungen machen spätere Änderungen leichter nachvollziehbar.`,code:`function versandkosten(summe) {
  return summe >= 50 ? 0 : 5;
}
function rechnungsbetrag(summe) {
  return summe + versandkosten(summe);
}
console.log(rechnungsbetrag(49));
console.log(rechnungsbetrag(50));`,codeNote:`Browser oder Node.js. Die Grenze bleibt bei einschließlich 50; die Ausgabe ist 54 und 50.`,task:`Halte zuerst die Ausgangslage fest: Lies die beiden Grenzfälle 49 und 50 im Starter und sage beide Rechnungsbeträge voraus. Prüfe dann den vorgeschlagenen Umbau wie einen Diff: Bleiben Grenze ab 50, Versandbetrag 5 und beide Ergebnisse gleich, und kommt keine neue Regel hinzu? Optional: Ziehe nur die Versandregel in versandkosten heraus und verfolge beide Grenzfälle erneut.`,starter:`function rechnungsbetrag(summe) {
  if (summe >= 50) {
    return summe;
  }
  return summe + 5;
}
console.log(rechnungsbetrag(49), rechnungsbetrag(50));`,solution:`function versandkosten(summe) {
  return summe >= 50 ? 0 : 5;
}
function rechnungsbetrag(summe) {
  return summe + versandkosten(summe);
}
console.log(rechnungsbetrag(49), rechnungsbetrag(50)); // Vorhersage wie im Starter: 54 und 50`,explanation:`Vor dem Umbau gilt: Bei 49 kommt der Versand von 5 hinzu, also 54; bei genau 50 bleibt es bei 50. Die ausgelagerte Funktion versandkosten bildet dieselbe Entscheidung nur unter einem Namen ab, ohne Grenze oder Betrag zu ändern. Deshalb sind beide Ergebnisse nach dem Refactoring unverändert; eine andere Freigrenze wäre dagegen eine fachliche Änderung.`,question:`Welche Änderung ist ein Refactoring?`,choices:[`Die Freigrenze von 50 auf 60 erhöhen`,`Die gleiche Regel in eine benannte Funktion auslagern`,`Die Versandkosten verdoppeln`],answer:1,feedback:`Beim Refactoring bleibt das beobachtbare vereinbarte Verhalten erhalten. Andere Preise wären eine fachliche Änderung.`},{id:`retry-idempotency`,title:`Wiederholungen ohne doppelte Wirkung`,minutes:20,body:`Eine fehlende Antwort beweist nicht, dass eine Aktion fehlgeschlagen ist. Vielleicht wurde eine Buchung bereits verarbeitet, bevor die Verbindung abbrach. Blindes Wiederholen kann dann doppelte Wirkung erzeugen. Ein stabiler Auftragsschlüssel ermöglicht es, denselben Auftrag wiederzuerkennen und sein gespeichertes Ergebnis zurückzugeben. Die Zuordnung muss vor neuen Wirkungen geprüft werden. Unser synchrones Beispiel hält sie nur im Speicher. In einer echten verteilten Anwendung braucht es dauerhafte Speicherung und atomare Absicherung; ein lokales Objekt allein löst parallele Zugriffe nicht.`,why:`Wiederholte Anfragen sollen nicht versehentlich mehrere Bestellungen oder Buchungen auslösen.`,code:`const ergebnisse = new Map();
let anzahl = 0;
function buchen(schluessel) {
  if (ergebnisse.has(schluessel)) return ergebnisse.get(schluessel);
  anzahl = anzahl + 1;
  ergebnisse.set(schluessel, anzahl);
  return anzahl;
}
console.log(buchen('auftrag-a'), buchen('auftrag-a'));`,codeNote:`Browser oder Node.js, ohne echte Buchung. Map speichert Schlüssel-Wert-Paare; has prüft, get liest und set speichert. Nur ein synchroner Prozess wird modelliert.`,task:`Verfolge denselben Schlüssel zweimal durch buchen: An welcher Stelle müsste die Wiedererkennung vor jeder neuen Wirkung stehen, und welche Zählung erzeugt der Starter für a, a und b? Sage beide Zählungen voraus und nenne die Grenze dieser Speicherlösung.`,starter:`const ergebnisse = new Map();
let anzahl = 0;
function buchen(schluessel) {
  anzahl = anzahl + 1;
  ergebnisse.set(schluessel, anzahl);
  return anzahl;
}
console.log(buchen('a'), buchen('a'), buchen('b'));`,solution:`const ergebnisse = new Map();
let anzahl = 0;
function buchen(schluessel) {
  if (ergebnisse.has(schluessel)) return ergebnisse.get(schluessel);
  anzahl = anzahl + 1;
  ergebnisse.set(schluessel, anzahl);
  return anzahl;
}
console.log(buchen('a'), buchen('a'), buchen('b')); // Vorhersage: 1, 1, 2`,explanation:`Im Starter erhöht jeder Aufruf anzahl, also entstehen die Zählungen 1, 2 und 3; der zweite Aufruf mit a löst eine zweite Wirkung aus. Die Wiedererkennung muss deshalb vor dem Erhöhen und Speichern stehen: Sie gibt das gespeicherte Ergebnis 1 zurück, und erst der neue Schlüssel b erhält 2. Die Map lebt nur im Speicher dieses Prozesses und ersetzt keine dauerhafte, atomare Speicherung bei parallelen Zugriffen.`,question:`Welche Einschränkung besitzt diese Map-Lösung?`,choices:[`Sie benötigt für jede Zahl das Internet`,`Sie verhindert alle parallelen Serverzugriffe`,`Ihre Daten gehen beim Prozessende verloren`],answer:2,feedback:`Die Map lebt nur im aktuellen Speicher. Dauerhafte und konkurrierende Verarbeitung erfordert zusätzliche Speicherung und atomare Regeln.`},{id:`final-project-cart`,title:`Abschlussprojekt: einen Warenkorb verlässlich berechnen`,minutes:35,body:`Baue zum Abschluss ein kleines Modul für einen Warenkorb. Eingaben sind Positionen mit ganzzahligem Centpreis und ganzzahliger Menge. Negative Werte sind ungültig, eine Menge von null ist erlaubt. Die Berechnung verändert ihre Eingabe nicht und liefert eine Summe in Cent. Trenne das Modul vom Test, sichere den leeren Warenkorb und ungültige Eingaben ab und prüfe auch unveränderte Ausgangsdaten. Begrenze Summen auf sicher darstellbare Ganzzahlen. Erkläre anschließend jede Prüfung und jeden Rückgabepfad, bevor du weitere Funktionen ergänzt.`,why:`Ein überschaubares vollständiges Projekt verbindet Datenmodell, Verträge, Module und überprüfbare Qualität.`,code:`// Datei: warenkorb.mjs
export function summeCent(positionen) {
  let summe = 0;
  for (const position of positionen) {
    summe = summe + position.preisCent * position.menge;
  }
  return summe;
}

// Datei: start.mjs
import { summeCent } from './warenkorb.mjs';
console.log(summeCent([{ preisCent: 250, menge: 2 }]));`,codeNote:`Abschnitte in getrennte .mjs-Dateien schreiben; node start.mjs. for...of liest direkt jeden Eintrag. Das kurze Beispiel setzt gültige Daten voraus; die Lösung ergänzt den Vertrag und Tests.`,task:`Prüfe dieses Warenkorb-Modul wie fremden Code gegen seinen Vertrag, statt es neu zu bauen: Verfolge leeren Korb, Nullmenge, negative und gebrochene Menge sowie eine Summe oberhalb der sicheren Ganzzahlgrenze. Sage für jeden Fall voraus, ob der Starter falsch rechnet, stillschweigend durchläuft oder die Eingabe verändert, und nenne die fehlenden Prüfungen. Optional: Ergänze nur eine Prüfung als kleine Änderung und begründe ihre Reihenfolge.`,starter:`// Datei: warenkorb.mjs
export function summeCent(positionen) {
  let summe = 0;
  for (const position of positionen) {
    summe = summe + position.preisCent * position.menge;
  }
  return summe;
}

// Datei: warenkorb.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { summeCent } from './warenkorb.mjs';
test('Einfache Summe', () => {
  assert.equal(summeCent([{ preisCent: 250, menge: 2 }]), 500);
});`,solution:`// Datei: warenkorb.mjs
export function summeCent(positionen) {
  if (!Array.isArray(positionen)) throw new TypeError('Array erwartet');
  let summe = 0;
  for (const position of positionen) {
    if (position === null || typeof position !== 'object') {
      throw new TypeError('Position erwartet');
    }
    if (!Number.isSafeInteger(position.preisCent) || position.preisCent < 0 ||
        !Number.isSafeInteger(position.menge) || position.menge < 0) {
      throw new TypeError('Preis und Menge müssen sichere nichtnegative Ganzzahlen sein');
    }
    summe = summe + position.preisCent * position.menge;
    if (!Number.isSafeInteger(summe)) throw new RangeError('Summe ist zu groß');
  }
  return summe;
}

// Datei: warenkorb.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { summeCent } from './warenkorb.mjs';
test('Summe und unveränderte Eingabe', () => {
  const positionen = [{ preisCent: 250, menge: 2 }];
  const vorher = JSON.stringify(positionen);
  assert.equal(summeCent(positionen), 500);
  assert.equal(JSON.stringify(positionen), vorher);
});
test('Leerer Korb und Nullmenge', () => {
  assert.equal(summeCent([]), 0);
  assert.equal(summeCent([{ preisCent: 250, menge: 0 }]), 0);
});
test('Ungültige Daten', () => {
  assert.throws(() => summeCent(null), TypeError);
  assert.throws(() => summeCent([null]), TypeError);
  assert.throws(() => summeCent([{ preisCent: 250, menge: -1 }]), TypeError);
  assert.throws(() => summeCent([{ preisCent: 250, menge: 1.5 }]), TypeError);
});
test('Überlauf', () => {
  assert.throws(() => summeCent([{ preisCent: Number.MAX_SAFE_INTEGER, menge: 2 }]), RangeError);
});`,explanation:`Im Starter sind leerer Korb und Nullmenge schon korrekt, weil die Schleife dann nie läuft beziehungsweise das Produkt 0 ergibt; auch verändert er die Eingabe nicht, weil er Positionen nur liest. Er lässt aber negative oder gebrochene Mengen still durchrechnen und meldet bei einer zu großen Summe keine Grenze. Die Korrektur prüft deshalb zuerst mit Array.isArray die Sammlung, dann jede Position mit Number.isSafeInteger auf nichtnegative Ganzzahlen und schließlich jede Teilsumme. So bleiben die gültigen Fälle 500, 0 und 0 erhalten, während ungültige Daten mit TypeError und eine unsichere Summe mit RangeError abgelehnt werden.`,question:`Warum rechnet dieses Projekt mit ganzen Cent statt mit Euro-Dezimalzahlen?`,choices:[`Um typische binäre Rundungsprobleme bei Geldbeträgen zu vermeiden`,`Weil JavaScript keine Dezimalzahlen kennt`,`Damit jede beliebig große Summe exakt bleibt`],answer:0,feedback:`Ganze Cent vermeiden beispielsweise die typische Ungenauigkeit von 0.1 + 0.2. Die sichere Ganzzahlgrenze muss trotzdem geprüft werden.`}]}],Me=[{id:`foundations`,title:`Von null zum ersten Programm`,level:`Einstieg`,icon:`🌱`,description:`Vierzehn kleine Schritte: Werte verstehen, Entscheidungen treffen und erst danach eigene Funktionen schreiben.`,lessons:[{id:`name-ausgeben`,title:`Eine Variable und eine Ausgabe`,minutes:8,body:`Ein Programm besteht aus Anweisungen, die der Reihe nach gelesen werden. Mit const gibst du einem Wert einen Namen. Hier heißt dieser Name name und der gespeicherte Text lautet Ada. Die Anführungszeichen kennzeichnen Text; sie gehören nicht zur Ausgabe. Die Angabe : string kennzeichnet den Wert als Text. console.log ist eine fertige Ausgabeanweisung der Laufzeitumgebung. Du musst dafür nichts selbst bauen. In den Klammern steht, was ausgegeben werden soll. Das Semikolon beendet jeweils eine Anweisung.`,why:`Benannte Werte machen Informationen wiederverwendbar. Eine Ausgabe zeigt dir, welchen Wert dein Programm gerade verwendet.`,code:`const name: string = "Ada";
console.log(name);`,codeNote:`Eigenständiger Einstieg ohne Imports oder Pakete. Die Beispiele sind Lese- und Schreibübbungen; bei lokaler Ausführung brauchst du eine TypeScript-fähige Umgebung mit Konsole.`,task:`Lies beide Zeilen und erkläre, warum die Ausgabe Ada lautet und nicht name. Ändere danach nur den gespeicherten Text zu deinem Vornamen und sage voraus, was die Konsole zeigt.`,starter:`const name: string = "Ada";
console.log(name);
// Prüfpunkte:
// 1. Welcher Wert steckt in name?
// 2. Gibt console.log den Variablennamen oder den Wert aus?`,solution:`const name: string = "Mira";
console.log(name);
// name enthält jetzt den Text "Mira".
// Die Ausgabe folgt dem Wert: Mira`,explanation:`Die Variable name speichert den Text Ada. console.log erhält den Ausdruck name, liest dazu den gespeicherten Wert und gibt Ada aus. Stünden Anführungszeichen um name, wäre es dagegen der feste Text name. Änderst du nur den Wert auf Mira, bleibt die Anweisung gleich und die Ausgabe wird Mira.`,question:`Was erscheint bei console.log(name) im Beispiel?`,choices:[`name`,`Ada`,`const`],answer:1,feedback:`name verweist auf den gespeicherten Text Ada. Anführungszeichen wären nur für einen direkt geschriebenen Text nötig.`},{id:`zahlen-speichern`,title:`Zahlen sind keine Texte`,minutes:7,body:`Eine Zahl schreibst du ohne Anführungszeichen. So erkennt TypeScript, dass der Wert zum Rechnen gedacht ist. Ein Text aus Ziffern sieht ähnlich aus, ist aber ein anderer Werttyp. Auch Zahlen dürfen einen sprechenden Namen erhalten. Verwende für Namen zunächst einfache Wörter ohne Leerzeichen. Eine Dezimalzahl wird im Programm mit einem Punkt geschrieben, nicht mit dem deutschen Dezimalkomma. console.log kann Zahlen genauso ausgeben wie den Text aus der ersten Lektion.`,why:`Preise, Mengen und Entfernungen müssen als Zahlen vorliegen, wenn du später zuverlässig damit rechnen möchtest.`,code:`const anzahl = 3;
const preis = 2.5;
console.log(anzahl);
console.log(preis);`,codeNote:`Eigenständiges TypeScript-Beispiel; die Ausgaben stehen bei lokaler Ausführung in der Konsole.`,task:`Vergleiche "4" als Text mit 4 als Zahl. Sage voraus, was console.log jeweils zeigt, und erkläre, warum die Ausgabe allein den Unterschied nicht verrät. Ersetze danach nur die Anführungszeichen durch eine echte Zahl.`,starter:`const karten = "4";
const preis = 2.5;
console.log(karten);
console.log(preis);
// Prüfpunkte:
// 1. Welcher Wert ist ein Text, welcher eine Zahl?
// 2. Warum sieht "4" in der Konsole fast wie 4 aus?`,solution:`const karten = 4;
const preis = 2.5;
console.log(karten);
console.log(preis);
// karten ist jetzt eine Zahl.
// Text "4" und Zahl 4 können gleich aussehen, rechnen aber unterschiedlich.`,explanation:`Die Anführungszeichen machen "4" zu einem Text. Die Konsole zeigt Texte ohne Anführungszeichen an, deshalb ist die Ausgabe allein kein Beweis für den Typ. Für eine Rechnung ist der Unterschied entscheidend: Aus der Zahl 4 wird mit + 1 die 5, aus dem Text "4" dagegen "41". preis ist mit 2.5 eine Dezimalzahl; geschrieben wird der Punkt, nicht das deutsche Komma.`,question:`Welche Schreibweise enthält eine Dezimalzahl?`,choices:[`2.5`,`'2.5'`,`'zweieinhalb'`],answer:0,feedback:`2.5 ist ein Zahlenwert. Beide Varianten mit Anführungszeichen sind Texte.`},{id:`texte-verbinden`,title:`Texte zusammensetzen`,minutes:8,body:`Text heißt in TypeScript string. Du kannst zwei Texte mit dem Pluszeichen verbinden. Dabei ergänzt das Programm keine Leerzeichen von selbst: Ein benötigtes Leerzeichen gehört in einen der Texte. Für einen Satz aus festen Worten und einem gespeicherten Namen reicht diese Schreibweise bereits aus. Lies den Ausdruck rechts vom Gleichheitszeichen zuerst: Dort entsteht ein neuer Text. Anschließend bekommt dieser fertige Text den Namen, der links hinter const steht.`,why:`Begrüßungen, Beschriftungen und kurze Meldungen entstehen häufig aus festen Textteilen und veränderlichen Inhalten.`,code:`const name = 'Ada';
const gruss = 'Hallo ' + name;
console.log(gruss);`,codeNote:`Eigenständiges Beispiel ohne zusätzliche Dateien. Das Pluszeichen verbindet hier ausschließlich Texte.`,task:`Verfolge die rechte Seite der Zuweisung: Welcher Text entsteht aus "Hallo" + name? Notiere den Inhalt von gruss und die Ausgabe. Ergänze danach nur das fehlende Leerzeichen und erkläre, was sich ändert.`,starter:`const name = "Ada";
const gruss = "Hallo" + name;
console.log(gruss);
// Prüfpunkte:
// 1. Was ergibt "Hallo" + name?
// 2. Wo müsste ein Leerzeichen stehen?`,solution:`const name = "Ada";
const gruss = "Hallo " + name;
console.log(gruss);
// "Hallo " enthält bereits das Leerzeichen.
// Die Ausgabe lautet: Hallo Ada`,explanation:`Das Pluszeichen verbindet hier zwei Texte zu einem neuen Text. Zuerst entsteht rechts vom Gleichheitszeichen "HalloAda", erst dann erhält gruss diesen Wert. Ein Leerzeichen ergänzt TypeScript nicht automatisch; es muss ausdrücklich in einem der Textteile stehen. Mit "Hallo " lautet das Ergebnis "Hallo Ada".`,question:`Was ergibt 'Guten' + 'Tag'?`,choices:[`Guten Tag`,`Ein Fehler`,`GutenTag`],answer:2,feedback:`Texte werden direkt verbunden. Ein Leerzeichen musst du ausdrücklich in einen Textteil schreiben.`},{id:`werte-mit-let-aendern`,title:`Einen Wert ändern`,minutes:8,body:`Manche Werte bleiben während eines Ablaufs gleich, andere ändern sich. const verhindert, dass du derselben Variable später einen anderen Wert zuweist. Für eine solche Änderung verwendest du let. Beim ersten Anlegen steht let vor dem Namen, bei einer späteren Zuweisung nur noch der Name. Das Gleichheitszeichen bedeutet hier also zuweisen, nicht vergleichen. Die Anweisungen laufen nacheinander: Eine Ausgabe nach der Änderung sieht bereits den neuen Wert der Variable.`,why:`Ein Fortschritt oder aktueller Status verändert sich während eines Programms und braucht deshalb eine neue Zuweisung.`,code:`let status = 'offen';
console.log(status);
status = 'fertig';
console.log(status);`,codeNote:`Eigenständiges Beispiel. Die Konsole zeigt erst offen und anschließend fertig.`,task:`Verfolge die Anweisungen von oben nach unten. Notiere beide Ausgaben und erkläre, warum die zweite Zuweisung kein zweites let benötigt. Ändere danach nur den Wert 5 zu 10 und sage voraus, was die zweite Ausgabe zeigt.`,starter:`let punkte = 0;
console.log(punkte);
punkte = 5;
console.log(punkte);`,solution:`let punkte = 0;
console.log(punkte); // 0
punkte = 10;
console.log(punkte); // 10
// Die zweite Zuweisung verwendet die bestehende Variable,
// deshalb steht dort kein let mehr.`,explanation:`let erlaubt, dass der Variable später ein neuer Wert zugewiesen wird. Die Anweisungen laufen nacheinander: Die erste Ausgabe sieht 0, die zweite sieht den zuletzt zugewiesenen Wert. Ein zweites let punkte würde dagegen eine doppelte Deklaration im selben Block melden. Mit const wäre schon die erste Änderung ein Fehler der Typprüfung.`,question:`Welche Anweisung ändert eine bereits mit let angelegte Variable?`,choices:[`punkte = 10;`,`const punkte = 10;`,`let = 10;`],answer:0,feedback:`Bei einer erneuten Zuweisung steht nur der vorhandene Variablenname links vom Gleichheitszeichen.`},{id:`erste-typannotation`,title:`Den erwarteten Typ aufschreiben`,minutes:9,body:`TypeScript erkennt bei vielen Variablen selbst, ob du eine Zahl oder einen Text gespeichert hast. Du kannst den erwarteten Typ auch ausdrücklich aufschreiben. Hinter dem Namen stehen dann ein Doppelpunkt und beispielsweise number. Das ist eine Typannotation. Sie hilft der Typprüfung, unpassende Zuweisungen zu melden. Diese Prüfung geschieht vor der Ausführung, etwa im Editor oder beim Bauen. Die Annotation verwandelt einen Text nicht automatisch in eine Zahl und ist kein zusätzlicher Laufzeitschutz.`,why:`Eine sichtbare Typerwartung erklärt anderen Menschen und der Typprüfung, welche Werte an einer Stelle vorgesehen sind.`,code:`let alter: number = 18;
alter = 19;
console.log(alter);`,codeNote:`TypeScript-Quelldatei; die Annotation wird beim Übersetzen nach JavaScript entfernt. Zum Prüfen eignet sich tsc --noEmit in einem eingerichteten TypeScript-Projekt.`,task:`Lies den Code und erkläre, welchen Typ TypeScript aus 18 ableitet und was die Annotation : number zusätzlich festlegt. Sage voraus, ob alter = "19" geprüft oder abgelehnt wird. Ergänze danach bei temperatur nur die Annotation number.`,starter:`let alter = 18;
alter = 19;
console.log(alter);

const temperatur = 21;
console.log(temperatur);`,solution:`let alter = 18;
alter = 19;
console.log(alter);

const temperatur: number = 21;
console.log(temperatur);
// alter wird aus 18 als number abgeleitet.
// Die Annotation bei temperatur sagt denselben Typ ausdrücklich.`,explanation:`TypeScript leitet aus dem Anfangswert 18 den Typ number ab; die Annotation ist dort also nicht nötig. Bei temperatur macht : number die Erwartung sichtbar. Eine Annotation ist eine Aussage für die Typprüfung vor der Ausführung: Sie wandelt keinen Text in eine Zahl um und erzeugt keinen Laufzeitschutz. alter = "19" würde deshalb beim Prüfen gemeldet, obwohl JavaScript die Zuweisung zur Laufzeit ausführen könnte.`,question:`Was bewirkt : number?`,choices:[`Es wandelt jeden Text um.`,`Es beschreibt die Erwartung für die Typprüfung.`,`Es verhindert alle Laufzeitfehler.`],answer:1,feedback:`Die Annotation beschreibt einen Typ zur Prüfzeit. Sie konvertiert keine Werte und ersetzt keine Laufzeitprüfung.`},{id:`gesamtpreis-berechnen`,title:`Mit Zahlen rechnen`,minutes:8,body:`Mit Zahlen kannst du direkt rechnen: Plus addiert, Minus zieht ab, der Stern multipliziert und der Schrägstrich dividiert. Ein Rechenausdruck kann rechts vom Gleichheitszeichen stehen. Sein Ergebnis wird dann gespeichert. Wie in der Mathematik gilt Punktrechnung vor Strichrechnung. Klammern machen eine andere Reihenfolge ausdrücklich sichtbar. Wähle Namen, die auch die Einheit erklären, etwa preisCent. Ganze Centbeträge sind für diese Übung einfacher als Eurobeträge mit Nachkommastellen und deren möglichen Rundungsabweichungen.`,why:`Summen und Restbeträge gehören zu alltäglichen Aufgaben, etwa bei Bestellungen oder einer einfachen Haushaltsübersicht.`,code:`const preisCent = 250;
const anzahl = 3;
const gesamtCent = preisCent * anzahl;
console.log(gesamtCent);`,codeNote:`Eigenständige Berechnung mit kleinen ganzzahligen Centbeträgen; kein vollständiges Modell für Geldberechnungen.`,task:`Verfolge die Rechnung in der richtigen Reihenfolge: zuerst 2 * heftCent, dann die Subtraktion. Notiere das Zwischenergebnis und die Ausgabe. Ändere danach nur die Anzahl der Hefte auf 3 und sage voraus, um wie viel kleiner der Rest wird.`,starter:`const budgetCent = 2000;
const heftCent = 350;
const restCent = budgetCent - 2 * heftCent;
console.log(restCent);`,solution:`const budgetCent = 2000;
const heftCent = 350;
const restCent = budgetCent - 3 * heftCent; // 2000 - 1050
console.log(restCent); // 950`,explanation:`Punktrechnung geht vor Strichrechnung: Zuerst wird 3 * 350 = 1050 berechnet, danach 2000 - 1050 = 950. Mit zwei Heften wären es 1300; ein weiteres Heft kostet 350 Cent. Klammern wären hier nicht nötig, könnten die Absicht aber sichtbar machen. Ganze Centbeträge vermeiden Rundungsfragen von Dezimalzahlen.`,question:`Welches Ergebnis hat (2 + 3) * 4?`,choices:[`14`,`9`,`20`],answer:2,feedback:`Die Klammer wird zuerst berechnet. Anschließend wird 5 mit 4 multipliziert.`},{id:`werte-vergleichen`,title:`Eine Frage an Werte stellen`,minutes:8,body:`Ein Vergleich liefert keinen erklärenden Satz, sondern einen Wahrheitswert: true bedeutet wahr, false bedeutet falsch. Dieser Werttyp heißt boolean. Mit größer als oder kleiner als vergleichst du Zahlen. Für Gleichheit verwendest du drei Gleichheitszeichen, also ===. Das unterscheidet den Vergleich von der Zuweisung mit einem Gleichheitszeichen. Du kannst das Ergebnis in einer Variable speichern und ausgeben. So wird aus einer fachlichen Frage wie Reicht der Vorrat eine überprüfbare Aussage im Programm.`,why:`Vergleiche bilden die Grundlage für Entscheidungen, etwa ob genug Plätze frei sind oder ein Ziel erreicht wurde.`,code:`const vorrat = 5;
const bestellt = 3;
const reicht = vorrat >= bestellt;
console.log(reicht);`,codeNote:`Eigenständiges Beispiel. >= bedeutet größer oder gleich; die Ausgabe ist true.`,task:`Lies den Vergleich und bestimme den Wahrheitswert, bevor du die Ausgabe ansiehst. Erkläre, warum das Ergebnis boolean ist und nicht die Zahl 5. Ändere danach nur bestellt auf 7 und sage voraus, was passiert.`,starter:`const vorrat = 5;
const bestellt = 3;
const reicht = vorrat >= bestellt;
console.log(reicht);`,solution:`const vorrat = 5;
const bestellt = 7;
const reicht = vorrat >= bestellt;
console.log(reicht); // false
// Mit bestellt = 3 wäre reicht true.`,explanation:`Der Vergleich 5 >= 3 stellt eine Frage: Ist der Vorrat mindestens so groß wie die Bestellung? Die Antwort ist ein Wahrheitswert vom Typ boolean, hier true. Die beteiligten Zahlen werden dabei nicht verändert. Bei bestellt = 7 lautet die Antwort false, weil 5 nicht größer oder gleich 7 ist. Für Gleichheit wäre === der passende Vergleich, nicht das einzelne = der Zuweisung.`,question:`Welchen Typ hat das Ergebnis von 4 < 2?`,choices:[`number`,`boolean`,`string`],answer:1,feedback:`Jeder solche Vergleich ergibt einen Wahrheitswert; hier ist dieser Wert false.`},{id:`mit-if-entscheiden`,title:`Zwischen zwei Wegen wählen`,minutes:10,body:`Mit if führst du Anweisungen nur dann aus, wenn eine Bedingung wahr ist. Die Bedingung steht in runden Klammern. Geschweifte Klammern fassen die Anweisungen dieses Weges zusammen. Ein anschließendes else beschreibt den anderen Weg, wenn die Bedingung falsch ist. Genau einer dieser beiden Blöcke wird ausgeführt. Einrückungen verändern das Ergebnis nicht, helfen aber beim Lesen. Nutze zunächst kurze Blöcke mit je einer Ausgabe, damit die Entscheidung leicht nachvollziehbar bleibt.`,why:`Programme sollen auf unterschiedliche Situationen passend reagieren, statt immer dieselbe Meldung auszugeben.`,code:`const plaetze = 2;
if (plaetze > 0) {
  console.log('Platz frei');
} else {
  console.log('Ausgebucht');
}`,codeNote:`Eigenständiges Beispiel. Die geschweiften Klammern begrenzen hier Anweisungsblöcke, keine Objekte.`,task:`Führe den Code gedanklich für 50, 51 und 49 Punkte aus. Notiere, welcher Zweig jeweils läuft, und erkläre, warum 50 überrascht. Korrigiere danach genau einen Operator, damit 50 als bestanden gilt.`,starter:`const punkte = 50;
if (punkte > 50) {
  console.log('Bestanden');
} else {
  console.log('Noch üben');
}`,solution:`const punkte = 50;
if (punkte >= 50) {
  console.log('Bestanden');
} else {
  console.log('Noch üben');
}
// 50 -> Bestanden, 51 -> Bestanden, 49 -> Noch üben`,explanation:`Mit > 50 ist die Bedingung bei genau 50 falsch, deshalb läuft der else-Block. Das widerspricht der Regel mindestens 50. >= schließt den Grenzwert ein. Die Einrückung beeinflusst die Ausführung nicht; sie zeigt nur, welche Anweisungen zu welchem Block gehören. Für 51 und 49 ändert der korrigierte Operator das Ergebnis nicht.`,question:`Wann läuft der else-Block?`,choices:[`Wenn die if-Bedingung false ist.`,`Immer nach dem if-Block.`,`Nur bei einem Typfehler.`],answer:0,feedback:`else ist der alternative Weg für eine falsche Bedingung, kein zweiter grundsätzlich ausgeführter Schritt.`},{id:`boolsche-regeln`,title:`Bedingungen verbinden`,minutes:9,body:`Oft reicht eine einzelne Bedingung nicht aus. Mit && verlangst du, dass beide Aussagen wahr sind. Mit || genügt mindestens eine wahre Aussage. Ein Ausrufezeichen vor einem Wahrheitswert kehrt ihn um: Aus true wird false und umgekehrt. Verwende hier ausschließlich Wahrheitswerte, damit die Regeln übersichtlich bleiben. Sprechende Namen wie hatTicket machen solche Ausdrücke lesbar. Bei mehreren Regeln helfen Klammern dabei, die beabsichtigte Zusammengehörigkeit für andere Menschen deutlich zu zeigen.`,why:`Zugänge und Freigaben hängen häufig von mehreren Voraussetzungen ab, die zusammen geprüft werden müssen.`,code:`const hatTicket = true;
const gesperrt = false;
const darfHinein = hatTicket && !gesperrt;
console.log(darfHinein);`,codeNote:`Eigenständige Logikübung mit boolean-Werten. Eine echte Zugangskontrolle benötigt zusätzlich eine vertrauenswürdige Prüfung auf dem Server.`,task:`Werte den Ausdruck schrittweise aus: zuerst !gesperrt, dann hatTicket && !gesperrt. Notiere das Ergebnis. Setze danach nur gesperrt auf true und erkläre, warum daraus false wird.`,starter:`const hatTicket = true;
const gesperrt = false;
const darfHinein = hatTicket && !gesperrt;
console.log(darfHinein);`,solution:`const hatTicket = true;
const gesperrt = true;
const darfHinein = hatTicket && !gesperrt;
console.log(darfHinein); // false
// Vorher: true && true ergab true.`,explanation:`Der Ausdruck wird von innen nach außen gelesen: !gesperrt kehrt false zu true um. true && true ergibt true, also darf die Person hinein. && verlangt beide Seiten wahr; || würde dagegen schon eine wahre Seite genügen. Mit gesperrt = true wird !gesperrt zu false und das Gesamtergebnis zu false.`,question:`Wann ergibt a && b bei Wahrheitswerten true?`,choices:[`Sobald a wahr ist.`,`Wenn mindestens einer wahr ist.`,`Nur wenn beide wahr sind.`],answer:2,feedback:`&& verlangt beide Voraussetzungen. Für mindestens eine wahre Voraussetzung wäre || passend.`},{id:`listen-als-arrays`,title:`Mehrere Werte in einer Liste`,minutes:10,body:`Ein Array speichert mehrere Werte in einer geordneten Liste. Die Werte stehen zwischen eckigen Klammern und werden durch Kommas getrennt. Mit length liest du die Anzahl der Einträge. Einen einzelnen Eintrag erreichst du über seine Position in eckigen Klammern. Wichtig: Die erste Position heißt 0, die zweite 1. Eine Position außerhalb der Liste liefert zur Laufzeit undefined, also keinen vorhandenen Wert. Für den Einstieg verwenden wir deshalb eine sichtbar gefüllte Liste.`,why:`Einkäufe, Termine oder Messwerte passen besser in eine gemeinsame Liste als in viele einzeln benannte Variablen.`,code:`const obst = ['Apfel', 'Birne', 'Pflaume'];
console.log(obst.length);
console.log(obst[0]);`,codeNote:`Eigenständiges Beispiel. Je nach Compileroptionen berücksichtigt TypeScript bei einem Indexzugriff auch einen möglichen fehlenden Wert.`,task:`Lies die Liste und notiere Länge, ersten und zweiten Eintrag. Erkläre, warum obst[1] den zweiten Eintrag bezeichnet. Ersetze danach nur den Index 0 durch 1 und sage voraus, was ausgegeben wird.`,starter:`const obst = ['Apfel', 'Birne', 'Pflaume'];
console.log(obst.length);
console.log(obst[0]);`,solution:`const obst = ['Apfel', 'Birne', 'Pflaume'];
console.log(obst.length); // 3
console.log(obst[1]);     // Birne
// Index 0 wäre Apfel, Index 2 Pflaume.`,explanation:`Die Liste enthält drei Werte, deshalb ist length 3. Indizes zählen ab 0: obst[0] ist Apfel, obst[1] Birne, obst[2] Pflaume. Ein Index außerhalb der Liste liefert zur Laufzeit undefined; TypeScript kann das je nach Compileroption als möglichen fehlenden Wert melden. length ist keine Position, sondern die Anzahl der Einträge.`,question:`Welcher Index bezeichnet den ersten Eintrag?`,choices:[`1`,`0`,`Die Länge der Liste`],answer:1,feedback:`Arrays zählen ihre Positionen ab 0. Die Länge zählt dagegen die vorhandenen Einträge.`},{id:`liste-durchlaufen`,title:`Eine Schleife für alle Einträge`,minutes:10,body:`Eine Schleife wiederholt Anweisungen. Mit for und of gehst du die Werte einer Liste der Reihe nach durch. Pro Durchlauf erhält eine neue Variable den aktuellen Eintrag. Der Block in geschweiften Klammern beschreibt, was mit diesem Eintrag passiert. Du brauchst dabei keinen Index zu verwalten. Soll über mehrere Durchläufe eine Summe wachsen, legst du sie vorher mit let an. Eine leere Liste führt den Schleifenblock überhaupt nicht aus; die Anfangssumme bleibt dann erhalten.`,why:`Eine Schleife verarbeitet auch dann alle Einträge, wenn eine Liste später länger oder kürzer wird.`,code:`const mengen = [2, 4, 1];
let summe = 0;
for (const menge of mengen) {
  summe = summe + menge;
}
console.log(summe);`,codeNote:`Eigenständiges Beispiel. Die Variable menge gilt nur innerhalb des Schleifenblocks.`,task:`Verfolge die Schleife Eintrag für Eintrag: Notiere für jede Temperatur, ob sie kleiner als 0 ist und wie hoch frosttage danach ist. Erkläre, warum 0 nicht zählt. Ändere danach nur die Bedingung auf <= 0 und sage voraus, wie sich das Ergebnis ändert.`,starter:`const temperaturen = [-2, 3, -1, 0];
let frosttage = 0;
for (const temperatur of temperaturen) {
  if (temperatur < 0) {
    frosttage = frosttage + 1;
  }
}
console.log(frosttage);`,solution:`const temperaturen = [-2, 3, -1, 0];
let frosttage = 0;
for (const temperatur of temperaturen) {
  if (temperatur <= 0) {
    frosttage = frosttage + 1;
  }
}
console.log(frosttage); // 3
// Mit < 0 wären es 2, weil 0 dann nicht zählt.`,explanation:`Die Schleife läuft viermal, einmal pro Eintrag. -2 und -1 erfüllen < 0, der Zähler steigt auf 2. 3 und 0 erfüllen die Bedingung nicht. Bei <= 0 würde zusätzlich die 0 zählen und der Zähler auf 3 steigen. Eine leere Liste würde den Block keinmal ausführen und 0 ausgeben.`,question:`Wie oft läuft der Block von for-of bei einer leeren Liste?`,choices:[`Keinmal`,`Einmal`,`Unendlich oft`],answer:0,feedback:`Ohne Einträge gibt es keinen Durchlauf. Vorher angelegte Werte bleiben unverändert.`},{id:`typfehler-lesen`,title:`Eine Fehlermeldung verstehen`,minutes:10,body:`Eine Fehlermeldung ist ein Hinweis auf eine konkrete Unstimmigkeit, kein Urteil über deine Fähigkeiten. Lies zuerst die betroffene Zeile und dann den erwarteten und den gefundenen Typ. Wenn eine Zahl erwartet wird, aber ein Text zugewiesen wird, prüfe die Absicht: Soll gerechnet werden oder soll eine Beschriftung entstehen? Korrigiere den Wert passend zur Absicht. Unterdrücke die Meldung nicht einfach. Ein erfolgreich geprüfter Typ beweist außerdem noch nicht, dass die fachliche Berechnung stimmt.`,why:`Wer Meldungen Schritt für Schritt liest, findet Ursachen schneller und vermeidet Änderungen, die Fehler nur verstecken.`,code:`let anzahl: number = 3;
anzahl = 4;
console.log(anzahl);`,codeNote:`Das Beispiel ist korrigiert. Der Entwurf enthält absichtlich einen Typfehler, den ein TypeScript-Checker melden soll.`,task:`Lies die Meldung, die TypeScript für die zweite Zeile erwartet: bestand ist als number deklariert, erhält aber "5". Erkläre, warum das kein Laufzeitfehler sein muss. Korrigiere danach nur die Zuweisung und erhöhe den Bestand um 1.`,starter:`let bestand: number = 2;
bestand = '5';
console.log(bestand);`,solution:`let bestand: number = 2;
bestand = 5;
bestand = bestand + 1;
console.log(bestand); // 6`,explanation:`Die Annotation number legt fest, dass bestand nur Zahlen erhalten soll. "5" ist ein Text, deshalb meldet die Typprüfung vor der Ausführung eine Unstimmigkeit. Wichtig ist die Absicht: Soll gerechnet werden, ist die Zahl 5 richtig; soll eine Beschriftung entstehen, wäre der Typ string passend. Mit bestand = 5 und der anschließenden Addition ergibt sich 6. Ein bestandener Typcheck beweist noch nicht, dass die fachliche Rechnung stimmt.`,question:`Was solltest du bei einem Typfehler zuerst prüfen?`,choices:[`Wie man alle Prüfungen abschaltet.`,`Ob der Variablenname kürzer sein kann.`,`Erwarteten Typ, vorhandenen Wert und Absicht.`],answer:2,feedback:`Die passende Reparatur ergibt sich aus der Absicht und den beteiligten Typen, nicht aus dem bloßen Verschwinden der Meldung.`},{id:`erste-eigene-funktion`,title:`Eine eigene Anweisung benennen`,minutes:11,body:`Bisher hast du fertige Ausgaben verwendet und Anweisungen direkt nacheinander geschrieben. Jetzt kannst du mehrere Anweisungen unter einem eigenen Namen zusammenfassen. Das heißt Funktion. function beginnt die Definition, danach folgen der Name, runde Klammern und der Anweisungsblock. Die Definition allein führt den Block noch nicht aus. Erst ein Aufruf mit dem Namen und runden Klammern startet ihn. Unsere erste eigene Funktion erhält keine Eingaben und gibt keinen Wert zurück; sie zeigt nur eine Meldung.`,why:`Eine benannte Funktion macht eine wiederkehrende Handlung erkennbar und erspart das wiederholte Ausschreiben ihrer Schritte.`,code:`function begruessen() {
  console.log('Willkommen!');
}

begruessen();`,codeNote:`Eigenständiges Beispiel; dies ist die erste selbst definierte Funktion des Kurses. console.log bleibt die fertige Ausgabe der Umgebung.`,task:`Lies die Definition und die beiden Aufrufe. Erkläre, warum zwei Ausgaben entstehen, obwohl der Block nur einmal geschrieben wurde. Ergänze danach nur einen dritten Aufruf und sage voraus, wie viele Meldungen erscheinen.`,starter:`function begruessen() {
  console.log('Willkommen!');
}

begruessen();
begruessen();`,solution:`function begruessen() {
  console.log('Willkommen!');
}

begruessen();
begruessen();
begruessen();
// Drei Aufrufe führen den Block dreimal aus.`,explanation:`function definiert eine benannte Handlung, führt sie aber nicht aus. Jeder Aufruf begruessen() springt in den Block und führt seine Anweisung erneut aus. Deshalb erscheint Willkommen! zweimal beziehungsweise nach der kleinen Änderung dreimal. Die Definition selbst erzeugt keine Ausgabe.`,question:`Wann wird der Funktionsblock ausgeführt?`,choices:[`Sofort bei jedem Lesen des Namens.`,`Bei einem Aufruf wie begruessen().`,`Nur beim Übersetzen nach JavaScript.`],answer:1,feedback:`Die Definition legt die Funktion an. Erst die Klammern beim Aufruf veranlassen ihre Ausführung.`},{id:`parameter-und-rueckgabe`,title:`Eingaben annehmen, Ergebnisse liefern`,minutes:12,body:`Eine Funktion wird vielseitiger, wenn sie Eingaben annimmt. Diese benannten Eingaben heißen Parameter und stehen in den runden Klammern der Definition. Beim Aufruf setzt du konkrete Werte dafür ein. Mit return liefert die Funktion ein Ergebnis zurück und beendet diesen Aufruf. Der Rückgabetyp steht nach den runden Klammern. Eine Rückgabe ist keine Konsolenausgabe: Du kannst das Ergebnis speichern, weiterverarbeiten oder ausdrücklich ausgeben. Dadurch bleiben Berechnung und Darstellung voneinander getrennt.`,why:`Eine Berechnung lässt sich mit unterschiedlichen Eingaben wiederverwenden und später gezielt mit erwarteten Ergebnissen prüfen.`,code:`function verdoppeln(wert: number): number {
  return wert * 2;
}

const ergebnis = verdoppeln(4);
console.log(ergebnis);`,codeNote:`Eigenständiges TypeScript-Beispiel. Parameter- und Rückgabeannotation dienen der Typprüfung vor der Ausführung.`,task:`Verfolge den Aufruf: Welche Werte erhalten budget und kosten, und was gibt die Funktion zurück? Erkläre, warum die Ausgabe erst durch console.log sichtbar wird. Ändere danach nur die erste Zahl im Aufruf auf 60 und sage voraus, was erscheint.`,starter:`function restbudget(budget: number, kosten: number): number {
  return budget - kosten;
}

console.log(restbudget(50, 18));`,solution:`function restbudget(budget: number, kosten: number): number {
  return budget - kosten;
}

console.log(restbudget(60, 18)); // 42
// return liefert den Wert an den Aufrufer; console.log gibt ihn aus.`,explanation:`Beim Aufruf wird 50 zu budget und 18 zu kosten. Die Funktion berechnet 32 und gibt diesen Wert mit return zurück. return beendet den Aufruf und schreibt selbst nichts in die Konsole; erst das umgebende console.log macht das Ergebnis sichtbar. Mit 60 statt 50 ergibt sich 42. Die Annotationen number beschreiben die erwarteten Ein- und Ausgabetypen für die Typprüfung.`,question:`Was macht return in dieser Funktion?`,choices:[`Liefert einen Wert und beendet den Aufruf.`,`Schreibt immer in die Konsole.`,`Ändert die Parametertypen.`],answer:0,feedback:`return übergibt das Ergebnis an den Aufrufer. Eine sichtbare Ausgabe muss gesondert erfolgen.`}]},{id:`core`,title:`Daten mit TypeScript beschreiben`,level:`Aufbau`,icon:`🧩`,description:`Objekttypen, Varianten, sichere Eingabegrenzen und erste Tests auf Basis der Grundlagen.`,lessons:[{id:`objekt-typen`,title:`Zusammengehörige Daten bündeln`,minutes:12,body:`Nach Variablen, Listen und Funktionen kommen nun Objekte hinzu. Ein Objekt bündelt zusammengehörige Angaben unter Eigenschaftsnamen. Zwischen geschweiften Klammern stehen Name und Wert, getrennt durch einen Doppelpunkt. Über einen Punkt greifst du auf eine Eigenschaft zu. Mit type gibst du einer Typbeschreibung einen wiederverwendbaren Namen. Diese Beschreibung legt fest, welche Eigenschaften erwartet werden. Sie erzeugt selbst kein Objekt und wird nicht als Prüfung in das ausgeführte JavaScript eingebaut.`,why:`Ein Artikel hat beispielsweise einen Namen und einen Preis. Ein gemeinsamer Typ hält diese Angaben verständlich zusammen.`,code:`type Artikel = { name: string; preisCent: number };
const artikel: Artikel = { name: 'Heft', preisCent: 250 };
console.log(artikel.name);`,codeNote:`Eigenständige TypeScript-Datei; setzt Funktionen und einfache Typannotationen aus den Grundlagen voraus.`,task:`Lies den Typ und das Objekt daneben. Erkläre, welche Eigenschaften TypeScript verlangt und was artikel.name liefert. Ändere danach nur den Preis im Objekt und gib ihn zusätzlich mit artikel.preisCent aus.`,starter:`type Artikel = { name: string; preisCent: number };
const artikel: Artikel = { name: 'Heft', preisCent: 250 };
console.log(artikel.name);`,solution:`type Artikel = { name: string; preisCent: number };
const artikel: Artikel = { name: 'Heft', preisCent: 300 };
console.log(artikel.name);
console.log(artikel.preisCent); // 300`,explanation:`type Artikel beschreibt nur die Form: eine Text-Eigenschaft name und eine Zahlen-Eigenschaft preisCent. Der Typ erzeugt kein Objekt und verschwindet beim Übersetzen. Das konkrete Objekt entsteht durch den Objektausdruck. artikel.name liest die eine Eigenschaft; den geänderten Preis siehst du erst mit artikel.preisCent. Fehlt eine geforderte Eigenschaft oder hat sie den falschen Typ, meldet das die Typprüfung.`,question:`Was erzeugt type Artikel = ... zur Laufzeit?`,choices:[`Ein fertiges Artikelobjekt.`,`Eine automatische Eingabeprüfung.`,`Keinen JavaScript-Wert.`],answer:2,feedback:`Ein Typalias beschreibt Werte für die Typprüfung. Das tatsächliche Objekt entsteht erst durch den Objektausdruck.`},{id:`optionale-eigenschaften`,title:`Fehlende Angaben berücksichtigen`,minutes:11,body:`Nicht jede Angabe ist immer vorhanden. Ein Fragezeichen hinter einem Eigenschaftsnamen markiert diese Eigenschaft als optional. Beim Lesen musst du deshalb auch einen fehlenden Wert berücksichtigen. Der Operator ?? liefert einen Ersatz, wenn links null oder undefined steht. Ein leerer Text bleibt dagegen erhalten. Diese Unterscheidung ist nützlich, wenn leer eine bewusste Eingabe sein darf. Arbeite für die folgenden Lektionen mit strenger Typprüfung, damit mögliche fehlende Werte sichtbar werden.`,why:`Optionale Angaben wie Spitznamen sollen zu einer passenden Anzeige führen, statt als undefined in einer Oberfläche zu erscheinen.`,code:`type Profil = { name: string; spitzname?: string };
const profil: Profil = { name: 'Ada' };
console.log(profil.spitzname ?? profil.name);`,codeNote:`TypeScript mit strict: true in der tsconfig.json empfohlen. Das Beispiel selbst benötigt keine Imports.`,task:`Erkläre, warum profil.spitzname den Typ string | undefined hat. Sage voraus, was ?? bei fehlendem Spitznamen und bei einem leeren Text liefert. Ändere danach nur den Ersatztext und prüfe beide Fälle gedanklich.`,starter:`type Profil = { name: string; spitzname?: string };
const ohne: Profil = { name: 'Ada' };
const leer: Profil = { name: 'Ada', spitzname: '' };
console.log(ohne.spitzname ?? ohne.name);
console.log(leer.spitzname ?? leer.name);`,solution:`type Profil = { name: string; spitzname?: string };
const ohne: Profil = { name: 'Ada' };
const leer: Profil = { name: 'Ada', spitzname: '' };
console.log(ohne.spitzname ?? 'Unbekannt'); // Unbekannt
console.log(leer.spitzname ?? 'Unbekannt'); // (leerer Text)`,explanation:`Das Fragezeichen macht spitzname optional; beim Lesen ist deshalb auch undefined möglich. ?? greift nur bei null oder undefined. Bei fehlendem Wert erscheint der Ersatz, im zweiten Fall ist der leere Text vorhanden und wird nicht ersetzt. || würde dagegen auch den leeren Text als falsch behandeln und den Ersatz ausgeben.`,question:`Was ergibt '' ?? 'Ersatz'?`,choices:[`Ersatz`,`Einen leeren Text`,`undefined`],answer:1,feedback:`Ein leerer Text ist weder null noch undefined. Deshalb greift der Ersatz von ?? nicht.`},{id:`union-und-narrowing`,title:`Mehrere mögliche Typen eingrenzen`,minutes:13,body:`Manchmal darf eine Eingabe mehrere Formen haben. Ein Union-Typ verbindet diese Möglichkeiten mit einem senkrechten Strich. Vor einer typspezifischen Operation prüfst du, welche Form tatsächlich vorliegt. typeof untersucht primitive Werte zur Laufzeit. TypeScript nutzt diese Bedingung, um den Typ innerhalb des passenden Zweigs einzugrenzen; das heißt Narrowing. Die Prüfung ist echter JavaScript-Code. So kannst du etwa Textlängen lesen, ohne diese Eigenschaft fälschlich auch bei einer Zahl zu erwarten.`,why:`An Übergängen zwischen Programmteilen lassen sich erlaubte Varianten ausdrücklich beschreiben und anschließend gezielt behandeln.`,code:`function beschreiben(wert: string | number): string {
  if (typeof wert === 'string') {
    return 'Textlänge: ' + wert.length;
  }
  return 'Zahl: ' + wert;
}
console.log(beschreiben('Hallo'));`,codeNote:`Eigenständiges Beispiel; setzt Funktionen, if und einfache Typannotationen voraus.`,task:`Lies, welche Operationen in welchem Zweig erlaubt sind. Erkläre, warum wert.length nur nach der typeof-Prüfung zulässig ist. Ändere danach nur die Eingabe auf eine Zahl und sage voraus, welcher Zweig läuft.`,starter:`function beschreiben(wert: string | number): string {
  if (typeof wert === 'string') {
    return 'Textlänge: ' + wert.length;
  }
  return 'Zahl: ' + wert;
}
console.log(beschreiben('Hallo'));`,solution:`function beschreiben(wert: string | number): string {
  if (typeof wert === 'string') {
    return 'Textlänge: ' + wert.length;
  }
  return 'Zahl: ' + wert;
}
console.log(beschreiben(2026)); // Zahl: 2026
// Der string-Zweig ist hier nicht erreichbar.`,explanation:`Der Union-Typ string | number erlaubt beide Formen. length existiert nur auf Texten, deshalb prüft typeof wert === "string" zuerst den tatsächlichen Wert. Im if-Zweig weiß TypeScript durch Narrowing, dass wert ein string ist; im übrigen Code bleibt number übrig. Die Prüfung ist echter JavaScript-Code zur Laufzeit, das Narrowing ist die Schlussfolgerung der Typprüfung daraus. Mit 2026 läuft der zweite Zweig.`,question:`Was grenzt string | number auf string ein?`,choices:[`typeof wert === 'string'`,`wert = string`,`Eine beliebige Konsolenausgabe`],answer:0,feedback:`Die typeof-Bedingung prüft den Wert zur Laufzeit und liefert zugleich eine Grundlage für das Narrowing.`},{id:`status-als-varianten`,title:`Zustände eindeutig modellieren`,minutes:13,body:`Unterschiedliche Zustände benötigen oft unterschiedliche Daten. Eine erfolgreiche Suche hat Treffer, ein Fehler hat eine Meldung. Statt alle Eigenschaften optional zu machen, beschreibst du jeden Zustand als eigene Objektform. Eine gemeinsame Eigenschaft mit festen Textwerten unterscheidet die Varianten. Prüfst du diese Eigenschaft, kennt TypeScript die übrigen Angaben des jeweiligen Zweigs. Dadurch werden widersprüchliche Kombinationen bei der Typprüfung sichtbar. Zur Laufzeit bleiben diese Objekte normale JavaScript-Objekte, deren externe Herkunft weiterhin geprüft werden muss.`,why:`Klare Zustandsvarianten verhindern, dass dein eigener Code beispielsweise einen Erfolg ohne Ergebnis erzeugt.`,code:`type Suche =
  | { status: 'fertig'; treffer: number }
  | { status: 'fehler'; meldung: string };
function anzeigen(suche: Suche): string {
  if (suche.status === 'fertig') return 'Treffer: ' + suche.treffer;
  return suche.meldung;
}`,codeNote:`Eigenständige Typ- und Funktionsdefinitionen. Ein Aufruf wie anzeigen({ status: "fertig", treffer: 2 }) liefert einen Text.`,task:`Lies den Union-Typ und die Funktion. Erkläre, warum suche.treffer nur nach der status-Prüfung erlaubt ist. Ergänze danach nur die Variante unterwegs ohne weitere Daten und liefere dafür den Text Lädt.`,starter:`type Suche =
  | { status: 'fertig'; treffer: number }
  | { status: 'fehler'; meldung: string };
function anzeigen(suche: Suche): string {
  if (suche.status === 'fertig') return 'Treffer: ' + suche.treffer;
  return suche.meldung;
}
console.log(anzeigen({ status: 'fehler', meldung: 'Offline' }));`,solution:`type Suche =
  | { status: 'unterwegs' }
  | { status: 'fertig'; treffer: number }
  | { status: 'fehler'; meldung: string };
function anzeigen(suche: Suche): string {
  if (suche.status === 'unterwegs') return 'Lädt';
  if (suche.status === 'fertig') return 'Treffer: ' + suche.treffer;
  return suche.meldung;
}
console.log(anzeigen({ status: 'unterwegs' })); // Lädt`,explanation:`Jede Variante hat ein festes status als Unterscheidungsmerkmal. Nach suche.status === "fertig" kennt TypeScript die übrigen Eigenschaften dieser Variante; treffer existiert in den anderen Varianten nicht. Die Prüfung ist eine Laufzeitbedingung, das Wissen über die Variante entsteht bei der Typprüfung. Nach den beiden frühen Rückgaben bleibt nur die Fehlervariante übrig, deshalb ist suche.meldung am Ende zulässig. Neue Varianten müssen überall ergänzt werden, wo status geprüft wird.`,question:`Warum ist status hier hilfreich?`,choices:[`Es lädt Daten automatisch.`,`Es entfernt alle Laufzeitfehler.`,`Es unterscheidet die erlaubten Objektformen.`],answer:2,feedback:`Die festen status-Werte dienen als Unterscheidungsmerkmal. Nach der Prüfung sind die passenden Eigenschaften zugänglich.`},{id:`unknown-pruefen`,title:`Unbekannte Werte zuerst prüfen`,minutes:13,body:`Ein unbekannter Wert verdient den Typ unknown. Er sagt ehrlich, dass noch keine verwertbare Zusage über seine Form vorliegt. Anders als any erlaubt unknown nicht einfach jeden Zugriff und Aufruf. Du musst den Wert zuerst eingrenzen, etwa mit typeof. Danach kannst du passende Operationen verwenden. Diese kleine Hürde schützt beim Entwickeln vor unbegründeten Annahmen. Die tatsächliche Laufzeitprüfung entsteht aber durch deine Bedingung, nicht allein durch das Wort unknown in der Typannotation.`,why:`Eingelesene Daten und Fehlerwerte können unerwartete Formen haben. Eine Prüfung macht ihre weitere Verwendung nachvollziehbar.`,code:`function textOderErsatz(wert: unknown): string {
  if (typeof wert === 'string') return wert;
  return 'Unbekannt';
}
console.log(textOderErsatz(42));`,codeNote:`Eigenständiges Beispiel ohne externe Datenquelle. unknown wird später auch für Antworten einer API verwendet.`,task:`Erkläre, warum textOderErsatz(42) den Ersatz liefert und nicht 42. Warum hätte any hier einen ungeprüften Zugriff erlaubt? Ändere danach nur den Aufruf auf "Hallo" und sage voraus, was erscheint.`,starter:`function textOderErsatz(wert: unknown): string {
  if (typeof wert === "string") return wert;
  return "Unbekannt";
}
console.log(textOderErsatz(42));`,solution:`function textOderErsatz(wert: unknown): string {
  if (typeof wert === "string") return wert;
  return "Unbekannt";
}
console.log(textOderErsatz("Hallo")); // Hallo
// 42 ist kein string und landet beim Ersatz.`,explanation:`unknown erlaubt keine Operation, bevor die Form geprüft wurde. typeof wert === "string" ist die nötige Laufzeitprüfung; nur im true-Zweig darf wert als Text verwendet werden. 42 ist eine Zahl, deshalb läuft der Ersatz. Mit "Hallo" gäbe die Prüfung true und der Text selbst würde zurückgegeben. any würde die Prüfung nicht erzwingen, macht den Wert aber nicht sicherer.`,question:`Was unterscheidet unknown von any?`,choices:[`unknown wandelt Daten automatisch um.`,`unknown verlangt vor passenden Operationen eine Eingrenzung.`,`any prüft Daten gründlicher.`],answer:1,feedback:`unknown bewahrt die Pflicht zur Prüfung. any umgeht viele Typprüfungen, ohne die Werte tatsächlich sicherer zu machen.`},{id:`listen-transformieren`,title:`Listen filtern und umformen`,minutes:12,body:`Mit Schleifen kannst du Listen bereits verarbeiten. Für häufige Aufgaben gibt es zusätzlich filter und map. filter erstellt eine neue Liste mit den Einträgen, für die deine Funktion true zurückgibt. map erstellt eine neue Liste aus den Ergebnissen deiner Funktion. Beide erhalten eine Funktion als Argument. Eine Pfeilfunktion ist eine kurze Schreibweise dafür. Im Beispiel wird zuerst ausgewählt und danach umgeformt. Die ursprüngliche Liste bleibt durch diese beiden Operationen unverändert.`,why:`Eine Auswahlliste oder Ergebnisanzeige benötigt oft nur bestimmte Datensätze und daraus jeweils wenige Informationen.`,code:`const zahlen = [1, 2, 3, 4];
const geradeDoppelt = zahlen
  .filter((zahl) => zahl % 2 === 0)
  .map((zahl) => zahl * 2);
console.log(geradeDoppelt);`,codeNote:`Eigenständiges Beispiel. => kennzeichnet eine Pfeilfunktion; % liefert den Rest einer Division. Ohne Block wird der Ausdruck direkt zurückgegeben.`,task:`Verfolge die Kette: Welche Zahlen lässt filter durch? Was macht map daraus? Notiere die Zwischenliste und die Ausgabe. Ändere danach nur die Bedingung auf zahl % 2 === 1 und sage voraus, was erscheint.`,starter:`const zahlen = [1, 2, 3, 4];
const geradeDoppelt = zahlen
  .filter((zahl) => zahl % 2 === 0)
  .map((zahl) => zahl * 2);
console.log(geradeDoppelt);`,solution:`const zahlen = [1, 2, 3, 4];
const geradeDoppelt = zahlen
  .filter((zahl) => zahl % 2 === 1)
  .map((zahl) => zahl * 2);
console.log(geradeDoppelt); // [2, 6]
// filter behält 1 und 3, map verdoppelt sie.`,explanation:`filter prüft jeden Eintrag mit der Pfeilfunktion und behält nur die, für die true zurückkommt. Im Ausgangsbeispiel sind das 2 und 4; map verdoppelt sie zu [4, 8]. Mit der ungeraden Bedingung bleibt [1, 3] übrig und map macht daraus [2, 6]. Beide Methoden erzeugen neue Listen; zahlen selbst bleibt unverändert. Die Reihenfolge der Kette ist entscheidend: Erst filtern, dann umformen.`,question:`Welche Aufgabe hat map?`,choices:[`Für jeden Eintrag einen Ergebniswert erzeugen.`,`Immer die ursprüngliche Liste verkürzen.`,`Nur Wahrheitswerte erlauben.`],answer:0,feedback:`map bildet jeden Eintrag auf einen neuen Wert ab. Für die Auswahl nach einer Bedingung verwendest du filter.`},{id:`module-aufteilen`,title:`Code über Dateien teilen`,minutes:14,body:`Wenn ein Programm wächst, helfen Module beim Aufteilen. Eine Datei exportiert gezielt Werte oder Funktionen, die andere Dateien verwenden dürfen. Dort holt ein import diese Namen herein. Der Pfad benennt das Modul, nicht eine Internetadresse. Welche Dateiendung und Pfadauflösung passen, hängt vom Projekt ab. Für dieses Beispiel verwenden wir ein bereits eingerichtetes TypeScript-Projekt mit einem Bundler. Halte die erste Aufteilung klein: eine Berechnung in einer Datei, ihren Aufruf in einer anderen.`,why:`Mehrere Programmteile können dieselbe Berechnung verwenden, ohne ihren Quelltext zu kopieren.`,code:`// preis.ts
export function brutto(netto: number): number {
  return netto * 1.19;
}

// app.ts
import { brutto } from "./preis";
console.log(brutto(100));`,codeNote:`Zwei getrennte Dateien in einem eingerichteten Bundler-Projekt, etwa mit Vite. Nicht als eine Datei einfügen. Native Node-ESM-Projekte benötigen eine dazu passende Modulkonfiguration und häufig .js-Importpfade.`,task:`Lies beide Dateien. Erkläre, was export sichtbar macht und warum der Import keinen zweiten Funktionsrumpf benötigt. Ändere danach nur den Aufruf auf 200 und sage voraus, was erscheint.`,starter:`// preis.ts
export function brutto(netto: number): number {
  return netto * 1.19;
}

// app.ts
import { brutto } from "./preis";
console.log(brutto(100));`,solution:`// preis.ts
export function brutto(netto: number): number {
  return netto * 1.19;
}

// app.ts
import { brutto } from "./preis";
console.log(brutto(200)); // 238`,explanation:`export kennzeichnet brutto als Teil der sichtbaren Modulschnittstelle. app.ts importiert genau diesen Namen über den Pfad ./preis; die Funktion wird nicht kopiert, sondern über die Modulgrenze referenziert. Der Aufruf mit 200 ergibt 238. Der Pfad ist ein Modulpfad, keine Internetadresse; Dateiendung und Auflösung hängen vom Projekt ab (Bundler, Node usw.).`,question:`Welche Rolle hat export?`,choices:[`Es installiert ein Paket.`,`Es führt die Funktion sofort aus.`,`Es stellt einen Namen anderen Modulen bereit.`],answer:2,feedback:`export definiert die sichtbare Schnittstelle eines Moduls. Ausgeführt wird die Funktion weiterhin erst beim Aufruf.`},{id:`erste-verhaltenstests`,title:`Erwartetes Verhalten prüfen`,minutes:15,body:`Typprüfung und Verhaltenstests beantworten unterschiedliche Fragen. Eine Funktion kann nur Zahlen annehmen und trotzdem falsch rechnen. Ein Test ruft sie mit bekannten Eingaben auf und vergleicht das Ergebnis mit einer Erwartung. Beginne mit einem normalen Fall und einer wichtigen Grenze. Hier reicht eine einfache Bedingung, die bei einem falschen Ergebnis einen Fehler auslöst. Ein Testwerkzeug bietet später bequemere Berichte, doch die entscheidende Arbeit bleibt dieselbe: sinnvolle erwartete Ergebnisse festzulegen.`,why:`Ein kleiner Test macht sichtbar, wenn eine spätere Änderung einen bisher korrekten Grenzfall beschädigt.`,code:`function versandCent(warenwert: number): number {
  return warenwert >= 5000 ? 0 : 490;
}
if (versandCent(5000) !== 0) {
  throw new Error('Ab 5000 Cent muss Versand frei sein');
}`,codeNote:`Eigenständiges Beispiel ohne Testpaket. bedingung ? a : b wählt einen Wert. throw new Error beendet diesen Ablauf mit einer Fehlermeldung; Ausführung erfolgt in einer lokalen TS-Umgebung.`,task:`Lies die Funktion und die Prüfung. Erkläre, welchen Fehler die Prüfung für 5000 entdecken würde und warum die Typprüfung ihn nicht bemerkt. Korrigiere danach nur den Vergleichsoperator und ergänze eine Prüfung für 4999.`,starter:`function versandCent(warenwert: number): number {
  return warenwert > 5000 ? 0 : 490;
}
if (versandCent(5000) !== 0) {
  throw new Error("Ab 5000 Cent muss Versand frei sein");
}`,solution:`function versandCent(warenwert: number): number {
  return warenwert >= 5000 ? 0 : 490;
}
if (versandCent(5000) !== 0) {
  throw new Error("Ab 5000 Cent muss Versand frei sein");
}
if (versandCent(4999) !== 490) {
  throw new Error("Unter 5000 Cent kostet Versand");
}`,explanation:`Mit > 5000 liefert 5000 den Wert 490, die Bedingung !== 0 ist wahr und die Prüfung wirft. Der Typ number stimmt in beiden Fällen; die Typprüfung sieht nur, dass eine Zahl zurückkommt, nicht ob die Grenze fachlich richtig ist. >= schließt 5000 ein. Der zweite Test sichert die untere Seite: 4999 muss weiterhin 490 kosten. Der Ausdruck bedingung ? a : b wählt nur einen der beiden Werte aus.`,question:`Was entdeckt die Typprüfung allein hier nicht?`,choices:[`Eine Text-Rückgabe bei number.`,`Den fachlich falschen Grenzwertvergleich.`,`Einen unbekannten Variablennamen.`],answer:1,feedback:`Sowohl > als auch >= liefern boolean und sind typkorrekt. Welche Grenze fachlich stimmt, muss ein Verhaltenstest prüfen.`}]},{id:`runtime`,title:`TypeScript trifft Laufzeit`,level:`Fortgeschritten`,icon:`⚙️`,description:`Generics, entfernte Typen, asynchrone Abläufe und überprüfte Daten an echten Programmgrenzen.`,lessons:[{id:`generics-beziehungen`,title:`Generics bewahren Typbeziehungen`,minutes:14,body:`Eine Funktion kann für verschiedene Typen gleich arbeiten und trotzdem genaue Ergebnisse liefern. Dafür verwendest du einen Typparameter, häufig T genannt. Er steht für den Typ, der beim jeweiligen Aufruf eingesetzt oder aus den Argumenten abgeleitet wird. Anders als unknown beschreibt T hier eine Beziehung zwischen Eingabe und Ausgabe. Es ist kein Laufzeitwert. Bei einer Funktion für den ersten Listeneintrag muss außerdem undefined möglich bleiben, weil auch eine leere Liste erlaubt ist.`,why:`Wiederverwendbare Hilfsfunktionen sollen Informationen über ihre Eingaben erhalten, statt jedes Ergebnis als unbekannt zurückzugeben.`,code:`function erstes<T>(werte: readonly T[]): T | undefined {
  return werte[0];
}
const zahl = erstes([10, 20]);
console.log(zahl);`,codeNote:`Eigenständiges Beispiel mit strict: true empfohlen. readonly erlaubt das Lesen der Liste, aber keine Änderung durch diesen Parameter.`,task:`Erkläre, warum erstes([10, 20]) den Typ number hat und nicht unknown. Was ist bei einer leeren Liste möglich? Ändere danach nur den Aufruf auf eine Textliste und sage voraus, welchen Typ das Ergebnis hat.`,starter:`function erstes<T>(werte: readonly T[]): T | undefined {
  return werte[0];
}
const zahl = erstes([10, 20]);
console.log(zahl);`,solution:`function erstes<T>(werte: readonly T[]): T | undefined {
  return werte[0];
}
const text = erstes(["Ada", "Mira"]);
console.log(text); // Ada
// T wird hier zu string; bei einer leeren Liste wäre undefined möglich.`,explanation:`T ist ein Typparameter, kein Laufzeitwert. Beim Aufruf mit [10, 20] leitet TypeScript T als number ab; deshalb ist das Ergebnis number | undefined. Bei einer leeren Liste ist werte[0] tatsächlich nicht vorhanden, undefined ist also ehrlich im Rückgabetyp. Mit einer Textliste wird T zu string und das Ergebnis string | undefined. unknown würde den Zusammenhang zwischen Eingabe und Ausgabe verlieren.`,question:`Wofür steht T in dieser Funktion?`,choices:[`Für einen pro Aufruf bestimmten Typ.`,`Für ein automatisch erzeugtes Objekt.`,`Immer für string.`],answer:0,feedback:`Der Typparameter beschreibt den Zusammenhang zwischen Listenelementen und Rückgabe, ohne selbst zur Laufzeit zu existieren.`},{id:`type-erasure-verstehen`,title:`Was nach der Typprüfung bleibt`,minutes:13,body:`JavaScript führt dein Programm aus; TypeScript prüft zusätzliche Typinformationen davor. Annotationen, Typaliase und Typzusicherungen werden beim Übersetzen entfernt. Eine Zusicherung mit as behauptet deshalb nur etwas gegenüber der Typprüfung. Sie konvertiert oder validiert den Wert nicht. Das ist besonders wichtig bei eingelesenen Daten. Verwende zur Kontrolle echte JavaScript-Bedingungen. Prüfe getrennt, ob dein Projekt die Typprüfung tatsächlich ausführt: Manche Werkzeuge übersetzen TypeScript schnell, ohne dabei Typfehler als eigenen Prüfschritt zu melden.`,why:`Du vermeidest falsches Vertrauen in Zusicherungen, wenn Daten außerhalb deines kontrollierten Quellcodes entstehen.`,code:`const eingabe: unknown = '42';
const behauptet = eingabe as number;
console.log(typeof behauptet); // string`,codeNote:`Absichtlich irreführende Typzusicherung als Demonstration. Das Beispiel führt keine Zahlenoperation aus; es zeigt den unveränderten Laufzeittyp.`,task:`Erkläre, warum behauptet zur Laufzeit ein string ist, obwohl er als number typisiert wurde. Was würde eingabe as number an der tatsächlichen Zahl ändern? Ersetze danach nur die Zusicherung durch Number(...) und prüfe das Ergebnis.`,starter:`const eingabe: unknown = '42';
const behauptet = eingabe as number;
console.log(typeof behauptet);`,solution:`const eingabe: unknown = '42';
const zahl = Number(eingabe);
console.log(typeof zahl); // number
console.log(zahl + 1); // 43`,explanation:`as number ist nur eine Behauptung gegenüber der Typprüfung. Der Wert bleibt zur Laufzeit der Text "42", deshalb zeigt typeof string. TypeScript entfernt Annotationen und Zusicherungen beim Übersetzen; im ausgeführten JavaScript existiert as nicht mehr. Number("42") erzeugt dagegen tatsächlich eine Zahl, deshalb ist der Wert vom Typ number, und 42 + 1 ergibt 43. Eine Zusicherung ersetzt weder Umwandlung noch Validierung.`,question:`Was macht wert as number mit dem Laufzeitwert?`,choices:[`Es wandelt ihn in eine Zahl um.`,`Es lehnt ungültige Daten ab.`,`Es verändert ihn nicht.`],answer:2,feedback:`as beeinflusst nur die Typprüfung. Umwandlung und Validierung brauchen ausführbaren JavaScript-Code.`},{id:`referenzen-und-kopien`,title:`Gemeinsame Objekte erkennen`,minutes:14,body:`Eine Variable mit einem Objekt enthält eine Referenz auf dieses Objekt. Kopierst du die Variable, erhältst du deshalb nicht automatisch ein unabhängiges Objekt. Beide Namen können dieselben Daten erreichen. Auch const verhindert nur eine neue Zuweisung an den Namen, keine Änderungen an Eigenschaften. Mit der Spread-Schreibweise erzeugst du ein neues äußeres Objekt. Diese Kopie ist flach: Enthaltene Objekte bleiben ohne weitere Kopie gemeinsam. Entscheide bewusst, welche Ebene deiner Daten unabhängig werden muss.`,why:`Unerwartete gemeinsame Änderungen sind eine häufige Ursache dafür, dass ein gespeicherter Ausgangszustand plötzlich mitverändert wird.`,code:`const original = { name: 'Ada', punkte: 1 };
const kopie = { ...original, punkte: 2 };
console.log(original.punkte);
console.log(kopie.punkte);`,codeNote:`Eigenständiges JavaScript-kompatibles Beispiel. ...original übernimmt die vorhandenen Eigenschaften in ein neues äußeres Objekt.`,task:`Verfolge, welche Objekte kopiert werden. Ändere umzug.adresse.stadt und erkläre, warum profil.adresse.stadt sich mitändert. Korrigiere danach nur die Kopie der Adresse und prüfe beide Ausgaben.`,starter:`const profil = { name: 'Ada', adresse: { stadt: 'Köln' } };
const umzug = { ...profil };
umzug.adresse.stadt = 'Bonn';
console.log(profil.adresse.stadt);
console.log(umzug.adresse.stadt);`,solution:`const profil = { name: 'Ada', adresse: { stadt: 'Köln' } };
const umzug = {
  ...profil,
  adresse: { ...profil.adresse, stadt: 'Bonn' },
};
console.log(profil.adresse.stadt); // Köln
console.log(umzug.adresse.stadt);  // Bonn`,explanation:`Die Spread-Kopie ist flach: Sie erzeugt ein neues äußeres Objekt, aber adresse zeigt in beiden Objekten auf dasselbe innere Objekt. Eine Änderung an umzug.adresse.stadt ist deshalb auch über profil.adresse zu sehen. Erst { ...profil.adresse, stadt: "Bonn" } erzeugt eine unabhängige Adresse. const schützt nur die Bindung des Namens, nicht die Eigenschaften des Objekts.`,question:`Was garantiert const bei einem Objekt?`,choices:[`Alle Eigenschaften sind unveränderlich.`,`Der Variablenname wird keinem anderen Wert zugewiesen.`,`Alle verschachtelten Objekte sind kopiert.`],answer:1,feedback:`const betrifft die Bindung der Variable. Eigenschaften können weiterhin verändert werden, wenn ihr Typ und das Objekt dies erlauben.`},{id:`async-und-await`,title:`Auf Ergebnisse warten`,minutes:15,body:`Ein Promise steht für ein Ergebnis, das noch ausstehen kann. Eine async-Funktion liefert immer ein Promise, auch wenn sie direkt einen Wert zurückgibt. Mit await wartest du innerhalb einer solchen Funktion auf dessen Erfüllung. Dabei wird nicht das ganze Programm angehalten. Andere Arbeit kann weiterlaufen. Die Reihenfolge nach dem await bleibt für diesen Ablauf verständlich. Beginne mit einem bereits erfüllten Promise, damit du zunächst die Schreibweise und den Unterschied zwischen Versprechen und Ergebnis kennenlernst.`,why:`Dateizugriffe und Netzwerkanfragen liefern ihre Ergebnisse häufig später. async und await machen solche Abläufe lesbar.`,code:`async function begruessung(): Promise<string> {
  const name = await Promise.resolve('Ada');
  return 'Hallo ' + name;
}
begruessung().then((text) => console.log(text));`,codeNote:`Eigenständiges Beispiel in einer modernen JavaScript-Laufzeit. Promise.resolve simuliert ein erfolgreiches Ergebnis ohne Netzwerk und ohne echte Wartezeit.`,task:`Erkläre, was begruessung() zurückgibt, bevor await fertig ist, und warum then nötig ist. Was wäre der Unterschied, wenn await fehlte? Ändere danach nur den aufgelösten Text und sage voraus, was erscheint.`,starter:`async function begruessung(): Promise<string> {
  const name = await Promise.resolve("Ada");
  return "Hallo " + name;
}
begruessung().then((text) => console.log(text));`,solution:`async function begruessung(): Promise<string> {
  const name = await Promise.resolve("Mira");
  return "Hallo " + name;
}
begruessung().then((text) => console.log(text)); // Hallo Mira`,explanation:`Eine async-Funktion gibt immer ein Promise zurück. await wartet innerhalb der Funktion auf das Ergebnis von Promise.resolve; erst danach entsteht "Hallo Ada". then hängt eine Folgeaktion an das Promise, die den fertigen Text ausgibt. Ohne await würde name das Promise-Objekt enthalten und die Ausgabe wäre "Hallo [object Promise]". Der Text erscheint asynchron, also nicht zwingend in der Reihenfolge, in der du den Code liest.`,question:`Welchen Rückgabewert hat eine async-Funktion grundsätzlich?`,choices:[`Ein Promise`,`Immer undefined`,`Immer einen sofort verfügbaren Text`],answer:0,feedback:`async liefert ein Promise. Der eigentliche Ergebniswert wird durch await oder eine then-Funktion zugänglich.`},{id:`async-fehler-behandeln`,title:`Fehlschläge bewusst behandeln`,minutes:15,body:`Ein Promise kann erfolgreich erfüllt oder mit einem Fehler abgelehnt werden. await überführt eine Ablehnung in einen Fehler an dieser Stelle des Ablaufs. Mit try und catch kannst du ihn dort behandeln, wo eine sinnvolle Reaktion möglich ist. Der gefangene Wert muss nicht zwingend ein Error-Objekt sein. Unter strenger Typprüfung behandelst du ihn deshalb zunächst als unknown. instanceof Error grenzt ihn ein und erlaubt das Lesen seiner Meldung. Erfolg und Fehler dürfen dabei nicht unbemerkt verwechselt werden.`,why:`Ein verständlicher Fehlerpfad verhindert, dass eine fehlgeschlagene Aktion fälschlich als erfolgreich angezeigt wird.`,code:`async function laden(): Promise<void> {
  try {
    await Promise.reject(new Error('Dienst nicht erreichbar'));
    console.log('Geladen');
  } catch (fehler: unknown) {
    console.log(fehler instanceof Error ? fehler.message : 'Unbekannter Fehler');
  }
}
laden();`,codeNote:`Eigenständige Fehlersimulation ohne Netzwerk. Promise<void> bedeutet, dass bei Erfolg kein nutzbarer Ergebniswert geliefert wird.`,task:`Verfolge den Ablauf: Was passiert nach der Ablehnung, und warum erscheint Geladen nicht? Erkläre, warum fehler unbekannt ist und instanceof Error geprüft wird. Ändere danach nur den Fehlertext und sage voraus, was die Ausgabe zeigt.`,starter:`async function laden(): Promise<void> {
  try {
    await Promise.reject(new Error('Dienst nicht erreichbar'));
    console.log('Geladen');
  } catch (fehler: unknown) {
    console.log(fehler instanceof Error ? fehler.message : 'Unbekannter Fehler');
  }
}
laden();`,solution:`async function laden(): Promise<void> {
  try {
    await Promise.reject(new Error('Offline'));
    console.log('Geladen');
  } catch (fehler: unknown) {
    console.log(fehler instanceof Error ? fehler.message : 'Unbekannter Fehler');
  }
}
laden(); // Offline`,explanation:`Promise.reject erzeugt eine Ablehnung; await wirft den Fehler an dieser Stelle. Der Sprung geht direkt in catch, die Zeile Geladen wird übersprungen. Unter strenger Typprüfung ist der gefangene Wert unknown, weil JavaScript auch Texte oder Zahlen werfen kann. instanceof Error grenzt ihn ein und begründet den Zugriff auf message. Mit "Offline" lautet die Ausgabe Offline.`,question:`Warum wird der catch-Wert geprüft?`,choices:[`Weil catch immer einen Text liefert.`,`Weil await alle Fehler in Zahlen umwandelt.`,`Weil auch andere Werte als Error geworfen werden können.`],answer:2,feedback:`JavaScript erlaubt beliebige geworfene Werte. instanceof Error begründet den Zugriff auf message.`},{id:`api-daten-validieren`,title:`Daten an der Grenze validieren`,minutes:18,body:`Eine Antwort von außen ist nicht allein deshalb vertrauenswürdig, weil du einen passenden Typ definiert hast. Behandle sie zuerst als unknown und überprüfe die benötigten Eigenschaften. Bei Objekten musst du null gesondert ausschließen, weil typeof null ebenfalls object ergibt. Prüfe anschließend das Vorhandensein und die Typen der Eigenschaften. Ein Parser kann daraus ein neues, geprüftes Objekt erzeugen oder einen Fehler melden. So liegt die Verantwortung für unpassende Daten an einer klar erkennbaren Grenze.`,why:`Ein geändertes API-Format soll eine verständliche Meldung auslösen, statt später an einer beliebigen Eigenschaft zu scheitern.`,code:`type Person = { name: string };
function personLesen(wert: unknown): Person {
  if (typeof wert !== 'object' || wert === null ||
      !('name' in wert) || typeof wert.name !== 'string') {
    throw new Error('Ungültige Person');
  }
  return { name: wert.name };
}
console.log(personLesen({ name: 'Ada' }));`,codeNote:`Eigenständiger Parser für bereits eingelesene Daten, TypeScript 4.9 oder neuer. Eine echte Netzwerkanfrage folgt in der nächsten Lektion.`,task:`Lies die Prüfbedingungen der Reihe nach. Warum reicht typeof wert === "object" allein nicht? Welche Bedingung schützt den Zugriff auf wert.name? Ergänze danach nur die Prüfung auf einen leeren Namen und erkläre, welche Eingabe nun abgelehnt wird.`,starter:`type Person = { name: string };
function personLesen(wert: unknown): Person {
  if (typeof wert !== 'object' || wert === null ||
      !('name' in wert) || typeof wert.name !== 'string') {
    throw new Error('Ungültige Person');
  }
  return { name: wert.name };
}
console.log(personLesen({ name: 'Ada' }));`,solution:`type Person = { name: string };
function personLesen(wert: unknown): Person {
  if (typeof wert !== 'object' || wert === null ||
      !('name' in wert) || typeof wert.name !== 'string' ||
      wert.name.trim() === '') {
    throw new Error('Ungültige Person');
  }
  return { name: wert.name };
}
console.log(personLesen({ name: 'Ada' })); // { name: 'Ada' }`,explanation:`typeof null ergibt ebenfalls object, deshalb muss null ausdrücklich ausgeschlossen werden. Die in-Prüfung stellt sicher, dass die Eigenschaft existiert; erst danach ist wert.name überhaupt zugänglich. Die string-Prüfung begründet den Texttyp. trim() === "" lehnt einen leeren oder nur aus Leerzeichen bestehenden Namen ab. Alle Bedingungen laufen zur Laufzeit; der Rückgabetyp Person ist nur die Zusage für den geprüften Aufbau.`,question:`Warum reicht eine Typzusicherung für eine API-Antwort nicht?`,choices:[`APIs liefern grundsätzlich keine Objekte.`,`Eine Zusicherung führt keine Laufzeitprüfung aus.`,`TypeScript kann keine Texte beschreiben.`],answer:1,feedback:`Externe Daten müssen durch ausführbare Prüfungen validiert werden. Ein as-Ausdruck kann ihre tatsächliche Form nicht garantieren.`},{id:`http-status-und-json`,title:`HTTP und Inhalt getrennt prüfen`,minutes:17,body:`fetch liefert ein Promise für eine HTTP-Antwort. Ein HTTP-Fehler wie 404 führt dabei normalerweise nicht automatisch zu einer abgelehnten Anfrage. Prüfe deshalb zuerst response.ok. Danach kann das Lesen mit json ebenfalls fehlschlagen, etwa bei ungültigem JSON. Selbst erfolgreich gelesenes JSON hat noch keine geprüfte fachliche Form. Halte diese Schritte auseinander: Transport, Status, Lesen und Validieren. Das macht Fehlermeldungen genauer und verhindert, dass eine Serverfehlermeldung versehentlich als gültiger Datensatz verarbeitet wird.`,why:`Eine robuste Datenladefunktion erkennt sowohl HTTP-Fehler als auch unerwartete Inhalte und meldet sie an ihren Aufrufer.`,code:`async function ladeJson(url: string): Promise<unknown> {
  const antwort = await fetch(url);
  if (!antwort.ok) throw new Error('HTTP ' + antwort.status);
  const daten: unknown = await antwort.json();
  return daten;
}`,codeNote:`Benötigt eine Umgebung mit fetch, etwa Node.js 22 mit passenden Typdefinitionen. Eine echte URL und Netzwerkzugriff sind erforderlich. Das Beispiel definiert nur eine Funktion und startet keine Anfrage.`,task:`Zerlege ladeJson in vier Schritte: Anfrage, Statusprüfung, JSON lesen, Typ behandeln. Erkläre, warum eine 404-Antwort die Funktion nicht automatisch beendet und warum daten noch unknown ist. Ändere danach nur die Fehlermeldung und sage voraus, wann sie erscheint.`,starter:`async function ladeJson(url: string): Promise<unknown> {
  const antwort = await fetch(url);
  if (!antwort.ok) throw new Error("HTTP " + antwort.status);
  const daten: unknown = await antwort.json();
  return daten;
}`,solution:`async function ladeJson(url: string): Promise<unknown> {
  const antwort = await fetch(url);
  if (!antwort.ok) throw new Error("Anfrage fehlgeschlagen: " + antwort.status);
  const daten: unknown = await antwort.json();
  return daten;
}`,explanation:`fetch lehnt nur bei Netzwerkproblemen ab; eine 404- oder 500-Antwort ist zunächst ein erfülltes Promise mit einer Antwort. Deshalb prüft antwort.ok den Status. json() kann trotzdem scheitern, wenn der Inhalt kein gültiges JSON ist. Selbst gültiges JSON ist nur unknown: Die fachliche Form ist damit noch nicht geprüft. Die geänderte Meldung erscheint genau dann, wenn der Status außerhalb des Erfolgsbereichs liegt.`,question:`Was bedeutet eine erfüllte fetch-Anfrage allein?`,choices:[`Eine HTTP-Antwort liegt vor, deren Status noch geprüft werden muss.`,`Der Status ist immer 200.`,`Der Inhalt erfüllt bereits deinen TypeScript-Typ.`],answer:0,feedback:`Auch Antworten mit 404 oder 500 können fetch erfüllen. Status und Datenform sind eigene Prüfungen.`},{id:`parallel-oder-nacheinander`,title:`Unabhängige Aufgaben gemeinsam starten`,minutes:15,body:`Zwei unabhängige asynchrone Aufgaben müssen nicht nacheinander beginnen. Du kannst beide starten und ihre Promises gemeinsam mit Promise.all erwarten. Das Ergebnis enthält die Werte in der Reihenfolge der übergebenen Promises, nicht in der Reihenfolge ihrer Fertigstellung. Schlägt eine Aufgabe fehl, wird das gemeinsame Promise abgelehnt. Die übrigen Aufgaben werden dadurch nicht automatisch abgebrochen. Verwende diese Form deshalb bewusst für Aufgaben, deren gemeinsames Ergebnis du brauchst und deren Start nicht voneinander abhängt.`,why:`Unabhängige Lesevorgänge können gemeinsam laufen, wodurch unnötiges Warten zwischen ihnen entfällt.`,code:`async function uebersicht(): Promise<void> {
  const [name, punkte] = await Promise.all([
    Promise.resolve('Ada'),
    Promise.resolve(12),
  ]);
  console.log(name, punkte);
}
uebersicht();`,codeNote:`Eigenständige Simulation ohne Netzwerk. Die eckigen Klammern links entnehmen die beiden Ergebnisse per Destrukturierung.`,task:`Erkläre, warum beide Promises schon vor dem await existieren und warum Promise.all trotzdem auf beide wartet. Was passiert bei einer Ablehnung? Ändere danach nur die Reihenfolge der beiden Werte in Promise.all und sage voraus, wie sich die Entnahme ändert.`,starter:`async function uebersicht(): Promise<void> {
  const [name, punkte] = await Promise.all([
    Promise.resolve("Ada"),
    Promise.resolve(12),
  ]);
  console.log(name, punkte);
}
uebersicht();`,solution:`async function uebersicht(): Promise<void> {
  const [punkte, name] = await Promise.all([
    Promise.resolve(12),
    Promise.resolve("Ada"),
  ]);
  console.log(name, punkte); // Ada 12
}
uebersicht();`,explanation:`Promise.resolve erzeugt sofort erfüllte Promises; sie laufen unabhängig voneinander. Promise.all wartet auf alle und liefert die Ergebnisse in der Reihenfolge des Eingabearrays. Deshalb müssen die Namen links zur Position passen: Vertauscht man die Einträge, aber nicht die Destrukturierung, erhält punkte den Text und name die Zahl. Bei einer Ablehnung wird das gemeinsame Promise abgelehnt; die übrigen Aufgaben laufen weiter, sofern sie nicht selbst abgebrochen werden.`,question:`Was macht Promise.all bei einer Ablehnung?`,choices:[`Es bricht garantiert alle Aufgaben ab.`,`Es liefert nur die erfolgreichen Werte.`,`Es lehnt ab, ohne andere Aufgaben automatisch abzubrechen.`],answer:2,feedback:`Promise.all bündelt Ergebnisse und Fehler, ist aber kein automatischer Abbruchmechanismus.`}]},{id:`professional`,title:`Änderungen nachvollziehbar liefern`,level:`Praxis`,icon:`🛠️`,description:`Verträge und Grenzfälle festhalten, KI-Änderungen prüfen, gezielt refaktorieren und ein kleines Projekt abschließen.`,lessons:[{id:`eingabevertrag-festlegen`,title:`Einen überprüfbaren Vertrag formulieren`,minutes:16,body:`Bevor du eine Hilfsfunktion erweiterst, beschreibe ihren Vertrag: Welche Eingaben akzeptiert sie, welche Ergebnisse liefert sie und wie zeigt sie ungültige Eingaben an? Ein number-Typ beantwortet dabei nicht alle fachlichen Fragen. Er erlaubt beispielsweise auch negative Zahlen und NaN. Ein Vertrag für Mengen kann deshalb zusätzlich sichere ganze Zahlen verlangen. Halte die Prüfung nahe am Eintrittspunkt. Ein kleiner klarer Vertrag ist leichter zu testen und zu verwenden als viele stillschweigende Sonderregeln.`,why:`Aufrufer sollen wissen, welche Werte erlaubt sind und ob ein unzulässiger Wert abgelehnt oder still verändert wird.`,code:`function mengePruefen(menge: number): number {
  if (!Number.isSafeInteger(menge) || menge < 0) {
    throw new Error('Menge muss eine nicht negative sichere Ganzzahl sein');
  }
  return menge;
}`,codeNote:`Eigenständige Funktion. Der Vertrag betrifft bereits als number vorliegende Werte; unbekannte externe Daten benötigen davor zusätzlich eine Typprüfung.`,task:`Lies die Prüfung und formuliere den Vertrag: Welche Menge ist erlaubt, und welche Zusagen fehlen für bestand und menge? Was liefert die Funktion für bestand = 10, menge = 3, und was passiert bei menge = 0? Ergänze danach nur die Prüfung für bestand und die Grenze menge > bestand.`,starter:`function reservieren(bestand: number, menge: number): number {
  if (!Number.isSafeInteger(menge) || menge < 0) {
    throw new Error("Menge muss eine nicht negative sichere Ganzzahl sein");
  }
  return bestand - menge;
}`,solution:`function reservieren(bestand: number, menge: number): number {
  if (!Number.isSafeInteger(bestand) || bestand < 0 ||
      !Number.isSafeInteger(menge) || menge < 0) {
    throw new Error("Bestand und Menge müssen gültige Ganzzahlen sein");
  }
  if (menge > bestand) throw new Error("Bestand reicht nicht");
  return bestand - menge;
}`,explanation:`number erlaubt auch negative Zahlen, Brüche, NaN und Unendlichkeit; die Prüfung schränkt den Vertrag auf nicht negative sichere Ganzzahlen ein. Für bestand = 10 und menge = 3 liefert die Funktion 7. menge = 0 bleibt erlaubt, weil 0 nicht negativ und nicht größer als der Bestand ist. Die zweite Prüfung behandelt die fachliche Grenze: Eine Reservierung darf den Bestand nicht überschreiten. Fehler werden ausdrücklich geworfen, statt still einen falschen Wert zurückzugeben.`,question:`Welche Zusage fehlt beim Typ number allein?`,choices:[`Dass der Wert als Zahl typisiert ist.`,`Dass der Wert eine nicht negative sichere Ganzzahl ist.`,`Dass Zahlen verglichen werden dürfen.`],answer:1,feedback:`number beschreibt eine breite Wertmenge. Fachliche Einschränkungen müssen ausdrücklich geprüft werden.`},{id:`grenzfaelle-systematisch-testen`,title:`Grenzfälle aus Regeln ableiten`,minutes:18,body:`Gute Tests entstehen aus Regeln und Risiken, nicht aus möglichst vielen ähnlichen Beispielen. Unterscheide einen gewöhnlichen Fall, gültige Grenzen und ungültige Eingaben. Prüfe bei einer Fehlererwartung ausdrücklich, dass tatsächlich ein Fehler entsteht. Ein Test darf nicht nur deshalb bestehen, weil sein Prüfpfad nie erreicht wurde. Kleine selbstständige Prüfungen reichen hier zum Lernen. In einem Teamprojekt übernimmt ein Testwerkzeug die Ausführung und Berichterstattung, während die fachlichen Erwartungen weiterhin von dir festgelegt werden.`,why:`Grenzfalltests entdecken typische Vergleichsfehler und bewahren vereinbarte Ablehnungen bei späteren Änderungen.`,code:`function quadrat(wert: number): number { return wert * wert; }
for (const [eingabe, erwartet] of [[0, 0], [3, 9], [-2, 4]] as const) {
  if (quadrat(eingabe) !== erwartet) throw new Error('Quadrat falsch');
}`,codeNote:`Eigenständige Tests ohne Paket. as const bewahrt hier die festen Testpaare für die Typprüfung und validiert keine externen Daten.`,task:`Lies die Funktion und die beiden Grenztests. Erkläre, warum 0 und 100 gültige Grenzen sind. Ergänze danach nur die Prüfung, dass 101 tatsächlich abgelehnt wird, ohne den Testfehler mit dem erwarteten Fehler zu verwechseln.`,starter:`function prozent(wert: number): number {
  if (!Number.isFinite(wert) || wert < 0 || wert > 100) {
    throw new Error('Außerhalb des Bereichs');
  }
  return wert / 100;
}
if (prozent(0) !== 0) throw new Error('Untere Grenze');
if (prozent(100) !== 1) throw new Error('Obere Grenze');`,solution:`function prozent(wert: number): number {
  if (!Number.isFinite(wert) || wert < 0 || wert > 100) {
    throw new Error('Außerhalb des Bereichs');
  }
  return wert / 100;
}
if (prozent(0) !== 0) throw new Error('Untere Grenze');
if (prozent(100) !== 1) throw new Error('Obere Grenze');
let abgelehnt = false;
try {
  prozent(101);
} catch {
  abgelehnt = true;
}
if (!abgelehnt) throw new Error('101 wurde akzeptiert');`,explanation:`0 und 100 sind die äußeren erlaubten Werte; 0 / 100 ist 0, 100 / 100 ist 1. 101 liegt außerhalb und muss einen Fehler auslösen. Der try-Block enthält nur den Aufruf, das Merken der Ablehnung und die Prüfung stehen außerhalb. So kann der eigene Testfehler nicht versehentlich als erwartete Ablehnung gezählt werden. Ein Test, der nur wegen eines nie erreichten Prüfpfads besteht, wäre wertlos.`,question:`Warum steht die letzte Prüfung außerhalb von try?`,choices:[`Damit ihr eigener Fehler nicht als erwartete Ablehnung gefangen wird.`,`Weil if in try verboten ist.`,`Damit 101 doch erlaubt wird.`],answer:0,feedback:`Nur der Funktionsaufruf soll die erwartete Ablehnung auslösen. Der Fehler des Tests selbst muss nach außen sichtbar bleiben.`},{id:`ki-aenderung-pruefen`,title:`Eine KI-Änderung am Verhalten prüfen`,minutes:20,body:`Ein KI-Vorschlag ist eine Änderung, die dieselbe Prüfung braucht wie jeder andere Beitrag. Lies zuerst die Anforderung und dann den Diff, also die geänderten Zeilen. Frage bei jeder Änderung, welches Verhalten dadurch anders wird. Achte besonders auf entfernte Prüfungen, neue Zusicherungen und veränderte Grenzwerte. Eine kurze plausible Erklärung ersetzt keinen Nachweis. Übernimm nur Änderungen, die du nachvollziehen kannst, und ergänze einen Test für das konkret gefährdete Verhalten statt bloß den vorgeschlagenen Code nachzuschreiben.`,why:`Auch gut formulierte KI-Vorschläge können Regeln unbemerkt abschwächen, während Typprüfung und einfache Erfolgsbeispiele weiterhin bestehen.`,code:`// Zu prüfender Diff:
// - if (alter >= 18) return 'Zugang';
// + if (alter > 18) return 'Zugang';
function zugang(alter: number): string {
  if (alter >= 18) return 'Zugang';
  return 'Kein Zugang';
}`,codeNote:`Der Diff ist als Kommentar dargestellt; die Funktion darunter zeigt den bisherigen Vertrag. Keine KI-Anbindung oder zusätzliche Abhängigkeit erforderlich.`,task:`Lies den Diff und die aktuelle Funktion. Erkläre, für welche Eingabe sich das Verhalten ändert und warum die Typprüfung das nicht bemerkt. Korrigiere danach nur den Operator und ergänze Tests für 17 und 18.`,starter:`// Vorschlag:
// - if (alter >= 18) return 'Zugang';
// + if (alter > 18) return 'Zugang';
function zugang(alter: number): string {
  if (alter > 18) return 'Zugang';
  return 'Kein Zugang';
}`,solution:`function zugang(alter: number): string {
  if (alter >= 18) return 'Zugang';
  return 'Kein Zugang';
}
if (zugang(17) !== 'Kein Zugang') throw new Error('17 muss abgelehnt werden');
if (zugang(18) !== 'Zugang') throw new Error('18 muss zugelassen werden');`,explanation:`> 18 lehnt genau 18 ab, >= 18 lässt 18 zu. Nur dieser Grenzwert ändert sich; 17 und 19 verhalten sich gleich. Beide Varianten liefern string, deshalb sieht die Typprüfung keinen Unterschied. Der Test für 18 scheitert mit > und besteht mit >=; der Test für 17 sichert die andere Seite. Eine plausible Begründung der KI ersetzt keinen Test am gefährdeten Grenzwert.`,question:`Welcher Nachweis bewertet diesen Diff am besten?`,choices:[`Die KI nennt ihn eine Optimierung.`,`Die Funktion hat weiterhin einen Rückgabetyp.`,`Ein Test für die veränderte Grenze 18.`],answer:2,feedback:`Die relevante Verhaltensänderung liegt am Grenzwert. Genau dort muss der Nachweis ansetzen.`},{id:`refactoring-mit-verhaltensschutz`,title:`Refaktorieren ohne Regeln zu ändern`,minutes:18,body:`Ein Refactoring verändert die Struktur des Codes, während sein vereinbartes Verhalten erhalten bleibt. Sichere deshalb zuerst wichtige Beispiele ab und ändere dann einen überschaubaren Teil. Eine häufige Verbesserung ist das Zusammenführen wirklich gleicher Regeln. Gleiche Zeichenfolgen allein reichen dafür nicht; entscheidend ist dieselbe fachliche Bedeutung. Behalte während der Änderung Rückgabewerte, Fehlerverhalten und Seiteneffekte im Blick. Wenn du gleichzeitig eine neue Anforderung umsetzt, lässt sich später schwerer erkennen, welche Änderung einen Fehler verursacht hat.`,why:`Eine gemeinsam benannte Regel lässt sich an einer Stelle verstehen und pflegen, wenn mehrere Aufrufer wirklich dieselbe Entscheidung benötigen.`,code:`function istVolljaehrig(alter: number): boolean {
  return alter >= 18;
}
function darfBuchen(alter: number): boolean {
  return istVolljaehrig(alter);
}`,codeNote:`Eigenständiges Strukturbeispiel. Beide Funktionen verwenden ausdrücklich dieselbe Grenze; daraus folgt keine allgemeine Gleichheit anderer Fachregeln.`,task:`Lies beide Funktionen und vergleiche ihre Grenze. Erkläre, warum eine gemeinsame Funktion hatMengenrabatt das Verhalten nicht ändern darf. Ziehe danach nur die Regel heraus und ergänze Prüfungen für 9 und 10.`,starter:`function etikett(menge: number): string {
  return menge >= 10 ? 'Rabatt' : 'Normal';
}
function rabattProzent(menge: number): number {
  return menge >= 10 ? 5 : 0;
}
console.log(etikett(10), rabattProzent(10));`,solution:`function hatMengenrabatt(menge: number): boolean {
  return menge >= 10;
}
function etikett(menge: number): string {
  return hatMengenrabatt(menge) ? 'Rabatt' : 'Normal';
}
function rabattProzent(menge: number): number {
  return hatMengenrabatt(menge) ? 5 : 0;
}
console.log(etikett(10), rabattProzent(10)); // Rabatt 5
if (etikett(9) !== 'Normal' || rabattProzent(9) !== 0) throw new Error('Grenze 9');
if (etikett(10) !== 'Rabatt' || rabattProzent(10) !== 5) throw new Error('Grenze 10');`,explanation:`Beide Funktionen verwenden exakt dieselbe Entscheidung menge >= 10; nur ihre Folgen unterscheiden sich. Die gemeinsame Funktion benennt diese Regel einmal. Entscheidend ist die fachliche Gleichheit, nicht eine zufällig gleiche Zahl. Die Tests bei 9 und 10 beweisen, dass die Grenze erhalten bleibt: 9 gehört zu Normal beziehungsweise 0, 10 zu Rabatt beziehungsweise 5. Eine gleichzeitige neue Anforderung würde diese Nachweise vermischen.`,question:`Was kennzeichnet ein Refactoring?`,choices:[`Jede Änderung erhält automatisch neue Funktionen.`,`Die Struktur ändert sich bei bewahrtem vereinbartem Verhalten.`,`Tests werden grundsätzlich entfernt.`],answer:1,feedback:`Refactoring verbessert die Struktur. Eine veränderte Rabattgrenze wäre dagegen eine zusätzliche Verhaltensänderung.`},{id:`abhaengigkeiten-testbar-machen`,title:`Zeit als Eingabe behandeln`,minutes:18,body:`Manche Funktionen hängen unbemerkt von der Umgebung ab, etwa von der aktuellen Uhrzeit. Das erschwert wiederholbare Tests: Derselbe Aufruf kann morgen etwas anderes liefern. Mache eine solche Abhängigkeit ausdrücklich zur Eingabe, wenn die Entscheidung unabhängig von der Beschaffung des Wertes sein kann. Eine Funktion berechnet dann das Ergebnis aus übergebenen Werten, während der aufrufende Programmteil die echte Zeit liest. Dafür brauchst du zunächst weder ein großes Muster noch ein zusätzliches Testpaket.`,why:`Explizite Zeitwerte ermöglichen zuverlässige Tests direkt vor, auf und nach einem Ablaufzeitpunkt.`,code:`function istAbgelaufen(ablaufMs: number, jetztMs: number): boolean {
  return jetztMs >= ablaufMs;
}
console.log(istAbgelaufen(1000, 999));
console.log(istAbgelaufen(1000, 1000));`,codeNote:`Eigenständige Berechnung mit Millisekundenwerten. Im echten Aufrufer kann Date.now() den aktuellen Zeitpunkt liefern; Tests verwenden feste Zahlen.`,task:`Erkläre, warum restzeit mit Date.now schwer zu testen ist und was die Übergabe von jetztMs verbessert. Was bedeutet Math.max(0, ...) für eine abgelaufene Zeit? Entferne danach nur Date.now und prüfe zwei feste Zeitpunkte.`,starter:`function restzeit(ablaufMs: number): number {
  return ablaufMs - Date.now();
}
// Tests wären von der aktuellen Uhrzeit abhängig.`,solution:`function restzeit(ablaufMs: number, jetztMs: number): number {
  return Math.max(0, ablaufMs - jetztMs);
}
if (restzeit(1000, 800) !== 200) throw new Error('Restzeit vor Ablauf');
if (restzeit(1000, 1200) !== 0) throw new Error('Restzeit nach Ablauf');`,explanation:`Date.now() liest eine veränderliche Umgebung; derselbe Aufruf kann zu unterschiedlichen Zeiten unterschiedliche Ergebnisse liefern. Mit jetztMs als Parameter wird die Beschaffung der Zeit vom Berechnen getrennt. Math.max verhindert negative Restzeiten nach Ablauf. Die festen Werte 800 und 1200 machen die Tests wiederholbar: vor Ablauf 200, danach 0. Der aufrufende Programmteil kann weiterhin Date.now() übergeben.`,question:`Warum wird jetztMs übergeben?`,choices:[`Damit die Entscheidung mit festen Zeiten prüfbar ist.`,`Damit die Uhr schneller läuft.`,`Damit TypeScript Zeitwerte automatisch validiert.`],answer:0,feedback:`Die explizite Eingabe trennt die Zeitbeschaffung von der Berechnung und erlaubt reproduzierbare Grenzfalltests.`},{id:`abschlussprojekt-bestellpruefung`,title:`Abschlussprojekt: Eine Bestellung prüfen`,minutes:35,body:`Zum Abschluss verbindest du Eingabeprüfung, Typmodell, Berechnung und Tests in einer kleinen Bestellprüfung. Die Eingabe gilt als unbekannt, auch wenn das lokale Beispiel korrekt aussieht. Erst nach überprüften Eigenschaften entsteht ein verwendbarer Datensatz. Trenne diese Grenze von der Preisberechnung, damit beide Aufgaben überschaubar bleiben. Verwende sichere ganze Centbeträge und prüfe auch das berechnete Ergebnis. Das Projekt ist bewusst lokal: Eine spätere API-Anbindung kann dieselbe Validierung verwenden, ohne die Fachregel neu zu schreiben.`,why:`Ein vollständiger kleiner Datenweg zeigt, wie TypeScript-Zusagen, echte Laufzeitprüfungen und Verhaltenstests zusammenarbeiten.`,code:`type Bestellung = { preisCent: number; menge: number };
function gesamtCent(bestellung: Bestellung): number {
  const summe = bestellung.preisCent * bestellung.menge;
  if (!Number.isSafeInteger(summe)) throw new Error('Summe zu groß');
  return summe;
}`,codeNote:`Lokales Abschlussprojekt ohne Imports, Netzwerk oder Pakete. Die Berechnung setzt validierte nicht negative Werte voraus; der Parser in der Lösung stellt diese für den Datenweg her.`,task:`Verfolge den Datenweg von unknown bis zur Ausgabe. Welche ungültigen Werte kommen mit den vorhandenen Prüfungen durch? Warum kann selbst eine formal gültige Bestellung eine unsichere Summe ergeben? Ergänze danach nur die fehlenden Zahlprüfungen sowie die Tests für Erfolg, Nullmenge, Textmenge und Überlauf.`,starter:`type Bestellung = { preisCent: number; menge: number };
function lesen(wert: unknown): Bestellung {
  if (typeof wert !== 'object' || wert === null ||
      !('preisCent' in wert) || typeof wert.preisCent !== 'number' ||
      !('menge' in wert) || typeof wert.menge !== 'number') {
    throw new Error('Ungültige Bestellung');
  }
  return { preisCent: wert.preisCent, menge: wert.menge };
}
function gesamtCent(bestellung: Bestellung): number {
  return bestellung.preisCent * bestellung.menge;
}
const eingabe: unknown = { preisCent: 250, menge: 3 };
console.log(gesamtCent(lesen(eingabe)));`,solution:`type Bestellung = { preisCent: number; menge: number };
function lesen(wert: unknown): Bestellung {
  if (typeof wert !== 'object' || wert === null ||
      !('preisCent' in wert) || typeof wert.preisCent !== 'number' ||
      !Number.isSafeInteger(wert.preisCent) || wert.preisCent < 0 ||
      !('menge' in wert) || typeof wert.menge !== 'number' ||
      !Number.isSafeInteger(wert.menge) || wert.menge < 0) {
    throw new Error('Ungültige Bestellung');
  }
  return { preisCent: wert.preisCent, menge: wert.menge };
}
function gesamtCent(bestellung: Bestellung): number {
  const summe = bestellung.preisCent * bestellung.menge;
  if (!Number.isSafeInteger(summe)) throw new Error('Summe zu groß');
  return summe;
}
const eingabe: unknown = { preisCent: 250, menge: 3 };
if (gesamtCent(lesen(eingabe)) !== 750) throw new Error('Falsche Summe');
if (gesamtCent(lesen({ preisCent: 250, menge: 0 })) !== 0) throw new Error('Nullmenge');
for (const ungueltig of [
  { preisCent: 250, menge: '3' },
  { preisCent: Number.MAX_SAFE_INTEGER, menge: 2 },
]) {
  let abgelehnt = false;
  try { gesamtCent(lesen(ungueltig)); } catch { abgelehnt = true; }
  if (!abgelehnt) throw new Error('Ungültiger Fall wurde akzeptiert');
}
console.log('Alle Prüfungen bestanden');`,explanation:`lesen prüft die Objektform und die Typen, aber nicht die fachlichen Zahlgrenzen: Ein negativer Preis oder eine unsichere Ganzzahl käme durch. gesamtCent multipliziert ohne Ergebnisprüfung; zwei gültige Faktoren können eine unsichere Summe ergeben. Die ergänzten Bedingungen schließen negative, gebrochene und unsicher große Werte aus, die Summenprüfung fängt den Überlauf. Die Tests sichern Erfolg (750), Nullmenge (0), Textmenge und Überlauf. Der Typ Bestellung beschreibt nur das geprüfte Ergebnis; er ersetzt keine Laufzeitprüfung externer Daten.`,question:`Welche Aufgabe bleibt trotz des Typs Bestellung notwendig?`,choices:[`Alle Werte ungeprüft mit as bestätigen.`,`Jede Zahl automatisch als Preis akzeptieren.`,`Externe Eingaben und fachliche Zahlengrenzen zur Laufzeit prüfen.`],answer:2,feedback:`Der Typ unterstützt deinen eigenen Code. Erst ausführbare Validierung und Ergebnisprüfungen sichern die angenommenen Regeln für tatsächlich eingelesene Werte.`}]}],Ne=[{id:`foundations`,title:`Deine ersten Python-Schritte`,level:`Einstieg`,icon:`🌱`,description:`In 14 kleinen Schritten von einem benannten Wert bis zur eigenen Funktion.`,lessons:[{id:`names-and-output`,title:`Ein Name für einen Wert`,minutes:5,body:`Eine Variable gibt einem Wert einen Namen. In der ersten Zeile bindet das Gleichheitszeichen den Namen name an den Text Ada. Die doppelten Anführungszeichen markieren Text; sie gehören nicht zu seinem Inhalt. In der zweiten Zeile liest Python den Wert von name. print ist eine eingebaute Funktion: Sie gibt den Wert zwischen ihren Klammern aus. Führst du diese beiden Zeilen in Python aus, ist die fertige Ausgabe Ada, ohne Anführungszeichen. Die Zuweisung allein zeigt noch nichts an.`,why:`Benannte Werte machen Informationen wiederverwendbar, statt denselben Text überall einzutippen.`,code:`name = "Ada"
print(name)`,codeNote:`Benötigt Python 3. Die Beispiele werden hier nicht automatisch ausgeführt.`,task:`Verfolge beide Zeilen: Welchen Wert hat name beim Aufruf von print, und was erscheint in der Ausgabe? Notiere deine Vorhersage. Ändere den Namen danach optional zu Lina und überlege, was sich ändert.`,starter:`name = "Ada"
print(name)`,solution:`name = "Ada"
print(name)  # Ausgabe: Ada
# Mit "Lina" wäre die Ausgabe Lina, ebenfalls ohne Anführungszeichen.`,explanation:`Die Zuweisung bindet den Text Ada an den Namen name. print liest den Wert hinter dem Namen; die Anführungszeichen begrenzen den Text nur im Programm. Deshalb erscheint Ada ohne Begrenzungszeichen. Mit Lina änderst du nur den gebundenen Wert, nicht die print-Zeile.`,question:`Was erscheint bei print(name), wenn name den Text Ada enthält?`,choices:[`name`,`Ada`,`'Ada' mit Anführungszeichen`],answer:1,feedback:`Ausgegeben wird der gebundene Wert Ada, nicht der Name name. Die Anführungszeichen gehören zur Schreibweise im Code und erscheinen nicht in der Ausgabe.`},{id:`numeric-values`,title:`Zahlen als Werte`,minutes:5,body:`Python kann neben Text auch Zahlen speichern. Eine ganze Zahl schreibst du ohne Anführungszeichen, beispielsweise 3. Sie heißt in Python int. Eine Zahl mit Nachkommastellen heißt float und verwendet im Programm einen Punkt statt eines deutschen Kommas. Diese Namen beschreiben Arten von Werten; du musst sie noch nicht in deinen Code schreiben. Die Zuweisung und print funktionieren genauso wie bei Text. Achte beim Abtippen darauf, dass eine Zahl in Anführungszeichen wieder Text wäre.`,why:`Preise, Mengen und Messwerte brauchen Zahlen, damit du später damit rechnen kannst.`,code:`quantity = 3
price = 2.5
print(quantity)
print(price)`,codeNote:`Python 3; die zwei print-Aufrufe erzeugen zwei Ausgabezeilen.`,task:`Lies die vier Zeilen und notiere, welche zwei Werte gespeichert werden und welche zwei Ausgabezeilen entstehen. Achte auf den Unterschied zwischen 3 und 2.5. Ändere optional quantity zu 7 und price zu 4.5 und überlege, was sich an den Ausgaben ändert.`,starter:`quantity = 3
price = 2.5
print(quantity)
print(price)`,solution:`quantity = 3
price = 2.5
print(quantity)  # 3
print(price)     # 2.5
# Mit 7 und 4.5 wären die Ausgaben 7 und 4.5.`,explanation:`3 ist eine ganze Zahl, 2.5 eine Gleitkommazahl. print zeigt jeweils nur den Wert, nicht den Typ; der Punkt trennt die Nachkommastellen. 4,5 mit Komma wäre keine einzelne Dezimalzahl in Python. Mit 7 und 4.5 ändern sich nur die beiden ausgegebenen Werte.`,question:`Welche Schreibweise ist eine Zahl mit Nachkommastelle?`,choices:[`'4.5'`,`4,5`,`4.5`],answer:2,feedback:`Python verwendet für eine einzelne Dezimalzahl einen Punkt. 4,5 würde als zwei getrennte Zahlen gelesen, und Anführungszeichen machen aus 4.5 Text.`},{id:`text-values`,title:`Text genau lesen`,minutes:5,body:`Ein Textwert heißt in Python String. Du kannst ihn mit einfachen oder doppelten Anführungszeichen begrenzen, solange Anfang und Ende zusammenpassen. Leerzeichen innerhalb dieser Grenzen gehören zum Wert. Leerzeichen außerhalb dienen meist nur der Lesbarkeit. Ein Satz mit einem Apostroph lässt sich bequem in doppelte Anführungszeichen setzen. Python versteht den Inhalt dabei nicht als Anweisung: Auch Wörter wie print sind innerhalb eines Strings einfach Text. Die Ausgabe zeigt genau den gespeicherten Inhalt, ohne die äußeren Begrenzungszeichen.`,why:`Meldungen, Namen und Benutzereingaben sind Text; genaue Grenzen verhindern verwirrende Schreibfehler.`,code:`message = "Hallo Ada"
print(message)`,codeNote:`Python 3; einfache und doppelte Anführungszeichen erzeugen dieselbe Art von Textwert.`,task:`Untersuche den Textwert: Welche Zeichen gehören zum Inhalt, welche nur zur Schreibweise? Notiere, was print ausgibt. Ändere optional den Text zu Los geht’s! und achte darauf, welche Anführungszeichen außen stehen müssen.`,starter:`message = "Hallo Ada"
print(message)`,solution:`message = "Hallo Ada"
print(message)  # Ausgabe: Hallo Ada
# Optional: "Los geht's!" ist gültig, weil außen doppelte Anführungszeichen stehen.`,explanation:`Alles zwischen den äußeren doppelten Anführungszeichen gehört zum Inhalt, auch das Leerzeichen. Die Begrenzungszeichen selbst werden nicht mit ausgegeben. Ein Apostroph im Text kollidiert nicht mit doppelten äußeren Zeichen; bei einfachen äußeren Zeichen müsste er escaped werden.`,question:`Was gehört bei "Hallo Ada" zum gespeicherten Text?`,choices:[`Das Leerzeichen zwischen den Wörtern`,`Die äußeren Anführungszeichen`,`Das Gleichheitszeichen der Zuweisung`],answer:0,feedback:`Alles zwischen den Begrenzungszeichen gehört zum String, einschließlich des Leerzeichens. Die äußeren Anführungszeichen und das Gleichheitszeichen sind Programmzeichen, kein Textinhalt.`},{id:`reassignment`,title:`Einen Wert ersetzen`,minutes:5,body:`Programme arbeiten ihre Zeilen normalerweise von oben nach unten ab. Du kannst einem vorhandenen Namen später einen anderen Wert zuweisen. Das Gleichheitszeichen bedeutet hier also nicht eine zeitlose mathematische Gleichheit, sondern eine Zuweisung an dieser Stelle des Ablaufs. Beim ersten print steht noch der erste Wert bereit, beim zweiten der neue. Eine frühere Ausgabe verändert sich dadurch nicht rückwirkend. Lies das Beispiel langsam Zeile für Zeile und notiere nach jeder Zuweisung den gerade gültigen Wert.`,why:`Ein Spielstand oder Bearbeitungsstatus verändert sich während eines Programmlaufs.`,code:`status = 'offen'
print(status)
status = 'fertig'
print(status)`,codeNote:`Python 3; die Ausgabe lautet zuerst offen, danach fertig.`,task:`Verfolge status Zeile für Zeile. Notiere nach jeder Zuweisung den aktuellen Wert und beide Ausgaben. Erkläre, warum die erste Ausgabe offen bleibt. Ändere optional die beiden Texte zu geplant und gestartet.`,starter:`status = 'offen'
print(status)
status = 'fertig'
print(status)`,solution:`status = 'offen'
print(status)   # offen
status = 'fertig'
print(status)   # fertig
# Die erste Ausgabe bleibt offen; nur spätere Zugriffe sehen 'fertig'.`,explanation:`Python arbeitet die Zeilen von oben nach unten ab. Jede Zuweisung ersetzt die Bindung an dieser Stelle; print liest jeweils den zu diesem Zeitpunkt gültigen Wert. Eine bereits erfolgte Ausgabe wird nicht rückwirkend geändert. Mit geplant und gestartet erscheinen entsprechend diese beiden Texte.`,question:`Ändert eine spätere Zuweisung bereits ausgegebenen Text?`,choices:[`Ja, jede Ausgabe wird aktualisiert`,`Nein, nur spätere Zugriffe lesen den neuen Wert`,`Nur bei Textwerten`],answer:1,feedback:`Die erste Ausgabe ist bereits geschehen. Die neue Bindung wirkt nur auf folgende Zugriffe, unabhängig davon, ob der Wert Text oder eine Zahl ist.`},{id:`arithmetic`,title:`Mit Zahlen rechnen`,minutes:6,body:`Auf der rechten Seite einer Zuweisung darf eine Rechnung stehen. Python berechnet zuerst deren Ergebnis und bindet anschließend den Namen daran. Das Pluszeichen addiert Zahlen, das Minuszeichen zieht sie ab, ein Stern multipliziert und ein Schrägstrich dividiert. Wie in der Mathematik gilt Punktrechnung vor Strichrechnung; runde Klammern können die Reihenfolge festlegen. Im Beispiel wird zuerst die Stückzahl mit dem Preis multipliziert. Beide Ausgangswerte bleiben dabei erhalten, denn das Ergebnis bekommt einen eigenen Namen.`,why:`So berechnest du Kosten oder Restmengen aus vorhandenen Daten statt Ergebnisse von Hand einzutragen.`,code:`quantity = 3
price = 4
total = quantity * price
print(total)`,codeNote:`Python 3; für dieses Beispiel reichen ganze Zahlen.`,task:`Zerlege die Berechnung: Welche Werte haben quantity und price, und welchen Wert erhält total? Notiere die Ausgabe. Ändere optional 3 zu 5 und 4 zu 6 und überlege, welches Ergebnis total dann erhält.`,starter:`quantity = 3
price = 4
total = quantity * price
print(total)`,solution:`quantity = 3
price = 4
total = quantity * price  # 3 * 4 = 12
print(total)             # 12
# Mit 5 und 6 wäre total 30.`,explanation:`Python berechnet zuerst die rechte Seite: 3 * 4 ergibt 12. Erst danach wird 12 an total gebunden. quantity und price bleiben dabei erhalten. Mit 5 und 6 entsteht entsprechend 30.`,question:`Welches Zeichen multipliziert zwei Zahlen?`,choices:[`x`,`+`,`*`],answer:2,feedback:`Der Stern ist der Multiplikationsoperator. Ein x wäre ein Name, und das Pluszeichen addiert Zahlen oder verbindet Text.`},{id:`join-text`,title:`Text zusammensetzen`,minutes:6,body:`Das Pluszeichen hat bei zwei Textwerten eine andere Bedeutung als bei Zahlen: Es verbindet sie zu einem neuen String. Die ursprünglichen Texte bleiben dabei erhalten. Python fügt keine Leerzeichen von selbst hinzu. Soll zwischen einer Begrüßung und einem Namen ein Abstand stehen, muss er in einem der Texte vorkommen. Für diesen Schritt verbinden wir ausschließlich Strings. Eine Zahl lässt sich nicht einfach mit einem String addieren; diese unterschiedliche Bedeutung hängt von der Art der beteiligten Werte ab.`,why:`Du kannst persönliche Meldungen aus festen Wörtern und wechselnden Namen zusammensetzen.`,code:`name = 'Ada'
message = 'Hallo ' + name
print(message)`,codeNote:`Python 3; das Leerzeichen steht innerhalb des Textes Hallo.`,task:`Lies die Zuweisung von message: Woher kommt das Leerzeichen, und was gibt print aus? Notiere die Ausgabe. Ändere optional den festen Text zu Willkommen und prüfe im Kopf, ob die Ausgabe weiterhin ein Leerzeichen enthält.`,starter:`name = 'Ada'
message = 'Hallo ' + name
print(message)`,solution:`name = 'Ada'
message = 'Hallo ' + name   # 'Hallo ' + 'Ada' -> 'Hallo Ada'
print(message)              # Hallo Ada
# Optional: 'Willkommen ' + 'Ada' -> 'Willkommen Ada'`,explanation:`Das Pluszeichen verbindet zwei Strings zu einem neuen Wert. Das Leerzeichen steht am Ende des festen Textes; ohne dieses Zeichen wären Hallo und Ada direkt verbunden. name selbst bleibt unverändert. Bei Willkommen enthält die Ausgabe weiterhin ein Leerzeichen, weil es im festen Text steckt.`,question:`Was ergibt 'Hallo' + 'Ada'?`,choices:[`HalloAda`,`Hallo Ada`,`Eine Zahl`],answer:0,feedback:`Die Textverknüpfung ergänzt keinen Abstand. Ohne ein Leerzeichen im festen Text oder im Namen stehen die Wörter direkt zusammen.`},{id:`comparisons`,title:`Werte vergleichen`,minutes:6,body:`Ein Vergleich stellt eine Frage über Werte. Sein Ergebnis ist entweder True für wahr oder False für falsch. Diese beiden besonderen Werte heißen boolsche Werte und stehen ohne Anführungszeichen im Code. Zwei Gleichheitszeichen prüfen Gleichheit; ein einzelnes weist weiterhin einen Wert zu. Das Zeichen > prüft, ob links ein größerer Wert steht, und < prüft auf kleiner. Mit >= beziehungsweise <= zählt Gleichheit ebenfalls mit. Im Beispiel wird das Ergebnis des Vergleichs wie jeder andere Wert gespeichert.`,why:`Vergleiche liefern die Grundlage für Entscheidungen über Mengen, Grenzen oder passende Eingaben.`,code:`age = 18
is_adult = age >= 18
print(is_adult)`,codeNote:`Python 3; True und False beginnen jeweils mit einem Großbuchstaben.`,task:`Vergleiche die beiden Prüfungen quantity >= 5 und quantity == 5. Notiere für beide das Ergebnis und erkläre den Unterschied. Ändere optional quantity zu 6 und überlege, welche Ergebnisse dann entstehen.`,starter:`quantity = 5
print(quantity >= 5)
print(quantity == 5)`,solution:`quantity = 5
print(quantity >= 5)  # True
print(quantity == 5)  # True
# Mit quantity = 6: >= 5 bleibt True, == 5 wird False.`,explanation:`>= fragt, ob links mindestens 5 steht; == fragt nach genauer Gleichheit. Bei 5 sind beide Bedingungen wahr. Bei 6 bleibt >= wahr, während == falsch wird. Genau daran sieht man, dass ein Vergleich nicht nur prüft, ob eine Grenze erreicht ist.`,question:`Welcher Ausdruck prüft Gleichheit?`,choices:[`quantity = 5`,`quantity == 5`,`quantity + '5'`],answer:1,feedback:`== vergleicht zwei Werte. Ein einzelnes = weist zu, und quantity + "5" würde Zahl und Text addieren und einen TypeError auslösen.`},{id:`boolean-rules`,title:`Bedingungen verbinden`,minutes:6,body:`Mehrere boolsche Bedingungen lassen sich zu einer Regel verbinden. and verlangt, dass beide Bedingungen wahr sind. or verlangt mindestens eine wahre Bedingung; beide dürfen ebenfalls wahr sein. not kehrt einen boolschen Wert um. Wir verwenden diese Wörter hier nur mit True und False, damit ihre Wirkung leicht sichtbar bleibt. Die Namen links und rechts von and stehen für bereits gespeicherte Werte. Das Ergebnis ist wieder ein Wert, den du speichern und mit print untersuchen kannst.`,why:`Viele Freigaben brauchen mehrere Voraussetzungen, etwa eine vorhandene Karte und eine gültige Reservierung.`,code:`has_ticket = True
has_reservation = False
can_enter = has_ticket and has_reservation
print(can_enter)`,codeNote:`Python 3; and, or und not sind Schlüsselwörter und werden kleingeschrieben.`,task:`Verfolge die beiden gespeicherten Wahrheitswerte. Notiere, was die Kombination mit and und was die Kombination mit or ergibt, und erkläre den Unterschied. Ändere optional die and-Kombination zu or und überlege, warum sich die Ausgabe ändert.`,starter:`has_ticket = True
has_reservation = False
print(has_ticket and has_reservation)
print(has_ticket or has_reservation)`,solution:`has_ticket = True
has_reservation = False
print(has_ticket and has_reservation)  # False
print(has_ticket or has_reservation)   # True
# can_enter aus dem Beispiel wäre mit and False.`,explanation:`and verlangt, dass beide Seiten wahr sind. Hier ist has_reservation falsch, deshalb ergibt die Kombination False. or genügt eine wahre Seite; weil has_ticket wahr ist, ergibt sie True. Die gespeicherten Werte selbst werden dabei nicht verändert.`,question:`Wann ist True and False wahr?`,choices:[`Immer`,`Wenn die erste Bedingung wahr ist`,`Nie, beide müssten wahr sein`],answer:2,feedback:`and liefert nur True, wenn beide Seiten wahr sind. Eine einzige falsche Seite macht das Gesamtergebnis False, egal wie die andere Seite lautet.`},{id:`conditional-if`,title:`Nur bei Bedarf handeln`,minutes:7,body:`Mit if führst du eine Anweisung nur aus, wenn eine Bedingung wahr ist. Hinter if steht der Vergleich oder ein boolscher Wert, danach folgt ein Doppelpunkt. Die zugehörigen Anweisungen stehen in den nächsten Zeilen eingerückt. Verwende dafür vier Leerzeichen. Diese Einrückung ist in Python Teil der Bedeutung und nicht nur Dekoration. Eine anschließend wieder links beginnende Zeile gehört nicht mehr zum if-Block. Sie wird auch dann erreicht, wenn Python den eingerückten Teil übersprungen hat.`,why:`Eine Warnung soll nur erscheinen, wenn tatsächlich eine Grenze erreicht ist.`,code:`stock = 2
if stock < 3:
    print('Bitte nachbestellen')
print('Prüfung beendet')`,codeNote:`Python 3; übernimm die vier Leerzeichen vor der bedingten Ausgabe.`,task:`Lies den if-Block: Welche Bedingung wird geprüft, und welche Zeile gehört zum Block? Notiere, was bei stock = 2 ausgegeben wird. Ändere optional stock zu 3 und überlege, welche Ausgabe dann fehlt.`,starter:`stock = 2
if stock < 3:
    print('Bitte nachbestellen')
print('Prüfung beendet')`,solution:`stock = 2
if stock < 3:
    print('Bitte nachbestellen')  # wird ausgegeben
print('Prüfung beendet')          # wird immer ausgegeben
# Mit stock = 3 entfällt die erste Ausgabe.`,explanation:`2 ist kleiner als 3, deshalb läuft der eingerückte Block. Die letzte Zeile ist nicht eingerückt und gehört nicht zum if; sie läuft unabhängig von der Bedingung. Bei stock = 3 ist die Bedingung falsch, und nur Prüfung beendet erscheint.`,question:`Woran erkennt Python die Anweisungen innerhalb von if?`,choices:[`An ihrer Einrückung`,`An einer schließenden geschweiften Klammer`,`An ihrem Variablennamen`],answer:0,feedback:`Der Doppelpunkt eröffnet den Block; die Einrückung legt fest, welche Zeilen dazugehören. Eine wieder links beginnende Zeile steht außerhalb des Blocks.`},{id:`conditional-else`,title:`Eine Alternative anbieten`,minutes:7,body:`Ein else ergänzt einen if-Block um die Alternative. Ist die Bedingung wahr, läuft der if-Teil. Ist sie falsch, läuft der else-Teil. Bei diesem Paar wird genau einer der beiden Teile ausgeführt. else bekommt keine eigene Bedingung, aber ebenfalls einen Doppelpunkt. Es steht auf derselben Einrückungsebene wie if. Die Anweisungen darunter sind wieder eingerückt. So formulierst du zwei mögliche Wege, ohne eine gegenteilige Bedingung ein zweites Mal schreiben und später gemeinsam ändern zu müssen.`,why:`Eine Prüfung kann sowohl eine Erfolgsmeldung als auch eine hilfreiche Alternative liefern.`,code:`stock = 0
if stock > 0:
    print('Verfügbar')
else:
    print('Ausverkauft')`,codeNote:`Python 3; if und else beginnen hier beide ganz links.`,task:`Verfolge score = 8 durch if und else. Welcher Zweig läuft, und welche Meldung erscheint? Notiere die Ausgabe. Ändere optional score zu 10 und erkläre, welcher Zweig dann läuft.`,starter:`score = 8
if score >= 10:
    print('Bestanden')
else:
    print('Noch üben')`,solution:`score = 8
if score >= 10:
    print('Bestanden')   # wird übersprungen
else:
    print('Noch üben')   # wird ausgegeben
# Mit score = 10 läuft der if-Zweig: Bestanden.`,explanation:`8 erfüllt score >= 10 nicht, deshalb läuft ausschließlich der else-Block. Bei 10 ist die Bedingung wahr, dann läuft nur der if-Block. Bei diesem Paar wird immer genau einer der beiden Zweige ausgeführt; else ist keine Fehlerbehandlung.`,question:`Wann läuft der else-Teil?`,choices:[`Nach jedem if-Teil`,`Wenn die if-Bedingung falsch ist`,`Nur bei einem Programmfehler`],answer:1,feedback:`else ist der alternative Weg für eine falsche Bedingung. Bei einer wahren Bedingung wird else übersprungen, und ein Programmfehler ist etwas anderes.`},{id:`lists`,title:`Mehrere Werte sammeln`,minutes:7,body:`Eine Liste sammelt mehrere Werte in einer festen Reihenfolge. Du schreibst ihre Elemente zwischen eckige Klammern und trennst sie durch Kommas. Eine Liste kann auch leer sein. Mit einer Zahl in eckigen Klammern hinter dem Listennamen greifst du auf eine Position zu. Diese Positionsnummer heißt Index und beginnt bei null: Der erste Eintrag hat den Index 0, der zweite den Index 1. Ein Index außerhalb der vorhandenen Positionen verursacht einen Fehler statt einen leeren Ersatzwert.`,why:`Einkäufe, Aufgaben oder Messwerte lassen sich als gemeinsame Sammlung bearbeiten.`,code:`names = ['Ada', 'Lina', 'Mika']
print(names)
print(names[0])`,codeNote:`Python 3; die erste Ausgabe zeigt die Liste, die zweite nur ihren ersten Textwert.`,task:`Untersuche die Liste: Welchen Index haben Ada, Lina und Mika? Notiere beide Ausgaben von print. Ändere optional den Index zu 1 und überlege, welcher Name dann erscheint.`,starter:`names = ['Ada', 'Lina', 'Mika']
print(names)
print(names[0])`,solution:`names = ['Ada', 'Lina', 'Mika']  # Indizes: 0, 1, 2
print(names)     # ['Ada', 'Lina', 'Mika']
print(names[0])  # Ada
# names[1] wäre Lina.`,explanation:`Die Liste behält ihre Reihenfolge. print(names) zeigt die ganze Liste mit eckigen Klammern und Anführungszeichen; names[0] liest nur das Element an Index 0, also Ada. Index 1 bezeichnet den zweiten Eintrag Lina. Ein Index außerhalb der vorhandenen Positionen löst einen IndexError aus.`,question:`Welchen Index hat das erste Listenelement?`,choices:[`1`,`-100`,`0`],answer:2,feedback:`Python zählt Listenpositionen ab null. Für den ersten Eintrag verwendest du [0], für den zweiten [1].`},{id:`for-loops`,title:`Werte nacheinander bearbeiten`,minutes:8,body:`Eine for-Schleife besucht die Werte einer Sammlung nacheinander. Zwischen for und in steht ein frei gewählter Name für den aktuellen Wert. Hinter in steht die Sammlung, gefolgt von einem Doppelpunkt. Der eingerückte Block läuft einmal pro Element. Bei jedem Durchlauf bekommt der Schleifenname den nächsten Wert. Du brauchst dafür keine Positionsnummern. Ist die Liste leer, läuft der Block kein einziges Mal. Eine danach nicht mehr eingerückte Zeile wird erst nach Abschluss der ganzen Schleife ausgeführt.`,why:`Du kannst beliebig viele Einträge bearbeiten, ohne für jeden eine eigene Programmzeile zu schreiben.`,code:`names = ['Ada', 'Lina']
for name in names:
    print('Hallo ' + name)`,codeNote:`Python 3; der Schleifenblock ist wie ein if-Block um vier Leerzeichen eingerückt.`,task:`Verfolge die Schleife: Welchen Wert hat name in jedem Durchlauf, und welche zwei Zeilen erscheinen? Notiere die Spur. Ergänze die Liste optional um Mika und überlege, welche zusätzliche Ausgabe entsteht.`,starter:`names = ['Ada', 'Lina']
for name in names:
    print('Hallo ' + name)`,solution:`names = ['Ada', 'Lina']
for name in names:
    print('Hallo ' + name)  # 1. Durchlauf: Hallo Ada
                           # 2. Durchlauf: Hallo Lina
# Mit 'Mika' in der Liste käme Hallo Mika hinzu.`,explanation:`Die Schleife bindet name nacheinander an Ada und Lina und führt den eingerückten Block je einmal aus. Nach dem letzten Element endet sie. Ein dritter Listeneintrag würde einen dritten Durchlauf auslösen; die Liste selbst wird dabei nicht verändert.`,question:`Wie oft läuft der Schleifenblock bei einer Liste mit drei Einträgen?`,choices:[`Dreimal`,`Einmal`,`Bis die Liste gelöscht wird`],answer:0,feedback:`for besucht jeden Eintrag genau einmal. Die Zahl der Durchläufe entspricht der Zahl der Elemente; die Schleife löscht dabei nichts.`},{id:`define-functions`,title:`Eine eigene Aktion benennen`,minutes:8,body:`Eine Funktion fasst Anweisungen unter einem Namen zusammen. Du definierst sie mit def, einem selbst gewählten Namen, runden Klammern und einem Doppelpunkt. Der eingerückte Funktionskörper beschreibt die Aktion. Beim Definieren wird dieser Körper noch nicht ausgeführt. Erst ein Aufruf mit dem Namen und runden Klammern startet ihn. Unsere erste eigene Funktion braucht keine Eingaben, deshalb bleiben die Klammern leer. Mehrere Aufrufe führen denselben Körper jeweils erneut aus, ohne dass du die darin enthaltenen Zeilen kopieren musst.`,why:`Wiederkehrende Aktionen bekommen einen verständlichen Namen und lassen sich an einer Stelle ändern.`,code:`def greet():
    print('Hallo!')

greet()
greet()`,codeNote:`Python 3; die Aufrufe stehen außerhalb des eingerückten Funktionskörpers.`,task:`Lies die Definition und die beiden Aufrufe. Wann wird der Funktionskörper ausgeführt, und wie viele Ausgaben entstehen? Notiere die Spur. Ändere optional den Text im Körper zu Bis bald! und überlege, was beide Aufrufe dann ausgeben.`,starter:`def greet():
    print('Hallo!')

greet()
greet()`,solution:`def greet():
    print('Hallo!')  # läuft erst beim Aufruf

greet()  # Ausgabe: Hallo!
greet()  # Ausgabe: Hallo!
# Mit 'Bis bald!' gäben beide Aufrufe Bis bald! aus.`,explanation:`def legt nur die Funktion an; der eingerückte Körper wartet auf einen Aufruf. Jeder Aufruf greet() führt ihn erneut aus. Deshalb erscheinen zwei identische Zeilen, und eine Änderung im Körper wirkt auf beide Aufrufe.`,question:`Was startet den Körper einer bereits definierten Funktion greet?`,choices:[`Nur der Name greet ohne Klammern`,`Der Aufruf greet()`,`Eine Leerzeile`],answer:1,feedback:`Die Klammern kennzeichnen den Aufruf. Der bloße Name würde die Funktion nur bezeichnen, und eine Definition allein führt ihren Körper nicht aus.`},{id:`parameters-and-return`,title:`Eingaben und Ergebnisse`,minutes:9,body:`Ein Parameter ist ein Name in den Klammern einer Funktionsdefinition. Beim Aufruf erhält er den übergebenen Wert, das Argument. Damit kann dieselbe Funktion unterschiedliche Eingaben bearbeiten. return gibt ein Ergebnis an die aufrufende Stelle zurück und beendet diesen Funktionsaufruf. Eine Rückgabe zeigt noch nichts auf dem Bildschirm an. Du kannst sie speichern, weiterverarbeiten oder mit print ausgeben. Im Beispiel gehört number zum jeweiligen Aufruf; result nimmt anschließend dessen berechneten Rückgabewert auf. So trennst du Berechnung und Anzeige.`,why:`Eine Berechnung wird wiederverwendbar, wenn Eingaben variieren und das Ergebnis weiterverarbeitet werden kann.`,code:`def double(number):
    return number * 2

result = double(4)
print(result)`,codeNote:`Python 3; return steht innerhalb des eingerückten Funktionskörpers.`,task:`Verfolge den Aufruf double(4): Welchen Wert erhält number, was berechnet return, und was gibt print aus? Notiere die Spur. Ändere optional das Argument zu 7 und überlege, welches Ergebnis result dann enthält.`,starter:`def double(number):
    return number * 2

result = double(4)
print(result)`,solution:`def double(number):
    return number * 2  # number = 4, Rückgabe 8

result = double(4)  # result = 8
print(result)       # 8
# Mit double(7) wäre result 14.`,explanation:`Beim Aufruf wird das Argument 4 an den Parameter number gebunden. return berechnet 8 und gibt diesen Wert an die Aufrufstelle zurück; die Zuweisung speichert ihn in result. print zeigt den gespeicherten Wert. return selbst erzeugt keine Ausgabe.`,question:`Was unterscheidet return von print?`,choices:[`return zeigt immer Text an`,`Beide machen immer dasselbe`,`return liefert einen Wert an die aufrufende Stelle`],answer:2,feedback:`return stellt einen Wert für die aufrufende Stelle bereit. print ist für die sichtbare Ausgabe zuständig; ohne print bliebe das Ergebnis unsichtbar.`}]},{id:`core`,title:`Python-Werkzeuge kennenlernen`,level:`Grundlagen vertiefen`,icon:`🧰`,description:`Passende Datenstrukturen, Bibliotheken, Fehlerbehandlung und erste überprüfbare Funktionen.`,lessons:[{id:`dictionary-keys`,title:`Werte unter Schlüsseln speichern`,minutes:8,body:`Ein Dictionary ordnet Schlüsseln Werte zu. Geschweifte Klammern umschließen die Einträge; innerhalb eines Eintrags trennt ein Doppelpunkt Schlüssel und Wert. Kommas trennen mehrere Einträge. Anders als bei einer Liste suchst du hier nicht über eine Position, sondern etwa über einen sprechenden Textschlüssel. Eckige Klammern lesen den zugehörigen Wert. Eine Zuweisung an denselben Schlüssel ersetzt ihn. Jeder Schlüssel kommt nur einmal vor. Der Zugriff auf einen fehlenden Schlüssel verursacht einen KeyError, den du später gezielt behandeln kannst.`,why:`Zusammengehörige Angaben wie Name und Punktestand sind über Schlüssel leichter verständlich als über Positionsnummern.`,code:`player = {'name': 'Ada', 'score': 3}
player['score'] = 5
print(player['name'])
print(player['score'])`,codeNote:`Python 3; die Schlüssel sind hier Strings und stehen deshalb in Anführungszeichen.`,task:`Verfolge das Dictionary: Welchen Wert hat score vor und nach der Zuweisung? Notiere beide print-Ausgaben. Erkläre, warum der Zugriff über einen Schlüssel und nicht über eine Position erfolgt. Ändere optional den Namen zu Lina und überlege, welche Ausgabe sich ändert.`,starter:`player = {'name': 'Ada', 'score': 3}
player['score'] = 5
print(player['name'])
print(player['score'])`,solution:`player = {'name': 'Ada', 'score': 3}
player['score'] = 5       # ersetzt 3 durch 5
print(player['name'])     # Ada
print(player['score'])    # 5
# 'name' und 'score' sind Schlüssel, keine Listenpositionen.`,explanation:`Der Wert unter dem Schlüssel score ist zunächst 3. Die Zuweisung ersetzt diesen Wert durch 5; der Eintrag name bleibt unberührt. Der Zugriff über eckige Klammern sucht den Schlüssel, nicht die zweite Position. Ein fehlender Schlüssel würde einen KeyError auslösen.`,question:`Was bezeichnet 'score' in player['score']?`,choices:[`Einen Schlüssel`,`Die zweite Listenposition`,`Eine Funktion`],answer:0,feedback:`Ein Dictionary wird über seine Schlüssel angesprochen. Die Reihenfolge der Einträge ist für den Zugriff nicht entscheidend, und score ist keine Funktion.`},{id:`unique-sets`,title:`Doppelte Werte vermeiden`,minutes:8,body:`Ein Set ist eine Sammlung unterschiedlicher Werte. Du kannst es mit geschweiften Klammern und Werten ohne Doppelpunkte schreiben. Mehrfach genannte gleiche Werte werden nur einmal gespeichert. Die Funktion len liefert die Anzahl der Elemente. Mit in prüfst du, ob ein Wert enthalten ist; das Ergebnis ist boolsch. Sets haben keine verlässliche Positionsreihenfolge und unterstützen keinen Zugriff über einen Index. Für ein leeres Set brauchst du set(), denn leere geschweifte Klammern erzeugen bereits ein leeres Dictionary.`,why:`Eindeutige Kategorien oder bereits besuchte Kennungen lassen sich ohne eigene Duplikatprüfung sammeln.`,code:`tags = {'python', 'lernen', 'python'}
print(len(tags))
print('python' in tags)`,codeNote:`Python 3; das Beispiel gibt eine Anzahl und einen Mitgliedschaftstest aus, keine Set-Reihenfolge.`,task:`Untersuche das Set: Wie viele Elemente bleiben übrig, und was ergibt der Test auf python? Notiere beide Ausgaben. Erkläre, warum die doppelte Nennung keine Rolle spielt. Prüfe optional im Kopf, was 'web' in tags ergibt.`,starter:`tags = {'python', 'lernen', 'python'}
print(len(tags))
print('python' in tags)`,solution:`tags = {'python', 'lernen', 'python'}
print(len(tags))          # 2
print('python' in tags)   # True
# 'web' in tags wäre False.`,explanation:`Das Set speichert python nur einmal; übrig bleiben python und lernen, also zwei Elemente. Der in-Test prüft die Mitgliedschaft und liefert True. Eine Position wie tags[0] gibt es bei Sets nicht, und die Ausgabereihenfolge ist nicht verlässlich.`,question:`Wie viele Elemente enthält {1, 1, 2}?`,choices:[`Drei`,`Zwei`,`Eines`],answer:1,feedback:`Sets speichern gleiche Werte nur einmal. Aus {1, 1, 2} bleiben 1 und 2, also zwei Elemente.`},{id:`tuples-and-unpacking`,title:`Zusammengehörige Werte auspacken`,minutes:8,body:`Ein Tuple hält Werte in einer Reihenfolge fest, erlaubt aber kein Ersetzen einzelner Einträge. Im Beispiel kennzeichnen runde Klammern und Kommas das Wertepaar. Entscheidend für ein Tuple ist das Komma; bei einem einzelnen Eintrag muss es ebenfalls stehen. Durch Entpacken kannst du mehreren Namen gleichzeitig die enthaltenen Werte zuweisen. Die Anzahl der Namen muss zur Anzahl der Werte passen. Ein Tuple ist praktisch für feste Zusammenstellungen, macht enthaltene veränderbare Objekte jedoch nicht automatisch unveränderbar.`,why:`Ein Koordinatenpaar oder zwei Rückgabewerte bekommen beim Entpacken verständliche einzelne Namen.`,code:`point = (3, 5)
x, y = point
print(x)
print(y)`,codeNote:`Python 3; links von = stehen beim Entpacken zwei durch Komma getrennte Namen.`,task:`Verfolge point, x und y. Welchen Wert erhält jeder Name beim Entpacken, und was geben die beiden print-Aufrufe aus? Notiere die Spur. Ändere optional point zu (7, 2) und überlege, welche Ausgaben entstehen.`,starter:`point = (3, 5)
x, y = point
print(x)
print(y)`,solution:`point = (3, 5)
x, y = point      # x = 3, y = 5
print(x)          # 3
print(y)          # 5
# Mit (7, 2): x = 7, y = 2.`,explanation:`Beim Entpacken werden die Werte entsprechend ihrer Reihenfolge verteilt: erst 3 an x, dann 5 an y. Die Anzahl der Namen muss zur Anzahl der Werte passen. Das Tuple selbst bleibt unverändert; x und y sind eigene Namen für die enthaltenen Werte.`,question:`Was passiert bei x, y = (3, 5)?`,choices:[`Beide Namen erhalten das ganze Tuple`,`Die Werte werden addiert`,`x erhält 3 und y erhält 5`],answer:2,feedback:`Entpacken verteilt die Werte positionsweise auf die Namen. Es addiert nichts und weist nicht beiden Namen das ganze Tuple zu.`},{id:`standard-library-imports`,title:`Vorhandene Werkzeuge importieren`,minutes:8,body:`Python bringt eine Standardbibliothek mit. Ihre Werkzeuge sind in Modulen organisiert, die du mit import verfügbar machst. import math bindet beispielsweise den Namen math an das Mathematikmodul. Ein Punkt greift auf einen darin enthaltenen Namen zu. math.sqrt ruft mit nachfolgenden Klammern die Quadratwurzelfunktion auf. Du musst dieses Modul nicht zusätzlich installieren. Durch den Modulnamen bleibt beim Lesen sichtbar, woher die Funktion kommt. Importieren bedeutet allerdings nicht, dass alle denkbaren Zusatzpakete ebenfalls bereits vorhanden sind.`,why:`Bewährte Bibliotheksfunktionen sparen eigene Implementierungen für häufige Aufgaben.`,code:`import math

root = math.sqrt(81)
print(root)`,codeNote:`Python 3; math gehört zur Standardbibliothek und braucht keine Paketinstallation.`,task:`Lies Import und Aufruf: Woher kommt sqrt, und welchen Wert gibt print aus? Notiere die Ausgabe und erkläre, warum math.sqrt(81) eine Gleitkommazahl liefert. Ändere optional 81 zu 144.`,starter:`import math

root = math.sqrt(81)
print(root)`,solution:`import math

root = math.sqrt(81)  # math ist das Modul, sqrt die Funktion
print(root)           # 9.0
# Mit 144: 12.0`,explanation:`import math bindet den Modulnamen. Der Punkt wählt sqrt aus diesem Modul; die Klammern übergeben 81. sqrt liefert die Quadratwurzel als float, deshalb 9.0 statt 9. Das Modul gehört zur Standardbibliothek und muss nicht zusätzlich installiert werden.`,question:`Was macht import math verfügbar?`,choices:[`Das Standardbibliotheksmodul math`,`Alle externen Python-Pakete`,`Eine Variable mit dem Wert 81`],answer:0,feedback:`import math lädt genau dieses Modul. Der Punkt greift auf einen Namen darin zu; weitere Pakete oder eine Variable mit dem Wert 81 entstehen dadurch nicht.`},{id:`specific-exceptions`,title:`Erwartbare Fehler behandeln`,minutes:9,body:`Manche Operationen können scheitern, obwohl der Programmtext gültig ist. int wandelt beispielsweise passenden Text in eine ganze Zahl um, kann aber aus dem Wort drei keine Zahl lesen. Dabei entsteht eine Ausnahme vom Typ ValueError. Ein try-Block enthält den riskanten Schritt. Der zugehörige except-Block nennt die Ausnahme, die du behandeln möchtest. Nur bei diesem Fehler läuft seine eingerückte Alternative. Fange möglichst gezielt bekannte Fehler ab, damit unerwartete Programmfehler sichtbar bleiben und nicht als scheinbarer Erfolg verschwinden.`,why:`Ungültige Eingaben brauchen eine verständliche Reaktion statt eines unkontrollierten Programmabbruchs.`,code:`text = 'drei'
try:
    quantity = int(text)
    print(quantity)
except ValueError:
    print('Bitte eine ganze Zahl angeben')`,codeNote:`Python 3; try und except enden jeweils mit einem Doppelpunkt und besitzen eingerückte Blöcke.`,task:`Verfolge den try-Block mit text = 'drei'. Welche Anweisung scheitert, welcher except-Block läuft, und was erscheint? Notiere die Ausgabe. Ändere optional text zu '12' und überlege, welcher Weg dann läuft.`,starter:`text = 'drei'
try:
    quantity = int(text)
    print(quantity)
except ValueError:
    print('Bitte eine ganze Zahl angeben')`,solution:`text = 'drei'
try:
    quantity = int(text)  # scheitert mit ValueError
    print(quantity)       # wird übersprungen
except ValueError:
    print('Bitte eine ganze Zahl angeben')  # wird ausgegeben
# Mit '12': quantity = 12, Ausgabe 12; except läuft nicht.`,explanation:`int kann drei nicht in eine ganze Zahl umwandeln und löst ValueError aus. Damit wird der Rest des try-Blocks übersprungen und der passende except-Block ausgeführt. Bei 12 gelingt die Umwandlung, quantity enthält 12, und die Fehleralternative bleibt ungenutzt.`,question:`Welche Ausnahme behandeln wir bei int("drei") gezielt?`,choices:[`KeyError`,`ValueError`,`Jede denkbare Ausnahme gleichzeitig`],answer:1,feedback:`Der Text ist als Zahlenwert ungeeignet; int meldet das mit ValueError. KeyError gehört zu fehlenden Dictionary-Schlüsseln, und der except-Block nennt genau einen Typ.`},{id:`string-methods`,title:`Text bereinigen`,minutes:8,body:`Werte können passende Funktionen über einen Punkt bereitstellen. Solche Funktionen heißen Methoden. Bei einem String entfernt strip() äußere Leerzeichen und Zeilenumbrüche, während lower() Buchstaben kleinschreibt. Die leeren Klammern führen die jeweilige Methode aus. Beide Methoden liefern einen neuen String; der ursprüngliche Text bleibt unverändert. Wir speichern die Zwischenergebnisse bewusst unter eigenen Namen, damit jeder Schritt sichtbar ist. Leerzeichen mitten im Text entfernt strip nicht. Eine Bereinigung sollte immer zu den fachlichen Regeln deiner Anwendung passen.`,why:`Überflüssige Abstände und unterschiedliche Großschreibung sollen einfache Suchvergleiche nicht unnötig verhindern.`,code:`raw = '  PYTHON  '
trimmed = raw.strip()
normalized = trimmed.lower()
print(normalized)`,codeNote:`Python 3; Methoden gehören hier zu Stringwerten, nicht zu einem importierten Modul.`,task:`Verfolge raw, trimmed und normalized. Welchen Wert hat jeder Name, und was gibt print aus? Notiere die Spur. Ändere optional raw zu '  Ja  ' und überlege, ob der Vergleich mit 'ja' True ergibt.`,starter:`raw = '  PYTHON  '
trimmed = raw.strip()
normalized = trimmed.lower()
print(normalized)`,solution:`raw = '  PYTHON  '          # enthält äußere Leerzeichen
trimmed = raw.strip()       # 'PYTHON'
normalized = trimmed.lower()  # 'python'
print(normalized)           # python
# Mit '  Ja  ' -> 'ja'; der Vergleich mit 'ja' wäre True.`,explanation:`strip entfernt äußere Leerzeichen und Zeilenumbrüche, lower schreibt alle Buchstaben klein. Beide Methoden liefern neue Strings; raw und trimmed bleiben unverändert. Deshalb braucht der nächste Schritt einen eigenen Namen. Mit  Ja  entsteht ja, und der Vergleich mit ja wäre True.`,question:`Verändert raw.strip() den String in raw selbst?`,choices:[`Immer`,`Nur bei Großbuchstaben`,`Nein, es liefert einen neuen String`],answer:2,feedback:`Strings sind unveränderbar; strip liefert einen neuen Wert. Du musst den Rückgabewert speichern oder direkt weiterverwenden, sonst bleibt raw unverändert.`},{id:`unit-tests`,title:`Verhalten mit unittest prüfen`,minutes:12,body:`Ein Test vergleicht ein tatsächliches Ergebnis mit einer Erwartung. unittest gehört zur Standardbibliothek. Die Zeile class DoubleTests(unittest.TestCase) legt eine Testklasse als vorgegebenen Rahmen an; Klassen musst du dafür noch nicht selbst entwerfen. Eine darin eingerückte Methode beginnt mit test_, damit unittest sie findet. self bezeichnet das aktuelle Testobjekt. self.assertEqual vergleicht zwei Werte und meldet eine Abweichung. unittest.main() startet den Testlauf beim direkten Ausführen dieser Datei. Ein bestandener Beispieltest beweist allerdings noch nicht die Richtigkeit für alle möglichen Eingaben.`,why:`Wiederholbare Prüfungen zeigen, wenn eine spätere Änderung ein bereits erwartetes Verhalten beschädigt.`,code:`import unittest

def double(number):
    return number * 2

class DoubleTests(unittest.TestCase):
    def test_positive(self):
        self.assertEqual(double(3), 6)

unittest.main()`,codeNote:`Als eigenständige Datei test_double.py speichern und mit python test_double.py starten. Nicht für eine interaktive Notebook-Zelle gedacht.`,task:`Lies den Test, ohne ihn hier auszuführen: Welchen Aufruf prüft test_positive, und welche Erwartung vergleicht assertEqual? Erkläre, was ein Fehlschlag bedeuten würde. Ergänze optional eine Methode test_zero für double(0).`,starter:`import unittest

def double(number):
    return number * 2

class DoubleTests(unittest.TestCase):
    def test_positive(self):
        self.assertEqual(double(3), 6)

unittest.main()`,solution:`import unittest

def double(number):
    return number * 2

class DoubleTests(unittest.TestCase):
    def test_positive(self):
        self.assertEqual(double(3), 6)  # tatsächlich 6, erwartet 6

    # Optional:
    def test_zero(self):
        self.assertEqual(double(0), 0)

unittest.main()`,explanation:`test_positive ruft double(3) auf und vergleicht den Rückgabewert 6 mit der Erwartung 6. Ein Fehlschlag würde bedeuten, dass der tatsächliche Wert abweicht; der Test repariert den Code nicht. test_zero prüft den Grenzwert 0. Der Methodenname muss mit test_ beginnen, damit unittest die Methode beim Testlauf findet.`,question:`Was macht assertEqual(actual, expected)?`,choices:[`Es prüft beide Werte auf Gleichheit`,`Es verändert actual passend zur Erwartung`,`Es beweist sämtliche Eigenschaften der Funktion`],answer:0,feedback:`Eine Assertion prüft eine konkrete Erwartung. Sie verändert den tatsächlichen Wert nicht und deckt nicht automatisch alle Fälle ab.`},{id:`list-comprehensions`,title:`Eine neue Liste ableiten`,minutes:9,body:`Eine List Comprehension beschreibt eine neue Liste aus einer vorhandenen Sammlung. Innerhalb eckiger Klammern steht zuerst der Ausdruck für jeden neuen Wert, danach folgen for, ein Elementname, in und die Ausgangssammlung. Lies das Beispiel als: Berechne number mal zwei für jede Zahl in numbers. Anders als ein normaler Schleifenblock braucht diese Schreibweise keinen Doppelpunkt. Die Ausgangsliste wird nicht verändert. Nutze diese Form für kurze, gut lesbare Umwandlungen; mehrere Aktionen oder komplizierte Entscheidungen passen besser in eine gewöhnliche Schleife.`,why:`Einfache Umwandlungen ganzer Sammlungen werden knapp, ohne die ursprünglichen Daten zu überschreiben.`,code:`numbers = [1, 2, 3]
doubled = [number * 2 for number in numbers]
print(doubled)`,codeNote:`Python 3; die gesamte Ergebnisliste wird sofort im Speicher aufgebaut.`,task:`Lies die Comprehension als Kurzschleife: Welchen Wert hat number in jedem Durchlauf, und wie entsteht doubled? Notiere die Ausgabe. Ändere optional number * 2 zu number * number und überlege, welche neue Liste entsteht.`,starter:`numbers = [1, 2, 3]
doubled = [number * 2 for number in numbers]
print(doubled)`,solution:`numbers = [1, 2, 3]
doubled = [number * 2 for number in numbers]  # [2, 4, 6]
print(doubled)                                # [2, 4, 6]
# Mit number * number: [1, 4, 9].`,explanation:`Die Comprehension liest numbers von links nach rechts und berechnet für jedes Element den Ausdruck vor dem for. Die Ergebnisse bilden eine neue Liste; numbers bleibt [1, 2, 3]. Ein Doppelpunkt ist hier nicht nötig, weil kein Anweisungsblock folgt. Mit number * number entstehen die Quadrate 1, 4 und 9.`,question:`Wird numbers durch diese List Comprehension verändert?`,choices:[`Ja, ihre Einträge werden ersetzt`,`Nein, es entsteht eine neue Liste`,`Ja, sie wird geleert`],answer:1,feedback:`Die Comprehension liest numbers und baut eine eigene Ergebnisliste auf. Die Ausgangsliste wird weder verändert noch geleert.`}]},{id:`runtime`,title:`Die Laufzeit verstehen`,level:`Aufbau`,icon:`⚙️`,description:`Dateien, gemeinsame Objekte, verzögerte Verarbeitung und kontrollierte Nebenläufigkeit.`,lessons:[{id:`files-with-context`,title:`Dateien zuverlässig schließen`,minutes:10,body:`open öffnet eine Datei und liefert ein Dateiobjekt. Der Modus w schreibt und ersetzt vorhandenen Inhalt; r liest. encoding="utf-8" legt die Textkodierung ausdrücklich fest. Diese benannten Argumente bestehen aus einem Parameternamen, einem Gleichheitszeichen und einem Wert. with verwaltet die geöffnete Datei, und as bindet sie innerhalb des Blocks an einen Namen. Beim Verlassen des Blocks wird sie auch bei einer Ausnahme geschlossen. write schreibt Text, read liest ihn. Die Zeichenfolge \\n im String steht für einen Zeilenumbruch.`,why:`Dateiinhalte bleiben nach Programmende erhalten; kontrolliertes Schließen gibt die zugehörigen Ressourcen zuverlässig frei.`,code:`with open('lesson-note.txt', 'w', encoding='utf-8') as file:
    file.write('Hallo\\n')

with open('lesson-note.txt', 'r', encoding='utf-8') as file:
    text = file.read()
print(text)`,codeNote:`Python 3 mit Schreibrechten im Arbeitsordner. Überschreibt lesson-note.txt. Verwende einen Übungsordner; print ergänzt einen weiteren Zeilenumbruch.`,task:`Lies die beiden with-Blöcke: Was steht nach dem ersten Block in der Datei, und was gibt der zweite Block aus? Erkläre, wozu encoding und with dienen. Ändere optional den geschriebenen Text zu Python lernen und überlege die Ausgabe.`,starter:`with open('lesson-note.txt', 'w', encoding='utf-8') as file:
    file.write('Hallo\\n')

with open('lesson-note.txt', 'r', encoding='utf-8') as file:
    text = file.read()
print(text)`,solution:`with open('lesson-note.txt', 'w', encoding='utf-8') as file:
    file.write('Hallo\\n')  # Dateiinhalt: Hallo plus Zeilenumbruch
                           # with schließt die Datei am Blockende

with open('lesson-note.txt', 'r', encoding='utf-8') as file:
    text = file.read()     # text = 'Hallo\\n'
print(text)                # Hallo, plus zusätzlicher Umbruch von print
# Mit 'Python lernen\\n' erscheint entsprechend Python lernen.`,explanation:`Der Modus w leert die Datei und schreibt den Text. Die Zeichenfolge \\n im String steht für einen Zeilenumbruch. Der zweite Block liest genau diesen Inhalt; print hängt noch einen eigenen Umbruch an. with schließt die Datei auch bei einer Ausnahme und gibt die Ressource frei; encoding legt die Textkodierung ausdrücklich fest.`,question:`Was bedeutet der Dateimodus w für eine vorhandene Datei?`,choices:[`Er liest nur`,`Er hängt immer am Ende an`,`Er ersetzt ihren bisherigen Inhalt`],answer:2,feedback:`w öffnet zum Schreiben und leert vorhandenen Inhalt. Deshalb gehört das Beispiel in einen Übungsordner; zum Lesen wäre r, zum Anhängen a nötig.`},{id:`references-and-mutation`,title:`Zwei Namen, eine Liste`,minutes:9,body:`Eine Zuweisung kopiert bei einer Liste nicht automatisch deren Inhalt. Nach shared = original verweisen beide Namen auf dasselbe Listenobjekt. Die Methode append hängt einen Wert an dieses Objekt an. Deshalb ist die Änderung über beide Namen sichtbar. copy() erzeugt dagegen eine neue äußere Liste. Diese Kopie ist flach: Enthaltene Listen oder andere veränderbare Objekte würden weiterhin gemeinsam verwendet. Unser Beispiel enthält nur Zahlen, sodass eine flache Kopie für die gewünschte Trennung ausreicht.`,why:`Unerwartete gemeinsame Änderungen sind eine häufige Fehlerquelle beim Weiterreichen von Listen.`,code:`original = [1, 2]
shared = original
shared.append(3)
print(original)`,codeNote:`Python 3; append verändert die Liste direkt und liefert kein neues Listenobjekt als Ergebnis.`,task:`Verfolge die beiden Namen: Warum sieht man append(3) auch in original? Notiere beide Ausgaben. Erkläre, was copy() ändern würde. Ersetze optional shared = original durch shared = original.copy().`,starter:`original = [1, 2]
shared = original
shared.append(3)
print(original)
print(shared)`,solution:`original = [1, 2]
shared = original          # beide Namen zeigen auf dasselbe Listenobjekt
shared.append(3)           # verändert dieses eine Objekt
print(original)            # [1, 2, 3]
print(shared)              # [1, 2, 3]
# Mit shared = original.copy() bliebe original [1, 2].`,explanation:`Die Zuweisung kopiert keine Liste, sondern bindet einen zweiten Namen an dasselbe Objekt. append verändert das Objekt, deshalb sehen beide Namen die 3. copy() erzeugt eine neue äußere Liste; eine spätere Änderung an der Kopie erreicht original dann nicht mehr. Die Kopie ist flach, was für die Zahlen hier ausreicht.`,question:`Was passiert bei shared = original mit einer Liste?`,choices:[`Beide Namen verweisen auf dieselbe Liste`,`Alle enthaltenen Objekte werden tief kopiert`,`original wird gelöscht`],answer:0,feedback:`Eine normale Zuweisung bindet einen weiteren Namen an das vorhandene Objekt. Es entsteht keine Kopie, und original wird nicht gelöscht.`},{id:`iterator-consumption`,title:`Iteration hat einen Zustand`,minutes:9,body:`Eine Liste kannst du mehrfach durchlaufen. Ein Iterator merkt sich dagegen die aktuelle Position in einem Durchlauf. iter erzeugt einen Iterator aus einer passenden Sammlung, next fordert dessen nächsten Wert an. Ist nichts mehr übrig, löst next ohne Ersatzwert StopIteration aus. Eine for-Schleife erledigt dieses Weitergehen und Beenden für dich. list sammelt alle noch verfügbaren Werte eines Iterators in einer Liste. Bereits verbrauchte Werte erscheinen dabei nicht erneut. Ein neuer Iterator über dieselbe Liste beginnt wieder von vorne.`,why:`Dateiströme und viele Bibliotheksergebnisse liefern Werte schrittweise; versehentliches Vorab-Lesen kann Daten verbrauchen.`,code:`names = ['Ada', 'Lina', 'Mika']
iterator = iter(names)
print(next(iterator))
print(list(iterator))`,codeNote:`Python 3; die Ausgabe zeigt zuerst Ada, dann die verbleibende Liste mit Lina und Mika.`,task:`Verfolge den Iterator: Welchen Wert liefert das erste next, und welche Werte bleiben für list? Notiere beide Ausgaben. Erkläre, warum ein zweites list(iterator) nicht wieder alle Namen zeigt. Ergänze optional einen zweiten next-Aufruf.`,starter:`names = ['Ada', 'Lina', 'Mika']
iterator = iter(names)
print(next(iterator))
print(list(iterator))`,solution:`names = ['Ada', 'Lina', 'Mika']
iterator = iter(names)
print(next(iterator))  # Ada
print(list(iterator))  # ['Lina', 'Mika']
# Nach einem weiteren next (Lina) bliebe für list nur ['Mika'].`,explanation:`iter erzeugt einen Iterator mit Positionszustand. next liefert Ada und rückt weiter; list sammelt nur die noch nicht verbrauchten Werte Lina und Mika. Ein zweiter list-Aufruf fände danach nichts mehr, weil der Iterator erschöpft ist. Ein neuer iter(names)-Aufruf würde dagegen wieder bei Ada beginnen.`,question:`Was enthält list(iterator) nach einem bereits gelesenen Wert?`,choices:[`Immer alle ursprünglichen Werte`,`Nur die noch verfügbaren Werte`,`Immer eine leere Liste`],answer:1,feedback:`Ein Iterator merkt sich seinen Fortschritt. list setzt ihn nicht zurück, sondern liest nur die verbleibenden Werte; nach dem letzten Wert wäre die Liste leer.`},{id:`generator-yield`,title:`Werte bei Bedarf erzeugen`,minutes:10,body:`Eine Funktion mit yield ist eine Generatorfunktion. Ihr Aufruf liefert zunächst einen Generator, der wie ein Iterator schrittweise Werte bereitstellt. yield gibt einen Wert heraus und pausiert die Funktion an dieser Stelle. Beim nächsten Anfordern läuft sie dahinter weiter. return würde den Aufruf dagegen beenden. Im Beispiel erzeugt range(3) nacheinander die Zahlen null bis zwei; die obere Grenze gehört nicht dazu. Die for-Schleife fordert jeweils nur den nächsten Generatorwert an, statt vorher eine Ergebnisliste aufzubauen.`,why:`Große Datenmengen lassen sich schrittweise verarbeiten, ohne alle Ergebnisse gleichzeitig zu speichern.`,code:`def squares():
    for number in range(3):
        yield number * number

for value in squares():
    print(value)`,codeNote:`Python 3; ein verbrauchter Generator beginnt nicht erneut. Ein neuer Funktionsaufruf erzeugt einen neuen Generator.`,task:`Verfolge squares(): Welche Werte erzeugt range(3), und was gibt die for-Schleife aus? Notiere die Spur. Erkläre, wann der Generator pausiert. Ändere optional range(3) zu range(4) und überlege die zusätzliche Ausgabe.`,starter:`def squares():
    for number in range(3):
        yield number * number

for value in squares():
    print(value)`,solution:`def squares():
    for number in range(3):      # 0, 1, 2
        yield number * number    # pausiert nach jeder Rückgabe

for value in squares():
    print(value)                 # 0, 1, 4 (je eine Zeile)
# range(4) ergänzt 9.`,explanation:`range(3) liefert 0, 1 und 2; die obere Grenze gehört nicht dazu. yield gibt jeweils das Quadrat heraus und pausiert; die Schleife fordert den nächsten Wert erst bei Bedarf an. Deshalb entsteht keine vollständige Ergebnisliste im Voraus. range(4) fügt den Wert 9 hinzu.`,question:`Was unterscheidet yield von return?`,choices:[`yield speichert automatisch eine Datei`,`yield führt immer alles sofort aus`,`yield pausiert und kann später fortsetzen`],answer:2,feedback:`Ein Generator merkt sich die Position nach yield und setzt dort beim nächsten Anfordern fort. return würde den Aufruf beenden, und eine Datei wird dabei nicht automatisch gespeichert.`},{id:`annotations-and-runtime`,title:`Typangaben sind keine Laufzeitprüfung`,minutes:10,body:`Typannotationen beschreiben erwartete Arten von Werten. Nach einem Parameternamen kennzeichnet : int eine erwartete ganze Zahl. Hinter den Klammern beschreibt -> int den Rückgabewert. Python erzwingt diese Angaben beim Aufruf normalerweise nicht. Editoren und zusätzliche Typprüfer können damit jedoch unpassende Aufrufe erkennen. Im Beispiel funktioniert die Multiplikation auch für Text und wiederholt ihn, obwohl die Annotation int erwartet. Soll ein Programm Eingaben zur Laufzeit ablehnen, braucht es zusätzliche Prüfungen oder eine passende Validierung an seiner Eingabegrenze.`,why:`Typangaben dokumentieren Schnittstellen, ersetzen aber keine Prüfung tatsächlich eingelesener Daten.`,code:`def double(number: int) -> int:
    return number * 2

print(double(3))
print(double('ha'))`,codeNote:`Python 3; der zweite Aufruf verletzt absichtlich die Typangabe. Ein Typprüfer sollte ihn melden, Python selbst gibt haha aus.`,task:`Lies die Annotationen und beide Aufrufe. Welche Werte werden übergeben, und was gibt double('ha') aus? Erkläre, warum die Annotation den zweiten Aufruf nicht verhindert. Ändere optional 'ha' zu 4 und überlege beide Ausgaben.`,starter:`def double(number: int) -> int:
    return number * 2

print(double(3))
print(double('ha'))`,solution:`def double(number: int) -> int:
    return number * 2

print(double(3))     # 6
print(double('ha'))  # haha; die Annotation prüft zur Laufzeit nicht
# Mit double(4): 6 und 8.`,explanation:`Die Annotation beschreibt die Erwartung: number soll int sein, der Rückgabewert ebenfalls. Python bindet beim Aufruf trotzdem ha an number; der Stern wiederholt Text, daher haha. Ein Typprüfer könnte den Aufruf melden, die Laufzeit tut es nicht. Für echte Prüfungen braucht es Validierung an der Eingabegrenze.`,question:`Was bewirkt : int an einem Parameter normalerweise?`,choices:[`Es beschreibt den erwarteten Typ für Menschen und Werkzeuge`,`Es wandelt jeden Text automatisch um`,`Es verhindert jeden unpassenden Aufruf zur Laufzeit`],answer:0,feedback:`Annotationen sind Hinweise für Menschen und Werkzeuge. Sie wandeln nichts um und erzwingen normalerweise keine Laufzeitprüfung; der Aufruf mit Text bleibt möglich.`},{id:`async-await`,title:`Auf Arbeit warten, ohne zu blockieren`,minutes:12,body:`async def definiert eine asynchrone Funktion. Ihr Aufruf erzeugt ein Coroutine-Objekt; der Körper läuft dadurch noch nicht an. await wartet innerhalb einer solchen Funktion auf eine passende asynchrone Operation und kann dabei die Steuerung an die Ereignisschleife abgeben. asyncio.run startet diese Schleife für unser eigenständiges Programm. asyncio.sleep stellt hier eine Wartezeit dar, ohne den Thread mit normalem Schlafen zu blockieren. Einzelne nacheinander verwendete awaits sind trotzdem nacheinander organisiert und machen Arbeit nicht automatisch gleichzeitig.`,why:`Während langsamer Ein- oder Ausgabe kann eine Anwendung andere bereitstehende Aufgaben bearbeiten.`,code:`import asyncio

async def greet():
    await asyncio.sleep(0.01)
    return 'Hallo'

async def main():
    message = await greet()
    print(message)

asyncio.run(main())`,codeNote:`Als Python-3.10+-Skript ausführen. asyncio gehört zur Standardbibliothek. asyncio.run darf nicht in einer bereits laufenden Ereignisschleife gestartet werden.`,task:`Verfolge main: Wann startet greet, wann pausiert await, und was gibt print aus? Notiere die Reihenfolge. Erkläre, warum zwei aufeinanderfolgende awaits nicht automatisch parallel laufen. Ändere optional den Rückgabetext zu Bereit.`,starter:`import asyncio

async def greet():
    await asyncio.sleep(0.01)
    return 'Hallo'

async def main():
    message = await greet()
    print(message)

asyncio.run(main())`,solution:`import asyncio

async def greet():
    await asyncio.sleep(0.01)  # pausiert und gibt die Steuerung ab
    return 'Hallo'

async def main():
    message = await greet()    # wartet auf das Ergebnis
    print(message)             # Hallo

asyncio.run(main())            # startet die Ereignisschleife
# Mit 'Bereit' erscheint Bereit.`,explanation:`Der Aufruf greet() erzeugt eine Coroutine; erst await startet sie und wartet auf das Ergebnis. sleep pausiert, ohne den Thread zu blockieren, danach liefert greet Hallo. main setzt erst nach diesem await fort; zwei awaits hintereinander sind deshalb nacheinander geordnet. asyncio.run startet die Schleife für das eigenständige Programm.`,question:`Laufen zwei direkt aufeinanderfolgende awaits automatisch gleichzeitig?`,choices:[`Ja, immer auf zwei Prozessorkernen`,`Nein, der zweite beginnt hier erst nach dem ersten`,`Nur wenn beide Text liefern`],answer:1,feedback:`await wartet an dieser Stelle; der zweite Aufruf beginnt erst nach dem ersten. Gleichzeitiges Einplanen braucht zusätzliche Mittel wie gather oder Tasks.`},{id:`concurrent-gather`,title:`Unabhängige Aufgaben gemeinsam starten`,minutes:12,body:`asyncio.gather plant mehrere asynchrone Operationen gemeinsam ein und wartet auf ihre Ergebnisse. Dadurch können sich Wartezeiten überschneiden. Die Ergebnisliste folgt der Reihenfolge der übergebenen Operationen, nicht ihrer Fertigstellung. Nebenläufigkeit ist dabei keine Garantie für parallele Berechnung auf mehreren Prozessorkernen. CPU-intensive Schleifen blockieren weiterhin die Ereignisschleife, wenn sie nicht ausgelagert werden. Unsere Aufgaben geben nur eigene Ergebnisse zurück und verändern keinen gemeinsamen Zustand. Das erleichtert das Verständnis; gemeinsame Veränderungen, Fehler und Abbrüche benötigen zusätzliche Planung.`,why:`Unabhängige Ein- und Ausgabeaufgaben müssen nicht unnötig aufeinander warten.`,code:`import asyncio

async def load(name):
    await asyncio.sleep(0.01)
    return name

async def main():
    results = await asyncio.gather(load('A'), load('B'))
    print(results)

asyncio.run(main())`,codeNote:`Python 3.10+ als eigenständiges Skript. sleep simuliert Warten; es werden keine Netzwerkaufrufe ausgeführt.`,task:`Lies gather: Warum können sich die Wartezeiten überschneiden, und in welcher Reihenfolge stehen die Ergebnisse? Notiere die Ausgabe. Erkläre, was sich mit einem dritten load('C') ändert. Ergänze optional load('C').`,starter:`import asyncio

async def load(name):
    await asyncio.sleep(0.01)
    return name

async def main():
    results = await asyncio.gather(load('A'), load('B'))
    print(results)

asyncio.run(main())`,solution:`import asyncio

async def load(name):
    await asyncio.sleep(0.01)
    return name

async def main():
    results = await asyncio.gather(load('A'), load('B'), load('C'))
    print(results)  # ['A', 'B', 'C']

asyncio.run(main())`,explanation:`gather plant alle drei Coroutinen gemeinsam ein; ihre Wartezeiten können sich dadurch überschneiden. Die Ergebnisliste bleibt in der Reihenfolge der Argumente A, B, C, auch wenn eine Aufgabe früher fertig wird. Nebenläufigkeit bedeutet hier nicht automatisch parallele CPU-Arbeit; eine blockierende Schleife würde die Ereignisschleife weiterhin anhalten.`,question:`Welche Reihenfolge haben erfolgreiche gather-Ergebnisse?`,choices:[`Immer alphabetisch sortiert`,`Die Reihenfolge der Fertigstellung`,`Die Reihenfolge der übergebenen Operationen`],answer:2,feedback:`gather ordnet die Ergebnisse den übergebenen Argumenten zu, unabhängig vom Zeitpunkt ihrer Fertigstellung. Eine Sortierung findet dabei nicht statt.`},{id:`json-persistence`,title:`Strukturierte Daten speichern`,minutes:11,body:`JSON ist ein Textformat für einfache strukturierte Daten. Das Standardmodul json kann passende Python-Werte in dieses Format schreiben und wieder einlesen. dump schreibt einen Wert in ein geöffnetes Dateiobjekt, load liest daraus einen Wert zurück. Der bekannte with-Block übernimmt das Schließen. Nicht jedes Python-Objekt passt unverändert in JSON: Sets werden beispielsweise nicht direkt unterstützt, und Dictionaries sollten hier Textschlüssel verwenden. Eingelesene Daten verdienen außerdem eine Prüfung, bevor dein Programm auf bestimmte Schlüssel oder Wertearten vertraut.`,why:`Einstellungen und kleine Datensammlungen sollen zwischen Programmläufen strukturiert erhalten bleiben.`,code:`import json

settings = {'theme': 'dark'}
with open('lesson-settings.json', 'w', encoding='utf-8') as file:
    json.dump(settings, file)

with open('lesson-settings.json', 'r', encoding='utf-8') as file:
    restored = json.load(file)
print(restored['theme'])`,codeNote:`Python 3 mit Schreibrechten. Überschreibt lesson-settings.json im Arbeitsordner. Ungültiges JSON kann beim Einlesen einen Fehler auslösen.`,task:`Verfolge Schreiben und Einlesen: Welcher Python-Wert wird gespeichert, welcher Wert kommt zurück, und was gibt print aus? Notiere die Ausgabe. Erkläre, warum im JSON-Text doppelte Anführungszeichen stehen. Ändere optional dark zu light.`,starter:`import json

settings = {'theme': 'dark'}
with open('lesson-settings.json', 'w', encoding='utf-8') as file:
    json.dump(settings, file)

with open('lesson-settings.json', 'r', encoding='utf-8') as file:
    restored = json.load(file)
print(restored['theme'])`,solution:`import json

settings = {'theme': 'dark'}
with open('lesson-settings.json', 'w', encoding='utf-8') as file:
    json.dump(settings, file)   # JSON: {"theme": "dark"}

with open('lesson-settings.json', 'r', encoding='utf-8') as file:
    restored = json.load(file)  # wieder ein Dictionary
print(restored['theme'])        # dark
# Mit 'light' erscheint light.`,explanation:`dump übersetzt das Dictionary in JSON-Text; JSON verwendet für Schlüssel und Textwerte doppelte Anführungszeichen. load liest diesen Text und erzeugt wieder ein Dictionary. Der Zugriff über den Schlüssel theme liefert dark. Die eingelesenen Daten sollte das Programm prüfen, bevor es auf bestimmte Schlüssel oder Wertarten vertraut.`,question:`Welche Aufgabe übernimmt json.load(file)?`,choices:[`JSON aus einer geöffneten Datei einlesen`,`Jede Python-Klasse automatisch validieren`,`Eine Datei ausschließlich schließen`],answer:0,feedback:`load liest und interpretiert JSON. Fachliche Prüfungen der resultierenden Daten bleiben eine eigene Aufgabe; die Datei schließt der with-Block.`}]},{id:`professional`,title:`Verlässlich weiterentwickeln`,level:`Praxis`,icon:`🛠️`,description:`Klare Grenzen, überprüfte Änderungen und ein kleines eigenständiges Abschlussprojekt.`,lessons:[{id:`module-entry-point`,title:`Berechnung und Programmstart trennen`,minutes:11,body:`Eine Python-Datei kann direkt gestartet oder als Modul importiert werden. Python setzt dafür den besonderen Namen __name__: Beim direkten Start enthält er den Text __main__, beim Import den Modulnamen. Die Bedingung im Beispiel lässt main deshalb nur beim direkten Start laufen. Die Berechnungsfunktion bleibt unabhängig von der Ausgabe und kann später importiert und getestet werden. main sammelt die Schritte des eigentlichen Programms. Diese kleine Struktur reicht für viele erste Projekte; zusätzliche Dateien sollten erst mit einer verständlichen Verantwortung dazukommen.`,why:`Ein Import soll wiederverwendbare Funktionen bereitstellen, ohne unbeabsichtigt das ganze Programm zu starten.`,code:`def total(prices):
    return sum(prices)

def main():
    print(total([3, 4]))

if __name__ == '__main__':
    main()`,codeNote:`Als totals.py mit Python 3 speichern. sum addiert die Werte einer Sammlung. Der Startschutz verhindert die main-Ausführung beim Import.`,task:`Vergleiche direkten Start und Import: Wann ist __name__ gleich "__main__", und wann läuft main? Notiere, was beim direkten Start erscheint. Erkläre, warum der Import keine 7 ausgibt. Ändere optional die Liste zu [5, 6, 7] und überlege die Ausgabe.`,starter:`def total(prices):
    return sum(prices)

def main():
    print(total([3, 4]))

if __name__ == '__main__':
    main()`,solution:`def total(prices):
    return sum(prices)

def main():
    print(total([3, 4]))  # direkter Start: 7; beim Import nicht ausgeführt

if __name__ == '__main__':
    main()  # nur beim direkten Start wahr
# Mit [5, 6, 7] wäre die Ausgabe 18.`,explanation:`Beim direkten Start setzt Python __name__ auf __main__, die Bedingung ist wahr, und main läuft. Beim Import trägt __name__ den Modulnamen, die Bedingung ist falsch; total bleibt importierbar, ohne dass die Ausgabe startet. sum addiert 3 und 4 zu 7; mit [5, 6, 7] wären es 18.`,question:`Wann ist __name__ gleich "__main__"?`,choices:[`Bei jedem Import`,`Beim direkten Start der Datei`,`Nur innerhalb einer Klasse`],answer:1,feedback:`Der Startschutz unterscheidet direkte Ausführung von einem Import. Beim Import enthält __name__ den Modulnamen, nicht __main__.`},{id:`validate-boundaries`,title:`Ungültige Eingaben früh ablehnen`,minutes:11,body:`Eine Funktion braucht einen klaren Vertrag: Welche Eingaben akzeptiert sie, und was liefert sie zurück? Für eine Stückzahl verlangen wir hier eine nichtnegative ganze Zahl. type(quantity) liefert die konkrete Wertart; is not prüft, ob sie nicht genau int ist. Dadurch werden auch boolsche Werte ausgeschlossen, obwohl Python sie in manchen Rechnungen wie Zahlen behandelt. raise löst ausdrücklich eine Ausnahme aus. TypeError bezeichnet hier die falsche Wertart, ValueError einen unzulässigen Wert der richtigen Art. Erst nach diesen Prüfungen beginnt die Berechnung.`,why:`Klare Eingabegrenzen verhindern, dass ungültige Daten später schwer verständliche Folgefehler verursachen.`,code:`def cost(quantity):
    if type(quantity) is not int:
        raise TypeError('Ganze Zahl erforderlich')
    if quantity < 0:
        raise ValueError('Menge darf nicht negativ sein')
    return quantity * 5

print(cost(3))`,codeNote:`Python 3; die exakte Typprüfung ist eine bewusste Vertragsentscheidung dieses Beispiels, keine allgemeine Pflicht für jede Funktion.`,task:`Lies den Vertrag von cost: Welche Eingaben sind erlaubt, welche lösen TypeError oder ValueError aus? Verfolge cost(3), cost('3'), cost(True) und cost(-1) im Kopf. Ergänze optional einen try-Block für cost(-1), der Menge prüfen ausgibt.`,starter:`def cost(quantity):
    if type(quantity) is not int:
        raise TypeError('Ganze Zahl erforderlich')
    if quantity < 0:
        raise ValueError('Menge darf nicht negativ sein')
    return quantity * 5

print(cost(3))`,solution:`def cost(quantity):
    if type(quantity) is not int:
        raise TypeError('Ganze Zahl erforderlich')
    if quantity < 0:
        raise ValueError('Menge darf nicht negativ sein')
    return quantity * 5

print(cost(3))  # 15
# cost('3') -> TypeError; cost(True) -> TypeError (bool ist nicht exakt int)
# cost(-1) -> ValueError

try:
    print(cost(-1))
except ValueError:
    print('Menge prüfen')  # wird ausgegeben`,explanation:`Der Vertrag verlangt eine exakte int und einen nichtnegativen Wert. "3" ist Text, True ist bool; beide scheitern an der Typprüfung mit TypeError. -1 ist int, aber negativ, daher ValueError. Der try-Block fängt nur diesen erwarteten Wertefehler; cost(3) liefert 15.`,question:`Welche Eingabe führt bei diesem Vertrag zu ValueError?`,choices:[`'3'`,`True`,`-1`],answer:2,feedback:`-1 ist eine ganze Zahl, verletzt aber die Bedingung nichtnegativ. 3 und True scheitern bereits an der exakten Typprüfung und lösen TypeError aus.`},{id:`review-ai-change`,title:`Eine KI-Änderung überprüfen`,minutes:12,body:`Eine überzeugend erklärte KI-Änderung ist noch kein Beleg für korrektes Verhalten. Prüfe zuerst die konkrete Anforderung und dann die tatsächlich geänderten Zeilen. Hier lautet der Vertrag: Kostenloser Versand gilt ab 50 Euro, einschließlich genau 50. Ein vorgeschlagenes > übersieht diesen Grenzwert. Der unittest-Vergleich macht die Abweichung reproduzierbar. Lies außerdem, ob neue Abhängigkeiten oder Nebenwirkungen hinzukamen. Übernimm eine Korrektur erst nach eigener Prüfung und einem passenden Testlauf; weder ein Kommentar noch eine KI-Zusage ersetzt diese Schritte.`,why:`Kleine plausibel wirkende Änderungen können fachliche Grenzen verschieben, obwohl der Code weiterhin ausführbar ist.`,code:`import unittest

def shipping(total):
    if total > 50:
        return 0
    return 5

class ShippingTests(unittest.TestCase):
    def test_threshold(self):
        self.assertEqual(shipping(50), 0)

unittest.main()`,codeNote:`Python 3 als eigenständige Testdatei. Dieses Review-Beispiel enthält absichtlich einen Grenzwertfehler; der Test schlägt vor der Korrektur fehl.`,task:`Prüfe den KI-Vorschlag gegen die Regel: Kostenloser Versand ab einschließlich 50 Euro. Welchen Fall deckt test_threshold ab, und warum schlägt er mit > fehl? Korrigiere optional den Vergleich und ergänze die Grenztests für 49 und 51.`,starter:`import unittest

def shipping(total):
    if total > 50:
        return 0
    return 5

class ShippingTests(unittest.TestCase):
    def test_threshold(self):
        self.assertEqual(shipping(50), 0)

unittest.main()`,solution:`import unittest

def shipping(total):
    if total >= 50:   # Korrektur: 50 einschließen
        return 0
    return 5

class ShippingTests(unittest.TestCase):
    def test_threshold(self):
        self.assertEqual(shipping(50), 0)  # entlarvt >

    def test_below(self):
        self.assertEqual(shipping(49), 5)

    def test_above(self):
        self.assertEqual(shipping(51), 0)

unittest.main()`,explanation:`Mit > liefert shipping(50) den Wert 5, der Test erwartet 0 und schlägt fehl. Das ist der einzige Fall, der > und >= bei dieser Regel unterscheidet. >= schließt die Grenze ein; die Tests für 49 und 51 sichern beide Seiten ab. Erst nach diesem Nachweis sollte die Änderung übernommen werden.`,question:`Welcher Test entlarvt hier den Unterschied zwischen > und >=?`,choices:[`shipping(50) muss 0 ergeben`,`shipping(100) muss 0 ergeben`,`shipping(10) muss 5 ergeben`],answer:0,feedback:`Nur der exakte Grenzwert 50 trennt die beiden Vergleiche. 100 liegt in beiden Fällen darüber, 10 darunter; dort liefern > und >= dieselben Ergebnisse.`},{id:`behavior-preserving-refactoring`,title:`Refactoring ohne Verhaltensänderung`,minutes:12,body:`Refactoring verändert die innere Struktur, während das vereinbarte Verhalten erhalten bleibt. Unsere Funktion summiert bereits Zahlen korrekt, schreibt dafür aber eine eigene Schleife. sum übernimmt genau diese Aufgabe für die hier vereinbarten Listen ganzer Zahlen. Vor der Änderung hältst du Beispiele fest, darunter eine leere Liste und negative Werte. Danach prüfst du dieselben Erwartungen erneut. Verbinde die Vereinfachung nicht nebenbei mit neuen Eingaberegeln oder einem anderen Rückgabetyp. Kleine, getrennte Änderungen lassen sich leichter verstehen und bei Problemen zuordnen.`,why:`Einfacherer Code reduziert Wartungsarbeit, solange vorhandene Nutzer weiterhin dasselbe Ergebnis erhalten.`,code:`def total(numbers):
    result = 0
    for number in numbers:
        result = result + number
    return result

print(total([2, 3]))`,codeNote:`Python 3; der betrachtete Vertrag umfasst Listen ganzer Zahlen einschließlich leerer Listen.`,task:`Vergleiche die Schleife mit dem Vorschlag return sum(numbers). Welche Ergebnisse liefern beide für [2, 3], [] und [-2, 3]? Erkläre, warum das ein Refactoring ist. Ersetze optional die Schleife durch sum und behalte die Tests unverändert.`,starter:`import unittest

def total(numbers):
    result = 0
    for number in numbers:
        result = result + number
    return result

class TotalTests(unittest.TestCase):
    def test_values(self):
        self.assertEqual(total([2, 3]), 5)
        self.assertEqual(total([]), 0)
        self.assertEqual(total([-2, 3]), 1)

unittest.main()`,solution:`import unittest

def total(numbers):
    return sum(numbers)  # gleiche Ergebnisse für den vereinbarten Vertrag

class TotalTests(unittest.TestCase):
    def test_values(self):
        self.assertEqual(total([2, 3]), 5)
        self.assertEqual(total([]), 0)
        self.assertEqual(total([-2, 3]), 1)

unittest.main()`,explanation:`sum addiert die Elemente und liefert für [2, 3] den Wert 5, für [] den Wert 0 und für [-2, 3] den Wert 1. Das sind dieselben Ergebnisse wie bei der Schleife. Weil der Vertrag und alle Rückgaben gleich bleiben, ist die Strukturänderung ein Refactoring. Neue Fehlerfälle oder ein anderer Rückgabetyp wären dagegen Verhaltensänderungen.`,question:`Welche Änderung ist hier ein Refactoring?`,choices:[`Leere Listen plötzlich ablehnen`,`Die Schleife durch sum bei gleichem Vertrag ersetzen`,`Statt einer Zahl einen String zurückgeben`],answer:1,feedback:`Refactoring erhält das beobachtbare Verhalten. Eine zusätzliche Ablehnung leerer Listen oder ein String-Rückgabewert wäre eine Verhaltensänderung, keine reine Umstrukturierung.`},{id:`temporary-file-tests`,title:`Dateiverhalten isoliert testen`,minutes:13,body:`Dateitests sollen weder von alten Dateien abhängen noch echte Nutzerdaten überschreiben. TemporaryDirectory aus tempfile stellt dafür einen eigenen temporären Ordner bereit und räumt ihn nach dem with-Block wieder auf. Path aus pathlib beschreibt Dateipfade; der Schrägstrich verbindet hier ein Path-Objekt mit einem Dateinamen. write_text und read_text schreiben beziehungsweise lesen Text und schließen die Datei intern. Durch einen als Parameter übergebenen Pfad bleibt die Funktion flexibel. Der Test kontrolliert Inhalt und Umgebung selbst und ist dadurch wiederholbar.`,why:`Isolierte Tests prüfen echte Dateizugriffe, ohne einen fest vorgegebenen Arbeitsordner vorauszusetzen.`,code:`from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    path = Path(folder) / 'note.txt'
    path.write_text('Hallo', encoding='utf-8')
    print(path.read_text(encoding='utf-8'))`,codeNote:`Python 3; from … import … importiert einzelne Namen. Benötigt Schreibrechte im temporären Verzeichnis und räumt den angelegten Ordner anschließend auf.`,task:`Lies den Test: Warum arbeitet save_note in einem temporären Ordner, und warum schlägt die Prüfung fehl, wenn eine leere Zeichenkette geschrieben wird? Verfolge save_note(path, 'Lernen'). Ersetze optional die leere Zeichenkette durch text.`,starter:`import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

def save_note(path, text):
    path.write_text('', encoding='utf-8')

class NoteTests(unittest.TestCase):
    def test_saved_text(self):
        with TemporaryDirectory() as folder:
            path = Path(folder) / 'note.txt'
            save_note(path, 'Lernen')
            self.assertEqual(path.read_text(encoding='utf-8'), 'Lernen')

unittest.main()`,solution:`import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

def save_note(path, text):
    path.write_text(text, encoding='utf-8')  # schreibt den übergebenen Text

class NoteTests(unittest.TestCase):
    def test_saved_text(self):
        with TemporaryDirectory() as folder:
            path = Path(folder) / 'note.txt'
            save_note(path, 'Lernen')
            self.assertEqual(path.read_text(encoding='utf-8'), 'Lernen')

unittest.main()`,explanation:`TemporaryDirectory stellt einen eigenen Ordner bereit und räumt ihn nach dem with-Block auf; der Test hängt dadurch nicht von alten Dateien ab. save_note erhält den Pfad und den Text. Wenn write_text eine leere Zeichenkette erhält, bliebe die Datei leer, und der Vergleich mit Lernen schlüge fehl. Mit text enthält sie den übergebenen Wert, und read_text liest ihn zurück.`,question:`Warum erzeugt der Test einen temporären Ordner?`,choices:[`Damit keine Datei geschrieben wird`,`Damit automatisch alle Fehler verschwinden`,`Damit der Dateizugriff eine eigene aufgeräumte Umgebung hat`],answer:2,feedback:`Es findet echter Dateizugriff statt, aber in einer kontrollierten Umgebung, die anschließend bereinigt wird. Fehler verschwinden dadurch nicht.`},{id:`project-learning-report`,title:`Abschlussprojekt: dein Lernbericht`,minutes:20,body:`Verbinde die bekannten Bausteine zu einem kleinen Lernbericht. Eine Liste enthält Dictionaries mit einem Titel und einem boolschen Abschlussstatus. Die Funktion completed_titles sammelt ausschließlich die Titel abgeschlossener Aufgaben in einer neuen Liste. Die Methode join verbindet deren Texte mit einem Trennzeichen; hier verwendet sie einen Zeilenumbruch. main übernimmt die Dateiausgabe, während die Auswahlfunktion ohne Dateizugriff überprüfbar bleibt. Bearbeite zuerst die Auswahlregel, prüfe dann leere und gemischte Aufgabenlisten und starte erst anschließend den Dateiteil bewusst in einem Übungsordner.`,why:`Ein überschaubares vollständiges Programm zeigt, wie Datenmodell, Berechnung, Tests und Ausgabe zusammenarbeiten.`,code:`def completed_titles(tasks):
    titles = []
    for task in tasks:
        if task['done']:
            titles.append(task['title'])
    return titles

print(completed_titles([{'title': 'Listen', 'done': True}]))`,codeNote:`Python 3. Der vollständige Starter und die Lösung schreiben lesson-report.txt im Arbeitsordner und überschreiben vorhandenen Inhalt. Die Eingabedaten gelten hier als bereits geprüft.`,task:`Lies den vollständigen Ablauf: Wie entsteht report aus den Aufgaben, welche Titel landen in lesson-report.txt, und warum verhindert der Startschutz eine Ausgabe beim Testimport? Prüfe die Auswahl zusätzlich für eine leere und eine gemischte Liste. Ergänze optional die fehlende done-Bedingung und die beiden Tests.`,starter:`def completed_titles(tasks):
    titles = []
    for task in tasks:
        titles.append(task['title'])
    return titles

def main():
    tasks = [
        {'title': 'Variablen', 'done': True},
        {'title': 'Generatoren', 'done': False},
    ]
    report = '\\n'.join(completed_titles(tasks))
    with open('lesson-report.txt', 'w', encoding='utf-8') as file:
        file.write(report)
    print(report)

if __name__ == '__main__':
    main()`,solution:`import unittest

def completed_titles(tasks):
    titles = []
    for task in tasks:
        if task['done']:          # nur abgeschlossene Aufgaben
            titles.append(task['title'])
    return titles

class ReportTests(unittest.TestCase):
    def test_empty(self):
        self.assertEqual(completed_titles([]), [])

    def test_mixed(self):
        tasks = [
            {'title': 'Variablen', 'done': True},
            {'title': 'Generatoren', 'done': False},
        ]
        self.assertEqual(completed_titles(tasks), ['Variablen'])

def main():
    tasks = [
        {'title': 'Variablen', 'done': True},
        {'title': 'Generatoren', 'done': False},
    ]
    report = '\\n'.join(completed_titles(tasks))  # 'Variablen'
    with open('lesson-report.txt', 'w', encoding='utf-8') as file:
        file.write(report)
    print(report)

if __name__ == '__main__':
    main()  # Startschutz: beim Testimport nicht ausführen`,explanation:`Ohne die done-Bedingung würde jeder Titel gesammelt; mit der Bedingung bleibt nur Variablen. join verbindet die Liste mit Zeilenumbrüchen, und main schreibt das Ergebnis in die Datei. Die Tests importieren das Modul; dabei ist __name__ nicht __main__, main läuft nicht, und die Datei wird nicht überschrieben. python -m unittest learning_report führt die Tests aus, python learning_report.py schreibt den Bericht.`,question:`Warum bleibt die Auswahlfunktion ohne Dateizugriff?`,choices:[`Damit ihre Ergebnisse unabhängig vom Dateisystem überprüfbar sind`,`Weil Python Funktionen mit Dateien verbietet`,`Damit die Tests automatisch alle Eingaben validieren`],answer:0,feedback:`Eine reine Auswahl lässt sich direkt mit Eingaben und erwarteten Ergebnissen prüfen. Die Dateiausgabe hat eine eigene Verantwortung in main; die Tests validieren keine Eingaben.`}]}],Pe=[{id:`foundations`,title:`Deine ersten Java-Schritte`,level:`Einstieg`,icon:`🌱`,description:`In JShell Werte speichern, vergleichen und wiederholen: vierzehn kleine Schritte mit je einem neuen Gedanken.`,lessons:[{id:`variable-output`,title:`Ein Name, eine Ausgabe`,minutes:8,body:`Eine Variable ist ein benannter Platz für einen Wert. In der ersten Zeile heißt dieser Platz name. String sagt Java, dass darin Text steht. Text schreiben wir zwischen doppelte Anführungszeichen. Das Gleichheitszeichen weist den Text zu, und das Semikolon beendet die Anweisung. Die zweite Zeile zeigt den gespeicherten Wert im Terminal an. System.out.println ist eine fertige Ausgabemöglichkeit aus der Java-Standardbibliothek: Sie schreibt den Wert ins Terminal. Du benutzt sie einfach so und musst dafür noch keine eigene Methode oder Klasse schreiben.`,why:`Benannte Werte machen Informationen wiederverwendbar, etwa einen Namen in einer Begrüßung.`,code:`String name = "Ada";
System.out.println(name);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Nutze für jede Lektion eine neue Sitzung oder gib /reset ein. Nach der ersten Zeile zeigt JShell zusätzlich den gespeicherten Wert an, etwa name ==> "Ada".`,task:`Speichere deinen Namen in name und gib die Variable aus.`,starter:`String name = "";
System.out.println(name);`,solution:`String name = "Mina";
System.out.println(name);`,explanation:`Mina ist nur ein möglicher Name. Die Ausgabe verwendet name ohne Anführungszeichen und zeigt deshalb den gespeicherten Text.`,question:`Was macht System.out.println(name)?`,choices:[`Es zeigt den Wert der Variable name.`,`Es legt eine neue Variable an.`,`Es zeigt immer das Wort name.`],answer:0,feedback:`Ohne Anführungszeichen steht name für die Variable. println zeigt ihren aktuellen Inhalt an.`},{id:`integer-values`,title:`Ganze Zahlen speichern`,minutes:8,body:`Für ganze Zahlen verwenden wir den Typ int. Anders als bei Text stehen um eine Zahl keine Anführungszeichen. Ein Vorrat von fünf Stiften lässt sich deshalb mit int stifte = 5 beschreiben. Der Variablenname erklärt, was die Zahl bedeutet. Java merkt sich den festgelegten Typ: In eine int-Variable passt später eine andere ganze Zahl, aber kein Text. Mit println gibst du Zahlen genauso aus wie Texte. Der Wertebereich von int ist begrenzt, für unsere ersten Übungen reichen kleine Zahlen aber völlig aus.`,why:`Anzahlen wie Plätze, Stückzahlen oder Punkte sollen später berechnet und verglichen werden.`,code:`int stifte = 5;
int hefte = 3;
System.out.println(stifte);
System.out.println(hefte);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Die beiden Ausgaben sind 5 und 3, also Zahlen ohne Anführungszeichen.`,task:`Lege eine int-Variable plaetze mit dem Wert 12 an und gib sie aus.`,starter:`int plaetze = 0;
System.out.println(plaetze);`,solution:`int plaetze = 12;
System.out.println(plaetze);`,explanation:`12 ist eine ganze Zahl. Ohne Anführungszeichen passt der Wert zum Typ int, und die Ausgabe lautet 12.`,question:`Welche Zuweisung speichert eine ganze Zahl?`,choices:[`String punkte = "7";`,`int punkte = 7;`,`int punkte = "7";`],answer:1,feedback:`int punkte = 7 speichert eine Zahl. "7" wäre Text, auch wenn nur eine Ziffer darin steht.`},{id:`double-values`,title:`Zahlen mit Nachkommastellen`,minutes:8,body:`Nicht jede Zahl ist ganz. Für Längen, Gewichte oder Temperaturen mit Nachkommastellen gibt es den Typ double. Im Java-Quelltext steht dabei ein Punkt statt eines Kommas: 1.75. Auch diese Zahl kommt ohne Anführungszeichen in den Code. Die Ausgabe verwendet ebenfalls einen Punkt. Auch ohne Nachkommastellen nennt sie den Punkt, zum Beispiel 2.0. Ein Hinweis für später: double speichert viele Dezimalbrüche nur ungefähr. Beträge, die auf die Centstelle genau sein müssen, berechnet man deshalb auf andere Weise.`,why:`Größen aus dem Alltag haben oft Nachkommastellen, etwa 1.75 Meter oder 18.5 Grad.`,code:`double groesse = 1.75;
double gewicht = 62.5;
System.out.println(groesse);
System.out.println(gewicht);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Die Ausgaben lauten 1.75 und 62.5. Schreibe den Punkt selbst dann, wenn du im Alltag mit Komma schreibst.`,task:`Speichere die Temperatur 18.5 in einem double namens temperatur und gib sie aus.`,starter:`double temperatur = 0.0;
System.out.println(temperatur);`,solution:`double temperatur = 18.5;
System.out.println(temperatur);`,explanation:`18.5 ist eine Zahl mit Punkt und ohne Anführungszeichen. Die Ausgabe lautet 18.5.`,question:`Welche Zeile speichert eine Zahl mit Nachkommastellen korrekt?`,choices:[`double preis = 1,5;`,`double preis = "1.5";`,`double preis = 1.5;`],answer:2,feedback:`Im Quelltext steht ein Punkt. Ein Komma erzeugt einen Fehler, und Anführungszeichen würden Text daraus machen.`},{id:`string-text`,title:`Mit Text arbeiten`,minutes:9,body:`Mit Texten kannst du mehr tun, als sie nur auszugeben. Das Pluszeichen fügt Texte zusammen, und auch eine Zahl lässt sich so in eine Nachricht einbauen. Leerzeichen musst du selbst in den Text schreiben. Java arbeitet dabei von links nach rechts: Soll zuerst gerechnet werden, setze die Rechnung in Klammern. Außerdem bringt jeder String fertige Aktionen mit. Der Punkt verbindet den Text mit einer solchen Aktion, die Klammern gehören zum Aufruf. Mit length() fragst du zum Beispiel ab, wie viele Zeichen der Text enthält. Die Anführungszeichen zählen dabei nicht mit.`,why:`Eine beschriftete Nachricht wie Punkte: 12 ist verständlicher als eine einzelne Zahl.`,code:`String name = "Ada";
String gruss = "Hallo " + name;
System.out.println(gruss);
System.out.println(gruss.length());`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Das Pluszeichen fügt Texte zusammen. length() ist eine fertige Aktion eines String; die Ausgaben lauten Hallo Ada und 9.`,task:`Speichere Bonn in ort und gib mit einem einzigen println den Text Bonn hat 4 Zeichen aus. Ermittle die 4 mit length().`,starter:`String ort = "Bonn";
System.out.println(ort);`,solution:`String ort = "Bonn";
System.out.println(ort + " hat " + ort.length() + " Zeichen");`,explanation:`Das Pluszeichen fügt die Teile zusammen: den Text, ein Leerzeichen, die Länge 4 und den Rest. Die Ausgabe lautet Bonn hat 4 Zeichen.`,question:`Was ergibt "Summe: " + (2 + 3)?`,choices:[`Summe: 23`,`Summe: (2 + 3)`,`Summe: 5`],answer:2,feedback:`Die Klammern lassen Java zuerst 2 und 3 addieren. Erst danach wird 5 an den Text angehängt. Ohne Klammern entstünde Summe: 23.`},{id:`reassign-values`,title:`Einen Wert ändern`,minutes:8,body:`Eine Variable darf nach dem Anlegen einen anderen passenden Wert erhalten. Dafür schreibst du ihren Namen erneut, aber nicht noch einmal den Typ davor. Die Anweisung punkte = 8 ersetzt den bisher gespeicherten Wert. Java führt die Zeilen nacheinander aus: Eine Ausgabe vor der Änderung zeigt deshalb etwas anderes als eine Ausgabe danach. Der Name bleibt gleich, während sich sein Inhalt verändert. Eine Zuweisung ist dabei eine Aktion und keine mathematische Gleichheitsaussage. Der neue Wert muss zum Typ passen: In eine int-Variable gehört eine ganze Zahl, in eine String-Variable ein Text.`,why:`Programme müssen auf Änderungen reagieren, etwa wenn sich ein Punktestand erhöht.`,code:`int punkte = 3;
System.out.println(punkte);
punkte = 8;
System.out.println(punkte);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Führe die Zeilen in der angegebenen Reihenfolge aus. Die beiden Ausgaben lauten 3 und 8.`,task:`Ändere den Vorrat nach seiner ersten Ausgabe von 10 auf 7.`,starter:`int vorrat = 10;
System.out.println(vorrat);
// Ändere hier vorrat.
System.out.println(vorrat);`,solution:`int vorrat = 10;
System.out.println(vorrat);
vorrat = 7;
System.out.println(vorrat);`,explanation:`Die Zuweisung vorrat = 7 ersetzt 10. Die beiden Ausgaben lauten nacheinander 10 und 7.`,question:`Wie änderst du den Wert einer bereits angelegten int-Variable punkte?`,choices:[`String punkte = 9;`,`punkte = 9;`,`"punkte" = 9;`],answer:1,feedback:`Bei einer erneuten Zuweisung stehen der vorhandene Variablenname, das Gleichheitszeichen und der neue Wert. Der Typ wird nicht wiederholt.`},{id:`arithmetic`,title:`Mit Zahlen rechnen`,minutes:10,body:`Java kann Werte addieren, subtrahieren, multiplizieren und dividieren. Dafür stehen die Zeichen +, -, * und /. Klammern bestimmen die Reihenfolge; ohne Klammern gilt wie üblich Punktrechnung vor Strichrechnung. Besonders ist die Division: Bei zwei int-Werten bleibt nur der ganzzahlige Anteil übrig. Sieben geteilt durch zwei ergibt deshalb drei. Ist mindestens einer der beiden Werte ein double, bleibt der Nachkommaanteil erhalten. Mit dem Prozentzeichen erhältst du außerdem den Rest einer ganzzahligen Division. Speichere Zwischenergebnisse unter verständlichen Namen, damit man den Rechenweg beim Lesen nachvollziehen kann.`,why:`Mit einfachen Rechnungen berechnest du Bestände, Summen und die Verteilung von Gegenständen.`,code:`int kekse = 7;
int anteil = kekse / 2;
int rest = kekse % 2;
System.out.println(anteil);
System.out.println(rest);
System.out.println(7.0 / 2);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Die ersten beiden Ausgaben lauten 3 und 1. Die letzte Zeile ergibt 3.5, weil 7.0 ein double ist.`,task:`Verteile 13 Karten an 4 Personen. Gib mit zwei Ausgaben an, wie viele Karten jede Person bekommt und wie viele übrig bleiben.`,starter:`int karten = 13;
int personen = 4;
// Ergänze zwei Ausgaben mit / und %.`,solution:`int karten = 13;
int personen = 4;
System.out.println(karten / personen);
System.out.println(karten % personen);`,explanation:`13 geteilt durch 4 ergibt 3, weil bei int der Nachkommaanteil entfällt. 13 % 4 ergibt 1, denn 4 passt dreimal in 13 und eine Karte bleibt übrig.`,question:`Welches Ergebnis hat 9 / 2 bei zwei int-Werten?`,choices:[`4`,`4,5`,`5`],answer:0,feedback:`Die Division zweier int-Werte schneidet den Nachkommaanteil ab: Das Ergebnis ist 4. Mit 9.0 / 2 erhieltest du 4.5.`},{id:`comparisons`,title:`Werte vergleichen`,minutes:10,body:`Ein Vergleich ist eine Frage an einen Wert: Ist diese Anzahl mindestens so groß wie jene? Java beantwortet sie mit einem der beiden Werte true oder false. Dafür gibt es die Zeichen ==, !=, <, >, <= und >=. Achtung: Ein doppeltes Gleichheitszeichen vergleicht, ein einfaches weist einen Wert zu. Diese Verwechslung ist einer der häufigsten Fehler beim Lernen. Textinhalte vergleichst du nicht mit ==, sondern mit der Aktion equals, die genau wie length() mit einem Punkt aufgerufen wird. Sie prüft, ob zwei Strings denselben Inhalt haben, und liefert ebenfalls true oder false.`,why:`Vergleiche liefern die Grundlage für Entscheidungen, etwa ob genügend Plätze verfügbar sind.`,code:`int plaetze = 4;
String status = "offen";
System.out.println(plaetze >= 3);
System.out.println(plaetze == 3);
System.out.println(status.equals("offen"));`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Die Ausgaben lauten true, false und true. Ein Vergleich darf direkt innerhalb von println stehen.`,task:`Gib mit zwei Ausgaben aus, ob punkte größer als 10 ist und ob ort den Inhalt Bonn hat.`,starter:`int punkte = 12;
String ort = "Bonn";
// Ergänze zwei Vergleiche als Ausgaben.`,solution:`int punkte = 12;
String ort = "Bonn";
System.out.println(punkte > 10);
System.out.println(ort.equals("Bonn"));`,explanation:`12 ist größer als 10, der erste Vergleich liefert also true. Auch der Textvergleich ist wahr, weil ort den Inhalt Bonn enthält.`,question:`Wie prüfst du, ob der String ort den Inhalt Bonn hat?`,choices:[`ort = "Bonn"`,`ort == "Bonn"`,`ort.equals("Bonn")`],answer:2,feedback:`equals vergleicht den Inhalt zweier Strings. Ein einzelnes = weist zu, und == prüft bei Strings nicht zuverlässig den Inhalt.`},{id:`boolean-values`,title:`Wahrheitswerte speichern`,minutes:10,body:`true und false sind selbst Werte und lassen sich in einer Variablen speichern. Ihr Typ heißt boolean. Eine solche Variable erhält ihr Ergebnis meist aus einem Vergleich. Wahrheitswerte kannst du auch verbinden: Das Zeichenpaar && steht für Und, beide Seiten müssen wahr sein. Das Zeichenpaar || steht für Oder, mindestens eine Seite muss wahr sein. Ein Ausrufezeichen kehrt den Wert um. Mit benannten boolean-Variablen bleibt eine zusammengesetzte Regel lesbar, weil der Variablenname erklärt, was die Aussage bedeutet. Java prüft bei && und || die rechte Seite nur, wenn sie für das Ergebnis noch gebraucht wird.`,why:`Verbundene Regeln beschreiben echte Freigaben, etwa einen freien Platz und eine gültige Anmeldung.`,code:`int plaetze = 4;
boolean genug = plaetze >= 3;
boolean angemeldet = false;
System.out.println(genug);
System.out.println(genug && angemeldet);
System.out.println(!angemeldet);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. && und || werden jeweils mit zwei Zeichen geschrieben. Die Ausgaben lauten true, false und true.`,task:`Erlaube den Eintritt, wenn eine Karte oder eine Einladung vorhanden ist.`,starter:`boolean karte = false;
boolean einladung = true;
boolean eintritt = karte && einladung;
System.out.println(eintritt);`,solution:`boolean karte = false;
boolean einladung = true;
boolean eintritt = karte || einladung;
System.out.println(eintritt);`,explanation:`Beim Oder reicht eine wahre Seite aus. Die vorhandene Einladung ermöglicht den Eintritt, die Ausgabe lautet true.`,question:`Wann liefert a && b den Wert true?`,choices:[`Wenn mindestens ein Wert true ist`,`Wenn beide Werte true sind`,`Wenn beide Werte false sind`],answer:1,feedback:`Und verlangt beide Voraussetzungen. Für mindestens eine Voraussetzung verwendest du das Oder-Zeichen ||.`},{id:`if-condition`,title:`Nur manchmal etwas tun`,minutes:10,body:`Mit if führst du Anweisungen nur unter einer bestimmten Bedingung aus. Nach if steht der Wahrheitswert oder Vergleich in runden Klammern. Die geschweiften Klammern umfassen den Block, der bei true ausgeführt wird. Ist die Bedingung false, überspringt Java diesen Block. Danach geht es hinter der schließenden Klammer weiter. Einrückungen machen diesen Aufbau für Menschen erkennbar. Sie ersetzen die Klammern nicht, helfen aber sehr dabei, den Ablauf auf einen Blick zu verstehen. In die Bedingung darfst du einen Vergleich direkt hineinschreiben oder eine boolean-Variable verwenden, die du vorher berechnet hast.`,why:`Eine Warnung oder Freigabe soll nur erscheinen, wenn die passende Bedingung erfüllt ist.`,code:`int vorrat = 2;
if (vorrat < 3) {
    System.out.println("Bitte nachbestellen");
}
System.out.println("Prüfung beendet");`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Gib den if-Block einschließlich seiner schließenden Klammer vollständig ein. Erst danach wertet JShell die Anweisung aus.`,task:`Zeige Voll an, wenn plaetze den Wert 0 hat.`,starter:`int plaetze = 0;
if (plaetze > 0) {
    System.out.println("Voll");
}`,solution:`int plaetze = 0;
if (plaetze == 0) {
    System.out.println("Voll");
}`,explanation:`Der Vergleich == 0 liefert hier true. Deshalb läuft der Block mit der Ausgabe, und es erscheint Voll.`,question:`Was passiert mit einem if-Block, wenn seine Bedingung false ist?`,choices:[`Das ganze Programm endet sofort.`,`Der Block wird übersprungen.`,`Der Block läuft zweimal.`],answer:1,feedback:`Nur der zugehörige Block wird übersprungen. Hinter ihm kann das Programm weiterlaufen.`},{id:`else-alternative`,title:`Eine Alternative anbieten`,minutes:9,body:`Ein else ergänzt eine Alternative zum if-Block. Ist die Bedingung wahr, läuft der erste Block. Andernfalls läuft der Block hinter else. Bei diesem Aufbau wird genau einer der beiden Wege gewählt. Du musst die umgekehrte Bedingung nicht noch einmal aufschreiben. Beide Wege können anschließend wieder in denselben weiteren Ablauf münden. Überlege vor dem Schreiben, welche beiden Fälle du unterscheiden möchtest, und probiere für jeden Fall mindestens einen passenden Wert aus. Achte dabei auf die Grenze: Ein häufiger Fehler ist, dass sie in keinem der beiden Wege richtig berücksichtigt wird.`,why:`Mit zwei Wegen kann ein Programm beispielsweise eine Anmeldung bestätigen oder fehlende Plätze melden.`,code:`int plaetze = 2;
if (plaetze > 0) {
    System.out.println("Anmeldung möglich");
} else {
    System.out.println("Ausgebucht");
}`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Gib if und else als zusammenhängenden Block ein. Von den beiden Ausgaben erscheint genau eine.`,task:`Gib bei mindestens 10 Punkten Bestanden aus, sonst Weiter üben. Prüfe nacheinander die Werte 9 und 10.`,starter:`int punkte = 9;
if (punkte > 10) {
    System.out.println("Bestanden");
} else {
    System.out.println("Weiter üben");
}`,solution:`int punkte = 9;
if (punkte >= 10) {
    System.out.println("Bestanden");
} else {
    System.out.println("Weiter üben");
}`,explanation:`>= schließt die Grenze 10 ein. Mit 9 erscheint Weiter üben. Änderst du den Wert auf 10, erscheint Bestanden.`,question:`Wann läuft der else-Block?`,choices:[`Immer nach dem if-Block`,`Wenn die if-Bedingung false ist`,`Nur bei einem Java-Fehler`],answer:1,feedback:`else ist der alternative Weg für eine nicht erfüllte if-Bedingung. Von beiden Blöcken läuft genau einer.`},{id:`arrays`,title:`Mehrere Werte sammeln`,minutes:11,body:`Ein Array speichert mehrere Werte desselben Typs unter einem gemeinsamen Namen. Die eckigen Klammern bei String[] zeigen, dass hier mehrere Texte zusammengehören. Die Position eines Eintrags heißt Index. Java beginnt bei null: Der erste Eintrag hat also den Index 0, der zweite den Index 1. Mit length erhältst du die Anzahl der Plätze. Einzelne Inhalte darfst du austauschen. Die Anzahl selbst ist fest: Ein Array wird nach dem Anlegen nicht länger. Ein Zugriff außerhalb der vorhandenen Positionen verursacht einen Fehler, statt still einen neuen Platz anzulegen. Für Sammlungen, die wachsen, lernst du später Listen kennen.`,why:`Arrays bündeln zusammengehörige Werte, etwa die Namen einer kleinen, feststehenden Gruppe.`,code:`String[] namen = {"Ada", "Mina", "Sam"};
System.out.println(namen[0]);
System.out.println(namen.length);
namen[1] = "Noah";
System.out.println(namen[1]);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Arrays verwenden length ohne runde Klammern, Strings verwenden length(). Die Ausgaben lauten Ada, 3 und Noah.`,task:`Ersetze im Array den zweiten Ort durch Köln und gib ihn aus.`,starter:`String[] orte = {"Bonn", "Berlin", "Mainz"};
// Ersetze den zweiten Ort.
System.out.println(orte[1]);`,solution:`String[] orte = {"Bonn", "Berlin", "Mainz"};
orte[1] = "Köln";
System.out.println(orte[1]);`,explanation:`Index 1 bezeichnet den zweiten Eintrag. Die Ausgabe lautet Köln, und die Länge des Arrays bleibt weiterhin 3.`,question:`Welcher Index gehört zum ersten Arrayeintrag?`,choices:[`1`,`Die Länge des Arrays`,`0`],answer:2,feedback:`Java zählt Arraypositionen ab null. Bei drei Einträgen sind die gültigen Indizes 0, 1 und 2.`},{id:`loops`,title:`Arbeit wiederholen`,minutes:12,body:`Eine Schleife wiederholt einen Block. Die erweiterte for-Schleife besucht jeden Eintrag eines Arrays der Reihe nach. Links vom Doppelpunkt stehen Typ und Name des jeweils aktuellen Eintrags, rechts steht das Array. Der gewählte Name gilt innerhalb des Schleifenblocks. Für eine Summe legen wir vor der Schleife eine Variable mit dem Wert 0 an und addieren jeden Wert dazu. So muss dieselbe Anweisung nicht für jede Position einzeln geschrieben werden, und auch längere Arrays werden vollständig bearbeitet. Nach dem letzten Eintrag endet die Schleife, und das Programm läuft hinter der schließenden Klammer weiter.`,why:`Wiederholungen helfen beim Auflisten von Namen und beim Berechnen von Summen.`,code:`int[] mengen = {2, 4, 3};
int summe = 0;
for (int menge : mengen) {
    summe = summe + menge;
}
System.out.println(summe);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Gib den Schleifenblock vollständig ein, bevor du summe ausgibst. Die Ausgabe lautet 9.`,task:`Gib jeden Namen aus dem Array in einer eigenen Zeile aus.`,starter:`String[] namen = {"Ada", "Mina", "Sam"};
for (String name : namen) {
    // Gib den aktuellen Namen aus.
}`,solution:`String[] namen = {"Ada", "Mina", "Sam"};
for (String name : namen) {
    System.out.println(name);
}`,explanation:`name enthält bei jedem Durchlauf den nächsten Text. Die Ausgabe erscheint deshalb dreimal: Ada, Mina und Sam.`,question:`Wie oft läuft diese for-Schleife bei einem Array mit drei Einträgen?`,choices:[`Viermal`,`Dreimal`,`Einmal`],answer:1,feedback:`Die erweiterte for-Schleife bearbeitet jeden vorhandenen Eintrag genau einmal.`},{id:`first-method`,title:`Eine eigene Methode`,minutes:12,body:`Bisher hast du Anweisungen direkt eingegeben. Eine Methode gibt einem zusammengehörigen Ablauf einen Namen. Mit void sagen wir zunächst, dass sie keinen Ergebniswert zurückliefert. Nach dem Namen stehen runde Klammern und danach der bekannte Block. Das Definieren legt den Ablauf nur an; erst ein Aufruf mit dem Namen und den Klammern führt ihn aus. In JShell probierst du Methoden genauso direkt aus wie einzelne Anweisungen. Eine Methode lohnt sich, wenn ein Ablauf wiederkehrt oder ihr Name eine verständliche Bedeutung ausdrückt. Im nächsten Schritt lernst du Methoden, die Werte entgegennehmen und ein Ergebnis liefern.`,why:`Ein benannter Ablauf verhindert kopierte Anweisungen und macht wiederkehrende Arbeit lesbarer.`,code:`void begruessen() {
    System.out.println("Willkommen!");
}
begruessen();`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. JShell nimmt diese Methodendefinition direkt an. In einer Java-Datei steht eine Methode später immer innerhalb einer Klasse.`,task:`Definiere eine Methode verabschieden, die Bis bald! ausgibt, und rufe sie auf.`,starter:`void verabschieden() {
    // Ergänze die Ausgabe.
}
verabschieden();`,solution:`void verabschieden() {
    System.out.println("Bis bald!");
}
verabschieden();`,explanation:`Der Methodenblock beschreibt die Arbeit. Der Aufruf nach dem Block führt sie einmal aus und gibt Bis bald! aus.`,question:`Was bewirkt das bloße Definieren einer Methode ohne Aufruf?`,choices:[`Es legt den Ablauf für spätere Aufrufe an.`,`Es führt den Ablauf einmal aus.`,`Es beendet JShell.`],answer:0,feedback:`Definition und Aufruf sind verschiedene Schritte. Erst der Aufruf mit Klammern führt den Methodenrumpf aus.`},{id:`parameters-return`,title:`Werte hinein und heraus`,minutes:14,body:`Parameter sind benannte Eingaben einer Methode. In den runden Klammern legst du für jede Eingabe einen Typ und einen Namen fest. Beim Aufruf übergibst du passende Werte. Soll die Methode ein Ergebnis liefern, steht dessen Typ anstelle von void vor ihrem Namen. return gibt den berechneten Wert zurück und beendet diesen Aufruf. Ausgabe und Rückgabe sind verschieden: Einen zurückgegebenen Wert kannst du speichern, weiterverarbeiten oder später anzeigen. So bleibt eine Berechnung auch ohne Bildschirmausgabe nutzbar und lässt sich mit unterschiedlichen Eingaben wiederverwenden. Mit diesem Werkzeug endet der erste Lernpfad.`,why:`Eine allgemeine Berechnung kann mit unterschiedlichen Eingaben genutzt und leichter überprüft werden.`,code:`int verdoppeln(int zahl) {
    return zahl * 2;
}
int ergebnis = verdoppeln(4);
System.out.println(ergebnis);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Auch Methoden mit Parametern funktionieren in JShell direkt. Ein vollständiges Programm als Java-Datei folgt im nächsten Lernpfad.`,task:`Schreibe addieren mit zwei int-Parametern und gib das Ergebnis für 3 und 5 aus.`,starter:`int addieren(int a, int b) {
    return 0;
}
System.out.println(addieren(3, 5));`,solution:`int addieren(int a, int b) {
    return a + b;
}
System.out.println(addieren(3, 5));`,explanation:`Die Argumente 3 und 5 landen in a und b. return liefert ihre Summe 8 an den Aufruf zurück, die Ausgabe lautet 8.`,question:`Wozu dient return in dieser int-Methode?`,choices:[`Es schreibt automatisch Text ins Terminal.`,`Es verändert immer die Eingaben.`,`Es liefert einen int-Wert an den Aufruf zurück.`],answer:2,feedback:`return liefert das Ergebnis. Erst System.out.println sorgt hier für eine sichtbare Ausgabe.`}]},{id:`core`,title:`Java-Programme aufbauen`,level:`Aufbau`,icon:`🧩`,description:`Vom Klassengerüst über Objekte und Sammlungen bis zu Prüfungen ganz ohne externe Bibliotheken.`,lessons:[{id:`program-file`,title:`Von JShell zur Java-Datei`,minutes:15,body:`Bis jetzt hast du Anweisungen in JShell eingegeben. Ein Programm, das du speichern und weitergeben möchtest, steht in einer Java-Datei. Dafür braucht Java ein festes Gerüst. Die Klasse Main umschließt den Code. Weil sie public ist, muss die Datei genauso heißen: Main.java. Die Methode main ist der Einstieg, mit dem das Programm startet. Die Wörter public static void und die Klammern mit String[] args gehören zu dieser Einstiegsmethode; ihre Einzelheiten lernst du nach und nach kennen. Innerhalb der geschweiften Klammern stehen die vertrauten Anweisungen, diesmal eingerückt.`,why:`Dateien lassen sich dauerhaft speichern, weitergeben und ohne offene JShell-Sitzung starten.`,code:`public class Main {
    public static void main(String[] args) {
        String name = "Ada";
        System.out.println(name);
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Ab hier sind alle Beispiele vollständige Programme: Ersetze jeweils den gesamten Inhalt von Main.java. javac erzeugt dabei die Datei Main.class.`,task:`Ergänze im Gerüst eine Ausgabe von Mein erstes Dateiprogramm.`,starter:`public class Main {
    public static void main(String[] args) {
        // Ergänze die Ausgabe.
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        System.out.println("Mein erstes Dateiprogramm");
    }
}`,explanation:`Die Ausgabe steht im Block von main. Nach dem Kompilieren startet java Main das Programm und zeigt den Text.`,question:`Warum muss die Datei in diesem Beispiel Main.java heißen?`,choices:[`Weil die öffentliche Klasse Main heißt`,`Weil jede Java-Datei grundsätzlich Main.java heißt`,`Weil javac nur Dateien mit diesem Namen kompiliert`],answer:0,feedback:`Eine public Klasse muss in einer Datei mit dem gleichen Namen stehen. Weitere Klassen dürfen anders heißen.`},{id:`classes-instances`,title:`Klassen und Instanzen`,minutes:18,body:`Eine Klasse beschreibt, welche Daten und welches Verhalten zusammengehören. Felder sind die gespeicherten Werte eines Objekts, Methoden sind das, was das Objekt tun kann. Mit new erzeugst du aus der Klasse ein konkretes Objekt, eine Instanz. Jeder new-Aufruf liefert eine eigene Instanz mit eigenen Feldwerten. Auf Felder und Methoden greifst du mit einem Punkt über den Variablennamen zu. Was eine Methode ausgibt, hängt deshalb davon ab, über welches Objekt du sie aufrufst. So bleiben Name und Anzeige eines Kurses fest verbunden, statt als lose Variablen im Programm verteilt zu sein.`,why:`Objekte bündeln zusammengehörige Informationen, etwa einen Kursnamen und die dazugehörige Anzeige.`,code:`class Kurs {
    String name;

    void anzeigen() {
        System.out.println(name);
    }
}

public class Main {
    public static void main(String[] args) {
        Kurs kurs = new Kurs();
        kurs.name = "Java";
        kurs.anzeigen();
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Die zusätzliche Klasse Kurs ist nicht public und darf deshalb in derselben Datei stehen wie Main.`,task:`Erzeuge zwei Kurse mit den Namen Java und Zeichnen und zeige beide an.`,starter:`class Kurs {
    String name;

    void anzeigen() {
        System.out.println(name);
    }
}

public class Main {
    public static void main(String[] args) {
        // Erzeuge zwei Kurse und zeige beide an.
    }
}`,solution:`class Kurs {
    String name;

    void anzeigen() {
        System.out.println(name);
    }
}

public class Main {
    public static void main(String[] args) {
        Kurs erster = new Kurs();
        erster.name = "Java";
        Kurs zweiter = new Kurs();
        zweiter.name = "Zeichnen";
        erster.anzeigen();
        zweiter.anzeigen();
    }
}`,explanation:`Jeder new-Aufruf erzeugt ein eigenes Kursobjekt mit eigenem Namensfeld. anzeigen gibt zuerst Java und dann Zeichnen aus.`,question:`Was bewirkt new Kurs()?`,choices:[`Es erzeugt eine neue Instanz der Klasse Kurs.`,`Es erzeugt einen neuen Datentyp namens Kurs.`,`Es gibt sofort den Namen des Kurses aus.`],answer:0,feedback:`new erzeugt ein neues Objekt der Klasse. Die Klasse selbst beschreibt nur, wie solche Objekte aufgebaut sind.`},{id:`constructors-encapsulation`,title:`Anfangszustand festlegen und schützen`,minutes:18,body:`Bisher konnte jeder Code den Namen eines Kurses jederzeit überschreiben. private schränkt das ein: Nur die eigene Klasse darf dann direkt auf das Feld zugreifen. Den Anfangszustand legt stattdessen ein Konstruktor fest. Er trägt den Klassennamen, hat keinen Rückgabetyp und läuft bei new. Heißen Parameter und Feld gleich, unterscheidet this.stand das Feld vom Parameter. Andere Programmteile arbeiten nun nur mit dem, was die Methoden anbieten. Entscheidend ist, welche Aktionen ein Objekt sinnvoll bereitstellen soll und welche Zustände dabei erlaubt bleiben.`,why:`Geschützter Zustand verhindert, dass fremder Code wichtige Regeln versehentlich umgeht.`,code:`class Zaehler {
    private int stand;

    Zaehler(int stand) {
        this.stand = stand;
    }

    void erhoehen() {
        stand = stand + 1;
    }

    int lesen() {
        return stand;
    }
}

public class Main {
    public static void main(String[] args) {
        Zaehler z = new Zaehler(0);
        z.erhoehen();
        System.out.println(z.lesen());
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Ein Zugriff wie z.stand = 5 außerhalb der Klasse wird jetzt von javac abgelehnt. this.stand bezeichnet das Feld, stand allein den Parameter.`,task:`Erhöhe den Zähler zweimal über seine Methode und gib den Stand aus.`,starter:`class Zaehler {
    private int stand;

    Zaehler(int stand) {
        this.stand = stand;
    }

    void erhoehen() {
        stand = stand + 1;
    }

    int lesen() {
        return stand;
    }
}

public class Main {
    public static void main(String[] args) {
        Zaehler z = new Zaehler(0);
        // Erhöhe zweimal und gib den Stand aus.
    }
}`,solution:`class Zaehler {
    private int stand;

    Zaehler(int stand) {
        this.stand = stand;
    }

    void erhoehen() {
        stand = stand + 1;
    }

    int lesen() {
        return stand;
    }
}

public class Main {
    public static void main(String[] args) {
        Zaehler z = new Zaehler(0);
        z.erhoehen();
        z.erhoehen();
        System.out.println(z.lesen());
    }
}`,explanation:`Die zwei Aufrufe erhöhen das private Feld jeweils um eins. lesen liefert danach 2.`,question:`Was bewirkt private beim Feld stand?`,choices:[`Nur die eigene Klasse darf direkt darauf zugreifen.`,`Den Wert kann nichts mehr verändern.`,`Der Wert wird automatisch verschlüsselt.`],answer:0,feedback:`private steuert den Zugriff im Programm. Methoden derselben Klasse dürfen das Feld weiterhin ändern.`},{id:`lists-generics`,title:`Listen und Typparameter`,minutes:16,body:`Arrays haben eine feste Länge. Eine ArrayList kann dagegen beim Hinzufügen von Einträgen wachsen. List beschreibt die gemeinsame Schnittstelle solcher Listen, ArrayList ist eine konkrete Umsetzung. Der Zusatz <String> legt fest, dass unsere Liste Texte enthält. Diese Typparameter heißen Generics und helfen dem Compiler, falsche Einträge früh zu erkennen. add hängt einen Wert an, get liest eine Position, und size liefert die Anzahl. Für Zahlen schreibst du in den Typparameter Integer statt int, weil dort keine primitiven Typen erlaubt sind. Die Imports stehen am Dateianfang und beziehen die Klassen aus der Standardbibliothek.`,why:`Eine wachsende Liste passt zu Aufgaben, deren Anzahl erst während der Nutzung feststeht.`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> aufgaben = new ArrayList<>();
        aufgaben.add("Lesen");
        aufgaben.add("Üben");
        System.out.println(aufgaben.get(0));
        System.out.println(aufgaben.size());
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Die Imports stehen vor der Klasse und holen List und ArrayList aus der Java-Standardbibliothek. Externe Abhängigkeiten sind nicht nötig.`,task:`Füge die Einträge Lesen und Testen hinzu und gib alle Einträge mit einer erweiterten for-Schleife aus.`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> aufgaben = new ArrayList<>();
        // Ergänze Einträge und Ausgabe.
    }
}`,solution:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> aufgaben = new ArrayList<>();
        aufgaben.add("Lesen");
        aufgaben.add("Testen");
        for (String aufgabe : aufgaben) {
            System.out.println(aufgabe);
        }
    }
}`,explanation:`add vergrößert die Liste Schritt für Schritt. Die erweiterte for-Schleife funktioniert auch mit einer List und gibt Lesen und Testen aus.`,question:`Was bedeutet List<String>?`,choices:[`Die Liste enthält genau einen Text.`,`Jeder Eintrag der Liste hat den Typ String.`,`Die Liste ist unveränderlich.`],answer:1,feedback:`Der Typparameter legt den Eintragstyp fest, weder die Anzahl noch die Veränderbarkeit.`},{id:`maps-sets`,title:`Nachschlagen und Eindeutigkeit`,minutes:17,body:`Nicht jede Sammlung ist eine geordnete Liste. Ein Set hält jeden gleichen Eintrag nur einmal fest. Eine Map ordnet dagegen einem Schlüssel einen Wert zu, beispielsweise einem Namen eine Punktzahl. put speichert eine Zuordnung; derselbe Schlüssel ersetzt dabei seinen bisherigen Wert. getOrDefault liefert für einen unbekannten Schlüssel einen ausdrücklich gewählten Ersatzwert. Bei HashMap und HashSet solltest du dich nicht auf eine bestimmte Ausgabereihenfolge verlassen. Wähle die Sammlung immer danach, welche Frage dein Programm beantworten muss. Auch hier gelten Typparameter für Schlüssel und Wert.`,why:`Mit einer Map findest du Werte über ihre Bedeutung; ein Set verhindert doppelte Einträge.`,code:`import java.util.Map;
import java.util.HashMap;
import java.util.Set;
import java.util.HashSet;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> punkte = new HashMap<>();
        punkte.put("Ada", 7);
        Set<String> namen = new HashSet<>();
        namen.add("Ada");
        namen.add("Ada");
        System.out.println(punkte.getOrDefault("Ada", 0));
        System.out.println(namen.size());
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Integer verpackt hier ganze Zahlen für den Werttyp der Map.`,task:`Speichere für Mina 9 Punkte und lies für Sam den Ersatzwert 0 ab.`,starter:`import java.util.Map;
import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> punkte = new HashMap<>();
        // Speichere Mina und frage Sam ab.
    }
}`,solution:`import java.util.Map;
import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> punkte = new HashMap<>();
        punkte.put("Mina", 9);
        System.out.println(punkte.getOrDefault("Sam", 0));
    }
}`,explanation:`Mina wird eingetragen. Für Sam existiert kein Eintrag, deshalb liefert getOrDefault den Wert 0.`,question:`Welche Sammlung eignet sich für einen Namen mit zugehöriger Punktzahl?`,choices:[`Map<String, Integer>`,`Set<String>`,`Ein einzelner int-Wert`],answer:0,feedback:`Eine Map bildet Schlüssel auf Werte ab und erlaubt das Nachschlagen über den Namen.`},{id:`exceptions`,title:`Fehlerfälle behandeln`,minutes:17,body:`Nicht jede Eingabe lässt sich wie gewünscht verarbeiten. Integer.parseInt wandelt einen Zahlentext in einen int um, scheitert aber an einem Wort. Java meldet einen solchen Fall mit einer Exception. Ein try-Block umfasst den Versuch, ein passender catch-Block behandelt den konkreten Fehler. Danach kann das Programm sinnvoll weiterlaufen. Fange nicht pauschal jeden Fehler ab und verschweige ihn. Eine hilfreiche Meldung erklärt, was die Person ändern kann; unerwartete Programmierfehler sollen dagegen sichtbar bleiben. Solche Laufzeitfehler erkennt der Compiler nicht, sie entstehen erst während der Ausführung.`,why:`Ungültige Eingaben sollen eine verständliche Reaktion auslösen, statt den Ablauf unkommentiert abzubrechen.`,code:`public class Main {
    public static void main(String[] args) {
        String eingabe = "acht";
        try {
            int zahl = Integer.parseInt(eingabe);
            System.out.println(zahl * 2);
        } catch (NumberFormatException fehler) {
            System.out.println("Bitte eine ganze Zahl eingeben.");
        }
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. NumberFormatException gehört zur Standardbibliothek und braucht keinen Import.`,task:`Ergänze die Umwandlung und teste nacheinander die Eingaben 12 und zwölf.`,starter:`public class Main {
    public static void main(String[] args) {
        String eingabe = "12";
        try {
            // Wandle eingabe um und gib die Zahl aus.
        } catch (NumberFormatException fehler) {
            System.out.println("Bitte eine ganze Zahl eingeben.");
        }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        String eingabe = "12";
        try {
            int zahl = Integer.parseInt(eingabe);
            System.out.println(zahl);
        } catch (NumberFormatException fehler) {
            System.out.println("Bitte eine ganze Zahl eingeben.");
        }
    }
}`,explanation:`12 wird erfolgreich umgewandelt und ausgegeben. Mit zwölf entsteht eine NumberFormatException, und der catch-Block zeigt den Korrekturhinweis.`,question:`Wann läuft dieser catch-Block?`,choices:[`Nach jeder erfolgreichen Umwandlung`,`Bevor der try-Block beginnt`,`Wenn im try-Block eine NumberFormatException auftritt`],answer:2,feedback:`catch behandelt den angegebenen Exception-Typ, sobald der Versuch damit scheitert.`},{id:`packages`,title:`Code in Paketen ordnen`,minutes:16,body:`Pakete geben Klassen einen gemeinsamen Namensraum. Die package-Zeile steht am Anfang einer Java-Datei, noch vor möglichen Imports. Ein vollständiger Klassenname besteht dann aus Paket und Klassenname. Das hilft gegen Namenskonflikte und ordnet zusammengehörige Teile. Beim Kompilieren erzeugt javac mit der Option -d die passende Verzeichnisstruktur. Beim Start gibst du den vollständigen Namen an und zeigst Java über den Klassenpfad, wo die kompilierten Dateien liegen. Imports sparen Schreibarbeit, laden aber keine fremden Bibliotheken aus dem Internet.`,why:`Pakete halten wachsende Projekte übersichtlich und machen Klassennamen eindeutig.`,code:`package atelier;

public class Main {
    public static void main(String[] args) {
        System.out.println("Hallo aus atelier");
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 -d . Main.java kompilieren und mit java -cp . atelier.Main starten. Code wird hier nicht ausgeführt. Die Option -d . lässt javac den Paketordner atelier im aktuellen Verzeichnis anlegen. -cp . setzt dort den Klassenpfad.`,task:`Ändere das Paket zu lernraum, kompiliere mit -d . und starte die Klasse mit java -cp . lernraum.Main.`,starter:`package atelier;

public class Main {
    public static void main(String[] args) {
        System.out.println("Paketstart gelungen");
    }
}`,solution:`package lernraum;

public class Main {
    public static void main(String[] args) {
        System.out.println("Paketstart gelungen");
    }
}`,explanation:`Die Klasse heißt nun vollständig lernraum.Main. Nach dem Kompilieren liegt ihre class-Datei im Ordner lernraum und wird über java -cp . lernraum.Main gestartet.`,question:`Wie heißt die Klasse Main im Paket lernraum vollständig?`,choices:[`lernraum/Main.java`,`lernraum.Main`,`Main.lernraum`],answer:1,feedback:`Im vollständigen Java-Klassennamen trennt ein Punkt den Paketnamen vom Klassennamen.`},{id:`tests-without-dependencies`,title:`Prüfen ohne externe Bibliothek`,minutes:20,body:`Ein Test vergleicht ein tatsächliches Ergebnis mit einer Erwartung. Wähle die Erwartungen aus einer fachlichen Regel, nicht durch Abschreiben der Implementierung. Besonders aufschlussreich sind Werte direkt unter, auf und über einer Grenze. Gut prüfen lässt sich, was in einer eigenen Methode ohne Ein- und Ausgabe steht; main ruft sie nur mit Testwerten auf. Für den Einstieg genügt ein kleines Programm, das bei Abweichungen einen AssertionError wirft. Diese Prüfung ist immer aktiv. Das Schlüsselwort assert braucht dagegen einen zusätzlichen Startschalter. Größere Projekte verwenden meist JUnit; diese externe Testbibliothek muss zuerst eingerichtet werden.`,why:`Wiederholbare Prüfungen entdecken versehentliche Verhaltensänderungen schneller als einzelne manuelle Ausgaben.`,code:`public class Main {
    static boolean bestanden(int punkte) {
        return punkte >= 10;
    }

    public static void main(String[] args) {
        if (bestanden(9)) throw new AssertionError("9 reicht nicht");
        if (!bestanden(10)) throw new AssertionError("10 reicht");
        System.out.println("Prüfungen erfolgreich");
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. static erlaubt main den direkten Aufruf der Hilfsmethode. AssertionError gehört zur Standardbibliothek: keine externen Abhängigkeiten und kein Startschalter nötig.`,task:`Ergänze einen Test, der für 11 Punkte ebenfalls bestanden erwartet.`,starter:`public class Main {
    static boolean bestanden(int punkte) {
        return punkte >= 10;
    }

    public static void main(String[] args) {
        if (bestanden(9)) throw new AssertionError("9 reicht nicht");
        if (!bestanden(10)) throw new AssertionError("10 reicht");
        // Prüfe auch 11 Punkte.
        System.out.println("Prüfungen erfolgreich");
    }
}`,solution:`public class Main {
    static boolean bestanden(int punkte) {
        return punkte >= 10;
    }

    public static void main(String[] args) {
        if (bestanden(9)) throw new AssertionError("9 reicht nicht");
        if (!bestanden(10)) throw new AssertionError("10 reicht");
        if (!bestanden(11)) throw new AssertionError("11 reicht");
        System.out.println("Prüfungen erfolgreich");
    }
}`,explanation:`Das Ausrufezeichen kehrt das Ergebnis um. Nur wenn 11 fälschlich nicht besteht, wirft der Test einen Fehler; sonst erscheint Prüfungen erfolgreich.`,question:`Welche Testwerte prüfen die Grenze 10 besonders gezielt?`,choices:[`Nur der Wert 1000`,`9, 10 und 11`,`Dreimal der Wert 20`],answer:1,feedback:`Direkt unter, genau auf und direkt über der Grenze werden typische Vergleichsfehler sichtbar.`}]},{id:`runtime`,title:`Java zur Laufzeit verstehen`,level:`Vertiefung`,icon:`⚙️`,description:`JVM, Referenzen, Speicher, Ressourcen und nebenläufige Aufgaben bewusst einsetzen.`,lessons:[{id:`jvm-bytecode`,title:`Vom Quelltext zur JVM`,minutes:14,body:`javac übersetzt eine Java-Datei in Bytecode, der in einer class-Datei liegt. Der Befehl java startet eine Java Virtual Machine, kurz JVM, und führt diesen Bytecode aus. Ein Übersetzungsfehler entsteht vor dem Start, etwa bei einer fehlenden Klammer. Ein Laufzeitfehler entsteht dagegen während der Ausführung, beispielsweise bei einem ungültigen Arrayindex. Nach einer Quelltextänderung musst du neu kompilieren, damit deine class-Datei aktuell ist. Sonst kann ein scheinbar erfolgreicher Start noch den alten Programmstand ausführen. Die Trennung dieser beiden Schritte hilft dir, Fehlermeldungen an der richtigen Stelle zuzuordnen.`,why:`Wer weiß, welche Datei beim Start tatsächlich ausgeführt wird, erkennt veraltete Programmstände sofort.`,code:`public class Main {
    public static void main(String[] args) {
        System.out.println("Stand 1");
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Das JDK enthält den Compiler javac und die Laufzeitwerkzeuge. Die JVM führt die erzeugte Datei Main.class aus.`,task:`Ändere die Ausgabe auf Stand 2, kompiliere erneut und starte das Programm.`,starter:`public class Main {
    public static void main(String[] args) {
        System.out.println("Stand 1");
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        System.out.println("Stand 2");
    }
}`,explanation:`Erst der erneute javac-Aufruf aktualisiert Main.class. java Main zeigt anschließend Stand 2.`,question:`Welche Aufgabe hat javac?`,choices:[`Es führt ausschließlich Tests aus.`,`Es übersetzt Java-Quelltext in Bytecode.`,`Es lädt automatisch alle Bibliotheken herunter.`],answer:1,feedback:`javac ist der Compiler. Die JVM übernimmt anschließend die Ausführung des Bytecodes.`},{id:`references-aliasing`,title:`Referenzen und gemeinsame Objekte`,minutes:18,body:`Bei einem primitiven Wert wie int kopiert eine Zuweisung den Zahlenwert. Bei einem Objekt kopiert sie dagegen eine Referenz auf dieses Objekt. Zwei Variablen können dadurch dieselbe veränderbare Liste erreichen. Eine Änderung über den einen Namen ist dann auch über den anderen sichtbar. Ein neuer ArrayList-Konstruktor mit der alten Liste erzeugt hingegen eine eigene Liste. Diese Kopie ist flach: Enthaltene veränderbare Objekte wären weiterhin geteilt. Unsere String-Einträge lassen sich nicht verändern, sondern nur durch andere Strings ersetzen. Für sie reicht die flache Kopie daher aus.`,why:`Das Referenzmodell erklärt, warum eine Änderung an einer Stelle unerwartet an anderer Stelle auftaucht.`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> original = new ArrayList<>();
        original.add("Lesen");
        List<String> alias = original;
        alias.add("Testen");
        System.out.println(original.size());
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Die Ausgabe ist 2, weil beide Variablen dasselbe Listenobjekt erreichen.`,task:`Erzeuge eine eigene Listenkopie, sodass original nach dem Hinzufügen weiterhin die Größe 1 hat.`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> original = new ArrayList<>();
        original.add("Lesen");
        List<String> kopie = original;
        kopie.add("Testen");
        System.out.println(original.size());
    }
}`,solution:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> original = new ArrayList<>();
        original.add("Lesen");
        List<String> kopie = new ArrayList<>(original);
        kopie.add("Testen");
        System.out.println(original.size());
    }
}`,explanation:`new erzeugt einen getrennten Listenbehälter mit den bisherigen Einträgen. Das Hinzufügen betrifft nur die Kopie, die Ausgabe ist 1.`,question:`Was bewirkt die Zuweisung List<String> b = a?`,choices:[`Nur der erste Listeneintrag wird kopiert`,`Immer sämtliche Objekte werden tief kopiert`,`Die Referenz auf dieselbe Liste wird kopiert`],answer:2,feedback:`Die Zuweisung erzeugt keine neue Liste. a und b verweisen anschließend auf dasselbe Objekt.`},{id:`null-and-absence`,title:`Fehlende Werte erkennen`,minutes:15,body:`Eine Referenzvariable kann null enthalten. Das bedeutet, dass sie gerade kein Objekt bezeichnet. Ein Methodenaufruf auf null führt zu einer NullPointerException. Prüfe fehlende Werte deshalb dort, wo sie entstehen oder von außen ankommen. Bei && wird die rechte Seite nur ausgewertet, wenn die linke wahr ist; damit lässt sich ein sicherer Zugriff formulieren. Überlege auch fachlich, was Fehlen bedeutet: Ein unbekannter Name ist nicht automatisch dasselbe wie ein absichtlich leer eingegebener Text. Das Beispiel behandelt beides als fehlende Angabe.`,why:`Explizite Behandlung fehlender Angaben verhindert überraschende Abstürze und unklare Ersatzwerte.`,code:`public class Main {
    public static void main(String[] args) {
        String name = null;
        if (name != null && !name.isBlank()) {
            System.out.println(name);
        } else {
            System.out.println("Name fehlt");
        }
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. isBlank() erkennt leeren oder nur aus Leerraum bestehenden Text. Der Startwert null steht bewusst ohne Anführungszeichen.`,task:`Ergänze die Nullprüfung vor isBlank und teste nacheinander die Werte null und Ada.`,starter:`public class Main {
    public static void main(String[] args) {
        String name = null;
        if (!name.isBlank()) {
            System.out.println(name);
        } else {
            System.out.println("Name fehlt");
        }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        String name = null;
        if (name != null && !name.isBlank()) {
            System.out.println(name);
        } else {
            System.out.println("Name fehlt");
        }
    }
}`,explanation:`Bei null ist die linke Bedingung false. Java überspringt dann isBlank, und es erscheint Name fehlt. Für Ada wird der Text ausgegeben.`,question:`Warum steht name != null in der Bedingung vor dem Aufruf von isBlank()?`,choices:[`Damit && den Aufruf bei einem fehlenden Objekt überspringt`,`Damit null automatisch in einen String umgewandelt wird`,`Damit der Name dauerhaft gespeichert wird`],answer:0,feedback:`Die Kurzschlussauswertung von && schützt den rechten Ausdruck, wenn die linke Prüfung fehlschlägt.`},{id:`garbage-collection`,title:`Speicher und Erreichbarkeit`,minutes:16,body:`Die JVM verwaltet den Speicher für Objekte mit einer Garbage Collection. Objekte können freigegeben werden, wenn sie vom laufenden Programm nicht mehr über relevante Referenzen erreichbar sind. Das bedeutet nicht, dass die Freigabe sofort nach einer bestimmten Zeile erfolgt. Auch wenn eine Variable nicht mehr auf ein Objekt zeigt, kann es über andere Referenzen weiterhin erreichbar bleiben. Sammlungen können viele Objekte unbeabsichtigt erreichbar halten. Entferne deshalb Einträge, die du nicht mehr brauchst. Die Garbage Collection ersetzt außerdem nicht das gezielte Schließen von Dateien oder Netzwerkverbindungen.`,why:`Verstandene Lebensdauern verhindern, dass langlebige Sammlungen immer mehr unnötige Daten festhalten.`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<byte[]> puffer = new ArrayList<>();
        puffer.add(new byte[1024]);
        System.out.println(puffer.size());
        puffer.clear();
        System.out.println(puffer.size());
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. byte[] ist hier ein kleiner Datenpuffer. Die Ausgabe zeigt Listeneinträge, nicht den Zeitpunkt einer Speicherfreigabe.`,task:`Leere die Liste nach der Verarbeitung, sodass ihre Größe anschließend 0 ist.`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<byte[]> puffer = new ArrayList<>();
        puffer.add(new byte[1024]);
        // Entferne die nicht mehr benötigten Einträge.
        System.out.println(puffer.size());
    }
}`,solution:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<byte[]> puffer = new ArrayList<>();
        puffer.add(new byte[1024]);
        puffer.clear();
        System.out.println(puffer.size());
    }
}`,explanation:`clear entfernt die Einträge. Das Array wird hier nicht mehr referenziert und kann später eingesammelt werden; ein sofortiger Lauf der Garbage Collection ist nicht garantiert.`,question:`Was garantiert puffer.clear() in diesem Beispiel?`,choices:[`Dass die Liste keine Einträge mehr enthält`,`Dass der gesamte JVM-Speicher sofort frei ist`,`Dass alle offenen Dateien geschlossen werden`],answer:0,feedback:`clear verändert den Listeninhalt. Der Zeitpunkt der eigentlichen Speicherbereinigung liegt bei der JVM.`},{id:`resource-lifecycle`,title:`Ressourcen sicher schließen`,minutes:19,body:`Manche Objekte verwalten mehr als Arbeitsspeicher, etwa eine geöffnete Datei. Solche Ressourcen sollen zeitnah geschlossen werden, auch wenn während der Verarbeitung ein Fehler auftritt. try-with-resources übernimmt das für Objekte mit einer passenden Schließschnittstelle. Die Ressource wird dafür in den runden Klammern nach try angelegt. Beim Verlassen des Blocks wird sie geschlossen. Dateizugriffe können eine IOException auslösen; diese geprüfte Exception musst du behandeln oder ausdrücklich weitergeben. Unser Beispiel behandelt sie mit einer verständlichen Fehlermeldung. Ohne die Ressource in den Klammern müsstest du selbst an das Schließen denken.`,why:`Zuverlässiges Schließen verhindert liegengebliebene Dateizugriffe und erschöpfte Betriebssystemressourcen.`,code:`import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        try (BufferedReader reader = Files.newBufferedReader(Path.of("notizen.txt"))) {
            String zeile = reader.readLine();
            System.out.println(zeile == null ? "Datei ist leer" : zeile);
        } catch (IOException fehler) {
            System.out.println("Lesen fehlgeschlagen: " + fehler.getMessage());
        }
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Lege für den Erfolgsfall aufgaben.txt als UTF-8-Datei im Startordner an. Der Ausdruck bedingung ? a : b wählt zwischen zwei Ausgabetexten.`,task:`Lies statt notizen.txt die erste Zeile aus aufgaben.txt und behalte try-with-resources bei.`,starter:`import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        try (BufferedReader reader = Files.newBufferedReader(Path.of("notizen.txt"))) {
            String zeile = reader.readLine();
            System.out.println(zeile == null ? "Datei ist leer" : zeile);
        } catch (IOException fehler) {
            System.out.println("Lesen fehlgeschlagen: " + fehler.getMessage());
        }
    }
}`,solution:`import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        try (BufferedReader reader = Files.newBufferedReader(Path.of("aufgaben.txt"))) {
            String zeile = reader.readLine();
            System.out.println(zeile == null ? "Datei ist leer" : zeile);
        } catch (IOException fehler) {
            System.out.println("Lesen fehlgeschlagen: " + fehler.getMessage());
        }
    }
}`,explanation:`Der Pfad bestimmt die gelesene Datei. Der Reader wird bei Erfolg und bei Fehlern im Block automatisch geschlossen.`,question:`Wann schließt try-with-resources den Reader?`,choices:[`Nur nach einem manuellen Aufruf der Garbage Collection`,`Nur wenn die Datei leer ist`,`Beim Verlassen des Blocks, auch bei einer Exception`],answer:2,feedback:`Die Ressourcenverwaltung ist an den Block gebunden und nicht an einen unbestimmten Garbage-Collection-Zeitpunkt.`},{id:`immutable-values`,title:`Unveränderliche Daten verstehen`,minutes:17,body:`final verhindert eine neue Zuweisung an eine Variable. Bei einer Referenz macht es das erreichbare Objekt aber nicht automatisch unveränderlich: Eine final ArrayList darf weiterhin Einträge erhalten. List.copyOf erzeugt dagegen eine nicht veränderbare Momentaufnahme der Listeneinträge. Spätere Änderungen an der ursprünglichen Liste verändern diese Momentaufnahme nicht. Die enthaltenen Objekte werden dabei nicht tief kopiert. Für unsere unveränderlichen Strings passt das gut. Solche klaren Datengrenzen erleichtern das Nachdenken darüber, wer einen Zustand noch verändern darf.`,why:`Stabile Momentaufnahmen verhindern, dass bereits weitergegebene Ergebnisse nachträglich unerwartet verändert werden.`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        final List<String> entwurf = new ArrayList<>();
        entwurf.add("Lesen");
        List<String> stand = List.copyOf(entwurf);
        entwurf.add("Testen");
        System.out.println(stand.size());
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. List.copyOf akzeptiert keine null-Einträge. Ein add auf stand würde eine UnsupportedOperationException auslösen.`,task:`Ersetze die geteilte Referenz durch eine Momentaufnahme, deren Größe 1 bleibt.`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> entwurf = new ArrayList<>();
        entwurf.add("Lesen");
        List<String> stand = entwurf;
        entwurf.add("Testen");
        System.out.println(stand.size());
    }
}`,solution:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> entwurf = new ArrayList<>();
        entwurf.add("Lesen");
        List<String> stand = List.copyOf(entwurf);
        entwurf.add("Testen");
        System.out.println(stand.size());
    }
}`,explanation:`Die Momentaufnahme enthält nur Lesen. Das spätere Hinzufügen verändert ausschließlich entwurf, die Ausgabe ist 1.`,question:`Was verhindert final bei einer Listenvariable?`,choices:[`Jede Änderung aller Listeneinträge`,`Die Zuweisung einer anderen Referenz an diese Variable`,`Jeden Methodenaufruf auf der Liste`],answer:1,feedback:`final bindet die Variable an dieselbe Referenz. Die Veränderbarkeit des Objekts ist eine eigene Eigenschaft.`},{id:`threads-and-join`,title:`Nebenläufige Arbeit starten`,minutes:20,body:`Ein Thread ist ein eigener Ausführungsstrang innerhalb des Programms. Mehrere Threads können zeitlich verschachtet und je nach Umgebung auch parallel arbeiten. Eine Runnable-Aufgabe beschreibt ihre Arbeit mit einer run-Methode. start beginnt einen neuen Thread; ein direkter Aufruf von run wäre dagegen nur ein gewöhnlicher Methodenaufruf. Mit join wartet der aufrufende Thread auf dessen Ende. Ohne solche Abstimmung solltest du keine bestimmte Reihenfolge annehmen. Nebenläufigkeit ist sinnvoll für unabhängige Arbeit, bringt aber zusätzliche Regeln für gemeinsam veränderte Daten mit.`,why:`Ein bewusstes Warten stellt sicher, dass eine Hintergrundaufgabe abgeschlossen ist, bevor ihr Ergebnis gebraucht wird.`,code:`class Aufgabe implements Runnable {
    public void run() {
        System.out.println("Aufgabe fertig");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(new Aufgabe());
        worker.start();
        worker.join();
        System.out.println("Alles fertig");
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. implements Runnable erfüllt eine Schnittstelle der Standardbibliothek mit public void run(). throws InterruptedException gibt eine mögliche Unterbrechung von join an die Laufzeit weiter.`,task:`Ergänze das Warten, damit Ende erst nach Arbeit erscheint.`,starter:`class Aufgabe implements Runnable {
    public void run() {
        System.out.println("Arbeit");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(new Aufgabe());
        worker.start();
        // Warte auf worker.
        System.out.println("Ende");
    }
}`,solution:`class Aufgabe implements Runnable {
    public void run() {
        System.out.println("Arbeit");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(new Aufgabe());
        worker.start();
        worker.join();
        System.out.println("Ende");
    }
}`,explanation:`join kehrt nach dem Ende von worker zurück. Bei normalem Ablauf steht Arbeit daher vor Ende.`,question:`Welcher Aufruf startet tatsächlich einen neuen Thread?`,choices:[`worker.join()`,`worker.start()`,`worker.run()`],answer:1,feedback:`start startet den neuen Ausführungsstrang. join wartet, während run allein nur eine normale Methode aufruft.`},{id:`atomic-shared-state`,title:`Gemeinsame Änderungen koordinieren`,minutes:22,body:`Eine Erhöhung besteht logisch aus Lesen, Rechnen und Schreiben. Wenn zwei Threads einen gewöhnlichen int gleichzeitig so verändern, können Aktualisierungen verloren gehen. AtomicInteger bietet dafür einzelne atomare Operationen wie incrementAndGet. Atomar bedeutet hier, dass diese Aktualisierung als unteilbare Operation mit passender Sichtbarkeit erfolgt. Das macht nicht automatisch eine ganze Folge mehrerer Operationen sicher. Unsere zwei Threads teilen denselben Zähler und erhöhen ihn jeweils einmal. Erst nach beiden join-Aufrufen liest main das abgeschlossene Gesamtergebnis.`,why:`Gemeinsame Zähler sollen keine Ereignisse verlieren, wenn mehrere Aufgaben gleichzeitig Ergebnisse melden.`,code:`import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        AtomicInteger zaehler = new AtomicInteger(0);
        Runnable arbeit = () -> zaehler.incrementAndGet();
        Thread a = new Thread(arbeit);
        Thread b = new Thread(arbeit);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(zaehler.get());
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. () -> zaehler.incrementAndGet() ist eine Lambda-Kurzform für die parameterlose Runnable-Arbeit. Beide Threads verwenden denselben AtomicInteger.`,task:`Ergänze die atomare Erhöhung in der Aufgabe. Nach beiden Threads muss der Wert 2 erscheinen.`,starter:`import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        AtomicInteger zaehler = new AtomicInteger(0);
        Runnable arbeit = () -> {
            // Erhöhe atomar um eins.
        };
        Thread a = new Thread(arbeit);
        Thread b = new Thread(arbeit);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(zaehler.get());
    }
}`,solution:`import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        AtomicInteger zaehler = new AtomicInteger(0);
        Runnable arbeit = () -> {
            zaehler.incrementAndGet();
        };
        Thread a = new Thread(arbeit);
        Thread b = new Thread(arbeit);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(zaehler.get());
    }
}`,explanation:`Jeder Thread führt genau eine atomare Erhöhung aus. Die beiden join-Aufrufe stellen sicher, dass beide vor der Ausgabe beendet sind.`,question:`Welche Aussage zu AtomicInteger stimmt?`,choices:[`Es macht jede Folge beliebiger Operationen atomar.`,`Es ersetzt das Warten auf Threads.`,`incrementAndGet führt eine einzelne Erhöhung atomar aus.`],answer:2,feedback:`Die Garantie gilt für die einzelne atomare Operation. Mehrschrittige Regeln und das Ende von Aufgaben brauchen eigene Koordination.`}]},{id:`professional`,title:`Verlässlich weiterentwickeln`,level:`Praxis`,icon:`🛠️`,description:`Typisches Java schreiben, Fehler eingrenzen, KI-Änderungen prüfen und ein Projekt abschließen.`,lessons:[{id:`java-idioms`,title:`Typisches Java: Konstanten und record`,minutes:20,body:`Ein Idiom ist eine vertraute Schreibweise, die Java-Entwicklerinnen und Entwickler auf den ersten Blick wiedererkennen. Dazu gehören Namen in Kleinschreibung mit Binnenmajuskeln für Variablen und Methoden, Konstanten als static final und die erweiterte for-Schleife statt einer Zählung mit Index. Ein neueres Idiom ist record: Es bündelt zusammengehörige Werte zu einem unveränderlichen Datentyp. Der Compiler erzeugt den Konstruktor, die Lesemethoden und eine lesbare Textform automatisch. Statt zweier loser Variablen für Titel und Dauer erhältst du damit einen benannten Typ, dessen Bedeutung sofort klar ist.`,why:`Idiomatischer Code ist für andere leichter lesbar und nutzt bewährte Sprachmittel statt eigener Umwege.`,code:`record Aufgabe(String titel, int minuten) {
}

public class Main {
    static final int PAUSE = 5;

    public static void main(String[] args) {
        Aufgabe aufgabe = new Aufgabe("Java üben", 30);
        int gesamt = aufgabe.minuten() + PAUSE;
        System.out.println(aufgabe.titel() + ": " + gesamt + " Minuten");
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. record ist seit JDK 16 Teil von Java; die geschweiften Klammern hinter dem Recordkopf gehören zur Deklaration. Konstruktor und Lesemethoden wie minuten() entstehen automatisch.`,task:`Ergänze im record ein drittes Feld fach vom Typ String, übergib beim Erzeugen den Wert Programmieren und gib das Fach aus.`,starter:`record Aufgabe(String titel, int minuten) {
}

public class Main {
    static final int PAUSE = 5;

    public static void main(String[] args) {
        Aufgabe aufgabe = new Aufgabe("Java üben", 30);
        int gesamt = aufgabe.minuten() + PAUSE;
        System.out.println(aufgabe.titel() + ": " + gesamt + " Minuten");
        // Ergänze das Feld fach im record und gib es aus.
    }
}`,solution:`record Aufgabe(String titel, int minuten, String fach) {
}

public class Main {
    static final int PAUSE = 5;

    public static void main(String[] args) {
        Aufgabe aufgabe = new Aufgabe("Java üben", 30, "Programmieren");
        int gesamt = aufgabe.minuten() + PAUSE;
        System.out.println(aufgabe.titel() + ": " + gesamt + " Minuten");
        System.out.println(aufgabe.fach());
    }
}`,explanation:`Der Konstruktor erwartet nun drei Werte in der Reihenfolge der Komponenten. Die automatisch erzeugte Lesemethode fach() liefert Programmieren.`,question:`Was erzeugt der Compiler bei record Aufgabe(String titel, int minuten) automatisch?`,choices:[`Veränderbare Felder mit Setzern`,`Einen Konstruktor und Lesemethoden für die Komponenten`,`Eine main-Methode für den Programmeinstieg`],answer:1,feedback:`Ein record steht für unveränderliche Daten: Konstruktor, Lesemethoden, equals, hashCode und toString entstehen automatisch.`},{id:`debug-boundaries`,title:`Fehler gezielt eingrenzen`,minutes:20,body:`Beginne eine Fehlersuche mit einem konkreten Unterschied zwischen Erwartung und Beobachtung. Reduziere anschließend die Eingabe, bis der Fehler möglichst klein reproduzierbar ist. Bei einer Grenze hilft oft ein Wert genau auf dieser Grenze. Lies bei Exceptions zuerst Typ, Meldung und die erste passende Stelle aus deinem eigenen Code im Stacktrace. Verändere möglichst nur eine vermutete Ursache auf einmal. Halte den gefundenen Fall danach als Prüfung fest, damit derselbe Fehler bei späteren Änderungen nicht unbemerkt zurückkehrt. Das Beispiel scheitert absichtlich: Die Regel soll Rabatt ab 5 Stück gewähren.`,why:`Ein kleiner reproduzierbarer Fall ersetzt zufälliges Ändern durch nachvollziehbare Fehlersuche.`,code:`public class Main {
    static boolean rabatt(int anzahl) {
        return anzahl > 5;
    }

    public static void main(String[] args) {
        if (!rabatt(5)) {
            throw new AssertionError("Ab 5 Stück gilt Rabatt");
        }
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Dieses Ausgangsbeispiel scheitert absichtlich mit einem AssertionError an der Grenze. Die Meldung nennt die verletzte Erwartung; die Lösung korrigiert die Regel.`,task:`Korrigiere die Regel zu Rabatt ab 5 Stück und sichere zusätzlich mit einer Prüfung ab, dass 4 Stück keinen Rabatt erhalten.`,starter:`public class Main {
    static boolean rabatt(int anzahl) {
        return anzahl > 5;
    }

    public static void main(String[] args) {
        if (!rabatt(5)) throw new AssertionError("5 erhält Rabatt");
        // Ergänze den Fall unterhalb der Grenze.
    }
}`,solution:`public class Main {
    static boolean rabatt(int anzahl) {
        return anzahl >= 5;
    }

    public static void main(String[] args) {
        if (!rabatt(5)) throw new AssertionError("5 erhält Rabatt");
        if (rabatt(4)) throw new AssertionError("4 erhält keinen Rabatt");
        System.out.println("Grenze korrekt");
    }
}`,explanation:`Die Formulierung ab 5 schließt die 5 ein. >= erfüllt sie, und die zweite Prüfung schützt den Bereich darunter.`,question:`Welcher erste Schritt hilft bei einem gemeldeten Fehler?`,choices:[`Erwartung und tatsächliches Ergebnis für eine konkrete Eingabe festhalten`,`Mehrere Bedingungen gleichzeitig umschreiben`,`Die Fehlermeldung aus dem Code entfernen`],answer:0,feedback:`Ein konkreter, reproduzierbarer Unterschied gibt der Fehlersuche ein überprüfbares Ziel.`},{id:`review-ai-change`,title:`Eine KI-Änderung prüfen`,minutes:22,body:`Ein KI-Vorschlag ist eine Änderung, deren Verhalten du selbst prüfen musst. Lies zuerst die gewünschte Regel und dann den tatsächlichen Unterschied im Code. Kontrolliere Randfälle, neu eingeführte Abhängigkeiten und mögliche Nebenwirkungen. Eine erfolgreiche Kompilierung beweist nur einen kleinen Teil der Korrektheit. Im Beispiel soll eine leere oder nur aus Leerraum bestehende Eingabe ungültig sein. Der vorgeschlagene Längenvergleich übersieht Leerzeichen. Wähle Testfälle aus dieser Anforderung und übernimm die Änderung erst, wenn du erklären kannst, warum sie diese Fälle erfüllt.`,why:`Gezielte Reviews verhindern, dass plausibel aussehender generierter Code unbemerkt eine fachliche Regel verletzt.`,code:`public class Main {
    static boolean gueltig(String text) {
        return text != null && text.length() > 0;
    }

    public static void main(String[] args) {
        System.out.println(gueltig("   "));
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Dies ist ein absichtlich unvollständiger Vorschlag: Die Ausgabe true verletzt die genannte Regel. Für die Übung ist keine KI-Anbindung und keine externe Abhängigkeit nötig.`,task:`Korrigiere die Regel und sichere die Fälle null, leerer Text, drei Leerzeichen und Ada mit Prüfungen ab.`,starter:`public class Main {
    static boolean gueltig(String text) {
        return text != null && text.length() > 0;
    }

    public static void main(String[] args) {
        // Prüfe fehlende, leere, leere und gültige Eingaben.
    }
}`,solution:`public class Main {
    static boolean gueltig(String text) {
        return text != null && !text.isBlank();
    }

    public static void main(String[] args) {
        if (gueltig(null)) throw new AssertionError("null");
        if (gueltig("")) throw new AssertionError("leer");
        if (gueltig("   ")) throw new AssertionError("Leerraum");
        if (!gueltig("Ada")) throw new AssertionError("Ada");
        System.out.println("Review-Prüfungen erfolgreich");
    }
}`,explanation:`isBlank deckt leeren Text und reinen Leerraum ab. Die vorgeschaltete Nullprüfung verhindert einen Aufruf auf null. Vier Fälle aus der Anforderung sichern die Änderung ab.`,question:`Was ist die beste Grundlage für die Prüfung einer KI-Änderung?`,choices:[`Die gewünschte Regel einschließlich ihrer Randfälle`,`Nur die Erklärung der KI`,`Nur der neue Code, sofern er kompiliert`],answer:0,feedback:`Prüfungen sollen die Anforderung unabhängig testen. Eine überzeugende Erklärung oder erfolgreiche Übersetzung reicht dafür nicht.`},{id:`refactoring-preserve-behavior`,title:`Refactoring ohne Verhaltensänderung`,minutes:22,body:`Refactoring verändert die innere Struktur, während das beobachtbare Verhalten erhalten bleibt. Sichere deshalb zuerst wichtige Fälle der bestehenden Regel mit Prüfungen ab. Anschließend kannst du etwa eine schwer lesbare Bedingung benennen oder doppelte Berechnungen zusammenführen. Kleine Schritte machen es leichter, eine unbeabsichtigte Änderung zu erkennen. Eine neue Fachregel gehört in einen getrennten, eigenständig verständlichen Schritt. Im Beispiel wird die wiederholte Versandberechnung in eine Methode gezogen. Die Preise und insbesondere die Grenze für kostenlosen Versand dürfen dabei nicht wechseln.`,why:`Verhaltensgleiche Verbesserungen machen Code lesbarer, ohne gleichzeitig fachliche Unsicherheit einzuführen.`,code:`public class Main {
    public static void main(String[] args) {
        int warenwertA = 49;
        int warenwertB = 50;
        int versandA = warenwertA >= 50 ? 0 : 5;
        int versandB = warenwertB >= 50 ? 0 : 5;
        System.out.println(versandA);
        System.out.println(versandB);
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Der Ausdruck bedingung ? a : b wählt bei true den Wert a, sonst b. Alle Beträge sind hier ganze Euro.`,task:`Ziehe die Regel in die Methode versand(int warenwert), behalte die Ausgaben 5 und 0 bei und sichere die Grenze mit Prüfungen ab.`,starter:`public class Main {
    static int versand(int warenwert) {
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(versand(49));
        System.out.println(versand(50));
        // Sichere die Grenze mit Prüfungen ab.
    }
}`,solution:`public class Main {
    static int versand(int warenwert) {
        return warenwert >= 50 ? 0 : 5;
    }

    public static void main(String[] args) {
        if (versand(49) != 5) throw new AssertionError("Versand unter 50");
        if (versand(50) != 0) throw new AssertionError("Versand ab 50");
        System.out.println(versand(49));
        System.out.println(versand(50));
    }
}`,explanation:`Die Regel steht jetzt einmal in versand. Die Prüfungen und die bisherigen Ausgaben bestätigen dieselben Ergebnisse an der entscheidenden Grenze.`,question:`Welche Änderung ist ein Refactoring?`,choices:[`Die Versandgrenze von 50 auf 60 ändern`,`Eine doppelte Regel zusammenführen und ihr Verhalten erhalten`,`Eine neue Gebührenart ergänzen`],answer:1,feedback:`Refactoring verbessert die Struktur. Neue Preise oder Grenzen sind dagegen fachliche Verhaltensänderungen.`},{id:`command-line-contract`,title:`Eingaben an der Grenze prüfen`,minutes:22,body:`Ein Kommandozeilenprogramm hat ebenfalls eine öffentliche Schnittstelle: Argumentanzahl, erlaubte Werte und verständliche Fehlermeldungen. Prüfe diese Regeln möglichst am Eingang und übergib erst danach gültige Daten an die Berechnung. Ein Text kann syntaktisch eine Zahl sein und fachlich trotzdem unzulässig bleiben, etwa eine negative Stückzahl. Eine obere Grenze schützt hier zusätzlich die kleine int-Rechnung vor Überlauf. Halte die Berechnung zudem in einer eigenen Methode ohne Ausgabe, damit main nur für Eingabe und Darstellung sorgt. Dokumentiere die Aufrufgrenzen direkt im Programm.`,why:`Klare Eingabegrenzen vermeiden unverständliche Abstürze und schützen Berechnungen vor ungeeigneten Werten.`,code:`public class Main {
    static int preis(int anzahl) {
        return anzahl * 4;
    }

    public static void main(String[] args) {
        if (args.length != 1) {
            System.out.println("Aufruf: java Main <Anzahl 0..100>");
            return;
        }
        try {
            int anzahl = Integer.parseInt(args[0]);
            if (anzahl < 0 || anzahl > 100) {
                System.out.println("Anzahl muss zwischen 0 und 100 liegen.");
                return;
            }
            System.out.println("Preis: " + preis(anzahl));
        } catch (NumberFormatException fehler) {
            System.out.println("Anzahl muss eine ganze Zahl sein.");
        }
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main 3 starten. Code wird hier nicht ausgeführt. Probiere danach auch java Main, java Main abc und java Main -1. Das Beispiel zeigt Meldungen, legt aber keine besonderen Exitcodes fest.`,task:`Vervollständige die Bereichsprüfung für 0 bis einschließlich 100 und prüfe die Argumente 0, 100 und 101.`,starter:`public class Main {
    static int preis(int anzahl) {
        return anzahl * 4;
    }

    public static void main(String[] args) {
        if (args.length != 1) {
            System.out.println("Aufruf: java Main <Anzahl 0..100>");
            return;
        }
        try {
            int anzahl = Integer.parseInt(args[0]);
            if (anzahl < 0) {
                System.out.println("Anzahl muss zwischen 0 und 100 liegen.");
                return;
            }
            System.out.println("Preis: " + preis(anzahl));
        } catch (NumberFormatException fehler) {
            System.out.println("Anzahl muss eine ganze Zahl sein.");
        }
    }
}`,solution:`public class Main {
    static int preis(int anzahl) {
        return anzahl * 4;
    }

    public static void main(String[] args) {
        if (args.length != 1) {
            System.out.println("Aufruf: java Main <Anzahl 0..100>");
            return;
        }
        try {
            int anzahl = Integer.parseInt(args[0]);
            if (anzahl < 0 || anzahl > 100) {
                System.out.println("Anzahl muss zwischen 0 und 100 liegen.");
                return;
            }
            System.out.println("Preis: " + preis(anzahl));
        } catch (NumberFormatException fehler) {
            System.out.println("Anzahl muss eine ganze Zahl sein.");
        }
    }
}`,explanation:`Die Oder-Bedingung weist beide ungültigen Bereiche ab. 0 und 100 bleiben erlaubt, 101 erreicht die Berechnung nicht.`,question:`Warum reicht Integer.parseInt allein als Prüfung nicht aus?`,choices:[`Es kann überhaupt keine Zahlen lesen.`,`Es rundet jeden Wert automatisch auf 100.`,`Auch eine korrekt geschriebene Zahl kann außerhalb des erlaubten Bereichs liegen.`],answer:2,feedback:`Die Umwandlung prüft das Zahlenformat und den Wertebereich von int, nicht deine fachliche Grenze von 0 bis 100.`},{id:`final-project-task-planner`,title:`Abschlussprojekt: Lernplaner`,minutes:35,body:`Verbinde die Bausteine zu einem kleinen Lernplaner für das Terminal. Aufgaben werden als Texte in einer Liste gesammelt. Eine Methode prüft neue Einträge, entfernt äußere Leerzeichen und meldet über einen boolean, ob ein Eintrag angenommen wurde. Eine weitere Methode erstellt eine unveränderliche Momentaufnahme für die Ausgabe. Damit bleiben Eingaberegel, gespeicherter Zustand und Darstellung nachvollziehbar getrennt. Prüfe gültige und ungültige Einträge sowie die Unabhängigkeit der Momentaufnahme. Dieses überschaubare Projekt speichert nur während eines Programmlaufs und benötigt keine zusätzliche Bibliothek. Erweitere es anschließend mit eigenen Ideen.`,why:`Ein kleines vollständiges Projekt zeigt, wie Eingabeprüfung, Sammlungen, Methoden und Prüfungen zusammenspielen.`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    static boolean hinzufuegen(List<String> plan, String text) {
        if (text == null || text.isBlank()) return false;
        plan.add(text.strip());
        return true;
    }

    static List<String> snapshot(List<String> plan) {
        return List.copyOf(plan);
    }

    public static void main(String[] args) {
        List<String> plan = new ArrayList<>();
        hinzufuegen(plan, " Java üben ");
        for (String aufgabe : snapshot(plan)) {
            System.out.println("- " + aufgabe);
        }
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. strip() entfernt äußeren Leerraum. Alle Daten liegen im Arbeitsspeicher; es gibt keine Datei und keine Datenbank. Die Listenparameter werden immer mit einer vorhandenen Liste aufgerufen.`,task:`Implementiere beide Methoden. Prüfe null und Leerraum als ungültig, normalisiere Java üben und belege, dass eine Momentaufnahme nach einem weiteren Eintrag unverändert bleibt.`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    static boolean hinzufuegen(List<String> plan, String text) {
        return false;
    }

    static List<String> snapshot(List<String> plan) {
        return plan;
    }

    public static void main(String[] args) {
        List<String> plan = new ArrayList<>();
        // Ergänze Prüfungen und die abschließende Ausgabe.
    }
}`,solution:`import java.util.ArrayList;
import java.util.List;

public class Main {
    static boolean hinzufuegen(List<String> plan, String text) {
        if (text == null || text.isBlank()) return false;
        plan.add(text.strip());
        return true;
    }

    static List<String> snapshot(List<String> plan) {
        return List.copyOf(plan);
    }

    public static void main(String[] args) {
        List<String> plan = new ArrayList<>();
        if (hinzufuegen(plan, null)) throw new AssertionError("null");
        if (hinzufuegen(plan, "   ")) throw new AssertionError("Leerraum");
        if (!hinzufuegen(plan, " Java üben ")) throw new AssertionError("Gültiger Text");
        if (!plan.equals(List.of("Java üben"))) throw new AssertionError("Normalisierung");
        List<String> stand = snapshot(plan);
        hinzufuegen(plan, "Tests lesen");
        if (!stand.equals(List.of("Java üben"))) throw new AssertionError("Momentaufnahme");
        if (plan.size() != 2) throw new AssertionError("Aktueller Plan");
        for (String aufgabe : plan) {
            System.out.println("- " + aufgabe);
        }
    }
}`,explanation:`Ungültige Texte verändern die Liste nicht. strip normalisiert den gültigen Eintrag. Die Momentaufnahme behält einen Eintrag, während der aktuelle Plan zwei enthält. Die Prüfungen laufen ohne externe Testbibliothek.`,question:`Welche Eigenschaft belegt der Vergleich von stand nach dem zweiten Eintrag?`,choices:[`Dass Aufgaben dauerhaft auf der Festplatte liegen`,`Dass Threads parallel arbeiten`,`Dass die Momentaufnahme unabhängig von späteren Listenänderungen bleibt`],answer:2,feedback:`Die Momentaufnahme hält den früheren Listenstand fest. Dauerhafte Speicherung und Nebenläufigkeit gehören nicht zu diesem Projekt.`}]}],R=`Das vollständige Beispiel gehört in src/main.rs eines lokalen Cargo-Projekts. Starte es mit cargo run; Rust und Cargo müssen installiert sein. fn main ist das Startgerüst. Compiler-Warnungen zeigen dir im Starter meist nur, welcher Schritt noch fehlt. Die Übung wird hier nicht automatisch im Browser ausgeführt.`,Fe=[{id:`foundations`,title:`Schritt für Schritt anfangen`,level:`Einstieg`,icon:`🌱`,description:`Mit kleinen Ausgaben, Werten und Entscheidungen bis zu deinen ersten eigenen Funktionen.`,lessons:[{id:`variable-ausgeben`,title:`Ein Name, eine Ausgabe`,minutes:8,body:`Ein Programm besteht aus Anweisungen, die der Computer ausführt. Hier speichert let einen Wert unter einem Namen. Die Variable name steht anschließend für den Text Ada. Anführungszeichen kennzeichnen Text; das Semikolon beendet die Anweisung. Die Zeile mit println! ist ein fertiges Ausgabe-Makro: Sie gibt den gespeicherten Text aus. Die geschweiften Klammern innerhalb der Anführungszeichen sind ein Platzhalter. Du ersetzt zunächst nur den Text und beobachtest, wie sich die Ausgabe verändert.`,why:`Benannte Werte machen Informationen wiederverwendbar, statt denselben Text überall neu einzutragen.`,code:`fn main() {
    let name = "Ada";
    println!("{}", name);
}`,codeNote:`fn main ist das vorgegebene Startgerüst jedes Programms und noch kein eigenes Funktions-Lernziel. println! ist ein fertiges Ausgabe-Makro: Das Ausrufezeichen kennzeichnet ein Makro, die Klammern enthalten den auszugebenden Text. Das vollständige Beispiel kommt in src/main.rs eines lokalen Cargo-Projekts und läuft mit cargo run bei installiertem Rust samt Cargo. Hier erfolgt keine automatische Browser-Ausführung.`,task:`Lies den Starter und sage vorher, welche Zeile entsteht. Erkläre, woher der Text kommt. Ändere anschließend nur den Text in name und beobachte, welche Ausgabe sich verändert.`,starter:`fn main() {
    let name = "Ada";
    println!("{}", name);
}`,solution:`fn main() {
    let name = "Ada";
    println!("{}", name); // Erwartete Ausgabe: Ada
}`,explanation:`let name = "Ada" bindet den Namen an den Text Ada. Der Platzhalter {} in println! wird durch genau diesen gespeicherten Wert ersetzt. Es entsteht also die Zeile Ada; es wird kein neuer Text erfunden, sondern ein Wert gelesen. Würdest du den Namen im Starter ändern, änderte sich nur diese eine Ausgabezeile.`,question:`Wofür steht name nach der ersten Anweisung im Beispiel?`,choices:[`Für den gespeicherten Text Ada`,`Für ein Ausgabe-Makro`,`Für den Platzhalter selbst`],answer:0,feedback:`let name = "Ada" verbindet den Variablennamen name mit dem Text Ada.`},{id:`zahlen-speichern`,title:`Mit Zahlen arbeiten`,minutes:8,body:`Zahlen schreibst du ohne Anführungszeichen. So erkennt Rust einen Zahlenwert statt eines Textes. Ganze Zahlen eignen sich beispielsweise für die Anzahl von Büchern. Zahlen mit Nachkommastellen beschreiben etwa eine Temperatur. Im Programm steht dafür ein Punkt, auch wenn du im Deutschen ein Komma schreiben würdest. Beide Werte lassen sich mit dem bekannten Ausgabe-Makro println! anzeigen. Wir rechnen später damit; jetzt geht es darum, Zahlen als eigene Art von Werten kennenzulernen.`,why:`Mengen und Messwerte müssen als Zahlen vorliegen, damit ein Programm später sinnvoll damit rechnen kann.`,code:`fn main() {
    let buecher = 4;
    let temperatur = 21.5;
    println!("{} Bücher, {} Grad", buecher, temperatur);
}`,codeNote:R,task:`Lies den Starter und benenne die Werte, die die beiden Platzhalter füllen. Woran erkennst du, dass buecher eine ganze Zahl und temperatur eine Zahl mit Nachkommastelle ist?`,starter:`fn main() {
    let buecher = 4;
    let temperatur = 21.5;
    println!("{} Bücher, {} Grad", buecher, temperatur);
}`,solution:`fn main() {
    let buecher = 4;
    let temperatur = 21.5;
    println!("{} Bücher, {} Grad", buecher, temperatur); // Erwartete Ausgabe: 4 Bücher, 21.5 Grad
}`,explanation:`Ohne Anführungszeichen erkennt Rust Zahlenwerte. 4 ist eine ganze Zahl, 21.5 eine Zahl mit Nachkommaanteil (im Deutschen würde man 21,5 schreiben). Die Platzhalter werden in der Reihenfolge ihrer Argumente gefüllt: zuerst buecher, dann temperatur. Es findet hier keine Rechnung statt – beide Werte werden nur gelesen und in Text überführt.`,question:`Wie schreibst du einen Zahlenwert mit Nachkommastelle?`,choices:[`"19,5"`,`19.5`,`"19.5"`],answer:1,feedback:`Ohne Anführungszeichen und mit Punkt entsteht hier der Zahlenwert 19.5.`},{id:`text-speichern`,title:`Text als Wert`,minutes:8,body:`Text besteht aus Zeichen und steht zwischen doppelten Anführungszeichen. Auch Leerzeichen und Umlaute gehören zum Inhalt. Die Anführungszeichen selbst erscheinen nicht in der Ausgabe. Du kannst mehrere Texte unter verschiedenen Namen speichern und getrennt anzeigen. Wähle Namen, die den Inhalt beschreiben, damit du das Programm später noch verstehst. Ein Text wie "12" sieht zwar wie eine Zahl aus, ist aber zunächst Text und kein Zahlenwert für eine Rechnung.`,why:`Begrüßungen, Ortsnamen und Beschriftungen sind typische Informationen, die Programme als Text verarbeiten.`,code:`fn main() {
    let ort = "Köln";
    let gruss = "Guten Morgen";
    println!("{}", gruss);
    println!("{}", ort);
}`,codeNote:R,task:`Verfolge die beiden println!-Zeilen im Starter. In welcher Reihenfolge erscheinen gruss und ort, und warum tauchen die Anführungszeichen nicht in der Ausgabe auf?`,starter:`fn main() {
    let ort = "Köln";
    let gruss = "Guten Morgen";
    println!("{}", gruss);
    println!("{}", ort);
}`,solution:`fn main() {
    let ort = "Köln";
    let gruss = "Guten Morgen";
    // Erste Ausgabezeile: Guten Morgen
    // Zweite Ausgabezeile: Köln
    println!("{}", gruss);
    println!("{}", ort);
}`,explanation:`Jeder println!-Aufruf liest den Wert seines Arguments zum Zeitpunkt des Aufrufs. Zuerst kommt der Gruß, dann der Ort – die Reihenfolge der Zeilen im Quellcode bestimmt die Reihenfolge der Ausgabe. Die Anführungszeichen begrenzen nur den Text im Programm; ausgegeben wird sein Inhalt. Auch "12" wäre hier Text, kein Zahlenwert für eine Rechnung.`,question:`Welcher Ausdruck ist ein Textwert?`,choices:[`12`,`19.5`,`"12"`],answer:2,feedback:`Die doppelten Anführungszeichen machen "12" zu Text.`},{id:`werte-veraendern`,title:`Änderbare Variablen mit mut`,minutes:9,body:`Eine mit let angelegte Variable darf standardmäßig keinen neuen Wert bekommen. Das schützt dich vor versehentlichen Änderungen. Wenn sich ein Wert verändern soll, ergänzt du mut direkt hinter let. Anschließend weist du mit dem Gleichheitszeichen einen neuen Wert zu. Dabei bleibt der Name gleich. Lies das Gleichheitszeichen hier als bekommt den Wert und nicht als mathematischen Vergleich. Die zweite Ausgabe zeigt deshalb den aktuellen Wert und nicht mehr den ursprünglichen.`,why:`Spielstände, Zähler und aktuelle Einstellungen ändern sich während eines Programmlaufs.`,code:`fn main() {
    let mut punkte = 0;
    println!("{}", punkte);
    punkte = 10;
    println!("{}", punkte);
}`,codeNote:R,task:`Lies den Starter und benenne den Wert, den jede der beiden Ausgaben zeigt. Erkläre, warum die zweite Zeile nicht mehr 2 anzeigt.`,starter:`fn main() {
    let mut leben = 2;
    println!("Erste Ausgabe: {}", leben);
    leben = 1;
    println!("Zweite Ausgabe: {}", leben);
}`,solution:`fn main() {
    let mut leben = 2;
    println!("Erste Ausgabe: {}", leben); // 2
    leben = 1;
    println!("Zweite Ausgabe: {}", leben); // 1
}`,explanation:`mut erlaubt die spätere Zuweisung. Vor der Zuweisung trägt leben den Wert 2, danach den Wert 1. println! liest jeweils den aktuellen Wert – deshalb unterscheiden sich die beiden Zeilen. Wäre leben nicht mit mut angelegt, wäre die zweite Zuweisung ein Compilerfehler. Das Gleichheitszeichen weist hier einen Wert zu, es vergleicht nicht.`,question:`Was erlaubt mut?`,choices:[`Einer Variablen später einen neuen Wert zuzuweisen`,`Jede Zahl automatisch in Text umzuwandeln`,`Eine Ausgabe ohne println!`],answer:0,feedback:`mut kennzeichnet eine veränderbare Variable. Die Art des Werts bleibt dabei gleich.`},{id:`einfach-rechnen`,title:`Rechnen mit Werten`,minutes:10,body:`Mit Zahlen kannst du direkt rechnen: Plus addiert, Minus zieht ab, ein Stern multipliziert und ein Schrägstrich dividiert. Variablennamen dürfen dabei anstelle der Zahlen stehen. Klammern legen fest, welcher Teil zuerst berechnet wird. Das Ergebnis kannst du wieder unter einem neuen Namen speichern. Achte bei der Division auf ganze Zahlen: Sie liefern ein ganzzahliges Ergebnis ohne Nachkommastellen. Für unser erstes Beispiel bleiben wir bei einer Multiplikation mit einem anschließenden Rabatt.`,why:`Gesamtpreise und verbleibende Mengen lassen sich aus wenigen Ausgangswerten berechnen.`,code:`fn main() {
    let preis = 8;
    let anzahl = 3;
    let gesamt = preis * anzahl - 2;
    println!("{}", gesamt);
}`,codeNote:R,task:`Verfolge die Rechnung im Starter Schritt für Schritt. Welchen Wert trägt gesamt, und warum wird zuerst multipliziert und erst dann subtrahiert?`,starter:`fn main() {
    let preis = 8;
    let anzahl = 3;
    let gesamt = preis * anzahl - 2;
    println!("{}", gesamt);
}`,solution:`fn main() {
    let preis = 8;
    let anzahl = 3;
    let gesamt = preis * anzahl - 2; // 8 * 3 = 24; 24 - 2 = 22
    println!("{}", gesamt); // Erwartete Ausgabe: 22
}`,explanation:`An die Stelle von preis und anzahl treten 8 und 3. Die Multiplikation hat Vorrang vor der Subtraktion, daher entsteht 24 - 2 = 22. Dieser Wert wird unter gesamt gespeichert und erst beim println! in Text überführt. Klammern könnten die Reihenfolge ändern; ohne sie gilt die übliche Rechenreihenfolge.`,question:`Welchen Wert liefert 7 / 2 bei ganzen Zahlen?`,choices:[`3.5`,`3`,`4`],answer:1,feedback:`Ganzzahlige Division lässt den Nachkommaanteil weg; hier entsteht 3.`},{id:`ausgabe-formatieren`,title:`Texte mit format! verbinden`,minutes:9,body:`Mit format! setzt du aus einem Text und mehreren Werten einen neuen Text zusammen. Die geschweiften Klammern sind Platzhalter. Jeder Platzhalter wird durch das nächste Argument nach dem Text ersetzt; die Reihenfolge ist also wichtig. Das Ausrufezeichen kennzeichnet wie bei println! ein Makro. Der entstehende Text gehört dir: Du kannst ihn unter einem Namen speichern, später ausgeben oder weiterverwenden. So entsteht aus mehreren Variablen eine lesbare Nachricht für Menschen, die du an einer Stelle formulierst.`,why:`Beschriftete Nachrichten machen Ergebnisse verständlich, weil Werte und ihre Bedeutung zusammenstehen.`,code:`fn main() {
    let name = "Ada";
    let punkte = 12;
    let nachricht = format!("{} hat {} Punkte.", name, punkte);
    println!("{}", nachricht);
}`,codeNote:`${R} println! verwendet dieselben Platzhalter wie format!. Der Unterschied: format! liefert den fertigen Text als Wert, println! gibt ihn sofort aus.`,task:`Lies den Starter und erkläre, wie aus name und punkte der Wert in nachricht entsteht. Welchen Text trägt nachricht nach der format!-Zeile?`,starter:`fn main() {
    let name = "Ada";
    let punkte = 12;
    let nachricht = format!("{} hat {} Punkte.", name, punkte);
    println!("{}", nachricht);
}`,solution:`fn main() {
    let name = "Ada";
    let punkte = 12;
    let nachricht = format!("{} hat {} Punkte.", name, punkte); // "Ada hat 12 Punkte."
    println!("{}", nachricht);
}`,explanation:`format! liefert einen fertigen Text als Wert zurück; dieser wird unter nachricht gespeichert. Die Platzhalter werden von links nach rechts mit name und punkte gefüllt, die übrigen Wörter stehen fest im Muster. Anders als println! gibt format! selbst nichts aus – erst die nächste Zeile bringt den gespeicherten Text auf den Bildschirm.`,question:`Welcher Wert ersetzt den zweiten Platzhalter in format!?`,choices:[`Immer die erste Variable im Programm`,`Der Text vor dem ersten Komma`,`Das zweite Argument nach dem Text`],answer:2,feedback:`Die Argumente nach dem Text werden den Platzhaltern von links nach rechts zugeordnet.`},{id:`werte-vergleichen`,title:`Wahr oder falsch`,minutes:10,body:`Manche Fragen haben genau zwei Antworten: wahr oder falsch. Rust verwendet dafür die Werte true und false; diese Wertart heißt bool. Ein Vergleich erzeugt einen solchen Wahrheitswert. Mit >= prüfst du beispielsweise, ob eine Zahl mindestens so groß wie eine andere ist. Für Gleichheit verwendest du zwei Gleichheitszeichen. Das unterscheidet den Vergleich von einer Zuweisung mit nur einem Gleichheitszeichen. Speichere das Ergebnis zunächst in einer Variable und gib es aus.`,why:`Vergleiche bilden die Grundlage für Altersgrenzen, freie Plätze und andere Entscheidungen.`,code:`fn main() {
    let alter = 18;
    let volljaehrig = alter >= 18;
    println!("{}", volljaehrig);
}`,codeNote:R,task:`Verfolge im Starter, wie aus alter ein Wahrheitswert entsteht. Welchen Wert trägt volljaehrig, und warum?`,starter:`fn main() {
    let alter = 18;
    let volljaehrig = alter >= 18;
    println!("{}", volljaehrig);
}`,solution:`fn main() {
    let alter = 18;
    let volljaehrig = alter >= 18; // true
    println!("{}", volljaehrig); // Erwartete Ausgabe: true
}`,explanation:`alter >= 18 ist ein Vergleich, der einen bool-Wert liefert. Bei alter = 18 ist die Bedingung erfüllt, also ist volljaehrig true. Wäre alter 17, wäre der Wert false. Zwei Gleichheitszeichen prüfen Gleichheit, ein einzelnes weist einen Wert zu – dieser Unterschied entscheidet hier über die Art der Anweisung.`,question:`Welches Zeichen prüft Gleichheit?`,choices:[`==`,`=`,`>=`],answer:0,feedback:`== fragt nach Gleichheit; = weist einen Wert zu und >= prüft mindestens so groß.`},{id:`bedingung-if`,title:`Nur manchmal etwas tun`,minutes:9,body:`Mit if führst du Anweisungen nur dann aus, wenn eine Bedingung wahr ist. Hinter if steht ein Wahrheitswert oder ein Vergleich. Die zugehörigen Anweisungen stehen in geschweiften Klammern. Ist die Bedingung false, überspringt das Programm diesen Block und macht danach weiter. Rücke die Zeilen im Block ein, damit die Zugehörigkeit sichtbar bleibt. Probiere einen Wert oberhalb und einen unterhalb der Grenze aus und vergleiche jeweils die Ausgabe.`,why:`Ein Hinweis soll oft nur erscheinen, wenn eine bestimmte Situation tatsächlich eingetreten ist.`,code:`fn main() {
    let temperatur = 30;
    if temperatur >= 28 {
        println!("Wasser mitnehmen");
    }
    println!("Prüfung beendet");
}`,codeNote:R,task:`Lies den Starter und entscheide vorab, welche Ausgabezeilen bei temperatur = 30 erscheinen. Begründe anhand der Bedingung.`,starter:`fn main() {
    let temperatur = 30;
    if temperatur >= 28 {
        println!("Wasser mitnehmen");
    }
    println!("Prüfung beendet");
}`,solution:`fn main() {
    let temperatur = 30;
    if temperatur >= 28 { // wahr → Block läuft
        println!("Wasser mitnehmen");
    }
    println!("Prüfung beendet"); // läuft immer
}`,explanation:`30 >= 28 ist wahr, deshalb läuft der if-Block und "Wasser mitnehmen" erscheint. Die letzte Zeile steht außerhalb des Blocks und wird unabhängig von der Bedingung ausgeführt – bei 30 erscheinen also beide Zeilen. Wäre temperatur 20, fiele nur "Prüfung beendet" an.`,question:`Was passiert bei einer falschen if-Bedingung?`,choices:[`Das ganze Programm endet`,`Der zugehörige Block wird übersprungen`,`Der Block läuft zweimal`],answer:1,feedback:`Nur der if-Block wird übersprungen. Danach läuft das Programm weiter.`},{id:`alternative-else`,title:`Eine Alternative anbieten`,minutes:9,body:`Ein if kann mit else eine Alternative bekommen. Ist die Bedingung wahr, läuft der erste Block. Andernfalls läuft der zweite Block hinter else. Bei dieser einfachen Verzweigung wird genau einer der beiden Blöcke ausgeführt. Eine zusätzliche Bedingung ist hinter else nicht nötig, denn es deckt alle übrigen Fälle ab. Achte besonders auf den Grenzwert eines Vergleichs. Ob du > oder >= verwendest, verändert, welcher Weg genau an dieser Grenze gewählt wird.`,why:`Programme brauchen oft zwei klare Antworten, etwa verfügbar oder ausverkauft.`,code:`fn main() {
    let plaetze = 0;
    if plaetze > 0 {
        println!("Buchung möglich");
    } else {
        println!("Ausgebucht");
    }
}`,codeNote:R,task:`Verfolge die Verzweigung im Starter. Welcher Block läuft bei plaetze = 0, und was ändert sich bei plaetze = 1? Erkläre die Rolle des Grenzwerts.`,starter:`fn main() {
    let plaetze = 0;
    if plaetze > 0 {
        println!("Buchung möglich");
    } else {
        println!("Ausgebucht");
    }
}`,solution:`fn main() {
    let plaetze = 0;
    if plaetze > 0 { // falsch → else läuft
        println!("Buchung möglich");
    } else {
        println!("Ausgebucht"); // Erwartete Ausgabe bei 0
    }
}`,explanation:`Bei plaetze = 0 ist die Bedingung falsch, also läuft der else-Block und "Ausgebucht" erscheint. Bei 1 wäre die Bedingung wahr und "Buchung möglich" die einzige Ausgabe. Genau einer der beiden Blöcke wird ausgeführt. Ob man > oder >= schreibt, entscheidet nur an der Grenze – hier ist 0 eindeutig ausgebucht.`,question:`Wann läuft der else-Block?`,choices:[`Nach jedem if-Block zusätzlich`,`Nur bei einer Zahl größer als null`,`Wenn die if-Bedingung falsch ist`],answer:2,feedback:`else ist die Alternative für den Fall, dass die zugehörige Bedingung false ergibt.`},{id:`bedingungen-verbinden`,title:`Mehrere Regeln verbinden`,minutes:10,body:`Oft hängt eine Entscheidung von mehreren Bedingungen ab. Mit && verlangst du, dass beide Bedingungen wahr sind. Mit || reicht mindestens eine wahre Bedingung. Ein Ausrufezeichen vor einem Wahrheitswert kehrt ihn um: Aus true wird false und umgekehrt. Verwende sprechende Namen für die einzelnen Regeln, bevor du sie verbindest. Das macht eine Entscheidung leichter lesbar. Klammern helfen zusätzlich, wenn mehrere Verknüpfungen zusammenkommen; für den Anfang genügt eine einzige Verbindung.`,why:`Zugang, Rabatte und Warnungen hängen häufig von mehr als einer Voraussetzung ab.`,code:`fn main() {
    let hat_ticket = true;
    let ist_offen = true;
    if hat_ticket && ist_offen {
        println!("Willkommen");
    }
}`,codeNote:R,task:`Bewerte die Bedingung im Starter für hat_ticket = true, ist_offen = true und anschließend für false/true. Wann erscheint "Willkommen"?`,starter:`fn main() {
    let hat_ticket = true;
    let ist_offen = true;
    if hat_ticket && ist_offen {
        println!("Willkommen");
    }
}`,solution:`fn main() {
    let hat_ticket = true;
    let ist_offen = true;
    if hat_ticket && ist_offen { // wahr && wahr = wahr
        println!("Willkommen");
    }
}`,explanation:`&& verlangt, dass beide Seiten wahr sind. Mit true/true ist die Bedingung erfüllt und "Willkommen" erscheint. Sobald eine Seite false ist, wird der Block übersprungen; || würde dagegen schon bei einer wahren Seite genügen. Solche Verknüpfungen liest man am besten, indem man jede Teilbedingung einzeln bewertet.`,question:`Wann ist a && b wahr?`,choices:[`Wenn a und b beide wahr sind`,`Wenn nur a wahr ist`,`Wenn beide falsch sind`],answer:0,feedback:`&& bedeutet und: Beide Voraussetzungen müssen erfüllt sein.`},{id:`arrays-kennenlernen`,title:`Mehrere Werte zusammenhalten`,minutes:10,body:`Ein Array speichert mehrere Werte gleicher Art in einer festen Reihenfolge. Du schreibst die Werte in eckige Klammern und trennst sie durch Kommas. Mit einem Index greifst du auf einen einzelnen Eintrag zu. Wichtig: Der erste Eintrag hat den Index null, der zweite den Index eins. Die Länge eines Arrays steht fest. Greife nur auf vorhandene Positionen zu; ein Zugriff außerhalb des Arrays ist ein Fehler und kann das Programm abbrechen.`,why:`Feste kleine Sammlungen wie Wochentage oder drei Messwerte lassen sich übersichtlich gemeinsam speichern.`,code:`fn main() {
    let werte = [12, 15, 18];
    println!("Erster Wert: {}", werte[0]);
    println!("Anzahl: {}", werte.len());
}`,codeNote:`${R} .len() ist eine fertige Abfrage für die Anzahl der Elemente.`,task:`Zähle im Starter nach, welche Werte die beiden Ausgaben zeigen. Warum ist werte[0] der erste Eintrag und werte.len() gleich 3?`,starter:`fn main() {
    let werte = [12, 15, 18];
    println!("Erster Wert: {}", werte[0]);
    println!("Anzahl: {}", werte.len());
}`,solution:`fn main() {
    let werte = [12, 15, 18];
    println!("Erster Wert: {}", werte[0]); // 12, nicht 15
    println!("Anzahl: {}", werte.len()); // 3
}`,explanation:`Die Zählung beginnt bei 0, daher steht bei werte[0] der Wert 12. .len() liefert die feste Länge des Arrays, hier 3. Gültig sind die Indizes 0, 1 und 2; werte[3] läge außerhalb und wäre ein Fehler. Die Länge ändert sich nicht – im Gegensatz zu einem Vec, der wachsen kann.`,question:`Welcher Index bezeichnet das erste Element?`,choices:[`1`,`0`,`Die Länge des Arrays`],answer:1,feedback:`Arrays beginnen bei Index 0. Bei drei Einträgen sind 0, 1 und 2 gültig.`},{id:`for-wiederholen`,title:`Alle Einträge durchgehen`,minutes:10,body:`Eine for-Schleife führt denselben Block für mehrere Werte nacheinander aus. Hinter for steht ein frei gewählter Name für den aktuellen Wert, hinter in die Sammlung. Bei jedem Durchlauf erhält dieser Name den nächsten Eintrag. So musst du die Ausgabe nicht für jeden Index einzeln schreiben. Für Zahlenfolgen gibt es außerdem Bereiche: 1..4 liefert eins, zwei und drei, aber nicht vier. Beginne mit einem kleinen Array und verfolge die Durchläufe von Hand.`,why:`Listen können mit einer einzigen Anweisung vollständig verarbeitet werden, statt Code zu vervielfachen.`,code:`fn main() {
    let namen = ["Ada", "Mira", "Sam"];
    for name in namen {
        println!("Hallo {}", name);
    }
}`,codeNote:R,task:`Verfolge die Schleife im Starter und nenne die drei Ausgabezeilen in ihrer Reihenfolge. Welche Werte nimmt name in den einzelnen Durchläufen an?`,starter:`fn main() {
    let namen = ["Ada", "Mira", "Sam"];
    for name in namen {
        println!("Hallo {}", name);
    }
}`,solution:`fn main() {
    let namen = ["Ada", "Mira", "Sam"];
    for name in namen { // Ada, dann Mira, dann Sam
        println!("Hallo {}", name);
    }
}`,explanation:`Bei jedem Durchlauf erhält name den nächsten Eintrag des Arrays: zuerst Ada, dann Mira, dann Sam. Es gibt genau drei Durchläufe, weil das Array drei Elemente hat. Eine Bereichsschleife wie 1..4 würde dagegen 1, 2 und 3 liefern – die obere Grenze ist ausgeschlossen.`,question:`Welche Zahlen liefert 2..5?`,choices:[`2, 3, 4, 5`,`3, 4, 5`,`2, 3, 4`],answer:2,feedback:`Der Start gehört dazu, die obere Grenze nicht: 2, 3 und 4.`},{id:`eigene-funktion`,title:`Eine eigene Funktion`,minutes:12,body:`Bisher war fn main nur dein vorgegebenes Startgerüst. Jetzt definierst du erstmals selbst eine weitere Funktion. Eine Funktion bündelt Anweisungen unter einem Namen. Ihre Definition beginnt mit fn, gefolgt vom Namen, runden Klammern und dem Block. Ausgeführt wird sie erst durch einen Aufruf mit ihrem Namen und runden Klammern. main bleibt der Einstieg des Programms und kann deine Funktion mehrfach aufrufen. Dadurch erhält eine wiederkehrende Aufgabe einen klaren, verständlichen Namen.`,why:`Wiederkehrende Schritte lassen sich einmal formulieren und an mehreren Stellen zuverlässig verwenden.`,code:`fn begruessen() {
    println!("Willkommen");
}

fn main() {
    begruessen();
    begruessen();
}`,codeNote:`${R} Die eigene Funktion steht außerhalb von main in derselben Datei.`,task:`Lies den Starter und zähle, wie oft der Block in begruessen ausgeführt wird. Erkläre, was geschehen würde, wenn der Aufruf in main fehlte.`,starter:`fn begruessen() {
    println!("Willkommen");
}

fn main() {
    begruessen();
    begruessen();
}`,solution:`fn begruessen() {
    println!("Willkommen");
}

fn main() {
    begruessen(); // erster Durchlauf
    begruessen(); // zweiter Durchlauf → "Willkommen" erscheint zweimal
}`,explanation:`Die Definition legt fest, was die Funktion tut, führt es aber nicht selbst aus. Erst die beiden Aufrufe in main lassen den Block zweimal laufen. Fehlte ein Aufruf, erschiene "Willkommen" nur einmal; ohne jeden Aufruf gar nicht. main bleibt der Einstieg, auch wenn die Funktion darüber steht.`,question:`Was bewirkt, dass die selbst definierte Funktion begruessen ausgeführt wird?`,choices:[`Der Aufruf begruessen()`,`Allein ihre Definition`,`Der Dateiname`],answer:0,feedback:`Eine Funktion wird durch ihren Aufruf ausgeführt; die Definition allein startet sie nicht. Im Starter steht der Aufruf zweimal.`},{id:`parameter-rueckgabe`,title:`Werte hinein und heraus`,minutes:14,body:`Eine Funktion kann Werte entgegennehmen und ein Ergebnis zurückgeben. Die Eingaben heißen Parameter und stehen in den runden Klammern. Rust verlangt hier eine Typangabe: i32 bezeichnet eine vorzeichenbehaftete ganze Zahl. Hinter einem Pfeil steht der Typ des Ergebnisses. Der letzte Ausdruck im Funktionsblock wird ohne Semikolon als Ergebnis zurückgegeben. Beim Aufruf setzt du konkrete Werte ein. So bleibt die Rechnung dieselbe, während du sie mit unterschiedlichen Eingaben verwenden kannst.`,why:`Eine Berechnung lässt sich unabhängig von konkreten Ausgangswerten benennen und wiederverwenden.`,code:`fn doppelt(zahl: i32) -> i32 {
    zahl * 2
}

fn main() {
    let ergebnis = doppelt(4);
    println!("{}", ergebnis);
}`,codeNote:`${R} i32 ist hier der Zahlentyp für Parameter und Rückgabe.`,task:`Verfolge die Werte im Starter: Welchen Wert erhält ergebnis, und warum wird genau dieser ausgegeben? Erkläre das fehlende Semikolon.`,starter:`fn doppelt(zahl: i32) -> i32 {
    zahl * 2
}

fn main() {
    let ergebnis = doppelt(4);
    println!("{}", ergebnis);
}`,solution:`fn doppelt(zahl: i32) -> i32 {
    zahl * 2
}

fn main() {
    let ergebnis = doppelt(4); // zahl = 4 → 8
    println!("{}", ergebnis); // Erwartete Ausgabe: 8
}`,explanation:`Beim Aufruf doppelt(4) wird der Parameter zahl mit 4 belegt. Der letzte Ausdruck zahl * 2 ergibt 8 und wird ohne Semikolon als Ergebnis zurückgegeben; ergebnis speichert diese 8. Mit Semikolon wäre der Block eine Anweisung ohne Rückgabewert und passte nicht zur Angabe -> i32.`,question:`Welche Zeile gibt in doppelt den letzten Ausdruck zurück?`,choices:[`zahl * 2;`,`zahl * 2`,`println!("{}", zahl * 2);`],answer:1,feedback:`Ohne Semikolon liefert zahl * 2 den Wert des Funktionsblocks.`}]},{id:`core`,title:`Rust-Werte verstehen`,level:`Aufbau`,icon:`🧩`,description:`Texte besitzen und ausleihen, Sammlungen nutzen und fehlende oder fehlerhafte Ergebnisse behandeln.`,lessons:[{id:`string-und-textsicht`,title:`String und &str`,minutes:14,body:`Die bisherigen Texte in Anführungszeichen lassen sich als &str verwenden: eine geliehene Sicht auf Text. Ein String besitzt dagegen seinen Textspeicher und kann wachsen. String::from erzeugt einen solchen Wert aus einem Text. Mit push_str hängst du weiteren Text an; dafür muss die Variable veränderbar sein. Beide Formen lassen sich ausgeben. Du musst noch nicht alle Speicherregeln kennen: Unterscheide zunächst zwischen einem eigenen, erweiterbaren Text und einer Sicht auf vorhandenen Text.`,why:`Zusammengesetzte Nachrichten brauchen häufig einen String, während Funktionen Text oft nur lesen müssen.`,code:`fn main() {
    let gruss: &str = "Hallo";
    let mut nachricht = String::from(gruss);
    nachricht.push_str(", Ada");
    println!("{}", nachricht);
}`,codeNote:`${R} String und seine Methoden kommen aus der Standardbibliothek; kein Zusatzpaket ist nötig.`,task:`Lies den Starter und unterscheide die drei Werte: Was ist gruss, was entsteht durch String::from, und welchen Inhalt hat nachricht nach push_str? Warum ist mut nötig?`,starter:`fn main() {
    let gruss: &str = "Hallo";
    let mut nachricht = String::from(gruss);
    nachricht.push_str(", Ada");
    println!("{}", nachricht);
}`,solution:`fn main() {
    let gruss: &str = "Hallo"; // geliehene Sicht
    let mut nachricht = String::from(gruss); // eigener String
    nachricht.push_str(", Ada"); // nachricht = "Hallo, Ada"
    println!("{}", nachricht);
}`,explanation:`gruss ist eine geliehene Sicht auf den festen Text "Hallo". String::from(gruss) erzeugt davon einen eigenen, erweiterbaren String. push_str verändert genau diesen String und hängt ", Ada" an – deshalb muss nachricht mit mut angelegt sein. Der &str bleibt unverändert; er zeigt nur auf den ursprünglichen Text.`,question:`Welche Textform besitzt einen erweiterbaren Textspeicher?`,choices:[`bool`,`&str`,`String`],answer:2,feedback:`String besitzt seinen Text. &str ist eine geliehene Sicht auf Text.`},{id:`ownership-weitergeben`,title:`Ein Wert, ein Besitzer`,minutes:15,body:`Rust ordnet einem String einen Besitzer zu. Wenn du ihn einer anderen Variable zuweist, wandert der Besitz normalerweise dorthin. Das nennt man einen Move. Der alte Name darf danach nicht mehr auf den verschobenen String zugreifen. Sobald der neue Besitzer seinen Gültigkeitsbereich verlässt, wird der Speicher automatisch freigegeben. Du brauchst also keine eigene Aufräumanweisung. Einfache Zahlen verhalten sich anders: Sie werden bei solchen Zuweisungen kopiert. Betrachte zunächst bewusst nur den String.`,why:`Klare Besitzverhältnisse verhindern, dass mehrere Programmteile denselben Speicher versehentlich freigeben oder ungültig verwenden.`,code:`fn main() {
    let original = String::from("Notiz");
    let archiv = original;
    println!("{}", archiv);
}`,codeNote:`${R} Ein Zugriff auf original nach dem Move wäre ein Compilerfehler und ist deshalb nicht Teil des ausführbaren Beispiels.`,task:`Verfolge den Besitz im Starter. Wer besitzt den String vor und nach der Zuweisung, und warum ist die Ausgabe über archiv gültig? Was wäre, wenn du stattdessen original ausgeben würdest?`,starter:`fn main() {
    let original = String::from("Notiz");
    let archiv = original;
    println!("{}", archiv);
}`,solution:`fn main() {
    let original = String::from("Notiz");
    let archiv = original; // Move: archiv wird Besitzer
    println!("{}", archiv); // "Notiz"; original ist nicht mehr gültig
}`,explanation:`let archiv = original verschiebt den Besitz des Strings. Danach ist archiv der einzige gültige Name für diesen Speicher. Eine Ausgabe über original wäre ein Compilerfehler, weil Rust denselben Wert nicht zweimal besitzen lässt. Bei einfachen Zahlen würde kopiert; bei einem String nicht automatisch. Am Ende von main gibt archiv den Speicher frei, ohne dass du etwas schreibst.`,question:`Was geschieht bei let archiv = original mit einem String?`,choices:[`Der Besitz wird nach archiv verschoben`,`Beide Namen besitzen automatisch unabhängige Kopien`,`Der Text wird sofort gelöscht`],answer:0,feedback:`Die Zuweisung bewegt den String; eine unabhängige Kopie entsteht nicht automatisch.`},{id:`ownership-funktion-kopie`,title:`Besitz beim Funktionsaufruf`,minutes:15,body:`Auch eine Funktion kann den Besitz eines Strings übernehmen. Das passiert, wenn ihr Parameter den Typ String hat und du einen vorhandenen String übergibst. Die Funktion darf den Wert bearbeiten und anschließend zurückgeben. Der Aufrufer kann dieses Ergebnis unter einem Namen speichern. Manchmal brauchst du stattdessen zwei unabhängige Texte. Dann erstellt clone ausdrücklich eine Kopie. Kopieren kostet zusätzlichen Speicher und Arbeit; verwende es bewusst und nicht als automatische Antwort auf jede Fehlermeldung.`,why:`Du kannst erkennen, ob eine Funktion einen Wert verbraucht oder dir einen bearbeiteten Wert zurückgibt.`,code:`fn markieren(mut text: String) -> String {
    text.push_str("!");
    text
}

fn main() {
    let text = String::from("Hallo");
    let fertig = markieren(text);
    println!("{}", fertig);
}`,codeNote:`${R} mut am Parameter erlaubt der Funktion, ihren übernommenen String zu verändern.`,task:`Lies den Starter und verfolge den Weg des Strings: Wer besitzt text vor dem Aufruf, wer in der Funktion, und was speichert fertig? Erkläre, wann clone statt eines Moves nötig wäre.`,starter:`fn markieren(mut text: String) -> String {
    text.push_str("!");
    text
}

fn main() {
    let text = String::from("Hallo");
    let fertig = markieren(text);
    println!("{}", fertig);
}`,solution:`fn markieren(mut text: String) -> String {
    text.push_str("!"); // verändert den übernommenen String
    text // gibt ihn zurück
}

fn main() {
    let text = String::from("Hallo");
    let fertig = markieren(text); // Besitz wandert in die Funktion
    println!("{}", fertig); // "Hallo!"
}`,explanation:`Der Parameter vom Typ String übernimmt den Besitz; text in main danach weiter zu verwenden wäre ein Fehler. mut am Parameter erlaubt push_str. Die letzte Zeile text ohne Semikolon gibt den veränderten String zurück, den fertig speichert. Brauchst du auch den Originaltext weiter, ist original.clone() die ausdrückliche Kopie – dann besitzen beide Namen unabhängige Strings.`,question:`Wann ist clone hier sinnvoll?`,choices:[`Bei jedem Funktionsaufruf ohne Ausnahme`,`Wenn Original und bearbeitete Kopie beide gebraucht werden`,`Damit ein String zu einer Zahl wird`],answer:1,feedback:`Eine Kopie ist passend, wenn wirklich zwei unabhängige Werte benötigt werden.`},{id:`text-ausleihen`,title:`Lesen ohne Besitzwechsel`,minutes:15,body:`Wenn eine Funktion einen Text nur lesen soll, muss sie ihn nicht besitzen. Sie kann eine Referenz ausleihen. Ein Parameter vom Typ &str nimmt eine geliehene Textsicht entgegen. Mit & vor einem String leihst du dessen Text für den Aufruf aus. Danach bleibt der ursprüngliche String weiterhin benutzbar. Solche unveränderlichen Ausleihen dürfen gleichzeitig existieren, solange der Text dabei nicht verändert wird. Rust prüft diese Regeln beim Übersetzen, bevor dein Programm überhaupt startet.`,why:`Lesende Funktionen können vorhandene Texte verwenden, ohne unnötige Kopien oder Besitzwechsel zu verursachen.`,code:`fn anzeigen(text: &str) {
    println!("{}", text);
}

fn main() {
    let titel = String::from("Rust lernen");
    anzeigen(&titel);
    println!("Weiterhin da: {}", titel);
}`,codeNote:`${R} Rust wandelt &String beim Aufruf passend in eine &str-Textsicht um.`,task:`Lies den Starter und erkläre, warum titel nach dem Aufruf von anzeigen noch ausgegeben werden darf. Was bedeutet der Parameter &str und was &titel am Aufruf?`,starter:`fn anzeigen(text: &str) {
    println!("{}", text);
}

fn main() {
    let titel = String::from("Rust lernen");
    anzeigen(&titel);
    println!("Weiterhin da: {}", titel);
}`,solution:`fn anzeigen(text: &str) {
    println!("{}", text); // nur lesen
}

fn main() {
    let titel = String::from("Rust lernen");
    anzeigen(&titel); // Ausleihe, kein Besitzwechsel
    println!("Weiterhin da: {}", titel); // titel bleibt gültig
}`,explanation:`text: &str ist eine geliehene Textsicht; die Funktion übernimmt keinen Besitz. Mit &titel wird der String nur für die Dauer des Aufrufs ausgeliehen. Danach gehört er weiterhin titel, deshalb ist die zweite Ausgabe gültig. Rust prüft diese Regeln beim Übersetzen – eine gleichzeitige verändernde Ausleihe desselben Werts wäre nicht erlaubt.`,question:`Was bedeutet der Parameter text: &str hier?`,choices:[`Die Funktion löscht den Text`,`Die Funktion erhält immer eine neue Kopie`,`Die Funktion leiht eine Textsicht zum Lesen`],answer:2,feedback:`&str ermöglicht hier lesenden Zugriff ohne Übertragung des String-Besitzes.`},{id:`veraenderbar-ausleihen`,title:`Geliehene Werte verändern`,minutes:16,body:`Eine Funktion kann einen vorhandenen Wert auch verändern, ohne ihn zu übernehmen. Dafür erhält sie eine veränderbare Referenz, hier &mut String. Beim Aufruf schreibst du ebenfalls &mut; die ursprüngliche Variable muss mit mut angelegt sein. Während diese veränderbare Ausleihe aktiv genutzt wird, darf keine konkurrierende Ausleihe desselben Werts genutzt werden. Das verhindert widersprüchliche Zugriffe. Nach dem Aufruf kannst du den String wieder selbst verwenden und siehst die Änderung direkt am ursprünglichen Wert.`,why:`Hilfsfunktionen können vorhandene Daten gezielt bearbeiten, ohne neue Werte hin und her zu kopieren.`,code:`fn betonen(text: &mut String) {
    text.push_str("!");
}

fn main() {
    let mut gruss = String::from("Hallo");
    betonen(&mut gruss);
    println!("{}", gruss);
}`,codeNote:R,task:`Verfolge im Starter, welche Ausleihe den String verändert. Warum sind sowohl mut bei gruss als auch &mut beim Aufruf nötig, und was steht danach in gruss?`,starter:`fn betonen(text: &mut String) {
    text.push_str("!");
}

fn main() {
    let mut gruss = String::from("Hallo");
    betonen(&mut gruss);
    println!("{}", gruss);
}`,solution:`fn betonen(text: &mut String) {
    text.push_str("!"); // verändert den geliehenen String
}

fn main() {
    let mut gruss = String::from("Hallo");
    betonen(&mut gruss); // exklusive, veränderbare Ausleihe
    println!("{}", gruss); // "Hallo!"
}`,explanation:`&mut String ist eine veränderbare Ausleihe; gruss muss dafür mit mut angelegt sein. Während die Ausleihe aktiv ist, darf keine zweite Ausleihe desselben Werts genutzt werden – das verhindert widersprüchliche Zugriffe. push_str verändert den ursprünglichen String direkt, ohne einen neuen Wert zurückzugeben. Nach dem Aufruf steht in gruss "Hallo!".`,question:`Welche Übergabe erlaubt der Funktion, den ursprünglichen String zu verändern?`,choices:[`&mut gruss`,`&gruss`,`gruss.clone()`],answer:0,feedback:`&mut gruss leiht den vorhandenen String exklusiv zum Verändern aus.`},{id:`vec-wachsen-lassen`,title:`Wachsende Listen mit Vec`,minutes:14,body:`Ein Array hat eine feste Länge; ein Vec kann dagegen wachsen. Mit vec! erzeugst du bequem eine Liste aus Startwerten. push fügt einen Eintrag am Ende hinzu, wenn die Variable veränderbar ist. Alle Elemente haben denselben Typ. Eine Schleife über &liste leiht die Sammlung aus, statt sie zu verbrauchen. So kannst du danach weiterhin ihre Länge abfragen oder weitere Einträge ergänzen. Beginne mit einer kurzen Einkaufsliste und erweitere sie um einen Eintrag.`,why:`Einkaufslisten und gesammelte Messwerte haben meist keine vorher feststehende Anzahl von Einträgen.`,code:`fn main() {
    let mut liste = vec!["Brot", "Milch"];
    liste.push("Äpfel");
    for eintrag in &liste {
        println!("{}", eintrag);
    }
    println!("Anzahl: {}", liste.len());
}`,codeNote:`${R} vec! ist eine fertige Erzeugungshilfe aus der Standardbibliothek.`,task:`Zähle im Starter die Ausgaben und erkläre, warum am Ende "Anzahl: 3" steht. Was bewirkt &liste in der Schleife im Vergleich zu liste?`,starter:`fn main() {
    let mut liste = vec!["Brot", "Milch"];
    liste.push("Äpfel");
    for eintrag in &liste {
        println!("{}", eintrag);
    }
    println!("Anzahl: {}", liste.len());
}`,solution:`fn main() {
    let mut liste = vec!["Brot", "Milch"];
    liste.push("Äpfel"); // liste wächst auf drei Einträge
    for eintrag in &liste { // nur ausgeliehen
        println!("{}", eintrag); // Brot / Milch / Äpfel
    }
    println!("Anzahl: {}", liste.len()); // 3
}`,explanation:`vec! startet mit zwei Einträgen, push ergänzt Äpfel – der Vec wächst also auf drei. Die Schleife über &liste leiht die Sammlung nur aus; eine Schleife über liste würde sie verbrauchen. Deshalb ist liste.len() danach noch aufrufbar und liefert 3. Alle Elemente haben denselben Typ, hier &str.`,question:`Was unterscheidet Vec hier von einem Array?`,choices:[`Vec darf nur Texte enthalten`,`Vec kann seine Länge verändern`,`Vec beginnt beim Index 1`],answer:1,feedback:`Ein Vec kann durch push wachsen; die Länge eines Arrays ist fest.`},{id:`option-fehlende-werte`,title:`Ein Wert kann fehlen`,minutes:16,body:`Nicht jede Suche findet einen Wert. Rust beschreibt das ausdrücklich mit Option: Some enthält einen vorhandenen Wert, None bedeutet kein Wert. Die Methode get einer Liste liefert eine solche Option, statt bei einem ungültigen Index direkt abzubrechen. Mit match unterscheidest du die beiden Fälle. Jeder Zweig beschreibt, was für sein Muster passieren soll. Im Some-Zweig bekommt der gefundene Wert einen Namen. Dadurch musst du auch den fehlenden Fall bewusst behandeln.`,why:`Leere Listen und fehlende Suchergebnisse werden zu erwartbaren Situationen statt überraschenden Programmabbrüchen.`,code:`fn main() {
    let namen = vec!["Ada"];
    match namen.get(1) {
        Some(name) => println!("Gefunden: {}", name),
        None => println!("Kein Eintrag"),
    }
}`,codeNote:`${R} => trennt bei match das Muster von der zugehörigen Aktion.`,task:`Lies den Starter und entscheide, welcher match-Zweig läuft. Welchen Wert liefert namen.get(1), und warum ist der None-Zweig hier wichtig?`,starter:`fn main() {
    let namen = vec!["Ada"];
    match namen.get(1) {
        Some(name) => println!("Gefunden: {}", name),
        None => println!("Kein Eintrag"),
    }
}`,solution:`fn main() {
    let namen = vec!["Ada"];
    match namen.get(1) { // None: es gibt nur Index 0
        Some(name) => println!("Gefunden: {}", name),
        None => println!("Kein Eintrag"), // Erwartete Ausgabe
    }
}`,explanation:`Die Liste hat genau einen Eintrag an Index 0. get(1) findet nichts und liefert None – das Programm bricht nicht ab. match zwingt dich, beide Fälle zu behandeln: Some(name) für einen vorhandenen Wert, None für das Fehlen. Mit get(0) bekäme name den Wert Ada und der erste Zweig liefe.`,question:`Wofür steht None?`,choices:[`Für eine leere Zeichenkette als vorhandenen Wert`,`Für die Zahl null`,`Für das Fehlen eines Werts`],answer:2,feedback:`None enthält keinen Wert; ein vorhandener leerer Text wäre dagegen Some("").`},{id:`result-fehler-behandeln`,title:`Erfolg oder Fehler`,minutes:16,body:`Manche Operationen können scheitern und liefern dafür einen Grund. Result unterscheidet Ok für Erfolg und Err für einen Fehler. Beim Umwandeln von Text in eine Zahl kann beispielsweise ein Buchstabe stören. Die Schreibweise parse::<i32>() legt fest, welche Zahlenart entstehen soll. Mit match behandelst du Erfolg und Fehler getrennt. Anders als bei Option interessiert hier nicht nur, ob ein Wert fehlt, sondern auch, dass eine Operation fehlgeschlagen ist und warum.`,why:`Ungültige Eingaben lassen sich verständlich melden, statt ein Programm mit unwrap abbrechen zu lassen.`,code:`fn main() {
    let eingabe = "12";
    match eingabe.parse::<i32>() {
        Ok(zahl) => println!("Doppelt: {}", zahl * 2),
        Err(fehler) => println!("Keine gültige Zahl: {}", fehler),
    }
}`,codeNote:`${R} Die Typauswahl zwischen ::< und > wird hier nur für die fertige parse-Methode verwendet.`,task:`Verfolge im Starter, welchen Wert parse::<i32>() liefert und welcher Zweig läuft. Worin unterscheidet sich Result hier von Option?`,starter:`fn main() {
    let eingabe = "12";
    match eingabe.parse::<i32>() {
        Ok(zahl) => println!("Doppelt: {}", zahl * 2),
        Err(fehler) => println!("Keine gültige Zahl: {}", fehler),
    }
}`,solution:`fn main() {
    let eingabe = "12";
    match eingabe.parse::<i32>() { // Ok(12)
        Ok(zahl) => println!("Doppelt: {}", zahl * 2), // 24
        Err(fehler) => println!("Keine gültige Zahl: {}", fehler),
    }
}`,explanation:`Bei "12" liefert parse::<i32>() ein Ok mit dem Wert 12; der Ok-Zweig rechnet 12 * 2 und zeigt 24. Bei "zwölf" wäre der Wert ein Err mit einem ParseIntError, den der zweite Zweig ausgeben könnte. Anders als Option trägt Result im Fehlerfall eine Ursache – deshalb eignet es sich für Operationen, die scheitern können.`,question:`Welche Varianten gehören zu Result?`,choices:[`Ok und Err`,`Some und None`,`true und false`],answer:0,feedback:`Result beschreibt mit Ok einen Erfolg und mit Err einen Fehler.`}]},{id:`runtime`,title:`Programme zusammensetzen`,level:`Praxis`,icon:`⚙️`,description:`Eigene Datenmodelle, Module, Tests und kontrollierte Ein- und Ausgabe mit der Standardbibliothek.`,lessons:[{id:`struct-daten-gruppieren`,title:`Zusammengehörige Daten`,minutes:16,body:`Ein struct beschreibt einen eigenen Datentyp mit benannten Feldern. Statt einen Titel und eine Minutenanzahl lose nebeneinander zu verwalten, fasst du sie als Aufgabe zusammen. In der Definition stehen die Feldnamen und ihre Typen. Beim Erzeugen eines konkreten Werts gibst du die Feldwerte an. Mit einem Punkt greifst du anschließend auf ein Feld zu. Der Typname beginnt üblicherweise groß. Ein solches Modell macht sichtbar, welche Informationen gemeinsam zu einem Gegenstand gehören.`,why:`Benannte Felder verhindern Verwechslungen und halten Informationen eines fachlichen Gegenstands zusammen.`,code:`struct Aufgabe {
    titel: String,
    minuten: u32,
}

fn main() {
    let aufgabe = Aufgabe {
        titel: String::from("Lesen"),
        minuten: 15,
    };
    println!("{}: {} Minuten", aufgabe.titel, aufgabe.minuten);
}`,codeNote:`${R} u32 ist eine ganze Zahl ohne negatives Vorzeichen.`,task:`Lies den Starter und benenne die Felder des struct samt ihren Typen. Welche Werte trägt aufgabe, und wie greifst du an das Minutenfeld zu?`,starter:`struct Aufgabe {
    titel: String,
    minuten: u32,
}

fn main() {
    let aufgabe = Aufgabe {
        titel: String::from("Lesen"),
        minuten: 15,
    };
    println!("{}: {} Minuten", aufgabe.titel, aufgabe.minuten);
}`,solution:`struct Aufgabe {
    titel: String,
    minuten: u32,
}

fn main() {
    let aufgabe = Aufgabe {
        titel: String::from("Lesen"),
        minuten: 15,
    };
    println!("{}: {} Minuten", aufgabe.titel, aufgabe.minuten); // Lesen: 15 Minuten
}`,explanation:`Der struct beschreibt den Typ Aufgabe mit den Feldern titel: String und minuten: u32. Der konkrete Wert aufgabe enthält "Lesen" und 15. Mit aufgabe.titel und aufgabe.minuten liest du die Felder; der Punkt verbindet den Wert mit dem Feldnamen. Ein falscher Feldname wäre ein Compilerfehler – genau das macht das Modell robust.`,question:`Wie liest du das Feld minuten einer Variable aufgabe?`,choices:[`aufgabe[ minuten ]`,`aufgabe.minuten`,`minuten::aufgabe`],answer:1,feedback:`Der Punkt verbindet den konkreten Wert mit seinem Feldnamen.`},{id:`enum-zustaende`,title:`Eindeutige Zustände`,minutes:16,body:`Ein enum beschreibt mehrere mögliche Varianten eines Werts. Eine Aufgabe kann beispielsweise offen oder erledigt sein. Anders als beliebiger Text erlaubt dieser Typ nur die ausdrücklich definierten Varianten. Mit match behandelst du jede Möglichkeit. Wenn du später eine weitere Variante ergänzt, zeigt der Compiler unvollständige Fallunterscheidungen an. Option und Result aus den vorherigen Lektionen folgen demselben Grundgedanken. Für den Einstieg definierst du jetzt einen eigenen Zustand mit genau zwei einfachen Varianten.`,why:`Ein begrenzter Satz gültiger Zustände verhindert Tippfehler und unklare Kombinationen mehrerer bool-Werte.`,code:`enum Status {
    Offen,
    Erledigt,
}

fn main() {
    let zustaende = [Status::Offen, Status::Erledigt];
    for status in zustaende {
        match status {
            Status::Offen => println!("Noch zu tun"),
            Status::Erledigt => println!("Fertig"),
        }
    }
}`,codeNote:R,task:`Verfolge die Schleife im Starter. Welche Varianten nimmt status an, und welche Ausgabe gehört zu welcher? Warum meldet der Compiler etwas, wenn eine Variante fehlt?`,starter:`enum Status {
    Offen,
    Erledigt,
}

fn main() {
    let zustaende = [Status::Offen, Status::Erledigt];
    for status in zustaende {
        match status {
            Status::Offen => println!("Noch zu tun"),
            Status::Erledigt => println!("Fertig"),
        }
    }
}`,solution:`enum Status {
    Offen,
    Erledigt,
}

fn main() {
    let zustaende = [Status::Offen, Status::Erledigt];
    for status in zustaende { // Offen, dann Erledigt
        match status {
            Status::Offen => println!("Noch zu tun"),
            Status::Erledigt => println!("Fertig"),
        }
    }
}`,explanation:`Das Array enthält genau die zwei definierten Varianten. Bei jedem Durchlauf trägt status eine davon und der passende Zweig läuft: Offen → "Noch zu tun", Erledigt → "Fertig". Würdest du eine dritte Variante ergänzen, aber den match nicht erweitern, meldet der Compiler einen unvollständigen Fall. Das ist der Vorteil gegenüber einem frei eingegebenen Statustext.`,question:`Welchen Vorteil bietet dieses enum gegenüber einem frei eingegebenen Statustext?`,choices:[`Es speichert automatisch Dateien`,`Es verhindert jede Art von Programmfehler`,`Es begrenzt den Wert auf definierte Varianten`],answer:2,feedback:`Der Typ erlaubt nur seine definierten Varianten; beliebige Schreibweisen sind keine gültigen Statuswerte.`},{id:`impl-methoden`,title:`Verhalten bei den Daten`,minutes:16,body:`Mit einem impl-Block definierst du Verhalten für einen eigenen Typ. Eine Methode ist eine Funktion, die du über einen konkreten Wert aufrufst. Ihr erster Parameter beschreibt den Zugriff auf diesen Wert: &self liest ihn geliehen, &mut self darf ihn verändern. self bezeichnet innerhalb der Methode den aktuellen Wert. Du kennst den Punktaufruf bereits von push_str. Jetzt baust du selbst eine kleine Methode, die einen Zähler erhöht und seine Änderung an einer Stelle bündelt.`,why:`Regeln für einen Datentyp bleiben nahe an seinen Feldern und müssen nicht überall neu geschrieben werden.`,code:`struct Zaehler { wert: u32 }

impl Zaehler {
    fn erhoehen(&mut self) {
        self.wert += 1;
    }
}

fn main() {
    let mut zaehler = Zaehler { wert: 0 };
    zaehler.erhoehen();
    println!("{}", zaehler.wert);
}`,codeNote:`${R} += 1 ist die Kurzform für die Addition von 1 mit anschließender Zuweisung.`,task:`Lies den Starter und verfolge den Aufruf zaehler.erhoehen(). Wer wird durch &mut self verändert, und welchen Wert hat zaehler.wert danach? Warum ist die Variable mit mut angelegt?`,starter:`struct Zaehler { wert: u32 }

impl Zaehler {
    fn erhoehen(&mut self) {
        self.wert += 1;
    }
}

fn main() {
    let mut zaehler = Zaehler { wert: 0 };
    zaehler.erhoehen();
    println!("{}", zaehler.wert);
}`,solution:`struct Zaehler { wert: u32 }

impl Zaehler {
    fn erhoehen(&mut self) {
        self.wert += 1; // 0 → 1
    }
}

fn main() {
    let mut zaehler = Zaehler { wert: 0 };
    zaehler.erhoehen(); // verändert das Original
    println!("{}", zaehler.wert); // 1
}`,explanation:`self steht für den konkreten Zaehler, auf dem die Methode aufgerufen wird. &mut self ist eine veränderbare Ausleihe dieses Werts, deshalb darf die Methode self.wert += 1 schreiben. Der Aufruf verändert das Original – danach ist wert gleich 1. Ohne mut bei zaehler wäre die veränderbare Ausleihe nicht erlaubt.`,question:`Welcher Parameter erlaubt eine Änderung am aktuellen Wert?`,choices:[`&mut self`,`&self`,`Kein Parameter`],answer:0,feedback:`&mut self steht für eine veränderbare Ausleihe des Werts, auf dem die Methode aufgerufen wird.`},{id:`module-grenzen`,title:`Code in Module ordnen`,minutes:15,body:`Ein Modul gruppiert zusammengehörigen Code unter einem Namen. Mit mod legst du es an; innerhalb dieses Bereichs können Funktionen stehen. Standardmäßig bleiben Details eines Moduls nach außen verborgen. pub macht eine ausgewählte Funktion zugänglich. Der Aufruf verwendet den Modulnamen und zwei Doppelpunkte. So kannst du eine kleine öffentliche Schnittstelle anbieten und Hilfsfunktionen intern halten. Für den Einstieg steht alles in einer Datei; größere Projekte können Module später auf eigene Dateien verteilen.`,why:`Module schaffen klare Zuständigkeiten und begrenzen, welche Details andere Programmteile kennen müssen.`,code:`mod preise {
    pub fn gesamt(einzel: i32, anzahl: i32) -> i32 {
        einzel * anzahl
    }
}

fn main() {
    println!("{}", preise::gesamt(4, 3));
}`,codeNote:`${R} Das Inline-Modul benötigt keine zusätzliche Datei. Bei mod preise; würde Rust stattdessen eine Moduldatei erwarten.`,task:`Lies den Starter und erkläre den Aufruf preise::gesamt(4, 3). Was bewirkt pub, und was geschähe ohne dieses Wort? Welchen Wert liefert der Aufruf?`,starter:`mod preise {
    pub fn gesamt(einzel: i32, anzahl: i32) -> i32 {
        einzel * anzahl
    }
}

fn main() {
    println!("{}", preise::gesamt(4, 3));
}`,solution:`mod preise {
    pub fn gesamt(einzel: i32, anzahl: i32) -> i32 {
        einzel * anzahl
    }
}

fn main() {
    println!("{}", preise::gesamt(4, 3)); // 4 * 3 = 12
}`,explanation:`Das Inline-Modul preise bündelt die Funktion. pub macht gesamt außerhalb des Moduls sichtbar; der doppelte Doppelpunkt ist der Pfad zum Aufruf. Ohne pub wäre der Aufruf aus main ein Compilerfehler, obwohl die Funktion existiert. main sieht nur die öffentliche Schnittstelle, nicht die interne Rechnung – die ergibt 12.`,question:`Was bewirkt pub an dieser Funktion?`,choices:[`Es führt sie automatisch aus`,`Es macht sie außerhalb ihres Moduls zugänglich`,`Es kopiert sie in main`],answer:1,feedback:`pub macht die Funktion sichtbar; aufgerufen wird sie weiterhin ausdrücklich über ihren Pfad.`},{id:`cargo-tests`,title:`Verhalten mit Tests prüfen`,minutes:18,body:`Cargo verwaltet Rust-Projekte und führt auch Tests aus. Eine Funktion mit #[test] wird beim Testlauf ausgeführt. Mit assert_eq! vergleichst du ein tatsächliches Ergebnis mit dem erwarteten Wert. Weichen beide ab, schlägt der Test fehl. Der Test dokumentiert damit eine konkrete Erwartung, nicht nur eine Beispielausgabe. Ein mit #[cfg(test)] markiertes Modul gehört nur zum Testaufbau. Prüfe insbesondere Grenzen deiner Regeln, etwa genau den Punktestand, ab dem eine Prüfung bestanden sein soll.`,why:`Automatische Prüfungen erkennen unbeabsichtigte Verhaltensänderungen schneller als wiederholtes manuelles Ausprobieren.`,code:`fn bestanden(punkte: u32) -> bool {
    punkte >= 10
}

fn main() {
    println!("{}", bestanden(10));
}

#[cfg(test)]
mod tests {
    use super::bestanden;

    #[test]
    fn grenze_zaehlt_mit() {
        assert_eq!(bestanden(10), true);
        assert_eq!(bestanden(9), false);
    }
}`,codeNote:`Die gesamte Datei ist src/main.rs. Lege lokal mit cargo new lernprojekt ein Projekt an, wechsle hinein und ersetze dessen main.rs. cargo run startet main; cargo test führt die Tests aus. Rust und Cargo sind erforderlich, eine Browser-Ausführung findet nicht automatisch statt.`,task:`Lies den Starter und sage vorher, ob die Prüfung bestehen würde. Welche zwei Erwartungen hält der Test fest, und warum ist gerade der Wert 10 entscheidend?`,starter:`fn bestanden(punkte: u32) -> bool {
    punkte >= 10
}

fn main() {
    println!("{}", bestanden(10));
}

#[cfg(test)]
mod tests {
    use super::bestanden;

    #[test]
    fn grenze_zaehlt_mit() {
        assert_eq!(bestanden(10), true);
        assert_eq!(bestanden(9), false);
    }
}`,solution:`fn bestanden(punkte: u32) -> bool {
    punkte >= 10
}

fn main() {
    println!("{}", bestanden(10));
}

#[cfg(test)]
mod tests {
    use super::bestanden;

    #[test]
    fn grenze_zaehlt_mit() {
        assert_eq!(bestanden(10), true); // Grenze eingeschlossen
        assert_eq!(bestanden(9), false); // knapp darunter
    }
}`,explanation:`bestanden(10) liefert true, bestanden(9) false – beide assert_eq!-Prüfungen stimmen. Der Test hält die Grenze fest: Würde jemand >= durch > ersetzen, schlüge genau die Prüfung mit 10 fehl. Ein Test macht eine Erwartung überprüfbar, statt nur ein Beispiel auszugeben; use super holt die Funktion aus dem übergeordneten Modul.`,question:`Welcher Befehl führt die mit #[test] markierten Funktionen aus?`,choices:[`cargo new`,`cargo run`,`cargo test`],answer:2,feedback:`cargo test baut den Testlauf und führt die markierten Tests aus.`},{id:`eingaben-validieren`,title:`Eingaben an der Grenze prüfen`,minutes:17,body:`Externe Eingaben sind zunächst Text und können Leerzeichen oder ungültige Zeichen enthalten. Trenne deshalb die Umwandlung von der späteren Verarbeitung. trim entfernt äußere Leerzeichen aus der geliehenen Textsicht. Danach versucht parse, einen passenden Zahlenwert zu erzeugen. Eine zusätzliche Regel kann fachlich ungültige Zahlen ablehnen, obwohl die Umwandlung technisch geklappt hat. Unsere Funktion liefert bei Erfolg die erlaubte Anzahl und andernfalls einen verständlichen Fehlertext. So bleibt die aufrufende Stelle übersichtlich.`,why:`Eine klare Eingabegrenze verhindert, dass ungültige Daten tief im Programm weiterverarbeitet werden.`,code:`fn anzahl(text: &str) -> Result<u32, &str> {
    match text.trim().parse::<u32>() {
        Ok(zahl) if zahl > 0 => Ok(zahl),
        Ok(_) => Err("Anzahl muss positiv sein"),
        Err(_) => Err("Bitte eine ganze positive Zahl eingeben"),
    }
}

fn main() {
    println!("{:?}", anzahl(" 3 "));
}`,codeNote:`${R} Die Eingabe ist hier fest im Code, keine Terminal-Abfrage. {:?} zeigt Result zur Kontrolle an; if im match-Zweig ist eine zusätzliche Bedingung.`,task:`Verfolge im Starter den Weg der Eingabe " 3 ": Welcher Zweig läuft und warum? Erkläre den Unterschied zwischen trim, parse und der fachlichen Regel.`,starter:`fn anzahl(text: &str) -> Result<u32, &str> {
    match text.trim().parse::<u32>() {
        Ok(zahl) if zahl > 0 => Ok(zahl),
        Ok(_) => Err("Anzahl muss positiv sein"),
        Err(_) => Err("Bitte eine ganze positive Zahl eingeben"),
    }
}

fn main() {
    println!("{:?}", anzahl(" 3 "));
}`,solution:`fn anzahl(text: &str) -> Result<u32, &str> {
    match text.trim().parse::<u32>() { // " 3 " → "3" → Ok(3)
        Ok(zahl) if zahl > 0 => Ok(zahl), // 3 > 0 → Ok(3)
        Ok(_) => Err("Anzahl muss positiv sein"),
        Err(_) => Err("Bitte eine ganze positive Zahl eingeben"),
    }
}

fn main() {
    println!("{:?}", anzahl(" 3 ")); // Ok(3)
}`,explanation:`trim entfernt die äußeren Leerzeichen, parse erzeugt daraus die Zahl 3. Der Zusatz if zahl > 0 prüft die fachliche Regel; beides stimmt, daher ist das Ergebnis Ok(3). Bei "0" wäre die Umwandlung erfolgreich, aber die Regel verletzt – dann liefe der zweite Zweig. Bei "x" scheitert schon parse. {:?} macht den Result-Wert zur Kontrolle sichtbar.`,question:`Warum reicht erfolgreiches parse allein nicht immer aus?`,choices:[`Eine lesbare Zahl kann die fachliche Regel verletzen`,`parse liefert niemals Zahlen`,`trim verändert jede Zahl in null`],answer:0,feedback:`Technische Umwandlung und fachliche Gültigkeit sind unterschiedliche Prüfungen.`},{id:`datei-lesen`,title:`Eine Datei kontrolliert lesen`,minutes:18,body:`Bisher lagen alle Werte direkt im Programm. Mit std::fs kannst du Text aus einer Datei lesen. read_to_string liefert einen String im Erfolgsfall und einen Fehler, wenn beispielsweise die Datei fehlt oder ihr Inhalt kein gültiger UTF-8-Text ist. Behandle beide Fälle mit match. Relative Pfade beziehen sich auf das aktuelle Arbeitsverzeichnis des gestarteten Programms. Deshalb gehört zur Benutzung auch eine klare Erklärung, wo die Datei liegen soll und wie das Programm gestartet wird.`,why:`Programme können vorhandene Notizen oder Konfigurationsdaten einlesen und fehlende Dateien verständlich melden.`,code:`use std::fs;

fn main() {
    match fs::read_to_string("notiz.txt") {
        Ok(text) => println!("{}", text),
        Err(fehler) => eprintln!("Datei nicht lesbar: {}", fehler),
    }
}`,codeNote:`${R} Lege für den Erfolgsfall notiz.txt im Projektordner an und starte cargo run dort. Ohne Datei zeigt das Beispiel den Fehlerfall. eprintln! schreibt auf die Fehlerausgabe.`,task:`Lies den Starter und erkläre die beiden Zweige. Wovon hängt es ab, welcher läuft, und warum bleibt der Err-Zweig nötig, auch wenn die Datei meist vorhanden ist?`,starter:`use std::fs;

fn main() {
    match fs::read_to_string("notiz.txt") {
        Ok(text) => println!("{}", text),
        Err(fehler) => eprintln!("Datei nicht lesbar: {}", fehler),
    }
}`,solution:`use std::fs;

fn main() {
    match fs::read_to_string("notiz.txt") {
        Ok(text) => println!("{}", text), // Inhalt der Datei
        Err(fehler) => eprintln!("Datei nicht lesbar: {}", fehler), // z. B. fehlt sie
    }
}`,explanation:`fs::read_to_string liefert ein Result<String, io::Error>. Bei einer vorhandenen, gültigen Datei läuft Ok und der Inhalt erscheint; sonst läuft Err und eprintln! meldet den Grund. Der Pfad notiz.txt wird vom aktuellen Arbeitsverzeichnis aus gelesen, nicht vom Quellcodeordner. Der Fehlerzweig ist keine Formalität: eine fehlende oder ungültig kodierte Datei ist ein ganz normaler Fall.`,question:`Worauf bezieht sich der relative Pfad notiz.txt?`,choices:[`Immer auf den Ordner src`,`Auf das aktuelle Arbeitsverzeichnis des Programms`,`Immer auf den Download-Ordner`],answer:1,feedback:`Relative Dateipfade werden vom Arbeitsverzeichnis aus aufgelöst, nicht automatisch vom Quellcodeordner.`},{id:`fehler-weiterreichen`,title:`Fehler mit ? weitergeben`,minutes:18,body:`Eine Hilfsfunktion muss einen Fehler nicht immer selbst ausgeben. Sie kann ihn an ihren Aufrufer weiterreichen. Der Operator ? nimmt bei Ok den enthaltenen Wert heraus und beendet die aktuelle Funktion bei Err mit einem passenden Fehler. Dafür braucht die Funktion einen geeigneten Result-Rückgabetyp. Die äußere Stelle entscheidet dann über die Meldung. So bleibt die eigentliche Verarbeitung lesbar, während die Verantwortung für die Benutzerausgabe an einer klar erkennbaren Stelle liegt.`,why:`Mehrere fehleranfällige Schritte lassen sich kombinieren, ohne jede Funktion mit Ausgabelogik zu vermischen.`,code:`use std::{fs, io};

fn erste_zeile(pfad: &str) -> Result<String, io::Error> {
    let text = fs::read_to_string(pfad)?;
    Ok(text.lines().next().unwrap_or("").to_string())
}

fn main() {
    match erste_zeile("notiz.txt") {
        Ok(zeile) => println!("{}", zeile),
        Err(fehler) => eprintln!("Lesen fehlgeschlagen: {}", fehler),
    }
}`,codeNote:`${R} notiz.txt wird relativ zum Arbeitsverzeichnis gelesen. lines().next() liefert die erste Zeile als Option; unwrap_or("") verwendet bei leerer Datei einen sicheren Ersatzwert.`,task:`Verfolge im Starter, was ? bei einem Lesefehler tut und was bei Erfolg geschieht. Wer entscheidet über die Meldung, und was liefert lines().next().unwrap_or("")?`,starter:`use std::{fs, io};

fn erste_zeile(pfad: &str) -> Result<String, io::Error> {
    let text = fs::read_to_string(pfad)?;
    Ok(text.lines().next().unwrap_or("").to_string())
}

fn main() {
    match erste_zeile("notiz.txt") {
        Ok(zeile) => println!("{}", zeile),
        Err(fehler) => eprintln!("Lesen fehlgeschlagen: {}", fehler),
    }
}`,solution:`use std::{fs, io};

fn erste_zeile(pfad: &str) -> Result<String, io::Error> {
    let text = fs::read_to_string(pfad)?; // bei Err: sofort zurück
    Ok(text.lines().next().unwrap_or("").to_string())
}

fn main() {
    match erste_zeile("notiz.txt") { // Ok(zeile) oder Err(fehler)
        Ok(zeile) => println!("{}", zeile),
        Err(fehler) => eprintln!("Lesen fehlgeschlagen: {}", fehler),
    }
}`,explanation:`Bei Ok(text) holt ? den String heraus und die Funktion arbeitet weiter. Bei Err beendet ? erste_zeile sofort und reicht den Fehler an main – dort entsteht die Meldung. lines().next() liefert die erste Zeile als Option; unwrap_or("") ersetzt das Fehlen durch einen leeren Text. Die Hilfsfunktion mischt also keine Ausgabe in die Verarbeitung.`,question:`Was bewirkt ? bei einem Err in diesem Beispiel?`,choices:[`Es ignoriert den Fehler`,`Es wiederholt den Dateizugriff automatisch`,`Es gibt den Fehler aus der aktuellen Funktion zurück`],answer:2,feedback:`? reicht den Fehler weiter. Eine Wiederholung oder Ausgabe passiert dadurch nicht automatisch.`}]},{id:`professional`,title:`Bewusst weiterentwickeln`,level:`Vertiefung`,icon:`🛠️`,description:`Gemeinsame Fähigkeiten, gültige Referenzen, überprüfte Änderungen und ein kleines Abschlussprojekt.`,lessons:[{id:`traits-generische-grenzen`,title:`Gemeinsame Fähigkeiten beschreiben`,minutes:20,body:`Ein Trait beschreibt eine Fähigkeit, die unterschiedliche Typen bereitstellen können. Seine Methodensignaturen bilden eine Vereinbarung. Mit impl Traitname for Typname erfüllst du diese Vereinbarung für einen konkreten Typ. Eine generische Funktion verwendet einen Typplatzhalter wie T und kann mit T: Traitname die benötigte Fähigkeit verlangen. So bleibt die Funktion flexibel, ohne beliebige unbekannte Operationen zu erlauben. Beginne mit einer einzigen Methode und einem konkreten Typ, bevor du weitere Abstraktionen für mögliche Zukunftsfälle einführst.`,why:`Gemeinsames Verhalten kann wiederverwendet werden, ohne konkrete Datentypen überall fest einzubauen.`,code:`trait Benannt {
    fn name(&self) -> &str;
}

struct Person { name: String }

impl Benannt for Person {
    fn name(&self) -> &str { &self.name }
}

fn begruessen<T: Benannt>(wert: &T) {
    println!("Hallo {}", wert.name());
}

fn main() {
    let person = Person { name: String::from("Ada") };
    begruessen(&person);
}`,codeNote:`${R} T ist ein Typplatzhalter, Benannt seine verlangte Fähigkeit. Die zurückgegebene Textsicht ist an die Ausleihe von self gebunden.`,task:`Lies den Starter und erkläre, wie begruessen an die Methode name gelangt. Was verspricht T: Benannt, und warum genügt &self.name als Rückgabe?`,starter:`trait Benannt {
    fn name(&self) -> &str;
}

struct Person { name: String }

impl Benannt for Person {
    fn name(&self) -> &str { &self.name }
}

fn begruessen<T: Benannt>(wert: &T) {
    println!("Hallo {}", wert.name());
}

fn main() {
    let person = Person { name: String::from("Ada") };
    begruessen(&person);
}`,solution:`trait Benannt {
    fn name(&self) -> &str;
}

struct Person { name: String }

impl Benannt for Person {
    fn name(&self) -> &str { &self.name } // geliehene Sicht
}

fn begruessen<T: Benannt>(wert: &T) {
    println!("Hallo {}", wert.name()); // Ada
}

fn main() {
    let person = Person { name: String::from("Ada") };
    begruessen(&person);
}`,explanation:`Die Trait-Grenze T: Benannt verspricht, dass der übergebene Typ eine Methode name(&self) -> &str anbietet. Dadurch darf die generische Funktion wert.name() aufrufen, ohne den konkreten Typ zu kennen. Die Implementierung für Person gibt &self.name zurück – eine geliehene Sicht, deren Gültigkeit an self hängt. Ein Typ ohne diese Methode wäre ein Compilerfehler.`,question:`Was verlangt T: Benannt?`,choices:[`Der eingesetzte Typ muss Benannt implementieren`,`T muss immer ein String sein`,`Jeder Wert wird automatisch kopiert`],answer:0,feedback:`Die Trait-Grenze garantiert der generischen Funktion, dass sie name aufrufen darf.`},{id:`lifetimes-verstehen`,title:`Wie lange eine Referenz gilt`,minutes:20,body:`Eine Referenz darf nicht länger verwendet werden, als der referenzierte Wert existiert. Oft erkennt Rust diese Beziehung selbst. Gibt eine Funktion jedoch eine von mehreren geliehenen Eingaben zurück, kann eine explizite Lifetime nötig sein. Der Name wie 'a beschreibt die Beziehung zwischen den Ausleihen, nicht eine Zeitdauer in Sekunden. Er verlängert auch keinen Speicher. In unserem Beispiel muss die zurückgegebene Textsicht innerhalb des gemeinsamen gültigen Ausleihbereichs beider Eingaben bleiben, weil sie auf jede davon zeigen könnte.`,why:`Lifetime-Beziehungen erklären, warum zurückgegebene Referenzen gültig bleiben und warum manche Ausleihen abgelehnt werden.`,code:`fn waehle<'a>(links: &'a str, rechts: &'a str, links_nehmen: bool) -> &'a str {
    if links_nehmen { links } else { rechts }
}

fn main() {
    let links = String::from("Ada");
    let rechts = String::from("Mira");
    let name = waehle(&links, &rechts, false);
    println!("{}", name);
}`,codeNote:`${R} 'a ist eine frei benannte Lifetime-Markierung. Beide Strings bleiben hier bis nach der Ausgabe im Gültigkeitsbereich.`,task:`Lies den Starter und bestimme, auf welchen String name zeigt. Was bedeutet 'a in diesem Beispiel, und warum entsteht kein neuer String? Wie müsste der Aufruf lauten, damit Ada erscheint?`,starter:`fn waehle<'a>(links: &'a str, rechts: &'a str, links_nehmen: bool) -> &'a str {
    if links_nehmen { links } else { rechts }
}

fn main() {
    let links = String::from("Ada");
    let rechts = String::from("Mira");
    let name = waehle(&links, &rechts, false);
    println!("{}", name);
}`,solution:`fn waehle<'a>(links: &'a str, rechts: &'a str, links_nehmen: bool) -> &'a str {
    if links_nehmen { links } else { rechts }
}

fn main() {
    let links = String::from("Ada");
    let rechts = String::from("Mira");
    let name = waehle(&links, &rechts, true); // wählt links → "Ada"
    println!("{}", name);
}`,explanation:`Mit false wählt die Funktion rechts, name zeigt also auf "Mira". 'a verbindet die Ausleihen: Die zurückgegebene &str darf nicht länger gültig sein als links und rechts. Sie verlängert nichts und kopiert nichts – sie beschreibt nur, dass das Ergebnis eine geliehene Sicht ist. Mit true wählte name links und "Ada" erschiene.`,question:`Was bewirkt die Lifetime-Markierung?`,choices:[`Sie verlängert automatisch das Leben beider Strings`,`Sie beschreibt Beziehungen zwischen gültigen Ausleihen`,`Sie kopiert den gewählten Text`],answer:1,feedback:`Lifetimes beschreiben Gültigkeitsbeziehungen. Sie erzeugen weder Kopien noch zusätzlichen Speicher.`},{id:`ki-aenderung-pruefen`,title:`Eine KI-Änderung prüfen`,minutes:20,body:`Eine vorgeschlagene Änderung ist zunächst eine Behauptung über richtiges Verhalten, auch wenn sie von einer KI stammt. Formuliere zuerst die Anforderung in eigenen Worten und suche nach Fällen, die den Vorschlag widerlegen könnten. Besonders hilfreich sind Grenzwerte, leere Eingaben und Fehlerfälle. Unser Vertrag lautet: Ab zehn Punkten gilt eine Prüfung als bestanden. Ein Vorschlag mit > statt >= kompiliert problemlos, verletzt aber diesen Vertrag. Ein gezielter Test macht die Abweichung sichtbar und überprüfbar.`,why:`Du kannst plausible Vorschläge anhand konkreter Anforderungen prüfen, statt Stil oder Selbstsicherheit mit Korrektheit zu verwechseln.`,code:`fn bestanden(punkte: u32) -> bool { punkte >= 10 }

fn main() {
    assert!(!bestanden(9));
    assert!(bestanden(10));
    assert!(bestanden(11));
    println!("Grenzfälle geprüft");
}`,codeNote:`${R} assert! prüft einen Wahrheitswert. Der Starter ist absichtlich fachlich fehlerhaft: Er kompiliert, bricht aber bei der Grenzwertprüfung ab.`,task:`Vergleiche den Starter mit dem Vertrag "ab 10 Punkten bestanden". Finde die abweichende Stelle und begründe, welche der drei Prüfungen den Fehler sichtbar macht. Korrigiere nur den Vergleich.`,starter:`fn bestanden(punkte: u32) -> bool { punkte > 10 }

fn main() {
    assert!(!bestanden(9));
    assert!(bestanden(10));
    assert!(bestanden(11));
    println!("Grenzfälle geprüft");
}`,solution:`fn bestanden(punkte: u32) -> bool { punkte >= 10 } // >= statt >

fn main() {
    assert!(!bestanden(9));
    assert!(bestanden(10)); // deckt den Fehler auf
    assert!(bestanden(11));
    println!("Grenzfälle geprüft");
}`,explanation:`Der Vorschlag mit > kompiliert, ist aber fachlich falsch: Bei genau 10 Punkten liefert er false, obwohl der Vertrag true verlangt. Die Prüfung assert!(bestanden(10)) deckt genau diese Abweichung auf; 9 und 11 sichern die Nachbarn. Kompilierbarkeit allein sagt nichts über Korrektheit – eine Änderung ist erst akzeptiert, wenn alle drei Erwartungen erfüllt sind.`,question:`Welche Prüfung deckt den Fehler von > 10 am gezieltesten auf?`,choices:[`Nur prüfen, ob der Code kompiliert`,`Nur einen Wert von 100 testen`,`Genau 10 Punkte als bestanden erwarten`],answer:2,feedback:`Der Unterschied zwischen > und >= liegt genau an der Grenze 10.`},{id:`refactoring-vertrag-erhalten`,title:`Refactoring: Struktur ändern, Verhalten erhalten`,minutes:20,body:`Refactoring verbessert die innere Struktur, ohne das vereinbarte Verhalten zu verändern. Sichere dafür zuerst wichtige Beispiele ab und ändere anschließend in kleinen Schritten. Eine wiederholte fachliche Regel lässt sich etwa in eine benannte Funktion verschieben. Danach prüfen dieselben Erwartungen, ob die Bedeutung erhalten geblieben ist. Behalte Ein- und Ausgaben sowie Fehlerfälle im Blick. Eine kürzere Lösung ist nicht automatisch verständlicher; ein guter Name erklärt die Absicht und vermeidet, dass dieselbe Regel später auseinanderläuft.`,why:`Kleine, abgesicherte Strukturverbesserungen erleichtern spätere Änderungen und reduzieren doppelt gepflegte Regeln.`,code:`fn versand(kosten: u32) -> u32 {
    if kosten >= 50 { 0 } else { 5 }
}

fn main() {
    assert_eq!(versand(49), 5);
    assert_eq!(versand(50), 0);
    println!("Versand: {}", versand(30));
}`,codeNote:`${R} Die Prüfungen laufen hier in main, damit das Beispiel eine einzelne ausführbare Datei bleibt. In einem Projekt eignen sich dafür auch #[test]-Funktionen.`,task:`Vergleiche Starter und Lösung: Welche fachliche Regel stand vorher zweimal, und warum bleibt das Verhalten trotz der Umstrukturierung gleich? Erkläre, was die zusätzlichen Prüfungen absichern.`,starter:`fn main() {
    let klein = 30;
    let gross = 60;
    let a = if klein >= 50 { 0 } else { 5 };
    let b = if gross >= 50 { 0 } else { 5 };
    assert_eq!((a, b), (5, 0));
    println!("{} / {}", a, b);
}`,solution:`fn versand(kosten: u32) -> u32 {
    if kosten >= 50 { 0 } else { 5 }
}

fn main() {
    let klein = 30;
    let gross = 60;
    let a = versand(klein); // 5
    let b = versand(gross); // 0
    assert_eq!((a, b), (5, 0));
    assert_eq!(versand(49), 5); // knapp darunter
    assert_eq!(versand(50), 0); // genau an der Grenze
    println!("{} / {}", a, b);
}`,explanation:`Im Starter steht dieselbe Regel – ab 50 kostet Versand 0, sonst 5 – zweimal. Die Lösung verschiebt sie in versand und ruft die Funktion zweimal auf; a und b behalten ihre Werte 5 und 0. Zusätzlich prüfen assert_eq!(versand(49), 5) und assert_eq!(versand(50), 0) die Grenze direkt. Refactoring heißt: Struktur ändern, vereinbartes Verhalten erhalten – die Prüfungen machen das überprüfbar.`,question:`Was kennzeichnet ein Refactoring?`,choices:[`Die Struktur wird besser, der vereinbarte Vertrag bleibt erhalten`,`Jede Änderung der Ausgabe ist automatisch erlaubt`,`Tests werden durch kürzeren Code überflüssig`],answer:0,feedback:`Refactoring verändert die Organisation des Codes bei gleichbleibendem vereinbartem Verhalten.`},{id:`threads-besitz-uebertragen`,title:`Arbeit in einem Thread`,minutes:22,body:`Ein Thread kann eine Aufgabe neben dem Hauptthread ausführen. std::thread::spawn startet dafür eine Closure, also einen kleinen aufrufbaren Codeblock. Die leeren senkrechten Striche || zeigen, dass dieser Block keine eigenen Parameter erhält. Mit move übernimmt er den Besitz seiner verwendeten Werte. So kann er unabhängig vom ursprünglichen lokalen Namen arbeiten. Das zurückgegebene Handle erlaubt mit join das Warten auf sein Ergebnis. Behandle auch einen möglichen Thread-Abbruch; Nebenläufigkeit ersetzt weder Fehlerbehandlung noch eine klare Aufgabenverteilung.`,why:`Unabhängige Berechnungen lassen sich auslagern, während Besitzregeln unkontrollierte gemeinsame Änderungen begrenzen.`,code:`use std::thread;

fn main() {
    let zahlen = vec![1, 2, 3];
    let handle = thread::spawn(move || {
        let mut summe = 0;
        for zahl in zahlen { summe += zahl; }
        summe
    });
    match handle.join() {
        Ok(summe) => println!("{}", summe),
        Err(_) => eprintln!("Thread abgebrochen"),
    }
}`,codeNote:`${R} Das Beispiel benötigt eine native Rust-Laufzeit mit Thread-Unterstützung. Es teilt keinen veränderbaren Speicher und garantiert keinen Geschwindigkeitsgewinn.`,task:`Lies den Starter und verfolge den Besitz des Vec. Was bewirkt move, was berechnet die Closure, und was liefert join bei Erfolg? Warum ist der Err-Zweig nötig?`,starter:`use std::thread;

fn main() {
    let zahlen = vec![1, 2, 3];
    let handle = thread::spawn(move || {
        let mut summe = 0;
        for zahl in zahlen { summe += zahl; }
        summe
    });
    match handle.join() {
        Ok(summe) => println!("{}", summe),
        Err(_) => eprintln!("Thread abgebrochen"),
    }
}`,solution:`use std::thread;

fn main() {
    let zahlen = vec![1, 2, 3];
    let handle = thread::spawn(move || { // Besitz geht an den Thread
        let mut summe = 0;
        for zahl in zahlen { summe += zahl; } // 1 + 2 + 3 = 6
        summe
    });
    match handle.join() { // Ok(6) oder Err
        Ok(summe) => println!("{}", summe), // 6
        Err(_) => eprintln!("Thread abgebrochen"),
    }
}`,explanation:`move überträgt zahlen in die Closure; der Vec gehört danach dem Thread, nicht mehr main. Die Closure addiert 1 + 2 + 3 zu 6. join wartet auf das Ende und liefert ein Result: Ok(6) bei erfolgreichem Ablauf, Err bei einem Abbruch durch Panic. Deshalb ist der zweite Zweig keine Formalität. spawn garantiert im Übrigen keinen Geschwindigkeitsgewinn.`,question:`Was macht join?`,choices:[`Es startet automatisch einen zweiten identischen Thread`,`Es wartet auf das Thread-Ende und liefert dessen Ergebnis`,`Es kopiert alle Werte zurück in ihre alten Variablen`],answer:1,feedback:`join synchronisiert mit dem Thread-Ende und unterscheidet einen Rückgabewert von einem Abbruch durch Panic.`},{id:`abschlussprojekt-lernplan`,title:`Abschlussprojekt: ein Lernplan`,minutes:35,body:`Verbinde die Bausteine zu einem kleinen Lernplan. Jede Aufgabe bekommt einen Titel, eine Dauer und einen Erledigt-Status. Eine Funktion berechnet ausschließlich die Minuten offener Aufgaben und leiht dafür die Liste aus. main kümmert sich um Beispieldaten und Ausgabe. Prüfe eine leere Liste, ausschließlich erledigte Aufgaben und eine gemischte Liste. Damit entsteht ein überschaubares Programm mit nachvollziehbarer Verantwortung. Erst wenn die Berechnung stimmt, lohnt sich eine Erweiterung um Dateieingaben oder zusätzliche Bedienung.`,why:`Ein vollständiges kleines Projekt zeigt, wie Datenmodell, Ausleihen, Schleifen und überprüfbare Regeln zusammenarbeiten.`,code:`struct Aufgabe {
    titel: String,
    minuten: u32,
    erledigt: bool,
}

fn offene_minuten(aufgaben: &[Aufgabe]) -> u32 {
    let mut summe = 0;
    for aufgabe in aufgaben {
        if !aufgabe.erledigt { summe += aufgabe.minuten; }
    }
    summe
}

fn main() {
    let plan = vec![
        Aufgabe { titel: String::from("Lesen"), minuten: 15, erledigt: false },
        Aufgabe { titel: String::from("Üben"), minuten: 20, erledigt: true },
    ];
    for aufgabe in &plan { println!("{}", aufgabe.titel); }
    assert_eq!(offene_minuten(&plan), 15);
    println!("Noch {} Minuten", offene_minuten(&plan));
}`,codeNote:`${R} &[Aufgabe] ist eine geliehene Sicht auf mehrere Aufgaben, auch Slice genannt. &Vec wird beim Aufruf passend umgewandelt. Dieses Projekt speichert noch keine Daten dauerhaft.`,task:`Lies den Starter und erkläre, was offene_minuten mit der geliehenen Liste macht und warum das Ergebnis 15 ist. Warum genügt eine geliehene Sicht (&[Aufgabe])? Nenne die dritte Erwartung, die nach dem Erledigen von Lesen geprüft werden müsste.`,starter:`struct Aufgabe {
    titel: String,
    minuten: u32,
    erledigt: bool,
}

fn offene_minuten(aufgaben: &[Aufgabe]) -> u32 {
    let mut summe = 0;
    for aufgabe in aufgaben {
        if !aufgabe.erledigt { summe += aufgabe.minuten; }
    }
    summe
}

fn main() {
    let plan = vec![
        Aufgabe { titel: String::from("Lesen"), minuten: 15, erledigt: false },
        Aufgabe { titel: String::from("Üben"), minuten: 20, erledigt: true },
    ];
    assert_eq!(offene_minuten(&[]), 0);
    assert_eq!(offene_minuten(&plan), 15);
    for aufgabe in &plan { println!("{}", aufgabe.titel); }
    println!("Noch {} Minuten", offene_minuten(&plan));
}`,solution:`struct Aufgabe {
    titel: String,
    minuten: u32,
    erledigt: bool,
}

fn offene_minuten(aufgaben: &[Aufgabe]) -> u32 {
    let mut summe = 0;
    for aufgabe in aufgaben {
        if !aufgabe.erledigt { summe += aufgabe.minuten; } // nur offene zählen
    }
    summe
}

fn main() {
    let mut plan = vec![
        Aufgabe { titel: String::from("Lesen"), minuten: 15, erledigt: false },
        Aufgabe { titel: String::from("Üben"), minuten: 20, erledigt: true },
    ];
    assert_eq!(offene_minuten(&[]), 0); // leer
    assert_eq!(offene_minuten(&plan), 15); // gemischt
    plan[0].erledigt = true;
    assert_eq!(offene_minuten(&plan), 0); // alles erledigt
    for aufgabe in &plan { println!("{}", aufgabe.titel); }
    println!("Noch {} Minuten", offene_minuten(&plan));
}`,explanation:`Die Funktion läuft über die geliehenen Aufgaben und addiert nur die Minuten, bei denen erledigt false ist: 15 + 0 = 15. Sie verändert die Liste nicht; main behält den Besitz und darf danach weiterlesen. Nach plan[0].erledigt = true ist auch Lesen erledigt und die Summe wird 0. Die drei Prüfungen decken leer, gemischt und vollständig erledigt ab.`,question:`Warum erhält offene_minuten eine geliehene Liste?`,choices:[`Damit die Aufgaben automatisch erledigt werden`,`Damit für jede Aufgabe ein Thread entsteht`,`Weil die Berechnung nur lesen muss und main die Aufgaben behält`],answer:2,feedback:`Die Berechnung braucht keinen Besitzwechsel und keine Änderung. Eine geliehene Sicht reicht aus.`}]}],z=`Vollständiger Inhalt von Program.cs in einer Konsolen-App mit C# 10+ und .NET 6+. Einmal mit installiertem .NET SDK „dotnet new console“ im Projektordner vorbereiten, dann Program.cs ersetzen und dort „dotnet run“ ausführen. Top-Level-Anweisungen benötigen keine eigene Program-Klasse und keine Main-Methode. Keine automatische Browser-Ausführung.`,Ie={JavaScript:je,TypeScript:Me,Python:Ne,Java:Pe,Rust:Fe,"C#":[{id:`foundations`,title:`Deine ersten C#-Schritte`,level:`Einstieg`,icon:`🌱`,description:`Vom gespeicherten Namen bis zur eigenen Funktion: vierzehn kleine, aufeinander aufbauende Schritte.`,lessons:[{id:`variables-output`,title:`Einen Namen speichern und ausgeben`,minutes:8,body:`Ein Programm besteht aus Anweisungen, die der Reihe nach ausgeführt werden. Die erste Zeile legt eine Variable namens name an. Eine Variable gibt einem gespeicherten Wert einen Namen. string bedeutet, dass dieser Wert Text ist. Text steht in doppelten Anführungszeichen. Die zweite Zeile schreibt den gespeicherten Namen in die Konsole, ein einfaches Textfenster. Das Semikolon beendet jeweils eine Anweisung. Groß- und Kleinschreibung sind in C# wichtig.`,why:`Benannte Werte machen Eingaben und Ergebnisse verständlich, etwa den Namen auf einer Begrüßung.`,code:`string name = "Ada";
System.Console.WriteLine(name);`,codeNote:z,task:`Lies den Code: Welcher Wert steckt in name, und welche Zeile gibt ihn aus? Ändere dann nur den Text in den Anführungszeichen auf "Sam", um die Zuordnung zu prüfen.`,starter:`string name = "Ada";
System.Console.WriteLine(name);`,solution:`string name = "Sam";
System.Console.WriteLine(name);`,explanation:`Die erste Zeile speichert den Text "Ada" (bzw. nach der kleinen Änderung "Sam") in name. WriteLine(name) liest genau diesen gespeicherten Wert und gibt ihn aus; der Variablenname selbst erscheint nicht im Output.`,question:`Was bezeichnet string in der ersten Zeile?`,choices:[`Den Datentyp für Text`,`Den Namen des Programms`,`Einen Befehl zum Drucken`],answer:0,feedback:`string beschreibt die Art des Werts. name ist der selbst gewählte Variablenname; WriteLine gibt den Inhalt aus, nicht das Wort "name".`},{id:`whole-and-decimal-numbers`,title:`Mit Zahlen arbeiten`,minutes:8,body:`Nicht jeder Wert ist Text. Für ganze Zahlen wie eine Anzahl verwendet C# häufig int. Für Geldbeträge eignet sich decimal, weil es Dezimalbrüche passend darstellen kann. Ein decimal-Zahlenwert erhält hier das Suffix m. Im Quelltext steht ein Punkt als Dezimaltrennzeichen, auch wenn du sonst mit einem Komma schreibst. Zahlen brauchen keine Anführungszeichen. Die Ausgabe kann abhängig von den Spracheinstellungen deines Rechners trotzdem ein Komma anzeigen.`,why:`Mit passenden Zahlentypen kannst du Mengen und Preise später zuverlässig berechnen.`,code:`int tickets = 3;
decimal price = 12.50m;
System.Console.WriteLine(tickets);
System.Console.WriteLine(price);`,codeNote:z,task:`Lies den Code Zeile für Zeile: Welche Ausgabe erzeugt jede WriteLine-Zeile? Passe danach nur die zwei Zahlenwerte so an, dass 5 Tickets und 8,75 als Preis dargestellt werden.`,starter:`int tickets = 3;
decimal price = 12.50m;
System.Console.WriteLine(tickets);
System.Console.WriteLine(price);`,solution:`int tickets = 5;
decimal price = 8.75m;
System.Console.WriteLine(tickets);
System.Console.WriteLine(price);`,explanation:`Die erste WriteLine gibt den int-Wert von tickets aus, die zweite den decimal-Wert von price. Für die kleine Anpassung werden nur die Literale geändert: 5 bleibt ein int, 8.75m ist ein decimal-Literal (Punkt im Quelltext, Suffix m).`,question:`Welcher Wert passt direkt zu decimal price?`,choices:[`"8,75"`,`8.75m`,`"acht Euro"`],answer:1,feedback:`8.75m ist ein decimal-Wert. Die anderen Vorschläge sind Texte in Anführungszeichen und damit strings, keine Zahlen.`},{id:`text-values`,title:`Text zusammensetzen`,minutes:8,body:`Ein string kann einen Namen, einen Satz oder sogar gar keine Zeichen enthalten. Mit dem Pluszeichen setzt du zwei Texte zu einem neuen Text zusammen. Leerzeichen entstehen dabei nicht automatisch: Du schreibst sie ausdrücklich in einen der Texte. Der ursprüngliche Name bleibt erhalten. Du kannst das Ergebnis in einer weiteren Variable speichern. So bekommt jeder wichtige Zwischenstand einen verständlichen Namen, statt als lange Anweisung verborgen zu bleiben.`,why:`Zusammengesetzte Texte brauchst du für Begrüßungen, Beschriftungen und einfache Meldungen.`,code:`string name = "Ada";
string greeting = "Hallo " + name;
System.Console.WriteLine(greeting);`,codeNote:z,task:`Lies den Code und bestimme die Ausgabe. Welche Variable liefert welchen Teil des Textes? Ändere danach nur die Zusammensetzung so, dass "Ziel: Berlin" entsteht.`,starter:`string city = "Berlin";
string message = "Ziel: " + city;
System.Console.WriteLine(message);`,solution:`string city = "Berlin";
string message = "Ziel: " + city;
System.Console.WriteLine(message);`,explanation:`message entsteht aus zwei Teilen: dem festen Text "Ziel: " (inklusive Leerzeichen) und dem Wert von city. Das Plus verbindet beide zu einem neuen string; city selbst bleibt unverändert "Berlin".`,question:`Was ergibt "Hallo" + "Ada"?`,choices:[`Hallo Ada`,`Hallo+Ada`,`HalloAda`],answer:2,feedback:`Beim Zusammensetzen wird kein Leerzeichen ergänzt. Da "Hallo" ohne Leerzeichen endet und "Ada" ohne Leerzeichen beginnt, entsteht direkt "HalloAda".`},{id:`reassign-values`,title:`Einen Wert ändern`,minutes:8,body:`Eine Variable darf während des Programms einen neuen Wert erhalten. Bei ihrer ersten Anlage schreibst du den Datentyp dazu. Bei einer späteren Zuweisung verwendest du nur noch den Namen und das Gleichheitszeichen. Der alte Wert wird durch den neuen ersetzt. Bereits ausgegebene Zeilen ändern sich dadurch nicht rückwirkend. Lies das Beispiel deshalb von oben nach unten und überlege nach jeder Zeile, welcher Wert gerade in places gespeichert ist.`,why:`Programme müssen Zustände verändern können, beispielsweise einen Punktestand nach einer beantworteten Frage.`,code:`int places = 2;
System.Console.WriteLine(places);
places = 1;
System.Console.WriteLine(places);`,codeNote:z,task:`Lies den Ablauf von oben nach unten: Welchen Wert gibt die erste und welchen die zweite Ausgabe aus? Verfolge, wann die Zuweisung den gespeicherten Wert ersetzt.`,starter:`int places = 2;
System.Console.WriteLine(places);
places = 1;
System.Console.WriteLine(places);`,solution:`int places = 2;
System.Console.WriteLine(places);
places = 1;
System.Console.WriteLine(places);`,explanation:`Nach Zeile 1 ist places 2, daher gibt die erste Ausgabe 2 aus. Zeile 3 weist ohne neues "int" den Wert 1 zu und ersetzt damit 2. Die zweite Ausgabe liest den aktuellen Wert und zeigt 1; die erste Zeile auf dem Bildschirm bleibt davon unberührt.`,question:`Welcher Wert steht nach places = 1 in places?`,choices:[`1`,`2`,`Beide Werte gleichzeitig`],answer:0,feedback:`Eine neue Zuweisung ersetzt den vorherigen Wert der Variable. places kann zu jedem Zeitpunkt nur einen aktuellen Wert enthalten.`},{id:`arithmetic`,title:`Ergebnisse berechnen`,minutes:10,body:`Mit Zahlen kannst du rechnen: Plus addiert, Minus zieht ab, der Stern multipliziert und der Schrägstrich teilt. Klammern legen fest, welcher Teil zuerst berechnet wird. Ohne Klammern gilt wie in der Schule Punktrechnung vor Strichrechnung. Achte beim Teilen auf die Datentypen: Zwei int-Werte liefern wieder eine ganze Zahl, wobei Nachkommastellen abgeschnitten werden. Ein decimal-Wert erlaubt hier ein Ergebnis mit Nachkommastellen. Speichere das Ergebnis unter einem aussagekräftigen Namen.`,why:`Rechnen verbindet einzelne Angaben zu nützlichen Ergebnissen wie einem Gesamtpreis.`,code:`int count = 3;
decimal unitPrice = 2.50m;
decimal total = count * unitPrice;
System.Console.WriteLine(total);`,codeNote:z,task:`Lies den Code und bestimme, welchen Wert total erhält und was ausgegeben wird. Prüfe dabei, welche Variable die Anzahl und welche den Einzelpreis liefert.`,starter:`int count = 4;
decimal unitPrice = 1.80m;
decimal total = count * unitPrice;
System.Console.WriteLine(total);`,solution:`int count = 4;
decimal unitPrice = 1.80m;
decimal total = count * unitPrice;
System.Console.WriteLine(total);`,explanation:`count liefert die Menge (4), unitPrice den Einzelpreis (1.80m). Die Multiplikation berechnet 4 * 1.80m = 7.20m; genau dieser Wert wird in total gespeichert und ausgegeben. Die Darstellung der Dezimalstelle hängt von der lokalen Spracheinstellung ab.`,question:`Was ist das Ergebnis von 5 / 2 mit zwei int-Werten?`,choices:[`2,5`,`2`,`3`],answer:1,feedback:`Ganzzahlige Division schneidet den Nachkommateil ab: 5 / 2 ergibt 2. Erst ein decimal-Operand wie 5m / 2 liefert 2,5.`},{id:`string-interpolation`,title:`Werte in Texte einsetzen`,minutes:9,body:`Längere Ausgaben werden mit vielen Pluszeichen schnell unübersichtlich. Ein Dollarzeichen vor einem Text erlaubt die sogenannte Stringinterpolation. Innerhalb dieses Texts setzt du Variablennamen in geschweifte Klammern. C# ersetzt diese Stellen durch die jeweiligen Werte. Die übrigen Zeichen bleiben normaler Text. Mit einem Format wie F2 nach einem Doppelpunkt kannst du zwei Nachkommastellen anzeigen. Diese Formatierung verändert nur die Darstellung, nicht den gespeicherten Zahlenwert oder spätere Berechnungen.`,why:`Lesbare Ausgaben helfen Menschen, Zahlen sofort einem Produkt oder Ergebnis zuzuordnen.`,code:`string product = "Heft";
decimal price = 1.8m;
System.Console.WriteLine($"{product}: {price:F2} EUR");`,codeNote:z,task:`Lies den Code und sage voraus, welcher vollständige Satz ausgegeben wird. Achte darauf, welcher Wert in welchen Platzhalter gehört und was F2 an der Darstellung ändert.`,starter:`string name = "Ada";
int points = 12;
System.Console.WriteLine($"{name} hat {points} Punkte.");`,solution:`string name = "Ada";
int points = 12;
System.Console.WriteLine($"{name} hat {points} Punkte.");`,explanation:`Das führende $ aktiviert die Interpolation. {name} wird durch "Ada" ersetzt, {points} durch 12; der restliche Text bleibt unverändert. Die Ausgabe lautet daher: Ada hat 12 Punkte.`,question:`Was bewirkt F2 bei der Ausgabe eines decimal-Werts?`,choices:[`Es verdoppelt den Wert`,`Es ändert den Datentyp`,`Es zeigt zwei Nachkommastellen`],answer:2,feedback:`F2 ist eine Darstellungsvorgabe für die Ausgabe. Der gespeicherte decimal-Wert selbst bleibt unverändert und kann weiterberechnet werden.`},{id:`booleans-comparisons`,title:`Wahr oder falsch?`,minutes:9,body:`Der Datentyp bool kennt genau zwei Werte: true für wahr und false für falsch. Ein Vergleich erzeugt einen solchen Wahrheitswert. Mit >= prüfst du, ob eine Zahl mindestens so groß wie eine andere ist. Mit == vergleichst du zwei Werte auf Gleichheit. Das einzelne = hat eine andere Aufgabe: Es weist einen Wert zu. Speichere einen Vergleich zunächst in einer benannten Variable, damit du die Bedeutung der Prüfung leicht lesen kannst.`,why:`Vergleiche bilden Entscheidungen ab, etwa ob genügend Plätze oder Punkte vorhanden sind.`,code:`int age = 18;
bool isAdult = age >= 18;
System.Console.WriteLine(isAdult);`,codeNote:z,task:`Lies den Code und bestimme den Wert von available. Welcher Vergleich wird ausgewertet, und warum ist das Ergebnis true oder false?`,starter:`int stock = 3;
bool available = stock > 0;
System.Console.WriteLine(available);`,solution:`int stock = 3;
bool available = stock > 0;
System.Console.WriteLine(available);`,explanation:`Der Ausdruck stock > 0 vergleicht 3 mit 0. Da 3 größer als 0 ist, ergibt der Vergleich true; genau dieser bool-Wert wird in available gespeichert und ausgegeben.`,question:`Welches Zeichenpaar prüft Gleichheit?`,choices:[`==`,`=`,`>=`],answer:0,feedback:`== vergleicht zwei Werte auf Gleichheit. Das einzelne = weist einen Wert zu, und >= prüft auf "größer oder gleich".`},{id:`conditional-if`,title:`Eine Bedingung verwenden`,minutes:10,body:`Mit if führst du bestimmte Anweisungen nur dann aus, wenn eine Bedingung wahr ist. Die Bedingung steht in runden Klammern und muss einen bool-Wert ergeben. Geschweifte Klammern umschließen die Anweisungen, die dazugehören. Ist die Bedingung falsch, überspringt das Programm diesen Block. Danach geht es mit der nächsten Anweisung weiter. Einrückungen zeigen die Zugehörigkeit für Menschen; die geschweiften Klammern legen sie für C# fest. Verwende deshalb beides konsequent.`,why:`Bedingte Aktionen verhindern, dass beispielsweise eine Warnung auch bei ausreichendem Vorrat erscheint.`,code:`int stock = 2;
if (stock < 3)
{
    System.Console.WriteLine("Bald nachbestellen.");
}
System.Console.WriteLine("Prüfung beendet.");`,codeNote:z,task:`Lies den Code und bestimme, welche Zeilen bei points = 12 ausgeführt werden. Was würde sich ändern, wenn points 9 wäre? Passe nur die Bedingung so an, dass sie die Regel "mindestens zehn" ausdrückt.`,starter:`int points = 12;
if (points >= 10)
{
    System.Console.WriteLine("Ziel erreicht!");
}`,solution:`int points = 12;
if (points >= 10)
{
    System.Console.WriteLine("Ziel erreicht!");
}`,explanation:`Die Bedingung points >= 10 wird für 12 zu true, daher wird der Block ausgeführt und "Ziel erreicht!" ausgegeben. Bei 9 wäre der Vergleich false und der if-Block würde übersprungen; das Programm liefe danach normal weiter.`,question:`Was passiert bei einer falschen if-Bedingung?`,choices:[`Das Programm wird immer beendet`,`Der zugehörige Block wird übersprungen`,`Der Block läuft zweimal`],answer:1,feedback:`Nur der zugehörige Block entfällt. Anweisungen nach dem if laufen unabhängig davon weiter, sofern sie nicht selbst bedingt sind.`},{id:`conditional-else`,title:`Zwischen zwei Wegen wählen`,minutes:10,body:`Manchmal soll auch dann etwas passieren, wenn eine Bedingung falsch ist. Dafür ergänzt du nach dem if-Block einen else-Block. Von diesen beiden Blöcken wird genau einer ausgeführt. Du brauchst die umgekehrte Bedingung nicht noch einmal aufzuschreiben. Überlege zuerst, welche zwei Fälle fachlich vorkommen, und benenne sie in verständlichen Ausgaben. Anschließend prüfst du einen Wert für jeden Fall, damit du beide Wege deines Programms bewusst kennenlernst und nachvollziehen kannst.`,why:`Zwei klare Wege geben Nutzern auch bei einem nicht erfüllten Wunsch eine hilfreiche Rückmeldung.`,code:`int seats = 0;
if (seats > 0)
{
    System.Console.WriteLine("Buchung möglich.");
}
else
{
    System.Console.WriteLine("Ausgebucht.");
}`,codeNote:z,task:`Lies den Code und bestimme, welcher Zweig bei temperature = -2 ausgeführt wird. Welcher Zweig liefe bei 5 oder bei 0? Verfolge die Bedingung, ohne neue Logik zu bauen.`,starter:`int temperature = -2;
if (temperature < 0)
{
    System.Console.WriteLine("Frost");
}
else
{
    System.Console.WriteLine("Kein Frost");
}`,solution:`int temperature = -2;
if (temperature < 0)
{
    System.Console.WriteLine("Frost");
}
else
{
    System.Console.WriteLine("Kein Frost");
}`,explanation:`Bei -2 ist temperature < 0 wahr, also läuft der if-Block und gibt "Frost" aus. Bei 5 ist die Bedingung falsch; bei 0 ebenfalls (0 ist nicht kleiner als 0). In beiden Fällen läuft der else-Block und gibt "Kein Frost" aus.`,question:`Wann läuft der else-Block?`,choices:[`Immer nach dem if-Block`,`Nur wenn das Programm fehlschlägt`,`Wenn die if-Bedingung falsch ist`],answer:2,feedback:`else ist der alternative Weg, wenn die if-Bedingung falsch ist. Es läuft nie zusätzlich zum if-Block und auch nicht "immer danach".`},{id:`boolean-rules`,title:`Bedingungen verbinden`,minutes:11,body:`Entscheidungen hängen oft von mehreren Angaben ab. Mit && verknüpfst du Bedingungen durch „und“: Beide müssen wahr sein. Mit || bedeutet die Verknüpfung „oder“: Mindestens eine muss wahr sein. Ein Ausrufezeichen kehrt einen bool-Wert um. Verwende sprechende Namen und bei gemischten Regeln Klammern, damit die Absicht erkennbar bleibt. C# prüft die rechte Seite von && oder || nur, wenn sie für das Ergebnis noch gebraucht wird.`,why:`Zusammengesetzte Regeln beschreiben praktische Voraussetzungen wie vorhandene Plätze und eine gültige Anmeldung.`,code:`bool hasTicket = true;
bool isBlocked = false;
if (hasTicket && !isBlocked)
{
    System.Console.WriteLine("Willkommen!");
}`,codeNote:z,task:`Lies den Code und bestimme den Wert von getsDiscount. Welcher Teil macht das Ergebnis wahr, und würde es auch stimmen, wenn beide Werte true wären?`,starter:`bool isMember = false;
bool hasVoucher = true;
bool getsDiscount = isMember || hasVoucher;
System.Console.WriteLine(getsDiscount);`,solution:`bool isMember = false;
bool hasVoucher = true;
bool getsDiscount = isMember || hasVoucher;
System.Console.WriteLine(getsDiscount);`,explanation:`isMember ist false, hasVoucher ist true. Bei || genügt ein wahrer Teil, daher ist getsDiscount true. Auch wenn beide true wären, bliebe das Ergebnis true, weil "oder" mindestens einen wahren Wert verlangt.`,question:`Wann liefert a && b den Wert true?`,choices:[`Wenn beide wahr sind`,`Wenn genau einer wahr ist`,`Wenn beide falsch sind`],answer:0,feedback:`Das logische Und (&&) verlangt, dass beide Seiten wahr sind. Für "mindestens eine Seite wahr" verwendest du ||.`},{id:`arrays`,title:`Mehrere Werte aufbewahren`,minutes:10,body:`Ein Array speichert mehrere Werte desselben Typs unter einem gemeinsamen Namen. string[] bezeichnet ein Array aus Texten. Die Werte im Beispiel stehen zwischen geschweiften Klammern und werden durch Kommas getrennt. Über einen Index in eckigen Klammern greifst du auf einen einzelnen Eintrag zu. Die Zählung beginnt bei null. Length nennt die Anzahl der Einträge. Ein Array hat nach seiner Erstellung eine feste Länge; seine einzelnen Einträge können dennoch geändert werden.`,why:`Eine Sammlung ersetzt viele ähnlich benannte Variablen und hält zusammengehörige Daten beieinander.`,code:`string[] names = { "Ada", "Sam", "Mia" };
System.Console.WriteLine(names[0]);
System.Console.WriteLine(names.Length);`,codeNote:z,task:`Lies den Code und bestimme: Welcher Eintrag steht an Index 1, und was wird ausgegeben? Verfolge auch, dass die Länge des Arrays gleich bleibt.`,starter:`string[] shopping = { "Milch", "Reis", "Äpfel" };
shopping[1] = "Brot";
System.Console.WriteLine(shopping[1]);
System.Console.WriteLine(shopping.Length);`,solution:`string[] shopping = { "Milch", "Reis", "Äpfel" };
shopping[1] = "Brot";
System.Console.WriteLine(shopping[1]);
System.Console.WriteLine(shopping.Length);`,explanation:`Index 0 ist "Milch", Index 1 ist zunächst "Reis" und wird dann durch "Brot" ersetzt. Die Ausgabe zeigt daher "Brot" und danach 3. Der Wert am Index ändert sich, aber die feste Länge des Arrays bleibt drei.`,question:`Welcher Index bezeichnet den ersten Eintrag?`,choices:[`1`,`0`,`Die Länge des Arrays`],answer:1,feedback:`Arrays beginnen bei Index 0. Bei drei Einträgen sind die gültigen Indizes 0, 1 und 2; Length ist 3, aber kein Index.`},{id:`foreach`,title:`Jeden Eintrag bearbeiten`,minutes:11,body:`Mit foreach besuchst du jeden Eintrag einer Sammlung nacheinander. In den runden Klammern gibst du den Typ und einen Namen für den aktuellen Eintrag an. Hinter in steht die Sammlung. Der Block wird für jeden Eintrag einmal ausgeführt, bei einem leeren Array gar nicht. Du musst keinen Index verwalten. Eine außerhalb angelegte Variable kann Ergebnisse sammeln. Verändere zunächst nur diese Ergebnisvariable und lasse die durchlaufene Sammlung während der Schleife unverändert.`,why:`Schleifen erledigen wiederkehrende Arbeit für beliebig viele Einträge ohne kopierte Anweisungen.`,code:`string[] names = { "Ada", "Sam" };
foreach (string name in names)
{
    System.Console.WriteLine($"Hallo {name}!");
}`,codeNote:z,task:`Lies den Code und verfolge total Durchlauf für Durchlauf. Welcher Wert steht nach jedem Eintrag in total, und was wird am Ende ausgegeben?`,starter:`int[] prices = { 2, 4, 3 };
int total = 0;
foreach (int price in prices)
{
    total = total + price;
}
System.Console.WriteLine(total);`,solution:`int[] prices = { 2, 4, 3 };
int total = 0;
foreach (int price in prices)
{
    total = total + price;
}
System.Console.WriteLine(total);`,explanation:`total startet bei 0. 1. Durchlauf: price ist 2, total wird 2. 2. Durchlauf: price ist 4, total wird 6. 3. Durchlauf: price ist 3, total wird 9. Nach der Schleife gibt WriteLine 9 aus.`,question:`Wie oft läuft der Block bei einem leeren Array?`,choices:[`Einmal`,`Unendlich oft`,`Keinmal`],answer:2,feedback:`foreach führt seinen Block genau einmal pro vorhandenem Eintrag aus. Ist die Sammlung leer, gibt es keinen Durchlauf und der Block wird übersprungen.`},{id:`first-functions`,title:`Eine eigene Funktion schreiben`,minutes:12,body:`Eine Funktion fasst Anweisungen unter einem Namen zusammen. Bisher hast du mit WriteLine bereits eine bereitgestellte Funktion verwendet. Jetzt definierst du selbst eine kleine lokale Funktion in Program.cs. void bedeutet, dass sie keinen Ergebniswert zurückgibt. Die leeren runden Klammern zeigen, dass sie keine Eingabewerte erwartet. Erst ein Aufruf führt ihren Block aus. Die Definition allein erzeugt keine Ausgabe. Du kannst dieselbe Funktion mehrfach aufrufen und Änderungen zentral an einer Stelle vornehmen.`,why:`Ein benannter Arbeitsschritt vermeidet Wiederholung und macht den Ablauf deines Programms leichter lesbar.`,code:`ShowWelcome();
ShowWelcome();

void ShowWelcome()
{
    System.Console.WriteLine("Willkommen im Lernatelier!");
}`,codeNote:z+` ShowWelcome ist eine lokale Funktion im Top-Level-Programm.`,task:`Lies den Code und bestimme: Wo steht die Definition, wo der Aufruf? Wie oft wird die Ausgabe erscheinen? Wenn du willst, ändere nur den Text in der Ausgabe als kleine Probe.`,starter:`ShowMenu();

void ShowMenu()
{
    System.Console.WriteLine("1: Start");
}`,solution:`ShowMenu();

void ShowMenu()
{
    System.Console.WriteLine("1: Start");
}`,explanation:`Die Definition steht im Block von ShowMenu, wird aber erst beim Aufruf ShowMenu(); ausgeführt. Da es nur einen Aufruf gibt, erscheint "1: Start" genau einmal. Die Definition allein würde keine Ausgabe erzeugen.`,question:`Was bedeutet void?`,choices:[`Die Funktion gibt keinen Ergebniswert zurück`,`Die Funktion darf nichts ausgeben`,`Die Funktion läuft automatisch`],answer:0,feedback:`Eine void-Funktion kann etwas ausgeben, liefert dem Aufrufer aber keinen Rückgabewert. Sie läuft außerdem nur, wenn sie aufgerufen wird.`},{id:`parameters-return-values`,title:`Eingaben und Ergebnisse einer Funktion`,minutes:14,body:`Parameter geben einer Funktion die Werte, mit denen sie arbeiten soll. Du deklarierst sie mit Typ und Namen in den runden Klammern. Beim Aufruf übergibst du passende Argumente. Statt void steht vor dem Funktionsnamen nun der Typ des Ergebnisses. return liefert diesen Wert zurück und beendet den Funktionsaufruf. Der Aufrufer kann das Ergebnis speichern oder ausgeben. So bleibt die Berechnung unabhängig davon, wie du ihr Ergebnis später darstellen oder weiterverwenden möchtest.`,why:`Eine Berechnung mit klaren Eingaben und einem Ergebnis lässt sich leicht wiederverwenden und prüfen.`,code:`int total = Add(3, 4);
System.Console.WriteLine(total);

int Add(int left, int right)
{
    return left + right;
}`,codeNote:z,task:`Lies den Code: Welcher Wert wird an Double übergeben, was berechnet return, und was landet bei WriteLine? Verfolge den Datenfluss vom Aufruf zum Ergebnis.`,starter:`System.Console.WriteLine(Double(6));

int Double(int value)
{
    return value * 2;
}`,solution:`System.Console.WriteLine(Double(6));

int Double(int value)
{
    return value * 2;
}`,explanation:`Beim Aufruf Double(6) erhält der Parameter value den Wert 6. Der Ausdruck value * 2 ergibt 12. return gibt 12 an den Aufrufer zurück, und WriteLine gibt genau diesen Rückgabewert aus.`,question:`Was macht return value * 2?`,choices:[`Es druckt den Wert direkt`,`Es liefert das berechnete Ergebnis zurück`,`Es ruft die Funktion erneut auf`],answer:1,feedback:`return gibt dem Aufrufer einen Wert zurück und beendet den Funktionsaufruf. Die Konsolenausgabe entsteht hier erst, weil der Aufrufer WriteLine den Rückgabewert erhält.`}]},{id:`core`,title:`Daten und Regeln in C#`,level:`Aufbau`,icon:`🧩`,description:`Klassen, Records, fehlende Werte und Sammlungen für kleine, verständliche Anwendungen.`,lessons:[{id:`classes-and-objects`,title:`Zusammengehörige Daten als Klasse`,minutes:15,body:`Eine Klasse beschreibt, welche Daten und welches Verhalten ein Objekt besitzt. Ein Objekt ist ein konkretes Exemplar dieser Beschreibung. Mit new erzeugst du eines. Eine Property stellt einen benannten Wert bereit; get erlaubt das Lesen und set das Ändern. public macht die Property von außen erreichbar. Im Beispiel erhält der Name einen leeren Text als Anfangswert. Die Klassendefinition steht nach den ausführbaren Top-Level-Anweisungen. Eine zweite Instanz kann unabhängig einen anderen Namen speichern.`,why:`Klassen bündeln Angaben, die fachlich zu einer Person, Bestellung oder Aufgabe gehören.`,code:`Person person = new Person();
person.Name = "Ada";
System.Console.WriteLine(person.Name);

class Person
{
    public string Name { get; set; } = "";
}`,codeNote:z+` Typdefinitionen stehen in diesem einzelnen Beispiel am Dateiende.`,task:`Lies den Code und verfolge die Daten: Welches Objekt wird erzeugt, welche Property wird gesetzt, und welcher Wert wird ausgegeben? Erkenne auch, wo Typ und wo Instanzname stehen.`,starter:`Book book = new Book();
book.Title = "C# entdecken";
System.Console.WriteLine(book.Title);

class Book
{
    public string Title { get; set; } = "";
}`,solution:`Book book = new Book();
book.Title = "C# entdecken";
System.Console.WriteLine(book.Title);

class Book
{
    public string Title { get; set; } = "";
}`,explanation:`new Book() erzeugt ein konkretes Objekt vom Typ Book. Die Variable book verweist darauf. book.Title = "C# entdecken" setzt die Property, und WriteLine(book.Title) liest denselben Wert wieder aus. Book ist der Typ, book die konkrete Instanz.`,question:`Was erzeugt new Book()?`,choices:[`Eine neue Quellcodedatei`,`Einen neuen Datentyp`,`Eine Instanz der Klasse Book`],answer:2,feedback:`Die Klasse beschreibt die Form (den Typ). new Book() erzeugt daraus ein konkretes Objekt, also eine Instanz.`},{id:`constructors-and-methods`,title:`Objekte mit Regeln bauen`,minutes:17,body:`Ein Konstruktor läuft beim Erzeugen eines Objekts und nimmt dessen Anfangswerte entgegen. Er trägt den Namen der Klasse und hat keinen Rückgabetyp. Methoden sind Funktionen, die zu einem Typ gehören. Zusammen können sie verhindern, dass wichtige Änderungen beliebig verstreut stattfinden. private set erlaubt eine Änderung der Property nur innerhalb der Klasse. Unser Zähler bekommt einen Startwert und wird anschließend über eine benannte Methode erhöht. Dadurch ist seine vorgesehene Verwendung klar erkennbar.`,why:`Ein begrenzter Zugriff auf Zustände schützt Regeln und erleichtert spätere Änderungen an deren Umsetzung.`,code:`Counter counter = new Counter(2);
counter.Increment();
System.Console.WriteLine(counter.Value);

class Counter
{
    public int Value { get; private set; }
    public Counter(int start) { Value = start; }
    public void Increment() { Value = Value + 1; }
}`,codeNote:z,task:`Lies den Code und verfolge den Zustand von counter: Welcher Wert entsteht im Konstruktor, was ändert jeder Increment-Aufruf, und was wird ausgegeben? Achte auch darauf, warum Value nicht von außen gesetzt wird.`,starter:`Counter counter = new Counter(0);
counter.Increment();
counter.Increment();
System.Console.WriteLine(counter.Value);

class Counter
{
    public int Value { get; private set; }
    public Counter(int start) { Value = start; }
    public void Increment() { Value = Value + 1; }
}`,solution:`Counter counter = new Counter(0);
counter.Increment();
counter.Increment();
System.Console.WriteLine(counter.Value);

class Counter
{
    public int Value { get; private set; }
    public Counter(int start) { Value = start; }
    public void Increment() { Value = Value + 1; }
}`,explanation:`Der Konstruktor setzt Value beim Erzeugen auf 0. Der erste Increment erhöht auf 1, der zweite auf 2. WriteLine gibt 2 aus. Weil der Setter private ist, kann nur Code innerhalb von Counter Value ändern; von außen ist die Methode Increment der vorgesehene Weg.`,question:`Was bedeutet private set an einer öffentlichen Property?`,choices:[`Von außen lesbar, nur innerhalb der Klasse setzbar`,`Überall frei veränderbar`,`Nirgendwo lesbar`],answer:0,feedback:`Der öffentliche Getter erlaubt das Lesen von außen. Der private Setter begrenzt Änderungen auf die Klasse selbst, hier über Increment().`},{id:`records-and-value-equality`,title:`Datenwerte mit Records beschreiben`,minutes:14,body:`Ein record eignet sich für Daten, deren Inhalt im Vordergrund steht. Die kurze Schreibweise im Beispiel erzeugt einen Konstruktor und passende Properties. Zwei solche Records vergleichen ihre enthaltenen Werte statt nur ihre Objektidentität. Mit with erzeugst du eine Kopie, in der ausgewählte Properties andere Werte erhalten. Das Original bleibt dabei erhalten. Diese Kopie ist flach: Enthaltene veränderbare Objekte würden weiterhin gemeinsam verwendet. Unsere einfachen Text- und Zahlenwerte machen diesen Unterschied zunächst überschaubar.`,why:`Records helfen, Datenstände nachvollziehbar weiterzugeben und Änderungen als neue Werte auszudrücken.`,code:`Product original = new Product("Heft", 2m);
Product reduced = original with { Price = 1.50m };
System.Console.WriteLine($"{original.Price} / {reduced.Price}");

record Product(string Name, decimal Price);`,codeNote:z+` Die positionale Record-Deklaration erzeugt init-Properties; with erstellt hier eine neue Instanz.`,task:`Lies den Code und bestimme die Ausgabe. Welche Werte haben first.City und second.City nach dem with-Ausdruck, und warum bleibt das Original unverändert?`,starter:`Address first = new Address("Berlin");
Address second = first with { City = "Bonn" };
System.Console.WriteLine($"{first.City} / {second.City}");

record Address(string City);`,solution:`Address first = new Address("Berlin");
Address second = first with { City = "Bonn" };
System.Console.WriteLine($"{first.City} / {second.City}");

record Address(string City);`,explanation:`with erzeugt eine neue Record-Instanz auf Basis von first, setzt dort City auf "Bonn" und weist sie second zu. first bleibt unverändert mit City "Berlin". Die Ausgabe ist deshalb "Berlin / Bonn".`,question:`Was passiert beim gezeigten with-Ausdruck?`,choices:[`Das Original wird überschrieben`,`Eine Kopie mit geändertem Wert entsteht`,`Alle enthaltenen Objekte werden tief kopiert`],answer:1,feedback:`with erstellt eine flache Kopie mit den angegebenen Änderungen. Das Original bleibt unverändert; "tief kopiert" wäre etwas anderes.`},{id:`nullable-values`,title:`Fehlende Werte ausdrücklich behandeln`,minutes:15,body:`Nicht jede Information ist vorhanden. null bedeutet, dass kein Objektwert vorliegt; es ist nicht dasselbe wie ein leerer Text. Mit aktivierten Nullable-Hinweisen kennzeichnet string? einen Text, der fehlen darf. Der Operator ?? liefert einen Ersatz, wenn links null steht. Mit ?. greifst du nur dann auf ein Mitglied zu, wenn ein Objekt vorhanden ist. Die Hinweise des Compilers helfen beim Prüfen, ersetzen aber keine sinnvolle Entscheidung darüber, was ein fehlender Wert fachlich bedeutet.`,why:`Explizit behandelte Lücken vermeiden überraschende Fehler und irreführende Standardwerte.`,code:`#nullable enable
string? destination = null;
string label = destination ?? "Noch offen";
System.Console.WriteLine(label);
System.Console.WriteLine(destination?.Length ?? 0);`,codeNote:z+` #nullable enable aktiviert Nullable-Analyse ausdrücklich für diese Datei.`,task:`Lies den Code und bestimme beide Ausgaben. Was liefert ??, was liefert ?. bei einem null-Wert, und ändert sich destination selbst?`,starter:`#nullable enable
string? destination = null;
string label = destination ?? "Noch offen";
System.Console.WriteLine(label);
System.Console.WriteLine(destination?.Length ?? 0);`,solution:`#nullable enable
string? destination = null;
string label = destination ?? "Noch offen";
System.Console.WriteLine(label);
System.Console.WriteLine(destination?.Length ?? 0);`,explanation:`destination ist null. Daher wählt ?? den Ersatz "Noch offen" (erste Ausgabe). destination?.Length greift nicht auf Length zu, sondern ergibt null; danach liefert ?? 0 (zweite Ausgabe). destination selbst bleibt null, weil beide Ausdrücke nur lesen.`,question:`Wann liefert destination ?? "Noch offen" den Ersatz?`,choices:[`Bei jedem leeren Text`,`Bei jedem kurzen Namen`,`Wenn destination null ist`],answer:2,feedback:`?? prüft ausschließlich auf null. Ein leerer Text "" ist ein vorhandener Wert und würde nicht durch den Ersatz ersetzt.`},{id:`generic-lists`,title:`Wachsende Sammlungen mit List`,minutes:14,body:`Ein Array hat eine feste Länge. List<T> ist dagegen eine Sammlung, der du Einträge hinzufügen und aus der du Einträge entfernen kannst. Das T steht für den gewünschten Elementtyp, etwa string. Add hängt einen Eintrag an, Count nennt die aktuelle Anzahl. Mit foreach kannst du die Liste wie ein Array durchlaufen. Die using-Anweisung am Dateianfang macht Typnamen aus einem Namensraum direkt verfügbar. Verändere die Liste nicht während eines laufenden foreach-Durchlaufs.`,why:`Listen passen zu Einkaufszetteln und Aufgaben, deren Anzahl erst während der Nutzung entsteht.`,code:`using System.Collections.Generic;

List<string> tasks = new List<string>();
tasks.Add("Lesen");
tasks.Add("Üben");
System.Console.WriteLine(tasks.Count);
foreach (string task in tasks)
{
    System.Console.WriteLine(task);
}`,codeNote:z+` using System.Collections.Generic importiert Namen; es lädt kein zusätzliches Paket.`,task:`Lies den Code und bestimme: Wie viele Einträge enthält die Liste nach den beiden Add-Aufrufen, und in welcher Reihenfolge gibt foreach sie aus?`,starter:`using System.Collections.Generic;

List<string> tasks = new List<string> { "Lesen", "Üben" };
tasks.Add("Testen");
System.Console.WriteLine(tasks.Count);
foreach (string task in tasks)
{
    System.Console.WriteLine(task);
}`,solution:`using System.Collections.Generic;

List<string> tasks = new List<string> { "Lesen", "Üben" };
tasks.Add("Testen");
System.Console.WriteLine(tasks.Count);
foreach (string task in tasks)
{
    System.Console.WriteLine(task);
}`,explanation:`Die Liste startet mit zwei Einträgen ("Lesen", "Üben"). Add("Testen") hängt einen dritten Eintrag hinten an. Count ist danach 3, und foreach gibt die Einträge in derselben Reihenfolge aus: Lesen, Üben, Testen.`,question:`Welche Eigenschaft liefert die Anzahl einer List<string>?`,choices:[`Count`,`Length`,`Size()`],answer:0,feedback:`List<T> verwendet Count für die aktuelle Anzahl. Arrays und strings verwenden dagegen Length.`},{id:`dictionary-lookup`,title:`Werte über Schlüssel finden`,minutes:15,body:`Ein Dictionary ordnet jedem eindeutigen Schlüssel einen Wert zu. In Dictionary<string, int> ist der Schlüssel ein Text und der Wert eine ganze Zahl. Du suchst damit nach einem Begriff statt nach einer Position. TryGetValue prüft, ob der Schlüssel vorhanden ist, und stellt bei Erfolg den gefundenen Wert über out bereit. So behandelst du unbekannte Schlüssel ohne Ausnahme. Ein direkter Zugriff mit eckigen Klammern setzt dagegen voraus, dass der gesuchte Schlüssel existiert.`,why:`Nachschlagetabellen machen Zuordnungen wie Artikel zu Bestand oder Kürzel zu Beschreibung direkt zugänglich.`,code:`using System.Collections.Generic;

Dictionary<string, int> stock = new Dictionary<string, int>();
stock["Heft"] = 4;
if (stock.TryGetValue("Heft", out int count))
{
    System.Console.WriteLine(count);
}`,codeNote:z,task:`Lies den Code und bestimme: Welcher Zweig wird für den Schlüssel "Stift" ausgeführt, und warum? Verfolge, was TryGetValue zurückgibt und was mit count passiert.`,starter:`using System.Collections.Generic;

Dictionary<string, int> stock = new Dictionary<string, int> { ["Heft"] = 4 };
if (stock.TryGetValue("Stift", out int count))
{
    System.Console.WriteLine(count);
}
else
{
    System.Console.WriteLine("Unbekannt");
}`,solution:`using System.Collections.Generic;

Dictionary<string, int> stock = new Dictionary<string, int> { ["Heft"] = 4 };
if (stock.TryGetValue("Stift", out int count))
{
    System.Console.WriteLine(count);
}
else
{
    System.Console.WriteLine("Unbekannt");
}`,explanation:`Das Dictionary enthält nur den Schlüssel "Heft". Für "Stift" liefert TryGetValue false und setzt keinen nutzbaren Trefferwert. Deshalb wird der if-Block übersprungen und der else-Block gibt "Unbekannt" aus. Ein direkter Zugriff stock["Stift"] würde hier eine Ausnahme auslösen.`,question:`Warum eignet sich TryGetValue für unbekannte Schlüssel?`,choices:[`Es fügt jeden gesuchten Schlüssel hinzu`,`Es meldet das Fehlen mit false`,`Es sortiert das Dictionary`],answer:1,feedback:`TryGetValue prüft nur und meldet per bool, ob der Schlüssel vorhanden ist. Es verändert das Dictionary nicht und vermeidet eine Ausnahme bei fehlenden Schlüsseln.`},{id:`exceptions-and-validation`,title:`Ungültige Eingaben und Ausnahmen`,minutes:17,body:`Nicht jeder Text lässt sich als Zahl lesen. Für erwartbare ungültige Eingaben ist int.TryParse praktisch: Es meldet Erfolg oder Misserfolg als bool. Parse wirft dagegen bei ungeeignetem Text eine FormatException. Eine Ausnahme unterbricht den normalen Ablauf. Mit try und einem passenden catch behandelst du einen solchen Fall bewusst. Fange nicht pauschal alles ab, um anschließend einen scheinbar erfolgreichen Wert auszugeben. Die Fehlermeldung soll erklären, was fehlgeschlagen ist und wie es weitergehen kann.`,why:`Saubere Fehlerbehandlung unterscheidet korrigierbare Eingaben von unerwarteten Programmfehlern.`,code:`try
{
    int count = int.Parse("drei");
    System.Console.WriteLine(count);
}
catch (System.FormatException)
{
    System.Console.WriteLine("Bitte eine ganze Zahl eingeben.");
}`,codeNote:z+` FormatException gehört zu .NET. Die Übung verwendet TryParse für diesen erwartbaren Eingabefehler.`,task:`Lies den Code und bestimme: Welcher Zweig läuft bei input "12x", und warum? Vergleiche gedanklich mit Parse: Wo würde dort der Ablauf unterbrochen?`,starter:`string input = "12x";
if (int.TryParse(input, out int count))
{
    System.Console.WriteLine(count);
}
else
{
    System.Console.WriteLine("Ungültige Zahl");
}`,solution:`string input = "12x";
if (int.TryParse(input, out int count))
{
    System.Console.WriteLine(count);
}
else
{
    System.Console.WriteLine("Ungültige Zahl");
}`,explanation:`"12x" ist keine ganze Zahl. TryParse liefert deshalb false und schreibt keinen gültigen Ergebniswert für den Erfolgsfall; der else-Zweig läuft und gibt "Ungültige Zahl" aus. int.Parse("12x") würde stattdessen eine FormatException werfen und den normalen Ablauf unterbrechen.`,question:`Was passt am besten zu erwartbar ungültigen Zahleneingaben?`,choices:[`Jeden Fehler ignorieren`,`Immer 0 als Erfolg ausgeben`,`TryParse und beide Ergebnisse behandeln`],answer:2,feedback:`TryParse macht einen erwartbaren Eingabefehler zu einem normalen, prüfbaren Ergebnis. So behandelst du Erfolg und Fehlschlag ausdrücklich, statt Fehler zu verstecken oder falsche Werte auszugeben.`},{id:`linq-filter-and-project`,title:`Sammlungen mit LINQ abfragen`,minutes:18,body:`LINQ bietet benannte Operationen für Sammlungen. Where wählt passende Elemente aus, Select formt jedes ausgewählte Element in einen anderen Wert um. Der Ausdruck price => price >= 10 ist eine kleine namenlose Funktion: Links steht ihr Parameter, rechts ihr Ergebnis. Viele LINQ-Abfragen werden erst beim Durchlaufen ausgewertet. ToArray führt die Abfrage sofort aus und speichert die Ergebnisse in einem Array. Das hilft, wenn du einen festen Stand mehrfach verwenden möchtest.`,why:`Filter und Umformungen drücken Datenfragen oft verständlicher aus als mehrere verschachtelte Schleifen.`,code:`using System.Linq;

int[] prices = { 5, 12, 20 };
string[] labels = prices
    .Where(price => price >= 10)
    .Select(price => $"{price} EUR")
    .ToArray();
foreach (string label in labels)
{
    System.Console.WriteLine(label);
}`,codeNote:z+` System.Linq ist Teil der .NET-Bibliothek; kein externes Paket erforderlich.`,task:`Lies die Abfrage Schritt für Schritt: Welche Werte lässt Where durch, was macht Select aus ihnen, und was enthält selected am Ende?`,starter:`using System.Linq;

int[] numbers = { 1, 4, 2, 7 };
int[] selected = numbers
    .Where(number => number > 3)
    .ToArray();
System.Console.WriteLine(string.Join(", ", selected));`,solution:`using System.Linq;

int[] numbers = { 1, 4, 2, 7 };
int[] selected = numbers
    .Where(number => number > 3)
    .ToArray();
System.Console.WriteLine(string.Join(", ", selected));`,explanation:`Where prüft jedes Element: 1 > 3 ist falsch, 4 > 3 wahr, 2 > 3 falsch, 7 > 3 wahr. Übrig bleiben 4 und 7. ToArray führt die Abfrage sofort aus und speichert genau diese beiden Werte in einem neuen Array; numbers bleibt unverändert.`,question:`Was bewirkt ToArray am Ende dieser Abfrage?`,choices:[`Es wertet die Abfrage aus und speichert die Ergebnisse`,`Es löscht das ursprüngliche Array`,`Es verschiebt die Auswertung bis zur Ausgabe`],answer:0,feedback:`ToArray materialisiert die Abfrage sofort in einem neuen Array. Das ursprüngliche Array bleibt unverändert; ohne Materialisierung würden viele LINQ-Abfragen erst beim Durchlaufen ausgewertet.`}]},{id:`runtime`,title:`Programme außerhalb des Beispiels`,level:`Praxis`,icon:`⚙️`,description:`Die .NET-Laufzeit verstehen, Dateien nutzen und asynchrone Arbeit gezielt steuern.`,lessons:[{id:`dotnet-build-and-runtime`,title:`Vom Quelltext zum laufenden Programm`,minutes:14,body:`C# ist die Sprache, .NET stellt unter anderem Laufzeit und Standardbibliothek bereit. Das SDK enthält Werkzeuge zum Erstellen und Bauen eines Projekts. dotnet build prüft und übersetzt den Quelltext. dotnet run baut normalerweise bei Bedarf und startet die Anwendung. Ein Übersetzungsfehler verhindert diesen Start; ein Laufzeitfehler tritt erst während der Ausführung auf. Die ausgegebene Versionsnummer gehört zur tatsächlich verwendeten Laufzeit. Sie muss nicht mit der Versionsnummer deiner eingestellten C#-Sprache übereinstimmen.`,why:`Diese Unterscheidung hilft dir, Fehlermeldungen an der richtigen Stelle zu untersuchen.`,code:`System.Console.WriteLine("Das Programm läuft.");
System.Console.WriteLine($"Laufzeit: {System.Environment.Version}");`,codeNote:z+` „dotnet build“ und „dotnet run“ sind Terminalbefehle, kein C#-Quelltext.`,task:`Lies den Code und bestimme: Welche Information kommt aus der Laufzeit, welche aus dem Prozess? Sage voraus, welche Art von Ausgabe jede Zeile erzeugt (Versionstext bzw. true/false).`,starter:`System.Console.WriteLine($"Laufzeit: {System.Environment.Version}");
System.Console.WriteLine($"64-Bit-Prozess: {System.Environment.Is64BitProcess}");`,solution:`System.Console.WriteLine($"Laufzeit: {System.Environment.Version}");
System.Console.WriteLine($"64-Bit-Prozess: {System.Environment.Is64BitProcess}");`,explanation:`Environment.Version liest die Version der laufenden .NET-Laufzeit und gibt sie als Text aus. Environment.Is64BitProcess ist ein bool-Wert (True/False), der beschreibt, ob der aktuelle Prozess als 64-Bit-Prozess läuft. Beide Werte kommen vom laufenden Prozess, nicht vom Quelltext selbst.`,question:`Welche Aufgabe hat dotnet build?`,choices:[`Es führt nur den Browser aus`,`Es prüft und übersetzt das Projekt`,`Es installiert automatisch jedes beliebige SDK`],answer:1,feedback:`dotnet build prüft und übersetzt den Quelltext. Ein Übersetzungsfehler stoppt den Build; dotnet run startet die App (und baut bei Bedarf vorher).`},{id:`console-input`,title:`Echte Eingaben lesen`,minutes:15,body:`Bisher standen alle Werte direkt im Quelltext. Console.ReadLine liest eine Zeile aus der Standardeingabe und wartet bei interaktiver Nutzung auf deine Eingabe. Wenn keine Eingabe mehr verfügbar ist, kann das Ergebnis null sein. Deshalb behandeln wir es als string?. Mit TryParse prüfen wir anschließend das Format. Die zusätzliche Größenprüfung beschreibt eine fachliche Regel. So bleiben die Fragen „Ist das eine Zahl?“ und „Ist diese Zahl erlaubt?“ gedanklich getrennt.`,why:`Eingaben machen aus einem festen Beispiel ein Programm, das auf unterschiedliche Wünsche reagiert.`,code:`#nullable enable
System.Console.WriteLine("Wie alt?");
string? input = System.Console.ReadLine();
if (int.TryParse(input, out int age) && age >= 0 && age <= 120)
{
    System.Console.WriteLine($"Alter: {age}");
}
else
{
    System.Console.WriteLine("Bitte eine ganze Zahl von 0 bis 120 eingeben.");
}`,codeNote:z+` Dieses Beispiel benötigt ein interaktives Terminal; ReadLine kann dort auf Eingabe warten.`,task:`Lies den Code und verfolge drei Eingabefälle: "25", "-4" und "abc". Welcher Zweig läuft jeweils, und warum reicht TryParse allein nicht aus?`,starter:`#nullable enable
System.Console.WriteLine("Alter?");
string? input = System.Console.ReadLine();
if (int.TryParse(input, out int age) && age >= 0 && age <= 120)
{
    System.Console.WriteLine($"Alter: {age}");
}
else
{
    System.Console.WriteLine("Bitte eine ganze Zahl von 0 bis 120 eingeben.");
}`,solution:`#nullable enable
System.Console.WriteLine("Alter?");
string? input = System.Console.ReadLine();
if (int.TryParse(input, out int age) && age >= 0 && age <= 120)
{
    System.Console.WriteLine($"Alter: {age}");
}
else
{
    System.Console.WriteLine("Bitte eine ganze Zahl von 0 bis 120 eingeben.");
}`,explanation:`"25": TryParse gelingt (age 25), 25 liegt im Bereich 0..120, also Erfolgsausgabe. "-4": TryParse gelingt (age -4), aber age >= 0 ist falsch, daher else-Zweig. "abc": TryParse schlägt fehl, die Bedingung ist insgesamt falsch, daher else-Zweig. TryParse prüft Format/Wertebereich von int, nicht die fachliche Altersgrenze.`,question:`Warum genügt TryParse allein nicht für diese Altersregel?`,choices:[`Es kann nur Texte aus Dateien lesen`,`Es akzeptiert keine Null`,`Auch -4 ist eine gültige ganze Zahl`],answer:2,feedback:`TryParse prüft nur, ob der Text eine gültige int-Zahl ist. Die fachliche Regel (0 bis 120) muss zusätzlich geprüft werden.`},{id:`files-and-paths`,title:`Text in einer Datei speichern`,minutes:17,body:`Eine Datei bewahrt Daten über das Ende eines Programmlaufs hinaus auf. File.WriteAllText schreibt Text und überschreibt dabei eine vorhandene Datei am angegebenen Pfad. File.ReadAllText liest ihren gesamten Inhalt zurück. Path.Combine setzt Pfadbestandteile passend zum Betriebssystem zusammen. Wir verwenden einen eindeutig benannten Lernordner im temporären Verzeichnis, damit der Speicherort sichtbar bleibt. Auch dort können Zugriffs- oder Speicherfehler auftreten. Gib deshalb den Pfad aus und untersuche bei Problemen die konkrete Fehlermeldung.`,why:`Dateien ermöglichen einfache Notizen, Exporte und gespeicherte Ergebnisse ohne Datenbank.`,code:`using System.IO;

string folder = Path.Combine(Path.GetTempPath(), "csharp-atelier");
Directory.CreateDirectory(folder);
string path = Path.Combine(folder, "note.txt");
File.WriteAllText(path, "Heute habe ich C# geübt.");
System.Console.WriteLine(path);
System.Console.WriteLine(File.ReadAllText(path));`,codeNote:z+` Schreibt beziehungsweise überschreibt note.txt im ausgegebenen temporären Lernordner. Die Datei bleibt nach dem Lauf bestehen.`,task:`Lies den Code und verfolge die Daten: Welcher Pfad wird gebaut, was ist der Nebeneffekt von WriteAllText, und woher kommt der Text, den ReadAllText ausgibt?`,starter:`using System.IO;

string folder = Path.Combine(Path.GetTempPath(), "csharp-atelier");
Directory.CreateDirectory(folder);
string path = Path.Combine(folder, "plan.txt");
File.WriteAllText(path, "Nächster Schritt: Dateien");
System.Console.WriteLine(File.ReadAllText(path));
System.Console.WriteLine(path);`,solution:`using System.IO;

string folder = Path.Combine(Path.GetTempPath(), "csharp-atelier");
Directory.CreateDirectory(folder);
string path = Path.Combine(folder, "plan.txt");
File.WriteAllText(path, "Nächster Schritt: Dateien");
System.Console.WriteLine(File.ReadAllText(path));
System.Console.WriteLine(path);`,explanation:`Path.Combine baut einen plattformgerechten Pfad im temporären Ordner. CreateDirectory stellt den Ordner bereit (Nebeneffekt im Dateisystem). WriteAllText schreibt den Text in die Datei und überschreibt vorhandenen Inhalt. ReadAllText liest danach genau diesen Dateiinhalt zurück; die letzte Zeile gibt den Pfad aus.`,question:`Was geschieht mit einer vorhandenen Datei bei WriteAllText?`,choices:[`Ihr Inhalt wird überschrieben`,`Der neue Text wird immer angehängt`,`Der Aufruf wird immer übersprungen`],answer:0,feedback:`WriteAllText hat den Nebeneffekt, den Dateiinhalt zu ersetzen. Für Anhängen wäre AppendAllText der passende Aufruf.`},{id:`using-and-resource-lifetime`,title:`Ressourcen mit using freigeben`,minutes:17,body:`Ein geöffneter Dateizugriff hält Ressourcen des Betriebssystems belegt. Solche Ressourcen sollen rechtzeitig freigegeben werden, auch wenn im Block eine Ausnahme auftritt. Eine using-Anweisung mit einem Objekt ruft dafür am Ende Dispose auf. Das ist etwas anderes als using System.IO am Dateianfang, das nur Namen verfügbar macht. Im Beispiel endet der Schreibblock vor dem Lesen. Dadurch ist der Writer geschlossen und sein gepufferter Text vollständig an die Datei weitergegeben.`,why:`Klare Lebensdauern verhindern blockierte Dateien und noch nicht vollständig geschriebene Inhalte.`,code:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-log.txt");
using (StreamWriter writer = new StreamWriter(path, append: false))
{
    writer.WriteLine("Start");
    writer.WriteLine("Fertig");
}
System.Console.WriteLine(File.ReadAllText(path));`,codeNote:z+` Erstellt oder überschreibt csharp-atelier-log.txt im temporären Verzeichnis. using um den Writer begrenzt dessen Lebensdauer.`,task:`Lies den Code und erkläre die Reihenfolge: Warum wird erst im using-Block geschrieben und erst danach gelesen? Was passiert am Blockende mit dem Writer?`,starter:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-lines.txt");
using (StreamWriter writer = new StreamWriter(path, append: false))
{
    writer.WriteLine("Zeile A");
    writer.WriteLine("Zeile B");
}
System.Console.WriteLine(File.ReadAllText(path));`,solution:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-lines.txt");
using (StreamWriter writer = new StreamWriter(path, append: false))
{
    writer.WriteLine("Zeile A");
    writer.WriteLine("Zeile B");
}
System.Console.WriteLine(File.ReadAllText(path));`,explanation:`Der StreamWriter puffert Ausgaben und hält die Datei geöffnet. Am Ende des using-Blocks wird Dispose aufgerufen: Puffer werden geschrieben und die Ressource freigegeben. Erst danach liest ReadAllText den vollständigen, fertigen Inhalt sicher ein.`,question:`Was leistet using um einen StreamWriter?`,choices:[`Es installiert ein Dateipaket`,`Es stellt Dispose am Blockende sicher`,`Es verhindert jeden möglichen Schreibfehler`],answer:1,feedback:`using sichert die Freigabe (Dispose) auch bei Ausnahmen. Es verhindert keine Schreibfehler, aber es verhindert, dass die Ressource offen bleibt.`},{id:`references-and-garbage-collection`,title:`Referenzen und Speicher verstehen`,minutes:17,body:`Bei einer Klasse enthält eine Variable eine Referenz auf ein Objekt. Wenn du sie einer zweiten Variable zuweist, entsteht normalerweise kein zweites Objekt. Beide Namen verweisen dann auf dieselben Daten. Eine Änderung ist über beide sichtbar. Die .NET-Speicherbereinigung, Garbage Collection genannt, kann nicht mehr erreichbare verwaltete Objekte später freigeben. Sie läuft nicht zwingend sofort. Für offene Dateien ersetzt sie daher kein using. Objektidentität, Dateninhalt und Ressourcenlebensdauer sind unterschiedliche Dinge.`,why:`Dieses Wissen erklärt überraschende gemeinsame Änderungen und hilft, Kopien bewusst statt versehentlich zu erstellen.`,code:`Box first = new Box();
first.Value = 1;
Box second = first;
second.Value = 9;
System.Console.WriteLine(first.Value);

class Box
{
    public int Value { get; set; }
}`,codeNote:z+` Das Beispiel verwendet eine Klasse. Werttypen wie int werden bei einer normalen Zuweisung als Werte kopiert.`,task:`Lies den Code und sage die Ausgabe voraus. Zeigen first und second auf dasselbe Objekt oder auf verschiedene? Welche Zeile verursacht die gemeinsame Änderung?`,starter:`Box first = new Box { Value = 1 };
Box second = first;
second.Value = 9;
System.Console.WriteLine($"{first.Value} / {second.Value}");

class Box
{
    public int Value { get; set; }
}`,solution:`Box first = new Box { Value = 1 };
Box second = first;
second.Value = 9;
System.Console.WriteLine($"{first.Value} / {second.Value}");

class Box
{
    public int Value { get; set; }
}`,explanation:`Box ist eine Klasse, also kopiert "second = first" nur die Referenz. Beide Variablen zeigen auf dasselbe Objekt. second.Value = 9 ändert dieses eine Objekt; deshalb sieht auch first.Value den Wert 9. Die Ausgabe ist "9 / 9". Eine unabhängige Kopie würde ein neues new Box(...) erfordern.`,question:`Was kopiert Box second = first bei einer Klasse?`,choices:[`Immer sämtliche Daten tief`,`Automatisch eine neue Box`,`Die Referenz auf dasselbe Objekt`],answer:2,feedback:`Bei Klassenvariablen wird die Referenz kopiert, nicht das Objekt. Erst ein eigenes new erzeugt eine zweite, unabhängige Instanz.`},{id:`async-await`,title:`Asynchrone Arbeit abwarten`,minutes:19,body:`Manche Arbeit besteht vor allem aus Warten, etwa auf Daten von einer Datei oder einem Dienst. Ein Task beschreibt eine noch laufende oder bereits abgeschlossene Operation. Task<int> verspricht zusätzlich ein ganzzahliges Ergebnis. Mit await wartest du innerhalb des Ablaufs auf die Fertigstellung, ohne den wartenden Thread einfach zu blockieren. async erlaubt await im Funktionskörper. Das macht eine Berechnung nicht automatisch schneller und startet auch nicht automatisch einen eigenen Thread für jede Funktion.`,why:`Asynchrones Warten hält Anwendungen bei langsamer Ein- und Ausgabe besser reaktionsfähig.`,code:`using System.Threading.Tasks;

int result = await LoadCountAsync();
System.Console.WriteLine(result);

async Task<int> LoadCountAsync()
{
    await Task.Delay(100);
    return 3;
}`,codeNote:z+` Top-Level-Programme dürfen await verwenden. Task.Delay simuliert hier Wartezeit; es findet kein Netzwerkzugriff statt.`,task:`Lies den Code und verfolge den Ablauf: Wo wird gewartet, was liefert LoadMessageAsync zurück, und was gibt WriteLine am Ende aus?`,starter:`using System.Threading.Tasks;

System.Console.WriteLine(await LoadMessageAsync());

async Task<string> LoadMessageAsync()
{
    await Task.Delay(100);
    return "Bereit";
}`,solution:`using System.Threading.Tasks;

System.Console.WriteLine(await LoadMessageAsync());

async Task<string> LoadMessageAsync()
{
    await Task.Delay(100);
    return "Bereit";
}`,explanation:`LoadMessageAsync startet und trifft auf await Task.Delay(100): Der Ablauf wartet auf den Abschluss der Verzögerung. Danach liefert return "Bereit" den string als Ergebnis des Task<string>. Das äußere await erhält diesen Wert, und WriteLine gibt "Bereit" aus.`,question:`Was bedeutet Task<string>?`,choices:[`Eine Operation mit einem später verfügbaren string-Ergebnis`,`Ein neuer Thread mit einem Namen`,`Eine Liste aus Texten`],answer:0,feedback:`Task<T> steht für eine Operation, die ein Ergebnis vom Typ T liefert (hier string). await wartet auf dieses Ergebnis; ein eigener Thread ist dadurch nicht garantiert.`},{id:`cooperative-cancellation`,title:`Asynchrone Arbeit abbrechen`,minutes:19,body:`Abbruch ist in .NET meist kooperativ: Ein Aufrufer signalisiert seinen Wunsch, und die Operation muss dieses Signal beachten. Eine CancellationTokenSource erzeugt das Signal; ihr Token wird weitergereicht. Viele asynchrone Methoden akzeptieren ein solches Token. Bei beachtetem Abbruch kann await eine OperationCanceledException auslösen. Behandle sie als eigenen Ausgang statt als erfolgreichen Abschluss. Ein Token beendet nicht gewaltsam beliebigen Code. Die Quelle selbst ist eine Ressource und wird in unserem Beispiel mit using freigegeben.`,why:`Abbruchmöglichkeiten sparen unnötige Wartezeit, wenn Nutzer eine Aktion verlassen oder ein Zeitlimit erreicht ist.`,code:`using System.Threading;
using System.Threading.Tasks;

using CancellationTokenSource source = new CancellationTokenSource();
source.Cancel();
try
{
    await Task.Delay(1000, source.Token);
    System.Console.WriteLine("Fertig");
}
catch (System.OperationCanceledException)
{
    System.Console.WriteLine("Abgebrochen");
}`,codeNote:z+` Cancel vor dem Warten macht den Abbruch hier reproduzierbar. In echten Abläufen kann ein späteres Signal oder CancelAfter verwendet werden.`,task:`Lies den Code und verfolge den Ablauf: Welcher Zweig wird ausgeführt, und warum? Was wäre anders, wenn Task.Delay das Token nicht bekäme?`,starter:`using System.Threading;
using System.Threading.Tasks;

using CancellationTokenSource source = new CancellationTokenSource();
source.Cancel();
try
{
    await Task.Delay(1000, source.Token);
    System.Console.WriteLine("Fertig");
}
catch (System.OperationCanceledException)
{
    System.Console.WriteLine("Abgebrochen");
}`,solution:`using System.Threading;
using System.Threading.Tasks;

using CancellationTokenSource source = new CancellationTokenSource();
source.Cancel();
try
{
    await Task.Delay(1000, source.Token);
    System.Console.WriteLine("Fertig");
}
catch (System.OperationCanceledException)
{
    System.Console.WriteLine("Abgebrochen");
}`,explanation:`source.Cancel() setzt das Abbruchsignal, bevor gewartet wird. Task.Delay erhält source.Token und prüft es: Der Abbruch wird als OperationCanceledException beim await sichtbar. Der catch-Block behandelt sie und gibt "Abgebrochen" aus; "Fertig" wird nicht erreicht. Ohne Token-Übergabe würde Delay das Signal nicht kennen und die volle Zeit warten.`,question:`Warum muss das Token weitergereicht werden?`,choices:[`Damit automatisch jeder Thread beendet wird`,`Damit die Operation das Abbruchsignal beobachten kann`,`Damit keine Ausnahme mehr möglich ist`],answer:1,feedback:`Abbruch ist kooperativ: Nur Code, der das Token erhält und beachtet, reagiert. Ohne Token keine Reaktion; bei beachtetem Abbruch kann eine OperationCanceledException auftreten.`},{id:`async-files-and-failures`,title:`Dateien asynchron lesen`,minutes:20,body:`Asynchrone Dateioperationen verbinden bekannte Dateipfade mit Task und await. Auch ihre Fehler werden beim Abwarten sichtbar. Ein try-Block muss deshalb das await einschließen, wenn er diese Fehler behandeln soll. Unser Beispiel schreibt zuerst eine kleine Übungsdatei und liest sie anschließend asynchron. Ein IO-Fehler wird ausdrücklich gemeldet statt als leerer Inhalt getarnt. Für sehr kleine lokale Dateien ist asynchroner Code nicht automatisch schneller; entscheidend sind Warteverhalten und die Anforderungen der Anwendung.`,why:`Die Verbindung von Ein- und Ausgabe mit klarer Fehlerbehandlung bereitet auf reale Datenquellen vor.`,code:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-async.txt");
try
{
    await File.WriteAllTextAsync(path, "Hallo Datei");
    string content = await File.ReadAllTextAsync(path);
    System.Console.WriteLine(content);
}
catch (IOException error)
{
    System.Console.WriteLine($"Dateifehler: {error.Message}");
}`,codeNote:z+` Erstellt oder überschreibt csharp-atelier-async.txt im temporären Ordner. IOException deckt nicht alle möglichen Fehler ab, etwa fehlende Zugriffsrechte.`,task:`Lies den Code und verfolge Datenfluss und Fehlerpfad: Was wird geschrieben, was wird gelesen, und welche Ausgabe entsteht? Wo würde ein IO-Fehler sichtbar?`,starter:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-length.txt");
try
{
    await File.WriteAllTextAsync(path, "Lernen");
    string content = await File.ReadAllTextAsync(path);
    System.Console.WriteLine(content.Length);
}
catch (IOException error)
{
    System.Console.WriteLine($"Dateifehler: {error.Message}");
}`,solution:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-length.txt");
try
{
    await File.WriteAllTextAsync(path, "Lernen");
    string content = await File.ReadAllTextAsync(path);
    System.Console.WriteLine(content.Length);
}
catch (IOException error)
{
    System.Console.WriteLine($"Dateifehler: {error.Message}");
}`,explanation:`Zuerst wird "Lernen" asynchron in die Datei geschrieben (Nebeneffekt). Dann wird der Dateiinhalt asynchron gelesen; content ist "Lernen". content.Length ist 6, also wird 6 ausgegeben. Schlägt eine Operation fehl, wird der Fehler beim await sichtbar; da beide awaits im try stehen, fängt der catch-Block einen IOException ab.`,question:`Wo muss await stehen, damit das gezeigte catch einen IO-Fehler behandelt?`,choices:[`Immer außerhalb von try`,`Nur in einem Kommentar`,`Innerhalb des zugehörigen try-Blocks`],answer:2,feedback:`Ein fehlgeschlagener Task wirft seine Ausnahme beim await. Damit catch sie behandelt, muss das await im try-Block stehen.`}]},{id:`professional`,title:`Änderungen nachvollziehbar absichern`,level:`Vertiefung`,icon:`🛠️`,description:`Kleine Tests, klare Struktur und überprüfte Änderungen bis zum eigenen Abschlussprojekt.`,lessons:[{id:`tests-without-packages`,title:`Erwartetes Verhalten prüfen`,minutes:19,body:`Ein Test vergleicht ein tatsächliches Ergebnis mit einer vorher festgelegten Erwartung. Für erste Prüfungen brauchst du kein zusätzliches Testpaket: Eine Konsolenanwendung kann bei einer Abweichung eine Ausnahme auslösen. Wähle Beispiele aus der fachlichen Regel und nicht nur aus dem gerade geschriebenen Code. Prüfe normale Werte und wichtige Grenzen. Diese kleine Prüfroutine ersetzt keinen vollständigen Test-Runner, macht aber Fehler reproduzierbar. Eine Erfolgsmeldung erscheint erst, nachdem alle vorgesehenen Vergleiche bestanden wurden.`,why:`Wiederholbare Prüfungen zeigen nach einer Änderung, ob zugesagtes Verhalten weiterhin stimmt.`,code:`ExpectEqual(0, Double(0));
ExpectEqual(8, Double(4));
System.Console.WriteLine("Alle Prüfungen bestanden.");

int Double(int value) { return value * 2; }
void ExpectEqual(int expected, int actual)
{
    if (expected != actual)
    {
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
    }
}`,codeNote:z+` Eigenständiger Konsolen-Prüflauf ohne externe Pakete. Mit dotnet run starten, nicht mit dotnet test.`,task:`Lies den Testcode: Welche Eingaben werden geprüft, woher kommt der erwartete Wert, und was passiert bei einer Abweichung? Sage voraus, ob der Lauf erfolgreich endet.`,starter:`ExpectEqual(8, Double(4));
ExpectEqual(-6, Double(-3));
System.Console.WriteLine("Alle Prüfungen bestanden.");

int Double(int value) { return value * 2; }
void ExpectEqual(int expected, int actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}`,solution:`ExpectEqual(8, Double(4));
ExpectEqual(-6, Double(-3));
System.Console.WriteLine("Alle Prüfungen bestanden.");

int Double(int value) { return value * 2; }
void ExpectEqual(int expected, int actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}`,explanation:`Erster Test: Double(4) liefert 8, Erwartung ist 8 -> stimmt. Zweiter: Double(-3) liefert -6, Erwartung ist -6 -> stimmt. ExpectEqual vergleicht erwarteten und tatsächlichen Wert unabhängig voneinander; bei Abweichung wirft es eine Exception. Da beide Fälle passen, läuft das Programm bis zur Erfolgsmeldung.`,question:`Woher sollte die erwartete Ausgabe eines Tests kommen?`,choices:[`Aus der fachlichen Regel`,`Immer aus derselben Funktion noch einmal`,`Aus einem zufälligen Wert`],answer:0,feedback:`Die Erwartung kommt aus der fachlichen Regel (unabhängig vom Code). Würde man dieselbe Funktion zur Berechnung der Erwartung nutzen, könnte derselbe Fehler unbemerkt bleiben.`},{id:`separate-calculation-and-output`,title:`Code nach Aufgaben gliedern`,minutes:18,body:`Ein übersichtliches Programm trennt Berechnung von Ein- und Ausgabe. Die Berechnung nimmt Daten entgegen und liefert ein Ergebnis, ohne selbst nach Eingaben zu fragen oder Meldungen zu drucken. Der äußere Ablauf kümmert sich um diese Kontakte. So kannst du dieselbe Regel später in einer Konsole, einer Oberfläche oder einem Test verwenden. Du brauchst dafür nicht sofort viele Dateien oder zusätzliche Schnittstellen. Beginne mit einer kleinen Funktion, deren Name ihre fachliche Aufgabe klar beschreibt.`,why:`Unabhängige Berechnungen sind leichter zu testen und müssen bei einer neuen Oberfläche nicht neu geschrieben werden.`,code:`decimal total = CalculateTotal(3, 2m);
System.Console.WriteLine($"Gesamt: {total:F2} EUR");

 decimal CalculateTotal(int count, decimal unitPrice)
{
    return count * unitPrice;
}`,codeNote:z+` Die lokale Funktion zeigt die Trennung zunächst in einer Datei; größere Projekte können Typen später auf eigene Dateien verteilen.`,task:`Lies den Code und trenne gedanklich Aufgaben: Welche Zeile berechnet, welche gibt aus? Welche Eingaben und welchen Rückgabewert hat CalculateRemaining?`,starter:`int remaining = CalculateRemaining(10, 4);
System.Console.WriteLine($"Verbleibend: {remaining}");

int CalculateRemaining(int capacity, int booked)
{
    return capacity - booked;
}`,solution:`int remaining = CalculateRemaining(10, 4);
System.Console.WriteLine($"Verbleibend: {remaining}");

int CalculateRemaining(int capacity, int booked)
{
    return capacity - booked;
}`,explanation:`CalculateRemaining bekommt zwei Eingaben (capacity 10, booked 4) und gibt nur den berechneten Wert 6 zurück; sie druckt nichts. Der äußere Ablauf speichert das Ergebnis in remaining und entscheidet allein über die Ausgabe. So kann dieselbe Berechnung anderswo getestet oder anders dargestellt werden.`,question:`Welche Funktion lässt sich am einfachsten unabhängig prüfen?`,choices:[`Eine Funktion, die immer interaktive Eingaben verlangt`,`Eine Berechnung mit Parametern und Rückgabewert`,`Eine Funktion, die nur einen Bildschirm verändert`],answer:1,feedback:`Reine Berechnungen mit klaren Eingaben und Rückgabewert sind am leichtesten prüfbar: Aufruf mit bekannten Werten, Ergebnis vergleichen - ohne Konsole oder UI.`},{id:`review-ai-change`,title:`Eine KI-Änderung prüfen`,minutes:22,body:`Ein plausibler KI-Vorschlag ist zunächst ein ungeprüfter Änderungsvorschlag. Formuliere vor dem Übernehmen die gewünschte Regel und suche ein Beispiel an ihrer Grenze. Hier gilt kostenloser Versand ab 50 Euro, also einschließlich 50. Ein Wechsel von >= zu > wirkt klein, verändert aber genau diesen Fall. Lies den Unterschied, prüfe die betroffene Regel und führe passende Tests aus. Eine überzeugende Erklärung oder ein erfolgreicher Build allein beweist noch nicht das gewünschte Verhalten.`,why:`Gezielte Reviews verhindern, dass unauffällige KI-Änderungen fachliche Grenzen verschieben.`,code:`// Zu prüfender Vorschlag: Ab 50 EUR soll der Versand kostenlos sein.
System.Console.WriteLine(HasFreeShipping(50m));

bool HasFreeShipping(decimal total)
{
    return total > 50m; // Fachlicher Grenzfehler im Vorschlag.
}`,codeNote:z+` Der Vorschlag ist ausführbar, enthält aber absichtlich einen fachlichen Fehler. Die Lösung korrigiert ihn und prüft drei Grenzfälle ohne Testpaket.`,task:`Lies den KI-Vorschlag wie ein Review: Welche fachliche Regel soll gelten? Welcher Grenzfall bricht mit >? Lies die Checks und bestimme, welcher fehlschlägt und warum.`,starter:`Check(49.99m, false);
Check(50m, true);
Check(50.01m, true);
System.Console.WriteLine("Review-Prüfungen bestanden.");

bool HasFreeShipping(decimal total) { return total > 50m; }
void Check(decimal total, bool expected)
{
    if (HasFreeShipping(total) != expected)
        throw new System.Exception($"Falsche Versandregel für {total}");
}`,solution:`Check(49.99m, false);
Check(50m, true);
Check(50.01m, true);
System.Console.WriteLine("Review-Prüfungen bestanden.");

bool HasFreeShipping(decimal total) { return total >= 50m; }
void Check(decimal total, bool expected)
{
    if (HasFreeShipping(total) != expected)
        throw new System.Exception($"Falsche Versandregel für {total}");
}`,explanation:`Regel laut Vorgabe: ab 50 EUR kostenlos, also 50 eingeschlossen. Der Vorschlag nutzt total > 50m und liefert bei genau 50 false - falsch. 49,99 liefert false (passt), 50,01 true (passt). Der Grenzfall 50 deckt den Defekt direkt auf. Die Korrektur ist >= 50m; die drei Checks sichern unter/auf/über der Grenze.`,question:`Welche Prüfung entdeckt den konkreten Fehler am direktesten?`,choices:[`Nur einen Gesamtwert von 100 testen`,`Nur prüfen, ob der Code kompiliert`,`Genau 50 Euro gegen true prüfen`],answer:2,feedback:`Der Unterschied zwischen > und >= zeigt sich genau an der Grenze 50. Kompilieren oder ein Wert weit darüber beweist die fachliche Regel nicht.`},{id:`behavior-preserving-refactoring`,title:`Refactoring ohne Regeländerung`,minutes:22,body:`Refactoring verändert die innere Struktur, während das beobachtbare Verhalten erhalten bleibt. Ein guter erster Schritt entfernt doppelte Berechnungen und gibt ihnen einen passenden Namen. Sichere vorher typische Fälle und Grenzen mit Prüfungen ab. Verschiebe anschließend die vorhandene Regel, statt gleichzeitig neue Sonderfälle zu erfinden. So bleibt erkennbar, welche Änderung einen Fehler verursacht haben könnte. Auch eine kürzere Lösung ist nur dann besser, wenn sie verständlich bleibt und die bisherigen Zusagen weiterhin erfüllt.`,why:`Kleine, abgesicherte Strukturverbesserungen erleichtern spätere Änderungen ohne unbeabsichtigte neue Regeln.`,code:`decimal first = 2 * 3m;
decimal second = 4 * 3m;
System.Console.WriteLine(first);
System.Console.WriteLine(second);`,codeNote:z+` Ausgangsbeispiel mit doppelter Preisberechnung. Die Lösung enthält zusätzlich ausführbare Konsolenprüfungen ohne Pakete.`,task:`Lies den Code als Review eines Refactorings: Hat sich das beobachtbare Verhalten geändert? Was ist gleich geblieben, was ist nur Struktur? Prüfe die drei Checks gedanklich.`,starter:`decimal first = Total(2, 3m);
decimal second = Total(4, 3m);
System.Console.WriteLine(first);
System.Console.WriteLine(second);
Check(6m, first);
Check(12m, second);
Check(0m, Total(0, 3m));

decimal Total(int count, decimal price) { return count * price; }
void Check(decimal expected, decimal actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}`,solution:`decimal first = Total(2, 3m);
decimal second = Total(4, 3m);
System.Console.WriteLine(first);
System.Console.WriteLine(second);
Check(6m, first);
Check(12m, second);
Check(0m, Total(0, 3m));

decimal Total(int count, decimal price) { return count * price; }
void Check(decimal expected, decimal actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}`,explanation:`Die Berechnung (count * price) ist dieselbe, nur in Total benannt und zentralisiert. Die Ausgaben bleiben 6 und 12. Die Checks bestätigen bekannte Fälle (2*3=6, 4*3=12) und einen Grenzfall (0*3=0). Keine neue Regel, keine geänderte Ausgabe: das ist ein Refactoring.`,question:`Welche Änderung ist ein Refactoring?`,choices:[`Eine unveränderte Berechnung in eine benannte Funktion verschieben`,`Einen neuen Rabatt einführen`,`Negative Mengen erstmals verbieten`],answer:0,feedback:`Refactoring ändert Struktur, nicht Verhalten. Neue Rabatte oder neue Verbote ändern fachliche Regeln und sind keine reinen Refactorings.`},{id:`debug-with-small-evidence`,title:`Fehler mit kleinen Beispielen finden`,minutes:20,body:`Beim Suchen eines Fehlers hilft ein kleines Gegenbeispiel mehr als viele gleichzeitige Änderungen. Notiere zuerst erwartetes und tatsächliches Ergebnis. Verfolge dann die Werte an den entscheidenden Stellen, etwa mit vorübergehenden Konsolenausgaben oder einem Debugger deiner Entwicklungsumgebung. Im Beispiel liegt das Problem nicht an der Anzeige, sondern an ganzzahliger Division vor der Umwandlung. Ändere die Ursache, prüfe den ursprünglichen Fehlerfall erneut und ergänze einen weiteren Fall, damit die Korrektur nachvollziehbar bleibt.`,why:`Ein reproduzierbarer Fehlerfall verkürzt die Suche und schützt davor, nur das sichtbare Symptom zu verdecken.`,code:`int completed = 1;
int total = 2;
decimal ratio = completed / total;
System.Console.WriteLine(ratio); // Erwartet: 0,5; tatsächlich: 0.`,codeNote:z+` Das absichtlich fehlerhafte Beispiel kompiliert. Die Division erfolgt als int, bevor das Ergebnis decimal zugewiesen wird.`,task:`Lies den Code und finde die Fehlerursache: Welche Typen haben completed und total? Wo geht der Nachkommateil verloren, bevor das Ergebnis decimal wird? Sage voraus, was der fehlerhafte Code liefert.`,starter:`Check(0.5m, Ratio(1, 2));
Check(0.75m, Ratio(3, 4));
System.Console.WriteLine("Prüfungen bestanden.");

decimal Ratio(int completed, int total)
{
    return (decimal)completed / total;
}
void Check(decimal expected, decimal actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}`,solution:`Check(0.5m, Ratio(1, 2));
Check(0.75m, Ratio(3, 4));
System.Console.WriteLine("Prüfungen bestanden.");

decimal Ratio(int completed, int total)
{
    return (decimal)completed / total;
}
void Check(decimal expected, decimal actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}`,explanation:`completed und total sind int. Ohne Umwandlung wäre completed / total eine Ganzzahldivision: 1/2 ergibt 0, erst danach würde 0 in decimal umgewandelt. Der Nachkommateil ist dann schon weg. (decimal)completed wandelt den linken Operanden vor der Division um, daher wird decimal-Division ausgeführt: 1m/2 = 0.5m, 3m/4 = 0.75m. Die Checks machen den Fehlerfall sichtbar.`,question:`Warum reicht eine decimal-Variable für das Ergebnis nicht?`,choices:[`decimal kann keine Brüche speichern`,`Die int-Division hat den Nachkommateil bereits verworfen`,`WriteLine rundet immer auf null`],answer:1,feedback:`Der Ausdruck rechts wird zuerst ausgewertet: int / int ergibt int (Nachkommateil abgeschnitten). Der Typ der Zielvariable ändert diese Auswertung nicht mehr.`},{id:`final-project-learning-planner`,title:`Abschlussprojekt: dein Lernplan`,minutes:35,body:`Baue zum Abschluss einen kleinen Lernplan aus mehreren Lerneinheiten. Jede Einheit besitzt einen Titel und eine geplante Minutenzahl. Eine Liste hält die Einträge, eine eigene Funktion berechnet die Gesamtdauer und der äußere Ablauf zeigt das Ergebnis an. Prüfe die Berechnung zusätzlich mit einer leeren Liste. Beginne mit diesem überschaubaren Kern, bevor du Eingabe oder Dateispeicherung ergänzt. So verbindest du Datenmodell, Sammlung, Funktion und Prüfung zu einem Programm, dessen Verhalten du selbst erklären kannst.`,why:`Ein abgeschlossenes kleines Projekt zeigt, wie die einzelnen Sprachmittel gemeinsam eine praktische Aufgabe lösen.`,code:`using System.Collections.Generic;

List<StudyUnit> plan = new List<StudyUnit>
{
    new StudyUnit("Variablen", 10),
    new StudyUnit("Funktionen", 20)
};
foreach (StudyUnit unit in plan)
{
    System.Console.WriteLine($"{unit.Title}: {unit.Minutes} Minuten");
}

record StudyUnit(string Title, int Minutes);`,codeNote:z+` Vollständige lokale Konsolen-App ohne zusätzliche Pakete oder Speicherung. Die Beispieldaten verwenden ausschließlich nichtnegative Minuten.`,task:`Lies den vollständigen Code als kleines Review: Wo liegen Datenmodell, Berechnung, Ausgabe und Prüfungen? Verfolge, wie TotalMinutes die Summe bildet, und erkläre das Ergebnis für die leere Liste.`,starter:`using System.Collections.Generic;

List<StudyUnit> plan = new List<StudyUnit>
{
    new StudyUnit("Variablen", 10),
    new StudyUnit("Funktionen", 20),
    new StudyUnit("Tests", 15)
};
foreach (StudyUnit unit in plan)
{
    System.Console.WriteLine($"{unit.Title}: {unit.Minutes} Minuten");
}
int total = TotalMinutes(plan);
System.Console.WriteLine($"Gesamt: {total} Minuten");
Check(45, total);
Check(0, TotalMinutes(new List<StudyUnit>()));
System.Console.WriteLine("Prüfungen bestanden.");

int TotalMinutes(List<StudyUnit> units)
{
    int total = 0;
    foreach (StudyUnit unit in units)
    {
        total = total + unit.Minutes;
    }
    return total;
}
void Check(int expected, int actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}

record StudyUnit(string Title, int Minutes);`,solution:`using System.Collections.Generic;

List<StudyUnit> plan = new List<StudyUnit>
{
    new StudyUnit("Variablen", 10),
    new StudyUnit("Funktionen", 20),
    new StudyUnit("Tests", 15)
};
foreach (StudyUnit unit in plan)
{
    System.Console.WriteLine($"{unit.Title}: {unit.Minutes} Minuten");
}
int total = TotalMinutes(plan);
System.Console.WriteLine($"Gesamt: {total} Minuten");
Check(45, total);
Check(0, TotalMinutes(new List<StudyUnit>()));
System.Console.WriteLine("Prüfungen bestanden.");

int TotalMinutes(List<StudyUnit> units)
{
    int total = 0;
    foreach (StudyUnit unit in units)
    {
        total = total + unit.Minutes;
    }
    return total;
}
void Check(int expected, int actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}

record StudyUnit(string Title, int Minutes);`,explanation:`Datenmodell: Record StudyUnit (Title, Minutes). Daten: List<StudyUnit>. Berechnung: TotalMinutes summiert nur und gibt zurück (keine Ausgabe). Ausgabe: foreach + WriteLine im äußeren Ablauf. Prüfungen: Check vergleicht erwartete und tatsächliche Werte. Für die leere Liste startet total bei 0, die Schleife läuft nicht, return gibt 0 zurück - deshalb passt Check(0, ...).`,question:`Was liefert TotalMinutes für eine leere Liste?`,choices:[`Weil jede leere Liste einen Eintrag mit null enthält`,`Weil return bei leeren Listen übersprungen wird`,`Weil total bei 0 startet und kein Schleifendurchlauf etwas addiert`],answer:2,feedback:`Der Startwert ist 0. Bei einer leeren Liste gibt es keine Durchläufe, also bleibt total 0 und wird normal zurückgegeben.`}]}],Go:[{id:`foundations`,title:`Deine ersten Go-Schritte`,level:`Einstieg`,icon:`🌱`,description:`Vom ersten Paket bis zur eigenen Funktion: ein neuer Gedanke pro Lektion.`,lessons:[{id:`go-first-program`,title:`Dein erstes Go-Programm`,minutes:8,body:`Ein Go-Programm beginnt mit dem Schlüsselwort package und dem Namen main. Die Zeile import "fmt" holt ein fertiges Paket für die Ausgabe. Innerhalb von func main() steht der auszuführende Code. name := "Ada" legt eine Variable an und speichert den Text Ada. fmt.Println(name) gibt den gespeicherten Wert aus. package, import und func main sind hier Gerüst: Sie sagen Go, welche Datei ein Programm ist, welche Werkzeuge sie braucht und wo es startet. Println ist bereits gebaut und muss nur aufgerufen werden.`,why:`Du erkennst schnell, wo ein Go-Programm startet und welcher Teil die Ausgabe übernimmt.`,code:`package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(name)
}`,codeNote:`Als main.go speichern und mit go run main.go ausführen (Go 1.22+). fmt gehört zur Standardbibliothek, keine Installation nötig.`,task:`Lies das Gerüst von oben nach unten: Welches Paket startet das Programm, welche Zeile sorgt für die Ausgabe, und welcher Text wird ausgegeben? Optional: Ersetze nur den Text hinter name durch deinen eigenen Namen und sage die neue Ausgabe voraus.`,starter:`package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(name)
}`,solution:`package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(name) // Vorhersage: Ada
}`,explanation:`package main macht die Datei zu einem ausführbaren Programm, import "fmt" stellt den fertigen Ausgabebefehl bereit, und func main() markiert den Startpunkt. name := "Ada" speichert den Text in der Variablen name. fmt.Println(name) liest diesen Wert und gibt ihn aus; die Ausgabe ist Ada, nicht der Name der Variablen. Ein anderer Text hinter name ändert nur den gespeicherten Wert.`,question:`Was gibt fmt.Println(name) aus, wenn name den Text "Ada" enthält?`,choices:[`Ada`,`name`,`fmt.Println`],answer:0,feedback:`Println gibt den gespeicherten Wert der Variablen aus, nicht ihren Bezeichner.`},{id:`go-numbers-text`,title:`Ganze Zahlen, Dezimalzahlen und Text`,minutes:7,body:`Go unterscheidet Zahlentypen. int steht für ganze Zahlen wie 7 oder -3. float64 steht für Dezimalzahlen mit Punkt, zum Beispiel 12.5. Textwerte heißen string und stehen in doppelten Anführungszeichen, zum Beispiel "Ada". Ein Wert ohne Anführungszeichen wird als Zahl gelesen, einer mit Anführungszeichen als Text. Welchen Typ eine Variable erhält, entscheidet über das, was später mit dem Wert gerechnet oder ausgegeben werden darf.`,why:`Zahlen und Text dürfen nicht vermischt werden, bevor du ihren Typ kennst.`,code:`package main

import "fmt"

func main() {
	var alter int = 30
	var preis float64 = 12.5
	var name string = "Ada"
	fmt.Println(alter, preis, name)
}`,codeNote:`Innerhalb von func main() geschrieben; mit go run ausführen. Go legt den Typ fest, sobald du einen Wert zuweist.`,task:`Lies jede Zeile: Welche Werte sind ganze Zahlen, welche Dezimalzahlen, welcher Wert ist Text? Sage die drei Ausgaben voraus. Optional: Ändere nur preis auf 9.99 und vergleiche die neue Ausgabe.`,starter:`package main

import "fmt"

func main() {
	var alter int = 30
	var preis float64 = 12.5
	var name string = "Ada"
	fmt.Println(alter, preis, name)
}`,solution:`package main

import "fmt"

func main() {
	var alter int = 30
	var preis float64 = 12.5
	var name string = "Ada"
	fmt.Println(alter, preis, name) // Vorhersage: 30 12.5 Ada
}`,explanation:`alter ist eine ganze Zahl, preis eine Dezimalzahl und name ein Textwert. fmt.Println gibt die Werte durch Leerzeichen getrennt aus: zuerst 30, dann 12.5 und schließlich Ada. Der Typ bestimmt, welche Operationen später mit dem Wert erlaubt sind.`,question:`Welcher Typ ist für Dezimalzahlen wie 12.5 vorgesehen?`,choices:[`int`,`float64`,`string`],answer:1,feedback:`int dient ganzen Zahlen, string Texten; float64 speichert Dezimalzahlen.`},{id:`go-declaration-reassignment`,title:`Kurze Deklaration und Änderung`,minutes:8,body:`Innerhalb einer Funktion schreibt name := "Ada" die Deklaration und die erste Zuweisung in einem Schritt. Das Gleichheitszeichen allein, zum Beispiel name = "Grace", ersetzt danach den gespeicherten Wert, ohne noch einmal := zu schreiben. var name string legt dagegen eine Variable an und gibt ihr den Nullwert, einen leeren Text für string. Beides hat seinen Platz: := für den schnellen Start mit einem Wert, var wenn der Wert erst später feststeht.`,why:`Du musst unterscheiden, ob ein Name neu eingeführt oder nur überschrieben wird.`,code:`package main

import "fmt"

func main() {
	count := 5
	count = 7
	var text string
	text = "hallo"
	fmt.Println(count, text)
}`,codeNote:`Nur innerhalb von func main() oder einer anderen Funktion gültig; := funktioniert nicht auf Paketebene.`,task:`Verfolge count und text: Welchen Wert hat count nach der ersten Zeile, welchen nach der zweiten, und was wird für text ausgegeben? Optional: Ändere nur die neue Zahl auf 3 und lies voraus.`,starter:`package main

import "fmt"

func main() {
	count := 5
	count = 7
	var text string
	text = "hallo"
	fmt.Println(count, text)
}`,solution:`package main

import "fmt"

func main() {
	count := 5
	count = 7
	var text string
	text = "hallo"
	fmt.Println(count, text) // Vorhersage: 7 hallo
}`,explanation:`count := 5 deklariert die Variable und weist den Wert 5 zu. Der zweite Befehl count = 7 ersetzt den Wert, ohne count erneut zu deklarieren. var text string startet mit dem Nullwert, einem leeren Text; text = "hallo" schreibt dann hallo hinein. Die Ausgabe ist daher 7 und hallo.`,question:`Was bewirkt name = "Grace", wenn name bereits existiert?`,choices:[`Es deklariert name neu`,`Es ersetzt den gespeicherten Wert`,`Es löscht die Variable`],answer:1,feedback:`Das einzelne Gleichheitszeichen zuweist neu, ohne den Namen erneut zu deklarieren.`},{id:`go-arithmetic`,title:`Mit Zahlen rechnen`,minutes:8,body:`Go rechnet mit den Zeichen +, -, * und /. Ganzzahlige Division wirft den Rest weg: 7 / 2 ergibt 3. Dezimalzahlen mit float64 behalten den Rest. Klammern legen fest, welcher Teil zuerst gerechnet wird, sonst gilt Punkt vor Strich. Go berechnet zuerst den ganzen Ausdruck rechts vom Gleichheitszeichen und speichert das Ergebnis erst danach in der Variablen. Wähle passende Typen, damit ganze Zahlen nicht unerwartet abgeschnitten werden.`,why:`Preise und Mengen müssen den erwarteten Rechentyp haben.`,code:`package main

import "fmt"

func main() {
	breite := 4
	hoehe := 3
	flaeche := breite * hoehe
	fmt.Println(flaeche)
}`,codeNote:`Innerhalb von func main(); int-Division kürzt auf die nächste kleinere ganze Zahl.`,task:`Rechne nach: Welcher Wert steht in flaeche, und welche Ausgabe erwartest du? Was passiert gedanklich bei 7 / 2 mit int? Optional: Ändere nur breite auf 5.`,starter:`package main

import "fmt"

func main() {
	breite := 4
	hoehe := 3
	flaeche := breite * hoehe
	fmt.Println(flaeche)
}`,solution:`package main

import "fmt"

func main() {
	breite := 4
	hoehe := 3
	flaeche := breite * hoehe
	fmt.Println(flaeche) // Vorhersage: 12
}`,explanation:`breite mal hoehe ergibt 12, das wird in flaeche gespeichert und dann ausgegeben. Bei int wandelt 7 / 2 auf 3 ab, weil der Rest wegfällt; mit float64 bliebe 3.5 erhalten. Typ und Rechenzeichen bestimmen also gemeinsam das Ergebnis.`,question:`Was ergibt 7 / 2 bei int?`,choices:[`3`,`3.5`,`4`],answer:0,feedback:`Die Ganzzahl-Division in Go wirft den Rest weg, also bleibt 3.`},{id:`go-comparisons`,title:`Werte vergleichen`,minutes:8,body:`Ein Vergleich liefert einen Wahrheitswert: true für wahr und false für falsch. Go kennt == für Gleichheit, != für Ungleichheit und <, >, <=, >= für Größenvergleiche. Das Ergebnis hat den Typ bool. Achte darauf, nur Werte desselben Typs zu vergleichen: Ein int und ein float64 lassen sich nicht direkt mit == vergleichen. Ein einzelnes = ist dagegen eine Zuweisung, kein Vergleich. Speichere das Ergebnis in einer Variablen, deren Name die Frage benennt.`,why:`Regeln wie ein Mindestalter brauchen klare Ja-oder-Nein-Antworten.`,code:`package main

import "fmt"

func main() {
	alter := 18
	volljaehrig := alter >= 18
	fmt.Println(volljaehrig)
}`,codeNote:`bool-Werte werden ohne Anführungszeichen geschrieben; Go erfordert gleiche Typen beim Vergleich.`,task:`Lies den Vergleich als Frage: Welchen Wert erhält volljaehrig bei alter 18, welchen bei 17? Sage beide Ausgaben voraus. Optional: Ändere nur alter auf 16.`,starter:`package main

import "fmt"

func main() {
	alter := 18
	volljaehrig := alter >= 18
	fmt.Println(volljaehrig)
}`,solution:`package main

import "fmt"

func main() {
	alter := 18
	volljaehrig := alter >= 18
	fmt.Println(volljaehrig) // alter 18 → true; alter 17 → false
}`,explanation:`18 >= 18 ist wahr, also erhält volljaehrig den Wert true und die Ausgabe lautet true. Bei 17 wäre die Bedingung falsch und volljaehrig wäre false. Der Vergleich beantwortet eine Ja-oder-Nein-Frage und liefert selbst wieder einen booleschen Wert.`,question:`Was ist der Typ des Ergebnisses von alter >= 18?`,choices:[`int`,`bool`,`string`],answer:1,feedback:`Vergleiche liefern immer einen Wahrheitswert des Typs bool.`},{id:`go-booleans`,title:`Wahrheitswerte verbinden`,minutes:8,body:`Mehrere bool-Werte lassen sich mit &&, || und ! verbinden. && bedeutet „und“: Beide Seiten müssen wahr sein. || bedeutet „oder“: Genug, wenn eine Seite wahr ist. ! kehrt einen Wert um: Aus true wird false und umgekehrt. Beginne mit bereits benannten Wahrheitswerten, damit du die Verbindung direkt lesen kannst. Klammern helfen, wenn mehrere Prüfungen zusammengekommen sind. Das Ergebnis ist selbst wieder ein bool-Wert.`,why:`Zugänge hängen oft von mehreren Voraussetzungen gleichzeitig ab.`,code:`package main

import "fmt"

func main() {
	angemeldet := true
	freigeschaltet := false
	zugriff := angemeldet && freigeschaltet
	fmt.Println(zugriff)
}`,codeNote:`&& und || kurzschließen: Die zweite Seite wird nur geprüft, wenn nötig.`,task:`Verfolge zugriff mit den beiden Werten: Warum ist das Ergebnis false, obwohl angemeldet wahr ist? Sage voraus, was !freigeschaltet ausgibt. Optional: Setze nur freigeschaltet auf true.`,starter:`package main

import "fmt"

func main() {
	angemeldet := true
	freigeschaltet := false
	zugriff := angemeldet && freigeschaltet
	fmt.Println(zugriff)
}`,solution:`package main

import "fmt"

func main() {
	angemeldet := true
	freigeschaltet := false
	zugriff := angemeldet && freigeschaltet
	fmt.Println(zugriff) // false
}`,explanation:`&& verlangt, dass beide Seiten wahr sind; freigeschaltet ist false, also ist zugriff false. !freigeschaltet kehrt false in true um. Die Ausgabe ist daher false, und ein gekehrter Wert wäre true.`,question:`Wann liefert && den Wert true?`,choices:[`Wenn beide wahr sind`,`Wenn mindestens einer wahr ist`,`Wenn beide falsch sind`],answer:0,feedback:`&& verlangt, dass beide Seiten gleichzeitig wahr sind.`},{id:`go-if-else`,title:`Wenn, dann und sonst`,minutes:8,body:`Mit if steuerst du, ob ein Block läuft. Nach if steht eine Bedingung in runden Klammern; die Anweisungen in geschweiften Klammern laufen nur, wenn die Bedingung wahr ist. Ein optionaler else-Block übernimmt den anderen Fall. Genau einer der beiden Zweige wird gewählt. Wenn beide Blöcke gemeinsame Aufgaben haben, schreibe sie nach den Blöcken. Achte auf Grenzwerte: alter >= 18 schließt genau 18 in den ersten Zweig ein.`,why:`Ein Hinweis erscheint nur, wenn seine Voraussetzung zutrifft.`,code:`package main

import "fmt"

func main() {
	punkte := 49
	if punkte >= 50 {
		fmt.Println("Bestanden")
	} else {
		fmt.Println("Weiter üben")
	}
}`,codeNote:`Go verlangt die geschweiften Klammern immer, auch bei einer einzigen Anweisung im Block.`,task:`Prüfe die Grenzwerte: Welche Ausgabe ergibt 49, welche 50? Sage voraus, warum genau ein Block läuft. Optional: Ändere nur punkte auf 50.`,starter:`package main

import "fmt"

func main() {
	punkte := 49
	if punkte >= 50 {
		fmt.Println("Bestanden")
	} else {
		fmt.Println("Weiter üben")
	}
}`,solution:`package main

import "fmt"

func main() {
	punkte := 49
	if punkte >= 50 {
		fmt.Println("Bestanden")
	} else {
		fmt.Println("Weiter üben")
	} // 49 → Weiter üben; 50 → Bestanden
}`,explanation:`Bei 49 ist punkte >= 50 falsch, also läuft der else-Zweig und gibt „Weiter üben“ aus. Bei genau 50 ist die Bedingung wahr, weil >= die Grenze einschließt; dann läuft nur der if-Block mit „Bestanden“. Beide Blöcke laufen nie gleichzeitig.`,question:`Wie viele Zweige laufen bei if mit else?`,choices:[`Immer beide`,`Keiner`,`Genau einer`],answer:2,feedback:`Die Bedingung entscheidet zwischen zwei Wegen; else ist die Alternative, kein zusätzlicher unabhängiger Schritt.`},{id:`go-slices`,title:`Scheiben (Slices)`,minutes:9,body:`Eine Scheibe fasst mehrere Werte desselben Typs zusammen. Du schreibst sie mit eckigen Klammern und Kommas, zum Beispiel []int{3, 5, 8}. Der erste Eintrag hat Index 0. Mit orte[1] liest du einen Eintrag, und len(orte) nennt die Anzahl aller Einträge. Der letzte gültige Index ist daher len(orte) - 1. Ein Zugriff außerhalb der Liste führt zum Abbruch des Programms. Prüfe deshalb Indexe vor dem Lesen, besonders bei Daten von außen.`,why:`Listen wie Preise oder Namen lassen sich als Sammlung verarbeiten.`,code:`package main

import "fmt"

func main() {
	orte := []string{"Bonn", "Kiel", "Ulm"}
	fmt.Println(orte[1])
	fmt.Println(len(orte))
}`,codeNote:`[]string{...} erstellt einen Slice; Index 0 ist der erste Eintrag.`,task:`Lies Liste und Zugriffe getrennt: Welchen Eintrag liefert Index 1, welche Zahl len? Sage beide Ausgaben voraus. Optional: Ändere nur den Index auf 0.`,starter:`package main

import "fmt"

func main() {
	orte := []string{"Bonn", "Kiel", "Ulm"}
	fmt.Println(orte[1])
	fmt.Println(len(orte))
}`,solution:`package main

import "fmt"

func main() {
	orte := []string{"Bonn", "Kiel", "Ulm"}
	fmt.Println(orte[1]) // Vorhersage: Kiel
	fmt.Println(len(orte)) // Vorhersage: 3
}`,explanation:`Die Zählung beginnt bei 0: Bonn steht an Index 0, Kiel an Index 1 und Ulm an Index 2. len zählt dagegen alle drei Einträge und ist keine Position. Die Ausgabe ist daher Kiel und dann 3.`,question:`Welcher Index bezeichnet den ersten Eintrag?`,choices:[`0`,`1`,`len(orte)`],answer:0,feedback:`Indizes beginnen bei 0; len ist die Anzahl, kein Index des ersten Eintrags.`},{id:`go-for-loop`,title:`Die einzige Schleife`,minutes:10,body:`Go kennt nur eine Schleife: for. Sie wiederholt einen Block, solange eine Bedingung wahr ist. Die Schreibweise for i := 0; i < n; i++ zählt hoch. Die Schreibweise for index, wert := range liste läuft über alle Einträge einer Scheibe. Wichtig: range kopiert jeden Wert, eine Änderung der Kopie ändert nicht die Liste. Beide Formen enden von selbst, wenn die Bedingung falsch wird oder die Scheibe zu Ende ist.`,why:`Beliebig lange Listen lassen sich ohne einzelne Ausgaben verarbeiten.`,code:`package main

import "fmt"

func main() {
	preise := []int{3, 5, 8}
	for i := 0; i < len(preise); i++ {
		fmt.Println(preise[i])
	}
}`,codeNote:`i++ ist die Kurzform von i = i + 1. Die Bedingung wird vor jedem Durchlauf geprüft.`,task:`Verfolge i durch alle Durchläufe: Welche Werte nimmt i an, welcher Eintrag wird gelesen, und wann endet die Schleife? Sage die Ausgaben der Reihe nach voraus. Optional: Ändere nur einen Preis.`,starter:`package main

import "fmt"

func main() {
	preise := []int{3, 5, 8}
	for i := 0; i < len(preise); i++ {
		fmt.Println(preise[i])
	}
}`,solution:`package main

import "fmt"

func main() {
	preise := []int{3, 5, 8}
	for i := 0; i < len(preise); i++ {
		fmt.Println(preise[i]) // i = 0, 1, 2 ergeben der Reihe nach 3, 5, 8
	}
}`,explanation:`i startet bei 0 und wird nach jedem Durchlauf um eins erhöht. Solange i kleiner als len(preise) ist, wird preise[i] gelesen: 3, dann 5, dann 8. Bei i gleich 3 ist die Bedingung falsch, denn Index 3 liegt hinter der Liste; die Schleife endet.`,question:`Welcher Index ist bei drei Einträgen der letzte gültige?`,choices:[`0`,`1`,`2`],answer:2,feedback:`Bei drei Einträgen sind die gültigen Indizes 0, 1 und 2. Der Index 3 liegt bereits dahinter.`},{id:`go-constants`,title:`Konstanten`,minutes:7,body:`Manche Werte ändern sich während des gesamten Ablaufs nicht. const legt einen solchen Wert fest, zum Beispiel const steuerSatz = 0.19. Nach der Deklaration lässt sich der Wert nicht mehr überschreiben. Das schützt vor versehentlichen Änderungen und macht den Code lesbarer: Ein Name erklärt, was die Zahl bedeutet. Verwende const für feste Regeln und := oder var für Werte, die sich tatsächlich ändern können.`,why:`Feste Regeln sollen überall denselben Wert haben.`,code:`package main

import "fmt"

func main() {
	const steuerSatz = 0.19
	netto := 100
	brutto := netto + netto*steuerSatz
	fmt.Println(brutto)
}`,codeNote:`const darf nur für Werte gelten, die Go bereits beim Kompilieren kennt.`,task:`Prüfe den Vertrag: Welchen Wert erhält brutto, und was passiert, wenn jemand steuerSatz = 0.2 schreiben will? Sage die Wirkung vor und nach dem Schutz voraus. Optional: Ändere nur den Satz auf 0.07.`,starter:`package main

import "fmt"

func main() {
	const steuerSatz = 0.19
	netto := 100
	brutto := netto + netto*steuerSatz
	fmt.Println(brutto)
}`,solution:`package main

import "fmt"

func main() {
	const steuerSatz = 0.19
	netto := 100
	brutto := netto + netto*steuerSatz
	fmt.Println(brutto) // 119
}`,explanation:`100 mal 0.19 ergibt 19, plus die 100 selbst sind 119. brutto erhält daher 119 und genau diese Zahl wird ausgegeben. Würde jemand steuerSatz = 0.2 schreiben wollen, meldet der Compiler einen Fehler, weil const den Namen dauerhaft an den ersten Wert bindet.`,question:`Was passiert, wenn jemand steuerSatz = 0.2 schreiben will?`,choices:[`Es funktioniert`,`Der Compiler meldet einen Fehler`,`Der Wert wird auf 0 gesetzt`],answer:1,feedback:`const bindet den Namen dauerhaft an den anfänglichen Wert. Eine neue Zuweisung ist nicht erlaubt.`},{id:`go-compile-errors`,title:`Fehlermeldungen des Compilers lesen`,minutes:9,body:`Go prüft den Code vor dem Ausführen Zeile für Zeile. Fehlt eine geschweifte Klammer, ist ein Name falsch geschrieben oder wurde ein Paket importiert, aber nicht verwendet, meldet der Compiler einen Fehler mit Datei und Zeilennummer. Lies zuerst die Fehlermeldung selbst, dann die angezeigte Stelle im Code. Ändere nur die vermutete Ursache und führe das Programm erneut aus, damit du die Wirkung zuordnen kannst. Groß- und Kleinschreibung zählt: Name und name sind verschiedene Namen.`,why:`Systematisches Lesen von Fehlern spart wahlloses Ratespiel.`,code:`package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(Name)
}`,codeNote:`Der Starter enthält absichtlich einen Fehler: Name ist nicht deklariert. Mit go run main.go wird die Meldung sichtbar.`,task:`Lies Deklaration und Verwendung Zeichen für Zeichen: Welcher Name wurde deklariert, welcher beim Ausgeben gelesen, und welche Fehlermeldung erwartest du? Nenne die kleinste Korrektur, ohne den Text zu ändern. Optional: Korrigiere nur die Schreibweise in der zweiten Zeile.`,starter:`package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(Name)
}`,solution:`package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(name) // Korrektur: dieselbe Schreibweise wie in der Deklaration
}`,explanation:`Deklariert ist name mit kleinem Anfangsbuchstaben. Name mit großem N wurde nicht deklariert, also meldet der Compiler „undefined: Name“. Nach der Korrektur liest die Ausgabe dieselbe Variable name, und der Text Ada bleibt unverändert.`,question:`Was prüfst du bei „undefined: Name“ zuerst?`,choices:[`Die Internetverbindung`,`Schreibweise und Deklaration von Name`,`Die Anzahl der Kommentare`],answer:1,feedback:`Die Meldung betrifft einen nicht aufgelösten Namen. Prüfe zuerst, ob er korrekt deklariert und geschrieben wurde.`},{id:`go-data-flow`,title:`Datenfluss verfolgen`,minutes:10,body:`Ein Programm verändert Werte Schritt für Schritt. Jede Zeile liest bestehende Variablen und schreibt möglicherweise neue Werte. Um das Programm zu verstehen, verfolge den Wert jeder Variable von oben nach unten, statt nur die letzte Zeile zu betrachten. Zwischenstände können ausgegeben werden, ohne das Programm zu ändern. Wenn eine Variable mehrfach beschrieben wird, gilt für alle späteren Zeilen nur der aktuell gespeicherte Wert. Das hilft dir, fremden Code und KI-generierte Abschnitte zeilenweise nachzuvollziehen.`,why:`Schrittweises Nachvollziehen macht Fehler in fremdem Code sichtbar.`,code:`package main

import "fmt"

func main() {
	preis := 10
	rabatt := 2
	endpreis := preis - rabatt
	fmt.Println(endpreis)
}`,codeNote:`Innerhalb von func main(); die Ausgabe zeigt den aktuellen Wert zum Zeitpunkt des Aufrufs.`,task:`Verfolge preis, rabatt und endpreis Zeile für Zeile: Welcher Wert steht in endpreis, und welche Ausgabe erscheint? Sage beide Werte voraus. Optional: Ändere nur rabatt auf 5.`,starter:`package main

import "fmt"

func main() {
	preis := 10
	rabatt := 2
	endpreis := preis - rabatt
	fmt.Println(endpreis)
}`,solution:`package main

import "fmt"

func main() {
	preis := 10
	rabatt := 2
	endpreis := preis - rabatt
	fmt.Println(endpreis) // 8
}`,explanation:`preis erhält 10 und rabatt erhält 2. endpreis rechnet 10 minus 2 und speichert 8. fmt.Println gibt dann 8 aus. Spätere Zeilen sehen immer nur den aktuell gespeicherten Wert einer Variable, nicht ihren Verlauf.`,question:`Was steht in einer Variable, nachdem sie neu beschrieben wurde?`,choices:[`Nur der erste Wert`,`Nur der zuletzt gespeicherte Wert`,`Alle Werte zugleich`],answer:1,feedback:`Eine Variable hält immer nur ihren aktuellen Wert; ältere Werte werden überschrieben.`},{id:`go-functions-1`,title:`Eigene Funktionen ohne Parameter`,minutes:10,body:`Eine eigene Funktion bündelt Anweisungen unter einem Namen. Mit func name() legst du sie an, der Körper steht in geschweiften Klammern. Die Definition allein führt den Körper noch nicht aus. Erst ein Aufruf mit dem Namen und runden Klammern startet ihn. So lässt sich derselbe Ablauf mehrfach verwenden. Diese erste Funktion bekommt noch keine Eingaben und liefert kein eigenes Ergebnis zurück; sie führt lediglich ihre festgelegten Anweisungen aus.`,why:`Wiederkehrende Schritte brauchen nur noch eine gemeinsame Definition.`,code:`package main

import "fmt"

func pausche() {
	fmt.Println("Pause machen")
}

func main() {
	pausche()
	pausche()
}`,codeNote:`func main() ist der Startpunkt; jeder Aufruf von pausche() startet den Körper erneut.`,task:`Lies Definition und Aufruf getrennt: Was geschieht beim Lesen der Definition allein, und was erst beim Aufruf? Wie oft erscheint die Ausgabe bei zwei Aufrufen? Optional: Füge einen dritten Aufruf hinzu.`,starter:`package main

import "fmt"

func pausche() {
	fmt.Println("Pause machen")
}

func main() {
	pausche()
	pausche()
}`,solution:`package main

import "fmt"

func pausche() {
	fmt.Println("Pause machen")
}

func main() {
	pausche()
	pausche()
	pausche() // Vorhersage: dreimal "Pause machen"
}`,explanation:`Die Definition legt nur fest, welche Anweisungen zum Namen pausche gehören; sie gibt noch nichts aus. Jeder Aufruf startet den Körper erneut. Mit drei Aufrufen erscheint „Pause machen“ dreimal, obwohl der Körper nur einmal geschrieben steht.`,question:`Wann läuft der Körper einer solchen Funktion?`,choices:[`Beim Aufruf`,`Nur beim Schreiben der Definition`,`Bei jedem Paketimport`],answer:0,feedback:`Die Definition stellt die Funktion bereit. Ein Aufruf wie pausche() startet ihre Anweisungen.`},{id:`go-functions-2`,title:`Eingaben annehmen und Ergebnisse zurückgeben`,minutes:11,body:`Ein Parameter ist ein Name für eine Eingabe der Funktion und steht in den runden Klammern der Definition. Beim Aufruf setzt du dort einen konkreten Wert ein, das Argument. Mit return gibt die Funktion ein Ergebnis an die aufrufende Stelle zurück und beendet den Aufruf. return ist keine Konsolenausgabe: fmt.Println zeigt etwas an, während return einen Wert für das weitere Programm bereitstellt. Speichere das Ergebnis ruhig in einer Variablen.`,why:`Berechnungen werden mit unterschiedlichen Eingaben wiederverwendbar und prüfbar.`,code:`package main

import "fmt"

func brutto(netto float64) float64 {
	return netto * 1.19
}

func main() {
	fmt.Println(brutto(100))
}`,codeNote:`float64 hinter den Klammern ist der Rückgabetyp; return liefert den Wert des selben Typs.`,task:`Verfolge den Aufruf brutto(100): Welcher Wert kommt als Parameter an, was liefert return, und welche Zeile macht das Ergebnis sichtbar? Sage die Ausgabe voraus. Optional: Ändere nur das Argument auf 50.`,starter:`package main

import "fmt"

func brutto(netto float64) float64 {
	return netto * 1.19
}

func main() {
	fmt.Println(brutto(100))
}`,solution:`package main

import "fmt"

func brutto(netto float64) float64 {
	return netto * 1.19
}

func main() {
	fmt.Println(brutto(100)) // Vorhersage: 119
}`,explanation:`Beim Aufruf wird 100 zum Wert des Parameters netto. return beendet den Aufruf mit dem Wert 119; dieser Wert steht dann in der äußeren fmt.Println-Anweisung und wird erst dort sichtbar. Parameter und Rückgabe transportieren den Wert, fmt.Println zeigt ihn nur an.`,question:`Wozu dient return in einer Funktion?`,choices:[`Zum automatischen Anzeigen`,`Zur Rückgabe an die aufrufende Stelle`,`Zum Umbenennen aller Variablen`],answer:1,feedback:`return liefert einen Wert und beendet den aktuellen Funktionsaufruf. Für eine sichtbare Ausgabe brauchst du weiterhin etwa fmt.Println.`}]},{id:`core`,title:`Go-Typen und Datenstrukturen`,level:`Aufbau`,icon:`🧩`,description:`Scheiben, Maps, Wertkopien, Zeiger, Strukturen, Methoden und Schnittstellen.`,lessons:[{id:`go-slices-deep`,title:`Scheiben kopieren und wachsen lassen`,minutes:9,body:`Eine Scheibe besteht aus einem Zeiger auf das unterliegende Array, einer Länge und einer Kapazität. append fügt Einträge hinzu; wenn der Platz nicht reicht, stellt Go ein größeres Array bereit und kopiert die Werte über. Zwei Scheiben können deshalb auf dasselbe Array verweisen, auch wenn sie unterschiedliche Längen haben. Eine Scheibe an eine andere zuzuweisen kopiert nur die Kopfdaten, nicht die Werte im Array. Prüfe nach append, ob beide Scheiben dieselben Inhalte zeigen.`,why:`Mitgeteilte Unterliegende Arrays erklären überraschende Änderungen an Scheiben.`,code:`package main

import "fmt"

func main() {
	zahlen := []int{1, 2, 3}
	mehr := append(zahlen, 4)
	zahlen[0] = 99
	fmt.Println(zahlen, mehr)
}`,codeNote:`append kann ein neues Array anlegen; dann sind zahlen und mehr unabhängig voneinander.`,task:`Verfolge den Diff: Teilen zahlen und mehr nach append dasselbe Array? Was wird für beide Scheiben ausgegeben, und welche Zeile verändert Inhalte beiderseits? Sage die Ausgaben voraus. Optional: Kopiere die Scheibe vor append mit append([]int{}, zahlen...).`,starter:`package main

import "fmt"

func main() {
	zahlen := []int{1, 2, 3}
	mehr := append(zahlen, 4)
	zahlen[0] = 99
	fmt.Println(zahlen, mehr)
}`,solution:`package main

import "fmt"

func main() {
	zahlen := []int{1, 2, 3}
	mehr := append(zahlen, 4)
	zahlen[0] = 99
	fmt.Println(zahlen, mehr) // [99 2 3] [1 2 3 4]
}`,explanation:`Das Start-Array hat genau Platz für drei Elemente, also legt append für mehr ein neues Array an. zahlen und mehr verweisen danach auf unterschiedliche Arrays; zahlen[0] = 99 ändert nur zahlen. Die Ausgabe ist [99 2 3] und danach [1 2 3 4].`,question:`Was kopiert das Zuweisen einer Scheibe an eine andere?`,choices:[`Nur die Kopfdaten`,`Auch das unterliegende Array`,`Nichts`],answer:0,feedback:`Nur Zeiger, Länge und Kapazität werden kopiert; das Array bleibt geteilt, es sei denn, du kopierst explizit.`},{id:`go-maps`,title:`Map-Schlüssel und Werte`,minutes:9,body:`Eine Map speichert Werte unter Schlüsseln, zum Beispiel map[string]int für Preise nach Produktname. Du liest einen Wert mit preise["Heft"] und schreibst mit preise["Heft"] = 3. Ein fehlender Schlüssel liefert den Nullwert des Wertetyps, für int also 0. Beim Zuweisen an einen nil-Map entsteht ein Laufzeitabbruch; erstelle Maps mit make oder mit einer Map-Literale. Teste mit einem zweiten Rückgabewert, ob ein Schlüssel wirklich vorhanden ist.`,why:`Preise oder Bestände lassen sich schnell nach einem Namen finden.`,code:`package main

import "fmt"

func main() {
	preise := map[string]int{"Heft": 3, "Stift": 2}
	wert, vorhanden := preise["Heft"]
	fmt.Println(wert, vorhanden)
	wert, vorhanden = preise["Lineal"]
	fmt.Println(wert, vorhanden)
}`,codeNote:`Der zweite Rückgabewert sagt, ob der Schlüssel in der Map steht.`,task:`Prüfe beide Abfragen: Welcher Wert und welcher Wahrheitswert werden für "Heft" ausgegeben, welche für "Lineal"? Was sagt der zweite Rückgabewert über ein fehlendes Schlüsselpaar aus? Optional: Ändere nur den gesuchten Schlüssel auf "Stift".`,starter:`package main

import "fmt"

func main() {
	preise := map[string]int{"Heft": 3, "Stift": 2}
	wert, vorhanden := preise["Heft"]
	fmt.Println(wert, vorhanden)
	wert, vorhanden = preise["Lineal"]
	fmt.Println(wert, vorhanden)
}`,solution:`package main

import "fmt"

func main() {
	preise := map[string]int{"Heft": 3, "Stift": 2}
	wert, vorhanden := preise["Heft"]
	fmt.Println(wert, vorhanden) // 3 true
	wert, vorhanden = preise["Lineal"]
	fmt.Println(wert, vorhanden) // 0 false
}`,explanation:`Das Komma-ok-Muster liefert für vorhandene Schlüssel den Wert und true. Für den fehlenden Schlüssel "Lineal" liefert es den Nullwert 0 und false. So kannst du unterscheiden, ob ein Schlüssel fehlt oder ob der gespeicherte Wert selbst 0 ist.`,question:`Was liefert der zweite Rückgabewert bei einem fehlenden Schlüssel?`,choices:[`Den Schlüssel selbst`,`false`,`Den Nullwert des Schlüssels`],answer:1,feedback:`fehlend → ok ist false; vorhanden → ok ist true.`},{id:`go-value-semantics`,title:`Wertkopien verstehen`,minutes:9,body:`Zuweisungen in Go kopieren Werte. Bei einem Slice wird nur der Kopf kopiert: Zeiger, Länge und Kapazität. Beide Slices zeigen danach auf dasselbe unterliegende Array; eine Änderung über den Index einer Scheibe ist über die andere sichtbar. Ganzzahlen, Text und bool-Werte dagegen sind unabhängige Kopien. Wenn du eine vollständige Kopie eines Slice willst, musst du ein neues Array anlegen und die Einträge einzeln kopieren.`,why:`Gemeinsame Arrays erklären, warum eine scheinbar lokale Änderung andere Stellen betrifft.`,code:`package main

import "fmt"

func main() {
	liste := []int{1, 2, 3}
	kopie := liste
	kopie[0] = 9
	fmt.Println(liste[0], kopie[0])
}`,codeNote:`kopie := liste kopiert den Slice-Kopf, nicht die Elemente im Array.`,task:`Verfolge die beiden Scheiben: Sind sie nach der Zuweisung unabhängig? Welcher Wert wird für liste[0] ausgegeben, nachdem kopie[0] geändert wurde? Sage beide Ausgaben voraus. Optional: Ersetze die Zuweisung durch eine echte Element-für-Element-Kopie.`,starter:`package main

import "fmt"

func main() {
	liste := []int{1, 2, 3}
	kopie := liste
	kopie[0] = 9
	fmt.Println(liste[0], kopie[0])
}`,solution:`package main

import "fmt"

func main() {
	liste := []int{1, 2, 3}
	kopie := liste
	kopie[0] = 9
	fmt.Println(liste[0], kopie[0]) // 9 9
}`,explanation:`Nach kopie := liste zeigen beide Scheiben auf dasselbe unterliegende Array. kopie[0] = 9 ändert daher das geteilte Array, und liste[0] liest denselben Wert 9. Die Scheiben sind nicht unabhängig; nur der Kopf wurde kopiert.`,question:`Was wird bei kopie := liste kopiert?`,choices:[`Nur die Kopfdaten der Scheibe`,`Auch alle Elemente im Array`,`Gar nichts`],answer:0,feedback:`Zeiger, Länge und Kapazität werden kopiert; das Array bleibt geteilt.`},{id:`go-pointers`,title:`Zeiger und geteilte Werte`,minutes:10,body:`Ein Zeiger speichert die Speicheradresse eines Werts. Mit &name erhältst du die Adresse, mit *name liest oder schreibst du den Wert an dieser Adresse. Eine Funktion erhält normalerweise eine Kopie; übergibst du stattdessen einen Zeiger, kann die Funktion den ursprünglichen Wert ändern. Zeiger sind nützlich, um große Daten ohne Kopie weiterzureichen oder einen fehlenden Wert durch nil darzustellen. Dereferenziere niemals einen nil-Zeiger.`,why:`Über Zeiger können mehrere Stellen denselben Wert lesen und ändern.`,code:`package main

import "fmt"

func main() {
	punkte := 42
	zeiger := &punkte
	*zeiger = 7
	fmt.Println(punkte)
}`,codeNote:`&punkte liefert die Adresse, *zeiger greift auf den Wert dahinter zu.`,task:`Verfolge die Adresse: Was speichert zeiger, welche Wirkung hat *zeiger = 7, und welche Ausgabe ergibt sich für punkte? Optional: Ändere nur den neuen Wert auf 0.`,starter:`package main

import "fmt"

func main() {
	punkte := 42
	zeiger := &punkte
	*zeiger = 7
	fmt.Println(punkte)
}`,solution:`package main

import "fmt"

func main() {
	punkte := 42
	zeiger := &punkte
	*zeiger = 7
	fmt.Println(punkte) // 7
}`,explanation:`zeiger speichert die Speicheradresse von punkte. *zeiger = 7 schreibt den Wert 7 an genau diese Adresse, also verändert es die ursprüngliche Variable. fmt.Println gibt danach 7 aus. Die beiden Namen beziehen sich auf denselben Speicherort.`,question:`Was bedeutet &punkte?`,choices:[`Der Wert von punkte`,`Die Speicheradresse von punkte`,`Eine Kopie von punkte`],answer:1,feedback:`& liefert die Adresse, mit * greift man auf den Wert an der Adresse zu.`},{id:`go-structs`,title:`Strukturen`,minutes:9,body:`Eine Struktur fasst benannte Felder unterschiedlicher Typen zusammen, zum Beispiel ein Produkt mit Name und Preis in Cent. Du erstellst eine Struktur mit produkt := Produkt{Name: "Heft", Preis: 3}. Mit dem Punkt liest und schreibst du Felder, zum Beispiel produkt.Preis. Strukturen werden wie andere Werte kopiert: Eine Zuweisung kopiert alle Felder. Verknüpfte Felder bleiben dennoch dieselben Werte, keine Verweise auf andere Strukturen.`,why:`Zusammengehörige Daten bleiben über benannte Felder zugeordnet.`,code:`package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func main() {
	artikel := Produkt{Name: "Heft", Preis: 3}
	fmt.Println(artikel.Name, artikel.Preis)
}`,codeNote:`type Produkt struct definiert den Typ außerhalb von func main(); Felder mit großem Anfangsbuchstaben sind außerhalb des Pakets sichtbar.`,task:`Lies die Struktur als Schlüssel-Wert-Paare: Welches Feld enthält den Titel, welcher den Preis, und welche beiden Werte werden ausgegeben? Optional: Ändere nur den Preis auf 5.`,starter:`package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func main() {
	artikel := Produkt{Name: "Heft", Preis: 3}
	fmt.Println(artikel.Name, artikel.Preis)
}`,solution:`package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func main() {
	artikel := Produkt{Name: "Heft", Preis: 3}
	fmt.Println(artikel.Name, artikel.Preis) // Heft 3
}`,explanation:`Name enthält den Text „Heft“ und Preis die Zahl 3. Mit dem Punkt liest man jeweils das passende Feld, und fmt.Println gibt beide Werte in der aufgerufenen Reihenfolge aus: Heft und dann 3.`,question:`Wie liest man ein Feld einer Struktur?`,choices:[`struktur[Feld]`,`struktur.Feld`,`Feld.struktur`],answer:1,feedback:`Mit dem Punkt zuerst die Struktur, dann den Feldnamen.`},{id:`go-methods`,title:`Methoden mit Empfänger`,minutes:10,body:`Eine Funktion kann an einen Typ gebunden werden; man nennt das eine Methode. Der Empfänger steht in Klammern vor dem Funktionsnamen, zum Beispiel func (p Produkt) PreisMitSteuer() float64. Innerhalb der Methode greift p auf die Felder der Struktur zu. Ein Zeiger-Empfänger, zum Beispiel func (p *Produkt), erlaubt Änderungen an der ursprünglichen Struktur. Wert-Empfänger arbeiten auf einer Kopie und verändern das Original nicht.`,why:`Methoden verbinden Daten mit den Operationen, die auf ihnen sinnvoll sind.`,code:`package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func (p Produkt) MitSteuer() float64 {
	return float64(p.Preis) * 1.19
}

func main() {
	artikel := Produkt{Name: "Heft", Preis: 3}
	fmt.Println(artikel.MitSteuer())
}`,codeNote:`Der Wert-Empfänger p kopiert die Struktur; float64(p.Preis) wandelt int in float64 um.`,task:`Verfolge den Aufruf: Welchen Wert hat p.Preis, was rechnet die Methode, und welche Ausgabe erscheint? Sage die Methode für Preis 3 voraus. Optional: Ändere nur den Preis in der Struktur auf 7.`,starter:`package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func (p Produkt) MitSteuer() float64 {
	return float64(p.Preis) * 1.19
}

func main() {
	artikel := Produkt{Name: "Heft", Preis: 3}
	fmt.Println(artikel.MitSteuer())
}`,solution:`package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func (p Produkt) MitSteuer() float64 {
	return float64(p.Preis) * 1.19
}

func main() {
	artikel := Produkt{Name: "Heft", Preis: 3}
	fmt.Println(artikel.MitSteuer()) // 3.57
}`,explanation:`Mit dem Wert-Empfänger wird artikel kopiert in p. p.Preis ist 3, float64(3) mal 1.19 ergibt 3.57. Die Methode liefert 3.57 und fmt.Println gibt es aus. Das Original artikel bleibt unverändert.`,question:`Was bewirkt ein Wert-Empfänger in einer Methode?`,choices:[`Er ändert das Original dauerhaft`,`Er arbeitet auf einer Kopie`,`Er löscht die Struktur`],answer:1,feedback:`Der Empfänger erhält eine Kopie der Struktur; Änderungen an p betreffen nicht die ursprüngliche Variable.`},{id:`go-interfaces`,title:`Schnittstellen`,minutes:10,body:`Eine Schnittstelle beschreibt, welche Methoden ein Typ besitzen muss, zum Beispiel type Preisträger interface { Preis() int }. Jeder Typ, der diese Methode hat, erfüllt die Schnittstelle automatisch; es gibt kein explizites Implementieren. Das erlaubt es, verschiedene Typen über dieselbe Schnittstelle zu behandeln. Eine Variable vom Schnittstellentyp kann jeden Wert aufnehmen, der die geforderten Methoden bereitstellt. Prüfe vor dem Gebrauch, ob ein Wert die Schnittstelle erfüllt.`,why:`Verschiedene Typen lassen sich austauschbar über gemeinsame Methoden nutzen.`,code:`package main

import "fmt"

type Bezahlbar interface {
	Betrag() int
}

type Heft struct{ Preis int }

func (h Heft) Betrag() int { return h.Preis }

func main() {
	var z Bezahlbar = Heft{Preis: 5}
	fmt.Println(z.Betrag())
}`,codeNote:`Heft erfüllt Bezahlbar implizit durch die Methode Betrag; es gibt kein separates Implements-Schlüsselwort.`,task:`Prüfe den Vertrag: Erfüllt Heft die Schnittstelle Bezahlbar, welche Methode muss es haben, und welche Ausgabe ergibt z.Betrag()? Optional: Ändere nur den Preis auf 8.`,starter:`package main

import "fmt"

type Bezahlbar interface {
	Betrag() int
}

type Heft struct{ Preis int }

func (h Heft) Betrag() int { return h.Preis }

func main() {
	var z Bezahlbar = Heft{Preis: 5}
	fmt.Println(z.Betrag())
}`,solution:`package main

import "fmt"

type Bezahlbar interface {
	Betrag() int
}

type Heft struct{ Preis int }

func (h Heft) Betrag() int { return h.Preis }

func main() {
	var z Bezahlbar = Heft{Preis: 5}
	fmt.Println(z.Betrag()) // 5
}`,explanation:`Heft besitzt die geforderte Methode Betrag() int und erfüllt Bezahlbar daher automatisch, ohne ein explizites Schlüsselwort. Die Variable z vom Schnittstellentyp nimmt den Heft-Wert auf und z.Betrag() liefert den gespeicherten Preis 5.`,question:`Wie erfüllt ein Typ eine Schnittstelle in Go?`,choices:[`Durch explizites Implements`,`Automatisch, wenn alle Methoden vorhanden sind`,`Nur über Vererbung`],answer:1,feedback:`Go prüft implizit: Hat der Typ alle geforderten Methoden, erfüllt er die Schnittstelle.`},{id:`go-nil-empty`,title:`nil und leere Werte unterscheiden`,minutes:8,body:`nil bedeutet „kein Wert“ und ist der Nullwert für Zeiger, Slices, Maps, Funktionen und Schnittstellen. Ein leerer Slice []int{} hat dagegen Länge 0, ist aber nicht nil. Das ist wichtig: Auf einen nil-Slice kannst du zugreifen und liest den Nullwert; in eine nil-Map zu schreiben führt zum Laufzeitabbruch. structs haben keine nil-Werte; ihre Felder erhalten die Nullwerte ihres Typs. Prüfe gezielt auf nil, bevor du Werte beschreibst.`,why:`nil und leer verhalten sich unterschiedlich, besonders beim Schreiben.`,code:`package main

import "fmt"

func main() {
	var liste []int
	fmt.Println(len(liste))
	liste[0] = 1
}`,codeNote:`Der Starter bricht mit einem Laufzeitfehler ab, da ein nil-Slice keine Elemente hat.`,task:`Lies den Code wie einen Audit: Was ist der Unterschied zwischen nil und leer, an welcher Stelle bricht das Programm ab, und wie würdest du den Slice sicher anlegen? Optional: Ersetze die Deklaration durch liste := []int{}.`,starter:`package main

import "fmt"

func main() {
	var liste []int
	fmt.Println(len(liste))
	liste[0] = 1
}`,solution:`package main

import "fmt"

func main() {
	var liste []int
	fmt.Println(len(liste)) // 0, sicher lesbar
	if liste == nil {
		fmt.Println("nil")
	}
}`,explanation:`var liste []int erzeugt einen nil-Slice mit Länge 0; das Lesen von len ist sicher und gibt 0 aus. Ein Schreiben wie liste[0] = 1 würde jedoch mit einem Laufzeitabbruch enden, weil kein Array dahintersteckt. Ein leerer Slice []int{} wäre dagegen nicht nil und beschreibbar.`,question:`Was ist der Unterschied zwischen nil und einem leeren Slice?`,choices:[`Es gibt keinen Unterschied`,`nil ist kein Wert, ein leerer Slice hat Länge 0`,`Nur leere Slices haben Elemente`],answer:1,feedback:`nil bedeutet nicht vorhanden; []int{} ist vorhanden, aber leer.`}]},{id:`runtime`,title:`Laufzeit, Module und Nebenläufigkeit`,level:`Fortgeschritten`,icon:`⚙️`,description:`Fehler, Pakete, Tests, Ressourcen, Goroutinen, Kontext und HTTP-APIs.`,lessons:[{id:`go-errors`,title:`Fehler explizit behandeln`,minutes:9,body:`Go wirft Fehler nicht automatisch, sondern gibt sie als eigenen Rückgabewert zurück, meist an letzter Stelle. Ein Fehler hat den Typ error; nil bedeutet, alles verlief gut. Prüfe mit if err != nil unmittelbar nach einem Aufruf, ob etwas schiefging, und reagiere dort, zum Beispiel mit einer Rückgabe oder einer Meldung. Ein ignorierter Fehler kann später zu stillschweigend falschen Ergebnissen führen. Jede Funktion, die scheitern kann, sollte den Vertrag durch den Fehlerrückgabewert dokumentieren.`,why:`Fehler werden dort sichtbar, wo sie entstehen, statt später Ursachen zu verwischen.`,code:`package main

import "fmt"

func leseZahl(text string) (int, error) {
	return 0, fmt.Errorf("nicht verfügbar")
}

func main() {
	wert, err := leseZahl("Heft")
	if err != nil {
		fmt.Println("Fehler:", err)
		return
	}
	fmt.Println(wert)
}`,codeNote:`if err != nil prüft direkt nach dem Aufruf; return beendet main frühzeitig bei einem Fehler.`,task:`Verfolge den Pfad: Welchen Rückgabewert liefert leseZahl, was prüft if err != nil, und welche Ausgabe erscheint? Optional: Ersetze nur die Meldung durch einen eigenen Text.`,starter:`package main

import "fmt"

func leseZahl(text string) (int, error) {
	return 0, fmt.Errorf("nicht verfügbar")
}

func main() {
	wert, err := leseZahl("Heft")
	if err != nil {
		fmt.Println("Fehler:", err)
		return
	}
	fmt.Println(wert)
}`,solution:`package main

import "fmt"

func leseZahl(text string) (int, error) {
	return 0, fmt.Errorf("nicht verfügbar")
}

func main() {
	wert, err := leseZahl("Heft")
	if err != nil {
		fmt.Println("Fehler:", err)
		return
	}
	fmt.Println(wert) // Fehler: nicht verfügbar
}`,explanation:`leseZahl liefert immer den Wert 0 und einen Fehler. if err != nil erkennt den Fehler, gibt „Fehler: nicht verfügbar“ aus und beendet main mit return. fmt.Println(wert) wird daher nie erreicht und der Wert 0 nie ausgegeben.`,question:`Was bedeutet err == nil nach einem Aufruf?`,choices:[`Es trat ein Fehler auf`,`Alles verlief gut`,`Der Wert ist 0`],answer:1,feedback:`nil signalisiert, dass kein Fehler vorliegt und der normale Rückgabewert verwendet werden kann.`},{id:`go-error-wrapping`,title:`Fehler umschließen und prüfen`,minutes:10,body:`Mit fmt.Errorf und dem Verb %w kannst du einen Fehler umschließen und zusätzliche Informationen hinzufügen, ohne den ursprünglichen Fehler zu verlieren. Später prüfst du mit errors.Is, ob ein bestimmter Fehler in der Kette steckt, und mit errors.As, ob ein Fehler einen bestimmten Typ hat. So unterscheidst du erwartete Fehler, zum Beispiel „nicht gefunden“, von technischen Problemen. Ein verdeckter Fehler ohne %w ist für errors.Is nicht mehr auffindbar.`,why:`Ursachen bleiben in einer Fehlerkette nachvollziehbar.`,code:`package main

import (
	"errors"
	"fmt"
)

var errNichtGefunden = fmt.Errorf("element nicht gefunden")

func suche(id int) error {
	return fmt.Errorf("suche %d: %w", id, errNichtGefunden)
}

func main() {
	err := suche(7)
	fmt.Println(errors.Is(err, errNichtGefunden))
}`,codeNote:`errors.Is durchsucht die Kette umschlossener Fehler; %w macht die Verpackung sichtbar.`,task:`Verfolge die Kette: Welchen Fehler erzeugt suche(7), wird errors.Is ihn als errNichtGefunden erkennen, und welche Ausgabe erscheint? Optional: Ersetze nur %w durch %s und lies die Auswirkung auf errors.Is voraus.`,starter:`package main

import (
	"errors"
	"fmt"
)

var errNichtGefunden = fmt.Errorf("element nicht gefunden")

func suche(id int) error {
	return fmt.Errorf("suche %d: %w", id, errNichtGefunden)
}

func main() {
	err := suche(7)
	fmt.Println(errors.Is(err, errNichtGefunden))
}`,solution:`package main

import (
	"errors"
	"fmt"
)

var errNichtGefunden = fmt.Errorf("element nicht gefunden")

func suche(id int) error {
	return fmt.Errorf("suche %d: %w", id, errNichtGefunden)
}

func main() {
	err := suche(7)
	fmt.Println(errors.Is(err, errNichtGefunden)) // true
}`,explanation:`%w verpackt den ursprünglichen Fehler in einen neuen Fehler mit zusätzlichem Kontext. errors.Is sucht die ganze Kette durch und findet errNichtGefunden wieder, deshalb lautet die Ausgabe true. Ohne %w wäre der Ursprungsfehler verdeckt.`,question:`Wozu dient %w in fmt.Errorf?`,choices:[`Nur für die Textformatierung`,`Zum Umschließen eines Fehlers mit Ursache`,`Zum Ignorieren des Fehlers`],answer:1,feedback:`%w bewahrt den ursprünglichen Fehler für errors.Is auf, sodass er später wiedererkannt werden kann.`},{id:`go-packages-modules`,title:`Pakete und Module`,minutes:10,body:`Ein Paket fasst zusammengehörigen Code in einem Ordner zusammen. Der Paketname folgt auf package und muss in allen Dateien des Ordners identisch sein. Nur Namen mit großem Anfangsbuchstaben sind außerhalb des Pakets sichtbar. Ein Modul wird mit go init gestartet und durch eine Datei go.mod mit einem Modulpfad identifiziert. Andere Pakete importierst du mit diesem Pfad und dem Paketnamen. Halte Pakete klein und benenne sie nach ihrer Aufgabe.`,why:`Sichtbarkeitsregeln schützen interne Details und legen eine öffentliche Schnittstelle fest.`,code:`// Datei: preis/paket.go
package preis

func CentBetrag(euro float64) int {
	return int(euro * 100)
}

// Datei: main.go
package main

import (
	"fmt"

	"beispiel.de/warenkorb/preis"
)

func main() {
	fmt.Println(preis.CentBetrag(2.50))
}`,codeNote:`Zwei Dateien in einem Modul mit go.mod; ausführen mit go run main.go im Modulordner.`,task:`Prüfe die beiden Dateien: Welcher Name ist außerhalb des Pakets sichtbar, welcher Modulpfad wird importiert, und welche Ausgabe erscheint? Optional: Ändere nur den Betrag auf 3.75.`,starter:`// Datei: preis/paket.go
package preis

func CentBetrag(euro float64) int {
	return int(euro * 100)
}

// Datei: main.go
package main

import (
	"fmt"

	"beispiel.de/warenkorb/preis"
)

func main() {
	fmt.Println(preis.CentBetrag(2.50))
}`,solution:`// Datei: preis/paket.go
package preis

func CentBetrag(euro float64) int {
	return int(euro * 100)
}

// Datei: main.go
package main

import (
	"fmt"

	"beispiel.de/warenkorb/preis"
)

func main() {
	fmt.Println(preis.CentBetrag(2.50)) // 250
}`,explanation:`CentBetrag beginnt mit einem Großbuchstaben und ist deshalb außerhalb des Pakets sichtbar; eine kleingeschriebene Funktion bliebe intern. Der Import nutzt den Modulpfad beispiel.de/warenkorb/preis und den Paketnamen preis. 2.50 mal 100 ergibt 250, die Ganzzahlumwandlung liefert 250.`,question:`Welche Namen sind außerhalb eines Pakets sichtbar?`,choices:[`Alle Namen`,`Nur Namen mit großem Anfangsbuchstaben`,`Nur Funktionsnamen`],answer:1,feedback:`Der große Anfangsbuchstabe ist die Exportregel in Go: Nur exportierte Namen können von anderen Paketen verwendet werden.`},{id:`go-testing`,title:`Tests schreiben und lesen`,minutes:11,body:`Das Paket testing stellt test-Funktionen bereit, die mit Test beginnen und *testing.T als Parameter erhalten. t.Error oder t.Fail markieren einen fehlgeschlagenen Test, wenn die tatsächliche Ausgabe von der Erwartung abweicht. Tabellengestützte Tests fassen viele Fälle in einer Liste zusammen und laufen jeden Fall mit t.Run. Prüfe Normalfälle, Grenzwerte und ungültige Eingaben getrennt. Ein bestandener Test belegt nur die geprüften Fälle, nicht die gesamte Korrektheit.`,why:`Tests machen Änderungen überprüfbar und bewahren Regeln vor Regressionen.`,code:`package main

import "testing"

func summe(a, b int) int {
	return a + b
}

func TestSumme(t *testing.T) {
	got := summe(2, 3)
	want := 5
	if got != want {
		t.Errorf("summe(2, 3) = %d; will %d", got, want)
	}
}`,codeNote:`Datei endet auf _test.go; ausführen mit go test ./... im Modulordner.`,task:`Lies den Test als Spezifikation: Welcher Aufruf wird geprüft, welcher Wert wird erwartet, und was passiert bei einer Abweichung? Optional: Ergänze nur einen weiteren Fall für summe(0, 0).`,starter:`package main

import "testing"

func summe(a, b int) int {
	return a + b
}

func TestSumme(t *testing.T) {
	got := summe(2, 3)
	want := 5
	if got != want {
		t.Errorf("summe(2, 3) = %d; will %d", got, want)
	}
}`,solution:`package main

import "testing"

func summe(a, b int) int {
	return a + b
}

func TestSumme(t *testing.T) {
	got := summe(2, 3)
	want := 5
	if got != want {
		t.Errorf("summe(2, 3) = %d; will %d", got, want)
	}
}

func TestSummeNull(t *testing.T) {
	got := summe(0, 0)
	want := 0
	if got != want {
		t.Errorf("summe(0, 0) = %d; will %d", got, want)
	}
}`,explanation:`summe(2, 3) liefert 5, was dem erwarteten Wert entspricht; t.Errorf wird nicht aufgerufen und der Test besteht. Bei einer Abweichung würde t.Errorf die Differenz ins Testergebnis schreiben und den Test als fehlgeschlagen markieren. Der zusätzliche Fall sichert den Grenzwert 0 ab.`,question:`Was markiert einen fehlgeschlagenen Test?`,choices:[`fmt.Println`,`t.Errorf bei Abweichung`,`Ein return-Wert`],answer:1,feedback:`t.Errorf schreibt die Abweichung ins Testergebnis und markiert den Test als fehlgeschlagen, ohne das Programm abzubrechen.`},{id:`go-defer`,title:`Ressourcen mit defer freigeben`,minutes:9,body:`defer plant einen Funktionsaufruf für den Zeitpunkt, an dem die umgebende Funktion zurückkehrt. Egal ob die Funktion normal endet oder durch einen Fehler vorzeitig beendet wird, der aufgeschobene Aufruf läuft dennoch. Das ist ideal, um Dateien zu schließen oder Ressourcen freizugeben, direkt nach dem Öffnen. Mehrere defer-Aufrufe werden in umgekehrter Reihenfolge ausgeführt, zuletzt aufgeschoben wird zuerst ausgeführt. Öffne eine Ressource und plane ihre Freigabe im selben Schritt.`,why:`Freigaben geschehen auch bei frühen Fehler-Returns zuverlässig.`,code:`package main

import "fmt"

func main() {
	defer fmt.Println("Puffer leeren")
	defer fmt.Println("Datei schließen")
	fmt.Println("Arbeit erledigt")
}`,codeNote:`Ohne externe Datei: defer zeigt die Reihenfolge der Aufgeschobenen; in der Praxis schließt man damit etwa Dateien.`,task:`Verfolge die drei Zeilen: Welche Ausgabe erscheint zuerst, wann laufen die aufgeschobenen Aufrufe, und in welcher Reihenfolge? Optional: Füge einen dritten defer hinzu.`,starter:`package main

import "fmt"

func main() {
	defer fmt.Println("Puffer leeren")
	defer fmt.Println("Datei schließen")
	fmt.Println("Arbeit erledigt")
}`,solution:`package main

import "fmt"

func main() {
	defer fmt.Println("Puffer leeren")
	defer fmt.Println("Datei schließen")
	defer fmt.Println("Speicher freigeben")
	fmt.Println("Arbeit erledigt")
}`,explanation:`fmt.Println("Arbeit erledigt") läuft sofort und gibt zuerst aus. Wenn main zurückkehrt, laufen die defer-Aufrufe in umgekehrter Anmeldeordnung: zuerst „Speicher freigeben“, dann „Puffer leeren“, zuletzt „Datei schließen“. Auch ein früher return würde die aufgeschobenen Aufrufe nicht auslassen.`,question:`In welcher Reihenfolge laufen mehrere defer-Aufrufe?`,choices:[`In der Reihenfolge der Planung`,`Umgekehrt zur Planung`,`Gleichzeitig`],answer:1,feedback:`Zuletzt aufgeschoben wird zuerst ausgeführt (Last-In-First-Out).`},{id:`go-goroutines-channels`,title:`Goroutinen und Kanäle`,minutes:11,body:`Mit go funktionsaufruf startest du einen leichtgewichtigen Nebenläufigkeitsablauf, der unabhängig vom Hauptprogramm läuft. Der Hauptablauf wartet nicht automatisch auf Goroutinen; endet main, endet das gesamte Programm. Ein Kanal vom Typ chan int überträgt Werte zwischen Goroutinen: <-chan sendet oder empfängt je nach Pfeilrichtung. Kanaloperationen blockieren, bis die Gegenstelle bereit ist. Nutze Kanäle, um Ergebnisse sicher zu übergeben, statt gemeinsame Variablen ohne Schutz zu ändern.`,why:`Goroutinen erledigen Arbeiten nebenbei, Kanäle machen den Austausch sicher.`,code:`package main

import "fmt"

func sende(kanal chan<- int) {
	kanal <- 7
}

func main() {
	kanal := make(chan int)
	go sende(kanal)
	fmt.Println(<-kanal)
}`,codeNote:`chan<- int darf nur senden; <-kanal empfängt. Der Hauptablauf wartet auf den Empfang.`,task:`Verfolge den Datenfluss: Welchen Wert sendet die Goroutine, welchen Wert empfängt der Hauptablauf, und warum endet das Programm nicht zu früh? Optional: Ändere nur die gesendete Zahl auf 3.`,starter:`package main

import "fmt"

func sende(kanal chan<- int) {
	kanal <- 7
}

func main() {
	kanal := make(chan int)
	go sende(kanal)
	fmt.Println(<-kanal)
}`,solution:`package main

import "fmt"

func sende(kanal chan<- int) {
	kanal <- 7
}

func main() {
	kanal := make(chan int)
	go sende(kanal)
	fmt.Println(<-kanal) // 7
}`,explanation:`go sende(kanal) startet die Goroutine neben dem Hauptablauf. Die Goroutine sendet die 7 in den Kanal, und fmt.Println(<-kanal) empfängt sie. Der Empfang blockiert, bis der Wert da ist, deshalb wartet main und das Programm endet nicht zu früh. Die Ausgabe ist 7.`,question:`Was passiert, wenn main vor einer Goroutine endet?`,choices:[`Die Goroutine wartet ewig`,`Das gesamte Programm endet`,`Die Goroutine wiederholt sich`],answer:1,feedback:`Beendet sich main, läuft kein Go-Code mehr; gestartete Goroutinen werden nicht weiter ausgeführt.`},{id:`go-context`,title:`Kontext und Abbruch`,minutes:10,body:`context.Context trägt Fristen, Abbruchsignale und Werte über API- und Funktionsgrenzen hinweg. context.WithCancel erzeugt einen Kontext mit einer Abbruchsfunktion; ruft man sie auf, erfahren alle Empfänger über den Kontext vom Abbruch. ctx.Done() liefert einen Kanal, der geschlossen wird, sobald ein Abbruch vorliegt. Eine Goroutine prüft diesen Kanal und beendet ihre Arbeit sauber. Ein Abbruch unterbricht keine laufende Zwischenschritt selbst; er signalisiert nur den Stopp.`,why:`Lange Abfragen lassen sich steuern und bei Bedarf sauber beenden.`,code:`package main

import (
	"context"
	"fmt"
)

func melde(ctx context.Context, kanal chan<- string) {
	<-ctx.Done()
	kanal <- "abgebrochen"
}

func main() {
	ctx, abbrechen := context.WithCancel(context.Background())
	kanal := make(chan string)
	go melde(ctx, kanal)
	abbrechen()
	fmt.Println(<-kanal)
}`,codeNote:`context.WithCancel erstellt einen abbrechbaren Kontext; der Abbruch wird über den geschlossenen Kanal ctx.Done() sichtbar.`,task:`Verfolge den Abbruch: Wird der Kontext abgebrochen, bevor die Goroutine liest, welche Meldung sendet sie, und was bedeutet ctx.Done()? Optional: Denke darüber nach, was passiert, wenn der Abbruch nie aufgerufen wird.`,starter:`package main

import (
	"context"
	"fmt"
)

func melde(ctx context.Context, kanal chan<- string) {
	<-ctx.Done()
	kanal <- "abgebrochen"
}

func main() {
	ctx, abbrechen := context.WithCancel(context.Background())
	kanal := make(chan string)
	go melde(ctx, kanal)
	abbrechen()
	fmt.Println(<-kanal)
}`,solution:`package main

import (
	"context"
	"fmt"
)

func melde(ctx context.Context, kanal chan<- string) {
	<-ctx.Done()
	kanal <- "abgebrochen"
}

func main() {
	ctx, abbrechen := context.WithCancel(context.Background())
	kanal := make(chan string)
	go melde(ctx, kanal)
	abbrechen()
	fmt.Println(<-kanal) // abgebrochen
}`,explanation:`context.WithCancel liefert einen Kontext und eine Abbruchsfunktion. abbrechen() schließt den Kanal ctx.Done(), worauf die Goroutine weiterläuft und „abgebrochen“ sendet. Der Hauptablauf empfängt die Meldung und gibt sie aus. Ohne abbrechen() würde der Hauptablauf auf <-kanal warten, bis der Kontext anders beendet wird.`,question:`Was bedeutet ctx.Done()?`,choices:[`Ein Kanal, der bei Abbruch geschlossen wird`,`Der aktuelle Zeitstempel`,`Eine Kopie des Kontexts`],answer:0,feedback:`ctx.Done wird geschlossen, sobald der Kontext abgebrochen oder seine Frist abgelaufen ist; Empfänger können darauf reagieren.`},{id:`go-http-json`,title:`HTTP-Antworten und JSON prüfen`,minutes:12,body:`Eine HTTP-Antwort kann technisch ankommen, aber dennoch einen Fehlerstatus wie 404 tragen; resp.StatusCode zeigt das an. JSON-Daten decodierst du mit json.Unmarshal in eine Struktur oder Map. Prüfe zuerst den Status, dann die Form der Daten, und verwende lieber gezielte Strukturen als map[string]any, damit fehlende oder falsche Typen auffallen. Ein erfolgreicher HTTP-Status garantiert noch keine inhaltlich gültigen Daten. Behandle den Netzwerkfehler und den Dekodierfehler getrennt.`,why:`Eine empfangene Antwort ist noch kein verlässlicher Datensatz.`,code:`package main

import (
	"encoding/json"
	"fmt"
)

func main() {
	daten := []byte("{"betrag": 12, "wahr": true}")
	var p map[string]any
	if err := json.Unmarshal(daten, &p); err != nil {
		fmt.Println("fehlerhaft:", err)
		return
	}
	fmt.Println(p["betrag"], p["wahr"])
}`,codeNote:`json.Unmarshal wandelt JSON-Bytes in Go-Werte um; Map-Schlüssel entsprechen den Feldern im JSON.`,task:`Prüfe die Dekodierung: Welche JSON-Felder landen in welchen Map-Schlüsseln, was gibt json.Unmarshal bei gültigen Daten zurück, und welche Ausgabe erscheint? Optional: Ändere nur die Zahl im JSON auf 7.`,starter:`package main

import (
	"encoding/json"
	"fmt"
)

func main() {
	daten := []byte("{"betrag": 12, "wahr": true}")
	var p map[string]any
	if err := json.Unmarshal(daten, &p); err != nil {
		fmt.Println("fehlerhaft:", err)
		return
	}
	fmt.Println(p["betrag"], p["wahr"])
}`,solution:`package main

import (
	"encoding/json"
	"fmt"
)

func main() {
	daten := []byte("{"betrag": 12, "wahr": true}")
	var p map[string]any
	if err := json.Unmarshal(daten, &p); err != nil {
		fmt.Println("fehlerhaft:", err)
		return
	}
	fmt.Println(p["betrag"], p["wahr"]) // 12 true
}`,explanation:`Das JSON-Feld betrag landet unter dem Schlüssel „betrag“ mit dem Wert 12, wahr unter „wahr“ mit dem Wert true. Bei gültigem JSON liefert json.Unmarshal nil als Fehler, deshalb wird die if-Bedingung übersprungen und die Werte ausgegeben. Ein falscher Typ oder fehlerhaftes JSON würde stattdessen den Fehlerpfad nehmen.`,question:`Was garantiert ein erfolgreicher HTTP-Status allein nicht?`,choices:[`Dass der Body lesbar ist`,`Dass die Daten inhaltlich gültig sind`,`Dass JSON decodiert werden kann`],answer:1,feedback:`Der Status sagt nur, dass die Antwort ankam. Inhalt, Form und Typen müssen vom Programm separat geprüft werden.`}]},{id:`professional`,title:`Professionell prüfen und liefern`,level:`Praxis`,icon:`🛠️`,description:`Rennbedingungen, KI-Reviews, Refactoring, Werkzeuge und ein Abschlussprojekt.`,lessons:[{id:`go-race-conditions`,title:`Rennbedingungen erkennen`,minutes:10,body:`Wenn mehrere Goroutinen gleichzeitig dieselbe Variable lesen und schreiben, ohne Abstimmung, entsteht eine Rennbedingung. Das Ergebnis hängt dann von der zeitlichen Reihenfolge ab und ist bei jedem Lauf anders. Ein gemeinsamer Zähler ohne Schutz ist ein klassisches Beispiel. go test -race entdeckt solche Zugriffe zur Laufzeit. Nutze zum Schutz sync.Mutex mit Lock und Unlock oder atomare Operationen aus sync/atomic. Sei vorsichtig: Auch scheinbar kurze Zugriffe können kollidieren.`,why:`Datenrennen führen zu schwer reproduzierbaren Fehlern in Nebenläufigkeit.`,code:`package main

import "fmt"

var zaehler int

func inkrementiere() {
	zaehler = zaehler + 1
}

func main() {
	go inkrementiere()
	go inkrementiere()
	fmt.Println(zaehler)
}`,codeNote:`Dieses Beispiel hat ein Datenrennen; go test -race oder go run -race macht es sichtbar. Für eine Vorhersage ist das Ergebnis nicht bestimmt.`,task:`Prüfe diesen Code wie einen Security-Fund: Werden beide Zugriffe auf zaehler abgestimmt, was kann bei gleichem Zeitablauf unterschiedlich ausgehen, und wie würdest du den Zähler schützen? Optional: Füge nur sync.Mutex mit Lock und Unlock um den Zugriff herum hinzu.`,starter:`package main

import "fmt"

var zaehler int

func inkrementiere() {
	zaehler = zaehler + 1
}

func main() {
	go inkrementiere()
	go inkrementiere()
	fmt.Println(zaehler)
}`,solution:`package main

import (
	"fmt"
	"sync"
)

var zaehler int
var mu sync.Mutex

func inkrementiere(wg *sync.WaitGroup) {
	defer wg.Done()
	mu.Lock()
	zaehler = zaehler + 1
	mu.Unlock()
}

func main() {
	var wg sync.WaitGroup
	wg.Add(2)
	go inkrementiere(&wg)
	go inkrementiere(&wg)
	wg.Wait()
	fmt.Println(zaehler) // Vorhersage: 2
}`,explanation:`Im Starter greifen beide Goroutinen gleichzeitig auf zaehler zu, ohne Lock; das Endergebnis hängt vom Zeitplan ab und kann 0 oder 1 sein. Die Korrektur schützt den Zugriff mit einem Mutex und wartet mit WaitGroup auf beide Goroutinen, sodass verlässlich 2 ausgegeben wird.`,question:`Was ist das Hauptproblem bei gleichzeitigen Schreibzugriffen ohne Schutz?`,choices:[`Das Programm bricht immer ab`,`Das Ergebnis hängt von der Zeit ab und ist unvorhersehbar`,`Goroutinen können nicht gleichzeitig laufen`],answer:1,feedback:`Ohne Abstimmung hängt das Ergebnis von der zeitlichen Reihenfolge ab und ist bei jedem Lauf anders.`},{id:`go-edge-cases`,title:`Randfälle sicher abfangen`,minutes:9,body:`Leere Scheiben, nil-Maps und Nullwerte sind häufige Quellen für Laufzeitabbrüche. Das Schreiben in eine nil-Map führt sofort zum Abbruch; ein leerer Slice ist dagegen harmlos. Eine leere Struktur hat alle Felder auf ihren Nullwerten. Bei fehlenden Map-Schlüsseln liefert der Zugriff den Nullwert des Wertetyps. Prüfe vor dem Schreiben, ob eine Map initialisiert ist, und nutze den zweiten Rückgabewert, um fehlende Schlüssel von vorhandenem Nullwert zu unterscheiden.`,why:`Randfälle treten bei realen Daten ständig auf und müssen erkannt werden.`,code:`package main

import "fmt"

func main() {
	bestand := map[string]int{}
	wert, ok := bestand["Stift"]
	fmt.Println(wert, ok)

	var lager map[string]int
	lager["Stift"] = 3
}`,codeNote:`Der zweite Teil des Starters bricht mit einem Laufzeitfehler ab, da in eine nil-Map geschrieben wird.`,task:`Lies den Code wie einen Audit: Welcher Wert und welcher Wahrheitswert werden für den fehlenden Schlüssel ausgegeben, an welcher Stelle bricht das Programm ab, und wie wäre die Map sicher anzulegen? Optional: Ersetze nur die nil-Map durch make(map[string]int).`,starter:`package main

import "fmt"

func main() {
	bestand := map[string]int{}
	wert, ok := bestand["Stift"]
	fmt.Println(wert, ok)

	var lager map[string]int
	lager["Stift"] = 3
}`,solution:`package main

import "fmt"

func main() {
	bestand := map[string]int{}
	wert, ok := bestand["Stift"]
	fmt.Println(wert, ok) // 0 false

	lager := make(map[string]int)
	lager["Stift"] = 3
	fmt.Println(lager["Stift"]) // 3
}`,explanation:`Der fehlende Schlüssel liefert den Nullwert 0 und ok ist false. Die nil-Map lager kann gelesen, aber nicht beschrieben werden; der Schreibzugriff löst einen Laufzeitabbruch aus. make(map[string]int) initialisiert die Map, sodass der Schreibzugang funktioniert und 3 ausgegeben wird.`,question:`Was passiert beim Schreiben in eine nil-Map?`,choices:[`Der Wert wird ignoriert`,`Ein Laufzeitabbruch (panic)`,`Die Map wird automatisch erstellt`],answer:1,feedback:`nil-Maps können gelesen, aber nicht beschrieben werden. make erzeugt eine nutzbare, initialisierte Map.`},{id:`go-ai-review`,title:`KI-Änderung prüfen`,minutes:11,body:`Ein von KI vorgeschlagener Code sieht oft plausibel aus, muss aber den bestehenden Vertrag erfüllen. Lies den Unterschied Zeile für Zeile: Werden andere Eingaben behandelt? Kommen neue Nebenwirkungen hinzu? Bleiben Annahmen unbelegt? Ein typisches Go-Problem ist der Operator ||: Eine Menge von 0 ist gültig, bekommt aber denselben Standard wie ein fehlender Wert. Vergleiche Vorschlag und Original mit konkreten Eingaben, bevor du eine Änderung übernimmst. Übernehme nur Code, dessen Wirkung du selbst erklären kannst.`,why:`KI-Vorschläge müssen gegen den tatsächlichen Vertrag geprüft werden.`,code:`package main

import "fmt"

func mengeMitStandard(menge int) int {
	if menge == 0 {
		return 1
	}
	return menge
}

func main() {
	fmt.Println(mengeMitStandard(0))
	fmt.Println(mengeMitStandard(5))
}`,codeNote:`Der Vorschlag behandelt 0 wie einen fehlenden Wert; der Vertrag erlaubt 0 als gültige Menge.`,task:`Prüfe diesen KI-Vorschlag gegen den Vertrag: Was gibt die Funktion für die Eingaben 0, 5 und -1 zurück, welche Eingabe verletzt den Vertrag, und wie sähe die Korrektur aus? Optional: Ersetze nur die Bedingung durch die direkte Rückgabe von menge.`,starter:`package main

import "fmt"

func mengeMitStandard(menge int) int {
	if menge == 0 {
		return 1
	}
	return menge
}

func main() {
	fmt.Println(mengeMitStandard(0))
	fmt.Println(mengeMitStandard(5))
}`,solution:`package main

import "fmt"

func mengeMitStandard(menge int) int {
	return menge
}

func main() {
	fmt.Println(mengeMitStandard(0))
	fmt.Println(mengeMitStandard(5))
}`,explanation:`Der Vertrag sagt: 0 ist eine gültige Menge und soll unverändert zurückgegeben werden. Der KI-Vorschlag gibt für 0 stattdessen den Standard 1 zurück und verletzt damit den Vertrag. Die Korrektur gibt menge unverändert zurück, sodass 0 als 0 und 5 als 5 ausgegeben werden.`,question:`Was ist der stärkste Beleg für eine Korrektur?`,choices:[`Die Erklärung der KI`,`Der Vertrag und geprüfte Beispiele`,`Eine kürzere Zeilenzahl`],answer:1,feedback:`Prüfbare Erwartungen und nachvollziehbare Änderungen tragen die Entscheidung. Stil und Überzeugungskraft reichen nicht.`},{id:`go-refactoring`,title:`Refactoring ohne Verhaltensänderung`,minutes:11,body:`Refactoring ändert die innere Struktur, bewahrt aber das vereinbarte Verhalten. Sichere zuerst relevante Beispiele und Grenzwerte ab. Ziehe dann eine wiederholte Regel in eine eigene Funktion, ohne neue Regeln hinzuzufügen. Prüfe danach beide Grenzfälle erneut. Eine Umstrukturierung ist erst abgeschlossen, wenn die Ergebnisse für alle abgesicherten Fälle identisch mit dem Original sind. Vermische Umbau und neue Regeln nicht, sonst ist unklar, ob ein Unterschied beabsichtigt ist.`,why:`Kleine, abgesicherte Umstrukturierungen machen spätere Änderungen nachvollziehbar.`,code:`package main

import "fmt"

func endpreis(preis int, rabatt int) int {
	if rabatt >= preis {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30))
	fmt.Println(endpreis(100, 100))
}`,codeNote:`Verhalten: rabatt ≥ preis → 0, sonst preis - rabatt; Ergebnisse 70 und 0.`,task:`Halte die Ausgangslage fest: Sage die beiden Ausgaben für 100, 30 und 100, 100 voraus. Prüfe dann den vorgeschlagenen Umbau: Bleiben die Grenzregel, die Ergebnisse und keine neuen Regeln gleich? Optional: Ziehe nur die Regel in eine eigene Funktion aus und verfolge beide Grenzfälle erneut.`,starter:`package main

import "fmt"

func endpreis(preis int, rabatt int) int {
	if rabatt >= preis {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30))
	fmt.Println(endpreis(100, 100))
}`,solution:`package main

import "fmt"

func rabattBetrag(preis int, rabatt int) int {
	if rabatt >= preis {
		return preis
	}
	return rabatt
}

func endpreis(preis int, rabatt int) int {
	return preis - rabattBetrag(preis, rabatt)
}

func main() {
	fmt.Println(endpreis(100, 30)) // 70
	fmt.Println(endpreis(100, 100)) // 0
}`,explanation:`Der Originalcode gibt bei 100 und 30 den Wert 70 aus, bei 100 und 100 den Wert 0. Der Umbau berechnet denselben Rabattbetrag unter einem neuen Namen und ändert weder die Grenze noch die Ergebnisse. Deshalb bleiben beide Ausgaben identisch; eine andere Freigrenze wäre dagegen eine fachliche Änderung, kein Refactoring.`,question:`Worauf musst du beim Refactoring achten?`,choices:[`Nur die Zeilenzahl verringern`,`Das beobachtbare Verhalten bleibt identisch`,`Jede Funktion muss neu getestet werden`],answer:1,feedback:`Verhalten und Ergebnisse dürfen sich nicht ändern; nur die innere Struktur darf umgebaut werden.`},{id:`go-hygiene`,title:`Werkzeuge und Konventionen`,minutes:9,body:`Go bringt Werkzeuge mit, die Code einheitlich machen und Probleme früh finden. gofmt rückt Einrückungen einheitlich ein und entfernt unnötige Leerzeichen. go vet prüft den Code auf häufige Fehler, zum Beispiel formatierte Strings mit falscher Anzahl an Argumenten. go test führt alle Testdateien aus, und go test -race sucht zusätzlich nach Datenrennen. Doc-Kommentare über Typen und Funktionen erklären den Vertrag für andere Entwickler. Halte den Code so, dass er ohne Erklärung verstanden werden kann.`,why:`Einheitlicher Code und statische Prüfungen erleichtern das Lesen fremden Codes.`,code:`package main

import "fmt"

// Berechnet den Endpreis nach Abzug des Rabatts.
// Rabatt darf den Preis nicht unter null senken.
func endpreis(preis int, rabatt int) int {
	if preis-rabatt < 0 {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30))
	fmt.Println(endpreis(100, 120))
}`,codeNote:`Ein Doc-Kommentar beginnt mit dem Namen der Funktion und beschreibt deren Vertrag.`,task:`Lies den Kommentar wie einen Vertrag: Welche Regel erklärt der Kommentar, welcher Fall liefert 0, und welche Ausgabe ergibt endpreis(100, 120)? Optional: Ändere nur die Bedingung auf preis < rabatt und vergleiche.`,starter:`package main

import "fmt"

// Berechnet den Endpreis nach Abzug des Rabatts.
// Rabatt darf den Preis nicht unter null senken.
func endpreis(preis int, rabatt int) int {
	if preis-rabatt < 0 {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30))
	fmt.Println(endpreis(100, 120))
}`,solution:`package main

import "fmt"

// Berechnet den Endpreis nach Abzug des Rabatts.
// Rabatt darf den Preis nicht unter null senken.
func endpreis(preis int, rabatt int) int {
	if preis-rabatt < 0 {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30)) // 70
	fmt.Println(endpreis(100, 120)) // 0
}`,explanation:`Der Kommentar nennt die Regel: Der Rabatt darf den Preis nicht unter null senken. endpreis(100, 30) rechnet 70 und gibt es aus; endpreis(100, 120) wäre -20, was unter null liegt, also gibt die Funktion 0 aus. Ein Doc-Kommentar macht Erwartungen für Leser und KI-Vorschläge sichtbar.`,question:`Was beschreibt ein Doc-Kommentar über einer Funktion?`,choices:[`Nur den Autornamen`,`Den Vertrag und das Verhalten der Funktion`,`Die Zeilennummer des Fehlers`],answer:1,feedback:`Der Vertrag macht Erwartungen für Leser und KI-Vorschläge sichtbar.`},{id:`go-capstone`,title:`Abschlussprojekt: kleine JSON-HTTP-API`,minutes:30,body:`Baue zum Abschluss ein kleines Paket für eine Preisanfrage. Es akzeptiert eine Produkt-ID, ruft eine übergebene Abfragefunktion auf, prüft den HTTP-Status, decodiert JSON und validiert, dass der Betrag eine nichtnegative Ganzzahl ist. Trenne Paket und Test, sichere den leeren und ungültigen Body ab und prüfe, dass die Eingabedaten nicht verändert werden. Erkläre jeden Rückgabepfad und jede Prüfung, bevor du weitere Funktionen ergänzst. Das Projekt verbindet Module, Fehler, JSON, HTTP und überprüfbare Qualität.`,why:`Ein abgeschlossenes Projekt verbindet alle bisherigen Lektionen zu einer überprüfbaren Einheit.`,code:`// Datei: preisapi/preis.go
package preisapi

import (
	"encoding/json"
	"fmt"
)

type HTTPResponse struct {
	StatusCode int
	Body       []byte
}

func LadeBetrag(anfrage func(string) (HTTPResponse, error), id string) (int, error) {
	resp, err := anfrage(id)
	if err != nil {
		return 0, err
	}
	if resp.StatusCode != 200 {
		return 0, fmt.Errorf("status %d", resp.StatusCode)
	}
	var antwort map[string]any
	if err := json.Unmarshal(resp.Body, &antwort); err != nil {
		return 0, err
	}
	betrag, _ := antwort["betrag"].(float64)
	return int(betrag), nil
}

// Datei: preisapi/preis_test.go
package preisapi

import "testing"

func TestLadeBetrag(t *testing.T) {
	gut := func(id string) (HTTPResponse, error) {
		return HTTPResponse{StatusCode: 200, Body: []byte("{"betrag": 12}")}, nil
	}
	got, err := LadeBetrag(gut, "a")
	if err != nil || got != 12 {
		t.Errorf("erwartet 12, nil; erhalten %d, %v", got, err)
	}
}`,codeNote:`Zwei Dateien in einem Paket; go test ./... prüft den Vertrag. Die Abfragefunktion ersetzt einen echten Server für lokale Übungen.`,task:`Prüfe dieses Paket gegen den Vertrag: Welche Rückgabepfade gibt es, welche Prüfung fehlt für negative Beträge, und wird der Body verändert? Sage für eine Antwort mit Betrag -5 voraus, was der Starter tut, und was der Vertrag verlangt. Optional: Ergänze nur die Negative-Betrag-Prüfung.`,starter:`// Datei: preisapi/preis.go
package preisapi

import (
	"encoding/json"
	"fmt"
)

type HTTPResponse struct {
	StatusCode int
	Body       []byte
}

func LadeBetrag(anfrage func(string) (HTTPResponse, error), id string) (int, error) {
	resp, err := anfrage(id)
	if err != nil {
		return 0, err
	}
	if resp.StatusCode != 200 {
		return 0, fmt.Errorf("status %d", resp.StatusCode)
	}
	var antwort map[string]any
	if err := json.Unmarshal(resp.Body, &antwort); err != nil {
		return 0, err
	}
	betrag, _ := antwort["betrag"].(float64)
	return int(betrag), nil
}

// Datei: preisapi/preis_test.go
package preisapi

import "testing"

func TestLadeBetrag(t *testing.T) {
	gut := func(id string) (HTTPResponse, error) {
		return HTTPResponse{StatusCode: 200, Body: []byte("{"betrag": 12}")}, nil
	}
	got, err := LadeBetrag(gut, "a")
	if err != nil || got != 12 {
		t.Errorf("erwartet 12, nil; erhalten %d, %v", got, err)
	}
}`,solution:`// Datei: preisapi/preis.go
package preisapi

import (
	"encoding/json"
	"fmt"
)

type HTTPResponse struct {
	StatusCode int
	Body       []byte
}

func LadeBetrag(anfrage func(string) (HTTPResponse, error), id string) (int, error) {
	resp, err := anfrage(id)
	if err != nil {
		return 0, err
	}
	if resp.StatusCode != 200 {
		return 0, fmt.Errorf("status %d", resp.StatusCode)
	}
	var antwort map[string]any
	if err := json.Unmarshal(resp.Body, &antwort); err != nil {
		return 0, err
	}
	betrag, ok := antwort["betrag"].(float64)
	if !ok || betrag < 0 {
		return 0, fmt.Errorf("betrag darf nicht negativ sein")
	}
	return int(betrag), nil
}

// Datei: preisapi/preis_test.go
package preisapi

import "testing"

func TestLadeBetrag(t *testing.T) {
	gut := func(id string) (HTTPResponse, error) {
		return HTTPResponse{StatusCode: 200, Body: []byte("{"betrag": 12}")}, nil
	}
	got, err := LadeBetrag(gut, "a")
	if err != nil || got != 12 {
		t.Errorf("erwartet 12, nil; erhalten %d, %v", got, err)
	}
	schlecht := func(id string) (HTTPResponse, error) {
		return HTTPResponse{StatusCode: 200, Body: []byte("{"betrag": -5}")}, nil
	}
	if _, err := LadeBetrag(schlecht, "a"); err == nil {
		t.Error("erwarteter Fehler für negativen Betrag")
	}
}`,explanation:`Der Starter prüft Netzwerkfehler, HTTP-Status und JSON-Dekodierung, lehnt aber negative Beträge nicht ab. Eine Antwort mit Betrag -5 würde daher -5 zurückgegeben, obwohl der Vertrag eine nichtnegative Ganzzahl verlangt. Die Korrektur prüft den Betrag mit einer Typzuweisung nach dem Dekodieren und lehnt fehlende oder negative Beträge mit einem Fehler ab; der Body wird nicht verändert, weil json.Unmarshal kopiert.`,question:`Welche Prüfung ergänzt den Vertrag am wichtigsten?`,choices:[`Nur den HTTP-Status`,`Auch den negativen Betrag ablehnen`,`Mehr Kommentare`],answer:1,feedback:`Der Vertrag verlangt nichtnegative Beträge; ohne Prüfung slippt ein Wert wie -5 durch und würde als gültiger Preis gelten.`}]}],SQL:[{id:`foundations`,title:`Erste Ergebnisse mit SQL`,level:`Einstieg`,icon:`🌱`,description:`Vierzehn kleine Schritte: erst einzelne Werte ohne Tabelle, dann eine eigene Tabelle mit Spalten, Filtern und Sortierung.`,lessons:[{id:`select-first-value`,title:`Dein erstes Ergebnis`,minutes:5,body:`SQL ist eine Sprache für Datenbanken. Du beschreibst, welches Ergebnis du möchtest; die Datenbank kümmert sich um die Ausführung. Das nennt man deklarativ. SELECT gibt hier ein Ergebnis aus: eine Zeile mit einem einzelnen Wert, dem Text Ada. Die einfachen Anführungszeichen kennzeichnen Text und gehören nicht zur Ausgabe. AS name gibt der Ergebnisspalte die Überschrift name. Dieser Alias ist keine Variable. Ein Semikolon kann die Anweisung beenden. Eine Tabelle brauchst du für dieses Beispiel nicht.`,why:`So kannst du eine Datenbankabfrage lesen, bevor Tabellen und gespeicherte Daten dazukommen.`,code:`SELECT 'Ada' AS name`,codeNote:`Läuft ohne Tabelle in jeder frischen SQLite-Datenbank, etwa in der SQLite-Kommandozeile. Der Editor in dieser App zeigt SQL nur an und führt ihn nicht aus.`,task:`Lies die Abfrage und sage voraus, wie viele Zeilen und Spalten das Ergebnis enthält und welcher Wert in der Spalte name steht. Nenne dabei auch, was AS name bewirkt und was nicht.`,starter:`SELECT 'Ada' AS name;`,solution:`SELECT 'Ada' AS name; -- Vorhersage: 1 Zeile, 1 Spalte mit der Überschrift name, Wert Ada`,explanation:`SELECT ohne FROM wertet den Ausdruck aus und braucht dazu keine Tabelle. Die einfachen Anführungszeichen umschließen den Text Ada, gehören aber nicht zum Ergebnis. AS name verleiht der einzigen Ergebnisspalte die Überschrift name; eine Variable oder Tabelle entsteht dabei nicht. Nachgezählt ergibt das genau eine Zeile mit dem Wert Ada.`,question:`Was macht AS name?`,choices:[`Es speichert eine Variable.`,`Es benennt die Ergebnisspalte.`,`Es legt eine Tabelle an.`],answer:1,feedback:`AS vergibt hier nur eine Überschrift für die Ergebnisspalte.`},{id:`select-integer`,title:`Zahlen auswählen`,minutes:5,body:`Neben Text kann SELECT auch Zahlen ausgeben. Schreibe eine ganze Zahl ohne Anführungszeichen. SQLite behandelt 12 dadurch als Zahl und nicht als Text. Ein Dezimalwert verwendet im SQL-Code einen Punkt, etwa 12.5. Das gilt auch dann, wenn du im Alltag ein Dezimalkomma schreibst. Auch diese Abfrage braucht keine Tabelle: SELECT ohne FROM wertet den Ausdruck direkt aus. Die Abfrage erzeugt nur ein Ergebnis und speichert nichts dauerhaft. Mit AS kannst du der Zahl eine verständliche Überschrift geben, damit ihre Bedeutung erkennbar bleibt.`,why:`Zahlen bilden die Grundlage für Mengen, Preise und spätere Berechnungen.`,code:`SELECT 12 AS anzahl;`,codeNote:`Eigenständige SQLite-Abfrage ohne Tabelle; in jeder frischen Datenbank ausführbar.`,task:`Sage voraus, ob SELECT 12 AS anzahl den Wert als Zahl oder als Text liefert und warum. Optional als kleine Änderung: Gib danach die Zahl 7 unter der Überschrift tage aus und lies das Ergebnis voraus.`,starter:`SELECT 12 AS anzahl;`,solution:`SELECT 12 AS anzahl; -- Vorhersage: 12 als Zahl, nicht als Text
SELECT 7 AS tage; -- Vorhersage: tage = 7`,explanation:`Ohne Anführungszeichen liest SQLite 12 als Zahl und nicht als Text; erst ein Text in Anführungszeichen wäre ein Textwert. SELECT ohne FROM wertet beide Anweisungen einzeln aus: die erste liefert anzahl = 12, die zweite tage = 7. Der Alias ändert nur die Überschrift der Ergebnisspalte, nicht den Wert. Ein Dezimalwert stünde im Code mit einem Punkt, etwa 12.5.`,question:`Wie schreibst du einen Dezimalwert in SQLite?`,choices:[`12.5`,`12,5`,`zwölfkommafünf`],answer:0,feedback:`Im SQL-Code trennt der Punkt den ganzzahligen Anteil von den Nachkommastellen.`},{id:`arithmetic-expressions`,title:`Mit Werten rechnen`,minutes:7,body:`SELECT kann einen Ausdruck auswerten. Ein Ausdruck verbindet beispielsweise zwei Zahlen mit einem Rechenzeichen. Addition, Subtraktion und Multiplikation schreibst du mit +, - und *. Klammern legen fest, welche Teilrechnung zusammengehört. Ohne Klammern gilt Punktrechnung vor Strichrechnung. Bei einer Division zweier ganzer Zahlen liefert SQLite einen ganzzahligen Quotienten. Nutze mindestens einen Dezimalwert, wenn du Nachkommastellen brauchst. Du beschreibst weiterhin ein gewünschtes Ergebnis und keine Folge veränderbarer Variablen.`,why:`Berechnete Spalten liefern etwa Gesamtpreise direkt aus vorhandenen Werten.`,code:`SELECT (3 + 2) * 4 AS gesamt;`,codeNote:`Eigenständige SQLite-Abfrage ohne Tabelle. Zum Vergleich liefert 5 / 2 den Wert 2, aber 5.0 / 2 den Wert 2.5.`,task:`Rechne den Ausdruck im Kopf nach: Welche Teilrechnung passiert zuerst, und welchen Wert sagst du für gesamt voraus? Optional: Berechne danach den Preis von drei Artikeln zu jeweils 4.5 und lies das Ergebnis voraus.`,starter:`SELECT (3 + 2) * 4 AS gesamt;`,solution:`SELECT (3 + 2) * 4 AS gesamt; -- Vorhersage: 20
SELECT 3 * 4.5 AS gesamtpreis; -- Vorhersage: 13.5`,explanation:`Klammern haben Vorrang: 3 + 2 ergibt 5, multipliziert mit 4 ergibt das 20. Ohne Klammern gälte Punktrechnung vor Strichrechnung. Der Preis liefert 13.5, weil 4.5 mit Punkt als Zahl mit Nachkommastellen gelesen wird; bei zwei ganzzahligen Operanden verwirft SQLite dagegen den Nachkommaanteil. SELECT ohne FROM gibt die berechneten Werte direkt aus und speichert nichts.`,question:`Welches Ergebnis liefert SELECT 5 / 2 in SQLite?`,choices:[`2.5`,`2`,`Einen Syntaxfehler`],answer:1,feedback:`Bei zwei ganzzahligen Operanden verwirft SQLite hier den Nachkommaanteil.`},{id:`text-literals`,title:`Text und Anführungszeichen`,minutes:6,body:`Ein Textwert steht in einfachen Anführungszeichen. So erkennt SQLite, dass Berlin ein Wert sein soll und kein Spaltenname. Auch Ziffern können Text sein: Eine Postleitzahl ist oft besser als Text aufgehoben, damit eine führende Null erhalten bleibt. Soll ein einfaches Anführungszeichen selbst im Text vorkommen, schreibst du es zweimal. Das Beispiel zeigt deshalb zwei benachbarte Zeichen im Code, aber nur eines im Ergebnis. Doppelte Anführungszeichen sind in SQLite für Namen vorgesehen und ersetzen einen Textwert nicht zuverlässig.`,why:`Namen, Adressen und Kennungen brauchen eine eindeutige Schreibweise als Text.`,code:`SELECT 'Ada''s Notiz' AS titel;`,codeNote:`Eigenständige SQLite-Abfrage ohne Tabelle. Zwei einfache Anführungszeichen nebeneinander ergeben ein einzelnes im Text.`,task:`Zähle die einfachen Anführungszeichen im Code und sage voraus, wie viele davon im Ergebnis des Titels stehen. Optional: Gib danach die Postleitzahl 01234 als Text unter der Überschrift plz aus und lies die Ausgabe voraus.`,starter:`SELECT 'Ada''s Notiz' AS titel;`,solution:`SELECT 'Ada''s Notiz' AS titel; -- Vorhersage: Ada's Notiz mit einem einfachen Anführungszeichen
SELECT '01234' AS plz; -- Vorhersage: 01234 einschließlich führender Null`,explanation:`Zwei einfache Anführungszeichen hintereinander stehen im Text für eines, deshalb enthält das Ergebnis nur eines zwischen Ada und s. In der zweiten Anweisung bewahren die Anführungszeichen die führende Null: Als Zahl geschrieben würde 01234 zu 1234. Beide Anweisungen brauchen keine Tabelle; doppelte Anführungszeichen kennzeichnen in SQLite Namen, keinen Textwert.`,question:`Welche Schreibweise ist in SQLite ein Textwert?`,choices:[`Berlin`,`[Berlin]`,`'Berlin'`],answer:2,feedback:`Einfache Anführungszeichen kennzeichnen einen Textwert.`},{id:`column-alias`,title:`Ein Alias ist keine Variable`,minutes:6,body:`Ein Alias macht die Ausgabe verständlicher. In SELECT 3 AS menge heißt die Ergebnisspalte menge, ihr Wert bleibt 3. Dabei entsteht weder ein Speicherplatz für spätere Anweisungen noch eine veränderbare Variable. SQLite hat in gewöhnlichen SQL-Anweisungen keine Variablen wie viele Programmiersprachen. Auch Schleifen oder Fallunterscheidungen gehören nicht zu einer solchen Abfrage. Du formulierst stattdessen das gewünschte Ergebnis. Verlasse dich außerdem nicht darauf, einen Alias in einem anderen Ausdruck derselben SELECT-Liste weiterzuverwenden. Schreibe für den Anfang den benötigten Wert direkt in die jeweilige Abfrage.`,why:`Aussagekräftige Überschriften machen Ergebnisse lesbar und verhindern falsche Vorstellungen über SQL.`,code:`SELECT 3 AS menge;`,codeNote:`Eigenständige SQLite-Abfrage ohne Tabelle. Der Alias benennt nur die Ergebnisspalte dieser Abfrage.`,task:`Sage voraus, welcher Teil des Ergebnisses sich ändert, wenn nur der Alias von wert zu sitzplaetze wechselt und welcher gleich bleibt. Optional als kleine Änderung: Schreibe diesen Tausch in den Editor und prüfe deine Vorhersage.`,starter:`SELECT 24 AS wert;`,solution:`SELECT 24 AS sitzplaetze; -- Vorhersage: nur die Überschrift ändert sich, der Wert bleibt 24`,explanation:`Der Wert 24 bleibt unverändert, nur die Überschrift der Ergebnisspalte heißt jetzt sitzplaetze. Ein Alias erzeugt keinen Speicherplatz und keine Variable, die späteren Abfragen zur Verfügung stünde; auch eine zweite Anweisung kennt ihn nicht. Ohne FROM bleibt das Ergebnis eine Zeile mit einem Wert.`,question:`Was bleibt nach SELECT 3 AS menge für spätere Abfragen verfügbar?`,choices:[`Nichts; menge ist nur eine Spaltenüberschrift.`,`Eine veränderbare Variable menge.`,`Eine globale Konstante menge.`],answer:0,feedback:`Ein Alias benennt eine Ausgabe und legt keine gewöhnliche Variable an.`},{id:`multiple-values`,title:`Mehrere Werte in einer Zeile`,minutes:6,body:`Eine Ergebniszeile kann mehrere Werte enthalten. Trenne die Ausdrücke hinter SELECT durch Kommas. Jeder Ausdruck liefert eine eigene Spalte und kann einen eigenen Alias bekommen. Die Reihenfolge deiner Ausdrücke bestimmt die Reihenfolge der Spalten. Eine zusätzliche Spalte erzeugt also keine zusätzliche Zeile. Im Beispiel gehören der Name und das Alter zu einer Ergebniszeile. Auch diese Abfrage braucht weiterhin keine Tabelle, denn SELECT ohne FROM gibt genau die Werte aus, die du aufschreibst. Mehrere Zeilen entstehen erst, wenn du später eine Tabelle liest. Achte auf das Komma zwischen den Ausdrücken.`,why:`Zusammengehörige Angaben lassen sich als übersichtliche Ergebniszeile darstellen.`,code:`SELECT 'Ada' AS name, 36 AS alter_jahre;`,codeNote:`Eigenständige SQLite-Abfrage ohne Tabelle. Die Spalte heißt alter_jahre, weil ALTER in SQLite ein Schlüsselwort ist und ohne Anführungszeichen nicht als Name dienen darf.`,task:`Zähle die Spalten des Ergebnisses und sage voraus, ob Name und Alter in derselben Zeile oder in getrennten Zeilen stehen. Prüfe auch, ob ein dritter Ausdruck eine dritte Zeile erzeugen würde.`,starter:`SELECT 'Ada' AS name, 36 AS alter_jahre;`,solution:`SELECT 'Ada' AS name, 36 AS alter_jahre; -- Vorhersage: 1 Zeile mit den 2 Spalten name und alter_jahre`,explanation:`Das Komma trennt zwei Ausdrücke, also entstehen zwei Spalten – aber nur eine Zeile, weil beide Ausdrücke zum selben Ergebnis gehören. Die Reihenfolge hinter SELECT bestimmt die Reihenfolge der Spalten. Ein dritter Ausdruck mit Komma erzeugte eine dritte Spalte und weiterhin keine zusätzliche Zeile; mehrere Zeilen entstehen erst beim Lesen einer Tabelle.`,question:`Was trennt zwei Ausdrücke in der Liste hinter SELECT?`,choices:[`Ein Komma`,`Ein Doppelpunkt`,`Ein Semikolon`],answer:0,feedback:`Kommas trennen die Ausdrücke innerhalb der SELECT-Liste; das Semikolon beendet die Anweisung.`},{id:`create-insert-read`,title:`Eine Tabelle anlegen und lesen`,minutes:8,body:`Eine Tabelle ordnet Daten in Zeilen und Spalten. Jede Zeile beschreibt hier eine Person, jede Spalte eine Eigenschaft. CREATE TABLE legt die Struktur an. TEXT bezeichnet Text, INTEGER ganze Zahlen. INSERT INTO fügt Beispielzeilen ein. Diese beiden Anweisungen bereiten hier nur Übungsdaten vor; du musst sie noch nicht selbst entwerfen. SELECT liest anschließend mit FROM aus der Tabelle. Das Sternchen bedeutet alle Spalten. Ohne ORDER BY ist die Reihenfolge der ausgegebenen Zeilen nicht zugesichert.`,why:`Die meisten praktischen Abfragen lesen gespeicherte Datensätze statt einzelner festgeschriebener Werte.`,code:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 36), ('Lin', 28);
SELECT * FROM personen;`,codeNote:`Das gesamte Snippet in einer frischen SQLite-Datenbank ausführen, weil CREATE TABLE eine noch nicht vorhandene Tabelle voraussetzt. Für jeden weiteren Versuch wieder eine frische Datenbank verwenden.`,task:`Verfolge die drei Anweisungen von oben nach unten und sage voraus, welche Zeilen und Spalten SELECT * FROM personen liefert. Prüfe auch, warum du dich auf deren Reihenfolge nicht verlassen darfst.`,starter:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 36), ('Lin', 28);
SELECT * FROM personen;`,solution:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 36), ('Lin', 28);
SELECT * FROM personen; -- Vorhersage: 2 Zeilen mit name und alter_jahre; ohne ORDER BY ist die Reihenfolge nicht zugesichert`,explanation:`CREATE TABLE legt die zwei Spalten an, INSERT fügt Ada und Lin als Zeilen ein und SELECT * liest beide Zeilen mit allen Spalten. Ob Ada oder Lin zuerst erscheint, ist ohne ORDER BY nicht festgelegt; du darfst dich nicht auf die Einfügereihenfolge verlassen. Nach dem Lesen bleiben die Daten unverändert, und das Sternchen steht nur für alle Spalten der Ausgabe.`,question:`Wofür steht FROM personen?`,choices:[`Für eine Spaltenüberschrift`,`Für die gelesene Tabelle`,`Für einen Namen als Textwert`],answer:1,feedback:`FROM benennt die Datenquelle der Abfrage.`},{id:`select-table-columns`,title:`Spalten gezielt auswählen`,minutes:7,body:`Anstelle des Sternchens kannst du die benötigten Spalten ausdrücklich nennen. Dadurch bleibt deine Ausgabe übersichtlich, auch wenn eine Tabelle viele Eigenschaften enthält. Spaltennamen stehen hier ohne einfache Anführungszeichen, denn du möchtest die gespeicherten Werte lesen und nicht den Namen als Text ausgeben. Die Tabelle selbst verändert sich durch die Auswahl nicht. Auch die Reihenfolge der ausgewählten Spalten darf von der Tabellenstruktur abweichen. Ein Alias kann weiterhin eine verständliche Überschrift für die Ausgabe vergeben.`,why:`Gezielte Spaltenlisten vermeiden unnötige Daten und machen den Zweck einer Abfrage sichtbar.`,code:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 36), ('Lin', 28);
SELECT name FROM personen;`,codeNote:`Jedes vollständige Snippet in einer frischen SQLite-Datenbank ausführen, in der personen noch nicht existiert.`,task:`Vergleiche beide SELECT-Anweisungen: Welche Spalten liefern sie, in welcher Reihenfolge, und wie viele Zeilen liefert jede? Sage voraus, ob eine von beiden die Tabelle verändert.`,starter:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 36), ('Lin', 28);
SELECT name FROM personen;
SELECT alter_jahre, name FROM personen;`,solution:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 36), ('Lin', 28);
SELECT name FROM personen; -- Vorhersage: 1 Spalte name, 2 Zeilen
SELECT alter_jahre, name FROM personen; -- Vorhersage: erst alter_jahre, dann name, weiterhin 2 Zeilen`,explanation:`Die Liste hinter SELECT bestimmt Auswahl und Reihenfolge der Ausgabespalten: Die erste Anweisung liefert nur name, die zweite erst alter_jahre und danach name. Beide lesen zweimal dieselben beiden Zeilen und verändern nichts – eine Auswahl löscht keine Spalte. Spaltennamen stehen ohne Anführungszeichen, weil du die gespeicherten Werte lesen willst; ein Alias könnte jede Ausgabespalte zusätzlich beschriften.`,question:`Was bewirkt SELECT name FROM personen?`,choices:[`Es löscht andere Spalten.`,`Es liefert immer den Text name.`,`Es liest die Werte der Spalte name.`],answer:2,feedback:`Ein Spaltenname ohne Anführungszeichen verweist auf die gespeicherten Werte.`},{id:`where-equality`,title:`Zeilen mit WHERE auswählen`,minutes:8,body:`WHERE schränkt ein, welche Zeilen im Ergebnis erscheinen. Die Bedingung wird für jede Zeile geprüft; nur Zeilen mit wahrer Bedingung kommen ins Ergebnis. Das Zeichen = prüft dabei Gleichheit. Es ist kein Zuweisungszeichen wie in vielen Programmiersprachen, sondern ein Vergleich. Textwerte stehen in einfachen Anführungszeichen, Zahlen ohne. Für ungleich schreibst du <>. Die gespeicherten Daten verändert WHERE nicht; es beschreibt nur, welches Ergebnis du sehen möchtest. Lies die Bedingung am besten als Satz: Gib alle Aufgaben, deren Status offen ist.`,why:`Filter finden genau die Datensätze, die du für eine konkrete Frage benötigst.`,code:`CREATE TABLE aufgaben (titel TEXT, status TEXT);
INSERT INTO aufgaben VALUES ('Lesen', 'offen'), ('Üben', 'fertig'), ('Planen', 'offen');
SELECT titel FROM aufgaben WHERE status = 'offen';`,codeNote:`Vollständiges Snippet für eine frische SQLite-Datenbank, in der die Tabelle aufgaben noch nicht existiert.`,task:`Prüfe WHERE status = offen für jede der drei Eingabezeilen und sage voraus, welche Titel im Ergebnis stehen. Notiere dabei für jede Zeile, ob sie durchgelassen wird.`,starter:`CREATE TABLE aufgaben (titel TEXT, status TEXT);
INSERT INTO aufgaben VALUES ('Lesen', 'offen'), ('Üben', 'fertig'), ('Planen', 'offen');
SELECT titel FROM aufgaben WHERE status = 'offen';`,solution:`CREATE TABLE aufgaben (titel TEXT, status TEXT);
INSERT INTO aufgaben VALUES ('Lesen', 'offen'), ('Üben', 'fertig'), ('Planen', 'offen');
SELECT titel FROM aufgaben WHERE status = 'offen'; -- Vorhersage: Lesen und Planen, Üben fällt heraus – 2 Zeilen`,explanation:`WHERE wird für jede Eingabezeile einzeln geprüft und nur bei wahrer Bedingung übernommen. Lesen und Planen haben den Status offen und bleiben, Üben hat fertig und fällt heraus; das Ergebnis enthält also zwei Zeilen, deren Reihenfolge ohne ORDER BY nicht feststeht. Das Gleichheitszeichen vergleicht, es weist nichts zu, und die gespeicherten Daten bleiben unverändert.`,question:`Was bedeutet das Gleichheitszeichen in der WHERE-Bedingung?`,choices:[`Es prüft einen Spaltenwert auf Gleichheit.`,`Es speichert einen Wert in einer Variable.`,`Es benennt die Spalte um.`],answer:0,feedback:`Innerhalb von WHERE vergleicht das Gleichheitszeichen einen Spaltenwert mit einem Wert.`},{id:`numeric-comparison`,title:`Zahlen vergleichen`,minutes:8,body:`Für Zahlen gibt es weitere Vergleichszeichen. > bedeutet größer, < bedeutet kleiner, >= bedeutet größer oder gleich und <= bedeutet kleiner oder gleich. Schreibe die Zahl im Vergleich ohne Anführungszeichen; Anführungszeichen kennzeichnen einen Textwert. Überprüfe eine Bedingung an einer konkreten Zeile: 31 ist größer oder gleich 30, 28 nicht. SQLite übernimmt genau die Zeilen ins Ergebnis, deren Bedingung wahr ist. Die Bedingung beschreibt weiterhin nur, welche Zeilen du sehen möchtest. Eine Reihenfolge des Ergebnisses legt sie nicht fest.`,why:`Altersangaben, Bestände und Preise werden meist über Bereichsbedingungen gefiltert.`,code:`CREATE TABLE personen (name TEXT, stadt TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 'Bonn', 36), ('Lin', 'Bonn', 28), ('Mira', 'Kiel', 31);
SELECT name, alter_jahre FROM personen WHERE alter_jahre >= 30;`,codeNote:`Vollständiges Snippet für eine frische SQLite-Datenbank, in der die Tabelle personen noch nicht existiert.`,task:`Prüfe alter_jahre >= 30 an allen drei Zeilen und sage voraus, wer erscheint. Verfolge danach gedanklich dieselbe Abfrage mit < statt >= und nenne die neue Ergebnismenge.`,starter:`CREATE TABLE personen (name TEXT, stadt TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 'Bonn', 36), ('Lin', 'Bonn', 28), ('Mira', 'Kiel', 31);
SELECT name, alter_jahre FROM personen WHERE alter_jahre >= 30;`,solution:`CREATE TABLE personen (name TEXT, stadt TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 'Bonn', 36), ('Lin', 'Bonn', 28), ('Mira', 'Kiel', 31);
SELECT name, alter_jahre FROM personen WHERE alter_jahre >= 30; -- Vorhersage: Ada und Mira; mit < erschiene nur Lin`,explanation:`Bei Ada ist 36 größer oder gleich 30, bei Mira 31 ebenfalls, bei Lin 28 nicht; deshalb enthält das Ergebnis Ada und Mira. Mit dem Zeichen < dreht sich das um: Dann wäre nur Lin jünger als 30. Die Zahl steht ohne Anführungszeichen, sonst vergleichst du Texte. Die Bedingung filtert nur das Ergebnis, sie sortiert nicht und ändert die Tabelle nicht.`,question:`Welche Bedingung wählt Zeilen mit einem Wert von höchstens 10?`,choices:[`wert < 10`,`wert <= 10`,`wert >= 10`],answer:1,feedback:`<= schließt den Wert 10 mit ein; < würde genau 10 ausschließen.`},{id:`and-or-conditions`,title:`Bedingungen verbinden`,minutes:8,body:`Mit AND müssen beide verbundenen Bedingungen zutreffen. Mit OR reicht mindestens eine passende Bedingung. So formulierst du genauere Fragen, etwa nach Personen ab einem bestimmten Alter in einer bestimmten Stadt. Treffen AND und OR zusammen, wird AND stärker gebunden. Setze Klammern, wenn du eine andere Gruppierung brauchst oder deine Absicht deutlich machen möchtest. Lies die Bedingung zunächst in Alltagssprache und prüfe sie dann an jeder Beispielzeile. Dadurch erkennst du versehentlich zu breite Filter.`,why:`Kombinierte Filter bilden reale Suchkriterien wie Ort und Altersbereich ab.`,code:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER, stadt TEXT);
INSERT INTO personen VALUES ('Ada', 36, 'Bonn'), ('Lin', 28, 'Bonn'), ('Mira', 31, 'Kiel');
SELECT name FROM personen WHERE alter_jahre >= 30 AND stadt = 'Bonn';`,codeNote:`Jedes Snippet in einer frischen SQLite-Datenbank ausführen, in der die Tabelle personen noch nicht existiert.`,task:`Vergleiche den KI-Vorschlag ohne Klammern mit der gemeinten Bedingung Zeile für Zeile: Welche Person erscheint nur in der ersten Anweisung, und warum liest SQLite sie dort so? Entscheide danach, welcher beiden Sätze deine Absicht beschreibt.`,starter:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER, stadt TEXT);
INSERT INTO personen VALUES ('Ada', 36, 'Bonn'), ('Lin', 28, 'Bonn'), ('Mira', 31, 'Kiel');
-- KI-Vorschlag ohne Klammern:
SELECT name FROM personen WHERE stadt = 'Bonn' OR stadt = 'Kiel' AND alter_jahre >= 30;
-- Gemeinte Bedingung:
SELECT name FROM personen WHERE (stadt = 'Bonn' OR stadt = 'Kiel') AND alter_jahre >= 30;`,solution:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER, stadt TEXT);
INSERT INTO personen VALUES ('Ada', 36, 'Bonn'), ('Lin', 28, 'Bonn'), ('Mira', 31, 'Kiel');
-- KI-Vorschlag ohne Klammern:
SELECT name FROM personen WHERE stadt = 'Bonn' OR stadt = 'Kiel' AND alter_jahre >= 30; -- Vorhersage: Ada, Lin, Mira
-- Gemeinte Bedingung:
SELECT name FROM personen WHERE (stadt = 'Bonn' OR stadt = 'Kiel') AND alter_jahre >= 30; -- Vorhersage: Ada und Mira`,explanation:`AND bindet stärker als OR, deshalb liest die erste Anweisung die Bedingung als stadt = 'Bonn' ODER (stadt = 'Kiel' UND alter_jahre >= 30) und lässt Lin mit 28 in Bonn durch. Die zweite Anweisung prüft zuerst die Stadt und danach das Alter, sodass nur Ada und Mira stehen. Lies eine kombinierte Bedingung deshalb immer als Satz und prüfe sie an jeder Zeile; Klammern machen die Absicht sichtbar, auch wenn zwei Varianten auf einzelnen Daten zufällig gleich aussähen.`,question:`Wann ist A AND B erfüllt?`,choices:[`Sobald A zutrifft`,`Wenn beide Bedingungen zutreffen`,`Wenn genau eine Bedingung zutrifft`],answer:1,feedback:`AND verlangt beide Bedingungen und bindet stärker als OR; Klammern setzen die Gruppierung sichtbar fest.`},{id:`order-results`,title:`Ergebnisse sortieren`,minutes:7,body:`Ohne ORDER BY hat ein Abfrageergebnis keine garantierte Reihenfolge. Auch wenn eine Ausgabe wiederholt gleich aussieht, darfst du dich darauf nicht verlassen. ORDER BY benennt die Sortierspalten. ASC sortiert aufsteigend und ist die Voreinstellung, DESC sortiert absteigend. Bei gleichen Werten entscheidet eine weitere Sortierspalte. Wähle dafür möglichst ein eindeutiges Merkmal, wenn eine vollständig bestimmte Reihenfolge wichtig ist. Die Sortierung betrifft nur dieses Ergebnis und ordnet die gespeicherte Tabelle nicht dauerhaft um.`,why:`Listen werden nachvollziehbar, wenn ihre Reihenfolge ausdrücklich festgelegt ist.`,code:`CREATE TABLE punkte (name TEXT, wert INTEGER);
INSERT INTO punkte VALUES ('Lin', 8), ('Ada', 12), ('Mira', 8);
SELECT name, wert FROM punkte ORDER BY wert DESC, name ASC;`,codeNote:`Vollständiges Snippet für eine frische SQLite-Datenbank; die Namen sind hier eindeutig.`,task:`Notiere die Zeilenreihenfolge des Ergebnisses und sage voraus, welche Zeile ohne die zweite Sortierspalte name an unbekannter Stelle bliebe. Prüfe auch, ob die Tabelle durch die Sortierung umsortiert wird.`,starter:`CREATE TABLE punkte (name TEXT, wert INTEGER);
INSERT INTO punkte VALUES ('Lin', 8), ('Ada', 12), ('Mira', 8);
SELECT name, wert FROM punkte ORDER BY wert DESC, name ASC;`,solution:`CREATE TABLE punkte (name TEXT, wert INTEGER);
INSERT INTO punkte VALUES ('Lin', 8), ('Ada', 12), ('Mira', 8);
SELECT name, wert FROM punkte ORDER BY wert DESC, name ASC; -- Vorhersage: Ada 12, dann Lin 8 und Mira 8 – name entscheidet bei Gleichstand`,explanation:`wert DESC stellt Ada mit 12 an die erste Stelle. Lin und Mira haben beide 8 Punkte, deshalb entscheidet die zweite Sortierspalte name aufsteigend: Lin vor Mira. Ohne diese zweite Stelle wäre die Reihenfolge der beiden Zeilen nicht festgelegt. Sortiert wird nur das Ergebnis, die Tabelle bleibt unverändert, und ohne ORDER BY garantiert SQLite überhaupt keine Reihenfolge.`,question:`Welche Reihenfolge ist ohne ORDER BY garantiert?`,choices:[`Einfügereihenfolge`,`Alphabetische Reihenfolge`,`Keine bestimmte Reihenfolge`],answer:2,feedback:`Eine verlässliche Ergebnisreihenfolge benötigt ORDER BY.`},{id:`limit-results`,title:`Nur die ersten Treffer`,minutes:7,body:`LIMIT begrenzt die Anzahl der Ergebniszeilen. LIMIT 2 bedeutet höchstens zwei Zeilen, nicht zwei Spalten. Wenn weniger passende Zeilen existieren, erhältst du entsprechend weniger. Zusammen mit ORDER BY kannst du beispielsweise die beiden höchsten Punktzahlen auswählen. Ohne Sortierung wäre unklar, welche Zeilen unter die Begrenzung fallen. Denke auch an gleiche Sortierwerte: Eine zweite, eindeutige Sortierspalte macht die Auswahl nachvollziehbar. LIMIT verändert weder die Tabelle noch die Anzahl der darin gespeicherten Datensätze.`,why:`Begrenzte Ergebnisse eignen sich für Vorschauen und kleine Ranglisten.`,code:`CREATE TABLE punkte (name TEXT, wert INTEGER);
INSERT INTO punkte VALUES ('Lin', 8), ('Ada', 12), ('Mira', 10);
SELECT name, wert FROM punkte ORDER BY wert DESC, name LIMIT 2;`,codeNote:`Vollständiges Snippet für eine frische SQLite-Datenbank, in der die Tabelle punkte noch nicht existiert.`,task:`Sage voraus, welche Zeilen LIMIT 2 behält und welche Zeile verworfen wird. Prüfe danach, ob die Sortierung hier eine zweite Sortierspalte braucht und ob die Tabelle kleiner wird.`,starter:`CREATE TABLE punkte (name TEXT, wert INTEGER);
INSERT INTO punkte VALUES ('Lin', 8), ('Ada', 12), ('Mira', 10);
SELECT name, wert FROM punkte ORDER BY wert DESC, name LIMIT 2;`,solution:`CREATE TABLE punkte (name TEXT, wert INTEGER);
INSERT INTO punkte VALUES ('Lin', 8), ('Ada', 12), ('Mira', 10);
SELECT name, wert FROM punkte ORDER BY wert DESC, name LIMIT 2; -- Vorhersage: Ada 12 und Mira 10, Lin mit 8 fällt heraus`,explanation:`ORDER BY stellt Ada mit 12 an die erste und Mira mit 10 an die zweite Stelle; LIMIT behält genau diese beiden Zeilen und verwirft Lin. Weil keine beiden Werte gleich sind, braucht die Sortierung hier keine zweite Spalte – bei Gleichstand wäre sie nötig, sonst wäre unklar, welche Zeile hineinfällt. LIMIT begrenzt nur das Ergebnis, die Tabelle bleibt vollständig.`,question:`Was begrenzt LIMIT 2?`,choices:[`Die Zahl der Ergebniszeilen`,`Die Zahl der Tabellenspalten`,`Die Länge jedes Textwerts`],answer:0,feedback:`LIMIT begrenzt die Zeilenanzahl des Ergebnisses.`},{id:`missing-values`,title:`Fehlende Werte mit NULL`,minutes:8,body:`NULL kennzeichnet einen fehlenden oder unbekannten Wert. Es ist weder die Zahl null noch ein leerer Text. Auch der Text NULL in Anführungszeichen ist etwas anderes. Ein gewöhnlicher Vergleich mit einem unbekannten Wert ergibt nicht einfach wahr. Deshalb suchst du fehlende Angaben mit IS NULL und vorhandene Angaben mit IS NOT NULL. WHERE übernimmt nur Zeilen mit einer wahren Bedingung. Überlege bei jeder Abfrage, ob fehlende Werte vorkommen können und wie du sie behandeln möchtest.`,why:`Optionale Angaben wie Telefonnummern müssen anders als vorhandene Werte gefiltert werden.`,code:`CREATE TABLE kontakte (name TEXT, telefon TEXT);
INSERT INTO kontakte VALUES ('Ada', NULL), ('Lin', '1234');
SELECT name FROM kontakte WHERE telefon IS NULL;`,codeNote:`Vollständiges Snippet für eine frische SQLite-Datenbank, in der die Tabelle kontakte noch nicht existiert.`,task:`Prüfe beide WHERE-Varianten an den zwei Kontakten: Welche Zeilen liefern sie, und warum liefert die zweite Variante auch für Ada keine Zeile? Sage beide Ergebnisse voraus.`,starter:`CREATE TABLE kontakte (name TEXT, telefon TEXT);
INSERT INTO kontakte VALUES ('Ada', NULL), ('Lin', '1234');
SELECT name FROM kontakte WHERE telefon IS NULL;
SELECT name FROM kontakte WHERE telefon = NULL;`,solution:`CREATE TABLE kontakte (name TEXT, telefon TEXT);
INSERT INTO kontakte VALUES ('Ada', NULL), ('Lin', '1234');
SELECT name FROM kontakte WHERE telefon IS NULL; -- Vorhersage: Ada, 1 Zeile
SELECT name FROM kontakte WHERE telefon = NULL; -- Vorhersage: keine Zeile, auch nicht für Ada`,explanation:`NULL kennzeichnet Fehlen und ist weder die Zahl 0 noch der Text NULL. Ein Vergleich mit NULL ergibt nie wahr, deshalb übernimmt WHERE telefon = NULL keine Zeile – auch nicht die von Ada. IS NULL prüft das Fehlen ausdrücklich und findet Ada; Lin hat einen vorhandenen Text und käme erst mit IS NOT NULL. Prüfe bei jeder Filterung, ob NULL vorkommen kann, denn gewöhnliche Vergleiche überleben sie nicht.`,question:`Wie prüfst du auf einen fehlenden Wert?`,choices:[`telefon = NULL`,`telefon IS NULL`,`telefon = 'NULL'`],answer:1,feedback:`IS NULL prüft den fehlenden Wert; der Text NULL ist kein fehlender Wert.`}]},{id:`core`,title:`Daten zusammenführen und auswerten`,level:`Grundlagen vertiefen`,icon:`🧩`,description:`Gruppen, Verknüpfungen und Teilabfragen für aussagekräftige Ergebnisse.`,lessons:[{id:`count-rows`,title:`Zeilen und Werte zählen`,minutes:8,body:`Aggregatfunktionen fassen mehrere Zeilen zu einem Ergebnis zusammen. COUNT(*) zählt alle Zeilen, die nach einem möglichen Filter übrig bleiben. COUNT(spalte) zählt dagegen nur Zeilen mit einem nicht fehlenden Wert in dieser Spalte. Dieser Unterschied ist bei optionalen Angaben entscheidend. Ohne GROUP BY entsteht eine gemeinsame Auswertung der gesamten Auswahl. Selbst bei einer leeren Auswahl liefert COUNT die Zahl 0 und nicht NULL. Du brauchst keine Schleife und keinen Zähler, den du selbst schrittweise erhöhst.`,why:`Zählungen zeigen sowohl die Größe eines Bestands als auch fehlende Angaben.`,code:`CREATE TABLE anmeldungen (name TEXT, email TEXT);
INSERT INTO anmeldungen VALUES ('Ada', 'ada@example.org'), ('Lin', NULL);
SELECT COUNT(*) AS personen, COUNT(email) AS mit_email FROM anmeldungen;`,codeNote:`Jedes Snippet in einer frischen SQLite-Datenbank ausführen, in der die Tabelle anmeldungen noch nicht existiert.`,task:`Sage voraus, welche Zahl COUNT(*) und welche COUNT(email) für diese beiden Anmeldungen liefert, und erkläre, warum die Zahlen verschieden sind. Prüfe danach, wie sich die Zahl für email ohne GROUP BY zusammensetzt.`,starter:`CREATE TABLE anmeldungen (name TEXT, email TEXT);
INSERT INTO anmeldungen VALUES ('Ada', 'ada@example.org'), ('Lin', NULL);
SELECT COUNT(*) AS personen, COUNT(email) AS mit_email FROM anmeldungen;`,solution:`CREATE TABLE anmeldungen (name TEXT, email TEXT);
INSERT INTO anmeldungen VALUES ('Ada', 'ada@example.org'), ('Lin', NULL);
SELECT COUNT(*) AS personen, COUNT(email) AS mit_email FROM anmeldungen; -- Vorhersage: personen = 2, mit_email = 1`,explanation:`COUNT(*) zählt alle Zeilen nach einem möglichen Filter, hier also beide Anmeldungen. COUNT(email) zählt nur Zeilen mit einem vorhandenen Wert in dieser Spalte; Lin hat NULL und bleibt unberücksichtigt, deshalb 1. Ohne GROUP BY entsteht eine gemeinsame Zeile für die ganze Auswahl. Selbst bei leerer Auswahl liefert COUNT 0 und nicht NULL. Für die fehlenden Adressen bräuchtest du WHERE email IS NULL, dann zählt COUNT(*) 1.`,question:`Was zählt COUNT(email)?`,choices:[`Alle Zeilen einschließlich fehlender E-Mails`,`Nur unterschiedliche E-Mail-Adressen`,`Zeilen mit einer nicht fehlenden E-Mail`],answer:2,feedback:`COUNT(spalte) überspringt NULL, zählt gleiche vorhandene Werte aber mehrfach.`},{id:`group-aggregates`,title:`Summen je Gruppe`,minutes:9,body:`GROUP BY bildet Gruppen aus Zeilen mit gleichen Gruppierungswerten. Eine Aggregatfunktion berechnet dann für jede Gruppe ein Ergebnis. SUM addiert vorhandene Zahlen, AVG bildet ihren Durchschnitt. MIN und MAX finden den kleinsten und größten vorhandenen Wert. NULL wird von diesen Funktionen übersprungen; ohne vorhandene Werte liefern sie NULL. Wähle neben Aggregaten nur Spalten aus, die zur Gruppierung gehören. SQLite erlaubt zwar weitere Spalten, deren ausgewählter Einzelwert wäre für deine Auswertung aber häufig nicht eindeutig bestimmt.`,why:`Gruppierte Auswertungen beantworten Fragen wie Umsatz je Stadt oder Menge je Artikel.`,code:`CREATE TABLE verkauf (stadt TEXT, betrag INTEGER);
INSERT INTO verkauf VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15);
SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt ORDER BY stadt;`,codeNote:`Jedes Snippet in einer frischen SQLite-Datenbank ausführen, in der die Tabelle verkauf noch nicht existiert. Die Beträge sind vereinfachte ganze Einheiten.`,task:`Sage voraus, wie viele Ergebniszeilen GROUP BY stadt liefert und welchen Wert die SUM für jede Stadt ergibt. Verfolge danach gedanklich dieselbe Abfrage mit AVG und nenne beide Durchsätze.`,starter:`CREATE TABLE verkauf (stadt TEXT, betrag INTEGER);
INSERT INTO verkauf VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15);
SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt ORDER BY stadt;`,solution:`CREATE TABLE verkauf (stadt TEXT, betrag INTEGER);
INSERT INTO verkauf VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15);
SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt ORDER BY stadt; -- Vorhersage: 2 Zeilen – Bonn 30, Kiel 15; AVG ergäbe je 15.0`,explanation:`GROUP BY bildet Gruppen mit gleichem stadt, deshalb entstehen genau zwei Ergebniszeilen. Bonn summiert 10 + 20 = 30, Kiel nur 15. AVG rechnet dieselben Gruppen in Durchsätze um: Bonn 15.0 aus zwei Verkäufen, Kiel 15.0 aus einem. NULL würden SUM und AVG überspringen und ohne vorhandene Werte NULL liefern. Neben den Aggregaten nennst du nur Spalten der Gruppierung, sonst ist der ausgewählte Einzelwert nicht eindeutig.`,question:`Wie viele Ergebniszeilen entstehen bei zwei Städten mit GROUP BY stadt?`,choices:[`Eine je Stadt`,`Immer eine insgesamt`,`Eine je Verkauf`],answer:0,feedback:`Jede unterschiedliche Gruppe erhält eine Ergebniszeile.`},{id:`having-group-filter`,title:`Gruppen mit HAVING filtern`,minutes:9,body:`WHERE filtert einzelne Eingabezeilen, bevor Gruppen gebildet werden. HAVING filtert dagegen die entstandenen Gruppen anhand ihrer Eigenschaften. Wenn du nur Städte mit mindestens zwei Verkäufen sehen möchtest, gehört die Bedingung über COUNT deshalb in HAVING. Beide Filter können zusammen vorkommen: Zuerst wählst du beispielsweise Verkäufe eines Monats, anschließend Städte mit genügend Verkäufen in diesem Monat. Diese Reihenfolge beschreibt die Bedeutung der Abfrage; der Datenbankplaner darf intern einen anderen Ausführungsweg wählen, solange das Ergebnis gleich bleibt.`,why:`HAVING blendet Gruppen aus, deren zusammengefasste Werte deine Bedingungen nicht erfüllen.`,code:`CREATE TABLE verkauf (stadt TEXT, betrag INTEGER);
INSERT INTO verkauf VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15);
SELECT stadt, COUNT(*) AS anzahl FROM verkauf
GROUP BY stadt HAVING COUNT(*) >= 2 ORDER BY stadt;`,codeNote:`Jedes vollständige Snippet in einer frischen SQLite-Datenbank ausführen.`,task:`Vergleiche WHERE und HAVING in der Abfrage: An welchen Daten greifen beide an, und welche Städte bleiben nach HAVING übrig? Sage die Ergebniszeilen voraus und nenne die Gruppe, die verworfen wird.`,starter:`CREATE TABLE verkauf (stadt TEXT, betrag INTEGER);
INSERT INTO verkauf VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15);
SELECT stadt, COUNT(*) AS anzahl FROM verkauf
GROUP BY stadt HAVING COUNT(*) >= 2 ORDER BY stadt;`,solution:`CREATE TABLE verkauf (stadt TEXT, betrag INTEGER);
INSERT INTO verkauf VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15);
SELECT stadt, COUNT(*) AS anzahl FROM verkauf
GROUP BY stadt HAVING COUNT(*) >= 2 ORDER BY stadt; -- Vorhersage: nur Bonn mit 2 Verkäufen; Kiel mit 1 fällt heraus`,explanation:`WHERE läuft vor der Gruppierung und betrifft einzelne Zeilen, HAVING danach und betrifft die gebildeten Gruppen. Bonn hat zwei Verkäufe und überlebt COUNT(*) >= 2, Kiel mit einem fällt heraus; das Ergebnis enthält eine Zeile. Eine Bedingung über SUM oder COUNT gehört deshalb nach HAVING – in WHERE wäre der Wert noch nicht berechnet. Die Bedeutung ist festgelegt, den internen Ausführungsweg wählt die Datenbank frei.`,question:`Welcher Ausdruck filtert bereits gebildete Gruppen?`,choices:[`WHERE`,`HAVING`,`LIMIT allein`],answer:1,feedback:`HAVING prüft Gruppenergebnisse, WHERE einzelne Eingabezeilen.`},{id:`inner-join`,title:`Passende Tabellenzeilen verbinden`,minutes:10,body:`Daten werden oft auf mehrere Tabellen verteilt. Eine Bestellung enthält beispielsweise die Kennung einer Person, statt deren Namen mehrfach zu speichern. JOIN verbindet passende Zeilen anhand einer Bedingung hinter ON. Der einfache JOIN ist ein INNER JOIN und zeigt nur passende Kombinationen. Kurze Tabellenaliasnamen wie p und b helfen, Spalten eindeutig zuzuordnen. Hat eine Person mehrere Bestellungen, erscheint sie in mehreren Ergebniszeilen. Ein JOIN verspricht also nicht automatisch eine einzige Ergebniszeile pro Person.`,why:`Verknüpfungen verbinden getrennt gespeicherte Informationen zu einer nutzbaren Ansicht.`,code:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bestellungen (id INTEGER PRIMARY KEY, person_id INTEGER);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
INSERT INTO bestellungen VALUES (10, 1), (11, 1);
SELECT p.name, b.id AS bestellung FROM personen AS p
JOIN bestellungen AS b ON b.person_id = p.id ORDER BY b.id;`,codeNote:`Jedes vollständige Snippet in einer frischen SQLite-Datenbank ausführen. Fremdschlüsselregeln werden in einer späteren Lektion ergänzt.`,task:`Erkläre in einem Satz, was diese Abfrage fachlich tut. Verfolge danach die ON-Bedingung für beide Bestellungen: Welche Zeilenkombinationen entstehen, warum erscheint Ada doppelt und Lin gar nicht?`,starter:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bestellungen (id INTEGER PRIMARY KEY, person_id INTEGER);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
INSERT INTO bestellungen VALUES (10, 1), (11, 1);
SELECT p.name, b.id AS bestellung FROM personen AS p
JOIN bestellungen AS b ON b.person_id = p.id ORDER BY b.id;`,solution:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bestellungen (id INTEGER PRIMARY KEY, person_id INTEGER);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
INSERT INTO bestellungen VALUES (10, 1), (11, 1);
SELECT p.name, b.id AS bestellung FROM personen AS p
JOIN bestellungen AS b ON b.person_id = p.id ORDER BY b.id; -- Vorhersage: (Ada, 10) und (Ada, 11); Lin fehlt`,explanation:`JOIN vergleicht jede Bestellung mit jeder Person und behält die Paare mit übereinstimmenden Kennungen. Beide Bestellungen verweisen auf Ada, deshalb steht sie in zwei Zeilen; Lin hat keine Bestellung und fehlt beim INNER JOIN ganz. Die Aliasnamen p und b ordnen die Spalten eindeutig zu, ON beschreibt die Verbindung. Ein JOIN verspricht nicht eine Zeile pro Person – wer das braucht, fasst das Ergebnis später mit GROUP BY zusammen.`,question:`Warum erscheint Ada im ursprünglichen Beispiel zweimal?`,choices:[`JOIN kopiert immer jede Person.`,`PRIMARY KEY ist wirkungslos.`,`Zwei Bestellungen passen zu ihrer Kennung.`],answer:2,feedback:`Ein JOIN liefert alle passenden Zeilenkombinationen.`},{id:`left-join-missing`,title:`Auch Zeilen ohne Partner behalten`,minutes:10,body:`Ein LEFT JOIN behält jede Zeile der linken Tabelle. Fehlt rechts eine passende Zeile, stehen deren Ausgabespalten auf NULL. So findest du beispielsweise Personen ohne Bestellung. Prüfe dafür eine rechte Spalte, die bei echten Treffern niemals NULL ist, etwa den Primärschlüssel. Achte auf zusätzliche Filter: Eine WHERE-Bedingung, die einen konkreten rechten Wert verlangt, entfernt die Zeilen ohne Partner wieder. Gehört eine Einschränkung zur Suche nach passenden Partnern, ist sie häufig in ON besser aufgehoben.`,why:`Auch fehlende Beziehungen sind wichtige Informationen, etwa Kunden ohne Bestellung.`,code:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bestellungen (id INTEGER PRIMARY KEY, person_id INTEGER);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
INSERT INTO bestellungen VALUES (10, 1);
SELECT p.name, b.id AS bestellung FROM personen AS p
LEFT JOIN bestellungen AS b ON b.person_id = p.id ORDER BY p.id;`,codeNote:`Jedes vollständige Snippet in einer frischen SQLite-Datenbank ausführen.`,task:`Notiere, was in der rechten Spalte jeder Zeile steht, und sage voraus, welchen Wert Lin erhält. Verfolge danach gedanklich ein WHERE b.id = 10: Welche Zeile fehlt dann im Ergebnis?`,starter:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bestellungen (id INTEGER PRIMARY KEY, person_id INTEGER);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
INSERT INTO bestellungen VALUES (10, 1);
SELECT p.name, b.id AS bestellung FROM personen AS p
LEFT JOIN bestellungen AS b ON b.person_id = p.id ORDER BY p.id;`,solution:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bestellungen (id INTEGER PRIMARY KEY, person_id INTEGER);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
INSERT INTO bestellungen VALUES (10, 1);
SELECT p.name, b.id AS bestellung FROM personen AS p
LEFT JOIN bestellungen AS b ON b.person_id = p.id ORDER BY p.id; -- Vorhersage: Ada mit 10, Lin mit NULL; WHERE b.id = 10 ließe nur Ada`,explanation:`LEFT JOIN behält jede linke Zeile: Ada findet rechts Bestellung 10, Lin keinen Partner und deshalb NULL. Eine Bedingung wie b.id = 10 verlangt einen konkreten rechten Wert und verwirft die Zeile mit NULL genau wieder. Wer Lin behalten will, prüft b.id IS NULL oder lässt die Einschränkung in ON stehen. Prüfe solche Filter immer an der Person ohne Partner, denn sie ist der Fall, an dem beide Varianten auseinanderfallen.`,question:`Was steht rechts, wenn beim LEFT JOIN kein Partner passt?`,choices:[`NULL`,`Immer die Zahl 0`,`Die zuletzt passende Zeile`],answer:0,feedback:`Fehlende rechte Zeilen werden in der Ausgabe durch NULL-Werte dargestellt.`},{id:`scalar-subquery`,title:`Eine Abfrage in einer Abfrage`,minutes:9,body:`Eine Unterabfrage ist eine Abfrage innerhalb einer anderen Anweisung. In unserem Beispiel berechnet sie den Durchschnitt aller Preise. Die äußere Abfrage vergleicht jeden Artikelpreis mit diesem Ergebnis. Klammern grenzen die Unterabfrage ab. Eine Unterabfrage an dieser Stelle soll genau eine Spalte und einen passenden einzelnen Wert liefern. AVG ohne Gruppierung erfüllt das. Obwohl SQLite bei mehreren Zeilen einer skalaren Unterabfrage die erste verwendet, solltest du dich nicht auf eine zufällige Auswahl verlassen.`,why:`Unterabfragen erlauben Vergleiche mit Werten, die erst aus den Daten berechnet werden.`,code:`CREATE TABLE artikel (name TEXT, preis INTEGER);
INSERT INTO artikel VALUES ('Heft', 2), ('Stift', 4), ('Mappe', 9);
SELECT name FROM artikel WHERE preis > (SELECT AVG(preis) FROM artikel) ORDER BY name;`,codeNote:`Jedes Snippet in einer frischen SQLite-Datenbank ausführen, in der die Tabelle artikel noch nicht existiert. AVG liefert hier genau einen Ergebniswert.`,task:`Lies die Unterabfrage zuerst: Welchen Wert liefert sie in diesem Datenbestand? Vergleiche danach beide Vergleichsoperatoren und sage voraus, welche Artikel in jeder Variante erscheinen.`,starter:`CREATE TABLE artikel (name TEXT, preis INTEGER);
INSERT INTO artikel VALUES ('Heft', 2), ('Stift', 4), ('Mappe', 9);
SELECT name FROM artikel WHERE preis > (SELECT AVG(preis) FROM artikel) ORDER BY name;
SELECT name FROM artikel WHERE preis = (SELECT MAX(preis) FROM artikel) ORDER BY name;`,solution:`CREATE TABLE artikel (name TEXT, preis INTEGER);
INSERT INTO artikel VALUES ('Heft', 2), ('Stift', 4), ('Mappe', 9);
SELECT name FROM artikel WHERE preis > (SELECT AVG(preis) FROM artikel) ORDER BY name; -- Vorhersage: nur Mappe, denn AVG = 5
SELECT name FROM artikel WHERE preis = (SELECT MAX(preis) FROM artikel) ORDER BY name; -- Vorhersage: ebenfalls nur Mappe, denn MAX = 9`,explanation:`Die Unterabfrage wird zuerst ausgewertet und liefert genau einen Wert: der Durchschnitt 5, beziehungsweise der Höchstpreis 9. Die äußere Abfrage vergleicht jeden Artikelpreis damit; > 5 lässt nur die Mappe mit 9 stehen, = 9 ebenso. Mit = wären zusätzlich alle Artikel mit demselben Höchstpreis dabei, > schließt die Grenze selbst aus. Obwohl SQLite bei mehreren Zeilen einer skalaren Unterabfrage die erste nimmt, solltest du dich darauf nicht verlassen.`,question:`Was liefert die Unterabfrage SELECT MAX(preis) FROM artikel?`,choices:[`Den Namen des teuersten Artikels`,`Den höchsten vorhandenen Preis`,`Alle Artikelzeilen`],answer:1,feedback:`Die Aggregatfunktion MAX liefert den höchsten Preiswert, nicht automatisch die zugehörigen anderen Spalten.`},{id:`named-cte`,title:`Teilabfragen mit WITH benennen`,minutes:10,body:`WITH gibt einer Teilabfrage einen Namen. Diese benannte Teilabfrage heißt Common Table Expression, kurz CTE. Die folgende Hauptabfrage kann sie wie eine Datenquelle verwenden. Ihr Name gilt nur innerhalb der zugehörigen Anweisung und legt keine dauerhafte Tabelle oder Variable an. Eine CTE kann auch mit VALUES kleine Beispieldaten bereitstellen. Jede Klammergruppe ist dann eine Zeile. CTEs helfen dir, längere Abfragen nach fachlichen Zwischenergebnissen zu gliedern, ohne einen prozeduralen Ablauf oder eine feste Ausführungsreihenfolge vorzugeben.`,why:`Benannte Teilabfragen machen komplexere Auswertungen leichter lesbar und überprüfbar.`,code:`WITH preise(name, preis) AS (
  VALUES ('Heft', 2), ('Stift', 4), ('Mappe', 9)
)
SELECT name, preis FROM preise WHERE preis >= 4 ORDER BY preis, name;`,codeNote:`Eigenständige SQLite-Anweisung ohne vorhandene Tabelle; in jeder frischen Datenbank ausführbar.`,task:`Erkläre, wie die Teilabfrage heißt, welche Zeilen sie liefert und wie lange ihr Name gültig ist. Sage voraus, wie viele Zeilen der Filter preis >= 4 durchlässt und welche.`,starter:`WITH preise(name, preis) AS (
  VALUES ('Heft', 2), ('Stift', 4), ('Mappe', 9)
)
SELECT name, preis FROM preise WHERE preis >= 4 ORDER BY preis, name;`,solution:`WITH preise(name, preis) AS (
  VALUES ('Heft', 2), ('Stift', 4), ('Mappe', 9)
)
SELECT name, preis FROM preise WHERE preis >= 4 ORDER BY preis, name; -- Vorhersage: Stift 4 und Mappe 9, also 2 Zeilen`,explanation:`WITH benennt die VALUES-Teilabfrage preise; sie liefert drei Zeilen und ist nur innerhalb dieser Anweisung sichtbar – weder eine Tabelle noch eine Variable bleibt zurück. Der äußere Filter prüft jeden Preis: 2 fällt heraus, 4 und 9 bleiben, also zwei Zeilen in aufsteigender Reihenfolge. Der Name gliedert das Ergebnis fachlich, ohne einen prozeduralen Ablauf oder eine feste Ausführungsreihenfolge vorzugeben.`,question:`Wie lange ist der Name preise aus WITH hier verfügbar?`,choices:[`Bis zum Schließen der Datenbank`,`Für alle folgenden Anweisungen`,`Nur innerhalb der zugehörigen Anweisung`],answer:2,feedback:`Eine CTE ist eine benannte Teilabfrage mit auf diese Anweisung begrenzter Gültigkeit.`},{id:`distinct-and-union`,title:`Doppelte Ergebnisse verstehen`,minutes:9,body:`SELECT liefert zunächst auch doppelte Ergebniszeilen. DISTINCT entfernt Wiederholungen anhand aller ausgewählten Spalten zusammen. UNION verbindet die Ergebnisse zweier Abfragen und entfernt ebenfalls doppelte Zeilen. UNION ALL behält dagegen jede Zeile und vermeidet die zusätzliche Entfernung von Duplikaten. Beide Seiten müssen gleich viele Spalten liefern; ihre Bedeutungen sollten zusammenpassen. Entscheide fachlich, ob zwei gleiche Werte wirklich nur einmal erscheinen sollen. Zwei Käufe mit gleichem Preis sind beispielsweise zwei Ereignisse und dürfen nicht versehentlich zusammenfallen.`,why:`Bewusster Umgang mit Duplikaten verhindert verlorene Ereignisse und doppelte Auswahllisten.`,code:`WITH kontakte(stadt) AS (VALUES ('Bonn'), ('Bonn'), ('Kiel'))
SELECT DISTINCT stadt FROM kontakte ORDER BY stadt;`,codeNote:`Eigenständige SQLite-Anweisungen mit CTEs; sie brauchen keine vorhandenen Tabellen und ändern keine Daten.`,task:`Zähle die Zeilen beider Varianten und sage voraus, in welcher Bonn doppelt vorkommt. Entscheide danach fachlich, welche Variante für eine zusammengehörige Städte-Liste gemeint ist.`,starter:`WITH a(stadt) AS (VALUES ('Bonn'), ('Kiel')),
     b(stadt) AS (VALUES ('Bonn'), ('Ulm'))
SELECT stadt FROM a
UNION ALL
SELECT stadt FROM b
ORDER BY stadt;
WITH a(stadt) AS (VALUES ('Bonn'), ('Kiel')),
     b(stadt) AS (VALUES ('Bonn'), ('Ulm'))
SELECT stadt FROM a
UNION
SELECT stadt FROM b
ORDER BY stadt;`,solution:`WITH a(stadt) AS (VALUES ('Bonn'), ('Kiel')),
     b(stadt) AS (VALUES ('Bonn'), ('Ulm'))
SELECT stadt FROM a
UNION ALL
SELECT stadt FROM b
ORDER BY stadt; -- Vorhersage: 4 Zeilen, Bonn zweimal
WITH a(stadt) AS (VALUES ('Bonn'), ('Kiel')),
     b(stadt) AS (VALUES ('Bonn'), ('Ulm'))
SELECT stadt FROM a
UNION
SELECT stadt FROM b
ORDER BY stadt; -- Vorhersage: 3 Zeilen – Bonn, Kiel, Ulm`,explanation:`UNION ALL behält beide Bonn-Zeilen und liefert vier Zeilen, UNION entfernt die Wiederholung und liefert Bonn, Kiel, Ulm. Welche Variante fachlich richtig ist, entscheidest du: Zwei Käufe mit gleichem Preis dürfen nicht zusammenfallen, zusammengehörige Städte dagegen schon. DISTINCT hätte dasselbe an einer einzelnen Liste bewirkt. Beide Seiten brauchen gleich viele Spalten mit passender Bedeutung.`,question:`Wann bleiben doppelte Zeilen beim Verbinden erhalten?`,choices:[`Bei UNION ALL`,`Bei UNION ohne ALL`,`Bei SELECT DISTINCT`],answer:0,feedback:`UNION ALL erhält alle Zeilen beider Seiten, einschließlich Wiederholungen.`}]},{id:`runtime`,title:`Daten verlässlich speichern`,level:`Praxis`,icon:`🛠️`,description:`Tabellen, Änderungen, Transaktionen und die Schnittstelle zur Anwendung in SQLite.`,lessons:[{id:`create-table-types`,title:`Eine Tabellenstruktur entwerfen`,minutes:10,body:`CREATE TABLE beschreibt den Namen einer Tabelle und ihre Spalten. Ein INTEGER PRIMARY KEY dient in SQLite als eindeutige ganzzahlige Zeilenkennung. TEXT eignet sich für Namen, INTEGER etwa für Stückzahlen oder Geldbeträge in Cent. Gewöhnliche SQLite-Tabellen sind bei Datentypen flexibler als viele andere Datenbanksysteme: Ein deklarierter Typ erzwingt nicht immer ausschließlich diesen Werttyp. STRICT-Tabellen schränken die erlaubten Typen stärker ein. Entwirf zuerst, was eine Zeile fachlich bedeutet, und wähle anschließend klare Spaltennamen und passende Einschränkungen.`,why:`Ein verständliches Schema erleichtert spätere Abfragen und verhindert uneinheitliche Daten.`,code:`CREATE TABLE artikel (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  preis_cent INTEGER NOT NULL
) STRICT;
INSERT INTO artikel VALUES (1, 'Heft', 250);
SELECT id, name, preis_cent FROM artikel;`,codeNote:`Jedes Snippet in einer frischen SQLite-Datenbank ab Version 3.37 ausführen, weil STRICT dort eingeführt wurde. Cent vermeiden hier binäre Gleitkomma-Rundungsprobleme.`,task:`Lies Definition und INSERT als Vertrag: Welche Werte stehen in der einzigen Ergebniszeile, und welche Eingaben würde das Schema mit welcher Regel ablehnen? Sage beide Antworten voraus.`,starter:`CREATE TABLE artikel (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  preis_cent INTEGER NOT NULL
) STRICT;
INSERT INTO artikel VALUES (1, 'Heft', 250);
SELECT id, name, preis_cent FROM artikel;`,solution:`CREATE TABLE artikel (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  preis_cent INTEGER NOT NULL
) STRICT;
INSERT INTO artikel VALUES (1, 'Heft', 250);
SELECT id, name, preis_cent FROM artikel; -- Vorhersage: 1 Zeile – 1, Heft, 250; NULL in name oder preis_cent wäre abgelehnt`,explanation:`CREATE TABLE beschreibt drei Spalten: id als eindeutige ganzzahlige Zeilenkennung, name und preis_cent mit NOT NULL. Das INSERT nennt die Werte in der Spaltenreihenfolge und erzeugt genau eine Zeile, die SELECT unverändert ausgibt. Ein fehlender Wert in name oder preis_cent würde die Änderung abweisen. Der deklarierte Typ erzwingt bei normalen SQLite-Tabellen nicht ausschließlich diesen Werttyp; STRICT-Tabellen schränken die erlaubten Werte stärker ein.`,question:`Was ist bei normalen SQLite-Tabellen wichtig?`,choices:[`TEXT verbietet grundsätzlich jede Zahl.`,`Typangaben sind flexibler als in vielen anderen Systemen.`,`Spalten haben keine Namen.`],answer:1,feedback:`SQLite verwendet normalerweise Typaffinitäten; STRICT schränkt die erlaubte Speicherung stärker ein.`},{id:`insert-explicit-columns`,title:`Neue Zeilen einfügen`,minutes:8,body:`INSERT INTO fügt neue Zeilen in eine Tabelle ein. Nenne die Zielspalten ausdrücklich, damit die Zuordnung auch beim Lesen eindeutig bleibt. Die Werte innerhalb jeder Klammergruppe müssen in derselben Reihenfolge stehen wie diese Spalten. Ausgelassene Spalten erhalten ihren Standardwert oder, wenn erlaubt, NULL. Für einen INTEGER PRIMARY KEY kann SQLite selbst eine Kennung vergeben. Eine solche Kennung ist keine lückenlose fachliche Nummernfolge. Mehrere Wertegruppen in einer INSERT-Anweisung fügen mehrere Zeilen ein.`,why:`Explizite Spaltenlisten machen Schreibzugriffe verständlicher und weniger abhängig von der Tabellenreihenfolge.`,code:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT NOT NULL, bestand INTEGER NOT NULL DEFAULT 0);
INSERT INTO artikel (name) VALUES ('Heft');
SELECT id, name, bestand FROM artikel;`,codeNote:`Jedes Snippet in einer frischen SQLite-Datenbank ausführen, in der die Tabelle artikel noch nicht existiert. DEFAULT 0 setzt einen ausgelassenen Bestand auf die Zahl 0.`,task:`Verfolge beide INSERT-Anweisungen und sage voraus, welchen Wert jede Spalte in welcher Zeile erhält. Erkläre dabei, woran sich die Zuordnung der Werte richtet und wie id zustande kommt.`,starter:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT NOT NULL, bestand INTEGER NOT NULL DEFAULT 0);
INSERT INTO artikel (name) VALUES ('Heft');
INSERT INTO artikel (name, bestand) VALUES ('Stift', 12);
SELECT id, name, bestand FROM artikel ORDER BY id;`,solution:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT NOT NULL, bestand INTEGER NOT NULL DEFAULT 0);
INSERT INTO artikel (name) VALUES ('Heft');
INSERT INTO artikel (name, bestand) VALUES ('Stift', 12);
SELECT id, name, bestand FROM artikel ORDER BY id; -- Vorhersage: Heft mit id 1 und bestand 0, Stift mit id 2 und bestand 12`,explanation:`Die Zielspaltenliste bestimmt die Zuordnung: Das erste INSERT nennt nur name, also überlässt es id SQLite und bestand dem DEFAULT 0. Das zweite nennt name und bestand, so erhält Stift 12. Die Werte stehen in der Reihenfolge ihrer Zielspalten, nicht in der alphabetischen Reihenfolge der Namen. Eine ausgelassene Spalte braucht einen Standardwert oder muss NULL erlauben; eine vergebene Kennung ist keine lückenlose fachliche Nummernfolge.`,question:`Woran richtet sich die Reihenfolge der INSERT-Werte?`,choices:[`An der alphabetischen Reihenfolge der Namen`,`An den Aliasnamen früherer Abfragen`,`An der angegebenen Zielspaltenliste`],answer:2,feedback:`Jeder Wert gehört zur Zielspalte an derselben Position.`},{id:`update-targeted-rows`,title:`Vorhandene Zeilen ändern`,minutes:9,body:`UPDATE verändert gespeicherte Zeilen. Hinter SET beschreibst du die neuen Spaltenwerte, hinter WHERE die betroffenen Zeilen. Ein Ausdruck darf dabei den bisherigen Wert derselben Zeile verwenden, etwa bestand + 3. Das ist eine Datenänderung und keine normale Programmvariable. Ohne WHERE betrifft UPDATE alle Zeilen der Tabelle. Prüfe den geplanten Filter zunächst mit SELECT, wenn du an echten Daten arbeitest. Eine eindeutige Kennung eignet sich besser als ein möglicherweise mehrfach vorkommender Name, um genau einen Datensatz anzusprechen.`,why:`Gezielte Änderungen halten Bestände oder andere gespeicherte Angaben aktuell.`,code:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT, bestand INTEGER);
INSERT INTO artikel VALUES (1, 'Heft', 5), (2, 'Stift', 9);
UPDATE artikel SET bestand = bestand + 3 WHERE id = 1;
SELECT id, name, bestand FROM artikel ORDER BY id;`,codeNote:`Jedes vollständige Snippet in einer frischen SQLite-Datenbank ausführen.`,task:`Prüfe den KI-Vorschlag ohne WHERE wie einen Audit: Welche Zeilen würde er ändern und welche Bestände entstehen? Sage beide Werte voraus. Optional als kleine Änderung: Setze WHERE id = 2 und bestand = 20, sodass nur der Stift betroffen ist.`,starter:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT, bestand INTEGER);
INSERT INTO artikel VALUES (1, 'Heft', 5), (2, 'Stift', 9);
-- KI-Vorschlag ohne WHERE:
UPDATE artikel SET bestand = bestand + 3;
SELECT id, name, bestand FROM artikel ORDER BY id;`,solution:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT, bestand INTEGER);
INSERT INTO artikel VALUES (1, 'Heft', 5), (2, 'Stift', 9);
-- Ohne WHERE wären beide Zeilen betroffen (8 und 12); gefiltert auf id = 2:
UPDATE artikel SET bestand = 20 WHERE id = 2;
SELECT id, name, bestand FROM artikel ORDER BY id; -- Vorhersage: Heft bleibt 5, Stift ist 20`,explanation:`Ohne WHERE verändert UPDATE jede Zeile der Tabelle: Heft käme auf 8 und Stift auf 12, unabhängig von deiner Absicht. Mit WHERE id = 2 prüft die Anweisung die Kennung und setzt nur Stift auf 20; Heft bleibt bei 5. Vor einer echten Änderung prüfst du den Filter mit einer SELECT-Abfrage – zwischen 1 und 2 betroffenen Zeilen liegt der Unterschied zwischen gezielter Korrektur und Änderung über die ganze Tabelle. Eine eindeutige Kennung eignet sich dafür besser als ein Name, der mehrfach vorkommen kann.`,question:`Welche Zeilen verändert UPDATE ohne WHERE?`,choices:[`Alle Zeilen der Tabelle`,`Nur die erste Zeile`,`Keine Zeile`],answer:0,feedback:`Ohne WHERE gibt es keine Einschränkung der betroffenen Zeilen; prüfe den Filter deshalb vorher mit SELECT.`},{id:`delete-targeted-rows`,title:`Zeilen gezielt löschen`,minutes:8,body:`DELETE FROM entfernt ganze Zeilen aus einer Tabelle. WHERE bestimmt, welche Zeilen betroffen sind. Die Tabellenstruktur bleibt erhalten, sodass du danach weiterhin neue Zeilen einfügen kannst. Ohne WHERE werden alle Zeilen entfernt. Möchtest du nur einen einzelnen Spaltenwert leeren, ist dagegen UPDATE mit einem passenden Wert oder NULL zuständig, sofern die Spalte das erlaubt. Kontrolliere den Filter vor einer echten Löschung mit einer SELECT-Abfrage. Für unsere Übung verwenden wir ausschließlich frisch angelegte Beispieldaten.`,why:`Abgelaufene oder irrtümlich angelegte Datensätze lassen sich kontrolliert entfernen.`,code:`CREATE TABLE aufgaben (id INTEGER PRIMARY KEY, titel TEXT, erledigt INTEGER);
INSERT INTO aufgaben VALUES (1, 'Lesen', 1), (2, 'Üben', 0);
DELETE FROM aufgaben WHERE erledigt = 1;
SELECT id, titel FROM aufgaben ORDER BY id;`,codeNote:`Jedes vollständige Snippet in einer frischen SQLite-Datenbank ausführen. 0 und 1 dienen hier als vereinbarte Statuswerte.`,task:`Sage voraus, wie viele Zeilen der KI-Vorschlag ohne WHERE entfernt und was danach von der Tabelle übrig bleibt. Optional als kleine Änderung: Setze WHERE id = 2 und prüfe, welche Zeile dann allein verschwindet.`,starter:`CREATE TABLE aufgaben (id INTEGER PRIMARY KEY, titel TEXT, erledigt INTEGER);
INSERT INTO aufgaben VALUES (1, 'Lesen', 1), (2, 'Üben', 0);
-- KI-Vorschlag ohne WHERE:
DELETE FROM aufgaben;
SELECT id, titel FROM aufgaben ORDER BY id;`,solution:`CREATE TABLE aufgaben (id INTEGER PRIMARY KEY, titel TEXT, erledigt INTEGER);
INSERT INTO aufgaben VALUES (1, 'Lesen', 1), (2, 'Üben', 0);
-- Ohne WHERE wären beide Zeilen weg; gefiltert auf id = 2 nur Üben:
DELETE FROM aufgaben WHERE id = 2;
SELECT id, titel FROM aufgaben ORDER BY id; -- Vorhersage: nur Lesen mit id 1 bleibt, die Tabelle existiert weiter`,explanation:`DELETE ohne WHERE entfernt jede Zeile: Beide Aufgaben wären gelöscht und nur die Tabellenstruktur bliebe. Mit WHERE id = 2 prüft die Anweisung die Kennung und entfernt Üben; Lesen bleibt bestehen und die Tabelle weiterhin beschreibbar. Lösche deshalb nie ohne vorherige SELECT-Prüfung des Filters: Eine Löschung machst du nicht rückgängig, und ein zu breiter Filter betrifft mehr Zeilen, als du im Kopf hattest. Nur einen Spaltenwert leeren würdest du mit UPDATE statt mit DELETE.`,question:`Was entfernt DELETE FROM aufgaben WHERE id = 2?`,choices:[`Die Spalte id`,`Die passende ganze Zeile`,`Die Tabellenstruktur`],answer:1,feedback:`DELETE entfernt Datensätze, nicht einzelne Spalten oder die Tabellenstruktur.`},{id:`atomic-transactions`,title:`Änderungen zusammenhalten`,minutes:11,body:`Eine Transaktion fasst mehrere Änderungen zu einer Einheit zusammen. BEGIN startet sie, COMMIT bestätigt sie und ROLLBACK verwirft ihre noch unbestätigten Änderungen. So kann eine Umbuchung zwei Bestände gemeinsam ändern. Andere Verbindungen sehen keine halbfertige bestätigte Umbuchung. Ein Fehler beendet jedoch nicht jede SQLite-Transaktion automatisch vollständig; die Anwendung muss Fehler prüfen und bei Bedarf zurückrollen. SQLite erlaubt nur einen gleichzeitigen Schreiber. Transaktionen deshalb kurz halten und Ergebnisse von Schreibzugriffen kontrollieren, statt unbegrenzt auf freie Zugriffe zu hoffen.`,why:`Zusammengehörige Änderungen dürfen nicht als halbfertiger Zustand gespeichert werden.`,code:`CREATE TABLE konten (id INTEGER PRIMARY KEY, cent INTEGER NOT NULL CHECK (cent >= 0));
INSERT INTO konten VALUES (1, 1000), (2, 500);
BEGIN;
UPDATE konten SET cent = cent - 200 WHERE id = 1;
UPDATE konten SET cent = cent + 200 WHERE id = 2;
COMMIT;
SELECT id, cent FROM konten ORDER BY id;`,codeNote:`Jedes Snippet in einer frischen SQLite-Datenbank ausführen; alle Anweisungen müssen dieselbe Verbindung nutzen. Das Beispiel enthält keinen absichtlichen Fehler.`,task:`Verfolge die Transaktion Schritt für Schritt: Welche Bestände stehen vor BEGIN und welche würden nach COMMIT gespeichert? Sage voraus, was nach einem ROLLBACK von den Änderungen übrig bleibt.`,starter:`CREATE TABLE konten (id INTEGER PRIMARY KEY, cent INTEGER NOT NULL CHECK (cent >= 0));
INSERT INTO konten VALUES (1, 1000), (2, 500);
BEGIN;
UPDATE konten SET cent = cent - 200 WHERE id = 1;
UPDATE konten SET cent = cent + 200 WHERE id = 2;
COMMIT;
SELECT id, cent FROM konten ORDER BY id;`,solution:`CREATE TABLE konten (id INTEGER PRIMARY KEY, cent INTEGER NOT NULL CHECK (cent >= 0));
INSERT INTO konten VALUES (1, 1000), (2, 500);
BEGIN;
UPDATE konten SET cent = cent - 200 WHERE id = 1;
UPDATE konten SET cent = cent + 200 WHERE id = 2;
ROLLBACK;
SELECT id, cent FROM konten ORDER BY id; -- Vorhersage: 1000 und 500, denn ROLLBACK verwirft beide UPDATEs`,explanation:`Vor BEGIN gehören 1000 und 500 Cent zu den Konten. Die beiden UPDATEs verschieben 200 innerhalb der Transaktion; mit COMMIT würden 800 und 700 gespeichert. ROLLBACK verwirft den Stand der Transaktion, deshalb bleiben die vor BEGIN gespeicherten 1000 und 500. Andere Verbindungen sehen keinen halbfertigen Zustand; ob eine Transaktion abgeschlossen wird, entscheidet die Anwendung, die Fehler prüfen und bei Bedarf selbst zurückrollen muss.`,question:`Was macht ROLLBACK hier?`,choices:[`Es löscht die gesamte Datenbank.`,`Es bestätigt nur das erste UPDATE.`,`Es verwirft beide unbestätigten Änderungen.`],answer:2,feedback:`ROLLBACK setzt die laufende Transaktion zurück; frühere bestätigte Daten bleiben bestehen.`},{id:`constraints-and-foreign-keys`,title:`Regeln in der Datenbank`,minutes:11,body:`Constraints sind Regeln, die die Datenbank bei Änderungen prüft. NOT NULL verlangt einen vorhandenen Wert, UNIQUE verhindert doppelte vorhandene Werte und CHECK prüft eine Bedingung. Weil CHECK bei NULL nicht automatisch scheitert, gehört bei Pflichtwerten zusätzlich NOT NULL dazu. Ein Fremdschlüssel verweist auf einen Schlüssel einer anderen Tabelle. In SQLite aktivierst du seine Prüfung ausdrücklich pro Verbindung mit PRAGMA foreign_keys = ON, außerhalb einer laufenden Transaktion. Solche Regeln schützen die Daten auch dann, wenn mehrere Anwendungen darauf schreiben.`,why:`Datenregeln verhindern ungültige Bestände und Verweise auf nicht vorhandene Datensätze.`,code:`PRAGMA foreign_keys = ON;
CREATE TABLE kategorien (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);
CREATE TABLE artikel (id INTEGER PRIMARY KEY, kategorie_id INTEGER NOT NULL REFERENCES kategorien(id), bestand INTEGER NOT NULL CHECK (bestand >= 0));
INSERT INTO kategorien VALUES (1, 'Papier');
INSERT INTO artikel VALUES (10, 1, 5);
SELECT id, bestand FROM artikel;`,codeNote:`Jedes Snippet in einer frischen SQLite-Datenbank ausführen. PRAGMA vor BEGIN ausführen; die Fremdschlüsselprüfung gilt pro Verbindung.`,task:`Lies alle Regeln als Vertrag und sage voraus, welche vier Eingaben die Datenbank mit welcher Regel ablehnen würde: name = NULL, ein zweites Papier, kategorie_id 99, bestand -1. Prüfe danach, warum CHECK allein für Pflichtwerte nicht reicht.`,starter:`PRAGMA foreign_keys = ON;
CREATE TABLE kategorien (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);
CREATE TABLE artikel (id INTEGER PRIMARY KEY, kategorie_id INTEGER NOT NULL REFERENCES kategorien(id), bestand INTEGER NOT NULL CHECK (bestand >= 0));
INSERT INTO kategorien VALUES (1, 'Papier');
INSERT INTO artikel VALUES (10, 1, 5);
SELECT id, bestand FROM artikel;`,solution:`PRAGMA foreign_keys = ON;
CREATE TABLE kategorien (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);
CREATE TABLE artikel (id INTEGER PRIMARY KEY, kategorie_id INTEGER NOT NULL REFERENCES kategorien(id), bestand INTEGER NOT NULL CHECK (bestand >= 0));
INSERT INTO kategorien VALUES (1, 'Papier');
INSERT INTO artikel VALUES (10, 1, 5);
-- Abgelehnt würden: name NULL (NOT NULL), zweites Papier (UNIQUE), kategorie_id 99 (Fremdschlüssel), bestand -1 (CHECK).
INSERT INTO artikel VALUES (11, 1, 0);
SELECT id, bestand FROM artikel; -- Vorhersage: 2 Zeilen – (10, 5) und (11, 0)`,explanation:`NOT NULL verlangt einen Namen, UNIQUE lässt ein zweites Papier nicht zu, CHECK bestand >= 0 weist -1 ab und der Fremdschlüssel verlangt eine wirklich vorhandene Kategorie, 99 existiert nicht. Die Zeile mit id 11 erfüllt alle Regeln und erscheint neben id 10 im Ergebnis. CHECK greift bei NULL nicht automatisch, deshalb gehört NOT NULL dazu. Die Fremdschlüsselprüfung aktivierst du mit PRAGMA pro Verbindung, außerhalb einer laufenden Transaktion.`,question:`Wann muss PRAGMA foreign_keys = ON berücksichtigt werden?`,choices:[`Für jede neue Verbindung, außerhalb einer laufenden Transaktion`,`Nur einmal beim Installieren von SQLite`,`Nur unmittelbar nach COMMIT jeder Abfrage`],answer:0,feedback:`Die Einstellung gehört zur Verbindung und lässt sich nicht mitten in einer Transaktion umschalten.`},{id:`bound-parameters`,title:`Werte als Parameter übergeben`,minutes:10,body:`Eine Anwendung sollte Eingaben als gebundene Parameter an SQLite übergeben. Im SQL-Text steht dafür ein Platzhalter wie :name; der Datenbanktreiber bindet den eigentlichen Wert separat vor der Ausführung. Der Wert wird dadurch nicht als SQL-Code interpretiert. Das verhindert SQL-Injection an dieser Wertposition. Ein Platzhalter ist keine normale SQL-Variable und ersetzt keine Tabellen- oder Spaltennamen. Nicht gebundene Parameter gelten in SQLite als NULL. Das Beispiel ist gültiges SQLite-SQL, benötigt für ein passendes Suchergebnis aber eine Bindung durch dein Werkzeug.`,why:`Parameter halten Daten und SQL-Struktur getrennt und erlauben sichere wiederverwendbare Abfragen.`,code:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
SELECT id, name FROM personen WHERE name = :name;`,codeNote:`Jedes Snippet in einer frischen SQLite-Datenbank ausführen. CREATE und INSERT zuerst ausführen. Danach SELECT über eine SQLite-API vorbereiten und :name an den Text Ada binden. Ohne Bindung liefert dieser Vergleich keine Zeilen.`,task:`Erkläre, was der Platzhalter :name im SQL-Text bedeutet, welcher Wert gebunden werden muss und warum die Eingabe dabei nicht als Code ausgeführt wird. Sage voraus, was ohne Bindung herauskommt.`,starter:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
SELECT id, name FROM personen WHERE name = :name;`,solution:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
SELECT id, name FROM personen WHERE name = :name; -- Vorhersage: ohne Bindung gilt :name als NULL → keine Zeile; mit :name = 'Ada' erscheint Ada`,explanation:`Im SQL-Text steht nur der Platzhalter :name; den Wert bindet das Werkzeug getrennt vom Code vor der Ausführung, deshalb wird die Eingabe nie als SQL interpretiert – das verhindert SQL-Injection an dieser Position. Ohne Bindung behandelt SQLite den Parameter als NULL, und ein Vergleich mit NULL liefert keine Zeile. Ein Platzhalter ersetzt nur einen Datenwert, keine Tabellen-, Spaltennamen oder Schlüsselwörter; solche Bezeichner brauchen separat kontrollierte, zugelassene SQL-Struktur.`,question:`Was kann ein gebundener Parameter ersetzen?`,choices:[`Beliebige SQL-Schlüsselwörter`,`Einen Datenwert`,`Einen Tabellennamen`],answer:1,feedback:`Parameter liefern Werte. Dynamische Bezeichner benötigen separat kontrollierte, zugelassene SQL-Struktur.`},{id:`sqlite-dialect-dates`,title:`SQLite bewusst verwenden`,minutes:10,body:`SQL unterscheidet sich zwischen Datenbanksystemen. SQLite läuft als eingebettete Datenbankbibliothek und braucht keinen eigenen Datenbankserver. Es besitzt keinen eigenen Speicherklassentyp für Datum oder Wahrheitswerte. Häufig speicherst du Wahrheitswerte als 0 und 1 sowie Zeitangaben als vereinbarten Text oder Zahlenwert. Die eingebauten Datumsfunktionen helfen bei Berechnungen. Ein einheitliches ISO-Datumsformat lässt sich als Text sinnvoll vergleichen. Vermische dabei keine Zeitzonen oder Formate. Prüfe beim Übertragen von Abfragen insbesondere Funktionen, Typregeln und versionsabhängige Syntax des Zielsystems.`,why:`Bewusste Format- und Dialektentscheidungen verhindern Überraschungen beim Speichern und Übertragen von Daten.`,code:`WITH termine(titel, datum, aktiv) AS (
  VALUES ('Üben', '2026-03-10', 1), ('Pause', '2026-03-12', 0)
)
SELECT titel, date(datum, '+7 days') AS folgetermin
FROM termine WHERE aktiv = 1 ORDER BY datum, titel;`,codeNote:`Eigenständige SQLite-Abfrage ohne vorhandene Tabelle; in jeder frischen Datenbank ausführbar. Die Datumswerte sind reine Kalenderdaten im Format YYYY-MM-DD, ohne Uhrzeit oder Zeitzone.`,task:`Lies die Abfrage: Welche Zeile ist aktiv, welchen Folgetermin berechnet date und warum erscheint die zweite Zeile nicht? Sage das Ergebnisdatum voraus und prüfe die Schreibweise des Formats.`,starter:`WITH termine(titel, datum, aktiv) AS (
  VALUES ('Üben', '2026-03-10', 1), ('Pause', '2026-03-12', 0)
)
SELECT titel, date(datum, '+7 days') AS folgetermin
FROM termine WHERE aktiv = 1 ORDER BY datum, titel;`,solution:`WITH termine(titel, datum, aktiv) AS (
  VALUES ('Üben', '2026-03-10', 1), ('Pause', '2026-03-12', 0)
)
SELECT titel, date(datum, '+7 days') AS folgetermin
FROM termine WHERE aktiv = 1 ORDER BY datum, titel; -- Vorhersage: Üben mit 2026-03-17, Pause fällt heraus`,explanation:`WHERE aktiv = 1 behält nur Üben, deshalb enthält das Ergebnis eine Zeile; Pause fällt heraus. date liest den Kalendertext YYYY-MM-DD und addiert sieben Tage: 2026-03-10 wird zu 2026-03-17. Mit '+14 days' stündest du auf 2026-03-24. Weil SQLite keinen eigenen Datumstyp besitzt, hängt alles am vereinbarten Format – misch keine Zeitzonen oder Schreibweisen, und prüfe beim Übertragen, ob die Zielsysteme dieselben Funktionen kennen.`,question:`Welche Aussage passt zu SQLite?`,choices:[`Jede SQLite-Funktion existiert identisch in jedem SQL-System.`,`SQLite benötigt immer einen separaten Datenbankserver.`,`Datum und Wahrheitswerte benötigen bewusst gewählte Speicherformate.`],answer:2,feedback:`SQLite speichert diese Angaben über andere Speicherklassen; Format und fachliche Regeln müssen zusammenpassen.`}]},{id:`professional`,title:`Abfragen prüfen und verbessern`,level:`Fortgeschritten`,icon:`🔎`,description:`Indizes, Ausführungspläne, geprüfte KI-Änderungen, Refactoring und ein abschließender Bericht.`,lessons:[{id:`indexes-for-lookups`,title:`Gezielte Zugriffe mit Indizes`,minutes:11,body:`Ein Index ist eine zusätzliche Suchstruktur über ausgewählte Spalten. Er kann passende Zeilen schneller auffindbar machen, ohne jede Tabellenzeile zu prüfen. Dafür benötigt er Speicherplatz und muss bei Änderungen mitgepflegt werden. Ein zusammengesetzter Index ordnet nach mehreren Spalten; die Reihenfolge ist für nutzbare Suchbedingungen wichtig. Der Planer entscheidet, ob ein Index sinnvoll ist. Auf winzigen Tabellen kann ein vollständiger Durchlauf günstiger sein. Lege Indizes deshalb für echte Abfragemuster an und prüfe ihren Nutzen mit repräsentativen Daten.`,why:`Passende Indizes können häufige Suchen beschleunigen, ohne die fachliche Abfrage zu verändern.`,code:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, kategorie TEXT, preis_cent INTEGER);
INSERT INTO artikel VALUES (1, 'Papier', 250), (2, 'Papier', 500), (3, 'Stifte', 150);
CREATE INDEX artikel_kategorie_preis ON artikel(kategorie, preis_cent);
SELECT id, preis_cent FROM artikel
WHERE kategorie = 'Papier' AND preis_cent < 400 ORDER BY preis_cent, id;`,codeNote:`Jedes Snippet in einer frischen SQLite-Datenbank ausführen. Drei Zeilen zeigen nur die Syntax, nicht einen messbaren Geschwindigkeitsgewinn.`,task:`Welche Spalten deckt der Index ab, welche Bedingung der Abfrage kann er damit unterstützen, und ändert er das Ergebnis? Sage voraus, welche Zeilen die WHERE-Bedingung durchlässt, und nenne die Kosten, die der Index verursacht.`,starter:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, kategorie TEXT, preis_cent INTEGER);
INSERT INTO artikel VALUES (1, 'Papier', 250), (2, 'Papier', 500), (3, 'Stifte', 150);
CREATE INDEX artikel_kategorie_preis ON artikel(kategorie, preis_cent);
SELECT id, preis_cent FROM artikel
WHERE kategorie = 'Papier' AND preis_cent < 400 ORDER BY preis_cent, id;`,solution:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, kategorie TEXT, preis_cent INTEGER);
INSERT INTO artikel VALUES (1, 'Papier', 250), (2, 'Papier', 500), (3, 'Stifte', 150);
CREATE INDEX artikel_kategorie_preis ON artikel(kategorie, preis_cent);
SELECT id, preis_cent FROM artikel
WHERE kategorie = 'Papier' AND preis_cent < 400 ORDER BY preis_cent, id; -- Vorhersage: nur id 1 mit 250; das Ergebnis bleibt ohne Index gleich`,explanation:`Der zusammengesetzte Index ordnet die Zeilen nach kategorie und dann preis_cent. Die Bedingung verlangt kategorie = Papier und preis_cent < 400, also kann SQLite im Index suchen statt alle drei Zeilen zu prüfen; heraus kommt id 1 mit 250, denn Stifte und die 500 fallen darunter. Ein Index verändert nie das Ergebnis, nur den Zugriffsweg – und kostet Speicher sowie Pflege bei Änderungen. Auf drei Zeilen ist ein vollständiger Durchlauf ohnehin günstig, deshalb zählt der Plan, nicht die Syntax.`,question:`Welche Kosten verursacht ein zusätzlicher Index?`,choices:[`Speicherbedarf und Pflege bei Datenänderungen`,`Er löscht doppelte Zeilen automatisch.`,`Er macht jede Abfrage garantiert langsamer.`],answer:0,feedback:`Indizes sind ein Abwägen zwischen schnelleren Zugriffen und zusätzlichem Speicher- und Schreibaufwand.`},{id:`explain-query-plan`,title:`Den Ausführungsplan lesen`,minutes:11,body:`EXPLAIN QUERY PLAN zeigt den geplanten Zugriff einer SQLite-Abfrage. SEARCH deutet auf eine gezielte Suche hin, SCAN auf einen Durchlauf; ein SCAN kann auch einen Index durchlaufen. Weitere Hinweise können eine zusätzliche Sortierstruktur nennen. Der Plan erklärt keine gemessene Laufzeit und führt die eigentliche SELECT-Abfrage nicht als Ergebnisabfrage aus. Seine genaue Darstellung kann zwischen SQLite-Versionen wechseln. Vergleiche deshalb Zugriffsstrategien statt vollständiger Textausgaben und miss wichtige Abfragen zusätzlich mit realistischen Datenmengen und derselben Datenverteilung.`,why:`Ein Plan zeigt, ob eine vermutete Optimierung beim tatsächlichen Zugriff berücksichtigt wird.`,code:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT, preis_cent INTEGER);
INSERT INTO artikel VALUES (1, 'Heft', 250), (2, 'Stift', 150);
CREATE INDEX artikel_preis ON artikel(preis_cent);
EXPLAIN QUERY PLAN
SELECT id FROM artikel WHERE preis_cent = 250;`,codeNote:`Jedes Snippet in einer frischen SQLite-Datenbank ausführen. Plantext und Indexwahl können versions- und datenabhängig abweichen.`,task:`Lies die Planzeile und sage voraus, ob SEARCH mit dem Index oder ein SCAN erscheint. Optional: Ergänze dieselbe Suche nach name ohne passenden Index, vergleiche beide Planzeilen und nenne, was der Plan nicht belegt.`,starter:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT, preis_cent INTEGER);
INSERT INTO artikel VALUES (1, 'Heft', 250), (2, 'Stift', 150);
CREATE INDEX artikel_preis ON artikel(preis_cent);
EXPLAIN QUERY PLAN
SELECT id FROM artikel WHERE preis_cent = 250;`,solution:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT, preis_cent INTEGER);
INSERT INTO artikel VALUES (1, 'Heft', 250), (2, 'Stift', 150);
CREATE INDEX artikel_preis ON artikel(preis_cent);
EXPLAIN QUERY PLAN
SELECT id FROM artikel WHERE preis_cent = 250; -- Vorhersage: SEARCH mit dem Index artikel_preis statt eines vollständigen SCAN
EXPLAIN QUERY PLAN
SELECT id FROM artikel WHERE name = 'Heft'; -- Vorhersage: SCAN artikel, denn auf name fehlt ein Index`,explanation:`EXPLAIN QUERY PLAN beschreibt den geplanten Zugriff, nicht die Ergebnisse und keine gemessene Zeit. Für preis_cent findet SQLite den passenden Index und wählt SEARCH statt SCAN; für name ohne Index bleibt ein Durchlauf über die Tabelle. Die genaue Wortwahl kann zwischen SQLite-Versionen abweichen, deshalb vergleiche Strategien statt vollständiger Texte. Miss wichtige Abfragen zusätzlich mit realistischen Datenmengen, denn der Plan ist eine Vermutung des Planers und kein Timing.`,question:`Was liefert EXPLAIN QUERY PLAN?`,choices:[`Eine verbindliche Laufzeit in Millisekunden`,`Die geplante Zugriffsstrategie`,`Immer die normalen Ergebniszeilen`],answer:1,feedback:`Der Plan beschreibt Zugriffe. Für Laufzeiten sind separate Messungen erforderlich.`},{id:`review-ai-sql-change`,title:`Eine KI-Änderung prüfen`,minutes:12,body:`Eine plausibel formulierte KI-Änderung kann die Bedeutung einer Abfrage unbemerkt verändern. Prüfe zuerst die fachliche Anforderung und suche dann ein kleines Gegenbeispiel. Hier sollen alle Personen erscheinen, auch ohne Bestellung. Ein vorgeschlagener Wechsel von LEFT JOIN zu JOIN entfernt genau diese Personen. Vergleiche außerdem Duplikate, NULL-Werte, Gruppierung und Filterpositionen. Die Behauptung, eine Änderung sei schneller, ersetzt weder einen Plan noch eine Messung. Übernimm eine Änderung erst, wenn die erwarteten Ergebnisse für wichtige Randfälle weiter stimmen.`,why:`Kleine Gegenbeispiele machen semantische Fehler in automatisch erzeugten SQL-Änderungen sichtbar.`,code:`WITH personen(id, name) AS (VALUES (1, 'Ada'), (2, 'Lin')),
     bestellungen(id, person_id) AS (VALUES (10, 1), (11, 1))
SELECT p.id, p.name, COUNT(b.id) AS anzahl
FROM personen AS p LEFT JOIN bestellungen AS b ON b.person_id = p.id
GROUP BY p.id, p.name ORDER BY p.id;`,codeNote:`Eigenständige SQLite-Abfragen ohne vorhandene Tabellen. Der Starter enthält eine fachlich falsche, aber ausführbare KI-Änderung.`,task:`Prüfe den KI-Diff wie einen Audit gegen die Anforderung, beide Personen mit ihrer Bestellzahl zu zeigen, Lin mit 0: Welches Ergebnis liefert der Vorschlag und wo bricht er die Anforderung? Schreibe danach die korrigierte Abfrage.`,starter:`WITH personen(id, name) AS (VALUES (1, 'Ada'), (2, 'Lin')),
     bestellungen(id, person_id) AS (VALUES (10, 1), (11, 1))
SELECT p.id, p.name, COUNT(*) AS anzahl
FROM personen AS p JOIN bestellungen AS b ON b.person_id = p.id
GROUP BY p.id, p.name ORDER BY p.id;`,solution:`WITH personen(id, name) AS (VALUES (1, 'Ada'), (2, 'Lin')),
     bestellungen(id, person_id) AS (VALUES (10, 1), (11, 1))
-- KI-Vorschlag mit INNER JOIN und COUNT(*) ließe Lin ganz fehlen und zählte Ada 2.
SELECT p.id, p.name, COUNT(b.id) AS anzahl
FROM personen AS p LEFT JOIN bestellungen AS b ON b.person_id = p.id
GROUP BY p.id, p.name ORDER BY p.id; -- Vorhersage: Ada 2, Lin 0`,explanation:`Der Vorschlag mit INNER JOIN lässt Lin verschwinden, weil keine Bestellung zu ihr passt, und COUNT(*) zählt pro Person mindestens die eine verbundene Zeile. LEFT JOIN behält beide Personen, und COUNT(b.id) überspringt den NULL-Wert der rechten Seite: Ada erhält 2, Lin 0. Die Gruppierung nach p.id und p.name bleibt gleich. Prüfe KI-Änderungen an einem Gegenbeispiel – hier der Person ohne Bestellung – und nicht nur an der Hauptmenge; die Behauptung, eine Variante sei schneller, ersetzt Plan und Messung.`,question:`Welcher Randfall deckt den Wechsel von LEFT JOIN zu JOIN auf?`,choices:[`Eine Person mit genau einer Bestellung`,`Zwei unterschiedlich hohe Preise`,`Eine Person ohne Bestellung`],answer:2,feedback:`Ohne passende Bestellung verschwindet die Person beim INNER JOIN, bleibt beim LEFT JOIN aber erhalten.`},{id:`refactor-query-with-cte`,title:`Refactoring: eine Abfrage umbauen`,minutes:12,body:`Refactoring verändert die Struktur einer Abfrage, ohne ihr fachliches Ergebnis zu ändern. Eine verschachtelte Teilabfrage lässt sich etwa als benannte CTE ausdrücken. Wähle einen Namen, der die Bedeutung des Zwischenergebnisses beschreibt. Vergleiche vor und nach der Änderung dieselben Zeilen, Spalten, Duplikate und NULL-Fälle. Für einen geordneten Vergleich benötigen beide Abfragen ein entsprechendes ORDER BY. Eine CTE garantiert weder schnellere Ausführung noch eine zwischengespeicherte Tabelle. Lesbarkeit und Laufzeit sind getrennte Eigenschaften, die du jeweils passend überprüfen musst.`,why:`Gut benannte Teilabfragen erleichtern spätere Änderungen und fachliche Prüfungen.`,code:`WITH verkauf(stadt, betrag) AS (VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15))
SELECT stadt, summe FROM (
  SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt
) AS stadtumsatz
WHERE summe >= 25 ORDER BY stadt;`,codeNote:`Eigenständige SQLite-Abfragen ohne vorhandene Tabellen. Ausgangsabfrage und Lösung sollen beide ausschließlich Bonn mit 30 liefern.`,task:`Halte zuerst das Ergebnis beider Fassungen fest: Welche Zeilen liefern sie und welchen Wert hat summe für Bonn? Prüfe danach als Diff, ob nur die Struktur und keine fachliche Regel geändert wird.`,starter:`WITH verkauf(stadt, betrag) AS (VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15))
SELECT stadt, summe FROM (
  SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt
) AS stadtumsatz
WHERE summe >= 25 ORDER BY stadt;
WITH verkauf(stadt, betrag) AS (VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15)),
stadtumsatz AS (
  SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt
)
SELECT stadt, summe FROM stadtumsatz
WHERE summe >= 25 ORDER BY stadt;`,solution:`WITH verkauf(stadt, betrag) AS (VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15))
SELECT stadt, summe FROM (
  SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt
) AS stadtumsatz
WHERE summe >= 25 ORDER BY stadt; -- Vorhersage: genau eine Zeile, Bonn mit 30
WITH verkauf(stadt, betrag) AS (VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15)),
stadtumsatz AS (
  SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt
)
SELECT stadt, summe FROM stadtumsatz
WHERE summe >= 25 ORDER BY stadt; -- Vorhersage: gleiches Ergebnis, nur anders benannt`,explanation:`Beide Anweisungen gruppieren dieselben drei Verkäufe: Bonn erhält 10 + 20 = 30, Kiel 15. Der Filter summe >= 25 behält nur Bonn, ORDER BY stellt ihn eindeutig nach vorn. Die CTE benennt das Zwischenergebnis nur anders; sie erzeugt weder eine gespeicherte Tabelle noch eine schnellere Ausführung. Maßgeblich bleibt das Verhalten: gleiche Zeilen, gleiche Duplikate, gleiches NULL-Verhalten – und dafür brauchst du auf beiden Seiten ein ORDER BY, sonst kannst du die Reihenfolge nicht vergleichen.`,question:`Was muss bei diesem Refactoring erhalten bleiben?`,choices:[`Das fachliche Ergebnis einschließlich Duplikaten und NULL-Verhalten`,`Die genaue Anzahl der Codezeilen`,`Der unveränderte Text jedes Ausführungsplans`],answer:0,feedback:`Refactoring erhält das Verhalten. Ein anderer Aufbau kann trotzdem einen anderen Plan erzeugen.`},{id:`window-running-total`,title:`Fensterfunktionen ohne Zusammenfassen`,minutes:13,body:`Eine Fensterfunktion berechnet einen Wert über mehrere zusammengehörige Zeilen, behält aber die einzelnen Ergebniszeilen bei. OVER beschreibt dieses Fenster. PARTITION BY trennt beispielsweise Konten voneinander, ORDER BY ordnet die Zeilen innerhalb einer Partition. Ein ausdrücklich gesetzter ROWS-Rahmen kann alle Zeilen vom Anfang bis zur aktuellen Zeile einschließen und damit eine laufende Summe bilden. Verwende bei Gleichständen einen eindeutigen Sortierschlüssel. Die Sortierung innerhalb von OVER ersetzt nicht das äußere ORDER BY für eine garantiert geordnete Gesamtausgabe.`,why:`Laufende Summen oder Rangnummern lassen sich berechnen, ohne die ursprünglichen Detailzeilen zu verlieren.`,code:`WITH bewegungen(id, konto, cent) AS (VALUES (1, 'A', 100), (2, 'A', -30), (3, 'B', 50))
SELECT id, konto, cent,
  SUM(cent) OVER (PARTITION BY konto ORDER BY id
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS saldo
FROM bewegungen ORDER BY id;`,codeNote:`Eigenständige Abfrage ohne vorhandene Tabelle, für SQLite ab Version 3.25. Die Kennungen bestimmen hier eine eindeutige Reihenfolge.`,task:`Verfolge die laufende Summe Zeile für Zeile und sage den Saldo jeder Zeile voraus. Prüfe dabei, welche Zeilen dieselbe Partition bilden, und nenne den Saldo einer vierten Bewegung für Konto A mit 20.`,starter:`WITH bewegungen(id, konto, cent) AS (VALUES (1, 'A', 100), (2, 'A', -30), (3, 'B', 50))
SELECT id, konto, cent,
  SUM(cent) OVER (PARTITION BY konto ORDER BY id
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS saldo
FROM bewegungen ORDER BY id;`,solution:`WITH bewegungen(id, konto, cent) AS (VALUES (1, 'A', 100), (2, 'A', -30), (3, 'B', 50))
SELECT id, konto, cent,
  SUM(cent) OVER (PARTITION BY konto ORDER BY id
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS saldo
FROM bewegungen ORDER BY id; -- Vorhersage: Salden 100, 70 und 50; eine vierte A-Zeile mit 20 ergäbe 90`,explanation:`PARTITION BY konto trennt A von B. Innerhalb von A addiert der Rahmen vom Anfang bis zur aktuellen Zeile: 100, dann 100 - 30 = 70; B hat nur eine Zeile und bleibt 50. Eine vierte Bewegung von 20 auf A ergäbe 90. Anders als bei GROUP BY bleiben alle Detailzeilen mit ihren Originalwerten erhalten. Die Sortierung in OVER ordnet nur das Fenster, das äußere ORDER BY bestimmt die Ausgabereihenfolge.`,question:`Was unterscheidet diese Fensterfunktion von GROUP BY?`,choices:[`Sie verändert die gespeicherten Zeilen.`,`Sie behält jede Detailzeile im Ergebnis.`,`Sie benötigt keine Datenwerte.`],answer:1,feedback:`Die Fensterfunktion ergänzt Detailzeilen um berechnete Werte, statt sie zu einer Gruppenzeile zusammenzufassen.`},{id:`project-library-report`,title:`Abschlussprojekt: Ausleihen auswerten`,minutes:20,body:`Du erstellst einen Bericht für eine kleine Bibliothek. Jede Person soll erscheinen, auch ohne Ausleihe. Gezählt werden nur offene Ausleihen, deren Rückgabedatum fehlt. Verbinde die Personen deshalb mit passenden offenen Ausleihen und zähle deren vorhandene Kennungen. Gruppiere nach Personenkennung und Name, damit gleiche Namen nicht zusammenfallen. Sortiere nach Anzahl absteigend und bei Gleichstand nach Kennung. Prüfe die Fälle mehrere offene Ausleihen, ausschließlich zurückgegebene Ausleihen und gar keine Ausleihe. So verbindest du fachliche Anforderungen mit überprüfbarem Ergebnissen.`,why:`Ein vollständiger Bericht verbindet Datenmodell, fehlende Werte, Verknüpfungen, Gruppierung und überprüfbare Ergebnisse.`,code:`PRAGMA foreign_keys = ON;
CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ausleihen (id INTEGER PRIMARY KEY, person_id INTEGER NOT NULL REFERENCES personen(id), rueckgabe TEXT);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin'), (3, 'Mira');
INSERT INTO ausleihen VALUES (10, 1, NULL), (11, 1, NULL), (12, 2, '2026-03-01');
SELECT p.id, p.name, COUNT(a.id) AS offene FROM personen AS p
LEFT JOIN ausleihen AS a ON a.person_id = p.id AND a.rueckgabe IS NULL
GROUP BY p.id, p.name ORDER BY offene DESC, p.id ASC;`,codeNote:`Jedes vollständige Snippet in einer frischen SQLite-Datenbank ausführen. Erwarteter Abschlussbericht: Ada 2, Lin 0, Mira 0.`,task:`Vergleiche Detailabfrage und Bericht an den drei Randfällen – mehrere offene Ausleihen, nur zurückgegebene Ausleihen, keine Ausleihe: Welche Zeilen und welchen Wert pro Person sagst du voraus? Erkläre, warum der Filter in ON und nicht in WHERE steht.`,starter:`PRAGMA foreign_keys = ON;
CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ausleihen (id INTEGER PRIMARY KEY, person_id INTEGER NOT NULL REFERENCES personen(id), rueckgabe TEXT);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin'), (3, 'Mira');
INSERT INTO ausleihen VALUES (10, 1, NULL), (11, 1, NULL), (12, 2, '2026-03-01');
SELECT p.id, p.name, a.id AS ausleihe FROM personen AS p
LEFT JOIN ausleihen AS a ON a.person_id = p.id ORDER BY p.id, a.id;
SELECT p.id, p.name, COUNT(a.id) AS offene FROM personen AS p
LEFT JOIN ausleihen AS a ON a.person_id = p.id AND a.rueckgabe IS NULL
GROUP BY p.id, p.name ORDER BY offene DESC, p.id ASC;`,solution:`PRAGMA foreign_keys = ON;
CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ausleihen (id INTEGER PRIMARY KEY, person_id INTEGER NOT NULL REFERENCES personen(id), rueckgabe TEXT);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin'), (3, 'Mira');
INSERT INTO ausleihen VALUES (10, 1, NULL), (11, 1, NULL), (12, 2, '2026-03-01');
SELECT p.id, p.name, a.id AS ausleihe FROM personen AS p
LEFT JOIN ausleihen AS a ON a.person_id = p.id ORDER BY p.id, a.id; -- Vorhersage: 4 Zeilen, Mira rechts mit NULL
SELECT p.id, p.name, COUNT(a.id) AS offene FROM personen AS p
LEFT JOIN ausleihen AS a ON a.person_id = p.id AND a.rueckgabe IS NULL
GROUP BY p.id, p.name ORDER BY offene DESC, p.id ASC; -- Vorhersage: Ada 2, Lin 0, Mira 0`,explanation:`Die Detailabfrage liefert vier Zeilen: Ada mit den beiden offenen Ausleihen 10 und 11, Lin mit der zurückgegebenen 12 und Mira mit NULL rechts. Der Bericht begrenzt die rechte Seite in ON auf offene Ausleihen, behält aber jede Person. COUNT(a.id) zählt echte Treffer, also Ada 2, Lin 0, Mira 0 – ein WHERE auf rueckgabe würde Lin ganz entfernen. GROUP BY p.id und p.name schützt vor gleichnamigen Personen, ORDER BY offene DESC, p.id ASC liefert die Reihenfolge.`,question:`Warum gehört rueckgabe IS NULL hier zur ON-Bedingung?`,choices:[`Damit zurückgegebene Ausleihen gelöscht werden`,`Damit COUNT(a.id) immer 0 liefert`,`Damit Personen ohne offene Ausleihe erhalten bleiben`],answer:2,feedback:`ON begrenzt die passenden rechten Zeilen. LEFT JOIN erhält trotzdem jede Person für den Bericht.`}]}]};function Le(e,t){return`${e}:v2:${t}`}function Re(e){for(let[t,n]of Object.entries(Ie))for(let[r,i]of n.entries())for(let[n,a]of i.lessons.entries())if(Le(t,a.id)===e)return{language:t,trackIndex:r,index:n,lesson:a}}var ze=`modulepreload`,Be=function(e,t){return new URL(e,t).href},Ve={},He={},Ue=function(e){return e.pathname.endsWith(`.css`)},We=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Ge=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Be(t,n);let r=s(t),i=Ue(r);return We(Ve,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?He[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:ze,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete He[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(He[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Ke=(0,_.lazy)(()=>Ge(()=>import(`./NotesEditor-Bn9Xs888.js`).then(e=>({default:e.NotesEditor})),__vite__mapDeps([0,1]),import.meta.url)),qe=(0,_.lazy)(()=>Ge(()=>import(`./PracticeLab-D60dbNK_.js`).then(e=>({default:e.PracticeLab})),__vite__mapDeps([2,1]),import.meta.url)),Je=[{name:`JavaScript`,mark:`JS`,color:`#e9bd42`,tagline:`Mit Variablen anfangen. Schritt für Schritt das Web verstehen.`},{name:`TypeScript`,mark:`TS`,color:`#528bd4`,tagline:`Werte verstehen, dann mit Typen verlässlich modellieren.`},{name:`Python`,mark:`Py`,color:`#5593a6`,tagline:`Von der ersten Variable zu verständlichen Programmen.`},{name:`Java`,mark:`☕`,color:`#d88350`,tagline:`Erst Werte und Entscheidungen, später Klassen und die JVM.`},{name:`Rust`,mark:`Rs`,color:`#bf7950`,tagline:`Klein anfangen. Ownership und sichere Systeme später erschließen.`},{name:`C#`,mark:`C#`,color:`#8a72bb`,tagline:`Von einfachen Ausgaben zu strukturierten .NET-Anwendungen.`},{name:`Go`,mark:`Go`,color:`#2096a6`,tagline:`Vom ersten Wert zu nebenläufigen, verlässlichen Diensten.`},{name:`SQL`,mark:`SQL`,color:`#4b927d`,tagline:`Mit einzelnen Werten beginnen, dann Tabellen und Abfragen verstehen.`}],Ye=[[`◫`,`Overview`,`Übersicht`],[`◎`,`Learning paths`,`Lernpfade`],[`⌘`,`Practice lab`,`Übungslabor`],[`▤`,`My notes`,`Meine Notizen`]];function Xe(){let[e]=(0,_.useState)(()=>{let e=y(`atelier-completed`,[],x),t=y(`atelier-notes`,{},ee),n=`JavaScript`,r=e.error||t.error;try{n=localStorage.getItem(`atelier-language`)||n}catch{r=!0}return{completed:e.value,notes:t.value,language:n,error:r}}),[t,n]=(0,_.useState)(e.language),[r,i]=(0,_.useState)(`Overview`),[a,o]=(0,_.useState)(0),[s,c]=(0,_.useState)(0),[l,u]=(0,_.useState)(!1),[d,f]=(0,_.useState)(``),[p,m]=(0,_.useState)(null),[h,g]=(0,_.useState)(e.completed),[v,te]=(0,_.useState)(e.notes),[ne,S]=(0,_.useState)(e.error),[re,C]=(0,_.useState)(!1),[ie,w]=(0,_.useState)(!1),[T,ae]=(0,_.useState)(``),E=(0,_.useRef)(null),oe=(0,_.useRef)(null),D=(0,_.useRef)(null),O=Je.find(e=>e.name===t)??Je[0],se=Ye.find(([,e])=>e===r)?.[2]??`Übersicht`,k=Ie[O.name],ce=k[a],A=ce.lessons[s],le=Le(O.name,A.id),j=e=>h.includes(Le(O.name,e)),M=e=>k[e].lessons.filter(e=>j(e.id)).length,N=k.reduce((e,t,n)=>e+M(n),0),ue=k.reduce((e,t)=>e+t.lessons.length,0),de=Math.round(N/ue*100),fe=Math.max(0,k.findIndex((e,t)=>M(t)<e.lessons.length)),pe=e=>Math.max(0,k[e].lessons.findIndex(e=>!j(e.id))),me=k[fe].lessons[pe(fe)],he=k.flatMap((e,t)=>e.lessons.map((n,r)=>({...n,trackIndex:t,index:r,path:e.title}))).filter(e=>`${e.title} ${e.path} ${e.body}`.toLocaleLowerCase(`de`).includes(d.trim().toLocaleLowerCase(`de`))),ge=Object.entries(v).filter(([,e])=>e.trim()),P=h.some(e=>!e.includes(`:v2:`));(0,_.useEffect)(()=>{w(!1),m(null),E.current?.querySelector(`.lesson-scroll`)?.scrollTo(0,0)},[le,l]),(0,_.useEffect)(()=>{let e=e=>{!l&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`&&(e.preventDefault(),oe.current?.focus())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[l]),(0,_.useEffect)(()=>{if(l)return E.current?.showModal(),()=>{E.current?.close(),D.current?.focus()}},[l]),(0,_.useEffect)(()=>{if(!T)return;let e=window.setTimeout(()=>ae(``),2400);return()=>window.clearTimeout(e)},[T]);function F(e,t){b(e,t)||S(!0)}function _e(e){n(e),o(0),c(0);try{localStorage.setItem(`atelier-language`,e)}catch{S(!0)}}function ve(e=fe,t=pe(e)){D.current=document.activeElement,o(e),c(t),f(``),u(!0)}function ye(){let e=h.includes(le)?h:[...h,le];g(e),F(`atelier-completed`,e),ae(`Lektion abgeschlossen`)}function be(e){let t={...v,[le]:e};te(t),F(`atelier-notes`,t)}function L(){s<ce.lessons.length-1?c(s+1):a<k.length-1?(o(a+1),c(0)):u(!1)}return(0,I.jsxs)(`div`,{className:`app-shell`,children:[(0,I.jsxs)(`aside`,{className:`sidebar`,children:[(0,I.jsxs)(`a`,{className:`brand`,href:`#`,onClick:()=>i(`Overview`),children:[(0,I.jsx)(`span`,{className:`brand-mark`,children:`</>`}),(0,I.jsxs)(`span`,{children:[`code`,(0,I.jsx)(`span`,{className:`brand-light`,children:`atelier`})]})]}),(0,I.jsx)(`div`,{className:`side-label`,children:`DEIN LERNBEREICH`}),(0,I.jsx)(`nav`,{className:`main-nav`,"aria-label":`Hauptnavigation`,children:Ye.map(([e,t,n])=>(0,I.jsxs)(`button`,{"aria-current":r===t?`page`:void 0,className:`nav-item ${r===t?`selected`:``}`,onClick:()=>i(t),children:[(0,I.jsx)(`span`,{className:`nav-icon`,"aria-hidden":`true`,children:e}),n]},t))}),(0,I.jsx)(`div`,{className:`side-label language-label`,children:`PROGRAMMIERSPRACHEN`}),(0,I.jsx)(`div`,{className:`language-list`,children:Je.map(e=>(0,I.jsxs)(`button`,{className:`language-row ${O.name===e.name?`active`:``}`,onClick:()=>_e(e.name),children:[(0,I.jsx)(`span`,{className:`language-mark`,style:{"--lang-color":e.color},children:e.mark}),e.name,O.name===e.name&&(0,I.jsx)(`span`,{className:`active-dot`})]},e.name))}),(0,I.jsx)(`div`,{className:`sidebar-bottom`,children:(0,I.jsx)(`div`,{className:`streak-card`,children:(0,I.jsxs)(`span`,{className:`streak-number`,children:[N,` / `,ue,` Lektionen in `,O.name]})})})]}),(0,I.jsxs)(`main`,{className:`main-content`,children:[(0,I.jsxs)(`header`,{className:`topbar`,children:[(0,I.jsxs)(`div`,{className:`breadcrumbs`,children:[(0,I.jsx)(`span`,{children:`Lernbereich`}),(0,I.jsx)(`span`,{children:`/`}),(0,I.jsx)(`strong`,{children:se})]}),(0,I.jsxs)(`div`,{className:`topbar-actions`,children:[(0,I.jsxs)(`label`,{className:`search-box`,children:[(0,I.jsx)(`span`,{children:`⌕`}),(0,I.jsx)(`input`,{ref:oe,"aria-label":`Lektionen suchen`,placeholder:`Lektionen suchen…`,value:d,onChange:e=>f(e.target.value)}),(0,I.jsx)(`kbd`,{children:`Strg K`})]}),(0,I.jsx)(`select`,{"aria-label":`Programmiersprache wählen`,value:O.name,onChange:e=>_e(e.target.value),children:Je.map(e=>(0,I.jsx)(`option`,{children:e.name},e.name))})]})]}),(0,I.jsxs)(`div`,{className:`page-wrap`,children:[ne&&(0,I.jsxs)(`p`,{className:`storage-warning`,role:`alert`,children:[`Gespeicherte Daten konnten nicht gelesen oder geschrieben werden. Änderungen gehen beim Neuladen möglicherweise verloren. `,(0,I.jsx)(`button`,{onClick:()=>{let e=b(`atelier-completed`,h)&&b(`atelier-notes`,v),t=!1;try{localStorage.setItem(`atelier-language`,O.name),t=!0}catch{}S(!e||!t)},children:`Erneut speichern`})]}),d.trim()&&(0,I.jsxs)(`section`,{className:`search-results`,"aria-label":`Suchergebnisse`,children:[(0,I.jsx)(`h2`,{children:`Lektionen`}),he.length?he.map(e=>(0,I.jsxs)(`button`,{onClick:()=>ve(e.trackIndex,e.index),children:[e.title,(0,I.jsx)(`small`,{children:e.path})]},e.id)):(0,I.jsx)(`p`,{children:`Keine passenden Lektionen`})]}),r===`Overview`&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{className:`welcome-row`,children:[(0,I.jsxs)(`div`,{children:[(0,I.jsx)(`p`,{className:`eyebrow`,children:`SCHRITT FÜR SCHRITT`}),(0,I.jsxs)(`h1`,{children:[`Klein anfangen.`,(0,I.jsx)(`br`,{}),(0,I.jsx)(`em`,{children:`Code verstehen.`})]})]}),(0,I.jsxs)(`div`,{className:`progress-ring`,"aria-label":`${de} Prozent Fortschritt für ${O.name}`,children:[(0,I.jsxs)(`svg`,{viewBox:`0 0 100 100`,children:[(0,I.jsx)(`circle`,{className:`ring-track`,cx:`50`,cy:`50`,r:`42`}),(0,I.jsx)(`circle`,{className:`ring-progress`,style:{strokeDashoffset:264*(1-de/100)},cx:`50`,cy:`50`,r:`42`})]}),(0,I.jsxs)(`span`,{children:[(0,I.jsxs)(`strong`,{children:[de,`%`]}),(0,I.jsx)(`small`,{children:O.name})]})]})]}),(0,I.jsxs)(`section`,{className:`language-banner`,children:[(0,I.jsxs)(`div`,{className:`banner-copy`,children:[(0,I.jsx)(`span`,{className:`section-kicker`,children:`DEIN LERNPFAD`}),(0,I.jsx)(`h2`,{children:O.name}),(0,I.jsx)(`p`,{children:O.tagline})]}),(0,I.jsx)(`div`,{className:`banner-controls`,children:(0,I.jsxs)(`button`,{className:`text-button`,onClick:()=>i(`Learning paths`),children:[ue,` Lektionen ansehen ↗`]})})]}),(0,I.jsx)(`div`,{className:`learning-sequence`,"aria-label":`Lernreihenfolge`,children:(O.name===`SQL`?[`Werte lesen`,`Spalten verstehen`,`Tabellen verbinden`,`Ergebnisse filtern`,`Abfragen prüfen`,`Änderungen bewerten`]:[`Werte erkennen`,`Abläufe verfolgen`,`Bedingungen lesen`,`Funktionen verstehen`,`Code verknüpfen`,`Änderungen prüfen`]).map((e,t)=>(0,I.jsxs)(`span`,{children:[(0,I.jsx)(`small`,{children:t+1}),e]},e))}),P&&(0,I.jsx)(`p`,{className:`curriculum-info`,children:`Der Lernpfad wurde neu aufgebaut. Alte Notizen bleiben unter „Meine Notizen“ erhalten; frühere Abschlüsse werden nicht auf neue Inhalte übertragen.`}),(0,I.jsxs)(`section`,{className:`continue-card`,children:[(0,I.jsx)(`div`,{className:`continue-label`,children:N===ue?`ALLES ABGESCHLOSSEN · WIEDERHOLEN`:`DEIN NÄCHSTER SCHRITT`}),(0,I.jsxs)(`div`,{className:`continue-main`,children:[(0,I.jsxs)(`div`,{className:`continue-number`,children:[String(pe(fe)+1).padStart(2,`0`),(0,I.jsxs)(`span`,{children:[`/ `,k[fe].lessons.length]})]}),(0,I.jsxs)(`div`,{className:`continue-text`,children:[(0,I.jsx)(`h3`,{children:me.title}),(0,I.jsxs)(`p`,{children:[k[fe].title,` · ca. `,me.minutes,` Min.`]})]}),(0,I.jsxs)(`button`,{className:`continue-button`,onClick:()=>ve(),children:[N?`Weiterlernen`:`Erste Lektion starten`,` →`]})]}),(0,I.jsx)(`div`,{className:`continue-progress`,children:(0,I.jsx)(`span`,{style:{width:`${de}%`}})})]}),(0,I.jsxs)(`section`,{className:`section-block`,children:[(0,I.jsxs)(`div`,{className:`section-heading`,children:[(0,I.jsx)(`h2`,{children:`Deine Lernabschnitte`}),(0,I.jsx)(`button`,{className:`view-link`,onClick:()=>i(`Learning paths`),children:`Alle Lektionen ↗`})]}),(0,I.jsx)(`div`,{className:`track-grid`,children:k.map((e,t)=>(0,I.jsxs)(`button`,{className:`track-card ${t===0?`track-featured`:``}`,onClick:()=>ve(t,pe(t)),children:[(0,I.jsxs)(`div`,{className:`track-card-top`,children:[(0,I.jsx)(`span`,{className:`track-symbol symbol-${t}`,children:e.icon}),(0,I.jsx)(`span`,{children:`↗`})]}),(0,I.jsx)(`span`,{className:`track-level`,children:e.level}),(0,I.jsx)(`h3`,{children:e.title}),(0,I.jsx)(`p`,{children:e.description}),(0,I.jsxs)(`div`,{className:`track-meta`,children:[M(t),` / `,e.lessons.length,` abgeschlossen`]}),(0,I.jsx)(`div`,{className:`track-progress`,children:(0,I.jsx)(`span`,{style:{width:`${M(t)/e.lessons.length*100}%`}})})]},e.id))})]}),(0,I.jsxs)(`section`,{className:`bottom-grid`,children:[(0,I.jsxs)(`div`,{className:`daily-card`,children:[(0,I.jsx)(`div`,{className:`daily-icon`,children:`◉`}),(0,I.jsxs)(`div`,{children:[(0,I.jsx)(`h3`,{children:`Ohne Vorkenntnisse starten`}),(0,I.jsx)(`p`,{children:`Lesen, nachvollziehen, selbst einschätzen.`})]}),(0,I.jsx)(`button`,{onClick:()=>ve(0,0),"aria-label":`Erste Lektion öffnen`,children:`→`})]}),(0,I.jsxs)(`div`,{className:`ai-card`,children:[(0,I.jsx)(`div`,{className:`ai-mark`,children:`⌁`}),(0,I.jsxs)(`div`,{children:[(0,I.jsx)(`h3`,{children:`KI-Änderungen nachvollziehen`}),(0,I.jsx)(`p`,{children:`Wirkung, Annahmen und Risiken erkennen.`})]}),(0,I.jsx)(`button`,{onClick:()=>ve(3,2),"aria-label":`KI-Code-Review-Lektion öffnen`,children:`↗`})]})]})]}),r===`Learning paths`&&(0,I.jsxs)(`section`,{className:`alternate-page`,children:[(0,I.jsxs)(`p`,{className:`eyebrow`,children:[O.name.toUpperCase(),` · `,ue,` LEKTIONEN`]}),(0,I.jsx)(`h1`,{children:`Dein Lernpfad`}),(0,I.jsx)(`p`,{className:`alternate-lead`,children:`Beginne oben und arbeite in deinem Tempo. Du kannst jede Lektion auch direkt öffnen.`}),(0,I.jsx)(`div`,{className:`path-list`,children:k.map((e,t)=>(0,I.jsxs)(`article`,{className:`path-row`,children:[(0,I.jsx)(`div`,{className:`track-symbol symbol-${t}`,children:e.icon}),(0,I.jsxs)(`div`,{className:`path-detail`,children:[(0,I.jsx)(`span`,{className:`track-level`,children:e.level}),(0,I.jsx)(`h2`,{children:e.title}),(0,I.jsx)(`p`,{children:e.description}),(0,I.jsx)(`ol`,{className:`lesson-list`,children:e.lessons.map((e,n)=>(0,I.jsx)(`li`,{children:(0,I.jsxs)(`button`,{onClick:()=>ve(t,n),children:[(0,I.jsx)(`span`,{className:`lesson-list-number`,children:j(e.id)?`✓`:String(n+1).padStart(2,`0`)}),(0,I.jsx)(`span`,{children:e.title}),(0,I.jsxs)(`small`,{children:[e.minutes,` Min.`]})]})},e.id))})]}),(0,I.jsxs)(`div`,{className:`path-side`,children:[(0,I.jsxs)(`span`,{children:[M(t),` / `,e.lessons.length]}),(0,I.jsx)(`button`,{className:`outline-button`,onClick:()=>ve(t,pe(t)),children:`Weiter →`})]})]},e.id))})]}),r===`Practice lab`&&(0,I.jsx)(_.Suspense,{fallback:(0,I.jsx)(`p`,{role:`status`,children:`Editor wird geladen…`}),children:(0,I.jsx)(qe,{language:O.name},O.name)}),r===`My notes`&&(0,I.jsxs)(`section`,{className:`alternate-page`,children:[(0,I.jsx)(`h1`,{children:`Meine Notizen`}),ge.length?ge.map(([e,t])=>{let n=Re(e);return(0,I.jsxs)(`article`,{className:`note-card`,children:[(0,I.jsx)(`h2`,{children:n?`${n.language} · ${n.lesson.title}`:`${e.split(`:`)[0]} · Notiz aus dem bisherigen Lernpfad`}),(0,I.jsx)(`p`,{children:t}),n&&(0,I.jsx)(`button`,{className:`outline-button`,onClick:()=>{_e(n.language),ve(n.trackIndex,n.index)},children:`Notiz bearbeiten`})]},e)}):(0,I.jsxs)(`div`,{className:`notes-empty`,children:[(0,I.jsx)(`h2`,{children:`Noch keine Notizen`}),(0,I.jsx)(`button`,{className:`outline-button`,onClick:()=>ve(),children:`Lektion öffnen →`})]})]}),(0,I.jsxs)(`footer`,{className:`page-footer`,children:[(0,I.jsx)(`span`,{children:`CODE ATELIER · CODE VERSTEHEN`}),(0,I.jsx)(`button`,{"aria-expanded":re,onClick:()=>C(!re),children:`So lernst du mit dem Lernpfad`})]}),re&&(0,I.jsx)(`p`,{className:`curriculum-info`,children:`Lies die Erklärung, verfolge das Beispiel, beantworte die Verständnisfrage und bearbeite die Übung. Sieh dir anschließend einen möglichen Denkweg an. Der Editor folgt deiner Sprachauswahl. Code wird nicht ausgeführt oder automatisch bewertet. „Als abgeschlossen markieren“ hält deine eigene Einschätzung fest. Für berufliche Sicherheit brauchst du zusätzlich eigene Projekte und Tests.`})]})]}),l&&(0,I.jsxs)(`dialog`,{ref:E,className:`lesson-modal`,"aria-labelledby":`lesson-title`,onCancel:()=>u(!1),onKeyDown:e=>{if(e.key!==`Tab`)return;let t=Array.from(e.currentTarget.querySelectorAll(`button:not(:disabled), textarea, input, select, summary, a[href], [tabindex="0"]`)),n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r?.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n?.focus())},children:[(0,I.jsxs)(`header`,{className:`lesson-top`,children:[(0,I.jsxs)(`span`,{className:`lesson-breadcrumb`,children:[`LERNPFAD `,String(a+1).padStart(2,`0`),` / LEKTION `,s+1,` VON `,ce.lessons.length]}),(0,I.jsx)(`button`,{className:`close-button`,onClick:()=>u(!1),"aria-label":`Lektion schließen`,children:`×`})]}),(0,I.jsxs)(`div`,{className:`lesson-scroll`,children:[ne&&(0,I.jsx)(`p`,{className:`storage-warning`,role:`alert`,children:`Speichern fehlgeschlagen. Kopiere deine Antwort vor dem Schließen dieser Seite.`}),(0,I.jsxs)(`div`,{className:`lesson-meta`,children:[(0,I.jsx)(`span`,{className:`lesson-tag`,children:ce.level}),(0,I.jsxs)(`span`,{children:[O.name,` · ca. `,A.minutes,` Min.`]})]}),(0,I.jsx)(`h2`,{id:`lesson-title`,children:A.title}),A.body.split(`

`).map((e,t)=>(0,I.jsx)(`p`,{className:`lesson-intro`,children:e},t)),(0,I.jsx)(`div`,{className:`insight-box`,children:(0,I.jsxs)(`div`,{children:[(0,I.jsx)(`strong`,{children:`Warum das wichtig ist`}),(0,I.jsx)(`p`,{children:A.why})]})}),(0,I.jsxs)(`div`,{className:`code-example`,children:[(0,I.jsxs)(`div`,{className:`code-head`,children:[(0,I.jsx)(`span`,{children:`Beispiel Schritt für Schritt lesen`}),(0,I.jsx)(`span`,{children:O.name})]}),(0,I.jsx)(xe,{code:A.code,language:O.name})]}),A.codeNote&&(0,I.jsx)(`p`,{className:`code-context`,children:A.codeNote}),a===0&&s===0&&(0,I.jsx)(Ae,{language:O.name,code:A.code},O.name),a===0&&(0,I.jsx)(Ee,{language:O.name,lesson:A},le),(0,I.jsxs)(`section`,{className:`exercise-block`,children:[(0,I.jsx)(`div`,{className:`exercise-label`,children:`VERSTÄNDNISFRAGE`}),(0,I.jsx)(`h3`,{children:A.question}),(0,I.jsx)(`div`,{className:`answer-list`,children:A.choices.map((e,t)=>(0,I.jsx)(`button`,{"aria-pressed":p===t,className:`answer-option ${p===t?t===A.answer?`correct`:`incorrect`:``}`,onClick:()=>m(t),children:e},e))}),p!==null&&(0,I.jsxs)(`p`,{role:`status`,className:`quiz-feedback`,children:[p===A.answer?`Richtig. `:`Noch nicht ganz. `,A.feedback]})]}),(0,I.jsxs)(`div`,{className:`challenge-box`,children:[(0,I.jsx)(`span`,{className:`challenge-label`,children:`CODE VERSTEHEN`}),(0,I.jsx)(`p`,{children:A.task})]}),(0,I.jsx)(_.Suspense,{fallback:(0,I.jsx)(`p`,{role:`status`,children:`Editor wird geladen…`}),children:(0,I.jsx)(Ke,{value:v[le]??A.starter,language:O.name,onChange:be},le)}),(0,I.jsx)(`p`,{className:`note-hint`,children:`Lies den Code zuerst. Verfolge Werte und Auswirkungen oder notiere deine Erklärung. Kleine Änderungen zum Prüfen sind optional. Code wird hier nicht ausgeführt oder bewertet.`}),(0,I.jsx)(`button`,{className:`outline-button`,"aria-expanded":ie,onClick:()=>w(!ie),children:ie?`Erklärung ausblenden`:`Beispielerklärung ansehen`}),ie&&(0,I.jsxs)(`section`,{className:`reference-answer`,children:[(0,I.jsx)(`h3`,{children:`Ein möglicher Denkweg`}),(0,I.jsx)(xe,{code:A.solution,language:O.name}),(0,I.jsx)(`p`,{children:A.explanation})]})]}),(0,I.jsxs)(`footer`,{className:`lesson-footer`,children:[(0,I.jsx)(`button`,{disabled:s===0&&a===0,className:`lesson-prev`,onClick:()=>{s>0?c(s-1):(o(a-1),c(k[a-1].lessons.length-1))},children:`← Zurück`}),(0,I.jsxs)(`div`,{className:`lesson-actions`,children:[(0,I.jsx)(`button`,{className:`primary-button`,disabled:j(A.id),onClick:ye,children:j(A.id)?`Abgeschlossen ✓`:`Als abgeschlossen markieren`}),(0,I.jsx)(`button`,{className:`next-lesson`,onClick:L,children:a===k.length-1&&s===ce.lessons.length-1?`Lernpfad beenden`:`Nächste Lektion →`})]})]})]}),T&&(0,I.jsx)(`div`,{className:`toast`,role:`status`,children:T})]})}(0,v.createRoot)(document.getElementById(`root`)).render((0,I.jsx)(_.StrictMode,{children:(0,I.jsx)(Xe,{})}));export{u as a,b as i,ee as n,c as o,y as r,ye as t};