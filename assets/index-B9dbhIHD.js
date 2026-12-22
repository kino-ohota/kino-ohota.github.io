const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-CsPotGo8.js","assets/zipFiles-BzCnSlv5.js"])))=>i.map(i=>d[i]);
import{t as e}from"./zipFiles-BzCnSlv5.js";var t=Object.create,n=Object.defineProperty,r=Object.getOwnPropertyDescriptor,i=Object.getOwnPropertyNames,a=Object.getPrototypeOf,o=Object.prototype.hasOwnProperty,s=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),c=(e,t,a,s)=>{if(t&&typeof t==`object`||typeof t==`function`)for(var c=i(t),l=0,u=c.length,d;l<u;l++)d=c[l],!o.call(e,d)&&d!==a&&n(e,d,{get:(e=>t[e]).bind(null,d),enumerable:!(s=r(t,d))||s.enumerable});return e},l=(e,r,i)=>(i=e==null?{}:t(a(e)),c(r||!e||!e.__esModule?n(i,`default`,{value:e,enumerable:!0}):i,e));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=s((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function D(e,t){return E(e.type,t,e.props)}function O(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function k(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ee=/\/+/g;function A(e,t){return typeof e==`object`&&e&&e.key!=null?k(``+e.key):t.toString(36)}function te(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function j(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,j(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+A(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(ee,`$&/`)+`/`),j(o,r,i,``,function(e){return e})):o!=null&&(O(o)&&(o=D(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ee,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+A(a,u),c+=j(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+A(a,u++),c+=j(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return j(te(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ne(e,t,n){if(e==null)return e;var r=[],i=0;return j(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function M(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var N=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},P={map:ne,forEach:function(e,t,n){ne(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ne(e,function(){t++}),t},toArray:function(e){return ne(e,function(e){return e})||[]},only:function(e){if(!O(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=P,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=O,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:M}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=w.T,n={};w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,N)}catch(e){N(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}},e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.2.5`})),d=s(((e,t)=>{t.exports=u()})),f=s((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&A(x,t.startTime-e)}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&A(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,ee=k.port2;k.port1.onmessage=D,O=function(){ee.postMessage(null)}}else O=function(){_(D,0)};function A(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,A(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=s(((e,t)=>{t.exports=f()})),m=s((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.5`})),h=s(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=s((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function u(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}var m=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),S=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),w=Symbol.for(`react.forward_ref`),T=Symbol.for(`react.suspense`),E=Symbol.for(`react.suspense_list`),D=Symbol.for(`react.memo`),O=Symbol.for(`react.lazy`),k=Symbol.for(`react.activity`),ee=Symbol.for(`react.memo_cache_sentinel`),A=Symbol.iterator;function te(e){return typeof e!=`object`||!e?null:(e=A&&e[A]||e[`@@iterator`],typeof e==`function`?e:null)}var j=Symbol.for(`react.client.reference`);function ne(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===j?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case T:return`Suspense`;case E:return`SuspenseList`;case k:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case C:return e.displayName||`Context`;case S:return(e._context.displayName||`Context`)+`.Consumer`;case w:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case D:return t=e.displayName||null,t===null?ne(e.type)||`Memo`:t;case O:t=e._payload,e=e._init;try{return ne(e(t))}catch{}}return null}var M=Array.isArray,N=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},ie=[],ae=-1;function F(e){return{current:e}}function I(e){0>ae||(e.current=ie[ae],ie[ae]=null,ae--)}function L(e,t){ae++,ie[ae]=e.current,e.current=t}var R=F(null),z=F(null),oe=F(null),se=F(null);function ce(e,t){switch(L(oe,t),L(z,e),L(R,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}I(R),L(R,e)}function le(){I(R),I(z),I(oe)}function ue(e){e.memoizedState!==null&&L(se,e);var t=R.current,n=Hd(t,e.type);t!==n&&(L(z,e),L(R,n))}function de(e){z.current===e&&(I(R),I(z)),se.current===e&&(I(se),Qf._currentValue=re)}var B,fe;function pe(e){if(B===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);B=t&&t[1]||``,fe=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+B+e+fe}var me=!1;function he(e,t){if(!e||me)return``;me=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,`props`,{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,`name`,{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{me=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?pe(n):``}function ge(e,t){switch(e.tag){case 26:case 27:case 5:return pe(e.type);case 16:return pe(`Lazy`);case 13:return e.child!==t&&t!==null?pe(`Suspense Fallback`):pe(`Suspense`);case 19:return pe(`SuspenseList`);case 0:case 15:return he(e.type,!1);case 11:return he(e.type.render,!1);case 1:return he(e.type,!0);case 31:return pe(`Activity`);default:return``}}function _e(e){try{var t=``,n=null;do t+=ge(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var ve=Object.prototype.hasOwnProperty,ye=t.unstable_scheduleCallback,be=t.unstable_cancelCallback,xe=t.unstable_shouldYield,Se=t.unstable_requestPaint,Ce=t.unstable_now,we=t.unstable_getCurrentPriorityLevel,Te=t.unstable_ImmediatePriority,Ee=t.unstable_UserBlockingPriority,De=t.unstable_NormalPriority,Oe=t.unstable_LowPriority,ke=t.unstable_IdlePriority,Ae=t.log,je=t.unstable_setDisableYieldValue,Me=null,Ne=null;function Pe(e){if(typeof Ae==`function`&&je(e),Ne&&typeof Ne.setStrictMode==`function`)try{Ne.setStrictMode(Me,e)}catch{}}var Fe=Math.clz32?Math.clz32:Re,Ie=Math.log,Le=Math.LN2;function Re(e){return e>>>=0,e===0?32:31-(Ie(e)/Le|0)|0}var ze=256,Be=262144,Ve=4194304;function He(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ue(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=He(n))):i=He(o):i=He(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=He(n))):i=He(o)):i=He(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function We(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Ge(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ke(){var e=Ve;return Ve<<=1,!(Ve&62914560)&&(Ve=4194304),e}function qe(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Je(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ye(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Fe(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Xe(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Xe(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Fe(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function Ze(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Fe(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Qe(e,t){var n=t&-t;return n=n&42?1:$e(n),(n&(e.suspendedLanes|t))===0?n:0}function $e(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function et(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function tt(){var e=P.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function nt(e,t){var n=P.p;try{return P.p=e,t()}finally{P.p=n}}var rt=Math.random().toString(36).slice(2),it=`__reactFiber$`+rt,at=`__reactProps$`+rt,ot=`__reactContainer$`+rt,st=`__reactEvents$`+rt,ct=`__reactListeners$`+rt,lt=`__reactHandles$`+rt,ut=`__reactResources$`+rt,dt=`__reactMarker$`+rt;function ft(e){delete e[it],delete e[at],delete e[st],delete e[ct],delete e[lt]}function pt(e){var t=e[it];if(t)return t;for(var n=e.parentNode;n;){if(t=n[ot]||n[it]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[it])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function mt(e){if(e=e[it]||e[ot]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ht(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function gt(e){var t=e[ut];return t||=e[ut]={hoistableStyles:new Map,hoistableScripts:new Map},t}function _t(e){e[dt]=!0}var vt=new Set,yt={};function bt(e,t){xt(e,t),xt(e+`Capture`,t)}function xt(e,t){for(yt[e]=t,e=0;e<t.length;e++)vt.add(t[e])}var St=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Ct={},wt={};function Tt(e){return ve.call(wt,e)?!0:ve.call(Ct,e)?!1:St.test(e)?wt[e]=!0:(Ct[e]=!0,!1)}function Et(e,t,n){if(Tt(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function Dt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Ot(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function kt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function At(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function jt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Mt(e){if(!e._valueTracker){var t=At(e)?`checked`:`value`;e._valueTracker=jt(e,t,``+e[t])}}function Nt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=At(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function Pt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Ft=/[\n"\\]/g;function It(e){return e.replace(Ft,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Lt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+kt(t)):e.value!==``+kt(t)&&(e.value=``+kt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):zt(e,o,kt(n)):zt(e,o,kt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+kt(s):e.removeAttribute(`name`)}function Rt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Mt(e);return}n=n==null?``:``+kt(n),t=t==null?n:``+kt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Mt(e)}function zt(e,t,n){t===`number`&&Pt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Bt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+kt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Vt(e,t,n){if(t!=null&&(t=``+kt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+kt(n)}function Ht(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(M(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=kt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Mt(e)}function Ut(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Wt=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Gt(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Wt.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Kt(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&Gt(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&Gt(e,o,t[o])}function qt(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Jt=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Yt=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Xt(e){return Yt.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Zt(){}var Qt=null;function $t(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var en=null,tn=null;function nn(e){var t=mt(e);if(t&&(e=t.stateNode)){var n=e[at]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Lt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+It(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[at]||null;if(!a)throw Error(i(90));Lt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Nt(r)}break a;case`textarea`:Vt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Bt(e,!!n.multiple,t,!1)}}}var rn=!1;function an(e,t,n){if(rn)return e(t,n);rn=!0;try{return e(t)}finally{if(rn=!1,(en!==null||tn!==null)&&(yu(),en&&(t=en,e=tn,tn=en=null,nn(t),e)))for(t=0;t<e.length;t++)nn(e[t])}}function on(e,t){var n=e.stateNode;if(n===null)return null;var r=n[at]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var sn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),cn=!1;if(sn)try{var ln={};Object.defineProperty(ln,`passive`,{get:function(){cn=!0}}),window.addEventListener(`test`,ln,ln),window.removeEventListener(`test`,ln,ln)}catch{cn=!1}var un=null,dn=null,fn=null;function pn(){if(fn)return fn;var e,t=dn,n=t.length,r,i=`value`in un?un.value:un.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return fn=i.slice(e,1<r?1-r:void 0)}function mn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function hn(){return!0}function gn(){return!1}function _n(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?hn:gn,this.isPropagationStopped=gn,this}return m(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=hn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=hn)},persist:function(){},isPersistent:hn}),t}var vn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yn=_n(vn),bn=m({},vn,{view:0,detail:0}),xn=_n(bn),Sn,Cn,wn,Tn=m({},bn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:In,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==wn&&(wn&&e.type===`mousemove`?(Sn=e.screenX-wn.screenX,Cn=e.screenY-wn.screenY):Cn=Sn=0,wn=e),Sn)},movementY:function(e){return`movementY`in e?e.movementY:Cn}}),En=_n(Tn),Dn=_n(m({},Tn,{dataTransfer:0})),On=_n(m({},bn,{relatedTarget:0})),kn=_n(m({},vn,{animationName:0,elapsedTime:0,pseudoElement:0})),An=_n(m({},vn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),jn=_n(m({},vn,{data:0})),Mn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Nn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Pn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Fn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Pn[e])?!!t[e]:!1}function In(){return Fn}var Ln=_n(m({},bn,{key:function(e){if(e.key){var t=Mn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=mn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Nn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:In,charCode:function(e){return e.type===`keypress`?mn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?mn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Rn=_n(m({},Tn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),zn=_n(m({},bn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:In})),Bn=_n(m({},vn,{propertyName:0,elapsedTime:0,pseudoElement:0})),Vn=_n(m({},Tn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Hn=_n(m({},vn,{newState:0,oldState:0})),Un=[9,13,27,32],Wn=sn&&`CompositionEvent`in window,Gn=null;sn&&`documentMode`in document&&(Gn=document.documentMode);var Kn=sn&&`TextEvent`in window&&!Gn,qn=sn&&(!Wn||Gn&&8<Gn&&11>=Gn),Jn=` `,Yn=!1;function Xn(e,t){switch(e){case`keyup`:return Un.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Zn(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Qn=!1;function $n(e,t){switch(e){case`compositionend`:return Zn(t);case`keypress`:return t.which===32?(Yn=!0,Jn):null;case`textInput`:return e=t.data,e===Jn&&Yn?null:e;default:return null}}function er(e,t){if(Qn)return e===`compositionend`||!Wn&&Xn(e,t)?(e=pn(),fn=dn=un=null,Qn=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return qn&&t.locale!==`ko`?null:t.data;default:return null}}var tr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!tr[e.type]:t===`textarea`}function rr(e,t,n,r){en?tn?tn.push(r):tn=[r]:en=r,t=Td(t,`onChange`),0<t.length&&(n=new yn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var ir=null,ar=null;function or(e){vd(e,0)}function sr(e){if(Nt(ht(e)))return e}function cr(e,t){if(e===`change`)return t}var lr=!1;if(sn){var ur;if(sn){var dr=`oninput`in document;if(!dr){var V=document.createElement(`div`);V.setAttribute(`oninput`,`return;`),dr=typeof V.oninput==`function`}ur=dr}else ur=!1;lr=ur&&(!document.documentMode||9<document.documentMode)}function fr(){ir&&(ir.detachEvent(`onpropertychange`,pr),ar=ir=null)}function pr(e){if(e.propertyName===`value`&&sr(ar)){var t=[];rr(t,ar,e,$t(e)),an(or,t)}}function mr(e,t,n){e===`focusin`?(fr(),ir=t,ar=n,ir.attachEvent(`onpropertychange`,pr)):e===`focusout`&&fr()}function hr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return sr(ar)}function gr(e,t){if(e===`click`)return sr(t)}function _r(e,t){if(e===`input`||e===`change`)return sr(t)}function vr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var yr=typeof Object.is==`function`?Object.is:vr;function br(e,t){if(yr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!ve.call(t,i)||!yr(e[i],t[i]))return!1}return!0}function xr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Sr(e,t){var n=xr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=xr(n)}}function Cr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Cr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function wr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Pt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Pt(e.document)}return t}function H(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Tr=sn&&`documentMode`in document&&11>=document.documentMode,Er=null,Dr=null,Or=null,kr=!1;function Ar(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;kr||Er==null||Er!==Pt(r)||(r=Er,`selectionStart`in r&&H(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Or&&br(Or,r)||(Or=r,r=Td(Dr,`onSelect`),0<r.length&&(t=new yn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Er)))}function jr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Mr={animationend:jr(`Animation`,`AnimationEnd`),animationiteration:jr(`Animation`,`AnimationIteration`),animationstart:jr(`Animation`,`AnimationStart`),transitionrun:jr(`Transition`,`TransitionRun`),transitionstart:jr(`Transition`,`TransitionStart`),transitioncancel:jr(`Transition`,`TransitionCancel`),transitionend:jr(`Transition`,`TransitionEnd`)},Nr={},Pr={};sn&&(Pr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Mr.animationend.animation,delete Mr.animationiteration.animation,delete Mr.animationstart.animation),`TransitionEvent`in window||delete Mr.transitionend.transition);function Fr(e){if(Nr[e])return Nr[e];if(!Mr[e])return e;var t=Mr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Pr)return Nr[e]=t[n];return e}var Ir=Fr(`animationend`),Lr=Fr(`animationiteration`),Rr=Fr(`animationstart`),zr=Fr(`transitionrun`),Br=Fr(`transitionstart`),Vr=Fr(`transitioncancel`),Hr=Fr(`transitionend`),Ur=new Map,Wr=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Wr.push(`scrollEnd`);function Gr(e,t){Ur.set(e,t),bt(t,[e])}var Kr=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},qr=[],Jr=0,Yr=0;function Xr(){for(var e=Jr,t=Yr=Jr=0;t<e;){var n=qr[t];qr[t++]=null;var r=qr[t];qr[t++]=null;var i=qr[t];qr[t++]=null;var a=qr[t];if(qr[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ei(n,i,a)}}function Zr(e,t,n,r){qr[Jr++]=e,qr[Jr++]=t,qr[Jr++]=n,qr[Jr++]=r,Yr|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Qr(e,t,n,r){return Zr(e,t,n,r),ti(e)}function $r(e,t){return Zr(e,null,null,t),ti(e)}function ei(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Fe(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ti(e){if(50<uu)throw uu=0,du=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ni={};function ri(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(e,t,n,r){return new ri(e,t,n,r)}function ai(e){return e=e.prototype,!(!e||!e.isReactComponent)}function oi(e,t){var n=e.alternate;return n===null?(n=ii(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function si(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ci(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)ai(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,R.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case k:return e=ii(31,n,t,a),e.elementType=k,e.lanes=o,e;case y:return li(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=ii(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case T:return e=ii(13,n,t,a),e.elementType=T,e.lanes=o,e;case E:return e=ii(19,n,t,a),e.elementType=E,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case C:s=10;break a;case S:s=9;break a;case w:s=11;break a;case D:s=14;break a;case O:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=ii(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function li(e,t,n,r){return e=ii(7,e,r,t),e.lanes=n,e}function ui(e,t,n){return e=ii(6,e,null,t),e.lanes=n,e}function di(e){var t=ii(18,null,null,0);return t.stateNode=e,t}function fi(e,t,n){return t=ii(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var pi=new WeakMap;function mi(e,t){if(typeof e==`object`&&e){var n=pi.get(e);return n===void 0?(t={value:e,source:t,stack:_e(t)},pi.set(e,t),t):n}return{value:e,source:t,stack:_e(t)}}var hi=[],gi=0,_i=null,vi=0,yi=[],bi=0,xi=null,Si=1,Ci=``;function wi(e,t){hi[gi++]=vi,hi[gi++]=_i,_i=e,vi=t}function Ti(e,t,n){yi[bi++]=Si,yi[bi++]=Ci,yi[bi++]=xi,xi=e;var r=Si;e=Ci;var i=32-Fe(r)-1;r&=~(1<<i),n+=1;var a=32-Fe(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Si=1<<32-Fe(t)+i|n<<i|r,Ci=a+e}else Si=1<<a|n<<i|r,Ci=e}function Ei(e){e.return!==null&&(wi(e,1),Ti(e,1,0))}function Di(e){for(;e===_i;)_i=hi[--gi],hi[gi]=null,vi=hi[--gi],hi[gi]=null;for(;e===xi;)xi=yi[--bi],yi[bi]=null,Ci=yi[--bi],yi[bi]=null,Si=yi[--bi],yi[bi]=null}function Oi(e,t){yi[bi++]=Si,yi[bi++]=Ci,yi[bi++]=xi,Si=t.id,Ci=t.overflow,xi=e}var ki=null,Ai=null,U=!1,ji=null,Mi=!1,Ni=Error(i(519));function Pi(e){throw Bi(mi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Ni}function Fi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[it]=e,t[at]=r,n){case`dialog`:$(`cancel`,t),$(`close`,t);break;case`iframe`:case`object`:case`embed`:$(`load`,t);break;case`video`:case`audio`:for(n=0;n<gd.length;n++)$(gd[n],t);break;case`source`:$(`error`,t);break;case`img`:case`image`:case`link`:$(`error`,t),$(`load`,t);break;case`details`:$(`toggle`,t);break;case`input`:$(`invalid`,t),Rt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:$(`invalid`,t);break;case`textarea`:$(`invalid`,t),Ht(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||jd(t.textContent,n)?(r.popover!=null&&($(`beforetoggle`,t),$(`toggle`,t)),r.onScroll!=null&&$(`scroll`,t),r.onScrollEnd!=null&&$(`scrollend`,t),r.onClick!=null&&(t.onclick=Zt),t=!0):t=!1,t||Pi(e,!0)}function Ii(e){for(ki=e.return;ki;)switch(ki.tag){case 5:case 31:case 13:Mi=!1;return;case 27:case 3:Mi=!0;return;default:ki=ki.return}}function Li(e){if(e!==ki)return!1;if(!U)return Ii(e),U=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&Ai&&Pi(e),Ii(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));Ai=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));Ai=uf(e)}else t===27?(t=Ai,Zd(e.type)?(e=lf,lf=null,Ai=e):Ai=t):Ai=ki?cf(e.stateNode.nextSibling):null;return!0}function Ri(){Ai=ki=null,U=!1}function zi(){var e=ji;return e!==null&&(Xl===null?Xl=e:Xl.push.apply(Xl,e),ji=null),e}function Bi(e){ji===null?ji=[e]:ji.push(e)}var Vi=F(null),Hi=null,Ui=null;function Wi(e,t,n){L(Vi,t._currentValue),t._currentValue=n}function Gi(e){e._currentValue=Vi.current,I(Vi)}function Ki(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function qi(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Ki(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Ki(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Ji(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;yr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===se.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&qi(t,e,n,r),t.flags|=262144}function Yi(e){for(e=e.firstContext;e!==null;){if(!yr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Xi(e){Hi=e,Ui=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Zi(e){return $i(Hi,e)}function Qi(e,t){return Hi===null&&Xi(e),$i(e,t)}function $i(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ui===null){if(e===null)throw Error(i(308));Ui=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ui=Ui.next=t;return n}var ea=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ta=t.unstable_scheduleCallback,na=t.unstable_NormalPriority,ra={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ia(){return{controller:new ea,data:new Map,refCount:0}}function aa(e){e.refCount--,e.refCount===0&&ta(na,function(){e.controller.abort()})}var oa=null,sa=0,ca=0,la=null;function ua(e,t){if(oa===null){var n=oa=[];sa=0,ca=ud(),la={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return sa++,t.then(da,da),t}function da(){if(--sa===0&&oa!==null){la!==null&&(la.status=`fulfilled`);var e=oa;oa=null,ca=0,la=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function fa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var pa=N.S;N.S=function(e,t){$l=Ce(),typeof t==`object`&&t&&typeof t.then==`function`&&ua(e,t),pa!==null&&pa(e,t)};var ma=F(null);function ha(){var e=ma.current;return e===null?Ll.pooledCache:e}function ga(e,t){t===null?L(ma,ma.current):L(ma,t.pool)}function _a(){var e=ha();return e===null?null:{parent:ra._currentValue,pool:e}}var va=Error(i(460)),ya=Error(i(474)),ba=Error(i(542)),xa={then:function(){}};function Sa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ca(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Zt,Zt),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Da(e),e;default:if(typeof t.status==`string`)t.then(Zt,Zt);else{if(e=Ll,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Da(e),e}throw Ta=t,va}}function wa(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Ta=e,va):e}}var Ta=null;function Ea(){if(Ta===null)throw Error(i(459));var e=Ta;return Ta=null,e}function Da(e){if(e===va||e===ba)throw Error(i(483))}var Oa=null,ka=0;function Aa(e){var t=ka;return ka+=1,Oa===null&&(Oa=[]),Ca(Oa,e,t)}function ja(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Ma(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Na(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=oi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=ui(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===O&&wa(i)===t.type)?(t=a(t,n.props),ja(t,n),t.return=e,t):(t=ci(n.type,n.key,n.props,null,e.mode,r),ja(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=fi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=li(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=ui(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=ci(t.type,t.key,t.props,null,e.mode,n),ja(n,t),n.return=e,n;case v:return t=fi(t,e.mode,n),t.return=e,t;case O:return t=wa(t),f(e,t,n)}if(M(t)||te(t))return t=li(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Aa(t),n);if(t.$$typeof===C)return f(e,Qi(e,t),n);Ma(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case O:return n=wa(n),p(e,t,n,r)}if(M(n)||te(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Aa(n),r);if(n.$$typeof===C)return p(e,t,Qi(e,n),r);Ma(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case O:return r=wa(r),m(e,t,n,r,i)}if(M(r)||te(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Aa(r),i);if(r.$$typeof===C)return m(e,t,n,Qi(t,r),i);Ma(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),U&&wi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return U&&wi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),U&&wi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),U&&wi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return U&&wi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),U&&wi(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===O&&wa(l)===r.type){n(e,r.sibling),c=a(r,o.props),ja(c,o),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}o.type===y?(c=li(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=ci(o.type,o.key,o.props,null,e.mode,c),ja(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=fi(o,e.mode,c),c.return=e,e=c}return s(e);case O:return o=wa(o),b(e,r,o,c)}if(M(o))return h(e,r,o,c);if(te(o)){if(l=te(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,Aa(o),c);if(o.$$typeof===C)return b(e,r,Qi(e,o),c);Ma(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=ui(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{ka=0;var i=b(e,t,n,r);return Oa=null,i}catch(t){if(t===va||t===ba)throw t;var a=ii(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Pa=Na(!0),Fa=Na(!1),Ia=!1;function La(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ra(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function za(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ba(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,J&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ti(e),ei(e,null,n),t}return Zr(e,r,t,n),ti(e)}function Va(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ze(e,n)}}function Ha(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ua=!1;function Wa(){if(Ua){var e=la;if(e!==null)throw e}}function Ga(e,t,n,r){Ua=!1;var i=e.updateQueue;Ia=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(X&f)===f:(r&f)===f){f!==0&&f===ca&&(Ua=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var h=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(h=g.payload,typeof h==`function`){d=h.call(_,d,f);break a}d=h;break a;case 3:h.flags=h.flags&-65537|128;case 0:if(h=g.payload,f=typeof h==`function`?h.call(_,d,f):h,f==null)break a;d=m({},d,f);break a;case 2:Ia=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Wl|=o,e.lanes=o,e.memoizedState=d}}function Ka(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function qa(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ka(n[e],t)}var Ja=F(null),Ya=F(0);function Xa(e,t){e=Hl,L(Ya,e),L(Ja,t),Hl=e|t.baseLanes}function Za(){L(Ya,Hl),L(Ja,Ja.current)}function Qa(){Hl=Ya.current,I(Ja),I(Ya)}var $a=F(null),eo=null;function to(e){var t=e.alternate;L(oo,oo.current&1),L($a,e),eo===null&&(t===null||Ja.current!==null||t.memoizedState!==null)&&(eo=e)}function no(e){L(oo,oo.current),L($a,e),eo===null&&(eo=e)}function ro(e){e.tag===22?(L(oo,oo.current),L($a,e),eo===null&&(eo=e)):io(e)}function io(){L(oo,oo.current),L($a,$a.current)}function ao(e){I($a),eo===e&&(eo=null),I(oo)}var oo=F(0);function so(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var co=0,W=null,lo=null,uo=null,G=!1,fo=!1,po=!1,mo=0,ho=0,go=null,_o=0;function vo(){throw Error(i(321))}function yo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!yr(e[n],t[n]))return!1;return!0}function bo(e,t,n,r,i,a){return co=a,W=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,N.H=e===null||e.memoizedState===null?Fs:Is,po=!1,a=n(r,i),po=!1,fo&&(a=So(t,n,r,i)),xo(e),a}function xo(e){N.H=Ps;var t=lo!==null&&lo.next!==null;if(co=0,uo=lo=W=null,G=!1,ho=0,go=null,t)throw Error(i(300));e===null||$s||(e=e.dependencies,e!==null&&Yi(e)&&($s=!0))}function So(e,t,n,r){W=e;var a=0;do{if(fo&&(go=null),ho=0,fo=!1,25<=a)throw Error(i(301));if(a+=1,uo=lo=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}N.H=Ls,o=t(n,r)}while(fo);return o}function Co(){var e=N.H,t=e.useState()[0];return t=typeof t.then==`function`?K(t):t,e=e.useState()[0],(lo===null?null:lo.memoizedState)!==e&&(W.flags|=1024),t}function wo(){var e=mo!==0;return mo=0,e}function To(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Eo(e){if(G){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}G=!1}co=0,uo=lo=W=null,fo=!1,ho=mo=0,go=null}function Do(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return uo===null?W.memoizedState=uo=e:uo=uo.next=e,uo}function Oo(){if(lo===null){var e=W.alternate;e=e===null?null:e.memoizedState}else e=lo.next;var t=uo===null?W.memoizedState:uo.next;if(t!==null)uo=t,lo=e;else{if(e===null)throw W.alternate===null?Error(i(467)):Error(i(310));lo=e,e={memoizedState:lo.memoizedState,baseState:lo.baseState,baseQueue:lo.baseQueue,queue:lo.queue,next:null},uo===null?W.memoizedState=uo=e:uo=uo.next=e}return uo}function ko(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function K(e){var t=ho;return ho+=1,go===null&&(go=[]),e=Ca(go,e,t),t=W,(uo===null?t.memoizedState:uo.next)===null&&(t=t.alternate,N.H=t===null||t.memoizedState===null?Fs:Is),e}function Ao(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return K(e);if(e.$$typeof===C)return Zi(e)}throw Error(i(438,String(e)))}function jo(e){var t=null,n=W.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=W.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ko(),W.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ee;return t.index++,n}function Mo(e,t){return typeof t==`function`?t(e):t}function No(e){return Po(Oo(),lo,e)}function Po(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(co&f)===f:(X&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ca&&(d=!0);else if((co&p)===p){u=u.next,p===ca&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,W.lanes|=p,Wl|=p;f=u.action,po&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,W.lanes|=f,Wl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!yr(o,e.memoizedState)&&($s=!0,d&&(n=la,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Fo(e){var t=Oo(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);yr(o,t.memoizedState)||($s=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Io(e,t,n){var r=W,a=Oo(),o=U;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!yr((lo||a).memoizedState,n);if(s&&(a.memoizedState=n,$s=!0),a=a.queue,os(q.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||uo!==null&&uo.memoizedState.tag&1){if(r.flags|=2048,ts(9,{destroy:void 0},Ro.bind(null,r,a,n,t),null),Ll===null)throw Error(i(349));o||co&127||Lo(r,t,n)}return n}function Lo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=W.updateQueue,t===null?(t=ko(),W.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ro(e,t,n,r){t.value=n,t.getSnapshot=r,zo(t)&&Bo(e)}function q(e,t,n){return n(function(){zo(t)&&Bo(e)})}function zo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!yr(e,n)}catch{return!0}}function Bo(e){var t=$r(e,2);t!==null&&mu(t,e,2)}function Vo(e){var t=Do();if(typeof e==`function`){var n=e;if(e=n(),po){Pe(!0);try{n()}finally{Pe(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mo,lastRenderedState:e},t}function Ho(e,t,n,r){return e.baseState=n,Po(e,lo,typeof r==`function`?r:Mo)}function Uo(e,t,n,r,a){if(js(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};N.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Wo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Wo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=N.T,o={};N.T=o;try{var s=n(i,r),c=N.S;c!==null&&c(o,s),Go(e,t,s)}catch(n){qo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),N.T=a}}else try{a=n(i,r),Go(e,t,a)}catch(n){qo(e,t,n)}}function Go(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ko(e,t,n)},function(n){return qo(e,t,n)}):Ko(e,t,n)}function Ko(e,t,n){t.status=`fulfilled`,t.value=n,Jo(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Wo(e,n)))}function qo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Jo(t),t=t.next;while(t!==r)}e.action=null}function Jo(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Yo(e,t){return t}function Xo(e,t){if(U){var n=Ll.formState;if(n!==null){a:{var r=W;if(U){if(Ai){b:{for(var i=Ai,a=Mi;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){Ai=cf(i.nextSibling),r=i.data===`F!`;break a}}Pi(r)}r=!1}r&&(t=n[0])}}return n=Do(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yo,lastRenderedState:t},n.queue=r,n=Os.bind(null,W,r),r.dispatch=n,r=Vo(!1),a=As.bind(null,W,!1,r.queue),r=Do(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Uo.bind(null,W,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Zo(e){return Qo(Oo(),lo,e)}function Qo(e,t,n){if(t=Po(e,t,Yo)[0],e=No(Mo)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=K(t)}catch(e){throw e===va?ba:e}else r=t;t=Oo();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(W.flags|=2048,ts(9,{destroy:void 0},$o.bind(null,i,n),null)),[r,a,e]}function $o(e,t){e.action=t}function es(e){var t=Oo(),n=lo;if(n!==null)return Qo(t,n,e);Oo(),t=t.memoizedState,n=Oo();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function ts(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=W.updateQueue,t===null&&(t=ko(),W.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ns(){return Oo().memoizedState}function rs(e,t,n,r){var i=Do();W.flags|=e,i.memoizedState=ts(1|t,{destroy:void 0},n,r===void 0?null:r)}function is(e,t,n,r){var i=Oo();r=r===void 0?null:r;var a=i.memoizedState.inst;lo!==null&&r!==null&&yo(r,lo.memoizedState.deps)?i.memoizedState=ts(t,a,n,r):(W.flags|=e,i.memoizedState=ts(1|t,a,n,r))}function as(e,t){rs(8390656,8,e,t)}function os(e,t){is(2048,8,e,t)}function ss(e){W.flags|=4;var t=W.updateQueue;if(t===null)t=ko(),W.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function cs(e){var t=Oo().memoizedState;return ss({ref:t,nextImpl:e}),function(){if(J&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function ls(e,t){return is(4,2,e,t)}function us(e,t){return is(4,4,e,t)}function ds(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function fs(e,t,n){n=n==null?null:n.concat([e]),is(4,4,ds.bind(null,t,e),n)}function ps(){}function ms(e,t){var n=Oo();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&yo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function hs(e,t){var n=Oo();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&yo(t,r[1]))return r[0];if(r=e(),po){Pe(!0);try{e()}finally{Pe(!1)}}return n.memoizedState=[r,t],r}function gs(e,t,n){return n===void 0||co&1073741824&&!(X&261930)?e.memoizedState=t:(e.memoizedState=n,e=pu(),W.lanes|=e,Wl|=e,n)}function _s(e,t,n,r){return yr(n,t)?n:Ja.current===null?!(co&42)||co&1073741824&&!(X&261930)?($s=!0,e.memoizedState=n):(e=pu(),W.lanes|=e,Wl|=e,t):(e=gs(e,n,r),yr(e,t)||($s=!0),e)}function vs(e,t,n,r,i){var a=P.p;P.p=a!==0&&8>a?a:8;var o=N.T,s={};N.T=s,As(e,!1,t,n);try{var c=i(),l=N.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?ks(e,t,fa(c,r),fu(e)):ks(e,t,r,fu(e))}catch(n){ks(e,t,{then:function(){},status:`rejected`,reason:n},fu())}finally{P.p=a,o!==null&&s.types!==null&&(o.types=s.types),N.T=o}}function ys(){}function bs(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=xs(e).queue;vs(e,a,t,re,n===null?ys:function(){return Ss(e),n(r)})}function xs(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mo,lastRenderedState:re},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mo,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ss(e){var t=xs(e);t.next===null&&(t=e.alternate.memoizedState),ks(e,t.next.queue,{},fu())}function Cs(){return Zi(Qf)}function ws(){return Oo().memoizedState}function Ts(){return Oo().memoizedState}function Es(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=fu();e=za(n);var r=Ba(t,e,n);r!==null&&(mu(r,t,n),Va(r,t,n)),t={cache:ia()},e.payload=t;return}t=t.return}}function Ds(e,t,n){var r=fu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},js(e)?Ms(t,n):(n=Qr(e,t,n,r),n!==null&&(mu(n,e,r),Ns(n,t,r)))}function Os(e,t,n){ks(e,t,n,fu())}function ks(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(js(e))Ms(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,yr(s,o))return Zr(e,t,i,0),Ll===null&&Xr(),!1}catch{}if(n=Qr(e,t,i,r),n!==null)return mu(n,e,r),Ns(n,t,r),!0}return!1}function As(e,t,n,r){if(r={lane:2,revertLane:ud(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},js(e)){if(t)throw Error(i(479))}else t=Qr(e,n,r,2),t!==null&&mu(t,e,2)}function js(e){var t=e.alternate;return e===W||t!==null&&t===W}function Ms(e,t){fo=G=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ns(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ze(e,n)}}var Ps={readContext:Zi,use:Ao,useCallback:vo,useContext:vo,useEffect:vo,useImperativeHandle:vo,useLayoutEffect:vo,useInsertionEffect:vo,useMemo:vo,useReducer:vo,useRef:vo,useState:vo,useDebugValue:vo,useDeferredValue:vo,useTransition:vo,useSyncExternalStore:vo,useId:vo,useHostTransitionStatus:vo,useFormState:vo,useActionState:vo,useOptimistic:vo,useMemoCache:vo,useCacheRefresh:vo};Ps.useEffectEvent=vo;var Fs={readContext:Zi,use:Ao,useCallback:function(e,t){return Do().memoizedState=[e,t===void 0?null:t],e},useContext:Zi,useEffect:as,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),rs(4194308,4,ds.bind(null,t,e),n)},useLayoutEffect:function(e,t){return rs(4194308,4,e,t)},useInsertionEffect:function(e,t){rs(4,2,e,t)},useMemo:function(e,t){var n=Do();t=t===void 0?null:t;var r=e();if(po){Pe(!0);try{e()}finally{Pe(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Do();if(n!==void 0){var i=n(t);if(po){Pe(!0);try{n(t)}finally{Pe(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ds.bind(null,W,e),[r.memoizedState,e]},useRef:function(e){var t=Do();return e={current:e},t.memoizedState=e},useState:function(e){e=Vo(e);var t=e.queue,n=Os.bind(null,W,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:ps,useDeferredValue:function(e,t){return gs(Do(),e,t)},useTransition:function(){var e=Vo(!1);return e=vs.bind(null,W,e.queue,!0,!1),Do().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=W,a=Do();if(U){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),Ll===null)throw Error(i(349));X&127||Lo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,as(q.bind(null,r,o,e),[e]),r.flags|=2048,ts(9,{destroy:void 0},Ro.bind(null,r,o,n,t),null),n},useId:function(){var e=Do(),t=Ll.identifierPrefix;if(U){var n=Ci,r=Si;n=(r&~(1<<32-Fe(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=mo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=_o++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Cs,useFormState:Xo,useActionState:Xo,useOptimistic:function(e){var t=Do();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=As.bind(null,W,!0,n),n.dispatch=t,[e,t]},useMemoCache:jo,useCacheRefresh:function(){return Do().memoizedState=Es.bind(null,W)},useEffectEvent:function(e){var t=Do(),n={impl:e};return t.memoizedState=n,function(){if(J&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Is={readContext:Zi,use:Ao,useCallback:ms,useContext:Zi,useEffect:os,useImperativeHandle:fs,useInsertionEffect:ls,useLayoutEffect:us,useMemo:hs,useReducer:No,useRef:ns,useState:function(){return No(Mo)},useDebugValue:ps,useDeferredValue:function(e,t){return _s(Oo(),lo.memoizedState,e,t)},useTransition:function(){var e=No(Mo)[0],t=Oo().memoizedState;return[typeof e==`boolean`?e:K(e),t]},useSyncExternalStore:Io,useId:ws,useHostTransitionStatus:Cs,useFormState:Zo,useActionState:Zo,useOptimistic:function(e,t){return Ho(Oo(),lo,e,t)},useMemoCache:jo,useCacheRefresh:Ts};Is.useEffectEvent=cs;var Ls={readContext:Zi,use:Ao,useCallback:ms,useContext:Zi,useEffect:os,useImperativeHandle:fs,useInsertionEffect:ls,useLayoutEffect:us,useMemo:hs,useReducer:Fo,useRef:ns,useState:function(){return Fo(Mo)},useDebugValue:ps,useDeferredValue:function(e,t){var n=Oo();return lo===null?gs(n,e,t):_s(n,lo.memoizedState,e,t)},useTransition:function(){var e=Fo(Mo)[0],t=Oo().memoizedState;return[typeof e==`boolean`?e:K(e),t]},useSyncExternalStore:Io,useId:ws,useHostTransitionStatus:Cs,useFormState:es,useActionState:es,useOptimistic:function(e,t){var n=Oo();return lo===null?(n.baseState=e,[e,n.queue.dispatch]):Ho(n,lo,e,t)},useMemoCache:jo,useCacheRefresh:Ts};Ls.useEffectEvent=cs;function Rs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:m({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var zs={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=fu(),i=za(r);i.payload=t,n!=null&&(i.callback=n),t=Ba(e,i,r),t!==null&&(mu(t,e,r),Va(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=fu(),i=za(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ba(e,i,r),t!==null&&(mu(t,e,r),Va(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=fu(),r=za(n);r.tag=2,t!=null&&(r.callback=t),t=Ba(e,r,n),t!==null&&(mu(t,e,n),Va(t,e,n))}};function Bs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!br(n,r)||!br(i,a):!0}function Vs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&zs.enqueueReplaceState(t,t.state,null)}function Hs(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=m({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Us(e){Kr(e)}function Ws(e){console.error(e)}function Gs(e){Kr(e)}function Ks(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function qs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Js(e,t,n){return n=za(n),n.tag=3,n.payload={element:null},n.callback=function(){Ks(e,t)},n}function Ys(e){return e=za(e),e.tag=3,e}function Xs(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){qs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){qs(t,n,r),typeof i!=`function`&&(nu===null?nu=new Set([this]):nu.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Zs(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Ji(t,n,a,!0),n=$a.current,n!==null){switch(n.tag){case 31:case 13:return eo===null?Eu():n.alternate===null&&Ul===0&&(Ul=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===xa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Wu(e,r,a)),!1;case 22:return n.flags|=65536,r===xa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Wu(e,r,a)),!1}throw Error(i(435,n.tag))}return Wu(e,r,a),Eu(),!1}if(U)return t=$a.current,t===null?(r!==Ni&&(t=Error(i(423),{cause:r}),Bi(mi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=mi(r,n),a=Js(e.stateNode,r,a),Ha(e,a),Ul!==4&&(Ul=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Ni&&(e=Error(i(422),{cause:r}),Bi(mi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=mi(o,n),Yl===null?Yl=[o]:Yl.push(o),Ul!==4&&(Ul=2),t===null)return!0;r=mi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Js(n.stateNode,r,e),Ha(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(nu===null||!nu.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Ys(a),Xs(a,e,n,r),Ha(n,a),!1}n=n.return}while(n!==null);return!1}var Qs=Error(i(461)),$s=!1;function ec(e,t,n,r){t.child=e===null?Fa(t,null,n,r):Pa(t,e.child,n,r)}function tc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Xi(t),r=bo(e,t,n,o,a,i),s=wo(),e!==null&&!$s?(To(e,t,i),Tc(e,t,i)):(U&&s&&Ei(t),t.flags|=1,ec(e,t,r,i),t.child)}function nc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!ai(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,rc(e,t,a,r,i)):(e=ci(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Ec(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?br:n,n(o,r)&&e.ref===t.ref)return Tc(e,t,i)}return t.flags|=1,e=oi(a,r),e.ref=t.ref,e.return=t,t.child=e}function rc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(br(a,r)&&e.ref===t.ref)if($s=!1,t.pendingProps=r=a,Ec(e,i))e.flags&131072&&($s=!0);else return t.lanes=e.lanes,Tc(e,t,i)}return dc(e,t,n,r,i)}function ic(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return oc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ga(t,a===null?null:a.cachePool),a===null?Za():Xa(t,a),ro(t);else return r=t.lanes=536870912,oc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&ga(t,null),Za(),io(t)):(ga(t,a.cachePool),Xa(t,a),io(t),t.memoizedState=null);return ec(e,t,i,n),t.child}function ac(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function oc(e,t,n,r,i){var a=ha();return a=a===null?null:{parent:ra._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&ga(t,null),Za(),ro(t),e!==null&&Ji(e,t,r,!0),t.childLanes=i,null}function sc(e,t){return t=bc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function cc(e,t,n){return Pa(t,e.child,null,n),e=sc(t,t.pendingProps),e.flags|=2,ao(t),t.memoizedState=null,e}function lc(e,t,n){var r=t.pendingProps,a=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(U){if(r.mode===`hidden`)return e=sc(t,r),t.lanes=536870912,ac(null,e);if(no(t),(e=Ai)?(e=rf(e,Mi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:xi===null?null:{id:Si,overflow:Ci},retryLane:536870912,hydrationErrors:null},n=di(e),n.return=t,t.child=n,ki=t,Ai=null)):e=null,e===null)throw Pi(t);return t.lanes=536870912,null}return sc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(no(t),a)if(t.flags&256)t.flags&=-257,t=cc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558));else if($s||Ji(e,t,n,!1),a=(n&e.childLanes)!==0,$s||a){if(r=Ll,r!==null&&(s=Qe(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,$r(e,s),mu(r,e,s),Qs;Eu(),t=cc(e,t,n)}else e=o.treeContext,Ai=cf(s.nextSibling),ki=t,U=!0,ji=null,Mi=!1,e!==null&&Oi(t,e),t=sc(t,r),t.flags|=4096;return t}return e=oi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function uc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function dc(e,t,n,r,i){return Xi(t),n=bo(e,t,n,r,void 0,i),r=wo(),e!==null&&!$s?(To(e,t,i),Tc(e,t,i)):(U&&r&&Ei(t),t.flags|=1,ec(e,t,n,i),t.child)}function fc(e,t,n,r,i,a){return Xi(t),t.updateQueue=null,n=So(t,r,n,i),xo(e),r=wo(),e!==null&&!$s?(To(e,t,a),Tc(e,t,a)):(U&&r&&Ei(t),t.flags|=1,ec(e,t,n,a),t.child)}function pc(e,t,n,r,i){if(Xi(t),t.stateNode===null){var a=ni,o=n.contextType;typeof o==`object`&&o&&(a=Zi(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=zs,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},La(t),o=n.contextType,a.context=typeof o==`object`&&o?Zi(o):ni,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Rs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&zs.enqueueReplaceState(a,a.state,null),Ga(t,r,a,i),Wa(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Hs(n,s);a.props=c;var l=a.context,u=n.contextType;o=ni,typeof u==`object`&&u&&(o=Zi(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Vs(t,a,r,o),Ia=!1;var f=t.memoizedState;a.state=f,Ga(t,r,a,i),Wa(),l=t.memoizedState,s||f!==l||Ia?(typeof d==`function`&&(Rs(t,n,d,r),l=t.memoizedState),(c=Ia||Bs(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Ra(e,t),o=t.memoizedProps,u=Hs(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ni,typeof l==`object`&&l&&(c=Zi(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Vs(t,a,r,c),Ia=!1,f=t.memoizedState,a.state=f,Ga(t,r,a,i),Wa();var p=t.memoizedState;o!==d||f!==p||Ia||e!==null&&e.dependencies!==null&&Yi(e.dependencies)?(typeof s==`function`&&(Rs(t,n,s,r),p=t.memoizedState),(u=Ia||Bs(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Yi(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,uc(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Pa(t,e.child,null,i),t.child=Pa(t,null,n,i)):ec(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Tc(e,t,i),e}function mc(e,t,n,r){return Ri(),t.flags|=256,ec(e,t,n,r),t.child}var hc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function gc(e){return{baseLanes:e,cachePool:_a()}}function _c(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ql),e}function vc(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(oo.current&2)!=0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!=0,t.flags&=-33,e===null){if(U){if(a?to(t):io(t),(e=Ai)?(e=rf(e,Mi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:xi===null?null:{id:Si,overflow:Ci},retryLane:536870912,hydrationErrors:null},n=di(e),n.return=t,t.child=n,ki=t,Ai=null)):e=null,e===null)throw Pi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(io(t),a=t.mode,c=bc({mode:`hidden`,children:c},a),r=li(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=gc(n),r.childLanes=_c(e,s,n),t.memoizedState=hc,ac(null,r)):(to(t),yc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(to(t),t.flags&=-257,t=xc(e,t,n)):t.memoizedState===null?(io(t),c=r.fallback,a=t.mode,r=bc({mode:`visible`,children:r.children},a),c=li(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Pa(t,e.child,null,n),r=t.child,r.memoizedState=gc(n),r.childLanes=_c(e,s,n),t.memoizedState=hc,t=ac(null,r)):(io(t),t.child=e.child,t.flags|=128,t=null);else if(to(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Bi({value:r,source:null,stack:null}),t=xc(e,t,n)}else if($s||Ji(e,t,n,!1),s=(n&e.childLanes)!==0,$s||s){if(s=Ll,s!==null&&(r=Qe(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,$r(e,r),mu(s,e,r),Qs;af(c)||Eu(),t=xc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,Ai=cf(c.nextSibling),ki=t,U=!0,ji=null,Mi=!1,e!==null&&Oi(t,e),t=yc(t,r.children),t.flags|=4096);return t}return a?(io(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=oi(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=li(c,a,n,null),c.flags|=2):c=oi(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,ac(null,r),r=t.child,c=e.child.memoizedState,c===null?c=gc(n):(a=c.cachePool,a===null?a=_a():(l=ra._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=_c(e,s,n),t.memoizedState=hc,ac(e.child,r)):(to(t),n=e.child,e=n.sibling,n=oi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function yc(e,t){return t=bc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function bc(e,t){return e=ii(22,e,null,t),e.lanes=0,e}function xc(e,t,n){return Pa(t,e.child,null,n),e=yc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Sc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ki(e.return,t,n)}function Cc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function wc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=oo.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,L(oo,o),ec(e,t,r,n),r=U?vi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Sc(e,n,t);else if(e.tag===19)Sc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&so(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Cc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&so(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Cc(t,!0,n,null,a,r);break;case`together`:Cc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Tc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Wl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ji(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=oi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=oi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ec(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&Yi(e))):!0}function Dc(e,t,n){switch(t.tag){case 3:ce(t,t.stateNode.containerInfo),Wi(t,ra,e.memoizedState.cache),Ri();break;case 27:case 5:ue(t);break;case 4:ce(t,t.stateNode.containerInfo);break;case 10:Wi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,no(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(to(t),e=Tc(e,t,n),e===null?null:e.sibling):vc(e,t,n):(to(t),t.flags|=128,null);to(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=(Ji(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return wc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),L(oo,oo.current),r)break;return null;case 22:return t.lanes=0,ic(e,t,n,t.pendingProps);case 24:Wi(t,ra,e.memoizedState.cache)}return Tc(e,t,n)}function Oc(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)$s=!0;else{if(!Ec(e,n)&&!(t.flags&128))return $s=!1,Dc(e,t,n);$s=!!(e.flags&131072)}else $s=!1,U&&t.flags&1048576&&Ti(t,vi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=wa(t.elementType),t.type=e,typeof e==`function`)ai(e)?(r=Hs(e,r),t.tag=1,t=pc(null,t,e,r,n)):(t.tag=0,t=dc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===w){t.tag=11,t=tc(null,t,e,r,n);break a}else if(a===D){t.tag=14,t=nc(null,t,e,r,n);break a}}throw t=ne(e)||e,Error(i(306,t,``))}}return t;case 0:return dc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Hs(r,t.pendingProps),pc(e,t,r,a,n);case 3:a:{if(ce(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Ra(e,t),Ga(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Wi(t,ra,r),r!==o.cache&&qi(t,[ra],n,!0),Wa(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=mc(e,t,r,n);break a}else if(r!==a){a=mi(Error(i(424)),t),Bi(a),t=mc(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(Ai=cf(e.firstChild),ki=t,U=!0,ji=null,Mi=!0,n=Fa(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ri(),r===a){t=Tc(e,t,n);break a}ec(e,t,r,n)}t=t.child}return t;case 26:return uc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:U||(n=t.type,e=t.pendingProps,r=Bd(oe.current).createElement(n),r[it]=t,r[at]=e,Pd(r,n,e),_t(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ue(t),e===null&&U&&(r=t.stateNode=ff(t.type,t.pendingProps,oe.current),ki=t,Mi=!0,a=Ai,Zd(t.type)?(lf=a,Ai=cf(r.firstChild)):Ai=a),ec(e,t,t.pendingProps.children,n),uc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&U&&((a=r=Ai)&&(r=tf(r,t.type,t.pendingProps,Mi),r===null?a=!1:(t.stateNode=r,ki=t,Ai=cf(r.firstChild),Mi=!1,a=!0)),a||Pi(t)),ue(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=bo(e,t,Co,null,null,n),Qf._currentValue=a),uc(e,t),ec(e,t,r,n),t.child;case 6:return e===null&&U&&((e=n=Ai)&&(n=nf(n,t.pendingProps,Mi),n===null?e=!1:(t.stateNode=n,ki=t,Ai=null,e=!0)),e||Pi(t)),null;case 13:return vc(e,t,n);case 4:return ce(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Pa(t,null,r,n):ec(e,t,r,n),t.child;case 11:return tc(e,t,t.type,t.pendingProps,n);case 7:return ec(e,t,t.pendingProps,n),t.child;case 8:return ec(e,t,t.pendingProps.children,n),t.child;case 12:return ec(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Wi(t,t.type,r.value),ec(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,Xi(t),a=Zi(a),r=r(a),t.flags|=1,ec(e,t,r,n),t.child;case 14:return nc(e,t,t.type,t.pendingProps,n);case 15:return rc(e,t,t.type,t.pendingProps,n);case 19:return wc(e,t,n);case 31:return lc(e,t,n);case 22:return ic(e,t,n,t.pendingProps);case 24:return Xi(t),r=Zi(ra),e===null?(a=ha(),a===null&&(a=Ll,o=ia(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},La(t),Wi(t,ra,a)):((e.lanes&n)!==0&&(Ra(e,t),Ga(t,null,null,n),Wa()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Wi(t,ra,r),r!==a.cache&&qi(t,[ra],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Wi(t,ra,r))),ec(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function kc(e){e.flags|=4}function Ac(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Cu())e.flags|=8192;else throw Ta=xa,ya}else e.flags&=-16777217}function jc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(Cu())e.flags|=8192;else throw Ta=xa,ya}function Mc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:Ke(),e.lanes|=t,Jl|=t)}function Nc(e,t){if(!U)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Pc(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Fc(e,t,n){var r=t.pendingProps;switch(Di(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pc(t),null;case 1:return Pc(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Gi(ra),le(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Li(t)?kc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,zi())),Pc(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(kc(t),o===null?(Pc(t),Ac(t,a,null,r,n)):(Pc(t),jc(t,o))):o?o===e.memoizedState?(Pc(t),t.flags&=-16777217):(kc(t),Pc(t),jc(t,o)):(e=e.memoizedProps,e!==r&&kc(t),Pc(t),Ac(t,a,e,r,n)),null;case 27:if(de(t),n=oe.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&kc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return Pc(t),null}e=R.current,Li(t)?Fi(t,e):(e=ff(a,r,n),t.stateNode=e,kc(t))}return Pc(t),null;case 5:if(de(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&kc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return Pc(t),null}if(o=R.current,Li(t))Fi(t,o);else{var s=Bd(oe.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[it]=t,o[at]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&kc(t)}}return Pc(t),Ac(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&kc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=oe.current,Li(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=ki,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[it]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||jd(e.nodeValue,n)),e||Pi(t,!0)}else e=Bd(e).createTextNode(r),e[it]=t,t.stateNode=e}return Pc(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Li(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[it]=t}else Ri(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Pc(t),e=!1}else n=zi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ao(t),t):(ao(t),null);if(t.flags&128)throw Error(i(558))}return Pc(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Li(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[it]=t}else Ri(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Pc(t),a=!1}else a=zi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(ao(t),t):(ao(t),null)}return ao(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Mc(t,t.updateQueue),Pc(t),null);case 4:return le(),e===null&&xd(t.stateNode.containerInfo),Pc(t),null;case 10:return Gi(t.type),Pc(t),null;case 19:if(I(oo),r=t.memoizedState,r===null)return Pc(t),null;if(a=(t.flags&128)!=0,o=r.rendering,o===null)if(a)Nc(r,!1);else{if(Ul!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=so(e),o!==null){for(t.flags|=128,Nc(r,!1),e=o.updateQueue,t.updateQueue=e,Mc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)si(n,e),n=n.sibling;return L(oo,oo.current&1|2),U&&wi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ce()>eu&&(t.flags|=128,a=!0,Nc(r,!1),t.lanes=4194304)}else{if(!a)if(e=so(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Mc(t,e),Nc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!U)return Pc(t),null}else 2*Ce()-r.renderingStartTime>eu&&n!==536870912&&(t.flags|=128,a=!0,Nc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(Pc(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ce(),e.sibling=null,n=oo.current,L(oo,a?n&1|2:n&1),U&&wi(t,r.treeForkCount),e);case 22:case 23:return ao(t),Qa(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(Pc(t),t.subtreeFlags&6&&(t.flags|=8192)):Pc(t),n=t.updateQueue,n!==null&&Mc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&I(ma),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Gi(ra),Pc(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Ic(e,t){switch(Di(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Gi(ra),le(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return de(t),null;case 31:if(t.memoizedState!==null){if(ao(t),t.alternate===null)throw Error(i(340));Ri()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ao(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Ri()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return I(oo),null;case 4:return le(),null;case 10:return Gi(t.type),null;case 22:case 23:return ao(t),Qa(),e!==null&&I(ma),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Gi(ra),null;case 25:return null;default:return null}}function Lc(e,t){switch(Di(t),t.tag){case 3:Gi(ra),le();break;case 26:case 27:case 5:de(t);break;case 4:le();break;case 31:t.memoizedState!==null&&ao(t);break;case 13:ao(t);break;case 19:I(oo);break;case 10:Gi(t.type);break;case 22:case 23:ao(t),Qa(),e!==null&&I(ma);break;case 24:Gi(ra)}}function Rc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Q(t,t.return,e)}}function zc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Q(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Q(t,t.return,e)}}function Bc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{qa(t,n)}catch(t){Q(e,e.return,t)}}}function Vc(e,t,n){n.props=Hs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Q(e,t,n)}}function Hc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Q(e,t,n)}}function Uc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){Q(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Q(e,t,n)}else n.current=null}function Wc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Q(e,e.return,t)}}function Gc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[at]=t}catch(t){Q(e,e.return,t)}}function Kc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function qc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Kc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Jc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Zt));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Jc(e,t,n),e=e.sibling;e!==null;)Jc(e,t,n),e=e.sibling}function Yc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Yc(e,t,n),e=e.sibling;e!==null;)Yc(e,t,n),e=e.sibling}function Xc(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[it]=e,t[at]=n}catch(t){Q(e,e.return,t)}}var Zc=!1,Qc=!1,$c=!1,el=typeof WeakSet==`function`?WeakSet:Set,tl=null;function nl(e,t){if(e=e.containerInfo,Rd=sp,e=wr(e),H(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,tl=t;tl!==null;)if(t=tl,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,tl=e;else for(;tl!==null;){switch(t=tl,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Hs(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Q(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,tl=e;break}tl=t.return}}function rl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:vl(e,n),r&4&&Rc(5,n);break;case 1:if(vl(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Q(n,n.return,e)}else{var i=Hs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Q(n,n.return,e)}}r&64&&Bc(n),r&512&&Hc(n,n.return);break;case 3:if(vl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{qa(e,t)}catch(e){Q(n,n.return,e)}}break;case 27:t===null&&r&4&&Xc(n);case 26:case 5:vl(e,n),t===null&&r&4&&Wc(n),r&512&&Hc(n,n.return);break;case 12:vl(e,n);break;case 31:vl(e,n),r&4&&ll(e,n);break;case 13:vl(e,n),r&4&&ul(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=qu.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||Zc,!r){t=t!==null&&t.memoizedState!==null||Qc,i=Zc;var a=Qc;Zc=r,(Qc=t)&&!a?bl(e,n,(n.subtreeFlags&8772)!=0):vl(e,n),Zc=i,Qc=a}break;case 30:break;default:vl(e,n)}}function il(e){var t=e.alternate;t!==null&&(e.alternate=null,il(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&ft(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var al=null,ol=!1;function sl(e,t,n){for(n=n.child;n!==null;)cl(e,t,n),n=n.sibling}function cl(e,t,n){if(Ne&&typeof Ne.onCommitFiberUnmount==`function`)try{Ne.onCommitFiberUnmount(Me,n)}catch{}switch(n.tag){case 26:Qc||Uc(n,t),sl(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Qc||Uc(n,t);var r=al,i=ol;Zd(n.type)&&(al=n.stateNode,ol=!1),sl(e,t,n),pf(n.stateNode),al=r,ol=i;break;case 5:Qc||Uc(n,t);case 6:if(r=al,i=ol,al=null,sl(e,t,n),al=r,ol=i,al!==null)if(ol)try{(al.nodeType===9?al.body:al.nodeName===`HTML`?al.ownerDocument.body:al).removeChild(n.stateNode)}catch(e){Q(n,t,e)}else try{al.removeChild(n.stateNode)}catch(e){Q(n,t,e)}break;case 18:al!==null&&(ol?(e=al,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(al,n.stateNode));break;case 4:r=al,i=ol,al=n.stateNode.containerInfo,ol=!0,sl(e,t,n),al=r,ol=i;break;case 0:case 11:case 14:case 15:zc(2,n,t),Qc||zc(4,n,t),sl(e,t,n);break;case 1:Qc||(Uc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Vc(n,t,r)),sl(e,t,n);break;case 21:sl(e,t,n);break;case 22:Qc=(r=Qc)||n.memoizedState!==null,sl(e,t,n),Qc=r;break;default:sl(e,t,n)}}function ll(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Q(t,t.return,e)}}}function ul(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Q(t,t.return,e)}}function dl(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new el),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new el),t;default:throw Error(i(435,e.tag))}}function fl(e,t){var n=dl(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Ju.bind(null,e,t);t.then(r,r)}})}function pl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){al=c.stateNode,ol=!1;break a}break;case 5:al=c.stateNode,ol=!1;break a;case 3:case 4:al=c.stateNode.containerInfo,ol=!0;break a}c=c.return}if(al===null)throw Error(i(160));cl(o,s,a),al=null,ol=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)hl(t,e),t=t.sibling}var ml=null;function hl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:pl(t,e),gl(e),r&4&&(zc(3,e,e.return),Rc(3,e),zc(5,e,e.return));break;case 1:pl(t,e),gl(e),r&512&&(Qc||n===null||Uc(n,n.return)),r&64&&Zc&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=ml;if(pl(t,e),gl(e),r&512&&(Qc||n===null||Uc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[dt]||o[it]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[it]=e,_t(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[it]=e,_t(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode);else e.stateNode=If(a,r,e.memoizedProps);else o===r?r===null&&e.stateNode!==null&&Gc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:pl(t,e),gl(e),r&512&&(Qc||n===null||Uc(n,n.return)),n!==null&&r&4&&Gc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(pl(t,e),gl(e),r&512&&(Qc||n===null||Uc(n,n.return)),e.flags&32){a=e.stateNode;try{Ut(a,``)}catch(t){Q(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Gc(e,a,n===null?a:n.memoizedProps)),r&1024&&($c=!0);break;case 6:if(pl(t,e),gl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Q(e,e.return,t)}}break;case 3:if(Bf=null,a=ml,ml=gf(t.containerInfo),pl(t,e),ml=a,gl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Q(e,e.return,t)}$c&&($c=!1,_l(e));break;case 4:r=ml,ml=gf(e.stateNode.containerInfo),pl(t,e),gl(e),ml=r;break;case 12:pl(t,e),gl(e);break;case 31:pl(t,e),gl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,fl(e,r)));break;case 13:pl(t,e),gl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Ql=Ce()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,fl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=Zc,d=Qc;if(Zc=u||a,Qc=d||l,pl(t,e),Qc=d,Zc=u,gl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||Zc||Qc||yl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Q(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Q(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Q(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,fl(e,n))));break;case 19:pl(t,e),gl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,fl(e,r)));break;case 30:break;case 21:break;default:pl(t,e),gl(e)}}function gl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Kc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;Yc(e,qc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(Ut(o,``),n.flags&=-33),Yc(e,qc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Jc(e,qc(e),s);break;default:throw Error(i(161))}}catch(t){Q(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function _l(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;_l(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function vl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)rl(e,t.alternate,t),t=t.sibling}function yl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:zc(4,t,t.return),yl(t);break;case 1:Uc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Vc(t,t.return,n),yl(t);break;case 27:pf(t.stateNode);case 26:case 5:Uc(t,t.return),yl(t);break;case 22:t.memoizedState===null&&yl(t);break;case 30:yl(t);break;default:yl(t)}e=e.sibling}}function bl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:bl(i,a,n),Rc(4,a);break;case 1:if(bl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Q(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Ka(c[i],s)}catch(e){Q(r,r.return,e)}}n&&o&64&&Bc(a),Hc(a,a.return);break;case 27:Xc(a);case 26:case 5:bl(i,a,n),n&&r===null&&o&4&&Wc(a),Hc(a,a.return);break;case 12:bl(i,a,n);break;case 31:bl(i,a,n),n&&o&4&&ll(i,a);break;case 13:bl(i,a,n),n&&o&4&&ul(i,a);break;case 22:a.memoizedState===null&&bl(i,a,n),Hc(a,a.return);break;case 30:break;default:bl(i,a,n)}t=t.sibling}}function xl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&aa(n))}function Sl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&aa(e))}function Cl(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)wl(e,t,n,r),t=t.sibling}function wl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Cl(e,t,n,r),i&2048&&Rc(9,t);break;case 1:Cl(e,t,n,r);break;case 3:Cl(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&aa(e)));break;case 12:if(i&2048){Cl(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Q(t,t.return,e)}}else Cl(e,t,n,r);break;case 31:Cl(e,t,n,r);break;case 13:Cl(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?Cl(e,t,n,r):(a._visibility|=2,Tl(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?Cl(e,t,n,r):El(e,t),i&2048&&xl(o,t);break;case 24:Cl(e,t,n,r),i&2048&&Sl(t.alternate,t);break;default:Cl(e,t,n,r)}}function Tl(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Tl(a,o,s,c,i),Rc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Tl(a,o,s,c,i)):u._visibility&2?Tl(a,o,s,c,i):El(a,o),i&&l&2048&&xl(o.alternate,o);break;case 24:Tl(a,o,s,c,i),i&&l&2048&&Sl(o.alternate,o);break;default:Tl(a,o,s,c,i)}t=t.sibling}}function El(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:El(n,r),i&2048&&xl(r.alternate,r);break;case 24:El(n,r),i&2048&&Sl(r.alternate,r);break;default:El(n,r)}t=t.sibling}}var Dl=8192;function Ol(e,t,n){if(e.subtreeFlags&Dl)for(e=e.child;e!==null;)kl(e,t,n),e=e.sibling}function kl(e,t,n){switch(e.tag){case 26:Ol(e,t,n),e.flags&Dl&&e.memoizedState!==null&&Gf(n,ml,e.memoizedState,e.memoizedProps);break;case 5:Ol(e,t,n);break;case 3:case 4:var r=ml;ml=gf(e.stateNode.containerInfo),Ol(e,t,n),ml=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Dl,Dl=16777216,Ol(e,t,n),Dl=r):Ol(e,t,n));break;default:Ol(e,t,n)}}function Al(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function jl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];tl=r,Pl(r,e)}Al(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ml(e),e=e.sibling}function Ml(e){switch(e.tag){case 0:case 11:case 15:jl(e),e.flags&2048&&zc(9,e,e.return);break;case 3:jl(e);break;case 12:jl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Nl(e)):jl(e);break;default:jl(e)}}function Nl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];tl=r,Pl(r,e)}Al(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:zc(8,t,t.return),Nl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Nl(t));break;default:Nl(t)}e=e.sibling}}function Pl(e,t){for(;tl!==null;){var n=tl;switch(n.tag){case 0:case 11:case 15:zc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:aa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,tl=r;else a:for(n=e;tl!==null;){r=tl;var i=r.sibling,a=r.return;if(il(r),r===n){tl=null;break a}if(i!==null){i.return=a,tl=i;break a}tl=a}}}var Fl={getCacheForType:function(e){var t=Zi(ra),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Zi(ra).controller.signal}},Il=typeof WeakMap==`function`?WeakMap:Map,J=0,Ll=null,Y=null,X=0,Z=0,Rl=null,zl=!1,Bl=!1,Vl=!1,Hl=0,Ul=0,Wl=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=null,Xl=null,Zl=!1,Ql=0,$l=0,eu=1/0,tu=null,nu=null,ru=0,iu=null,au=null,ou=0,su=0,cu=null,lu=null,uu=0,du=null;function fu(){return J&2&&X!==0?X&-X:N.T===null?tt():ud()}function pu(){if(ql===0)if(!(X&536870912)||U){var e=Be;Be<<=1,!(Be&3932160)&&(Be=262144),ql=e}else ql=536870912;return e=$a.current,e!==null&&(e.flags|=32),ql}function mu(e,t,n){(e===Ll&&(Z===2||Z===9)||e.cancelPendingCommit!==null)&&(xu(e,0),vu(e,X,ql,!1)),Je(e,n),(!(J&2)||e!==Ll)&&(e===Ll&&(!(J&2)&&(Gl|=n),Ul===4&&vu(e,X,ql,!1)),nd(e))}function hu(e,t,n){if(J&6)throw Error(i(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||We(e,t),a=r?ku(e,t):Du(e,t,!0),o=r;do{if(a===0){Bl&&!r&&vu(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!_u(n)){a=Du(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Yl;var l=c.current.memoizedState.isDehydrated;if(l&&(xu(c,s).flags|=256),s=Du(c,s,!1),s!==2){if(Vl&&!l){c.errorRecoveryDisabledLanes|=o,Gl|=o,a=4;break a}o=Xl,Xl=a,o!==null&&(Xl===null?Xl=o:Xl.push.apply(Xl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){xu(e,0),vu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:vu(r,t,ql,!zl);break a;case 2:Xl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=Ql+300-Ce(),10<a)){if(vu(r,t,ql,!zl),Ue(r,0,!0)!==0)break a;ou=t,r.timeoutHandle=Kd(gu.bind(null,r,n,Xl,tu,Zl,t,ql,Gl,Jl,zl,o,`Throttled`,-0,0),a);break a}gu(r,n,Xl,tu,Zl,t,ql,Gl,Jl,zl,o,null,-0,0)}}break}while(1);nd(e)}function gu(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zt},kl(t,a,d);var m=(a&62914560)===a?Ql-Ce():(a&4194048)===a?$l-Ce():0;if(m=qf(d,m),m!==null){ou=a,e.cancelPendingCommit=m(Iu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),vu(e,a,o,!l);return}}Iu(e,t,a,n,r,i,o,s,c)}function _u(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!yr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function vu(e,t,n,r){t&=~Kl,t&=~Gl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Fe(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Xe(e,n,t)}function yu(){return J&6?!0:(rd(0,!1),!1)}function bu(){if(Y!==null){if(Z===0)var e=Y.return;else e=Y,Ui=Hi=null,Eo(e),Oa=null,ka=0,e=Y;for(;e!==null;)Lc(e.alternate,e),e=e.return;Y=null}}function xu(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ou=0,bu(),Ll=e,Y=n=oi(e.current,null),X=t,Z=0,Rl=null,zl=!1,Bl=We(e,t),Vl=!1,Jl=ql=Kl=Gl=Wl=Ul=0,Xl=Yl=null,Zl=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Fe(r),a=1<<i;t|=e[i],r&=~a}return Hl=t,Xr(),n}function Su(e,t){W=null,N.H=Ps,t===va||t===ba?(t=Ea(),Z=3):t===ya?(t=Ea(),Z=4):Z=t===Qs?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Rl=t,Y===null&&(Ul=1,Ks(e,mi(t,e.current)))}function Cu(){var e=$a.current;return e===null?!0:(X&4194048)===X?eo===null:(X&62914560)===X||X&536870912?e===eo:!1}function wu(){var e=N.H;return N.H=Ps,e===null?Ps:e}function Tu(){var e=N.A;return N.A=Fl,e}function Eu(){Ul=4,zl||(X&4194048)!==X&&$a.current!==null||(Bl=!0),!(Wl&134217727)&&!(Gl&134217727)||Ll===null||vu(Ll,X,ql,!1)}function Du(e,t,n){var r=J;J|=2;var i=wu(),a=Tu();(Ll!==e||X!==t)&&(tu=null,xu(e,t)),t=!1;var o=Ul;a:do try{if(Z!==0&&Y!==null){var s=Y,c=Rl;switch(Z){case 8:bu(),o=6;break a;case 3:case 2:case 9:case 6:$a.current===null&&(t=!0);var l=Z;if(Z=0,Rl=null,Nu(e,s,c,l),n&&Bl){o=0;break a}break;default:l=Z,Z=0,Rl=null,Nu(e,s,c,l)}}Ou(),o=Ul;break}catch(t){Su(e,t)}while(1);return t&&e.shellSuspendCounter++,Ui=Hi=null,J=r,N.H=i,N.A=a,Y===null&&(Ll=null,X=0,Xr()),o}function Ou(){for(;Y!==null;)ju(Y)}function ku(e,t){var n=J;J|=2;var r=wu(),a=Tu();Ll!==e||X!==t?(tu=null,eu=Ce()+500,xu(e,t)):Bl=We(e,t);a:do try{if(Z!==0&&Y!==null){t=Y;var o=Rl;b:switch(Z){case 1:Z=0,Rl=null,Nu(e,t,o,1);break;case 2:case 9:if(Sa(o)){Z=0,Rl=null,Mu(t);break}t=function(){Z!==2&&Z!==9||Ll!==e||(Z=7),nd(e)},o.then(t,t);break a;case 3:Z=7;break a;case 4:Z=5;break a;case 7:Sa(o)?(Z=0,Rl=null,Mu(t)):(Z=0,Rl=null,Nu(e,t,o,7));break;case 5:var s=null;switch(Y.tag){case 26:s=Y.memoizedState;case 5:case 27:var c=Y;if(s?Wf(s):c.stateNode.complete){Z=0,Rl=null;var l=c.sibling;if(l!==null)Y=l;else{var u=c.return;u===null?Y=null:(Y=u,Pu(u))}break b}}Z=0,Rl=null,Nu(e,t,o,5);break;case 6:Z=0,Rl=null,Nu(e,t,o,6);break;case 8:bu(),Ul=6;break a;default:throw Error(i(462))}}Au();break}catch(t){Su(e,t)}while(1);return Ui=Hi=null,N.H=r,N.A=a,J=n,Y===null?(Ll=null,X=0,Xr(),Ul):0}function Au(){for(;Y!==null&&!xe();)ju(Y)}function ju(e){var t=Oc(e.alternate,e,Hl);e.memoizedProps=e.pendingProps,t===null?Pu(e):Y=t}function Mu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=fc(n,t,t.pendingProps,t.type,void 0,X);break;case 11:t=fc(n,t,t.pendingProps,t.type.render,t.ref,X);break;case 5:Eo(t);default:Lc(n,t),t=Y=si(t,Hl),t=Oc(n,t,Hl)}e.memoizedProps=e.pendingProps,t===null?Pu(e):Y=t}function Nu(e,t,n,r){Ui=Hi=null,Eo(t),Oa=null,ka=0;var i=t.return;try{if(Zs(e,i,t,n,X)){Ul=1,Ks(e,mi(n,e.current)),Y=null;return}}catch(t){if(i!==null)throw Y=i,t;Ul=1,Ks(e,mi(n,e.current)),Y=null;return}t.flags&32768?(U||r===1?e=!0:Bl||X&536870912?e=!1:(zl=e=!0,(r===2||r===9||r===3||r===6)&&(r=$a.current,r!==null&&r.tag===13&&(r.flags|=16384))),Fu(t,e)):Pu(t)}function Pu(e){var t=e;do{if(t.flags&32768){Fu(t,zl);return}e=t.return;var n=Fc(t.alternate,t,Hl);if(n!==null){Y=n;return}if(t=t.sibling,t!==null){Y=t;return}Y=t=e}while(t!==null);Ul===0&&(Ul=5)}function Fu(e,t){do{var n=Ic(e.alternate,e);if(n!==null){n.flags&=32767,Y=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Y=e;return}Y=e=n}while(e!==null);Ul=6,Y=null}function Iu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Vu();while(ru!==0);if(J&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=Yr,Ye(e,n,o,s,c,l),e===Ll&&(Y=Ll=null,X=0),au=t,iu=e,ou=n,su=o,cu=a,lu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Yu(De,function(){return Hu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=N.T,N.T=null,a=P.p,P.p=2,s=J,J|=4;try{nl(e,t,n)}finally{J=s,P.p=a,N.T=r}}ru=1,Lu(),Ru(),zu()}}function Lu(){if(ru===1){ru=0;var e=iu,t=au,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=N.T,N.T=null;var r=P.p;P.p=2;var i=J;J|=4;try{hl(t,e);var a=zd,o=wr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Cr(s.ownerDocument.documentElement,s)){if(c!==null&&H(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Sr(s,h),v=Sr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{J=i,P.p=r,N.T=n}}e.current=t,ru=2}}function Ru(){if(ru===2){ru=0;var e=iu,t=au,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=N.T,N.T=null;var r=P.p;P.p=2;var i=J;J|=4;try{rl(e,t.alternate,t)}finally{J=i,P.p=r,N.T=n}}ru=3}}function zu(){if(ru===4||ru===3){ru=0,Se();var e=iu,t=au,n=ou,r=lu;t.subtreeFlags&10256||t.flags&10256?ru=5:(ru=0,au=iu=null,Bu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(nu=null),et(n),t=t.stateNode,Ne&&typeof Ne.onCommitFiberRoot==`function`)try{Ne.onCommitFiberRoot(Me,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=N.T,i=P.p,P.p=2,N.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{N.T=t,P.p=i}}ou&3&&Vu(),nd(e),i=e.pendingLanes,n&261930&&i&42?e===du?uu++:(uu=0,du=e):uu=0,rd(0,!1)}}function Bu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,aa(t)))}function Vu(){return Lu(),Ru(),zu(),Hu()}function Hu(){if(ru!==5)return!1;var e=iu,t=su;su=0;var n=et(ou),r=N.T,a=P.p;try{P.p=32>n?32:n,N.T=null,n=cu,cu=null;var o=iu,s=ou;if(ru=0,au=iu=null,ou=0,J&6)throw Error(i(331));var c=J;if(J|=4,Ml(o.current),wl(o,o.current,s,n),J=c,rd(0,!1),Ne&&typeof Ne.onPostCommitFiberRoot==`function`)try{Ne.onPostCommitFiberRoot(Me,o)}catch{}return!0}finally{P.p=a,N.T=r,Bu(e,t)}}function Uu(e,t,n){t=mi(n,t),t=Js(e.stateNode,t,2),e=Ba(e,t,2),e!==null&&(Je(e,2),nd(e))}function Q(e,t,n){if(e.tag===3)Uu(e,e,n);else for(;t!==null;){if(t.tag===3){Uu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(nu===null||!nu.has(r))){e=mi(n,e),n=Ys(2),r=Ba(t,n,2),r!==null&&(Xs(n,r,t,e),Je(r,2),nd(r));break}}t=t.return}}function Wu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Il;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Vl=!0,i.add(n),e=Gu.bind(null,e,t,n),t.then(e,e))}function Gu(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ll===e&&(X&n)===n&&(Ul===4||Ul===3&&(X&62914560)===X&&300>Ce()-Ql?!(J&2)&&xu(e,0):Kl|=n,Jl===X&&(Jl=0)),nd(e)}function Ku(e,t){t===0&&(t=Ke()),e=$r(e,t),e!==null&&(Je(e,t),nd(e))}function qu(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Ku(e,n)}function Ju(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),Ku(e,n)}function Yu(e,t){return ye(e,t)}var Xu=null,Zu=null,Qu=!1,$u=!1,ed=!1,td=0;function nd(e){e!==Zu&&e.next===null&&(Zu===null?Xu=Zu=e:Zu=Zu.next=e),$u=!0,Qu||(Qu=!0,ld())}function rd(e,t){if(!ed&&$u){ed=!0;do for(var n=!1,r=Xu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Fe(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,cd(r,a))}else a=X,a=Ue(r,r===Ll?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||We(r,a)||(n=!0,cd(r,a));r=r.next}while(n);ed=!1}}function id(){ad()}function ad(){$u=Qu=!1;var e=0;td!==0&&Gd()&&(e=td);for(var t=Ce(),n=null,r=Xu;r!==null;){var i=r.next,a=od(r,t);a===0?(r.next=null,n===null?Xu=i:n.next=i,i===null&&(Zu=n)):(n=r,(e!==0||a&3)&&($u=!0)),r=i}ru!==0&&ru!==5||rd(e,!1),td!==0&&(td=0)}function od(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Fe(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=Ge(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Ll,n=X,n=Ue(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Z===2||Z===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&be(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||We(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&be(r),et(n)){case 2:case 8:n=Ee;break;case 32:n=De;break;case 268435456:n=ke;break;default:n=De}return r=sd.bind(null,e),n=ye(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&be(r),e.callbackPriority=2,e.callbackNode=null,2}function sd(e,t){if(ru!==0&&ru!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Vu()&&e.callbackNode!==n)return null;var r=X;return r=Ue(e,e===Ll?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(hu(e,r,t),od(e,Ce()),e.callbackNode!=null&&e.callbackNode===n?sd.bind(null,e):null)}function cd(e,t){if(Vu())return null;hu(e,t,!0)}function ld(){Yd(function(){J&6?ye(Te,id):ad()})}function ud(){if(td===0){var e=ca;e===0&&(e=ze,ze<<=1,!(ze&261888)&&(ze=256)),td=e}return td}function dd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Xt(``+e)}function fd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function pd(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=dd((i[at]||null).action),o=r.submitter;o&&(t=(t=o[at]||null)?dd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new yn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(td!==0){var e=o?fd(i,o):new FormData(i);bs(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?fd(i,o):new FormData(i),bs(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var md=0;md<Wr.length;md++){var hd=Wr[md];Gr(hd.toLowerCase(),`on`+(hd[0].toUpperCase()+hd.slice(1)))}Gr(Ir,`onAnimationEnd`),Gr(Lr,`onAnimationIteration`),Gr(Rr,`onAnimationStart`),Gr(`dblclick`,`onDoubleClick`),Gr(`focusin`,`onFocus`),Gr(`focusout`,`onBlur`),Gr(zr,`onTransitionRun`),Gr(Br,`onTransitionStart`),Gr(Vr,`onTransitionCancel`),Gr(Hr,`onTransitionEnd`),xt(`onMouseEnter`,[`mouseout`,`mouseover`]),xt(`onMouseLeave`,[`mouseout`,`mouseover`]),xt(`onPointerEnter`,[`pointerout`,`pointerover`]),xt(`onPointerLeave`,[`pointerout`,`pointerover`]),bt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),bt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),bt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),bt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),bt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),bt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var gd=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),_d=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(gd));function vd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Kr(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Kr(e)}i.currentTarget=null,a=c}}}}function $(e,t){var n=t[st];n===void 0&&(n=t[st]=new Set);var r=e+`__bubble`;n.has(r)||(Sd(t,e,2,!1),n.add(r))}function yd(e,t,n){var r=0;t&&(r|=4),Sd(n,e,r,t)}var bd=`_reactListening`+Math.random().toString(36).slice(2);function xd(e){if(!e[bd]){e[bd]=!0,vt.forEach(function(t){t!==`selectionchange`&&(_d.has(t)||yd(t,!1,e),yd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[bd]||(t[bd]=!0,yd(`selectionchange`,!1,t))}}function Sd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!cn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Cd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=pt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}an(function(){var r=a,i=$t(n),s=[];a:{var c=Ur.get(e);if(c!==void 0){var l=yn,u=e;switch(e){case`keypress`:if(mn(n)===0)break a;case`keydown`:case`keyup`:l=Ln;break;case`focusin`:u=`focus`,l=On;break;case`focusout`:u=`blur`,l=On;break;case`beforeblur`:case`afterblur`:l=On;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=En;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Dn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=zn;break;case Ir:case Lr:case Rr:l=kn;break;case Hr:l=Bn;break;case`scroll`:case`scrollend`:l=xn;break;case`wheel`:l=Vn;break;case`copy`:case`cut`:case`paste`:l=An;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Rn;break;case`toggle`:case`beforetoggle`:l=Hn}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=on(m,p),g!=null&&d.push(wd(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==Qt&&(u=n.relatedTarget||n.fromElement)&&(pt(u)||u[ot]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?pt(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=En,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Rn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:ht(l),h=u==null?c:ht(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,pt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Ed,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Dd(s,c,l,d,!1),u!==null&&f!==null&&Dd(s,f,u,d,!0)}}a:{if(c=r?ht(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=cr;else if(nr(c))if(lr)v=_r;else{v=hr;var y=mr}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&qt(r.elementType)&&(v=cr):v=gr;if(v&&=v(e,r)){rr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&zt(c,`number`,c.value)}switch(y=r?ht(r):window,e){case`focusin`:(nr(y)||y.contentEditable===`true`)&&(Er=y,Dr=r,Or=null);break;case`focusout`:Or=Dr=Er=null;break;case`mousedown`:kr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:kr=!1,Ar(s,n,i);break;case`selectionchange`:if(Tr)break;case`keydown`:case`keyup`:Ar(s,n,i)}var b;if(Wn)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else Qn?Xn(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(qn&&n.locale!==`ko`&&(Qn||x!==`onCompositionStart`?x===`onCompositionEnd`&&Qn&&(b=pn()):(un=i,dn=`value`in un?un.value:un.textContent,Qn=!0)),y=Td(r,x),0<y.length&&(x=new jn(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=Zn(n),b!==null&&(x.data=b)))),(b=Kn?$n(e,n):er(e,n))&&(x=Td(r,`onBeforeInput`),0<x.length&&(y=new jn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),pd(s,e,r,n,i)}vd(s,t)})}function wd(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Td(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=on(e,n),i!=null&&r.unshift(wd(e,i,a)),i=on(e,t),i!=null&&r.push(wd(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Ed(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Dd(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=on(n,a),l!=null&&o.unshift(wd(n,l,c))):i||(l=on(n,a),l!=null&&o.push(wd(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Od=/\r\n?/g,kd=/\u0000|\uFFFD/g;function Ad(e){return(typeof e==`string`?e:``+e).replace(Od,`
`).replace(kd,``)}function jd(e,t){return t=Ad(t),Ad(e)===t}function Md(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||Ut(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&Ut(e,``+r);break;case`className`:Dt(e,`class`,r);break;case`tabIndex`:Dt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Dt(e,n,r);break;case`style`:Kt(e,r,o);break;case`data`:if(t!==`object`){Dt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Xt(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof o==`function`&&(n===`formAction`?(t!==`input`&&Md(e,t,`name`,a.name,a,null),Md(e,t,`formEncType`,a.formEncType,a,null),Md(e,t,`formMethod`,a.formMethod,a,null),Md(e,t,`formTarget`,a.formTarget,a,null)):(Md(e,t,`encType`,a.encType,a,null),Md(e,t,`method`,a.method,a,null),Md(e,t,`target`,a.target,a,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Xt(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Zt);break;case`onScroll`:r!=null&&$(`scroll`,e);break;case`onScrollEnd`:r!=null&&$(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Xt(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:$(`beforetoggle`,e),$(`toggle`,e),Et(e,`popover`,r);break;case`xlinkActuate`:Ot(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Ot(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Ot(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Ot(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Ot(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Ot(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Ot(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Ot(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Ot(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Et(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=Jt.get(n)||n,Et(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:Kt(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?Ut(e,r):(typeof r==`number`||typeof r==`bigint`)&&Ut(e,``+r);break;case`onScroll`:r!=null&&$(`scroll`,e);break;case`onScrollEnd`:r!=null&&$(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=Zt);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!yt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[at]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Et(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:$(`error`,e),$(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:Md(e,t,o,s,n,null)}}a&&Md(e,t,`srcSet`,n.srcSet,n,null),r&&Md(e,t,`src`,n.src,n,null);return;case`input`:$(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:Md(e,t,r,d,n,null)}}Rt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in $(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:Md(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Bt(e,!!r,n,!0):Bt(e,!!r,t,!1);return;case`textarea`:for(s in $(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:Md(e,t,s,c,n,null)}Ht(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:Md(e,t,l,r,n,null)}return;case`dialog`:$(`beforetoggle`,e),$(`toggle`,e),$(`cancel`,e),$(`close`,e);break;case`iframe`:case`object`:$(`load`,e);break;case`video`:case`audio`:for(r=0;r<gd.length;r++)$(gd[r],e);break;case`image`:$(`error`,e),$(`load`,e);break;case`details`:$(`toggle`,e);break;case`embed`:case`source`:case`link`:$(`error`,e),$(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:Md(e,t,u,r,n,null)}return;default:if(qt(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&Md(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||Md(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&Md(e,t,p,m,r,f)}}Lt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||Md(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&Md(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Bt(e,!!n,n?[]:``,!1):Bt(e,!!n,t,!0)):Bt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:Md(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&Md(e,t,s,a,r,o)}Vt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:Md(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:Md(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&Md(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:Md(e,t,u,p,r,m)}return;default:if(qt(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&Md(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||Md(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[dt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),ft(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[dt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ft(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=P.d;P.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=yu();return e||t}function yf(e){var t=mt(e);t!==null&&t.tag===5&&t.type===`form`?Ss(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=It(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),_t(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+It(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+It(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+It(n.imageSizes)+`"]`)):i+=`[href="`+It(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=m({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),_t(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+It(r)+`"][href="`+It(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=m({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),_t(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=gt(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=m({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);_t(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=gt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=m({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),_t(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=gt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=m({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),_t(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=oe.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=gt(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=gt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=gt(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+It(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return m({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),_t(t),e.head.appendChild(t))}function Pf(e){return`[src="`+It(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+It(n.href)+`"]`);if(r)return t.instance=r,_t(r),r;var a=m({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),_t(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,_t(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),_t(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,_t(a),a):(r=n,(a=mf.get(o))&&(r=m({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),_t(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[dt]||a[it]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,_t(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),_t(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:C,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=qe(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qe(0),this.hiddenUpdates=qe(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=ii(3,null,null,t),e.current=a,a.stateNode=e,t=ia(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},La(a),e}function tp(e){return e?(e=ni,e):ni}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=za(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ba(e,r,t),n!==null&&(mu(n,e,t),Va(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=$r(e,67108864);t!==null&&mu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=fu();t=$e(t);var n=$r(e,t);n!==null&&mu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=N.T;N.T=null;var a=P.p;try{P.p=2,up(e,t,n,r)}finally{P.p=a,N.T=i}}function lp(e,t,n,r){var i=N.T;N.T=null;var a=P.p;try{P.p=8,up(e,t,n,r)}finally{P.p=a,N.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)Cd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=mt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=He(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Fe(o);s.entanglements[1]|=c,o&=~c}nd(a),!(J&6)&&(eu=Ce()+500,rd(0,!1))}}break;case 31:case 13:s=$r(a,2),s!==null&&mu(s,a,2),yu(),ip(a,2)}if(a=dp(r),a===null&&Cd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Cd(e,t,r,null,n)}}function dp(e){return e=$t(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=pt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(we()){case Te:return 2;case Ee:return 8;case De:case Oe:return 32;case ke:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=mt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=pt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,nt(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,nt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Qt=r,n.target.dispatchEvent(r),Qt=null}else return t=mt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=mt(n);a!==null&&(e.splice(t,3),t-=3,bs(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[at]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[at]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,fu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),yu(),t[ot]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=tt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.5`)throw Error(i(527,Lp,`19.2.5`));P.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=u(t),e=e===null?null:f(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.5`,rendererPackageName:`react-dom`,currentDispatcherRef:N,reconcilerVersion:`19.2.5`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Me=zp.inject(Rp),Ne=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Us,s=Ws,c=Gs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[ot]=t.current,xd(e),new Fp(t)}})),_=s(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=s((e=>{var t=d();function n(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var r=typeof Object.is==`function`?Object.is:n,i=t.useSyncExternalStore,a=t.useRef,o=t.useEffect,s=t.useMemo,c=t.useDebugValue;e.useSyncExternalStoreWithSelector=function(e,t,n,l,u){var d=a(null);if(d.current===null){var f={hasValue:!1,value:null};d.current=f}else f=d.current;d=s(function(){function e(e){if(!i){if(i=!0,a=e,e=l(e),u!==void 0&&f.hasValue){var t=f.value;if(u(t,e))return o=t}return o=e}if(t=o,r(a,e))return t;var n=l(e);return u!==void 0&&u(t,n)?(a=e,t):(a=e,o=n)}var i=!1,a,o,s=n===void 0?null:n;return[function(){return e(t())},s===null?void 0:function(){return e(s())}]},[t,n,l,u]);var p=i(e,d[0],d[1]);return o(function(){f.hasValue=!0,f.value=p},[p]),c(p),p}})),y=s(((e,t)=>{t.exports=v()})),b=l(_(),1),x=l(d(),1),S=y();function C(e){e()}function w(){let e=null,t=null;return{clear(){e=null,t=null},notify(){C(()=>{let t=e;for(;t;)t.callback(),t=t.next})},get(){let t=[],n=e;for(;n;)t.push(n),n=n.next;return t},subscribe(n){let r=!0,i=t={callback:n,next:null,prev:t};return i.prev?i.prev.next=i:e=i,function(){!r||e===null||(r=!1,i.next?i.next.prev=i.prev:t=i.prev,i.prev?i.prev.next=i.next:e=i.next)}}}}var T={notify(){},get:()=>[]};function E(e,t){let n,r=T,i=0,a=!1;function o(e){u();let t=r.subscribe(e),n=!1;return()=>{n||(n=!0,t(),d())}}function s(){r.notify()}function c(){m.onStateChange&&m.onStateChange()}function l(){return a}function u(){i++,n||(n=t?t.addNestedSub(c):e.subscribe(c),r=w())}function d(){i--,n&&i===0&&(n(),n=void 0,r.clear(),r=T)}function f(){a||(a=!0,u())}function p(){a&&(a=!1,d())}let m={addNestedSub:o,notifyNestedSubs:s,handleChangeWrapper:c,isSubscribed:l,trySubscribe:f,tryUnsubscribe:p,getListeners:()=>r};return m}var D=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,O=typeof navigator<`u`&&navigator.product===`ReactNative`,k=D||O?x.useLayoutEffect:x.useEffect,ee=Symbol.for(`react-redux-context`),A=typeof globalThis<`u`?globalThis:{};function te(){if(!x.createContext)return{};let e=A[ee]??=new Map,t=e.get(x.createContext);return t||(t=x.createContext(null),e.set(x.createContext,t)),t}var j=te();function ne(e){let{children:t,context:n,serverState:r,store:i}=e,a=x.useMemo(()=>({store:i,subscription:E(i),getServerState:r?()=>r:void 0}),[i,r]),o=x.useMemo(()=>i.getState(),[i]);k(()=>{let{subscription:e}=a;return e.onStateChange=e.notifyNestedSubs,e.trySubscribe(),o!==i.getState()&&e.notifyNestedSubs(),()=>{e.tryUnsubscribe(),e.onStateChange=void 0}},[a,o]);let s=n||j;return x.createElement(s.Provider,{value:a},t)}var M=ne;function N(e=j){return function(){return x.useContext(e)}}var P=N();function re(e=j){let t=e===j?P:N(e),n=()=>{let{store:e}=t();return e};return Object.assign(n,{withTypes:()=>n}),n}var ie=re();function ae(e=j){let t=e===j?ie:re(e),n=()=>t().dispatch;return Object.assign(n,{withTypes:()=>n}),n}var F=ae(),I=(e,t)=>e===t;function L(e=j){let t=e===j?P:N(e),n=(e,n={})=>{let{equalityFn:r=I}=typeof n==`function`?{equalityFn:n}:n,{store:i,subscription:a,getServerState:o}=t();x.useRef(!0);let s=x.useCallback({[e.name](t){return e(t)}}[e.name],[e]),c=(0,S.useSyncExternalStoreWithSelector)(a.addNestedSub,i.getState,o||i.getState,s,r);return x.useDebugValue(c),c};return Object.assign(n,{withTypes:()=>n}),n}var R=L(),z=`modulepreload`,oe=function(e){return`/`+e},se={},ce=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}r=o(t.map(t=>{if(t=oe(t,n),t in se)return;se[t]=!0;let r=t.endsWith(`.css`),i=r?`[rel="stylesheet"]`:``;if(n)for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}else if(document.querySelector(`link[href="${t}"]${i}`))return;let o=document.createElement(`link`);if(o.rel=r?`stylesheet`:z,r||(o.as=`script`),o.crossOrigin=``,o.href=t,a&&o.setAttribute(`nonce`,a),document.head.appendChild(o),r)return new Promise((e,n)=>{o.addEventListener(`load`,e),o.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},le=`popstate`;function ue(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function de(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return he(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:ge(t)}return ve(t,n,null,e)}function B(e,t){if(e===!1||e==null)throw Error(t)}function fe(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function pe(){return Math.random().toString(36).substring(2,10)}function me(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.unstable_mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function he(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?_e(t):t,state:n,key:t&&t.key||r||pe(),unstable_mask:i}}function ge({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function _e(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function ve(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=ue(e)?e:he(h.location,e,t);n&&n(r,e),l=u()+1;let d=me(r,l),f=h.createHref(r.unstable_mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=ue(e)?e:he(h.location,e,t);n&&n(r,e),l=u();let i=me(r,l),d=h.createHref(r.unstable_mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return ye(e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(le,d),c=e,()=>{i.removeEventListener(le,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function ye(e,t=!1){let n=`http://localhost`;typeof window<`u`&&(n=window.location.origin===`null`?window.location.href:window.location.origin),B(n,`No window.location.(origin|href) available to create URL`);let r=typeof e==`string`?e:ge(e);return r=r.replace(/ $/,`%20`),!t&&r.startsWith(`//`)&&(r=n+r),new URL(r,n)}function be(e,t,n=`/`){return xe(e,t,n,!1)}function xe(e,t,n,r){let i=ze((typeof t==`string`?_e(t):t).pathname||`/`,n);if(i==null)return null;let a=Ce(e);Te(a);let o=null;for(let e=0;o==null&&e<a.length;++e){let t=Re(i);o=Fe(a[e],t,r)}return o}function Se(e,t){let{route:n,pathname:r,params:i}=e;return{id:n.id,pathname:r,params:i,data:t[n.id],loaderData:t[n.id],handle:n.handle}}function Ce(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;B(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=qe([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(B(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),Ce(e.children,t,u,l,o)),!(e.path==null&&!e.index)&&t.push({path:l,score:Ne(l,e.index),routesMeta:u})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of we(e.path))a(e,t,!0,n)}),t}function we(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=we(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function Te(e){e.sort((e,t)=>e.score===t.score?Pe(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var Ee=/^:[\w-]+$/,De=3,Oe=2,ke=1,Ae=10,je=-2,Me=e=>e===`*`;function Ne(e,t){let n=e.split(`/`),r=n.length;return n.some(Me)&&(r+=je),t&&(r+=Oe),n.filter(e=>!Me(e)).reduce((e,t)=>e+(Ee.test(t)?De:t===``?ke:Ae),r)}function Pe(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function Fe(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u=Ie({path:s.relativePath,caseSensitive:s.caseSensitive,end:c},l),d=s.route;if(!u&&c&&n&&!r[r.length-1].route.index&&(u=Ie({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!u)return null;Object.assign(i,u.params),o.push({params:i,pathname:qe([a,u.pathname]),pathnameBase:Je(qe([a,u.pathnameBase])),route:d}),u.pathnameBase!==`/`&&(a=qe([a,u.pathnameBase]))}return o}function Ie(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=Le(e.path,e.caseSensitive,e.end),i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let i=s[r];return n&&!i?e[t]=void 0:e[t]=(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Le(e,t=!1,n=!0){fe(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Re(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return fe(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function ze(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}var Be=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function Ve(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?_e(e):e,a;return n?(n=n.replace(/\/\/+/g,`/`),a=n.startsWith(`/`)?He(n.substring(1),`/`):He(n,t)):a=t,{pathname:a,search:Ye(r),hash:Xe(i)}}function He(e,t){let n=t.replace(/\/+$/,``).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Ue(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function We(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Ge(e){let t=We(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Ke(e,t,n,r=!1){let i;typeof e==`string`?i=_e(e):(i={...e},B(!i.pathname||!i.pathname.includes(`?`),Ue(`?`,`pathname`,`search`,i)),B(!i.pathname||!i.pathname.includes(`#`),Ue(`#`,`pathname`,`hash`,i)),B(!i.search||!i.search.includes(`#`),Ue(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Ve(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var qe=e=>e.join(`/`).replace(/\/\/+/g,`/`),Je=e=>e.replace(/\/+$/,``).replace(/^\/*/,`/`),Ye=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Xe=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Ze=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Qe(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function $e(e){return e.map(e=>e.route.path).filter(Boolean).join(`/`).replace(/\/\/*/g,`/`)||`/`}var et=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function tt(e,t){let n=e;if(typeof n!=`string`||!Be.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(et)try{let e=new URL(window.location.href),r=n.startsWith(`//`)?new URL(e.protocol+n):new URL(n),a=ze(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{fe(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var nt=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(nt);var rt=[`GET`,...nt];new Set(rt);var it=x.createContext(null);it.displayName=`DataRouter`;var at=x.createContext(null);at.displayName=`DataRouterState`;var ot=x.createContext(!1);function st(){return x.useContext(ot)}var ct=x.createContext({isTransitioning:!1});ct.displayName=`ViewTransition`;var lt=x.createContext(new Map);lt.displayName=`Fetchers`;var ut=x.createContext(null);ut.displayName=`Await`;var dt=x.createContext(null);dt.displayName=`Navigation`;var ft=x.createContext(null);ft.displayName=`Location`;var pt=x.createContext({outlet:null,matches:[],isDataRoute:!1});pt.displayName=`Route`;var mt=x.createContext(null);mt.displayName=`RouteError`;var ht=`REACT_ROUTER_ERROR`,gt=`REDIRECT`,_t=`ROUTE_ERROR_RESPONSE`;function vt(e){if(e.startsWith(`${ht}:${gt}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function yt(e){if(e.startsWith(`${ht}:${_t}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Ze(t.status,t.statusText,t.data)}catch{}}function bt(e,{relative:t}={}){B(xt(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=x.useContext(dt),{hash:i,pathname:a,search:o}=kt(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:qe([n,a])),r.createHref({pathname:s,search:o,hash:i})}function xt(){return x.useContext(ft)!=null}function St(){return B(xt(),`useLocation() may be used only in the context of a <Router> component.`),x.useContext(ft).location}var Ct=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function wt(e){x.useContext(dt).static||x.useLayoutEffect(e)}function Tt(){let{isDataRoute:e}=x.useContext(pt);return e?Jt():Et()}function Et(){B(xt(),`useNavigate() may be used only in the context of a <Router> component.`);let e=x.useContext(it),{basename:t,navigator:n}=x.useContext(dt),{matches:r}=x.useContext(pt),{pathname:i}=St(),a=JSON.stringify(Ge(r)),o=x.useRef(!1);return wt(()=>{o.current=!0}),x.useCallback((r,s={})=>{if(fe(o.current,Ct),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Ke(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:qe([t,c.pathname])),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}var Dt=x.createContext(null);function Ot(e){let t=x.useContext(pt).outlet;return x.useMemo(()=>t&&x.createElement(Dt.Provider,{value:e},t),[t,e])}function kt(e,{relative:t}={}){let{matches:n}=x.useContext(pt),{pathname:r}=St(),i=JSON.stringify(Ge(n));return x.useMemo(()=>Ke(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function At(e,t){return jt(e,t)}function jt(e,t,n){B(xt(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=x.useContext(dt),{matches:i}=x.useContext(pt),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Xt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=St(),d;if(t){let e=typeof t==`string`?_e(t):t;B(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=be(e,{pathname:p});fe(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),fe(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=Rt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:qe([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:qe([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?x.createElement(ft.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,unstable_mask:void 0,...d},navigationType:`POP`}},h):h}function Mt(){let e=qt(),t=Qe(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=x.createElement(x.Fragment,null,x.createElement(`p`,null,`💿 Hey developer 👋`),x.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,x.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,x.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),x.createElement(x.Fragment,null,x.createElement(`h2`,null,`Unexpected Application Error!`),x.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?x.createElement(`pre`,{style:i},n):null,o)}var Nt=x.createElement(Mt,null),Pt=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=yt(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:x.createElement(pt.Provider,{value:this.props.routeContext},x.createElement(mt.Provider,{value:e,children:this.props.component}));return this.context?x.createElement(It,{error:e},t):t}};Pt.contextType=ot;var Ft=new WeakMap;function It({children:e,error:t}){let{basename:n}=x.useContext(dt);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=vt(t.digest);if(e){let r=Ft.get(t);if(r)throw r;let i=tt(e.location,n);if(et&&!Ft.get(t))if(i.isExternal||e.reloadDocument)window.location.href=i.absoluteURL||i.to;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(i.to,{replace:e.replace}));throw Ft.set(t,n),n}return x.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${i.absoluteURL||i.to}`})}}return e}function Lt({routeContext:e,match:t,children:n}){let r=x.useContext(it);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement(pt.Provider,{value:e},n)}function Rt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);B(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},unstable_pattern:$e(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||Nt,o&&(s<0&&c===0?(Xt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?x.createElement(n.route.Component,null):n.route.element?n.route.element:e,x.createElement(Lt,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?x.createElement(Pt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function zt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Bt(e){let t=x.useContext(it);return B(t,zt(e)),t}function Vt(e){let t=x.useContext(at);return B(t,zt(e)),t}function Ht(e){let t=x.useContext(pt);return B(t,zt(e)),t}function Ut(e){let t=Ht(e),n=t.matches[t.matches.length-1];return B(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Wt(){return Ut(`useRouteId`)}function Gt(){return Vt(`useNavigation`).navigation}function Kt(){let{matches:e,loaderData:t}=Vt(`useMatches`);return x.useMemo(()=>e.map(e=>Se(e,t)),[e,t])}function qt(){let e=x.useContext(mt),t=Vt(`useRouteError`),n=Ut(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Jt(){let{router:e}=Bt(`useNavigate`),t=Ut(`useNavigate`),n=x.useRef(!1);return wt(()=>{n.current=!0}),x.useCallback(async(r,i={})=>{fe(n.current,Ct),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Yt={};function Xt(e,t,n){!t&&!Yt[e]&&(Yt[e]=!0,fe(!1,n))}x.useOptimistic,x.memo(Zt);function Zt({routes:e,future:t,state:n,isStatic:r,onError:i}){return jt(e,void 0,{state:n,isStatic:r,onError:i,future:t})}function Qt(e){return Ot(e.context)}function $t(e){B(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function en({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,unstable_useTransitions:o}){B(!xt(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=x.useMemo(()=>({basename:s,navigator:i,static:a,unstable_useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=_e(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,unstable_mask:m}=n,h=x.useMemo(()=>{let e=ze(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,unstable_mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return fe(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:x.createElement(dt.Provider,{value:c},x.createElement(ft.Provider,{children:t,value:h}))}function tn({children:e,location:t}){return At(nn(e),t)}x.Component;function nn(e,t=[]){let n=[];return x.Children.forEach(e,(e,r)=>{if(!x.isValidElement(e))return;let i=[...t,r];if(e.type===x.Fragment){n.push.apply(n,nn(e.props.children,i));return}B(e.type===$t,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),B(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=nn(e.props.children,i)),n.push(a)}),n}var rn=`get`,an=`application/x-www-form-urlencoded`;function on(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function sn(e){return on(e)&&e.tagName.toLowerCase()===`button`}function cn(e){return on(e)&&e.tagName.toLowerCase()===`form`}function ln(e){return on(e)&&e.tagName.toLowerCase()===`input`}function un(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function dn(e,t){return e.button===0&&(!t||t===`_self`)&&!un(e)}var fn=null;function pn(){if(fn===null)try{new FormData(document.createElement(`form`),0),fn=!1}catch{fn=!0}return fn}var mn=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function hn(e){return e!=null&&!mn.has(e)?(fe(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${an}"`),null):e}function gn(e,t){let n,r,i,a,o;if(cn(e)){let o=e.getAttribute(`action`);r=o?ze(o,t):null,n=e.getAttribute(`method`)||rn,i=hn(e.getAttribute(`enctype`))||an,a=new FormData(e)}else if(sn(e)||ln(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?ze(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||rn,i=hn(e.getAttribute(`formenctype`))||hn(o.getAttribute(`enctype`))||an,a=new FormData(o,e),!pn()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(on(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=rn,r=null,i=an,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var _n={"&":`\\u0026`,">":`\\u003e`,"<":`\\u003c`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},vn=/[&><\u2028\u2029]/g;function yn(e){return e.replace(vn,e=>_n[e])}function bn(e,t){if(e===!1||e==null)throw Error(t)}function xn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return n?i.pathname.endsWith(`/`)?i.pathname=`${i.pathname}_.${r}`:i.pathname=`${i.pathname}.${r}`:i.pathname===`/`?i.pathname=`_root.${r}`:t&&ze(i.pathname,t)===`/`?i.pathname=`${t.replace(/\/$/,``)}/_root.${r}`:i.pathname=`${i.pathname.replace(/\/$/,``)}.${r}`,i}async function Sn(e,t){if(e.id in t)return t[e.id];try{let n=await ce(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Cn(e){return e!=null&&typeof e.page==`string`}function wn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function Tn(e,t,n){return An((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await Sn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(wn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function En(e,t,n,r,i,a){let o=(e,t)=>n[t]?e.route.id!==n[t].route.id:!0,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function Dn(e,t,{includeHydrateFallback:n}={}){return On(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function On(e){return[...new Set(e)]}function kn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function An(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!Cn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(kn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function jn(){let e=x.useContext(it);return bn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function Mn(){let e=x.useContext(at);return bn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var Nn=x.createContext(void 0);Nn.displayName=`FrameworkContext`;function Pn(){let e=x.useContext(Nn);return bn(e,`You must render this element inside a <HydratedRouter> element`),e}function Fn(e,t){let n=x.useContext(Nn),[r,i]=x.useState(!1),[a,o]=x.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=x.useRef(null);x.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),x.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:In(s,p),onBlur:In(c,m),onMouseEnter:In(l,p),onMouseLeave:In(u,m),onTouchStart:In(d,p)}]:[a,f,{}]:[!1,f,{}]}function In(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function Ln({page:e,...t}){let n=st(),{router:r}=jn(),i=x.useMemo(()=>be(r.routes,e,r.basename),[r.routes,e,r.basename]);return i?n?x.createElement(zn,{page:e,matches:i,...t}):x.createElement(Bn,{page:e,matches:i,...t}):null}function Rn(e){let{manifest:t,routeModules:n}=Pn(),[r,i]=x.useState([]);return x.useEffect(()=>{let r=!1;return Tn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function zn({page:e,matches:t,...n}){let r=St(),{future:i}=Pn(),{basename:a}=jn(),o=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=xn(e,a,i.unstable_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.unstable_trailingSlashAwareDataRequests,e,r,t]);return x.createElement(x.Fragment,null,o.map(e=>x.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Bn({page:e,matches:t,...n}){let r=St(),{future:i,manifest:a,routeModules:o}=Pn(),{basename:s}=jn(),{loaderData:c,matches:l}=Mn(),u=x.useMemo(()=>En(e,t,l,a,r,`data`),[e,t,l,a,r]),d=x.useMemo(()=>En(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];!t||!t.hasLoader||(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=xn(e,s,i.unstable_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.unstable_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=x.useMemo(()=>Dn(d,a),[d,a]),m=Rn(d);return x.createElement(x.Fragment,null,f.map(e=>x.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>x.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>x.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function Vn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}x.Component;var Hn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Hn&&(window.__reactRouterVersion=`7.14.0`)}catch{}function Un({basename:e,children:t,unstable_useTransitions:n,window:r}){let i=x.useRef();i.current??=de({window:r,v5Compat:!0});let a=i.current,[o,s]=x.useState({action:a.action,location:a.location}),c=x.useCallback(e=>{n===!1?s(e):x.startTransition(()=>s(e))},[n]);return x.useLayoutEffect(()=>a.listen(c),[a,c]),x.createElement(en,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,unstable_useTransitions:n})}function Wn({basename:e,children:t,history:n,unstable_useTransitions:r}){let[i,a]=x.useState({action:n.action,location:n.location}),o=x.useCallback(e=>{r===!1?a(e):x.startTransition(()=>a(e))},[r]);return x.useLayoutEffect(()=>n.listen(o),[n,o]),x.createElement(en,{basename:e,children:t,location:i.location,navigationType:i.action,navigator:n,unstable_useTransitions:r})}Wn.displayName=`unstable_HistoryRouter`;var Gn=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Kn=x.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,unstable_mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,unstable_defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,unstable_useTransitions:_}=x.useContext(dt),v=typeof l==`string`&&Gn.test(l),y=tt(l,h);l=y.to;let b=bt(l,{relative:r}),S=St(),C=null;if(o){let e=Ke(o,[],S.unstable_mask?S.unstable_mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:qe([h,e.pathname])),C=g.createHref(e)}let[w,T,E]=Fn(n,p),D=$n(l,{replace:a,unstable_mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,unstable_defaultShouldRevalidate:f,unstable_useTransitions:_});function O(t){e&&e(t),t.defaultPrevented||D(t)}let k=!(y.isExternal||i),ee=x.createElement(`a`,{...p,...E,href:(k?C:void 0)||y.absoluteURL||b,onClick:k?O:e,ref:Vn(m,T),target:c,"data-discover":!v&&t===`render`?`true`:void 0});return w&&!v?x.createElement(x.Fragment,null,ee,x.createElement(Ln,{page:b})):ee});Kn.displayName=`Link`;var qn=x.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=kt(a,{relative:c.relative}),d=St(),f=x.useContext(at),{navigator:p,basename:m}=x.useContext(dt),h=f!=null&&lr(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,v=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),v=v?v.toLowerCase():null,g=g.toLowerCase()),v&&m&&(v=ze(v,m)||v);let y=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,b=_===g||!r&&_.startsWith(g)&&_.charAt(y)===`/`,S=v!=null&&(v===g||!r&&v.startsWith(g)&&v.charAt(g.length)===`/`),C={isActive:b,isPending:S,isTransitioning:h},w=b?e:void 0,T;T=typeof n==`function`?n(C):[n,b?`active`:null,S?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let E=typeof i==`function`?i(C):i;return x.createElement(Kn,{...c,"aria-current":w,className:T,ref:l,style:E,to:a,viewTransition:o},typeof s==`function`?s(C):s)});qn.displayName=`NavLink`;var Jn=x.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=rn,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,unstable_defaultShouldRevalidate:f,...p},m)=>{let{unstable_useTransitions:h}=x.useContext(dt),g=nr(),_=rr(s,{relative:l}),v=o.toLowerCase()===`get`?`get`:`post`,y=typeof s==`string`&&Gn.test(s);return x.createElement(`form`,{ref:m,method:v,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,unstable_defaultShouldRevalidate:f});h&&n!==!1?x.startTransition(()=>p()):p()},...p,"data-discover":!y&&e===`render`?`true`:void 0})});Jn.displayName=`Form`;function Yn({getKey:e,storageKey:t,...n}){let r=x.useContext(Nn),{basename:i}=x.useContext(dt),a=St(),o=Kt();sr({getKey:e,storageKey:t});let s=x.useMemo(()=>{if(!r||!e)return null;let t=or(a,o,i,e);return t===a.key?null:t},[]);if(!r||r.isSpaMode)return null;let c=((e,t)=>{if(!window.history.state||!window.history.state.key){let e=Math.random().toString(32).slice(2);window.history.replaceState({key:e},``)}try{let n=JSON.parse(sessionStorage.getItem(e)||`{}`)[t||window.history.state.key];typeof n==`number`&&window.scrollTo(0,n)}catch(t){console.error(t),sessionStorage.removeItem(e)}}).toString();return x.createElement(`script`,{...n,suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:`(${c})(${yn(JSON.stringify(t||ir))}, ${yn(JSON.stringify(s))})`}})}Yn.displayName=`ScrollRestoration`;function Xn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Zn(e){let t=x.useContext(it);return B(t,Xn(e)),t}function Qn(e){let t=x.useContext(at);return B(t,Xn(e)),t}function $n(e,{target:t,replace:n,unstable_mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,unstable_defaultShouldRevalidate:c,unstable_useTransitions:l}={}){let u=Tt(),d=St(),f=kt(e,{relative:o});return x.useCallback(p=>{if(dn(p,t)){p.preventDefault();let t=n===void 0?ge(d)===ge(f):n,m=()=>u(e,{replace:t,unstable_mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,unstable_defaultShouldRevalidate:c});l?x.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var er=0,tr=()=>`__${String(++er)}__`;function nr(){let{router:e}=Zn(`useSubmit`),{basename:t}=x.useContext(dt),n=Wt(),r=e.fetch,i=e.navigate;return x.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=gn(e,t);a.navigate===!1?await r(a.fetcherKey||tr(),n,a.action||o,{unstable_defaultShouldRevalidate:a.unstable_defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync}):await i(a.action||o,{unstable_defaultShouldRevalidate:a.unstable_defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function rr(e,{relative:t}={}){let{basename:n}=x.useContext(dt),r=x.useContext(pt);B(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...kt(e||`.`,{relative:t})},o=St();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:qe([n,a.pathname])),ge(a)}var ir=`react-router-scroll-positions`,ar={};function or(e,t,n,r){let i=null;return r&&(i=r(n===`/`?e:{...e,pathname:ze(e.pathname,n)||e.pathname},t)),i??=e.key,i}function sr({getKey:e,storageKey:t}={}){let{router:n}=Zn(`useScrollRestoration`),{restoreScrollPosition:r,preventScrollReset:i}=Qn(`useScrollRestoration`),{basename:a}=x.useContext(dt),o=St(),s=Kt(),c=Gt();x.useEffect(()=>(window.history.scrollRestoration=`manual`,()=>{window.history.scrollRestoration=`auto`}),[]),cr(x.useCallback(()=>{if(c.state===`idle`){let t=or(o,s,a,e);ar[t]=window.scrollY}try{sessionStorage.setItem(t||ir,JSON.stringify(ar))}catch(e){fe(!1,`Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`)}window.history.scrollRestoration=`auto`},[c.state,e,a,o,s,t])),typeof document<`u`&&(x.useLayoutEffect(()=>{try{let e=sessionStorage.getItem(t||ir);e&&(ar=JSON.parse(e))}catch{}},[t]),x.useLayoutEffect(()=>{let t=n?.enableScrollRestoration(ar,()=>window.scrollY,e?(t,n)=>or(t,n,a,e):void 0);return()=>t&&t()},[n,a,e]),x.useLayoutEffect(()=>{if(r!==!1){if(typeof r==`number`){window.scrollTo(0,r);return}try{if(o.hash){let e=document.getElementById(decodeURIComponent(o.hash.slice(1)));if(e){e.scrollIntoView();return}}}catch{fe(!1,`"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`)}i!==!0&&window.scrollTo(0,0)}},[o,r,i]))}function cr(e,t){let{capture:n}=t||{};x.useEffect(()=>{let t=n==null?void 0:{capture:n};return window.addEventListener(`pagehide`,e,t),()=>{window.removeEventListener(`pagehide`,e,t)}},[e,n])}function lr(e,{relative:t}={}){let n=x.useContext(ct);B(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Zn(`useViewTransitionState`),i=kt(e,{relative:t});if(!n.isTransitioning)return!1;let a=ze(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=ze(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Ie(i.pathname,o)!=null||Ie(i.pathname,a)!=null}var ur=`-ms-`,dr=`-moz-`,V=`-webkit-`,fr=`comm`,pr=`rule`,mr=`decl`,hr=`@import`,gr=`@namespace`,_r=`@keyframes`,vr=`@layer`,yr=Math.abs,br=String.fromCharCode,xr=Object.assign;function Sr(e,t){return Er(e,0)^45?(((t<<2^Er(e,0))<<2^Er(e,1))<<2^Er(e,2))<<2^Er(e,3):0}function Cr(e){return e.trim()}function wr(e,t){return(e=t.exec(e))?e[0]:e}function H(e,t,n){return e.replace(t,n)}function Tr(e,t,n){return e.indexOf(t,n)}function Er(e,t){return e.charCodeAt(t)|0}function Dr(e,t,n){return e.slice(t,n)}function Or(e){return e.length}function kr(e){return e.length}function Ar(e,t){return t.push(e),e}function jr(e,t){return e.map(t).join(``)}function Mr(e,t){return e.filter(function(e){return!wr(e,t)})}var Nr=1,Pr=1,Fr=0,Ir=0,Lr=0,Rr=``;function zr(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:Nr,column:Pr,length:o,return:``,siblings:s}}function Br(e,t){return xr(zr(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function Vr(e){for(;e.root;)e=Br(e.root,{children:[e]});Ar(e,e.siblings)}function Hr(){return Lr}function Ur(){return Lr=Ir>0?Er(Rr,--Ir):0,Pr--,Lr===10&&(Pr=1,Nr--),Lr}function Wr(){return Lr=Ir<Fr?Er(Rr,Ir++):0,Pr++,Lr===10&&(Pr=1,Nr++),Lr}function Gr(){return Er(Rr,Ir)}function Kr(){return Ir}function qr(e,t){return Dr(Rr,e,t)}function Jr(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Yr(e){return Nr=Pr=1,Fr=Or(Rr=e),Ir=0,[]}function Xr(e){return Rr=``,e}function Zr(e){return Cr(qr(Ir-1,ei(e===91?e+2:e===40?e+1:e)))}function Qr(e){for(;(Lr=Gr())&&Lr<33;)Wr();return Jr(e)>2||Jr(Lr)>3?``:` `}function $r(e,t){for(;--t&&Wr()&&!(Lr<48||Lr>102||Lr>57&&Lr<65||Lr>70&&Lr<97););return qr(e,Kr()+(t<6&&Gr()==32&&Wr()==32))}function ei(e){for(;Wr();)switch(Lr){case e:return Ir;case 34:case 39:e!==34&&e!==39&&ei(Lr);break;case 40:e===41&&ei(e);break;case 92:Wr();break}return Ir}function ti(e,t){for(;Wr()&&e+Lr!==57&&!(e+Lr===84&&Gr()===47););return`/*`+qr(t,Ir-1)+`*`+br(e===47?e:Wr())}function ni(e){for(;!Jr(Gr());)Wr();return qr(e,Ir)}function ri(e){return Xr(ii(``,null,null,null,[``],e=Yr(e),0,[0],e))}function ii(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,b=i,x=a,S=r,C=y;g;)switch(m=v,v=Wr()){case 40:if(m!=108&&Er(C,d-1)==58){Tr(C+=H(Zr(v),`&`,`&\f`),`&\f`,yr(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:C+=Zr(v);break;case 9:case 10:case 13:case 32:C+=Qr(m);break;case 92:C+=$r(Kr()-1,7);continue;case 47:switch(Gr()){case 42:case 47:Ar(oi(ti(Wr(),Kr()),t,n,c),c),(Jr(m||1)==5||Jr(Gr()||1)==5)&&Or(C)&&Dr(C,-1,void 0)!==` `&&(C+=` `);break;default:C+=`/`}break;case 123*h:s[l++]=Or(C)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(C=H(C,/\f/g,``)),p>0&&(Or(C)-d||h===0&&m===47)&&Ar(p>32?si(C+`;`,r,n,d-1,c):si(H(C,` `,``)+`;`,r,n,d-2,c),c);break;case 59:C+=`;`;default:if(Ar(S=ai(C,t,n,l,u,i,s,y,b=[],x=[],d,a),a),v===123)if(u===0)ii(C,t,S,S,b,a,d,s,x);else{switch(f){case 99:if(Er(C,3)===110)break;case 108:if(Er(C,2)===97)break;default:u=0;case 100:case 109:case 115:}u?ii(e,S,S,r&&Ar(ai(e,S,S,0,0,i,s,y,i,b=[],d,x),x),i,x,d,s,r?b:x):ii(C,S,S,S,[``],x,0,s,x)}}l=u=p=0,h=_=1,y=C=``,d=o;break;case 58:d=1+Or(C),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&Ur()==125)continue}switch(C+=br(v),v*h){case 38:_=u>0?1:(C+=`\f`,-1);break;case 44:s[l++]=(Or(C)-1)*_,_=1;break;case 64:Gr()===45&&(C+=Zr(Wr())),f=Gr(),u=d=Or(y=C+=ni(Kr())),v++;break;case 45:m===45&&Or(C)==2&&(h=0)}}return a}function ai(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,p=i===0?a:[``],m=kr(p),h=0,g=0,_=0;h<r;++h)for(var v=0,y=Dr(e,f+1,f=yr(g=o[h])),b=e;v<m;++v)(b=Cr(g>0?p[v]+` `+y:H(y,/&\f/g,p[v])))&&(c[_++]=b);return zr(e,t,n,i===0?pr:s,c,l,u,d)}function oi(e,t,n,r){return zr(e,t,n,fr,br(Hr()),Dr(e,2,-2),0,r)}function si(e,t,n,r,i){return zr(e,t,n,mr,Dr(e,0,r),Dr(e,r+1,-1),r,i)}function ci(e,t,n){switch(Sr(e,t)){case 5103:return V+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return V+e+e;case 4855:return V+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return dr+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return V+e+dr+e+ur+e+e;case 5936:switch(Er(e,t+11)){case 114:return V+e+ur+H(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return V+e+ur+H(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return V+e+ur+H(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return V+e+ur+e+e;case 6165:return V+e+ur+`flex-`+e+e;case 5187:return V+e+H(e,/(\w+).+(:[^]+)/,V+`box-$1$2`+ur+`flex-$1$2`)+e;case 5443:return V+e+ur+`flex-item-`+H(e,/flex-|-self/g,``)+(wr(e,/flex-|baseline/)?``:ur+`grid-row-`+H(e,/flex-|-self/g,``))+e;case 4675:return V+e+ur+`flex-line-pack`+H(e,/align-content|flex-|-self/g,``)+e;case 5548:return V+e+ur+H(e,`shrink`,`negative`)+e;case 5292:return V+e+ur+H(e,`basis`,`preferred-size`)+e;case 6060:return V+`box-`+H(e,`-grow`,``)+V+e+ur+H(e,`grow`,`positive`)+e;case 4554:return V+H(e,/([^-])(transform)/g,`$1`+V+`$2`)+e;case 6187:return H(H(H(e,/(zoom-|grab)/,V+`$1`),/(image-set)/,V+`$1`),e,``)+e;case 5495:case 3959:return H(e,/(image-set\([^]*)/,V+"$1$`$1");case 4968:return H(H(e,/(.+:)(flex-)?(.*)/,V+`box-pack:$3`+ur+`flex-pack:$3`),/space-between/,`justify`)+V+e+e;case 4200:if(!wr(e,/flex-|baseline/))return ur+`grid-column-align`+Dr(e,t)+e;break;case 2592:case 3360:return ur+H(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,wr(e.props,/grid-\w+-end/)})?~Tr(e+(n=n[t].value),`span`,0)?e:ur+H(e,`-start`,``)+e+ur+`grid-row-span:`+(~Tr(n,`span`,0)?wr(n,/\d+/):wr(n,/\d+/)-+wr(e,/\d+/))+`;`:ur+H(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return wr(e.props,/grid-\w+-start/)})?e:ur+H(H(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return H(e,/(.+)-inline(.+)/,V+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Or(e)-1-t>6)switch(Er(e,t+1)){case 109:if(Er(e,t+4)!==45)break;case 102:return H(e,/(.+:)(.+)-([^]+)/,`$1`+V+`$2-$3$1`+dr+(Er(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~Tr(e,`stretch`,0)?ci(H(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return H(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return ur+n+`:`+r+s+(i?ur+n+`-span:`+(a?o:o-+r)+s:``)+e});case 4949:if(Er(e,t+6)===121)return H(e,`:`,`:`+V)+e;break;case 6444:switch(Er(e,Er(e,14)===45?18:11)){case 120:return H(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+V+(Er(e,14)===45?`inline-`:``)+`box$3$1`+V+`$2$3$1`+ur+`$2box$3`)+e;case 100:return H(e,`:`,`:`+ur)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return H(e,`scroll-`,`scroll-snap-`)+e}return e}function li(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function ui(e,t,n,r){switch(e.type){case vr:if(e.children.length)break;case hr:case gr:case mr:return e.return=e.return||e.value;case fr:return``;case _r:return e.return=e.value+`{`+li(e.children,r)+`}`;case pr:if(!Or(e.value=e.props.join(`,`)))return``}return Or(n=li(e.children,r))?e.return=e.value+`{`+n+`}`:``}function di(e){var t=kr(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function fi(e){return function(t){t.root||(t=t.return)&&e(t)}}function pi(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case mr:e.return=ci(e.value,e.length,n);return;case _r:return li([Br(e,{value:H(e.value,`@`,`@`+V)})],r);case pr:if(e.length)return jr(n=e.props,function(t){switch(wr(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:Vr(Br(e,{props:[H(t,/:(read-\w+)/,`:`+dr+`$1`)]})),Vr(Br(e,{props:[t]})),xr(e,{props:Mr(n,r)});break;case`::placeholder`:Vr(Br(e,{props:[H(t,/:(plac\w+)/,`:`+V+`input-$1`)]})),Vr(Br(e,{props:[H(t,/:(plac\w+)/,`:`+dr+`$1`)]})),Vr(Br(e,{props:[H(t,/:(plac\w+)/,ur+`input-$1`)]})),Vr(Br(e,{props:[t]})),xr(e,{props:Mr(n,r)});break}return``})}}var mi=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,hi=`active`,gi=`data-styled-version`,_i=`6.4.0`,vi=`/*!sc*/
`,yi=typeof window<`u`&&typeof document<`u`;function bi(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var xi=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:bi(`REACT_APP_SC_DISABLE_SPEEDY`)??bi(`SC_DISABLE_SPEEDY`)??(typeof process>`u`||!1)),Si=`sc-keyframes-`,Ci={};function wi(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var Ti=new Map,Ei=new Map,Di=1,Oi=e=>{if(Ti.has(e))return Ti.get(e);for(;Ei.has(Di);)Di++;let t=Di++;return Ti.set(e,t),Ei.set(t,e),t},ki=e=>Ei.get(e),Ai=(e,t)=>{Di=t+1,Ti.set(e,t),Ei.set(t,e)},U=Object.freeze([]),ji=Object.freeze({});function Mi(e,t,n=ji){return e.theme!==n.theme&&e.theme||t||n.theme}var Ni=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Pi=/(^-|-$)/g;function Fi(e){return e.replace(Ni,`-`).replace(Pi,``)}var Ii=/(a)(d)/gi,Li=e=>String.fromCharCode(e+(e>25?39:97));function Ri(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=Li(t%52)+n;return(Li(t%52)+n).replace(Ii,`$1-$2`)}var zi=5381,Bi=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},Vi=e=>Bi(zi,e);function Hi(e){return Ri(Vi(e)>>>0)}function Ui(e){return e.displayName||e.name||`Component`}function Wi(e){return typeof e==`string`&&!0}function Gi(e){return Wi(e)?`styled.${e}`:`Styled(${Ui(e)})`}var Ki=Symbol.for(`react.memo`),qi=Symbol.for(`react.forward_ref`),Ji={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Yi={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Xi={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Zi={[qi]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Ki]:Xi};function Qi(e){return(`type`in(t=e)&&t.type.$$typeof)===Ki?Xi:`$$typeof`in e?Zi[e.$$typeof]:Ji;var t}var $i=Object.defineProperty,ea=Object.getOwnPropertyNames,ta=Object.getOwnPropertySymbols,na=Object.getOwnPropertyDescriptor,ra=Object.getPrototypeOf,ia=Object.prototype;function aa(e,t,n){if(typeof t!=`string`){let r=ra(t);r&&r!==ia&&aa(e,r,n);let i=ea(t).concat(ta(t)),a=Qi(e),o=Qi(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in Yi||n&&n[s]||o&&s in o||a&&s in a)){let n=na(t,s);try{$i(e,s,n)}catch{}}}}return e}function oa(e){return typeof e==`function`}function sa(e){return typeof e==`object`&&`styledComponentId`in e}function ca(e,t){return e&&t?e+` `+t:e||t||``}function la(e,t){return e.join(t||``)}function ua(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function da(e,t,n=!1){if(!n&&!ua(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=da(e[n],t[n]);else if(ua(t))for(let n in t)e[n]=da(e[n],t[n]);return e}function fa(e,t){Object.defineProperty(e,`toString`,{value:t})}var pa=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if(r<<=1,r<0)throw wi(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+vi;return t}},ma=`style[${mi}][${gi}="${_i}"]`,ha=RegExp(`^${mi}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),ga=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,_a=e=>{if(!e)return document;if(ga(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(ga(t))return t}return document},va=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},ya=(e,t)=>{let n=(t.textContent??``).split(vi),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(ha);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(Ai(n,t),va(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},ba=e=>{let t=_a(e.options.target).querySelectorAll(ma);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute(mi)!==hi&&(ya(e,r),r.parentNode&&r.parentNode.removeChild(r))}},xa=!1;function Sa(){if(!1!==xa)return xa;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return xa=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return xa=t.getAttribute(`content`)||void 0}return xa=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var Ca=(e,t)=>{let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${mi}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute(mi,hi),i.setAttribute(gi,_i);let s=t||Sa();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},wa=class{constructor(e,t){this.element=Ca(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw wi(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},Ta=class{constructor(e,t){this.element=Ca(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},Ea=yi,Da={isServer:!yi,useCSSOMInjection:!xi},Oa=class e{static registerId(e){return Oi(e)}constructor(e=ji,t={},n){this.options=Object.assign(Object.assign({},Da),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&yi&&Ea&&(Ea=!1,ba(this)),fa(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=ki(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=mi+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&yi&&ba(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&yi&&t.target!==this.options.target&&_a(this.options.target)!==_a(t.target)&&ba(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new wa(t,n):new Ta(t,n))(this.options),new pa(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){Oi(e),e.startsWith(Si)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(Oi(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(Oi(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},ka=new WeakSet,Aa={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function ja(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||e in Aa||e.startsWith(`--`)?String(t).trim():t+`px`}var Ma=e=>e>=`A`&&e<=`Z`;function Na(e){let t=``;for(let n=0;n<e.length;n++){let r=e[n];if(n===1&&r===`-`&&e[0]===`-`)return e;Ma(r)?t+=`-`+r.toLowerCase():t+=r}return t.startsWith(`ms-`)?`-`+t:t}var Pa=Symbol.for(`sc-keyframes`);function Fa(e){return typeof e==`object`&&!!e&&Pa in e}function Ia(e){return oa(e)&&!(e.prototype&&e.prototype.isReactComponent)}var La=e=>e==null||!1===e||e===``,Ra=Symbol.for(`react.client.reference`);function za(e){return e.$$typeof===Ra}var Ba=e=>{let t=[];for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!La(r)&&(Array.isArray(r)&&ka.has(r)||oa(r)?t.push(Na(n)+`:`,r,`;`):ua(r)?t.push(n+` {`,...Ba(r),`}`):t.push(Na(n)+`: `+ja(n,r)+`;`))}return t};function Va(e,t,n,r,i=[]){if(La(e))return i;let a=typeof e;if(a===`string`)return i.push(e),i;if(a===`function`)return za(e)?i:Ia(e)&&t?Va(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)Va(e[a],t,n,r,i);return i}if(sa(e))return i.push(`.${e.styledComponentId}`),i;if(Fa(e))return n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i;if(za(e))return i;if(ua(e)){let t=Ba(e);for(let e=0;e<t.length;e++)i.push(t[e]);return i}return i.push(e.toString()),i}var Ha=Vi(_i),Ua=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=Bi(Ha,t),this.baseStyle=n,Oa.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a)if(Ia(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=la(Va(r,e,t,n)))}else i+=la(Va(a,e,t,n))}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=Ri(Bi(Bi(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=ca(r,a)}}return r}},Wa=/&/g,Ga=47;function Ka(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function qa(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==Ga||e.charCodeAt(c+1)!==42)if(o)l===42&&e.charCodeAt(c+1)===Ga&&(o=!1,c++);else if(l!==34&&l!==39||Ka(e,c)){if(a===0)if(l===123)i++;else if(l===125){if(i--,i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}else a===0?a=l:a===l&&(a=0);else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function Ja(e,t){for(let n=0;n<e.length;n++){let r=e[n];if(r.type===`rule`){r.value=t+` `+r.value,r.value=r.value.replaceAll(`,`,`,`+t+` `);let e=r.props,n=[];for(let r=0;r<e.length;r++)n[r]=t+` `+e[r];r.props=n}Array.isArray(r.children)&&r.type!==`@keyframes`&&(r.children=Ja(r.children,t))}return e}function Ya({options:e=ji,plugins:t=U}=ji){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(Wa,r).replace(i,a))}),e.prefix&&o.push(pi),o.push(ui);let s=[],c=di(o.concat(fi(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return qa(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||Ka(e,o))if(s===0)if(t===Ga&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==Ga);)o++;o+=2}else if(t!==40)if(t!==41)if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===Ga)i+=e.substring(a,o),o+=2,a=o,u=!0;else if(t===Ga&&o+1<r&&e.charCodeAt(o+1)===Ga){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++;else c>0&&c--,o++;else c++,o++;else o++;else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:qa(i)):l===0?e:qa(e)}(t),d=ri(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=Ja(d,e.namespace)),s=[],li(d,c),s},u=e,d=zi;for(let e=0;e<t.length;e++)t[e].name||wi(15),d=Bi(d,t[e].name);return u!=null&&u.namespace&&(d=Bi(d,u.namespace)),u!=null&&u.prefix&&(d=Bi(d,`p`)),l.hash=d===zi?``:d.toString(),l}var Xa=new Oa,Za=Ya(),Qa=x.createContext({shouldForwardProp:void 0,styleSheet:Xa,stylis:Za,stylisPlugins:void 0});Qa.Consumer;function $a(){return x.useContext(Qa)}var eo=x.createContext(void 0);eo.Consumer;function to(e){let t=x.useContext(eo),n=x.useMemo(()=>function(e,t){if(!e)throw wi(14);if(oa(e))return e(t);if(Array.isArray(e)||typeof e!=`object`)throw wi(8);return t?Object.assign(Object.assign({},t),e):e}(e.theme,t),[e.theme,t]);return e.children?x.createElement(eo.Provider,{value:n},e.children):null}var no=Object.prototype.hasOwnProperty,ro={};function io(e,t){let n=typeof e==`string`?Fi(e):`sc`;ro[n]=(ro[n]||0)+1;let r=n+`-`+Hi(_i+n+ro[n]);return t?t+`-`+r:r}function ao(e,t,n){let r=sa(e),i=e,a=!Wi(e),{attrs:o=U,componentId:s=io(t.displayName,t.parentComponentId),displayName:c=Gi(e)}=t,l=t.displayName&&t.componentId?Fi(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new Ua(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=x.useContext(eo),u=$a(),d=e.shouldForwardProp||u.shouldForwardProp,f=Mi(t,l,a)||ji,p,m;{let e=x.useRef(null),n=e.current;if(n!==null&&n[1]===f&&n[2]===u.styleSheet&&n[3]===u.stylis&&n[7]===i&&function(e,t,n){let r=e,i=t,a=0;for(let e in i)if(no.call(i,e)&&(a++,r[e]!==i[e]))return!1;return a===n}(n[0],t,n[4]))p=n[5],m=n[6];else{p=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=e.length>1;for(let n=0;n<e.length;n++){let a=e[n],o=oa(a)?a(i?Object.assign({},r):r):a;for(let e in o)e===`className`?r.className=ca(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):e in t&&t[e]===void 0||(r[e]=o[e])}return`className`in t&&typeof t.className==`string`&&(r.className=ca(r.className,t.className)),r}(r,t,f),m=function(e,t,n,r){return e.generateAndInjectStyles(t,n,r)}(i,p,u.styleSheet,u.stylis);let n=0;for(let e in t)no.call(t,e)&&n++;e.current=[t,f,u.styleSheet,u.stylis,n,p,m,i]}}let h=p.as||c,g=function(e,t,n,r){let i={};for(let a in e)e[a]===void 0||a[0]===`$`||a===`as`||a===`theme`&&e.theme===n||(a===`forwardedAs`?i.as=e.forwardedAs:r&&!r(a,t)||(i[a]=e[a]));return i}(p,h,f,d),_=ca(o,s);return m&&(_+=` `+m),p.className&&(_+=` `+p.className),g[Wi(h)&&h.includes(`-`)?`class`:`className`]=_,n&&(g.ref=n),(0,x.createElement)(h,g)}(m,e,t)}p.displayName=c;let m=x.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?ca(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,`defaultProps`,{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)da(e,n,!0);return e}({},i.defaultProps,e):e}}),fa(m,()=>`.${m.styledComponentId}`),a&&aa(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var oo=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function so(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var co=e=>(ka.add(e),e);function W(e,...t){if(oa(e)||ua(e))return co(Va(so(U,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?Va(n):co(Va(so(n,t)))}function lo(e,t,n=ji){if(!t)throw wi(1,t);let r=(r,...i)=>e(t,n,W(r,...i));return r.attrs=r=>lo(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>lo(e,t,Object.assign(Object.assign({},n),r)),r}var uo=e=>lo(ao,e),G=uo;oo.forEach(e=>{G[e]=uo(e)});var fo=class{constructor(e,t){this.instanceRules=new Map,this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(oa(n)&&!sa(n))return!1}return!0}(e),Oa.registerId(this.componentId)}removeStyles(e,t){this.instanceRules.delete(e),this.rebuildGroup(t)}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))this.instanceRules.has(e)||this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.instanceRules.get(e);if(this.computeRules(e,t,n,r),!n.server&&a){let t=a.rules,n=this.instanceRules.get(e).rules;if(t.length===n.length){let e=!0;for(let r=0;r<t.length;r++)if(t[r]!==n[r]){e=!1;break}if(e)return}}this.rebuildGroup(n)}computeRules(e,t,n,r){let i=la(Va(this.rules,t,n,r)),a={name:this.componentId+e,rules:r(i,``)};return this.instanceRules.set(e,a),a}rebuildGroup(e){let t=this.componentId;e.clearRules(t);for(let n of this.instanceRules.values())e.insertRules(t,n.name,n.rules)}};function po(e,...t){let n=W(e,...t),r=`sc-global-${Hi(JSON.stringify(n))}`,i=new fo(n,r),a=e=>{let t=$a(),n=x.useContext(eo),a;{let e=x.useRef(null);e.current===null&&(e.current=t.styleSheet.allocateGSInstance(r)),a=e.current}t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis);{let s=i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i],c=x.useRef(i);x.useLayoutEffect(()=>(t.styleSheet.server||(c.current!==i&&(t.styleSheet.clearRules(r),c.current=i),o(a,e,t.styleSheet,n,t.stylis)),()=>{i.removeStyles(a,t.styleSheet)}),s)}return t.styleSheet.server&&i.instanceRules.delete(a),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,Ci,n,o);else{let s=Object.assign(Object.assign({},t),{theme:Mi(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return x.memo(a)}var mo,ho=class{constructor(e,t){this[mo]=!0,this.inject=(e,t=Za)=>{let n=this.getName(t);if(!e.hasNameForId(this.id,n)){let r=t(this.rules,n,`@keyframes`);e.insertRules(this.id,n,r)}},this.name=e,this.id=Si+e,this.rules=t,Oi(this.id),fa(this,()=>{throw wi(12,String(this.name))})}getName(e=Za){return e.hash?this.name+Ri(e.hash>>>0):this.name}};function go(e,...t){let n=la(W(e,...t));return new ho(Hi(n),n)}mo=Pa,`${mi}`,`${mi}`,`${mi}`;var _o=`https://ichnahhkdperxyydzgnr.supabase.co`,vo=`sb_publishable_yqd2XD_b5tcv0yRkB5JSGQ_IomVllB5`,yo=`kinoohota.auth.session`,bo=!!vo,xo=async(e,t)=>{let n=await fetch(`${_o}/auth/v1/${e}`,{...t,headers:{apikey:vo,"Content-Type":`application/json`,...t.headers}}).catch(()=>{throw Error(`Ошибка авторизации. Обратитесь к администратору`)}),r=await n.json().catch(()=>({}));if(!n.ok)throw Error(`Неверный логин или пароль`);return r},So=e=>typeof e==`object`&&!!e&&`access_token`in e&&typeof e.access_token==`string`&&`refresh_token`in e&&typeof e.refresh_token==`string`&&`expires_at`in e&&typeof e.expires_at==`number`,Co=e=>{if(typeof e!=`object`||!e)throw Error(`Некорректный ответ сервера`);let t=e,n={access_token:t.access_token,refresh_token:t.refresh_token,expires_at:typeof t.expires_at==`number`?t.expires_at:Math.floor(Date.now()/1e3)+Number(t.expires_in??3600)};if(!So(n))throw Error(`Некорректный ответ сервера`);return localStorage.setItem(yo,JSON.stringify(n)),n},wo=()=>{try{let e=localStorage.getItem(yo),t=e?JSON.parse(e):null;return So(t)?t:null}catch{return null}},To=async(e,t)=>{if(e.trim().toLowerCase()!==`kinohost`)throw Error(`Неверный логин или пароль`);return Co(await xo(`token?grant_type=password`,{method:`POST`,body:JSON.stringify({email:`kinohost@example.com`,password:t})}))},Eo=async e=>Co(await xo(`token?grant_type=refresh_token`,{method:`POST`,body:JSON.stringify({refresh_token:e})})),Do=async e=>{let t=e.expires_at<Date.now()/1e3+60?await Eo(e.refresh_token):e;if(!(await fetch(`${_o}/auth/v1/user`,{headers:{apikey:vo,Authorization:`Bearer ${t.access_token}`}})).ok)throw Error(`Сессия завершена`);return t},Oo=async()=>{let e=wo();localStorage.removeItem(yo),e&&await fetch(`${_o}/auth/v1/logout`,{method:`POST`,headers:{apikey:vo,Authorization:`Bearer ${e.access_token}`}}).catch(()=>void 0)},ko=s((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),K=s(((e,t)=>{t.exports=ko()}))(),Ao=(0,x.createContext)(null),jo=({children:e})=>{let[t,n]=(0,x.useState)(null),[r,i]=(0,x.useState)(!0);return(0,x.useEffect)(()=>{let e=!0;return(async()=>{try{let t=wo();if(t&&bo){let r=await Do(t);e&&n(r)}}catch{e&&await Oo()}finally{e&&i(!1)}})(),()=>{e=!1}},[]),(0,x.useEffect)(()=>{if(!t)return;let e=window.setInterval(async()=>{let e=wo();if(!e){n(null);return}if(!(e.expires_at>Date.now()/1e3+120))try{n(await Eo(e.refresh_token))}catch{await Oo(),n(null)}},3e4);return()=>window.clearInterval(e)},[t]),(0,K.jsx)(Ao.Provider,{value:{loading:r,authenticated:!!t,login:async(e,t)=>n(await To(e,t)),logout:async()=>{n(null),await Oo()}},children:e})},Mo=()=>{let e=(0,x.useContext)(Ao);if(!e)throw Error(`AuthProvider missing`);return e},No=G.main`min-height:100vh;display:grid;place-items:center;padding:24px;background:${({theme:e})=>e.colors.background};`,Po=G.form`width:min(100%,400px);display:grid;gap:18px;padding:36px;border:1px solid ${({theme:e})=>e.colors.border};border-radius:20px;background:${({theme:e})=>e.colors.surface};box-shadow:0 18px 48px #0002;`,Fo=G.input`width:100%;box-sizing:border-box;padding:13px 15px;border:1px solid ${({theme:e})=>e.colors.border};border-radius:10px;background:${({theme:e})=>e.colors.surfaceAlt};color:${({theme:e})=>e.colors.text};font:inherit;`,Io=G.button`padding:14px;border:0;border-radius:10px;background:#e7b24e;color:#1c1820;font:inherit;font-weight:700;cursor:pointer;:disabled{opacity:.5;cursor:wait;}`,Lo=()=>{let{login:e}=Mo(),[t,n]=(0,x.useState)(``),[r,i]=(0,x.useState)(``),[a,o]=(0,x.useState)(!1),[s,c]=(0,x.useState)(``);return(0,K.jsx)(No,{children:(0,K.jsxs)(Po,{onSubmit:async n=>{n.preventDefault(),c(``),o(!0);try{await e(t,r)}catch(e){c(e instanceof Error?e.message:`Не удалось войти`)}finally{o(!1)}},children:[(0,K.jsx)(`h1`,{style:{margin:0,textAlign:`center`},children:`КиноОхота`}),(0,K.jsx)(`p`,{style:{margin:0,textAlign:`center`},children:`Вход для ведущих`}),(0,K.jsxs)(`label`,{children:[`Логин`,(0,K.jsx)(Fo,{autoComplete:`username`,value:t,onChange:e=>n(e.target.value),required:!0})]}),(0,K.jsxs)(`label`,{children:[`Пароль`,(0,K.jsx)(Fo,{type:`password`,autoComplete:`current-password`,value:r,onChange:e=>i(e.target.value),required:!0})]}),!bo&&(0,K.jsx)(`p`,{role:`alert`,children:`Не заданы настройки Supabase (VITE_SUPABASE_URL и VITE_SUPABASE_PUBLISHABLE_KEY)`}),s&&(0,K.jsx)(`p`,{role:`alert`,style:{color:`#e66b6b`,margin:0},children:s}),(0,K.jsx)(Io,{disabled:a||!bo,children:a?`Входим…`:`Войти`})]})})},Ro=F.withTypes(),q=R.withTypes(),zo=ie.withTypes(),Bo=G.div`min-height: 100vh;`,Vo=G.header`position:sticky;top:0;z-index:10;display:flex;justify-content:space-between;gap:14px;align-items:center;height:60px;box-sizing:border-box;padding:0 20px;border-bottom:1px solid ${({theme:e})=>e.colors.border};background:${({theme:e})=>e.colors.surface};box-shadow:0 8px 20px rgba(0,0,0,.08);`,Ho=G.div`display:flex;gap:18px;align-items:center;flex-wrap:wrap;`,Uo=G.div`display:flex;align-items:center;gap:8px;position:relative;z-index:1;`,Wo=G.div`position:absolute;left:50%;transform:translateX(-50%);max-width:45%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;font-size:${({$game:e})=>e?`clamp(22px, 1.5vw, 28px)`:`18px`};font-weight:${({$game:e})=>e?500:800};color:${({theme:e})=>e.colors.text};pointer-events:none;@media(max-width:900px){font-size:${({$game:e})=>e?`18px`:`14px`};max-width:35%;}`,Go=G.button`padding:0;border:none;background:transparent;color:${({theme:e})=>e.colors.text};font-size:24px;font-weight:800;cursor:pointer;`,Ko=G.div`display:flex;gap:8px;flex-wrap:wrap;`,qo=G.button`min-height:36px;padding:0 14px;border:1px solid ${({theme:e})=>e.colors.border};border-radius:11px;background:${({theme:e})=>e.colors.surfaceAlt};color:${({theme:e})=>e.colors.text};font-weight:600;cursor:pointer;&:disabled{opacity:.45;cursor:not-allowed;}`;G(qo)`border-color:#2f9e62;background:rgba(47,158,98,.2);color:#75d69d;&:hover{background:rgba(47,158,98,.32);}`;var Jo=G(qo)`border-color:#b85c5c;background:rgba(184,92,92,.14);color:#df9292;&:hover{background:rgba(184,92,92,.23);}`,Yo=G.button`height:40px;padding:0 14px;border:1px solid ${({theme:e})=>e.colors.border};border-radius:11px;background:${({theme:e})=>e.colors.surfaceAlt};color:${({theme:e})=>e.colors.text};display:flex;align-items:center;gap:9px;font-weight:600;white-space:nowrap;cursor:pointer;svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}&:hover{background:${({theme:e})=>e.colors.accentSoft};}`,Xo=G(Yo)`svg{width:22px;height:22px;}`,Zo=G.button`width:40px;height:36px;padding:0;border:1px solid ${({theme:e})=>e.colors.border};border-radius:11px;background:${({theme:e})=>e.colors.surfaceAlt};color:${({theme:e})=>e.colors.text};display:grid;place-items:center;cursor:pointer;svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}&:hover{background:${({theme:e})=>e.colors.accentSoft};}`,Qo=G.button`position:relative;width:68px;height:36px;padding:3px;border:1px solid ${({theme:e})=>e.colors.border};border-radius:999px;background:${({theme:e})=>e.colors.surfaceAlt};color:${({theme:e})=>e.colors.text};cursor:pointer;display:flex;align-items:center;justify-content:space-between;`,$o=G.span`position:relative;z-index:1;width:28px;height:28px;display:grid;place-items:center;font-size:15px;`,es=G.span`position:absolute;top:3px;left:${({$dark:e})=>e?`35px`:`3px`};width:28px;height:28px;border-radius:50%;background:${({theme:e})=>e.colors.accentSoft};border:1px solid ${({theme:e})=>e.colors.accent};transition:left .2s ease;`,ts=G.main`padding:28px;`,ns=G.div`position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:20px;background:rgba(0,0,0,.58);backdrop-filter:blur(4px);`,rs=G.div`width:min(420px,100%);padding:24px;border:1px solid ${({theme:e})=>e.colors.border};border-radius:18px;background:${({theme:e})=>e.colors.surface};box-shadow:0 20px 60px rgba(0,0,0,.35);`,is=G.h3`margin:0;font-size:20px;line-height:1.4;color:${({theme:e})=>e.colors.text};`,as=G.div`display:flex;justify-content:flex-end;gap:10px;margin-top:22px;`,os=G.button`min-width:88px;min-height:40px;padding:0 16px;border:1px solid ${({theme:e})=>e.colors.border};border-radius:12px;background:${({theme:e})=>e.colors.surfaceAlt};color:${({theme:e})=>e.colors.text};font-weight:600;cursor:pointer;`,ss=G(os)`border-color:#b85c5c;background:#b85c5c;color:#fff;&:hover{background:#9f4f4f;border-color:#9f4f4f;}`,cs=G.div`position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.42);backdrop-filter:blur(2px);`,ls=G.aside`position:fixed;z-index:91;top:0;right:0;width:max-content;max-width:94vw;height:100vh;box-sizing:border-box;padding:24px;background:${({theme:e})=>e.colors.surface};border-left:1px solid ${({theme:e})=>e.colors.border};box-shadow:-18px 0 48px rgba(0,0,0,.28);overflow:auto;`,us=G.div`display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:24px;`,ds=G.h2`margin:0;font-size:26px;color:${({theme:e})=>e.colors.text};`,fs=G.button`width:40px;height:40px;padding:0;border:1px solid ${({theme:e})=>e.colors.border};border-radius:12px;background:${({theme:e})=>e.colors.surfaceAlt};color:${({theme:e})=>e.colors.text};font-family:Arial,sans-serif;font-size:22px;font-weight:400;line-height:40px;text-align:center;cursor:pointer;`,ps=G.div`--author-card-width:240px;display:grid;grid-template-columns:repeat(3,var(--author-card-width));grid-auto-rows:1fr;align-items:stretch;gap:14px;justify-content:start;@media(max-width:760px){grid-template-columns:repeat(2,var(--author-card-width));}@media(max-width:520px){grid-template-columns:var(--author-card-width);}`,ms=G.div`width:240px;min-width:240px;min-height:145px;box-sizing:border-box;padding:16px;border:1px solid ${({theme:e,$borderColor:t})=>t??e.colors.border};border-radius:14px;background:${({theme:e})=>e.colors.surfaceAlt};`,hs=G.div`margin-bottom:12px;font-size:17px;font-weight:800;color:${({theme:e})=>e.colors.text};white-space:normal;overflow-wrap:anywhere;`,gs=G.div`display:flex;flex-direction:column;align-items:flex-start;gap:7px;`,_s=G.span`color:${({theme:e})=>e.colors.text};font-size:14px;line-height:1.4;font-weight:500;white-space:nowrap;`,vs=G.div`padding:20px;border:1px dashed ${({theme:e})=>e.colors.border};border-radius:14px;color:${({theme:e})=>e.colors.text};text-align:center;`,ys=G.div`
  position: relative;
`,bs=G(Yo)`
  width: 40px;
  padding: 0;
  justify-content: center;
`,xs=G.div`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  display: grid;
  gap: 4px;
  width: max-content;
  padding: 6px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: ${({theme:e})=>e.colors.surface};
  box-shadow: 0 8px 24px rgba(0, 0, 0, .24);

  button {
    justify-content: flex-start;
    border-color: transparent;
    background: transparent;
  }
  button:hover:not(:disabled), button:focus-visible {
    background: ${({theme:e})=>e.colors.accentSoft};
  }
`;function Ss({children:e}){let[t,n]=(0,x.useState)(!1),r=(0,x.useRef)(null),i=(0,x.useRef)(null),a=(0,x.useId)();return(0,x.useEffect)(()=>{if(!t)return;let e=e=>{e.target instanceof Node&&!r.current?.contains(e.target)&&n(!1)};return document.addEventListener(`pointerdown`,e),()=>document.removeEventListener(`pointerdown`,e)},[t]),(0,K.jsxs)(ys,{ref:r,onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||n(!1)},onKeyDown:e=>{t&&e.key===`Escape`&&(e.stopPropagation(),n(!1),i.current?.focus())},children:[(0,K.jsx)(bs,{type:`button`,ref:i,"aria-label":`Действия со сценарием`,title:`Действия со сценарием`,"aria-expanded":t,"aria-controls":t?a:void 0,onClick:()=>n(e=>!e),children:(0,K.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,K.jsx)(`path`,{d:`M3 6h18M3 12h18M3 18h18`})})}),t&&(0,K.jsx)(xs,{id:a,onClick:e=>{e.target instanceof Element&&e.target.closest(`button:not(:disabled)`)&&(n(!1),i.current?.focus())},children:e})]})}var Cs={"minus-30":{kind:`time`,amount:30,title:`Минус 30 секунд`},"ban-x2":{kind:`ban`,amount:2,title:`Запрет X2`},"plus-2-points":{kind:`points`,amount:2,title:`Плюс 2 балла`},"plus-2-questions":{kind:`questions`,amount:2,title:`Плюс 2 вопроса`},"ban-x3":{kind:`ban`,amount:3,title:`Запрет X3`},"plus-3-points":{kind:`points`,amount:3,title:`Плюс 3 балла`},"plus-3-questions":{kind:`questions`,amount:3,title:`Плюс 3 вопроса`}},ws=Object.keys(Cs).map(e=>({id:e,...Cs[e]})),Ts=[`ban-x2`,`plus-2-points`,`plus-2-questions`];function Es(e,t){let n=e.find(e=>Cs[e]?.kind===t);return n?Cs[n].amount:0}var Ds=e=>Es(e,`questions`)===3?3:2;function Os(e,t){if(!Object.hasOwn(Cs,t))return;let n=e.findIndex(e=>Cs[e].kind===Cs[t].kind);n>=0?e[n]=t:e.length<3&&e.push(t)}function ks({id:e}){let{kind:t,amount:n,title:r}=Cs[e];if(t===`time`)return(0,K.jsx)(`span`,{role:`img`,"aria-label":r,children:`⏱️`});let i=n===3?11:13;return(0,K.jsx)(`svg`,{role:`img`,"aria-label":r,width:`1.62em`,height:`1.48em`,viewBox:`0 0 ${32+(n-1)*i} ${32+(n-1)*5}`,style:{verticalAlign:`middle`},children:Array.from({length:n},(e,n)=>(0,K.jsxs)(`g`,{transform:`translate(${n*i} ${n*5})`,strokeLinejoin:`round`,children:[t===`ban`&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`circle`,{cx:`16`,cy:`16`,r:`15`,fill:`#fff5f7`,stroke:`#812139`}),(0,K.jsx)(`circle`,{cx:`16`,cy:`16`,r:`12.8`,fill:`none`,stroke:`#ff4866`,strokeWidth:`3.6`}),(0,K.jsx)(`path`,{d:`M7 7L25 25`,stroke:`#ff4866`,strokeWidth:`3.6`})]}),t===`points`&&(0,K.jsx)(`path`,{d:`M16 2L20.5 11 30 12.5 23 19.5 25 29 16 24.5 7 29 9 19.5 2 12.5 11.5 11Z`,fill:`#ffda45`,stroke:`#c37a12`,strokeWidth:`2`}),t===`questions`&&(0,K.jsx)(`path`,{d:`M9 10C9 1 24 1 24 10C24 16 16 15 16 21M16 28v.1`,stroke:`#ff4768`,strokeWidth:`5.6`,strokeLinecap:`round`,fill:`none`,style:{filter:`drop-shadow(-1px 1px 1px #681832)`}})]},n))})}function As(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var js=typeof Symbol==`function`&&Symbol.observable||`@@observable`,Ms=()=>Math.random().toString(36).substring(7).split(``).join(`.`),Ns={INIT:`@@redux/INIT${Ms()}`,REPLACE:`@@redux/REPLACE${Ms()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${Ms()}`};function Ps(e){if(typeof e!=`object`||!e)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function Fs(e,t,n){if(typeof e!=`function`)throw Error(As(2));if(typeof t==`function`&&typeof n==`function`||typeof n==`function`&&typeof arguments[3]==`function`)throw Error(As(0));if(typeof t==`function`&&n===void 0&&(n=t,t=void 0),n!==void 0){if(typeof n!=`function`)throw Error(As(1));return n(Fs)(e,t)}let r=e,i=t,a=new Map,o=a,s=0,c=!1;function l(){o===a&&(o=new Map,a.forEach((e,t)=>{o.set(t,e)}))}function u(){if(c)throw Error(As(3));return i}function d(e){if(typeof e!=`function`)throw Error(As(4));if(c)throw Error(As(5));let t=!0;l();let n=s++;return o.set(n,e),function(){if(t){if(c)throw Error(As(6));t=!1,l(),o.delete(n),a=null}}}function f(e){if(!Ps(e))throw Error(As(7));if(e.type===void 0)throw Error(As(8));if(typeof e.type!=`string`)throw Error(As(17));if(c)throw Error(As(9));try{c=!0,i=r(i,e)}finally{c=!1}return(a=o).forEach(e=>{e()}),e}function p(e){if(typeof e!=`function`)throw Error(As(10));r=e,f({type:Ns.REPLACE})}function m(){let e=d;return{subscribe(t){if(typeof t!=`object`||!t)throw Error(As(11));function n(){let e=t;e.next&&e.next(u())}return n(),{unsubscribe:e(n)}},[js](){return this}}}return f({type:Ns.INIT}),{dispatch:f,subscribe:d,getState:u,replaceReducer:p,[js]:m}}function Is(e){Object.keys(e).forEach(t=>{let n=e[t];if(n(void 0,{type:Ns.INIT})===void 0)throw Error(As(12));if(n(void 0,{type:Ns.PROBE_UNKNOWN_ACTION()})===void 0)throw Error(As(13))})}function Ls(e){let t=Object.keys(e),n={};for(let r=0;r<t.length;r++){let i=t[r];typeof e[i]==`function`&&(n[i]=e[i])}let r=Object.keys(n),i;try{Is(n)}catch(e){i=e}return function(e={},t){if(i)throw i;let a=!1,o={};for(let i=0;i<r.length;i++){let s=r[i],c=n[s],l=e[s],u=c(l,t);if(u===void 0)throw t&&t.type,Error(As(14));o[s]=u,a||=u!==l}return a||=r.length!==Object.keys(e).length,a?o:e}}function Rs(...e){return e.length===0?e=>e:e.length===1?e[0]:e.reduce((e,t)=>(...n)=>e(t(...n)))}function zs(...e){return t=>(n,r)=>{let i=t(n,r),a=()=>{throw Error(As(15))},o={getState:i.getState,dispatch:(e,...t)=>a(e,...t)};return a=Rs(...e.map(e=>e(o)))(i.dispatch),{...i,dispatch:a}}}function Bs(e){return Ps(e)&&`type`in e&&typeof e.type==`string`}var Vs=Symbol.for(`immer-nothing`),Hs=Symbol.for(`immer-draftable`),Us=Symbol.for(`immer-state`);function Ws(e,...t){throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var Gs=Object,Ks=Gs.getPrototypeOf,qs=`constructor`,Js=`prototype`,Ys=`configurable`,Xs=`enumerable`,Zs=`writable`,Qs=`value`,$s=e=>!!e&&!!e[Us];function ec(e){return e?rc(e)||uc(e)||!!e[Hs]||!!e[qs]?.[Hs]||dc(e)||fc(e):!1}var tc=Gs[Js][qs].toString(),nc=new WeakMap;function rc(e){if(!e||!pc(e))return!1;let t=Ks(e);if(t===null||t===Gs[Js])return!0;let n=Gs.hasOwnProperty.call(t,qs)&&t[qs];if(n===Object)return!0;if(!mc(n))return!1;let r=nc.get(n);return r===void 0&&(r=Function.toString.call(n),nc.set(n,r)),r===tc}function ic(e,t,n=!0){ac(e)===0?(n?Reflect.ownKeys(e):Gs.keys(e)).forEach(n=>{t(n,e[n],e)}):e.forEach((n,r)=>t(r,n,e))}function ac(e){let t=e[Us];return t?t.type_:uc(e)?1:dc(e)?2:fc(e)?3:0}var oc=(e,t,n=ac(e))=>n===2?e.has(t):Gs[Js].hasOwnProperty.call(e,t),sc=(e,t,n=ac(e))=>n===2?e.get(t):e[t],cc=(e,t,n,r=ac(e))=>{r===2?e.set(t,n):r===3?e.add(n):e[t]=n};function lc(e,t){return e===t?e!==0||1/e==1/t:e!==e&&t!==t}var uc=Array.isArray,dc=e=>e instanceof Map,fc=e=>e instanceof Set,pc=e=>typeof e==`object`,mc=e=>typeof e==`function`,hc=e=>typeof e==`boolean`;function gc(e){let t=+e;return Number.isInteger(t)&&String(t)===e}var _c=e=>e.copy_||e.base_,vc=e=>e.modified_?e.copy_:e.base_;function yc(e,t){if(dc(e))return new Map(e);if(fc(e))return new Set(e);if(uc(e))return Array[Js].slice.call(e);let n=rc(e);if(t===!0||t===`class_only`&&!n){let t=Gs.getOwnPropertyDescriptors(e);delete t[Us];let n=Reflect.ownKeys(t);for(let r=0;r<n.length;r++){let i=n[r],a=t[i];a[Zs]===!1&&(a[Zs]=!0,a[Ys]=!0),(a.get||a.set)&&(t[i]={[Ys]:!0,[Zs]:!0,[Xs]:a[Xs],[Qs]:e[i]})}return Gs.create(Ks(e),t)}else{let t=Ks(e);if(t!==null&&n)return{...e};let r=Gs.create(t);return Gs.assign(r,e)}}function bc(e,t=!1){return Cc(e)||$s(e)||!ec(e)?e:(ac(e)>1&&Gs.defineProperties(e,{set:Sc,add:Sc,clear:Sc,delete:Sc}),Gs.freeze(e),t&&ic(e,(e,t)=>{bc(t,!0)},!1),e)}function xc(){Ws(2)}var Sc={[Qs]:xc};function Cc(e){return e===null||!pc(e)?!0:Gs.isFrozen(e)}var wc=`MapSet`,Tc=`Patches`,Ec=`ArrayMethods`,Dc={};function Oc(e){let t=Dc[e];return t||Ws(0,e),t}var kc=e=>!!Dc[e],Ac,jc=()=>Ac,Mc=(e,t)=>({drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:new Set,processedForPatches_:new Set,mapSetPlugin_:kc(wc)?Oc(wc):void 0,arrayMethodsPlugin_:kc(Ec)?Oc(Ec):void 0});function Nc(e,t){t&&(e.patchPlugin_=Oc(Tc),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function Pc(e){Fc(e),e.drafts_.forEach(Lc),e.drafts_=null}function Fc(e){e===Ac&&(Ac=e.parent_)}var Ic=e=>Ac=Mc(Ac,e);function Lc(e){let t=e[Us];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function Rc(e,t){t.unfinalizedDrafts_=t.drafts_.length;let n=t.drafts_[0];if(e!==void 0&&e!==n){n[Us].modified_&&(Pc(t),Ws(4)),ec(e)&&(e=zc(t,e));let{patchPlugin_:r}=t;r&&r.generateReplacementPatches_(n[Us].base_,e,t)}else e=zc(t,n);return Bc(t,e,!0),Pc(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e===Vs?void 0:e}function zc(e,t){if(Cc(t))return t;let n=t[Us];if(!n)return Jc(t,e.handledSet_,e);if(!Hc(n,e))return t;if(!n.modified_)return n.base_;if(!n.finalized_){let{callbacks_:t}=n;if(t)for(;t.length>0;)t.pop()(e);Kc(n,e)}return n.copy_}function Bc(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&bc(t,n)}function Vc(e){e.finalized_=!0,e.scope_.unfinalizedDrafts_--}var Hc=(e,t)=>e.scope_===t,Uc=[];function Wc(e,t,n,r){let i=_c(e),a=e.type_;if(r!==void 0&&sc(i,r,a)===t){cc(i,r,n,a);return}if(!e.draftLocations_){let t=e.draftLocations_=new Map;ic(i,(e,n)=>{if($s(n)){let r=t.get(n)||[];r.push(e),t.set(n,r)}})}let o=e.draftLocations_.get(t)??Uc;for(let e of o)cc(i,e,n,a)}function Gc(e,t,n){e.callbacks_.push(function(r){let i=t;if(!i||!Hc(i,r))return;r.mapSetPlugin_?.fixSetContents(i);let a=vc(i);Wc(e,i.draft_??i,a,n),Kc(i,r)})}function Kc(e,t){if(e.modified_&&!e.finalized_&&(e.type_===3||e.type_===1&&e.allIndicesReassigned_||(e.assigned_?.size??0)>0)){let{patchPlugin_:n}=t;if(n){let r=n.getPath(e);r&&n.generatePatches_(e,r,t)}Vc(e)}}function qc(e,t,n){let{scope_:r}=e;if($s(n)){let i=n[Us];Hc(i,r)&&i.callbacks_.push(function(){nl(e),Wc(e,n,vc(i),t)})}else ec(n)&&e.callbacks_.push(function(){let i=_c(e);e.type_===3?i.has(n)&&Jc(n,r.handledSet_,r):sc(i,t,e.type_)===n&&r.drafts_.length>1&&(e.assigned_.get(t)??!1)===!0&&e.copy_&&Jc(sc(e.copy_,t,e.type_),r.handledSet_,r)})}function Jc(e,t,n){return!n.immer_.autoFreeze_&&n.unfinalizedDrafts_<1||$s(e)||t.has(e)||!ec(e)||Cc(e)?e:(t.add(e),ic(e,(r,i)=>{if($s(i)){let t=i[Us];Hc(t,n)&&(cc(e,r,vc(t),e.type_),Vc(t))}else ec(i)&&Jc(i,t,n)}),e)}function Yc(e,t){let n=uc(e),r={type_:+!!n,scope_:t?t.scope_:jc(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0},i=r,a=Xc;n&&(i=[r],a=Zc);let{revoke:o,proxy:s}=Proxy.revocable(i,a);return r.draft_=s,r.revoke_=o,[s,r]}var Xc={get(e,t){if(t===Us)return e;let n=e.scope_.arrayMethodsPlugin_,r=e.type_===1&&typeof t==`string`;if(r&&n?.isArrayOperationMethod(t))return n.createMethodInterceptor(e,t);let i=_c(e);if(!oc(i,t,e.type_))return $c(e,i,t);let a=i[t];if(e.finalized_||!ec(a)||r&&e.operationMethod&&n?.isMutatingArrayMethod(e.operationMethod)&&gc(t))return a;if(a===Qc(e.base_,t)){nl(e);let n=e.type_===1?+t:t,r=il(e.scope_,a,e,n);return e.copy_[n]=r}return a},has(e,t){return t in _c(e)},ownKeys(e){return Reflect.ownKeys(_c(e))},set(e,t,n){let r=el(_c(e),t);if(r?.set)return r.set.call(e.draft_,n),!0;if(!e.modified_){let r=Qc(_c(e),t),i=r?.[Us];if(i&&i.base_===n)return e.copy_[t]=n,e.assigned_.set(t,!1),!0;if(lc(n,r)&&(n!==void 0||oc(e.base_,t,e.type_)))return!0;nl(e),tl(e)}return e.copy_[t]===n&&(n!==void 0||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])?!0:(e.copy_[t]=n,e.assigned_.set(t,!0),qc(e,t,n),!0)},deleteProperty(e,t){return nl(e),Qc(e.base_,t)!==void 0||t in e.base_?(e.assigned_.set(t,!1),tl(e)):e.assigned_.delete(t),e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){let n=_c(e),r=Reflect.getOwnPropertyDescriptor(n,t);return r&&{[Zs]:!0,[Ys]:e.type_!==1||t!==`length`,[Xs]:r[Xs],[Qs]:n[t]}},defineProperty(){Ws(11)},getPrototypeOf(e){return Ks(e.base_)},setPrototypeOf(){Ws(12)}},Zc={};for(let e in Xc){let t=Xc[e];Zc[e]=function(){let e=arguments;return e[0]=e[0][0],t.apply(this,e)}}Zc.deleteProperty=function(e,t){return Zc.set.call(this,e,t,void 0)},Zc.set=function(e,t,n){return Xc.set.call(this,e[0],t,n,e[0])};function Qc(e,t){let n=e[Us];return(n?_c(n):e)[t]}function $c(e,t,n){let r=el(t,n);return r?Qs in r?r[Qs]:r.get?.call(e.draft_):void 0}function el(e,t){if(!(t in e))return;let n=Ks(e);for(;n;){let e=Object.getOwnPropertyDescriptor(n,t);if(e)return e;n=Ks(n)}}function tl(e){e.modified_||(e.modified_=!0,e.parent_&&tl(e.parent_))}function nl(e){e.copy_||=(e.assigned_=new Map,yc(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var rl=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(e,t,n)=>{if(mc(e)&&!mc(t)){let n=t;t=e;let r=this;return function(e=n,...i){return r.produce(e,e=>t.call(this,e,...i))}}mc(t)||Ws(6),n!==void 0&&!mc(n)&&Ws(7);let r;if(ec(e)){let i=Ic(this),a=il(i,e,void 0),o=!0;try{r=t(a),o=!1}finally{o?Pc(i):Fc(i)}return Nc(i,n),Rc(r,i)}else if(!e||!pc(e)){if(r=t(e),r===void 0&&(r=e),r===Vs&&(r=void 0),this.autoFreeze_&&bc(r,!0),n){let t=[],i=[];Oc(Tc).generateReplacementPatches_(e,r,{patches_:t,inversePatches_:i}),n(t,i)}return r}else Ws(1,e)},this.produceWithPatches=(e,t)=>{if(mc(e))return(t,...n)=>this.produceWithPatches(t,t=>e(t,...n));let n,r;return[this.produce(e,t,(e,t)=>{n=e,r=t}),n,r]},hc(e?.autoFreeze)&&this.setAutoFreeze(e.autoFreeze),hc(e?.useStrictShallowCopy)&&this.setUseStrictShallowCopy(e.useStrictShallowCopy),hc(e?.useStrictIteration)&&this.setUseStrictIteration(e.useStrictIteration)}createDraft(e){ec(e)||Ws(8),$s(e)&&(e=al(e));let t=Ic(this),n=il(t,e,void 0);return n[Us].isManual_=!0,Fc(t),n}finishDraft(e,t){let n=e&&e[Us];(!n||!n.isManual_)&&Ws(9);let{scope_:r}=n;return Nc(r,t),Rc(void 0,r)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}setUseStrictIteration(e){this.useStrictIteration_=e}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){let r=t[n];if(r.path.length===0&&r.op===`replace`){e=r.value;break}}n>-1&&(t=t.slice(n+1));let r=Oc(Tc).applyPatches_;return $s(e)?r(e,t):this.produce(e,e=>r(e,t))}};function il(e,t,n,r){let[i,a]=dc(t)?Oc(wc).proxyMap_(t,n):fc(t)?Oc(wc).proxySet_(t,n):Yc(t,n);return(n?.scope_??jc()).drafts_.push(i),a.callbacks_=n?.callbacks_??[],a.key_=r,n&&r!==void 0?Gc(n,a,r):a.callbacks_.push(function(e){e.mapSetPlugin_?.fixSetContents(a);let{patchPlugin_:t}=e;a.modified_&&t&&t.generatePatches_(a,[],e)}),i}function al(e){return $s(e)||Ws(10,e),ol(e)}function ol(e){if(!ec(e)||Cc(e))return e;let t=e[Us],n,r=!0;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=yc(e,t.scope_.immer_.useStrictShallowCopy_),r=t.scope_.immer_.shouldUseStrictIteration()}else n=yc(e,!0);return ic(n,(e,t)=>{cc(n,e,ol(t))},r),t&&(t.finalized_=!1),n}var sl=new rl().produce;function cl(e){return({dispatch:t,getState:n})=>r=>i=>typeof i==`function`?i(t,n,e):r(i)}var ll=cl(),ul=cl,dl=typeof window<`u`&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]==`object`?Rs:Rs.apply(null,arguments)};typeof window<`u`&&window.__REDUX_DEVTOOLS_EXTENSION__&&window.__REDUX_DEVTOOLS_EXTENSION__;function fl(e,t){function n(...n){if(t){let r=t(...n);if(!r)throw Error(Bl(0));return{type:e,payload:r.payload,...`meta`in r&&{meta:r.meta},...`error`in r&&{error:r.error}}}return{type:e,payload:n[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=t=>Bs(t)&&t.type===e,n}var pl=class e extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,e.prototype)}static get[Symbol.species](){return e}concat(...e){return super.concat.apply(this,e)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new e(...t[0].concat(this)):new e(...t.concat(this))}};function ml(e){return ec(e)?sl(e,()=>{}):e}function hl(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function gl(e){return typeof e==`boolean`}var _l=()=>function(e){let{thunk:t=!0,immutableCheck:n=!0,serializableCheck:r=!0,actionCreatorCheck:i=!0}=e??{},a=new pl;return t&&(gl(t)?a.push(ll):a.push(ul(t.extraArgument))),a},vl=`RTK_autoBatch`,yl=e=>t=>{setTimeout(t,e)},bl=(e={type:`raf`})=>t=>(...n)=>{let r=t(...n),i=!0,a=!1,o=!1,s=new Set,c=e.type===`tick`?queueMicrotask:e.type===`raf`?typeof window<`u`&&window.requestAnimationFrame?window.requestAnimationFrame:yl(10):e.type===`callback`?e.queueNotification:yl(e.timeout),l=()=>{o=!1,a&&(a=!1,s.forEach(e=>e()))};return Object.assign({},r,{subscribe(e){let t=r.subscribe(()=>i&&e());return s.add(e),()=>{t(),s.delete(e)}},dispatch(e){try{return i=!e?.meta?.[vl],a=!i,a&&(o||(o=!0,c(l))),r.dispatch(e)}finally{i=!0}}})},xl=e=>function(t){let{autoBatch:n=!0}=t??{},r=new pl(e);return n&&r.push(bl(typeof n==`object`?n:void 0)),r};function Sl(e){let t=_l(),{reducer:n=void 0,middleware:r,devTools:i=!0,duplicateMiddlewareCheck:a=!0,preloadedState:o=void 0,enhancers:s=void 0}=e||{},c;if(typeof n==`function`)c=n;else if(Ps(n))c=Ls(n);else throw Error(Bl(1));let l;l=typeof r==`function`?r(t):t();let u=Rs;i&&(u=dl({trace:!1,...typeof i==`object`&&i}));let d=xl(zs(...l)),f=typeof s==`function`?s(d):d(),p=u(...f);return Fs(c,o,p)}function Cl(e){let t={},n=[],r,i={addCase(e,n){let r=typeof e==`string`?e:e.type;if(!r)throw Error(Bl(28));if(r in t)throw Error(Bl(29));return t[r]=n,i},addAsyncThunk(e,r){return r.pending&&(t[e.pending.type]=r.pending),r.rejected&&(t[e.rejected.type]=r.rejected),r.fulfilled&&(t[e.fulfilled.type]=r.fulfilled),r.settled&&n.push({matcher:e.settled,reducer:r.settled}),i},addMatcher(e,t){return n.push({matcher:e,reducer:t}),i},addDefaultCase(e){return r=e,i}};return e(i),[t,n,r]}function wl(e){return typeof e==`function`}function Tl(e,t){let[n,r,i]=Cl(t),a;if(wl(e))a=()=>ml(e());else{let t=ml(e);a=()=>t}function o(e=a(),t){let o=[n[t.type],...r.filter(({matcher:e})=>e(t)).map(({reducer:e})=>e)];return o.filter(e=>!!e).length===0&&(o=[i]),o.reduce((e,n)=>{if(n)if($s(e)){let r=n(e,t);return r===void 0?e:r}else if(ec(e))return sl(e,e=>n(e,t));else{let r=n(e,t);if(r===void 0){if(e===null)return e;throw Error(`A case reducer on a non-draftable value must not return undefined`)}return r}return e},e)}return o.getInitialState=a,o}var El=Symbol.for(`rtk-slice-createasyncthunk`);function Dl(e,t){return`${e}/${t}`}function Ol({creators:e}={}){let t=e?.asyncThunk?.[El];return function(e){let{name:n,reducerPath:r=n}=e;if(!n)throw Error(Bl(11));let i=(typeof e.reducers==`function`?e.reducers(jl()):e.reducers)||{},a=Object.keys(i),o={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},s={addCase(e,t){let n=typeof e==`string`?e:e.type;if(!n)throw Error(Bl(12));if(n in o.sliceCaseReducersByType)throw Error(Bl(13));return o.sliceCaseReducersByType[n]=t,s},addMatcher(e,t){return o.sliceMatchers.push({matcher:e,reducer:t}),s},exposeAction(e,t){return o.actionCreators[e]=t,s},exposeCaseReducer(e,t){return o.sliceCaseReducersByName[e]=t,s}};a.forEach(r=>{let a=i[r],o={reducerName:r,type:Dl(n,r),createNotation:typeof e.reducers==`function`};Nl(a)?Fl(o,a,s,t):Ml(o,a,s)});function c(){let[t={},n=[],r=void 0]=typeof e.extraReducers==`function`?Cl(e.extraReducers):[e.extraReducers],i={...t,...o.sliceCaseReducersByType};return Tl(e.initialState,e=>{for(let t in i)e.addCase(t,i[t]);for(let t of o.sliceMatchers)e.addMatcher(t.matcher,t.reducer);for(let t of n)e.addMatcher(t.matcher,t.reducer);r&&e.addDefaultCase(r)})}let l=e=>e,u=new Map,d=new WeakMap,f;function p(e,t){return f||=c(),f(e,t)}function m(){return f||=c(),f.getInitialState()}function h(t,n=!1){function r(e){let i=e[t];return i===void 0&&n&&(i=hl(d,r,m)),i}function i(t=l){return hl(hl(u,n,()=>new WeakMap),t,()=>{let r={};for(let[i,a]of Object.entries(e.selectors??{}))r[i]=kl(a,t,()=>hl(d,t,m),n);return r})}return{reducerPath:t,getSelectors:i,get selectors(){return i(r)},selectSlice:r}}let g={name:n,reducer:p,actions:o.actionCreators,caseReducers:o.sliceCaseReducersByName,getInitialState:m,...h(r),injectInto(e,{reducerPath:t,...n}={}){let i=t??r;return e.inject({reducerPath:i,reducer:p},n),{...g,...h(i,!0)}}};return g}}function kl(e,t,n,r){function i(i,...a){let o=t(i);return o===void 0&&r&&(o=n()),e(o,...a)}return i.unwrapped=e,i}var Al=Ol();function jl(){function e(e,t){return{_reducerDefinitionType:`asyncThunk`,payloadCreator:e,...t}}return e.withTypes=()=>e,{reducer(e){return Object.assign({[e.name](...t){return e(...t)}}[e.name],{_reducerDefinitionType:`reducer`})},preparedReducer(e,t){return{_reducerDefinitionType:`reducerWithPrepare`,prepare:e,reducer:t}},asyncThunk:e}}function Ml({type:e,reducerName:t,createNotation:n},r,i){let a,o;if(`reducer`in r){if(n&&!Pl(r))throw Error(Bl(17));a=r.reducer,o=r.prepare}else a=r;i.addCase(e,a).exposeCaseReducer(t,a).exposeAction(t,o?fl(e,o):fl(e))}function Nl(e){return e._reducerDefinitionType===`asyncThunk`}function Pl(e){return e._reducerDefinitionType===`reducerWithPrepare`}function Fl({type:e,reducerName:t},n,r,i){if(!i)throw Error(Bl(18));let{payloadCreator:a,fulfilled:o,pending:s,rejected:c,settled:l,options:u}=n,d=i(e,a,u);r.exposeAction(t,d),o&&r.addCase(d.fulfilled,o),s&&r.addCase(d.pending,s),c&&r.addCase(d.rejected,c),l&&r.addMatcher(d.settled,l),r.exposeCaseReducer(t,{fulfilled:o||Il,pending:s||Il,rejected:c||Il,settled:l||Il})}function Il(){}var J=`listener`,Ll=`completed`,Y=`cancelled`;`${Y}`,`${Ll}`,`${J}${Y}`,`${J}${Ll}`;var{assign:X}=Object,Z=`listenerMiddleware`,Rl=X(fl(`${Z}/add`),{withTypes:()=>Rl});`${Z}`;var zl=X(fl(`${Z}/remove`),{withTypes:()=>zl});function Bl(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var Vl={strongAssignments:{},cutAssignments:{},currentThemeIndex:0,currentQuestionIndex:0},Hl=(e,t)=>{let n={};return Object.keys(e).forEach(r=>{let i=e[r].filter(e=>e!==t);i.length&&(n[r]=i)}),n},Ul=Al({name:`gameRoundOne`,initialState:Vl,reducers:{assignStrongTheme:(e,t)=>{e.strongAssignments=Hl(e.strongAssignments,t.payload.playerIndex),e.strongAssignments[t.payload.themeId]=[...e.strongAssignments[t.payload.themeId]??[],t.payload.playerIndex]},assignCutTheme:(e,t)=>{e.cutAssignments=Hl(e.cutAssignments,t.payload.playerIndex),e.cutAssignments[t.payload.themeId]=[...e.cutAssignments[t.payload.themeId]??[],t.payload.playerIndex]},setRoundOnePosition:(e,t)=>{e.currentThemeIndex=t.payload.themeIndex,e.currentQuestionIndex=t.payload.questionIndex},resetGameRoundOne:()=>Vl}}),{assignStrongTheme:Wl,assignCutTheme:Gl,setRoundOnePosition:Kl,resetGameRoundOne:ql}=Ul.actions,Jl=Ul.reducer,Yl={values:[0,0,0,0]},Xl=Al({name:`gameScores`,initialState:Yl,reducers:{addScore:(e,t)=>{let{playerIndex:n,amount:r}=t.payload;typeof e.values[n]!=`number`&&(e.values[n]=0),e.values[n]+=r},setScore:(e,t)=>{let{playerIndex:n,value:r}=t.payload;e.values[n]=Number.isFinite(r)?r:0},resetScores:()=>Yl}}),{addScore:Zl,setScore:Ql,resetScores:$l}=Xl.actions,eu=Xl.reducer,tu={hunterIndex:null,opponentIndex:null,opponentOrder:[],currentDuelIndex:0,currentQuestionIndex:0,hunterShots:[],opponentShots:[],duelTieBreakPending:!1,hunterBonusIds:[],bonusAwardedDuelIndexes:[],duelBonusIds:{},completedDuels:[]};function nu(e,t){let n=new Set(e);for(let e of Object.keys(t??{}))t?.[e]?n.add(e):n.delete(e);return[...n]}var ru=Al({name:`gameRoundTwo`,initialState:tu,reducers:{prepareRoundTwo:(e,t)=>{e.hunterIndex=t.payload.hunterIndex,e.opponentIndex=t.payload.opponentIndex,e.opponentOrder=t.payload.opponentOrder?.length?t.payload.opponentOrder:[t.payload.opponentIndex],e.currentDuelIndex=0,e.currentQuestionIndex=0,e.hunterShots=Array.from({length:t.payload.questionCount},()=>null),e.opponentShots=Array.from({length:t.payload.questionCount},()=>null),e.duelTieBreakPending=!1,e.hunterBonusIds=nu([],e.manualBonuses),e.bonusAwardedDuelIndexes=[],e.duelBonusIds={},e.completedDuels=[]},setRoundTwoOpponent:(e,t)=>{e.opponentIndex=t.payload},setHunterBonus:(e,t)=>{let{id:n,owned:r}=t.payload;e.manualBonuses??={},e.manualBonuses[n]=r,e.hunterBonusIds=nu(e.hunterBonusIds,e.manualBonuses)},awardHunterBonus:(e,t)=>{e.manualBonuses&&delete e.manualBonuses[t.payload],e.hunterBonusIds.includes(t.payload)||e.hunterBonusIds.push(t.payload),e.bonusAwardedDuelIndexes.includes(e.currentDuelIndex)||e.bonusAwardedDuelIndexes.push(e.currentDuelIndex),e.duelBonusIds[e.currentDuelIndex]=t.payload},recordRoundTwoDuelResult:(e,t)=>{let n={opponentIndex:t.payload.opponentIndex,winner:t.payload.winner,bonusId:t.payload.winner===`hunter`?e.duelBonusIds[e.currentDuelIndex]:void 0};e.completedDuels[e.currentDuelIndex]=n},restoreRoundTwoProgress:(e,t)=>{let n=t.payload.completedDuels;e.hunterIndex=t.payload.hunterIndex,e.opponentIndex=null,e.opponentOrder=n.map(e=>e.opponentIndex),e.currentDuelIndex=n.length-1,e.currentQuestionIndex=0,e.hunterShots=[],e.opponentShots=[],e.duelTieBreakPending=!1,e.completedDuels=n,e.hunterBonusIds=nu(n.flatMap(e=>e.bonusId?[e.bonusId]:[]),e.manualBonuses),e.bonusAwardedDuelIndexes=n.map((e,t)=>e.bonusId?t:-1).filter(e=>e>=0),e.duelBonusIds=n.reduce((e,t,n)=>(t.bonusId&&(e[n]=t.bonusId),e),{})},restoreRoundTwoHunterContext:(e,t)=>{e.hunterIndex=t.payload.hunterIndex,e.hunterBonusIds=t.payload.hunterBonusIds},resolveRoundTwoQuestion:(e,t)=>{let n=e.currentQuestionIndex;e.hunterShots[n]=t.payload.hunterHit?`hit`:`miss`,e.opponentShots[n]=t.payload.opponentSaved?`saved`:t.payload.opponentHit?`hit`:`miss`},nextRoundTwoQuestion:e=>{e.currentQuestionIndex<e.hunterShots.length-1&&(e.currentQuestionIndex+=1)},startRoundTwoDuelTieBreak:e=>{e.duelTieBreakPending=!0},startNextRoundTwoDuel:(e,t)=>{e.currentDuelIndex+=1,e.currentQuestionIndex=0,e.opponentIndex=t.payload.opponentIndex,e.opponentOrder[e.currentDuelIndex]=t.payload.opponentIndex,e.hunterShots=Array.from({length:t.payload.questionCount},()=>null),e.opponentShots=Array.from({length:t.payload.questionCount},()=>null),e.duelTieBreakPending=!1},resetGameRoundTwo:()=>tu}}),{prepareRoundTwo:iu,setRoundTwoOpponent:au,setHunterBonus:ou,awardHunterBonus:su,recordRoundTwoDuelResult:cu,restoreRoundTwoProgress:lu,restoreRoundTwoHunterContext:uu,resolveRoundTwoQuestion:du,nextRoundTwoQuestion:fu,startRoundTwoDuelTieBreak:pu,startNextRoundTwoDuel:mu,resetGameRoundTwo:hu}=ru.actions,gu=ru.reducer,_u={startingSide:null,startingPoolId:null,activeSide:null,activePoolId:null,currentQuestionIndex:0,packScore:0,hunterScore:0,packStolenQuestions:0,hunterStolenQuestions:0,completedSides:[],hunterBanUsesLeft:0,questionHistory:[],restoredSecondsLeft:null,currentSecondsLeft:null},vu=Al({name:`gameRoundThree`,initialState:_u,reducers:{chooseRoundThreeStarter:(e,t)=>{e.startingSide=t.payload},startRoundThree:(e,t)=>{e.startingSide&&(e.startingPoolId=t.payload.poolId,e.activeSide=e.startingSide,e.activePoolId=t.payload.poolId,e.currentQuestionIndex=0,e.packScore=0,e.hunterScore=t.payload.hunterStartingScore??0,e.packStolenQuestions=0,e.hunterStolenQuestions=0,e.completedSides=[],e.hunterBanUsesLeft=t.payload.hunterBanUses,e.questionHistory=[],e.restoredSecondsLeft=null,e.currentSecondsLeft=null,delete e.timeDeducted)},restoreRoundThreeSecondScenario:(e,t)=>{e.startingSide=t.payload.firstSide,e.startingPoolId=t.payload.firstPoolId,e.activeSide=t.payload.firstSide===`pack`?`hunter`:`pack`,e.activePoolId=t.payload.firstPoolId===`A`?`B`:`A`,e.currentQuestionIndex=0,e.packScore=t.payload.packScore??0,e.hunterScore=t.payload.hunterScore??0,e.packStolenQuestions=t.payload.packStolenQuestions??0,e.hunterStolenQuestions=t.payload.hunterStolenQuestions??0,e.completedSides=[t.payload.firstSide],e.hunterBanUsesLeft=t.payload.hunterBanUses,e.questionHistory=[],e.restoredSecondsLeft=null,e.currentSecondsLeft=null,delete e.timeDeducted},awardRoundThreePoint:(e,t)=>{t.payload===`pack`?e.packScore+=1:e.hunterScore+=1},awardStolenRoundThreePoint:(e,t)=>{t.payload===`pack`?(e.packScore+=1,e.packStolenQuestions+=1):(e.hunterScore+=1,e.hunterStolenQuestions+=1)},saveRoundThreeQuestionState:(e,t)=>{e.questionHistory[e.questionHistory.length-1]?.questionIndex!==e.currentQuestionIndex&&e.questionHistory.push({questionIndex:e.currentQuestionIndex,packScore:e.packScore,hunterScore:e.hunterScore,packStolenQuestions:e.packStolenQuestions,hunterStolenQuestions:e.hunterStolenQuestions,hunterBanUsesLeft:e.hunterBanUsesLeft,secondsLeft:t.payload,timeDeducted:e.timeDeducted})},previousRoundThreeQuestion:e=>{let t=e.questionHistory.pop();t&&(e.currentQuestionIndex=t.questionIndex,e.packScore=t.packScore,e.hunterScore=t.hunterScore,e.packStolenQuestions=t.packStolenQuestions,e.hunterStolenQuestions=t.hunterStolenQuestions,e.hunterBanUsesLeft=t.hunterBanUsesLeft,e.timeDeducted=t.timeDeducted,e.restoredSecondsLeft=t.secondsLeft,e.currentSecondsLeft=t.secondsLeft)},clearRestoredRoundThreeTime:e=>{e.restoredSecondsLeft=null},setRoundThreeCurrentTime:(e,t)=>{e.currentSecondsLeft=t.payload},nextRoundThreeQuestion:e=>{e.currentQuestionIndex+=1},useHunterBan:e=>{e.hunterBanUsesLeft>0&&--e.hunterBanUsesLeft},switchRoundThreeSide:e=>{!e.activeSide||!e.activePoolId||(e.completedSides.includes(e.activeSide)||e.completedSides.push(e.activeSide),e.activeSide=e.activeSide===`pack`?`hunter`:`pack`,e.activePoolId=e.activePoolId===`A`?`B`:`A`,e.currentQuestionIndex=0,e.questionHistory=[],e.restoredSecondsLeft=null,e.currentSecondsLeft=null,delete e.timeDeducted)},completeRoundThreeSide:e=>{e.activeSide&&!e.completedSides.includes(e.activeSide)&&e.completedSides.push(e.activeSide)},resetGameRoundThree:()=>_u},extraReducers:e=>e.addCase(ou,(e,{payload:{id:t,owned:n}})=>{if(!e.activePoolId)return;let r=e.questionHistory??[],{kind:i,amount:a}=Cs[t];if(i===`points`){let t=e=>Math.max(0,e+(n?a:-a));e.hunterScore=t(e.hunterScore),r.forEach(e=>{e.hunterScore=t(e.hunterScore)})}if(i===`ban`&&(e.hunterBanUsesLeft=n?a:0,r.forEach(t=>{t.hunterBanUsesLeft=e.hunterBanUsesLeft})),t===`minus-30`&&e.activeSide===`pack`){if(e.currentSecondsLeft!==null){let t=n?Math.min(30,e.currentSecondsLeft):e.timeDeducted??30;e.currentSecondsLeft+=n?-t:t,e.timeDeducted=n?t:0}r.forEach(e=>{let t=n?Math.min(30,e.secondsLeft):e.timeDeducted??30;e.secondsLeft+=n?-t:t,e.timeDeducted=n?t:0})}})}),{chooseRoundThreeStarter:yu,startRoundThree:bu,restoreRoundThreeSecondScenario:xu,awardRoundThreePoint:Su,awardStolenRoundThreePoint:Cu,saveRoundThreeQuestionState:wu,previousRoundThreeQuestion:Tu,clearRestoredRoundThreeTime:Eu,setRoundThreeCurrentTime:Du,nextRoundThreeQuestion:Ou,useHunterBan:ku,switchRoundThreeSide:Au,completeRoundThreeSide:ju,resetGameRoundThree:Mu}=vu.actions,Nu=vu.reducer,Pu=`kinoohota-round-three`,Fu=()=>{let e=Math.max(0,window.screen.availWidth-460-24),t=window.open(``,`kinoohota-round-three-presenter`,`popup=yes,width=460,height=720,left=${e},top=24,resizable=yes,scrollbars=yes`);return t&&t.location.pathname!==`/game/round/3/presenter`&&t.location.replace(`/game/round/3/presenter`),t},Iu=G.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(3, 7, 18, 0.58);
  backdrop-filter: blur(4px);
`,Lu=G.aside`
  position: absolute;
  top: 0;
  right: 0;
  width: min(860px, 96vw);
  height: 100%;
  box-sizing: border-box;
  padding: 26px 30px;
  border-left: 1px solid ${({theme:e})=>e.colors.border};
  background: ${({theme:e})=>e.colors.surface};
  box-shadow: -22px 0 60px rgba(0, 0, 0, 0.35);
  overflow-y: auto;
`,Ru=G.div`display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:18px;`,zu=G.h2`margin:0;font-size:24px;font-weight:650;`,Bu=G.button`
  position:relative;width:38px;height:38px;flex:0 0 38px;padding:0;border:1px solid ${({theme:e})=>e.colors.border};border-radius:11px;background:${({theme:e})=>e.colors.surfaceAlt};color:${({theme:e})=>e.colors.text};cursor:pointer;font-size:0;
  &::before,&::after{content:'';position:absolute;top:50%;left:50%;width:12px;height:1.5px;border-radius:999px;background:currentColor;transform-origin:center;}
  &::before{transform:translate(-50%,-50%) rotate(45deg);} &::after{transform:translate(-50%,-50%) rotate(-45deg);}
`,Vu=G.div`display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:20px;`,Hu=G.button`min-height:70px;padding:12px;border:1px solid ${({$active:e,theme:t})=>e?t.colors.accent:t.colors.border};border-radius:16px;background:${({$active:e,theme:t})=>e?t.colors.accentSoft:t.colors.surfaceAlt};color:${({theme:e})=>e.colors.text};font-size:17px;font-weight:600;cursor:pointer;`,Uu=G.div`display:grid;gap:14px;`,Q=G.h3`margin:4px 0 0;font-size:16px;font-weight:600;`,Wu=G.label`display:grid;gap:7px;color:${({theme:e})=>e.colors.mutedText};font-size:13px;font-weight:500;`,Gu=G.div`
  display:grid;
  grid-template-columns:minmax(0, 4fr) minmax(170px, 1fr);
  gap:12px;
  align-items:end;
  @media(max-width:620px){grid-template-columns:1fr;}
`,Ku=G.div`position:relative;width:100%;`,qu=G.button`
  width:100%;min-height:44px;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 15px;border:1px solid ${({$open:e,theme:t})=>e?t.colors.accent:t.colors.border};border-radius:12px;outline:none;background:${({theme:e})=>e.colors.surfaceAlt};color:${({theme:e})=>e.colors.text};font:inherit;font-weight:500;text-align:left;cursor:pointer;box-shadow:${({$open:e,theme:t})=>e?`0 0 0 3px ${t.colors.accentSoft}`:`none`};transition:border-color .16s ease,box-shadow .16s ease;
  &:hover{border-color:${({theme:e})=>e.colors.accent};}
`,Ju=G.span`width:7px;height:7px;flex:0 0 7px;margin-right:2px;border-right:1.8px solid currentColor;border-bottom:1.8px solid currentColor;color:${({theme:e})=>e.colors.mutedText};transform:${({$open:e})=>e?`rotate(225deg) translate(-2px, -2px)`:`rotate(45deg) translate(-2px, -2px)`};transition:transform .16s ease;`,Yu=G.div`position:absolute;z-index:20;top:calc(100% + 6px);left:0;right:0;padding:6px;border:1px solid ${({theme:e})=>e.colors.border};border-radius:12px;background:${({theme:e})=>e.colors.surface};box-shadow:0 14px 34px rgba(0,0,0,.42);max-height:230px;overflow-y:auto;`,Xu=G.button`width:100%;min-height:38px;display:flex;align-items:center;padding:7px 10px;border:0;border-radius:8px;background:${({$selected:e,theme:t})=>e?t.colors.accentSoft:`transparent`};color:${({theme:e})=>e.colors.text};font:inherit;font-weight:${({$selected:e})=>e?600:450};text-align:left;cursor:pointer;&:hover{background:${({theme:e})=>e.colors.accentSoft};}`,Zu=G.input`
  width:100%;min-height:44px;box-sizing:border-box;padding:0 12px;border:1px solid ${({theme:e})=>e.colors.border};border-radius:12px;outline:none;background:${({theme:e})=>e.colors.surfaceAlt};color:${({theme:e})=>e.colors.text};font:inherit;font-weight:500;appearance:textfield;-moz-appearance:textfield;
  &:focus{border-color:${({theme:e})=>e.colors.accent};box-shadow:0 0 0 3px ${({theme:e})=>e.colors.accentSoft};}
  &::-webkit-inner-spin-button,&::-webkit-outer-spin-button{margin:0;-webkit-appearance:none;}
`,Qu=G.div`display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;align-items:start;@media(max-width:760px){grid-template-columns:1fr;}`,$u=G.div`display:grid;gap:10px;min-width:0;padding:14px;border:1px solid ${({theme:e})=>e.colors.border};border-radius:15px;background:rgba(255,255,255,.025);`,ed=G.label`
  display:flex;align-items:center;gap:11px;font-weight:550;cursor:pointer;
  input{width:20px;height:20px;margin:0;appearance:none;-webkit-appearance:none;display:grid;place-content:center;flex:0 0 20px;border:1px solid ${({theme:e})=>e.colors.border};border-radius:6px;background:${({theme:e})=>e.colors.surfaceAlt};cursor:pointer;transition:background .15s ease,border-color .15s ease,box-shadow .15s ease;}
  input::before{content:'';width:9px;height:5px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:translateY(-1px) rotate(-45deg) scale(0);transition:transform .12s ease;}
  input:checked{border-color:${({theme:e})=>e.colors.accent};background:${({theme:e})=>e.colors.accent};} input:checked::before{transform:translateY(-1px) rotate(-45deg) scale(1);} input:focus-visible{outline:none;box-shadow:0 0 0 3px ${({theme:e})=>e.colors.accentSoft};}
`,td=G.div`display:grid;grid-template-columns:1fr 1fr;gap:10px;`,nd=G.section`
  display: grid;
  gap: 12px;
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid ${({theme:e})=>e.colors.border};
`,rd=G.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(140px, 100%), 1fr));
  gap: 10px;
`,id=G.button`
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 8px;
  min-height: 88px;
  padding: 12px;
  border-radius: 14px;
  border: 1px solid ${({$active:e,theme:t})=>e?`#22c55e`:t.colors.border};
  background: ${({$active:e,theme:t})=>e?`rgba(34,197,94,.16)`:t.colors.surfaceAlt};
  box-shadow: ${({$active:e})=>e?`0 0 14px rgba(34,197,94,.22)`:`none`};
  color: ${({theme:e})=>e.colors.text};
  font: inherit;
  cursor: pointer;
`,ad=G.span`display:inline-grid;place-items:center;flex:0 0 30px;width:30px;font-size:26px;line-height:1;`,od=G.div`color:${({theme:e})=>e.colors.mutedText};font-size:13px;line-height:1.45;font-weight:400;`,sd=G.button`width:100%;min-height:48px;margin-top:4px;border:1px solid #5b7fc4;border-radius:12px;background:#496cae;color:#fff;font-weight:600;cursor:pointer;`,cd=G.div`
  display: grid;
  grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
  gap: 10px;
  @media (max-width: 620px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`,ld=G.button`
  min-height: 64px;
  padding: 12px;
  border: 1px solid ${({$active:e,theme:t})=>e?t.colors.accent:t.colors.border};
  border-radius: 13px;
  background: ${({$active:e,theme:t})=>e?t.colors.accentSoft:t.colors.surfaceAlt};
  color: ${({theme:e})=>e.colors.text};
  font: inherit;
  font-weight: ${({$active:e})=>e?700:500};
  text-align: center;
  overflow-wrap: anywhere;
  cursor: pointer;
  transition: background .16s ease, border-color .16s ease;
  &:hover { border-color: ${({theme:e})=>e.colors.accent}; }
  &:focus-visible { outline: 2px solid ${({theme:e})=>e.colors.accent}; outline-offset: 2px; }
`,ud=({value:e,options:t,onChange:n})=>{let[r,i]=(0,x.useState)(!1);return(0,K.jsxs)(Ku,{children:[(0,K.jsxs)(qu,{type:`button`,$open:r,onClick:()=>i(e=>!e),children:[(0,K.jsx)(`span`,{children:(t.find(t=>t.value===e)??t[0])?.label}),(0,K.jsx)(Ju,{$open:r})]}),r&&(0,K.jsx)(Yu,{children:t.map(t=>(0,K.jsx)(Xu,{type:`button`,$selected:t.value===e,onClick:()=>{n(t.value),i(!1)},children:t.label},String(t.value)))})]})},dd=({open:e,onClose:t})=>{let n=Ro(),r=Tt(),{players:i,isFourthActive:a}=q(e=>e.players),o=q(e=>e.roundOne.themes),s=q(e=>e.gameRoundOne),c=q(e=>e.gameRoundTwo),l=q(e=>e.gameScores.values),u=q(e=>e.bonusSelection.selected),d=(0,x.useMemo)(()=>i.slice(0,a?4:3),[i,a]),f=u.length>0?u:Ts,p=ws.filter(e=>f.includes(e.id)),[m,h]=(0,x.useState)(`round2`),[g,_]=(0,x.useState)(s.currentThemeIndex),[v,y]=(0,x.useState)(s.currentQuestionIndex),[b,S]=(0,x.useState)(0),[C,w]=(0,x.useState)({}),T=c.hunterBonusIds,[E,D]=(0,x.useState)(!1),[O,k]=(0,x.useState)(`pack`),[ee,A]=(0,x.useState)(`A`),[te,j]=(0,x.useState)(0),[ne,M]=(0,x.useState)(0),N=e=>{let t=d[e];return t?t.fullName.trim():`Игрок ${e+1}`},P=d.map((e,t)=>({value:t,label:N(t)}));if((0,x.useEffect)(()=>{if(!e)return;_(s.currentThemeIndex),y(s.currentQuestionIndex);let t=c.hunterIndex??0;S(t);let n={};d.forEach((e,r)=>{if(r===t)return;let i=c.completedDuels.find(e=>e.opponentIndex===r);n[r]={played:!!i,winner:i?.winner??`opponent`,bonusId:i?.bonusId??``}});let r=c.completedDuels.find(e=>e.opponentIndex===-1);r&&(n[-1]={played:!0,winner:r.winner,bonusId:r.bonusId??``}),w(n)},[e,c.hunterIndex,c.completedDuels,d]),!e)return null;let re=d.map((e,t)=>t).filter(e=>e!==b),ie=a?re:[...re,-1],ae=re.every(e=>C[e]?.played),F=e=>{S(e),w(d.reduce((t,n,r)=>(r!==e&&(t[r]={played:!1,winner:`opponent`,bonusId:``}),t),{}))},I=(e,t)=>w(n=>{let r={...n};return e!==-1&&t.played===!1&&delete r[-1],r[e]={...n[e]??{played:!1,winner:`opponent`,bonusId:``},...t},r}),L=e=>{let t=e.replace(/\D/g,``).replace(/^0+(?=\d)/,``);n(Ql({playerIndex:b,value:t===``?0:Number(t)}))},R=()=>{o[g]?.questions[v]&&(n(Kl({themeIndex:g,questionIndex:v})),t(),r(`/game/round/1/play?jump=${Date.now()}`))},z=()=>{let e=[...new Set([...c.opponentOrder.filter(e=>re.includes(e)),...re])];a||e.push(-1);let i=e.filter(e=>C[e]?.played).map(e=>{let{winner:t,bonusId:n}=C[e];return{opponentIndex:e,winner:t,bonusId:t===`hunter`&&n?n:void 0}});n(lu({hunterIndex:b,completedDuels:i})),n(Mu()),t(),i.length===3?(Fu(),r(`/game/round/3/start`)):r(`/game/hunter-reveal`)},oe=()=>{if(Fu(),n(uu({hunterIndex:b,hunterBonusIds:T})),!E){n(Mu()),t(),r(`/game/round/3/start`);return}n(xu({firstSide:O,firstPoolId:ee,hunterBanUses:Es(T,`ban`),packScore:te,hunterScore:ne})),t(),r(`/game/round/3/play`)},se=(0,K.jsxs)(Gu,{children:[(0,K.jsxs)(Wu,{children:[`Охотник`,(0,K.jsx)(ud,{value:b,options:P,onChange:m===`round2`?F:S})]}),(0,K.jsxs)(Wu,{children:[`Очки за первый раунд`,(0,K.jsx)(Zu,{type:`text`,inputMode:`numeric`,pattern:`[0-9]*`,value:l[b]??0,onChange:e=>L(e.target.value)})]})]});return(0,K.jsx)(Iu,{onMouseDown:t,children:(0,K.jsxs)(Lu,{onMouseDown:e=>e.stopPropagation(),children:[(0,K.jsxs)(Ru,{children:[(0,K.jsx)(zu,{children:`Переход между раундами`}),(0,K.jsx)(Bu,{type:`button`,onClick:t,"aria-label":`Закрыть`,children:`×`})]}),(0,K.jsxs)(Vu,{children:[(0,K.jsx)(Hu,{type:`button`,$active:m===`round1`,onClick:()=>h(`round1`),children:`Первый раунд`}),(0,K.jsx)(Hu,{type:`button`,$active:m===`round2`,onClick:()=>h(`round2`),children:`Второй раунд`}),(0,K.jsx)(Hu,{type:`button`,$active:m===`round3`,onClick:()=>h(`round3`),children:`Третий раунд`})]}),m===`round1`?(0,K.jsxs)(Uu,{children:[(0,K.jsx)(Q,{children:`Выбор вопроса первого раунда`}),(0,K.jsx)(od,{children:`Выберите любую тему и вопрос. Очки и назначения игроков сохранятся.`}),(0,K.jsx)(Q,{children:`Тема`}),(0,K.jsx)(cd,{$columns:3,children:o.map((e,t)=>(0,K.jsx)(ld,{type:`button`,$active:g===t,"aria-pressed":g===t,onClick:()=>{_(t),y(0)},children:e.title||`Тема ${t+1}`},e.id))}),(0,K.jsx)(Q,{children:`Вопрос`}),(0,K.jsx)(cd,{$columns:5,children:(o[g]?.questions??[]).map((e,t)=>(0,K.jsxs)(ld,{type:`button`,$active:v===t,"aria-pressed":v===t,title:e.text||`Вопрос ${t+1}`,onClick:()=>y(t),children:[`Вопрос `,t+1]},e.id))}),(0,K.jsx)(sd,{type:`button`,disabled:!o[g]?.questions[v],onClick:R,children:`Перейти к вопросу →`})]}):m===`round2`?(0,K.jsxs)(Uu,{children:[(0,K.jsx)(Q,{children:`Восстановление второго раунда`}),se,(0,K.jsx)(od,{children:`Отметьте только уже завершённые дуэли. Следующим экраном будет выбор соперника для очередной дуэли.`}),(0,K.jsx)(Qu,{children:ie.map(e=>{let t=C[e]??{played:!1,winner:`opponent`,bonusId:``};return(0,K.jsxs)($u,{children:[(0,K.jsxs)(ed,{children:[(0,K.jsx)(`input`,{type:`checkbox`,disabled:e===-1&&!ae,checked:t.played,onChange:t=>I(e,{played:t.target.checked})}),e===-1?`Бонусная дуэль`:`Дуэль с ${N(e)}`,` сыграна`]}),t.played&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(Wu,{children:[`Победитель`,(0,K.jsx)(ud,{value:t.winner,options:[{value:`opponent`,label:e===-1?`Стая`:`Стая — ${N(e)}`},{value:`hunter`,label:`Охотник — ${N(b)}`}],onChange:t=>I(e,{winner:t,bonusId:``})})]}),t.winner===`hunter`&&(0,K.jsxs)(Wu,{children:[`Полученный бонус`,(0,K.jsx)(ud,{value:t.bonusId,options:[{value:``,label:`Без бонуса`},...p.map(({id:e,title:t})=>({value:e,label:(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(ks,{id:e}),` `,t]})}))],onChange:t=>I(e,{bonusId:t})})]})]})]},e)})}),(0,K.jsx)(sd,{type:`button`,onClick:z,children:`Перейти во второй раунд →`})]}):(0,K.jsxs)(Uu,{children:[(0,K.jsx)(Q,{children:`Восстановление третьего раунда`}),se,(0,K.jsxs)($u,{children:[(0,K.jsxs)(ed,{children:[(0,K.jsx)(`input`,{type:`checkbox`,checked:E,onChange:e=>D(e.target.checked)}),`Первый сценарий уже сыгран`]}),E&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(td,{children:[(0,K.jsxs)(Wu,{children:[`Кто играл первым`,(0,K.jsx)(ud,{value:O,options:[{value:`pack`,label:`Стая`},{value:`hunter`,label:`Охотник`}],onChange:k})]}),(0,K.jsxs)(Wu,{children:[`Сыгранный сценарий`,(0,K.jsx)(ud,{value:ee,options:[{value:`A`,label:`Сценарий A`},{value:`B`,label:`Сценарий B`}],onChange:A})]})]}),(0,K.jsxs)(td,{children:[(0,K.jsxs)(Wu,{children:[`Баллы Стаи`,(0,K.jsx)(Zu,{type:`number`,min:`0`,value:te,onChange:e=>j(Math.max(0,Number(e.target.value)||0))})]}),(0,K.jsxs)(Wu,{children:[`Баллы Охотника`,(0,K.jsx)(Zu,{type:`number`,min:`0`,value:ne,onChange:e=>M(Math.max(0,Number(e.target.value)||0))})]})]})]})]}),(0,K.jsx)(od,{children:`Если первый сценарий не сыгран, откроется обычный старт третьего раунда. Если сыгран — сразу начнётся второй сценарий у противоположной стороны.`}),(0,K.jsx)(sd,{type:`button`,onClick:oe,children:`Перейти в третий раунд →`})]}),(0,K.jsxs)(nd,{"aria-labelledby":`hunter-bonus-heading`,children:[(0,K.jsx)(Q,{id:`hunter-bonus-heading`,children:`Бонусы охотника`}),(0,K.jsx)(rd,{children:p.map(({id:e,title:t})=>{let r=T.includes(e);return(0,K.jsxs)(id,{type:`button`,$active:r,"aria-pressed":r,onClick:()=>n(ou({id:e,owned:!r})),children:[(0,K.jsx)(ad,{"aria-hidden":`true`,children:(0,K.jsx)(ks,{id:e})}),t]},e)})})]})]})})},fd=[`Айя Воронова`,`Анастасия Миллер`,`Артем Терехин и Саша Романова`,`Богдан Чернобрывый`,`Евгений Любовников`,`Константин Александров`,`Максим Клейн`,`Маша Морозова`,`Маша Шилова`,`Мирас Зарубеков`,`Николай Ермак`,`Руслан Олейник`],pd=[`Айя Воронова`,`Богдан Чернобрывый`,`Евгений Любовников`,`Константин Александров`,`Маша Морозова`,`Маша Шилова`,`Николай Ермак`,`Руслан Олейник`],md={"Артем Терехин и Саша Романова":`#2dd4bf`,"Айя Воронова":`#7dd3fc`,"Богдан Чернобрывый":`#43845f`,"Евгений Любовников":`#a78bfa`,"Николай Ермак":`#3b82f6`,"Константин Александров":`#C6A15B`,"Максим Клейн":`#7F8C99`,"Маша Морозова":`#f472b6`,"Мирас Зарубеков":`#b594e8`,"Маша Шилова":`#67aF82`,"Анастасия Миллер":`#c98b4a`,"Руслан Олейник":`#d96b6b`},hd=e=>({id:e,question:``,answer:``,author:``}),gd=()=>({items:[hd(`extra-1`)]}),_d=gd(),vd=e=>e.map(e=>({id:e.id,question:e.question??``,answer:e.answer??``,author:e.author??``})),$=Al({name:`extraQuestions`,initialState:_d,reducers:{setExtraQuestion:(e,t)=>{let n=e.items.findIndex(e=>e.id===t.payload.id);n!==-1&&(e.items[n]=t.payload.question)},addExtraQuestion:e=>{let t=`extra-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;e.items.push(hd(t))},removeExtraQuestion:(e,t)=>{e.items=e.items.filter(e=>e.id!==t.payload),e.items.length===0&&(e.items=[hd(`extra-1`)])},resetExtraQuestions:()=>gd(),setExtraQuestionsState:(e,t)=>({items:vd(t.payload.items)})}}),{setExtraQuestion:yd,addExtraQuestion:bd,removeExtraQuestion:xd,resetExtraQuestions:Sd,setExtraQuestionsState:Cd}=$.actions,wd=$.reducer,Td=e=>{if(!e||typeof e!=`object`)return``;let t=e;return typeof t.fullName==`string`?t.fullName:[t.firstName,t.lastName].filter(e=>typeof e==`string`).map(e=>e.trim()).filter(Boolean).join(` `)},Ed=e=>e.fullName.trim()!==``,Dd=()=>({fullName:``}),Od=()=>({players:[Dd(),Dd(),Dd(),Dd()],isFourthActive:!0,host:null,scenarioNumber:``}),kd=Al({name:`players`,initialState:Od(),reducers:{setPlayer:(e,t)=>{e.players[t.payload.index]=t.payload.player},setHost:(e,t)=>{e.host=t.payload},setScenarioNumber:(e,t)=>{e.scenarioNumber=t.payload.replace(/\D/g,``).slice(0,4)},clearPlayers:e=>{e.players=[Dd(),Dd(),Dd(),Dd()],e.host=null},toggleFourthPlayer:e=>{e.isFourthActive&&(e.players[3]=Dd()),e.isFourthActive=!e.isFourthActive},setPlayersMode:(e,t)=>{e.isFourthActive=t.payload===4,t.payload===3&&(e.players[3]=Dd())},resetPlayers:()=>Od()}}),{setPlayer:Ad,setHost:jd,setScenarioNumber:Md,clearPlayers:Nd,toggleFourthPlayer:Pd,setPlayersMode:Fd,resetPlayers:Id}=kd.actions,Ld=kd.reducer,Rd=()=>typeof crypto<`u`&&`randomUUID`in crypto?crypto.randomUUID():`id-${Math.random().toString(36).slice(2,11)}`,zd=()=>({id:Rd(),text:``,answer:``,comment:``,image:``,questionImage:``,answerImage:``}),Bd=()=>({id:Rd(),title:``,description:``,author:``,questions:Array.from({length:5},zd)}),Vd=()=>({timeLimitSeconds:10,themes:Array.from({length:5},Bd)}),Hd=e=>({timeLimitSeconds:e?.timeLimitSeconds??10,themes:(e?.themes??[]).map(e=>({...e,author:e.author??``,questions:(e.questions??[]).map(e=>({id:e.id,text:e.text??``,answer:e.answer??``,comment:e.comment??``,image:e.image??``,questionImage:e.questionImage??e.image??``,answerImage:e.answerImage??``}))}))}),Ud=Al({name:`roundOne`,initialState:Vd(),reducers:{setRoundOneState:(e,t)=>Hd(t.payload),resetRoundOne:()=>Vd(),setRoundOneTimeLimit:(e,t)=>{let n=Number(t.payload);e.timeLimitSeconds=Number.isFinite(n)&&n>0?Math.max(1,Math.floor(n)):10},reorderThemes:(e,t)=>{let n=e.themes.findIndex(e=>e.id===t.payload.activeId),r=e.themes.findIndex(e=>e.id===t.payload.overId);if(n<0||r<0||n===r)return;let[i]=e.themes.splice(n,1);e.themes.splice(r,0,i)},reorderQuestions:(e,t)=>{let n=e.themes.find(e=>e.id===t.payload.themeId);if(!n)return;let r=n.questions.findIndex(e=>e.id===t.payload.activeId),i=n.questions.findIndex(e=>e.id===t.payload.overId);if(r<0||i<0||r===i)return;let[a]=n.questions.splice(r,1);n.questions.splice(i,0,a)},updateThemeField:(e,t)=>{let n=e.themes.find(e=>e.id===t.payload.themeId);n&&(n[t.payload.field]=t.payload.value)},updateQuestionField:(e,t)=>{let n=e.themes.find(e=>e.id===t.payload.themeId);if(!n)return;let r=n.questions.find(e=>e.id===t.payload.questionId);r&&(r[t.payload.field]=t.payload.value)},clearQuestion:(e,t)=>{let n=e.themes.find(e=>e.id===t.payload.themeId);if(!n)return;let r=n.questions.find(e=>e.id===t.payload.questionId);r&&(r.text=``,r.answer=``,r.comment=``,r.image=``,r.questionImage=``,r.answerImage=``)},clearTheme:(e,t)=>{let n=e.themes.find(e=>e.id===t.payload.themeId);n&&(n.title=``,n.description=``,n.author=``,n.questions.forEach(e=>{e.text=``,e.answer=``,e.comment=``,e.image=``,e.questionImage=``,e.answerImage=``}))}}}),{setRoundOneState:Wd,resetRoundOne:Gd,setRoundOneTimeLimit:Kd,reorderThemes:qd,reorderQuestions:Jd,updateThemeField:Yd,updateQuestionField:Xd,clearQuestion:Zd,clearTheme:Qd}=Ud.actions,$d=Ud.reducer,ef=()=>typeof crypto<`u`&&`randomUUID`in crypto?crypto.randomUUID():`id-${Math.random().toString(36).slice(2,11)}`,tf=()=>({id:ef(),question:``,answer:``,comment:``,author:``,difficulty:null}),nf=()=>({packTimeSeconds:240,hunterTimeSeconds:210,pools:[{id:`A`,title:`Пул вопросов A`,questionsCount:15},{id:`B`,title:`Пул вопросов B`,questionsCount:15},{id:`hunter-extra`,title:`Бонусные вопросы для Охотника`,questionsCount:2}].map(({id:e,title:t,questionsCount:n})=>({id:e,title:t,questions:Array.from({length:n},tf)}))}),rf=`hunter-extra`,af=e=>{if(!e.selectedQuestionIds)return e.questions.length===2?e.questions:[];let t=new Set(e.selectedQuestionIds);return e.questions.filter(e=>t.has(e.id))},of=e=>e.filter(e=>e.question.trim()&&e.answer.trim()).length,sf=(e,t=2)=>{let n=e.id===rf,r=n?af(e):e.questions;return r.length===(n?t:15)&&of(r)===r.length},cf=(e,t,n=2)=>{let r=e.pools.find(e=>e.id===t),i=e.pools.find(e=>e.id===rf);if(!r)throw Error(`Round three pool ${t} not found`);if(!i)throw Error(`Hunter extra questions pool not found`);return{...r,questions:[...r.questions.map(e=>({...e})),...af(i).slice(0,n).map(e=>({...e}))]}},lf=()=>typeof crypto<`u`&&`randomUUID`in crypto?crypto.randomUUID():`id-${Math.random().toString(36).slice(2,11)}`,uf=(e,t)=>Number.isFinite(e)&&Number(e)>0?Math.floor(Number(e)):t,df=e=>({packTimeSeconds:uf(e.packTimeSeconds,240),hunterTimeSeconds:uf(e.hunterTimeSeconds,210),pools:e.pools.map((e,t)=>({id:e.id??String.fromCharCode(65+t),...e.selectedQuestionIds&&{selectedQuestionIds:e.selectedQuestionIds},title:e.id===`hunter-extra`?`Бонусные вопросы для Охотника`:e.title??`Пул вопросов ${String.fromCharCode(65+t)}`,questions:e.questions.map(e=>({id:e.id??lf(),question:e.question??``,answer:e.answer??``,comment:e.comment??``,author:e.author??``,difficulty:[`easy`,`medium`,`hard`].includes(String(e.difficulty))?e.difficulty:null}))}))}),ff=(e,t)=>{let n=e.findIndex(e=>e.id===t);if(n===-1)return null;let[r]=e.splice(n,1);return r},pf=Al({name:`roundThree`,initialState:nf(),reducers:{setRoundThreeState:(e,t)=>df(t.payload),resizeHunterBonus:(e,t)=>{let n=e.pools.find(e=>e.id===rf);if(!n)return;let r=af(n),{limit:i,switching:a}=t.payload,o=!n.selectedQuestionIds&&n.questions.length<=i;for(;n.questions.length<i;)n.questions.push(tf());n.selectedQuestionIds=r.slice(0,i).map(e=>e.id),(o||a&&r.length===2&&i===3&&n.questions.length===3)&&(n.selectedQuestionIds=n.questions.map(e=>e.id))},toggleHunterBonusQuestion:(e,t)=>{let{id:n,limit:r}=typeof t.payload==`string`?{id:t.payload,limit:2}:t.payload,i=e.pools.find(e=>e.id===rf);if(!i||!i.questions.some(e=>e.id===n))return;let a=af(i).map(e=>e.id);a.includes(n)?i.selectedQuestionIds=a.filter(e=>e!==n):a.length<r&&(i.selectedQuestionIds=[...a,n])},resetRoundThree:()=>nf(),setRoundThreePackTime:(e,t)=>{e.packTimeSeconds=uf(t.payload,240)},setRoundThreeHunterTime:(e,t)=>{e.hunterTimeSeconds=uf(t.payload,210)},updateRoundThreeQuestionField:(e,t)=>{let n=e.pools.find(e=>e.id===t.payload.poolId);if(!n)return;let r=n.questions.find(e=>e.id===t.payload.questionId);r&&(r[t.payload.field]=t.payload.value)},setRoundThreeQuestionDifficulty:(e,t)=>{let n=e.pools.find(e=>e.id===t.payload.poolId);if(!n)return;let r=n.questions.find(e=>e.id===t.payload.questionId);r&&(r.difficulty=r.difficulty===t.payload.difficulty?null:t.payload.difficulty)},reorderRoundThreeQuestion:(e,t)=>{let n=e.pools.find(e=>e.id===t.payload.poolId);if(!n)return;let r=n.questions.findIndex(e=>e.id===t.payload.activeQuestionId),i=n.questions.findIndex(e=>e.id===t.payload.overQuestionId);if(r===-1||i===-1||r===i)return;let[a]=n.questions.splice(r,1);n.questions.splice(i,0,a)},moveRoundThreeQuestionToPool:(e,t)=>{if(t.payload.fromPoolId===t.payload.toPoolId)return;let n=e.pools.find(e=>e.id===t.payload.fromPoolId),r=e.pools.find(e=>e.id===t.payload.toPoolId);if(!n||!r)return;for(let e of[n,r])e.id===`hunter-extra`&&(e.selectedQuestionIds=af(e).filter(e=>e.id!==t.payload.questionId).map(e=>e.id));let i=ff(n.questions,t.payload.questionId);i&&r.questions.push(i)},clearRoundThreeQuestion:(e,t)=>{let n=e.pools.find(e=>e.id===t.payload.poolId);if(!n)return;let r=n.questions.find(e=>e.id===t.payload.questionId);r&&(r.question=``,r.answer=``,r.comment=``,r.author=``,r.difficulty=null)},clearRoundThreePool:(e,t)=>{let n=e.pools.find(e=>e.id===t.payload.poolId);n&&(n.id===`hunter-extra`&&(n.selectedQuestionIds=[]),n.questions.forEach(e=>{e.question=``,e.answer=``,e.comment=``,e.author=``,e.difficulty=null}))}}}),{resizeHunterBonus:mf,toggleHunterBonusQuestion:hf,setRoundThreeState:gf,resetRoundThree:_f,setRoundThreePackTime:vf,setRoundThreeHunterTime:yf,updateRoundThreeQuestionField:bf,setRoundThreeQuestionDifficulty:xf,reorderRoundThreeQuestion:Sf,moveRoundThreeQuestionToPool:Cf,clearRoundThreeQuestion:wf,clearRoundThreePool:Tf}=pf.actions,Ef=pf.reducer,Df=()=>typeof crypto<`u`&&`randomUUID`in crypto?crypto.randomUUID():`id-${Math.random().toString(36).slice(2,11)}`,Of=()=>({questionId:Df(),question:``,author:``,comment:``,image:``,options:[``,``,``],correctOption:null}),kf=e=>({timeLimitSeconds:10,blocks:Array.from({length:e},()=>({questions:Array.from({length:6},Of)}))}),Af=(e,t,n)=>{let r=e.blocks[t];return!r||!n?null:r.questions.find(e=>e.questionId===n)??null},jf=e=>({...e,timeLimitSeconds:Number.isFinite(e.timeLimitSeconds)&&e.timeLimitSeconds>0?Math.floor(e.timeLimitSeconds):10,blocks:e.blocks.map(e=>({...e,questions:e.questions.map(e=>({...e,author:e.author??``,comment:e.comment??``,image:e.image??``}))}))}),Mf=Al({name:`roundTwo`,initialState:kf(3),reducers:{setRoundTwoState:(e,t)=>jf(t.payload),resetRoundTwoWithBlocks:(e,t)=>kf(t.payload),setRoundTwoTimeLimit:(e,t)=>{e.timeLimitSeconds=Number.isFinite(t.payload)&&t.payload>0?Math.floor(t.payload):10},updateRoundTwoQuestionField:(e,t)=>{let n=Af(e,t.payload.blockIndex,t.payload.questionId);n&&(n[t.payload.field]=t.payload.value)},updateRoundTwoOptionField:(e,t)=>{let n=Af(e,t.payload.blockIndex,t.payload.questionId);n&&(n.options[t.payload.optionIndex]=t.payload.value)},setRoundTwoCorrectOption:(e,t)=>{let n=Af(e,t.payload.blockIndex,t.payload.questionId);n&&(n.correctOption=t.payload.correctOption)},reorderRoundTwoQuestions:(e,t)=>{let n=e.blocks[t.payload.blockIndex].questions,r=n.findIndex(e=>e.questionId===t.payload.activeId),i=n.findIndex(e=>e.questionId===t.payload.overId);if(r===-1||i===-1||r===i)return;let[a]=n.splice(r,1);n.splice(i,0,a)},moveRoundTwoQuestionToBlock:(e,t)=>{let n=e.blocks[t.payload.fromBlockIndex],r=e.blocks[t.payload.toBlockIndex],i=n.questions.findIndex(e=>e.questionId===t.payload.questionId);if(i===-1)return;let[a]=n.questions.splice(i,1);r.questions.push(a)}}}),{setRoundTwoState:Nf,resetRoundTwoWithBlocks:Pf,setRoundTwoTimeLimit:Ff,updateRoundTwoQuestionField:If,updateRoundTwoOptionField:Lf,setRoundTwoCorrectOption:Rf,reorderRoundTwoQuestions:zf,moveRoundTwoQuestionToBlock:Bf}=Mf.actions,Vf=Mf.reducer,Hf=Al({name:`theme`,initialState:{mode:`dark`},reducers:{toggleTheme:e=>{e.mode=e.mode===`dark`?`light`:`dark`}}}),{toggleTheme:Uf}=Hf.actions,Wf=Hf.reducer,Gf=`kinoohota-active-game`,Kf=7200*1e3,qf=()=>{try{return window.localStorage.getItem(Gf)}catch{return null}},Jf=e=>{try{window.localStorage.setItem(Gf,e)}catch{}},Yf=()=>{try{window.localStorage.removeItem(Gf)}catch{}},Xf=`/game/round/3/presenter`,Zf=()=>`${window.location.pathname}${window.location.search}${window.location.hash}`,Qf=()=>window.location.pathname===Xf,$f=e=>Date.now()-e.updatedAt<=Kf,ep=()=>{try{let e=qf();if(!e)return null;let t=JSON.parse(e);return t.version!==1||!t.route?.startsWith(`/game/`)||!$f(t)?(Yf(),null):(t.state.players={...t.state.players,players:t.state.players.players.map(e=>({fullName:Td(e)}))},t)}catch{return Yf(),null}},tp=e=>{if(!window.location.pathname.startsWith(`/game/`)||Qf())return;let t=ep(),n={version:1,updatedAt:Date.now(),route:Zf(),ui:t?.ui,state:{players:e.players,gameRoundOne:e.gameRoundOne,gameRoundTwo:e.gameRoundTwo,gameRoundThree:e.gameRoundThree,gameScores:e.gameScores,gameTieBreak:e.gameTieBreak,bonusSelection:e.bonusSelection}};Jf(JSON.stringify(n)),window.dispatchEvent(new Event(`game-snapshot-changed`))},np=()=>{if(!window.location.pathname.startsWith(`/game/`)||Qf())return;let e=ep();e&&(Jf(JSON.stringify({...e,route:Zf(),updatedAt:Date.now()})),window.dispatchEvent(new Event(`game-snapshot-changed`)))},rp=()=>{let e=window.history.pushState.bind(window.history),t=window.history.replaceState.bind(window.history);window.history.pushState=(...t)=>{e(...t),queueMicrotask(()=>{np(),window.dispatchEvent(new Event(`game-route-changed`))})},window.history.replaceState=(...e)=>{t(...e),queueMicrotask(()=>{np(),window.dispatchEvent(new Event(`game-route-changed`))})},window.addEventListener(`popstate`,np),window.addEventListener(`beforeunload`,np),window.addEventListener(`popstate`,()=>window.dispatchEvent(new Event(`game-route-changed`)))},ip=e=>ep()?.ui?.[e]??null,ap=(e,t)=>{let n=ep();!n||!window.location.pathname.startsWith(`/game/`)||Qf()||Jf(JSON.stringify({...n,updatedAt:Date.now(),route:Zf(),ui:{...n.ui??{},[e]:t}}))},op=()=>{Yf(),window.dispatchEvent(new Event(`game-snapshot-changed`))},sp=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/\"/g,`&quot;`).replace(/'/g,`&apos;`),cp=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`,lp=(e,t=!1,n=`000000`,r=22,i)=>{let a=e.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,``);return`<w:r><w:rPr>${t?`<w:b/>`:``}<w:color w:val="${n}"/><w:sz w:val="${r}"/>${i?`<w:highlight w:val="${i}"/>`:``}</w:rPr>${a.split(/\r\n|\r|\n/).map(e=>`<w:t xml:space="preserve">${sp(e)}</w:t>`).join(`<w:br/>`)}</w:r>`},up=(e,t=!1,n=0,r=!1)=>`<w:p><w:pPr>${t?`<w:keepNext/>`:``}${r?`<w:pageBreakBefore/>`:``}<w:spacing w:before="${n}" w:after="100" w:line="240" w:lineRule="auto"/></w:pPr>${e}</w:p>`,dp=(e,t=!1)=>up(lp(e,!0,`000000`,32),!0,180,t),fp=e=>e?.trim()?` (автор: ${e.trim()})`:``,pp={easy:`green`,medium:`yellow`,hard:`red`},mp=t=>{let n=[],r=(e,t,r)=>{let i=r?pp[r]:void 0;n.push(up(lp(`${e+1}-й вопрос${fp(t)}`,!0,`000000`,22,i),!0,180))},i=(e,t)=>{n.push(up(lp(`Ответ: ${e}`,!0),!!t?.trim())),t?.trim()&&n.push(up(lp(`Комментарий: ${t}`)))};n.push(dp(`КиноОхота${t.scenarioNumber?` №${t.scenarioNumber}`:``}`)),t.bonuses?.length&&n.push(up(lp(`Бонусы: ${t.bonuses.map(e=>Cs[e].title).join(`, `)}`))),n.push(dp(`Первый раунд`)),t.roundOne.themes.forEach((e,t)=>{n.push(dp(`Тема №${t+1}: ${e.title}${fp(e.author)}`)),e.description.trim()&&n.push(up(lp(e.description),!0)),e.questions.forEach((e,t)=>{r(t),e.text.trim()&&n.push(up(lp(e.text),!0)),i(e.answer,e.comment)})}),n.push(dp(`Второй раунд. С вариантами ответа`,!0)),t.roundTwo.blocks.forEach((e,t)=>{n.push(dp(`Игрок №${t+1}`)),e.questions.forEach((e,t)=>{r(t,e.author),n.push(up(lp(e.question),!0)),e.options.forEach((t,r)=>{let i=e.correctOption===r;n.push(up(lp(`${[`А`,`Б`,`В`][r]}) ${t}${i?`*`:``}`,i),r<e.options.length-1||!!e.comment?.trim()))}),e.comment?.trim()&&n.push(up(lp(`Комментарий: ${e.comment}`)))})}),n.push(dp(`Третий раунд`,!0));let a=t.roundThree.pools.find(e=>e.id===`hunter-extra`);if(t.roundThree.pools.filter(e=>e.id!==`hunter-extra`).forEach((e,t)=>{n.push(dp(`Сценарий №${t+1} — ${e.title}`)),e.questions.forEach((e,t)=>{r(t,e.author,e.difficulty),n.push(up(lp(e.question),!0)),i(e.answer,e.comment)})}),a){let e=new Set(af(a).map(e=>e.id)),t=a.questions.flatMap((t,n)=>e.has(t.id)?[n+1]:[]);n.push(dp(`Бонусные вопросы для Охотника (для игры: ${t.join(`, `)||`—`})`)),a.questions.forEach((e,t)=>{r(15+t,e.author,e.difficulty),n.push(up(lp(e.question),!0)),i(e.answer,e.comment)})}n.push(dp(`Дополнительные вопросы на близость`,!0)),t.extraQuestions.items.forEach((e,t)=>{r(t,e.author),n.push(up(lp(e.question),!0)),i(e.answer)});let o=`${cp}<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${n.join(``)}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="737" w:bottom="1134" w:left="1304" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`,s=e([{name:`[Content_Types].xml`,content:`${cp}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`},{name:`_rels/.rels`,content:`${cp}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`},{name:`word/document.xml`,content:o},{name:`word/_rels/document.xml.rels`,content:`${cp}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`},{name:`word/styles.xml`,content:`${cp}<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:lang w:val="ru-RU"/></w:rPr></w:rPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>`}]),c=new Uint8Array(s.reduce((e,t)=>e+t.length,0)),l=0;for(let e of s)c.set(e,l),l+=e.length;return c},hp=e=>{let t=new Blob([mp(e)],{type:`application/vnd.openxmlformats-officedocument.wordprocessingml.document`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n;let i=e.scenarioNumber?.replace(/[^0-9]/g,``);r.download=`kino-ohota${i?`-${i}`:``}-scenario-${new Date().toISOString().slice(0,10)}.docx`,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)},gp=`application/x-kinohota`,_p=`KNH3`,vp=`KNH2`,yp=`KNH1`,bp=8,xp=1,Sp=async e=>{let t=new Blob([e]).stream().pipeThrough(new CompressionStream(`gzip`));return new Uint8Array(await new Response(t).arrayBuffer())},Cp=async e=>{let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`));return new Uint8Array(await new Response(t).arrayBuffer())},wp=e=>({app:`kino-ohota`,version:2,playersCount:e.players.isFourthActive?4:3,scenarioNumber:e.players.scenarioNumber,bonuses:e.bonusSelection.selected,roundOne:e.roundOne,roundTwo:e.roundTwo,roundThree:e.roundThree,extraQuestions:e.extraQuestions}),Tp=e=>e.trim().replace(/[^\p{L}\p{N}._-]+/gu,`-`).replace(/^-+|-+$/g,``),Ep=/^data:([^;,]+)?(?:;charset=[^;,]+)?;base64,(.+)$/,Dp=e=>{let t=e.toLowerCase();return t===`image/jpeg`?`jpg`:t===`image/png`?`png`:t===`image/webp`?`webp`:t===`image/gif`?`gif`:t===`image/svg+xml`?`svg`:`bin`},Op=e=>{let t=structuredClone(e),n={},r=0,i=e=>{let t=Ep.exec(e);if(!t)return e;let i=t[1]||`application/octet-stream`,a=`assets/image-${String(++r).padStart(3,`0`)}.${Dp(i)}`;return n[a]=e,`knh://${a}`};return t.roundOne.themes.forEach(e=>e.questions.forEach(e=>{e.image=i(e.image),e.questionImage=i(e.questionImage),e.answerImage=i(e.answerImage)})),t.roundTwo.blocks.forEach(e=>e.questions.forEach(e=>{e.image&&=i(e.image)})),{scenario:t,assets:n}},kp=(e,t)=>{let n=structuredClone(e),r=e=>e.startsWith(`knh://`)?t[e.slice(6)]??e:e;return n.roundOne.themes.forEach(e=>e.questions.forEach(e=>{e.image=r(e.image),e.questionImage=r(e.questionImage),e.answerImage=r(e.answerImage)})),n.roundTwo.blocks.forEach(e=>e.questions.forEach(e=>{e.image&&=r(e.image)})),n},Ap=async e=>{let t=Op(e),n={format:`kino-ohota`,archiveVersion:xp,scenarioVersion:e.version,createdAt:new Date().toISOString(),scenario:t.scenario,assets:t.assets},r=await Sp(new TextEncoder().encode(JSON.stringify(n))),i=new Uint8Array(bp+r.byteLength);return i.set(new TextEncoder().encode(_p),0),new DataView(i.buffer).setUint32(4,r.byteLength,!0),i.set(r,bp),new Blob([i],{type:gp})},jp=async e=>{let t=await Ap(e),n=URL.createObjectURL(t),r=document.createElement(`a`),i=e.scenarioNumber?`-${Tp(e.scenarioNumber)}`:``;r.href=n,r.download=`kino-ohota${i}.knh`,document.body.appendChild(r),r.click(),r.remove(),URL.revokeObjectURL(n)},Mp=e=>typeof e==`string`,Np=e=>{if(!e||typeof e!=`object`)return!1;let t=e;if(t.app!==`kino-ohota`||t.version!==2||t.playersCount!==3&&t.playersCount!==4||t.scenarioNumber!==void 0&&(!Mp(t.scenarioNumber)||!/^\d{0,4}$/.test(t.scenarioNumber)))return!1;let n=t.roundOne,r=t.roundTwo,i=t.roundThree,a=t.extraQuestions;if(!n||!Array.isArray(n.themes)||n.themes.length!==5||!r||!Array.isArray(r.blocks)||r.blocks.length!==3||!i||!Array.isArray(i.pools)||i.pools.length!==3||!a||!Array.isArray(a.items)||a.items.length<1)return!1;let o=n.themes.every(e=>{let t=e;return Mp(t.title)&&Mp(t.description)&&Array.isArray(t.questions)&&t.questions.length===5&&t.questions.every(e=>{let t=e;return Mp(t.text)&&Mp(t.answer)&&Mp(t.image)&&Mp(t.questionImage)&&Mp(t.answerImage)})}),s=r.blocks.every(e=>{let t=e;return Array.isArray(t.questions)&&t.questions.length===6&&t.questions.every(e=>{let t=e;return Mp(t.question)&&Array.isArray(t.options)&&t.options.length===3&&t.options.every(Mp)&&[0,1,2,null].includes(t.correctOption??null)})}),c=[{id:`A`,questionsCount:15},{id:`B`,questionsCount:15},{id:`hunter-extra`}],l=i.pools.every((e,t)=>{let n=e,r=c[t];return n.id===r.id&&Mp(n.title)&&Array.isArray(n.questions)&&(n.id===`hunter-extra`||n.questions.length===r.questionsCount)&&(n.selectedQuestionIds===void 0||Array.isArray(n.selectedQuestionIds)&&n.selectedQuestionIds.length<=3&&n.selectedQuestionIds.every(Mp))&&n.questions.every(e=>{let t=e;return Mp(t.question)&&Mp(t.answer)})}),u=a.items.every(e=>{let t=e;return Mp(t.id)&&Mp(t.question)&&Mp(t.answer)});return o&&s&&l&&u},Pp=async e=>{let t=await e.arrayBuffer();if(t.byteLength<bp)throw Error(`invalid_scenario`);let n=new Uint8Array(t),r=new TextDecoder().decode(n.slice(0,4));if(r!==_p&&r!==vp&&r!==yp||new DataView(t).getUint32(4,!0)!==t.byteLength-bp)throw Error(`invalid_scenario`);let i=n.slice(bp),a=r===_p||r===vp?await Cp(i):i,o=JSON.parse(new TextDecoder().decode(a));if(r!==_p)return o;if(!o||typeof o!=`object`)throw Error(`invalid_scenario`);let s=o;if(s.format!==`kino-ohota`||s.archiveVersion!==xp||!s.scenario||!s.assets||typeof s.assets!=`object`)throw Error(`invalid_scenario`);return kp(s.scenario,s.assets)},Fp=e=>(!e||typeof e!=`object`||e.roundTwo?.blocks?.forEach(e=>{e.questions?.forEach(e=>{let t=e.correctOption;if(typeof t!=`string`)return;let n=[`A`,`B`,`C`].indexOf(t.trim().toUpperCase()),r=[`А`,`Б`,`В`].indexOf(t.trim().toUpperCase()),i=n>=0?n:r;i>=0&&(e.correctOption=i)})}),e),Ip=async e=>{let t=Fp(e.name.toLowerCase().endsWith(`.knh`)?await Pp(e):JSON.parse(await e.text()));if(!Np(t))throw Error(`invalid_scenario`);return t},Lp=()=>(0,K.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,K.jsx)(`path`,{d:`M5 4h12l2 2v14H5z`}),(0,K.jsx)(`path`,{d:`M8 4v6h8V4`}),(0,K.jsx)(`path`,{d:`M8 20v-6h8v6`})]}),Rp=()=>(0,K.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,K.jsx)(`path`,{d:`M4 7h16`}),(0,K.jsx)(`path`,{d:`M9 7V4h6v3`}),(0,K.jsx)(`path`,{d:`M7 7l1 13h8l1-13`}),(0,K.jsx)(`path`,{d:`M10 11v5M14 11v5`})]}),zp=()=>(0,K.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,K.jsx)(`circle`,{cx:`12`,cy:`8`,r:`3.5`}),(0,K.jsx)(`path`,{d:`M5.5 20c.5-4 2.7-6 6.5-6s6 2 6.5 6`})]}),Bp=()=>(0,K.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,K.jsx)(`circle`,{cx:`12`,cy:`12`,r:`3`}),(0,K.jsx)(`path`,{d:`M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.1A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3v-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3h4v.1A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.18.36.48.66.84.84.34.17.72.26 1.1.26h.1v4h-.1c-.38 0-.76.09-1.1.26-.36.18-.66.48-.84.84Z`})]}),Vp=()=>(0,K.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,K.jsx)(`rect`,{x:`3`,y:`4`,width:`18`,height:`13`,rx:`2`}),(0,K.jsx)(`path`,{d:`M8 21h8M12 17v4`})]}),Hp=({active:e})=>e?(0,K.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,K.jsx)(`path`,{d:`M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6`})}):(0,K.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,K.jsx)(`path`,{d:`M9 3H3v6M15 3h6v6M9 21H3v-6M15 21h6v-6`})}),Up=new Set([`/scenario`,`/scenario/bonuses`,`/round/1`,`/round/2`,`/round/3`,`/extra-questions`]),Wp=(e,t,n,r)=>{let i=e%100,a=e%10;return i>=11&&i<=14?r:a===1?t:a>=2&&a<=4?n:r},Gp=e=>Wp(e,`тема`,`темы`,`тем`),Kp=e=>Wp(e,`вопрос`,`вопроса`,`вопросов`),qp=()=>{let{logout:e}=Mo(),t=Tt(),n=St(),r=Ro(),i=zo(),a=q(e=>e.gameRoundOne),o=q(e=>e.gameRoundTwo),s=q(e=>e.gameRoundThree),c=q(e=>e.roundOne),l=q(e=>e.roundTwo),u=q(e=>e.roundThree),d=q(e=>e.extraQuestions),f=q(e=>e.players.isFourthActive),p=q(e=>e.players.scenarioNumber),m=q(e=>e.theme.mode),[h,g]=(0,x.useState)(!1),[_,v]=(0,x.useState)(!1),[y,b]=(0,x.useState)(!1),[S,C]=(0,x.useState)(()=>ep()!==null),[w,T]=(0,x.useState)(!1),[E,D]=(0,x.useState)(()=>document.fullscreenElement!==null),O=m===`dark`,k=n.pathname.startsWith(`/game/`),ee=[`/game/round/3/start`,`/game/round/3/scenario`,`/game/round/3/play`].includes(n.pathname),A=Up.has(n.pathname);(0,x.useEffect)(()=>{let e=()=>D(document.fullscreenElement!==null);return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]),(0,x.useEffect)(()=>{let e=()=>C(ep()!==null);return window.addEventListener(`game-snapshot-changed`,e),window.addEventListener(`storage`,e),()=>{window.removeEventListener(`game-snapshot-changed`,e),window.removeEventListener(`storage`,e)}},[]);let te=(0,x.useMemo)(()=>{let e=n.pathname;return e===`/`?``:e===`/scenario`?`Настройка сценария`:e===`/scenario/bonuses`?`Выбор бонусов`:e===`/extra-questions`?`Дополнительные вопросы`:e===`/round/1`?`Настройка · Первый раунд`:e===`/round/2`?`Настройка · Второй раунд`:e===`/round/3`?`Настройка · Третий раунд`:e===`/game/round/1`?`Первый раунд · Выбор тем`:e===`/game/round/1/cut`?`Первый раунд · Подрезать соперника`:e===`/game/round/1/play`?`Первый раунд · ${c.themes[a.currentThemeIndex]?.title||`Тема ${a.currentThemeIndex+1}`} · Вопрос ${a.currentQuestionIndex+1}`:e===`/game/round/2`?`Второй раунд · ${!f&&o.currentDuelIndex===2?`Бонусная дуэль`:`Дуэль ${o.currentDuelIndex+1}`} · Вопрос ${o.currentQuestionIndex+1}`:e===`/game/round/3/start`?`Третий раунд · Кто начинает`:e===`/game/round/3/scenario`?`Третий раунд · Выбор сценария`:e===`/game/round/3/play`?`Третий раунд · ${s.activeSide===`pack`?`Стая`:`Охотник`} · Вопрос ${s.currentQuestionIndex+1}`:e.startsWith(`/game/`)?`КиноОхота · Игра`:``},[n.pathname,f,c.themes,a.currentThemeIndex,a.currentQuestionIndex,o.currentDuelIndex,o.currentQuestionIndex,s.activeSide,s.currentQuestionIndex]),j=(0,x.useMemo)(()=>{let e=new Map,t=t=>{let n=t.trim();return n?(e.has(n)||e.set(n,{name:n,roundOne:0,roundTwo:0,roundThree:0,extra:0}),e.get(n)):null};return c.themes.forEach(e=>{let n=t(e.author);n&&(n.roundOne+=1)}),l.blocks.forEach(e=>e.questions.forEach(e=>{let n=t(e.author??``);n&&(n.roundTwo+=1)})),u.pools.forEach(e=>e.questions.forEach(e=>{let n=t(e.author??``);n&&(n.roundThree+=1)})),d.items.forEach(e=>{let n=t(e.author);n&&(n.extra+=1)}),[...e.values()].sort((e,t)=>e.name.localeCompare(t.name,`ru`))},[c.themes,l.blocks,u.pools,d.items]),ne=(p??``).trim()!==``||c.themes.some(e=>e.title.trim()!==``||e.description.trim()!==``||e.questions.some(e=>e.text.trim()!==``||e.answer.trim()!==``||e.questionImage.trim()!==``||e.answerImage.trim()!==``))||l.blocks.some(e=>e.questions.some(e=>e.question.trim()!==``||e.options.some(e=>e.trim()!==``)||e.correctOption!==null))||u.pools.some(e=>e.questions.some(e=>e.question.trim()!==``||e.answer.trim()!==``||e.difficulty!==null))||d.items.some(e=>e.question.trim()!==``||e.answer.trim()!==``);return(0,K.jsxs)(Bo,{children:[(0,K.jsxs)(Vo,{children:[(0,K.jsxs)(Ho,{children:[(0,K.jsx)(Go,{type:`button`,onClick:()=>t(`/`),children:`КиноОхота`}),!k&&(0,K.jsxs)(Ko,{children:[!A&&(0,K.jsx)(qo,{type:`button`,onClick:()=>t(`/scenario`),children:`Настроить сценарий`}),S&&(0,K.jsx)(Jo,{type:`button`,onClick:()=>T(!0),children:`Удалить сохранённую игру`}),!1]})]}),te&&(0,K.jsx)(Wo,{$game:k,children:te}),(0,K.jsxs)(Uo,{children:[A&&(0,K.jsxs)(Ss,{children:[(0,K.jsxs)(Xo,{type:`button`,onClick:()=>b(!0),children:[(0,K.jsx)(zp,{}),`Авторы`]}),(0,K.jsx)(Yo,{type:`button`,onClick:()=>hp(wp(i.getState())),title:`Скачать вопросы в формате Word`,children:`Скачать .docx`}),(0,K.jsx)(Yo,{type:`button`,onClick:async()=>{let e=wp(i.getState());try{let{downloadRoundOnePresentation:t}=await ce(async()=>{let{downloadRoundOnePresentation:e}=await import(`./export-CsPotGo8.js`);return{downloadRoundOnePresentation:e}},__vite__mapDeps([0,1]));await t(e)}catch{window.alert(`Не удалось скачать презентацию. Проверьте доступность картинок и попробуйте ещё раз.`)}},title:`Скачать презентацию первого раунда`,children:`Скачать .pptx`}),(0,K.jsxs)(Yo,{type:`button`,onClick:()=>jp(wp(i.getState())),children:[(0,K.jsx)(Lp,{}),`Сохранить сценарий`]}),(0,K.jsxs)(Yo,{type:`button`,onClick:()=>g(!0),disabled:!ne,children:[(0,K.jsx)(Rp,{}),`Удалить сценарий`]})]},n.pathname),ee&&(0,K.jsxs)(Yo,{type:`button`,onClick:Fu,"aria-label":`Открыть бродкаст`,title:`Открыть окно бродкаста`,children:[(0,K.jsx)(Vp,{}),`Бродкаст`]}),k&&(0,K.jsx)(Yo,{type:`button`,onClick:()=>v(!0),"aria-label":`Переход между раундами`,children:(0,K.jsx)(Bp,{})}),(0,K.jsx)(Zo,{type:`button`,onClick:async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()},"aria-label":E?`Выйти из полноэкранного режима`:`Полноэкранный режим`,title:E?`Выйти из полноэкранного режима`:`Полноэкранный режим`,children:(0,K.jsx)(Hp,{active:E})}),(0,K.jsxs)(Qo,{type:`button`,$dark:O,onClick:()=>r(Uf()),children:[(0,K.jsx)(es,{$dark:O}),(0,K.jsx)($o,{children:`☀️`}),(0,K.jsx)($o,{children:`🌙`})]}),(0,K.jsx)(qo,{type:`button`,onClick:()=>void e(),children:`Выйти`})]})]}),(0,K.jsx)(ts,{children:(0,K.jsx)(Qt,{})}),(0,K.jsx)(dd,{open:_,onClose:()=>v(!1)}),y&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(cs,{onClick:()=>b(!1)}),(0,K.jsxs)(ls,{children:[(0,K.jsxs)(us,{children:[(0,K.jsx)(ds,{children:`Авторы сценария`}),(0,K.jsx)(fs,{type:`button`,onClick:()=>b(!1),children:`×`})]}),j.length?(0,K.jsx)(ps,{children:j.map(e=>(0,K.jsxs)(ms,{$borderColor:md[e.name],children:[(0,K.jsx)(hs,{children:e.name}),(0,K.jsxs)(gs,{children:[e.roundOne>0&&(0,K.jsxs)(_s,{children:[`1-й раунд: `,e.roundOne,` `,Gp(e.roundOne)]}),e.roundTwo>0&&(0,K.jsxs)(_s,{children:[`2-й раунд: `,e.roundTwo,` `,Kp(e.roundTwo)]}),e.roundThree>0&&(0,K.jsxs)(_s,{children:[`3-й раунд: `,e.roundThree,` `,Kp(e.roundThree)]}),e.extra>0&&(0,K.jsxs)(_s,{children:[`Доп. вопросы: `,e.extra,` `,Kp(e.extra)]})]})]},e.name))}):(0,K.jsx)(vs,{children:`В сценарии пока не указаны авторы.`})]})]}),h&&(0,K.jsx)(ns,{onMouseDown:()=>g(!1),children:(0,K.jsxs)(rs,{onMouseDown:e=>e.stopPropagation(),children:[(0,K.jsx)(is,{children:`Вы уверены, что хотите удалить сценарий?`}),(0,K.jsxs)(as,{children:[(0,K.jsx)(os,{onClick:()=>g(!1),children:`Отменить`}),(0,K.jsx)(ss,{onClick:()=>{r(Md(``)),r(Gd()),r(Pf(3)),r(_f()),r(Sd()),r(ql()),r($l()),g(!1)},children:`Удалить`})]})]})}),w&&(0,K.jsx)(ns,{onMouseDown:()=>T(!1),children:(0,K.jsxs)(rs,{onMouseDown:e=>e.stopPropagation(),children:[(0,K.jsx)(is,{children:`Уверены, что хотите удалить незавершённую игру?`}),(0,K.jsxs)(as,{children:[(0,K.jsx)(os,{onClick:()=>T(!1),children:`Отменить`}),(0,K.jsx)(ss,{onClick:()=>{op(),C(!1),T(!1),window.dispatchEvent(new Event(`game-snapshot-changed`))},children:`Удалить`})]})]})})]})},Jp=po`
  * {
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    min-height: 100%;
    margin: 0;
  }

  body {
    background: ${({theme:e})=>e.colors.background};
    color: ${({theme:e})=>e.colors.text};
    font-family:
      Inter,
      ui-sans-serif,
      system-ui,
      -apple-system,
      BlinkMacSystemFont,
      'Segoe UI',
      sans-serif;
  }

  button,
  input {
    font: inherit;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button[aria-haspopup='listbox'] + span + [role='listbox'] {
    max-height: 280px;
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
  }
`,Yp={colors:{background:`#f5f7fb`,surface:`#ffffff`,surfaceAlt:`#f0f3f9`,text:`#101828`,mutedText:`#667085`,border:`#d8dee9`,accent:`#3b82f6`,accentSoft:`rgba(59, 130, 246, 0.16)`,success:`#22c55e`,successSoft:`rgba(34, 197, 94, 0.12)`,progressEmpty:`#d4dbe6`}},Xp={colors:{background:`#0b1020`,surface:`#141b2d`,surfaceAlt:`#10182a`,text:`#f8fafc`,mutedText:`#9aa6bf`,border:`#27324b`,accent:`#60a5fa`,accentSoft:`rgba(96, 165, 250, 0.18)`,success:`#22c55e`,successSoft:`rgba(34, 197, 94, 0.16)`,progressEmpty:`#334155`}},Zp=e=>({colors:{...e.colors,backgroundElevated:e.colors.surface,backgroundSoft:e.colors.surfaceAlt,backgroundSubtle:e.colors.surfaceAlt,card:e.colors.surface,cardHover:e.colors.surfaceAlt,cardSecondary:e.colors.surfaceAlt,panelSecondary:e.colors.surfaceAlt,surfaceSecondary:e.colors.surfaceAlt,surfaceSoft:e.colors.surfaceAlt,inputBackground:e.colors.surface,inputBg:e.colors.surface,textMuted:e.colors.mutedText,textSecondary:e.colors.mutedText,primary:e.colors.accent,primaryHover:e.colors.accent,accentText:`#ffffff`,danger:`#ef4444`,dangerHover:`#dc2626`,successBackground:e.colors.successSoft,disabled:e.colors.surfaceAlt,disabledText:e.colors.mutedText,shadow:`rgba(0, 0, 0, 0.18)`},radii:{sm:`6px`,md:`10px`,lg:`16px`,xl:`24px`},spacing:{xs:`4px`,sm:`8px`,md:`16px`,lg:`24px`,xl:`32px`}}),Qp=Zp(Yp),$p=Zp(Xp),em=G.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 12px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 10px;
  background: ${({theme:e})=>e.colors.surfaceAlt};
  color: ${({theme:e})=>e.colors.text};
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  &:hover { background: ${({theme:e})=>e.colors.accentSoft}; }
`,tm=()=>{let e=Tt();return(0,K.jsx)(em,{type:`button`,onClick:()=>e(-1),"aria-label":`Вернуться на предыдущий экран`,children:`← Назад`})},nm={selected:Ts},rm=Al({name:`bonusSelection`,initialState:nm,reducers:{toggleBonus:(e,t)=>{let n=t.payload;if(e.selected.includes(n)){e.selected=e.selected.filter(e=>e!==n);return}Os(e.selected,n)},setBonuses:(e,t)=>{e.selected=[],t.payload.forEach(t=>Os(e.selected,t))},resetBonuses:()=>nm}}),{toggleBonus:im,setBonuses:am,resetBonuses:om}=rm.actions,sm=rm.reducer,cm=G.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
`,lm=G.h2`
  margin: 0;
  font-size: 28px;
`;G.button`
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: ${({theme:e})=>e.colors.surface};
  color: ${({theme:e})=>e.colors.text};
  font-weight: 600;
  cursor: pointer;
`;var um=G.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(200px, 280px));
  justify-content: start;
  @media (min-width: 1050px) { & > :nth-child(5) { grid-column: 2; } }
  @media (max-width: 1049px) { grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); }
  gap: 16px;
`,dm=G.div`
  display: flex;
  min-height: 200px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 20px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 18px;
  background:
    linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01)),
    ${({theme:e})=>e.colors.surface};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.22);
  transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;

  ${({$selected:e})=>e&&W`
      border-color: rgba(74, 222, 128, 0.65);
      background:
        linear-gradient(180deg, rgba(34, 197, 94, 0.18), rgba(34, 197, 94, 0.07)),
        rgba(20, 83, 45, 0.2);
      box-shadow: 0 12px 34px rgba(22, 101, 52, 0.2);
    `}
`,fm=G.div`
  display: grid;
  width: 60px;
  height: 60px;
  place-items: center;
  border-radius: 18px;
  background: ${({theme:e})=>e.colors.accentSoft};
  font-size: 30px;
`,pm=G.h3`
  margin: 0;
  text-align: center;
  font-size: 20px;
`,mm=G.button`
  min-width: 128px;
  min-height: 40px;
  padding: 0 16px;
  border: 1px solid ${({theme:e,$selected:t})=>t?`rgba(74, 222, 128, 0.75)`:e.colors.border};
  border-radius: 12px;
  background: ${({theme:e,$selected:t})=>t?`rgba(34, 197, 94, 0.2)`:e.colors.surfaceAlt};
  color: ${({theme:e})=>e.colors.text};
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,hm=()=>{let e=Ro(),t=q(e=>e.bonusSelection.selected);return(0,K.jsxs)(`div`,{children:[(0,K.jsxs)(cm,{children:[(0,K.jsx)(tm,{}),(0,K.jsx)(lm,{children:`Выбор бонусов`})]}),(0,K.jsx)(um,{children:ws.map(n=>{let r=t.includes(n.id),i=t.length>=3&&!t.some(e=>Cs[e].kind===n.kind);return(0,K.jsxs)(dm,{$selected:r,children:[(0,K.jsx)(fm,{"aria-hidden":`true`,children:(0,K.jsx)(ks,{id:n.id})}),(0,K.jsx)(pm,{children:n.title}),(0,K.jsx)(mm,{type:`button`,$selected:r,"aria-pressed":r,disabled:i,onClick:()=>e(im(n.id)),children:r?`Выбрано`:`Выбрать`})]},n.id)})})]})},gm=G.label`
  display: flex;
  gap: 4px;
  align-items: center;
  margin-bottom: 6px;
  color: ${({theme:e})=>e.colors.mutedText};
  font-size: 13px;
  font-weight: 600;
`,_m=G.span`
  color: #ef4444;
`,vm=({children:e,required:t=!1})=>(0,K.jsxs)(gm,{children:[e,t&&(0,K.jsx)(_m,{children:`*`})]}),ym=G.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  margin-bottom: 20px;
`,bm=G.h2`
  margin: 0;
  font-size: 28px;
`,xm=G.button`
  min-width: 140px;
  padding: 10px 14px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: ${({theme:e})=>e.colors.surface};
  color: ${({theme:e})=>e.colors.text};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
`,Sm=G.div`
  display: grid;
  gap: 14px;
`,Cm=G.div`
  width: fit-content;
  max-width: 100%;
  padding: 10px 18px;
  box-sizing: border-box;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 20px;
  background: transparent;
  box-shadow: none;
`,wm=G.div`
  display: grid;
  grid-template-columns: minmax(420px, 50vw) 180px 240px auto;
  gap: 14px;
  align-items: end;

  @media (max-width: 1200px) {
    grid-template-columns: minmax(360px, 1fr) 170px 220px auto;
  }
`,Tm=G.div`
  min-width: 0;
`,Em=G.div`
  min-width: 0;
`,Dm=G.div`
  min-width: 0;
`,Om=G.input`
  width: 100%;
  min-height: 44px;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
`,km=G.div`
  position: relative;
  width: 240px;
`,Am=G.button`
  width: 240px;
  height: 44px;
  padding: 0 44px 0 14px;
  box-sizing: border-box;
  border: 1px solid ${({theme:e,$color:t})=>t??e.colors.border};
  border-radius: 12px;
  background: ${({$color:e})=>e?`${e}16`:`rgba(255,255,255,0.04)`};
  color: ${({theme:e,$color:t})=>t??e.colors.text};
  text-align: left;
  font-weight: ${({$color:e})=>e?700:500};
  cursor: pointer;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease;

  &:hover {
    background: ${({$color:e})=>e?`${e}22`:`rgba(255,255,255,0.07)`};
  }
`,jm=G.span`
  position: absolute;
  right: 16px;
  top: 50%;
  width: 8px;
  height: 8px;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  pointer-events: none;
  transform: translateY(-65%) rotate(${({$open:e})=>e?`225deg`:`45deg`});
  transition: transform 0.2s ease;
`,Mm=G.div`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  z-index: 20;
  width: max-content;
  min-width: 280px;
  max-height: none;
  overflow: visible;
  padding: 6px;
  box-sizing: border-box;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 14px;
  background: ${({theme:e})=>e.colors.surface};
  box-shadow: 0 14px 34px rgba(0,0,0,0.3);
  display: grid;
  gap: 4px;
`,Nm=G.button`
  width: 100%;
  min-height: 38px;
  padding: 0 12px;
  border: 0;
  border-radius: 10px;
  background: ${({$color:e,$active:t})=>t&&e?`${e}18`:`transparent`};
  color: ${({theme:e})=>e.colors.text};
  text-align: left;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;

  &::before {
    content: '';
    display: inline-block;
    width: 8px;
    height: 8px;
    margin-right: 10px;
    border-radius: 50%;
    background: ${({$color:e})=>e??`transparent`};
  }

  &:hover {
    background: rgba(255,255,255,0.06);
  }
`,Pm=G.button`
  flex-shrink: 0;
  width: 52px;
  min-height: 44px;
  padding: 0;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
  font-weight: 600;
`,Fm=G.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 16px;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: ${({theme:e})=>e.colors.surface};
  color: ${({theme:e})=>e.colors.text};
  font-weight: 700;
  cursor: pointer;
`,Im=G.span`
  font-size: 18px;
  line-height: 1;
`,Lm=()=>{let e=Ro(),t=q(e=>e.extraQuestions.items),[n,r]=(0,x.useState)(null);return(0,K.jsxs)(`div`,{children:[(0,K.jsxs)(ym,{children:[(0,K.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:14},children:[(0,K.jsx)(tm,{}),(0,K.jsx)(bm,{children:`Доп. вопросы`})]}),(0,K.jsx)(xm,{type:`button`,onClick:()=>e(Sd()),children:`Очистить всё`})]}),(0,K.jsx)(Sm,{children:t.map((t,i)=>{let a=t.author,o=a?md[a]:void 0,s=n===t.id,c=n=>e(yd({id:t.id,question:{...t,...n}})),l=e=>{c({author:e}),r(null)};return(0,K.jsx)(Cm,{children:(0,K.jsxs)(wm,{children:[(0,K.jsxs)(Tm,{children:[(0,K.jsx)(vm,{required:!0,children:`Вопрос`}),(0,K.jsx)(Om,{value:t.question,onChange:e=>c({question:e.target.value})})]}),(0,K.jsxs)(Em,{children:[(0,K.jsx)(vm,{required:!0,children:`Ответ`}),(0,K.jsx)(Om,{value:t.answer,onChange:e=>c({answer:e.target.value})})]}),(0,K.jsxs)(Dm,{children:[(0,K.jsx)(vm,{children:`Автор`}),(0,K.jsxs)(km,{onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||r(null)},children:[(0,K.jsx)(Am,{type:`button`,$color:o,onClick:()=>r(e=>e===t.id?null:t.id),"aria-haspopup":`listbox`,"aria-expanded":s,children:a||`Выберите автора`}),(0,K.jsx)(jm,{$open:s}),s&&(0,K.jsxs)(Mm,{role:`listbox`,children:[(0,K.jsx)(Nm,{type:`button`,$active:!a,onClick:()=>l(``),children:`Выберите автора`}),fd.map(e=>(0,K.jsx)(Nm,{type:`button`,role:`option`,"aria-selected":a===e,$color:md[e],$active:a===e,onClick:()=>l(e),children:e},e))]})]})]}),i>0&&(0,K.jsx)(Pm,{type:`button`,"aria-label":`Удалить вопрос`,title:`Удалить вопрос`,onClick:()=>e(xd(t.id)),children:`🗑️`})]})},t.id)})}),(0,K.jsxs)(Fm,{type:`button`,onClick:()=>e(bd()),children:[(0,K.jsx)(Im,{children:`＋`}),`Добавить`]})]})},Rm=l(h());function zm(){var e=[...arguments];return(0,x.useMemo)(()=>t=>{e.forEach(e=>e(t))},e)}var Bm=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Vm(e){let t=Object.prototype.toString.call(e);return t===`[object Window]`||t===`[object global]`}function Hm(e){return`nodeType`in e}function Um(e){return e?Vm(e)?e:Hm(e)?e.ownerDocument?.defaultView??window:window:window}function Wm(e){let{Document:t}=Um(e);return e instanceof t}function Gm(e){return Vm(e)?!1:e instanceof Um(e).HTMLElement}function Km(e){return e instanceof Um(e).SVGElement}function qm(e){return e?Vm(e)?e.document:Hm(e)?Wm(e)?e:Gm(e)||Km(e)?e.ownerDocument:document:document:document}var Jm=Bm?x.useLayoutEffect:x.useEffect;function Ym(e){let t=(0,x.useRef)(e);return Jm(()=>{t.current=e}),(0,x.useCallback)(function(){var e=[...arguments];return t.current==null?void 0:t.current(...e)},[])}function Xm(){let e=(0,x.useRef)(null);return[(0,x.useCallback)((t,n)=>{e.current=setInterval(t,n)},[]),(0,x.useCallback)(()=>{e.current!==null&&(clearInterval(e.current),e.current=null)},[])]}function Zm(e,t){t===void 0&&(t=[e]);let n=(0,x.useRef)(e);return Jm(()=>{n.current!==e&&(n.current=e)},t),n}function Qm(e,t){let n=(0,x.useRef)();return(0,x.useMemo)(()=>{let t=e(n.current);return n.current=t,t},[...t])}function $m(e){let t=Ym(e),n=(0,x.useRef)(null);return[n,(0,x.useCallback)(e=>{e!==n.current&&t?.(e,n.current),n.current=e},[])]}function eh(e){let t=(0,x.useRef)();return(0,x.useEffect)(()=>{t.current=e},[e]),t.current}var th={};function nh(e,t){return(0,x.useMemo)(()=>{if(t)return t;let n=th[e]==null?0:th[e]+1;return th[e]=n,e+`-`+n},[e,t])}function rh(e){return function(t){return[...arguments].slice(1).reduce((t,n)=>{let r=Object.entries(n);for(let[n,i]of r){let r=t[n];r!=null&&(t[n]=r+e*i)}return t},{...t})}}var ih=rh(1),ah=rh(-1);function oh(e){return`clientX`in e&&`clientY`in e}function sh(e){if(!e)return!1;let{KeyboardEvent:t}=Um(e.target);return t&&e instanceof t}function ch(e){if(!e)return!1;let{TouchEvent:t}=Um(e.target);return t&&e instanceof t}function lh(e){if(ch(e)){if(e.touches&&e.touches.length){let{clientX:t,clientY:n}=e.touches[0];return{x:t,y:n}}else if(e.changedTouches&&e.changedTouches.length){let{clientX:t,clientY:n}=e.changedTouches[0];return{x:t,y:n}}}return oh(e)?{x:e.clientX,y:e.clientY}:null}var uh=Object.freeze({Translate:{toString(e){if(!e)return;let{x:t,y:n}=e;return`translate3d(`+(t?Math.round(t):0)+`px, `+(n?Math.round(n):0)+`px, 0)`}},Scale:{toString(e){if(!e)return;let{scaleX:t,scaleY:n}=e;return`scaleX(`+t+`) scaleY(`+n+`)`}},Transform:{toString(e){if(e)return[uh.Translate.toString(e),uh.Scale.toString(e)].join(` `)}},Transition:{toString(e){let{property:t,duration:n,easing:r}=e;return t+` `+n+`ms `+r}}}),dh=`a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]`;function fh(e){return e.matches(dh)?e:e.querySelector(dh)}var ph={display:`none`};function mh(e){let{id:t,value:n}=e;return x.createElement(`div`,{id:t,style:ph},n)}function hh(e){let{id:t,announcement:n,ariaLiveType:r=`assertive`}=e;return x.createElement(`div`,{id:t,style:{position:`fixed`,top:0,left:0,width:1,height:1,margin:-1,border:0,padding:0,overflow:`hidden`,clip:`rect(0 0 0 0)`,clipPath:`inset(100%)`,whiteSpace:`nowrap`},role:`status`,"aria-live":r,"aria-atomic":!0},n)}function gh(){let[e,t]=(0,x.useState)(``);return{announce:(0,x.useCallback)(e=>{e!=null&&t(e)},[]),announcement:e}}var _h=(0,x.createContext)(null);function vh(e){let t=(0,x.useContext)(_h);(0,x.useEffect)(()=>{if(!t)throw Error(`useDndMonitor must be used within a children of <DndContext>`);return t(e)},[e,t])}function yh(){let[e]=(0,x.useState)(()=>new Set),t=(0,x.useCallback)(t=>(e.add(t),()=>e.delete(t)),[e]);return[(0,x.useCallback)(t=>{let{type:n,event:r}=t;e.forEach(e=>e[n]?.call(e,r))},[e]),t]}var bh={draggable:`
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `},xh={onDragStart(e){let{active:t}=e;return`Picked up draggable item `+t.id+`.`},onDragOver(e){let{active:t,over:n}=e;return n?`Draggable item `+t.id+` was moved over droppable area `+n.id+`.`:`Draggable item `+t.id+` is no longer over a droppable area.`},onDragEnd(e){let{active:t,over:n}=e;return n?`Draggable item `+t.id+` was dropped over droppable area `+n.id:`Draggable item `+t.id+` was dropped.`},onDragCancel(e){let{active:t}=e;return`Dragging was cancelled. Draggable item `+t.id+` was dropped.`}};function Sh(e){let{announcements:t=xh,container:n,hiddenTextDescribedById:r,screenReaderInstructions:i=bh}=e,{announce:a,announcement:o}=gh(),s=nh(`DndLiveRegion`),[c,l]=(0,x.useState)(!1);if((0,x.useEffect)(()=>{l(!0)},[]),vh((0,x.useMemo)(()=>({onDragStart(e){let{active:n}=e;a(t.onDragStart({active:n}))},onDragMove(e){let{active:n,over:r}=e;t.onDragMove&&a(t.onDragMove({active:n,over:r}))},onDragOver(e){let{active:n,over:r}=e;a(t.onDragOver({active:n,over:r}))},onDragEnd(e){let{active:n,over:r}=e;a(t.onDragEnd({active:n,over:r}))},onDragCancel(e){let{active:n,over:r}=e;a(t.onDragCancel({active:n,over:r}))}}),[a,t])),!c)return null;let u=x.createElement(x.Fragment,null,x.createElement(mh,{id:r,value:i.draggable}),x.createElement(hh,{id:s,announcement:o}));return n?(0,Rm.createPortal)(u,n):u}var Ch;(function(e){e.DragStart=`dragStart`,e.DragMove=`dragMove`,e.DragEnd=`dragEnd`,e.DragCancel=`dragCancel`,e.DragOver=`dragOver`,e.RegisterDroppable=`registerDroppable`,e.SetDroppableDisabled=`setDroppableDisabled`,e.UnregisterDroppable=`unregisterDroppable`})(Ch||={});function wh(){}function Th(e,t){return(0,x.useMemo)(()=>({sensor:e,options:t??{}}),[e,t])}function Eh(){var e=[...arguments];return(0,x.useMemo)(()=>[...e].filter(e=>e!=null),[...e])}var Dh=Object.freeze({x:0,y:0});function Oh(e,t){return Math.sqrt((e.x-t.x)**2+(e.y-t.y)**2)}function kh(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return n-r}function Ah(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return r-n}function jh(e,t){if(!e||e.length===0)return null;let[n]=e;return t?n[t]:n}function Mh(e,t,n){return t===void 0&&(t=e.left),n===void 0&&(n=e.top),{x:t+e.width*.5,y:n+e.height*.5}}var Nh=e=>{let{collisionRect:t,droppableRects:n,droppableContainers:r}=e,i=Mh(t,t.left,t.top),a=[];for(let e of r){let{id:t}=e,r=n.get(t);if(r){let n=Oh(Mh(r),i);a.push({id:t,data:{droppableContainer:e,value:n}})}}return a.sort(kh)};function Ph(e,t){let n=Math.max(t.top,e.top),r=Math.max(t.left,e.left),i=Math.min(t.left+t.width,e.left+e.width),a=Math.min(t.top+t.height,e.top+e.height),o=i-r,s=a-n;if(r<i&&n<a){let n=t.width*t.height,r=e.width*e.height,i=o*s,a=i/(n+r-i);return Number(a.toFixed(4))}return 0}var Fh=e=>{let{collisionRect:t,droppableRects:n,droppableContainers:r}=e,i=[];for(let e of r){let{id:r}=e,a=n.get(r);if(a){let n=Ph(a,t);n>0&&i.push({id:r,data:{droppableContainer:e,value:n}})}}return i.sort(Ah)};function Ih(e,t,n){return{...e,scaleX:t&&n?t.width/n.width:1,scaleY:t&&n?t.height/n.height:1}}function Lh(e,t){return e&&t?{x:e.left-t.left,y:e.top-t.top}:Dh}function Rh(e){return function(t){return[...arguments].slice(1).reduce((t,n)=>({...t,top:t.top+e*n.y,bottom:t.bottom+e*n.y,left:t.left+e*n.x,right:t.right+e*n.x}),{...t})}}var zh=Rh(1);function Bh(e){if(e.startsWith(`matrix3d(`)){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}else if(e.startsWith(`matrix(`)){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}function Vh(e,t,n){let r=Bh(t);if(!r)return e;let{scaleX:i,scaleY:a,x:o,y:s}=r,c=e.left-o-(1-i)*parseFloat(n),l=e.top-s-(1-a)*parseFloat(n.slice(n.indexOf(` `)+1)),u=i?e.width/i:e.width,d=a?e.height/a:e.height;return{width:u,height:d,top:l,right:c+u,bottom:l+d,left:c}}var Hh={ignoreTransform:!1};function Uh(e,t){t===void 0&&(t=Hh);let n=e.getBoundingClientRect();if(t.ignoreTransform){let{transform:t,transformOrigin:r}=Um(e).getComputedStyle(e);t&&(n=Vh(n,t,r))}let{top:r,left:i,width:a,height:o,bottom:s,right:c}=n;return{top:r,left:i,width:a,height:o,bottom:s,right:c}}function Wh(e){return Uh(e,{ignoreTransform:!0})}function Gh(e){let t=e.innerWidth,n=e.innerHeight;return{top:0,left:0,right:t,bottom:n,width:t,height:n}}function Kh(e,t){return t===void 0&&(t=Um(e).getComputedStyle(e)),t.position===`fixed`}function qh(e,t){t===void 0&&(t=Um(e).getComputedStyle(e));let n=/(auto|scroll|overlay)/;return[`overflow`,`overflowX`,`overflowY`].some(e=>{let r=t[e];return typeof r==`string`?n.test(r):!1})}function Jh(e,t){let n=[];function r(i){if(t!=null&&n.length>=t||!i)return n;if(Wm(i)&&i.scrollingElement!=null&&!n.includes(i.scrollingElement))return n.push(i.scrollingElement),n;if(!Gm(i)||Km(i)||n.includes(i))return n;let a=Um(e).getComputedStyle(i);return i!==e&&qh(i,a)&&n.push(i),Kh(i,a)?n:r(i.parentNode)}return e?r(e):n}function Yh(e){let[t]=Jh(e,1);return t??null}function Xh(e){return!Bm||!e?null:Vm(e)?e:Hm(e)?Wm(e)||e===qm(e).scrollingElement?window:Gm(e)?e:null:null}function Zh(e){return Vm(e)?e.scrollX:e.scrollLeft}function Qh(e){return Vm(e)?e.scrollY:e.scrollTop}function $h(e){return{x:Zh(e),y:Qh(e)}}var eg;(function(e){e[e.Forward=1]=`Forward`,e[e.Backward=-1]=`Backward`})(eg||={});function tg(e){return!Bm||!e?!1:e===document.scrollingElement}function ng(e){let t={x:0,y:0},n=tg(e)?{height:window.innerHeight,width:window.innerWidth}:{height:e.clientHeight,width:e.clientWidth},r={x:e.scrollWidth-n.width,y:e.scrollHeight-n.height};return{isTop:e.scrollTop<=t.y,isLeft:e.scrollLeft<=t.x,isBottom:e.scrollTop>=r.y,isRight:e.scrollLeft>=r.x,maxScroll:r,minScroll:t}}var rg={x:.2,y:.2};function ig(e,t,n,r,i){let{top:a,left:o,right:s,bottom:c}=n;r===void 0&&(r=10),i===void 0&&(i=rg);let{isTop:l,isBottom:u,isLeft:d,isRight:f}=ng(e),p={x:0,y:0},m={x:0,y:0},h={height:t.height*i.y,width:t.width*i.x};return!l&&a<=t.top+h.height?(p.y=eg.Backward,m.y=r*Math.abs((t.top+h.height-a)/h.height)):!u&&c>=t.bottom-h.height&&(p.y=eg.Forward,m.y=r*Math.abs((t.bottom-h.height-c)/h.height)),!f&&s>=t.right-h.width?(p.x=eg.Forward,m.x=r*Math.abs((t.right-h.width-s)/h.width)):!d&&o<=t.left+h.width&&(p.x=eg.Backward,m.x=r*Math.abs((t.left+h.width-o)/h.width)),{direction:p,speed:m}}function ag(e){if(e===document.scrollingElement){let{innerWidth:e,innerHeight:t}=window;return{top:0,left:0,right:e,bottom:t,width:e,height:t}}let{top:t,left:n,right:r,bottom:i}=e.getBoundingClientRect();return{top:t,left:n,right:r,bottom:i,width:e.clientWidth,height:e.clientHeight}}function og(e){return e.reduce((e,t)=>ih(e,$h(t)),Dh)}function sg(e){return e.reduce((e,t)=>e+Zh(t),0)}function cg(e){return e.reduce((e,t)=>e+Qh(t),0)}function lg(e,t){if(t===void 0&&(t=Uh),!e)return;let{top:n,left:r,bottom:i,right:a}=t(e);Yh(e)&&(i<=0||a<=0||n>=window.innerHeight||r>=window.innerWidth)&&e.scrollIntoView({block:`center`,inline:`center`})}var ug=[[`x`,[`left`,`right`],sg],[`y`,[`top`,`bottom`],cg]],dg=class{constructor(e,t){this.rect=void 0,this.width=void 0,this.height=void 0,this.top=void 0,this.bottom=void 0,this.right=void 0,this.left=void 0;let n=Jh(t),r=og(n);this.rect={...e},this.width=e.width,this.height=e.height;for(let[e,t,i]of ug)for(let a of t)Object.defineProperty(this,a,{get:()=>{let t=i(n),o=r[e]-t;return this.rect[a]+o},enumerable:!0});Object.defineProperty(this,`rect`,{enumerable:!1})}},fg=class{constructor(e){this.target=void 0,this.listeners=[],this.removeAll=()=>{this.listeners.forEach(e=>this.target?.removeEventListener(...e))},this.target=e}add(e,t,n){var r;(r=this.target)==null||r.addEventListener(e,t,n),this.listeners.push([e,t,n])}};function pg(e){let{EventTarget:t}=Um(e);return e instanceof t?e:qm(e)}function mg(e,t){let n=Math.abs(e.x),r=Math.abs(e.y);return typeof t==`number`?Math.sqrt(n**2+r**2)>t:`x`in t&&`y`in t?n>t.x&&r>t.y:`x`in t?n>t.x:`y`in t?r>t.y:!1}var hg;(function(e){e.Click=`click`,e.DragStart=`dragstart`,e.Keydown=`keydown`,e.ContextMenu=`contextmenu`,e.Resize=`resize`,e.SelectionChange=`selectionchange`,e.VisibilityChange=`visibilitychange`})(hg||={});function gg(e){e.preventDefault()}function _g(e){e.stopPropagation()}var vg;(function(e){e.Space=`Space`,e.Down=`ArrowDown`,e.Right=`ArrowRight`,e.Left=`ArrowLeft`,e.Up=`ArrowUp`,e.Esc=`Escape`,e.Enter=`Enter`,e.Tab=`Tab`})(vg||={});var yg={start:[vg.Space,vg.Enter],cancel:[vg.Esc],end:[vg.Space,vg.Enter,vg.Tab]},bg=(e,t)=>{let{currentCoordinates:n}=t;switch(e.code){case vg.Right:return{...n,x:n.x+25};case vg.Left:return{...n,x:n.x-25};case vg.Down:return{...n,y:n.y+25};case vg.Up:return{...n,y:n.y-25}}},xg=class{constructor(e){this.props=void 0,this.autoScrollEnabled=!1,this.referenceCoordinates=void 0,this.listeners=void 0,this.windowListeners=void 0,this.props=e;let{event:{target:t}}=e;this.props=e,this.listeners=new fg(qm(t)),this.windowListeners=new fg(Um(t)),this.handleKeyDown=this.handleKeyDown.bind(this),this.handleCancel=this.handleCancel.bind(this),this.attach()}attach(){this.handleStart(),this.windowListeners.add(hg.Resize,this.handleCancel),this.windowListeners.add(hg.VisibilityChange,this.handleCancel),setTimeout(()=>this.listeners.add(hg.Keydown,this.handleKeyDown))}handleStart(){let{activeNode:e,onStart:t}=this.props,n=e.node.current;n&&lg(n),t(Dh)}handleKeyDown(e){if(sh(e)){let{active:t,context:n,options:r}=this.props,{keyboardCodes:i=yg,coordinateGetter:a=bg,scrollBehavior:o=`smooth`}=r,{code:s}=e;if(i.end.includes(s)){this.handleEnd(e);return}if(i.cancel.includes(s)){this.handleCancel(e);return}let{collisionRect:c}=n.current,l=c?{x:c.left,y:c.top}:Dh;this.referenceCoordinates||=l;let u=a(e,{active:t,context:n.current,currentCoordinates:l});if(u){let t=ah(u,l),r={x:0,y:0},{scrollableAncestors:i}=n.current;for(let n of i){let i=e.code,{isTop:a,isRight:s,isLeft:c,isBottom:l,maxScroll:d,minScroll:f}=ng(n),p=ag(n),m={x:Math.min(i===vg.Right?p.right-p.width/2:p.right,Math.max(i===vg.Right?p.left:p.left+p.width/2,u.x)),y:Math.min(i===vg.Down?p.bottom-p.height/2:p.bottom,Math.max(i===vg.Down?p.top:p.top+p.height/2,u.y))},h=i===vg.Right&&!s||i===vg.Left&&!c,g=i===vg.Down&&!l||i===vg.Up&&!a;if(h&&m.x!==u.x){let e=n.scrollLeft+t.x,a=i===vg.Right&&e<=d.x||i===vg.Left&&e>=f.x;if(a&&!t.y){n.scrollTo({left:e,behavior:o});return}a?r.x=n.scrollLeft-e:r.x=i===vg.Right?n.scrollLeft-d.x:n.scrollLeft-f.x,r.x&&n.scrollBy({left:-r.x,behavior:o});break}else if(g&&m.y!==u.y){let e=n.scrollTop+t.y,a=i===vg.Down&&e<=d.y||i===vg.Up&&e>=f.y;if(a&&!t.x){n.scrollTo({top:e,behavior:o});return}a?r.y=n.scrollTop-e:r.y=i===vg.Down?n.scrollTop-d.y:n.scrollTop-f.y,r.y&&n.scrollBy({top:-r.y,behavior:o});break}}this.handleMove(e,ih(ah(u,this.referenceCoordinates),r))}}}handleMove(e,t){let{onMove:n}=this.props;e.preventDefault(),n(t)}handleEnd(e){let{onEnd:t}=this.props;e.preventDefault(),this.detach(),t()}handleCancel(e){let{onCancel:t}=this.props;e.preventDefault(),this.detach(),t()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll()}};xg.activators=[{eventName:`onKeyDown`,handler:(e,t,n)=>{let{keyboardCodes:r=yg,onActivation:i}=t,{active:a}=n,{code:o}=e.nativeEvent;if(r.start.includes(o)){let t=a.activatorNode.current;return t&&e.target!==t?!1:(e.preventDefault(),i?.({event:e.nativeEvent}),!0)}return!1}}];function Sg(e){return!!(e&&`distance`in e)}function Cg(e){return!!(e&&`delay`in e)}var wg=class{constructor(e,t,n){n===void 0&&(n=pg(e.event.target)),this.props=void 0,this.events=void 0,this.autoScrollEnabled=!0,this.document=void 0,this.activated=!1,this.initialCoordinates=void 0,this.timeoutId=null,this.listeners=void 0,this.documentListeners=void 0,this.windowListeners=void 0,this.props=e,this.events=t;let{event:r}=e,{target:i}=r;this.props=e,this.events=t,this.document=qm(i),this.documentListeners=new fg(this.document),this.listeners=new fg(n),this.windowListeners=new fg(Um(i)),this.initialCoordinates=lh(r)??Dh,this.handleStart=this.handleStart.bind(this),this.handleMove=this.handleMove.bind(this),this.handleEnd=this.handleEnd.bind(this),this.handleCancel=this.handleCancel.bind(this),this.handleKeydown=this.handleKeydown.bind(this),this.removeTextSelection=this.removeTextSelection.bind(this),this.attach()}attach(){let{events:e,props:{options:{activationConstraint:t,bypassActivationConstraint:n}}}=this;if(this.listeners.add(e.move.name,this.handleMove,{passive:!1}),this.listeners.add(e.end.name,this.handleEnd),e.cancel&&this.listeners.add(e.cancel.name,this.handleCancel),this.windowListeners.add(hg.Resize,this.handleCancel),this.windowListeners.add(hg.DragStart,gg),this.windowListeners.add(hg.VisibilityChange,this.handleCancel),this.windowListeners.add(hg.ContextMenu,gg),this.documentListeners.add(hg.Keydown,this.handleKeydown),t){if(n!=null&&n({event:this.props.event,activeNode:this.props.activeNode,options:this.props.options}))return this.handleStart();if(Cg(t)){this.timeoutId=setTimeout(this.handleStart,t.delay),this.handlePending(t);return}if(Sg(t)){this.handlePending(t);return}}this.handleStart()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll(),setTimeout(this.documentListeners.removeAll,50),this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}handlePending(e,t){let{active:n,onPending:r}=this.props;r(n,e,this.initialCoordinates,t)}handleStart(){let{initialCoordinates:e}=this,{onStart:t}=this.props;e&&(this.activated=!0,this.documentListeners.add(hg.Click,_g,{capture:!0}),this.removeTextSelection(),this.documentListeners.add(hg.SelectionChange,this.removeTextSelection),t(e))}handleMove(e){let{activated:t,initialCoordinates:n,props:r}=this,{onMove:i,options:{activationConstraint:a}}=r;if(!n)return;let o=lh(e)??Dh,s=ah(n,o);if(!t&&a){if(Sg(a)){if(a.tolerance!=null&&mg(s,a.tolerance))return this.handleCancel();if(mg(s,a.distance))return this.handleStart()}if(Cg(a)&&mg(s,a.tolerance))return this.handleCancel();this.handlePending(a,s);return}e.cancelable&&e.preventDefault(),i(o)}handleEnd(){let{onAbort:e,onEnd:t}=this.props;this.detach(),this.activated||e(this.props.active),t()}handleCancel(){let{onAbort:e,onCancel:t}=this.props;this.detach(),this.activated||e(this.props.active),t()}handleKeydown(e){e.code===vg.Esc&&this.handleCancel()}removeTextSelection(){var e;(e=this.document.getSelection())==null||e.removeAllRanges()}},Tg={cancel:{name:`pointercancel`},move:{name:`pointermove`},end:{name:`pointerup`}},Eg=class extends wg{constructor(e){let{event:t}=e,n=qm(t.target);super(e,Tg,n)}};Eg.activators=[{eventName:`onPointerDown`,handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return!n.isPrimary||n.button!==0?!1:(r?.({event:n}),!0)}}];var Dg={move:{name:`mousemove`},end:{name:`mouseup`}},Og;(function(e){e[e.RightClick=2]=`RightClick`})(Og||={});var kg=class extends wg{constructor(e){super(e,Dg,qm(e.event.target))}};kg.activators=[{eventName:`onMouseDown`,handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return n.button===Og.RightClick?!1:(r?.({event:n}),!0)}}];var Ag={cancel:{name:`touchcancel`},move:{name:`touchmove`},end:{name:`touchend`}},jg=class extends wg{constructor(e){super(e,Ag)}static setup(){return window.addEventListener(Ag.move.name,e,{capture:!1,passive:!1}),function(){window.removeEventListener(Ag.move.name,e)};function e(){}}};jg.activators=[{eventName:`onTouchStart`,handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t,{touches:i}=n;return i.length>1?!1:(r?.({event:n}),!0)}}];var Mg;(function(e){e[e.Pointer=0]=`Pointer`,e[e.DraggableRect=1]=`DraggableRect`})(Mg||={});var Ng;(function(e){e[e.TreeOrder=0]=`TreeOrder`,e[e.ReversedTreeOrder=1]=`ReversedTreeOrder`})(Ng||={});function Pg(e){let{acceleration:t,activator:n=Mg.Pointer,canScroll:r,draggingRect:i,enabled:a,interval:o=5,order:s=Ng.TreeOrder,pointerCoordinates:c,scrollableAncestors:l,scrollableAncestorRects:u,delta:d,threshold:f}=e,p=Ig({delta:d,disabled:!a}),[m,h]=Xm(),g=(0,x.useRef)({x:0,y:0}),_=(0,x.useRef)({x:0,y:0}),v=(0,x.useMemo)(()=>{switch(n){case Mg.Pointer:return c?{top:c.y,bottom:c.y,left:c.x,right:c.x}:null;case Mg.DraggableRect:return i}},[n,i,c]),y=(0,x.useRef)(null),b=(0,x.useCallback)(()=>{let e=y.current;if(!e)return;let t=g.current.x*_.current.x,n=g.current.y*_.current.y;e.scrollBy(t,n)},[]),S=(0,x.useMemo)(()=>s===Ng.TreeOrder?[...l].reverse():l,[s,l]);(0,x.useEffect)(()=>{if(!a||!l.length||!v){h();return}for(let e of S){if(r?.(e)===!1)continue;let n=u[l.indexOf(e)];if(!n)continue;let{direction:i,speed:a}=ig(e,n,v,t,f);for(let e of[`x`,`y`])p[e][i[e]]||(a[e]=0,i[e]=0);if(a.x>0||a.y>0){h(),y.current=e,m(b,o),g.current=a,_.current=i;return}}g.current={x:0,y:0},_.current={x:0,y:0},h()},[t,b,r,h,a,o,JSON.stringify(v),JSON.stringify(p),m,l,S,u,JSON.stringify(f)])}var Fg={x:{[eg.Backward]:!1,[eg.Forward]:!1},y:{[eg.Backward]:!1,[eg.Forward]:!1}};function Ig(e){let{delta:t,disabled:n}=e,r=eh(t);return Qm(e=>{if(n||!r||!e)return Fg;let i={x:Math.sign(t.x-r.x),y:Math.sign(t.y-r.y)};return{x:{[eg.Backward]:e.x[eg.Backward]||i.x===-1,[eg.Forward]:e.x[eg.Forward]||i.x===1},y:{[eg.Backward]:e.y[eg.Backward]||i.y===-1,[eg.Forward]:e.y[eg.Forward]||i.y===1}}},[n,t,r])}function Lg(e,t){let n=t==null?void 0:e.get(t),r=n?n.node.current:null;return Qm(e=>t==null?null:r??e??null,[r,t])}function Rg(e,t){return(0,x.useMemo)(()=>e.reduce((e,n)=>{let{sensor:r}=n,i=r.activators.map(e=>({eventName:e.eventName,handler:t(e.handler,n)}));return[...e,...i]},[]),[e,t])}var zg;(function(e){e[e.Always=0]=`Always`,e[e.BeforeDragging=1]=`BeforeDragging`,e[e.WhileDragging=2]=`WhileDragging`})(zg||={});var Bg;(function(e){e.Optimized=`optimized`})(Bg||={});var Vg=new Map;function Hg(e,t){let{dragging:n,dependencies:r,config:i}=t,[a,o]=(0,x.useState)(null),{frequency:s,measure:c,strategy:l}=i,u=(0,x.useRef)(e),d=g(),f=Zm(d),p=(0,x.useCallback)(function(e){e===void 0&&(e=[]),!f.current&&o(t=>t===null?e:t.concat(e.filter(e=>!t.includes(e))))},[f]),m=(0,x.useRef)(null),h=Qm(t=>{if(d&&!n)return Vg;if(!t||t===Vg||u.current!==e||a!=null){let t=new Map;for(let n of e){if(!n)continue;if(a&&a.length>0&&!a.includes(n.id)&&n.rect.current){t.set(n.id,n.rect.current);continue}let e=n.node.current,r=e?new dg(c(e),e):null;n.rect.current=r,r&&t.set(n.id,r)}return t}return t},[e,a,n,d,c]);return(0,x.useEffect)(()=>{u.current=e},[e]),(0,x.useEffect)(()=>{d||p()},[n,d]),(0,x.useEffect)(()=>{a&&a.length>0&&o(null)},[JSON.stringify(a)]),(0,x.useEffect)(()=>{d||typeof s!=`number`||m.current!==null||(m.current=setTimeout(()=>{p(),m.current=null},s))},[s,d,p,...r]),{droppableRects:h,measureDroppableContainers:p,measuringScheduled:a!=null};function g(){switch(l){case zg.Always:return!1;case zg.BeforeDragging:return n;default:return!n}}}function Ug(e,t){return Qm(n=>e?n||(typeof t==`function`?t(e):e):null,[t,e])}function Wg(e,t){return Ug(e,t)}function Gg(e){let{callback:t,disabled:n}=e,r=Ym(t),i=(0,x.useMemo)(()=>{if(n||typeof window>`u`||window.MutationObserver===void 0)return;let{MutationObserver:e}=window;return new e(r)},[r,n]);return(0,x.useEffect)(()=>()=>i?.disconnect(),[i]),i}function Kg(e){let{callback:t,disabled:n}=e,r=Ym(t),i=(0,x.useMemo)(()=>{if(n||typeof window>`u`||window.ResizeObserver===void 0)return;let{ResizeObserver:e}=window;return new e(r)},[n]);return(0,x.useEffect)(()=>()=>i?.disconnect(),[i]),i}function qg(e){return new dg(Uh(e),e)}function Jg(e,t,n){t===void 0&&(t=qg);let[r,i]=(0,x.useState)(null);function a(){i(r=>{if(!e)return null;if(e.isConnected===!1)return r??n??null;let i=t(e);return JSON.stringify(r)===JSON.stringify(i)?r:i})}let o=Gg({callback(t){if(e)for(let n of t){let{type:t,target:r}=n;if(t===`childList`&&r instanceof HTMLElement&&r.contains(e)){a();break}}}}),s=Kg({callback:a});return Jm(()=>{a(),e?(s?.observe(e),o?.observe(document.body,{childList:!0,subtree:!0})):(s?.disconnect(),o?.disconnect())},[e]),r}function Yg(e){return Lh(e,Ug(e))}var Xg=[];function Zg(e){let t=(0,x.useRef)(e),n=Qm(n=>e?n&&n!==Xg&&e&&t.current&&e.parentNode===t.current.parentNode?n:Jh(e):Xg,[e]);return(0,x.useEffect)(()=>{t.current=e},[e]),n}function Qg(e){let[t,n]=(0,x.useState)(null),r=(0,x.useRef)(e),i=(0,x.useCallback)(e=>{let t=Xh(e.target);t&&n(e=>e?(e.set(t,$h(t)),new Map(e)):null)},[]);return(0,x.useEffect)(()=>{let t=r.current;if(e!==t){a(t);let o=e.map(e=>{let t=Xh(e);return t?(t.addEventListener(`scroll`,i,{passive:!0}),[t,$h(t)]):null}).filter(e=>e!=null);n(o.length?new Map(o):null),r.current=e}return()=>{a(e),a(t)};function a(e){e.forEach(e=>{Xh(e)?.removeEventListener(`scroll`,i)})}},[i,e]),(0,x.useMemo)(()=>e.length?t?Array.from(t.values()).reduce((e,t)=>ih(e,t),Dh):og(e):Dh,[e,t])}function $g(e,t){t===void 0&&(t=[]);let n=(0,x.useRef)(null);return(0,x.useEffect)(()=>{n.current=null},t),(0,x.useEffect)(()=>{let t=e!==Dh;t&&!n.current&&(n.current=e),!t&&n.current&&(n.current=null)},[e]),n.current?ah(e,n.current):Dh}function e_(e){(0,x.useEffect)(()=>{if(!Bm)return;let t=e.map(e=>{let{sensor:t}=e;return t.setup==null?void 0:t.setup()});return()=>{for(let e of t)e?.()}},e.map(e=>{let{sensor:t}=e;return t}))}function t_(e,t){return(0,x.useMemo)(()=>e.reduce((e,n)=>{let{eventName:r,handler:i}=n;return e[r]=e=>{i(e,t)},e},{}),[e,t])}function n_(e){return(0,x.useMemo)(()=>e?Gh(e):null,[e])}var r_=[];function i_(e,t){t===void 0&&(t=Uh);let[n]=e,r=n_(n?Um(n):null),[i,a]=(0,x.useState)(r_);function o(){a(()=>e.length?e.map(e=>tg(e)?r:new dg(t(e),e)):r_)}let s=Kg({callback:o});return Jm(()=>{s?.disconnect(),o(),e.forEach(e=>s?.observe(e))},[e]),i}function a_(e){if(!e)return null;if(e.children.length>1)return e;let t=e.children[0];return Gm(t)?t:e}function o_(e){let{measure:t}=e,[n,r]=(0,x.useState)(null),i=Kg({callback:(0,x.useCallback)(e=>{for(let{target:n}of e)if(Gm(n)){r(e=>{let r=t(n);return e?{...e,width:r.width,height:r.height}:r});break}},[t])}),[a,o]=$m((0,x.useCallback)(e=>{let n=a_(e);i?.disconnect(),n&&i?.observe(n),r(n?t(n):null)},[t,i]));return(0,x.useMemo)(()=>({nodeRef:a,rect:n,setRef:o}),[n,a,o])}var s_=[{sensor:Eg,options:{}},{sensor:xg,options:{}}],c_={current:{}},l_={draggable:{measure:Wh},droppable:{measure:Wh,strategy:zg.WhileDragging,frequency:Bg.Optimized},dragOverlay:{measure:Uh}},u_=class extends Map{get(e){return e==null?void 0:super.get(e)??void 0}toArray(){return Array.from(this.values())}getEnabled(){return this.toArray().filter(e=>{let{disabled:t}=e;return!t})}getNodeFor(e){return this.get(e)?.node.current??void 0}},d_={activatorEvent:null,active:null,activeNode:null,activeNodeRect:null,collisions:null,containerNodeRect:null,draggableNodes:new Map,droppableRects:new Map,droppableContainers:new u_,over:null,dragOverlay:{nodeRef:{current:null},rect:null,setRef:wh},scrollableAncestors:[],scrollableAncestorRects:[],measuringConfiguration:l_,measureDroppableContainers:wh,windowRect:null,measuringScheduled:!1},f_={activatorEvent:null,activators:[],active:null,activeNodeRect:null,ariaDescribedById:{draggable:``},dispatch:wh,draggableNodes:new Map,over:null,measureDroppableContainers:wh},p_=(0,x.createContext)(f_),m_=(0,x.createContext)(d_);function h_(){return{draggable:{active:null,initialCoordinates:{x:0,y:0},nodes:new Map,translate:{x:0,y:0}},droppable:{containers:new u_}}}function g_(e,t){switch(t.type){case Ch.DragStart:return{...e,draggable:{...e.draggable,initialCoordinates:t.initialCoordinates,active:t.active}};case Ch.DragMove:return e.draggable.active==null?e:{...e,draggable:{...e.draggable,translate:{x:t.coordinates.x-e.draggable.initialCoordinates.x,y:t.coordinates.y-e.draggable.initialCoordinates.y}}};case Ch.DragEnd:case Ch.DragCancel:return{...e,draggable:{...e.draggable,active:null,initialCoordinates:{x:0,y:0},translate:{x:0,y:0}}};case Ch.RegisterDroppable:{let{element:n}=t,{id:r}=n,i=new u_(e.droppable.containers);return i.set(r,n),{...e,droppable:{...e.droppable,containers:i}}}case Ch.SetDroppableDisabled:{let{id:n,key:r,disabled:i}=t,a=e.droppable.containers.get(n);if(!a||r!==a.key)return e;let o=new u_(e.droppable.containers);return o.set(n,{...a,disabled:i}),{...e,droppable:{...e.droppable,containers:o}}}case Ch.UnregisterDroppable:{let{id:n,key:r}=t,i=e.droppable.containers.get(n);if(!i||r!==i.key)return e;let a=new u_(e.droppable.containers);return a.delete(n),{...e,droppable:{...e.droppable,containers:a}}}default:return e}}function __(e){let{disabled:t}=e,{active:n,activatorEvent:r,draggableNodes:i}=(0,x.useContext)(p_),a=eh(r),o=eh(n?.id);return(0,x.useEffect)(()=>{if(!t&&!r&&a&&o!=null){if(!sh(a)||document.activeElement===a.target)return;let e=i.get(o);if(!e)return;let{activatorNode:t,node:n}=e;if(!t.current&&!n.current)return;requestAnimationFrame(()=>{for(let e of[t.current,n.current]){if(!e)continue;let t=fh(e);if(t){t.focus();break}}})}},[r,t,i,o,a]),null}function v_(e,t){let{transform:n,...r}=t;return e!=null&&e.length?e.reduce((e,t)=>t({transform:e,...r}),n):n}function y_(e){return(0,x.useMemo)(()=>({draggable:{...l_.draggable,...e?.draggable},droppable:{...l_.droppable,...e?.droppable},dragOverlay:{...l_.dragOverlay,...e?.dragOverlay}}),[e?.draggable,e?.droppable,e?.dragOverlay])}function b_(e){let{activeNode:t,measure:n,initialRect:r,config:i=!0}=e,a=(0,x.useRef)(!1),{x:o,y:s}=typeof i==`boolean`?{x:i,y:i}:i;Jm(()=>{if(!o&&!s||!t){a.current=!1;return}if(a.current||!r)return;let e=t?.node.current;if(!e||e.isConnected===!1)return;let i=Lh(n(e),r);if(o||(i.x=0),s||(i.y=0),a.current=!0,Math.abs(i.x)>0||Math.abs(i.y)>0){let t=Yh(e);t&&t.scrollBy({top:i.y,left:i.x})}},[t,o,s,r,n])}var x_=(0,x.createContext)({...Dh,scaleX:1,scaleY:1}),S_;(function(e){e[e.Uninitialized=0]=`Uninitialized`,e[e.Initializing=1]=`Initializing`,e[e.Initialized=2]=`Initialized`})(S_||={});var C_=(0,x.memo)(function(e){let{id:t,accessibility:n,autoScroll:r=!0,children:i,sensors:a=s_,collisionDetection:o=Fh,measuring:s,modifiers:c,...l}=e,[u,d]=(0,x.useReducer)(g_,void 0,h_),[f,p]=yh(),[m,h]=(0,x.useState)(S_.Uninitialized),g=m===S_.Initialized,{draggable:{active:_,nodes:v,translate:y},droppable:{containers:b}}=u,S=_==null?null:v.get(_),C=(0,x.useRef)({initial:null,translated:null}),w=(0,x.useMemo)(()=>_==null?null:{id:_,data:S?.data??c_,rect:C},[_,S]),T=(0,x.useRef)(null),[E,D]=(0,x.useState)(null),[O,k]=(0,x.useState)(null),ee=Zm(l,Object.values(l)),A=nh(`DndDescribedBy`,t),te=(0,x.useMemo)(()=>b.getEnabled(),[b]),j=y_(s),{droppableRects:ne,measureDroppableContainers:M,measuringScheduled:N}=Hg(te,{dragging:g,dependencies:[y.x,y.y],config:j.droppable}),P=Lg(v,_),re=(0,x.useMemo)(()=>O?lh(O):null,[O]),ie=ke(),ae=Wg(P,j.draggable.measure);b_({activeNode:_==null?null:v.get(_),config:ie.layoutShiftCompensation,initialRect:ae,measure:j.draggable.measure});let F=Jg(P,j.draggable.measure,ae),I=Jg(P?P.parentElement:null),L=(0,x.useRef)({activatorEvent:null,active:null,activeNode:P,collisionRect:null,collisions:null,droppableRects:ne,draggableNodes:v,draggingNode:null,draggingNodeRect:null,droppableContainers:b,over:null,scrollableAncestors:[],scrollAdjustedTranslate:null}),R=b.getNodeFor(L.current.over?.id),z=o_({measure:j.dragOverlay.measure}),oe=z.nodeRef.current??P,se=g?z.rect??F:null,ce=!!(z.nodeRef.current&&z.rect),le=Yg(ce?null:F),ue=n_(oe?Um(oe):null),de=Zg(g?R??P:null),B=i_(de),fe=v_(c,{transform:{x:y.x-le.x,y:y.y-le.y,scaleX:1,scaleY:1},activatorEvent:O,active:w,activeNodeRect:F,containerNodeRect:I,draggingNodeRect:se,over:L.current.over,overlayNodeRect:z.rect,scrollableAncestors:de,scrollableAncestorRects:B,windowRect:ue}),pe=re?ih(re,y):null,me=Qg(de),he=$g(me),ge=$g(me,[F]),_e=ih(fe,he),ve=se?zh(se,fe):null,ye=w&&ve?o({active:w,collisionRect:ve,droppableRects:ne,droppableContainers:te,pointerCoordinates:pe}):null,be=jh(ye,`id`),[xe,Se]=(0,x.useState)(null),Ce=Ih(ce?fe:ih(fe,ge),xe?.rect??null,F),we=(0,x.useRef)(null),Te=(0,x.useCallback)((e,t)=>{let{sensor:n,options:r}=t;if(T.current==null)return;let i=v.get(T.current);if(!i)return;let a=e.nativeEvent;we.current=new n({active:T.current,activeNode:i,event:a,options:r,context:L,onAbort(e){if(!v.get(e))return;let{onDragAbort:t}=ee.current,n={id:e};t?.(n),f({type:`onDragAbort`,event:n})},onPending(e,t,n,r){if(!v.get(e))return;let{onDragPending:i}=ee.current,a={id:e,constraint:t,initialCoordinates:n,offset:r};i?.(a),f({type:`onDragPending`,event:a})},onStart(e){let t=T.current;if(t==null)return;let n=v.get(t);if(!n)return;let{onDragStart:r}=ee.current,i={activatorEvent:a,active:{id:t,data:n.data,rect:C}};(0,Rm.unstable_batchedUpdates)(()=>{r?.(i),h(S_.Initializing),d({type:Ch.DragStart,initialCoordinates:e,active:t}),f({type:`onDragStart`,event:i}),D(we.current),k(a)})},onMove(e){d({type:Ch.DragMove,coordinates:e})},onEnd:o(Ch.DragEnd),onCancel:o(Ch.DragCancel)});function o(e){return async function(){let{active:t,collisions:n,over:r,scrollAdjustedTranslate:i}=L.current,o=null;if(t&&i){let{cancelDrop:s}=ee.current;o={activatorEvent:a,active:t,collisions:n,delta:i,over:r},e===Ch.DragEnd&&typeof s==`function`&&await Promise.resolve(s(o))&&(e=Ch.DragCancel)}T.current=null,(0,Rm.unstable_batchedUpdates)(()=>{d({type:e}),h(S_.Uninitialized),Se(null),D(null),k(null),we.current=null;let t=e===Ch.DragEnd?`onDragEnd`:`onDragCancel`;if(o){let e=ee.current[t];e?.(o),f({type:t,event:o})}})}}},[v]),Ee=Rg(a,(0,x.useCallback)((e,t)=>(n,r)=>{let i=n.nativeEvent,a=v.get(r);if(T.current!==null||!a||i.dndKit||i.defaultPrevented)return;let o={active:a};e(n,t.options,o)===!0&&(i.dndKit={capturedBy:t.sensor},T.current=r,Te(n,t))},[v,Te]));e_(a),Jm(()=>{F&&m===S_.Initializing&&h(S_.Initialized)},[F,m]),(0,x.useEffect)(()=>{let{onDragMove:e}=ee.current,{active:t,activatorEvent:n,collisions:r,over:i}=L.current;if(!t||!n)return;let a={active:t,activatorEvent:n,collisions:r,delta:{x:_e.x,y:_e.y},over:i};(0,Rm.unstable_batchedUpdates)(()=>{e?.(a),f({type:`onDragMove`,event:a})})},[_e.x,_e.y]),(0,x.useEffect)(()=>{let{active:e,activatorEvent:t,collisions:n,droppableContainers:r,scrollAdjustedTranslate:i}=L.current;if(!e||T.current==null||!t||!i)return;let{onDragOver:a}=ee.current,o=r.get(be),s=o&&o.rect.current?{id:o.id,rect:o.rect.current,data:o.data,disabled:o.disabled}:null,c={active:e,activatorEvent:t,collisions:n,delta:{x:i.x,y:i.y},over:s};(0,Rm.unstable_batchedUpdates)(()=>{Se(s),a?.(c),f({type:`onDragOver`,event:c})})},[be]),Jm(()=>{L.current={activatorEvent:O,active:w,activeNode:P,collisionRect:ve,collisions:ye,droppableRects:ne,draggableNodes:v,draggingNode:oe,draggingNodeRect:se,droppableContainers:b,over:xe,scrollableAncestors:de,scrollAdjustedTranslate:_e},C.current={initial:se,translated:ve}},[w,P,ye,ve,v,oe,se,ne,b,xe,de,_e]),Pg({...ie,delta:y,draggingRect:ve,pointerCoordinates:pe,scrollableAncestors:de,scrollableAncestorRects:B});let De=(0,x.useMemo)(()=>({active:w,activeNode:P,activeNodeRect:F,activatorEvent:O,collisions:ye,containerNodeRect:I,dragOverlay:z,draggableNodes:v,droppableContainers:b,droppableRects:ne,over:xe,measureDroppableContainers:M,scrollableAncestors:de,scrollableAncestorRects:B,measuringConfiguration:j,measuringScheduled:N,windowRect:ue}),[w,P,F,O,ye,I,z,v,b,ne,xe,M,de,B,j,N,ue]),Oe=(0,x.useMemo)(()=>({activatorEvent:O,activators:Ee,active:w,activeNodeRect:F,ariaDescribedById:{draggable:A},dispatch:d,draggableNodes:v,over:xe,measureDroppableContainers:M}),[O,Ee,w,F,d,A,v,xe,M]);return x.createElement(_h.Provider,{value:p},x.createElement(p_.Provider,{value:Oe},x.createElement(m_.Provider,{value:De},x.createElement(x_.Provider,{value:Ce},i)),x.createElement(__,{disabled:n?.restoreFocus===!1})),x.createElement(Sh,{...n,hiddenTextDescribedById:A}));function ke(){let e=E?.autoScrollEnabled===!1,t=typeof r==`object`?r.enabled===!1:r===!1,n=g&&!e&&!t;return typeof r==`object`?{...r,enabled:n}:{enabled:n}}}),w_=(0,x.createContext)(null),T_=`button`,E_=`Draggable`;function D_(e){let{id:t,data:n,disabled:r=!1,attributes:i}=e,a=nh(E_),{activators:o,activatorEvent:s,active:c,activeNodeRect:l,ariaDescribedById:u,draggableNodes:d,over:f}=(0,x.useContext)(p_),{role:p=T_,roleDescription:m=`draggable`,tabIndex:h=0}=i??{},g=c?.id===t,_=(0,x.useContext)(g?x_:w_),[v,y]=$m(),[b,S]=$m(),C=t_(o,t),w=Zm(n);return Jm(()=>(d.set(t,{id:t,key:a,node:v,activatorNode:b,data:w}),()=>{let e=d.get(t);e&&e.key===a&&d.delete(t)}),[d,t]),{active:c,activatorEvent:s,activeNodeRect:l,attributes:(0,x.useMemo)(()=>({role:p,tabIndex:h,"aria-disabled":r,"aria-pressed":g&&p===T_?!0:void 0,"aria-roledescription":m,"aria-describedby":u.draggable}),[r,p,h,g,m,u.draggable]),isDragging:g,listeners:r?void 0:C,node:v,over:f,setNodeRef:y,setActivatorNodeRef:S,transform:_}}function O_(){return(0,x.useContext)(m_)}var k_=`Droppable`,A_={timeout:25};function j_(e){let{data:t,disabled:n=!1,id:r,resizeObserverConfig:i}=e,a=nh(k_),{active:o,dispatch:s,over:c,measureDroppableContainers:l}=(0,x.useContext)(p_),u=(0,x.useRef)({disabled:n}),d=(0,x.useRef)(!1),f=(0,x.useRef)(null),p=(0,x.useRef)(null),{disabled:m,updateMeasurementsFor:h,timeout:g}={...A_,...i},_=Zm(h??r),v=Kg({callback:(0,x.useCallback)(()=>{if(!d.current){d.current=!0;return}p.current!=null&&clearTimeout(p.current),p.current=setTimeout(()=>{l(Array.isArray(_.current)?_.current:[_.current]),p.current=null},g)},[g]),disabled:m||!o}),[y,b]=$m((0,x.useCallback)((e,t)=>{v&&(t&&(v.unobserve(t),d.current=!1),e&&v.observe(e))},[v])),S=Zm(t);return(0,x.useEffect)(()=>{!v||!y.current||(v.disconnect(),d.current=!1,v.observe(y.current))},[y,v]),(0,x.useEffect)(()=>(s({type:Ch.RegisterDroppable,element:{id:r,key:a,disabled:n,node:y,rect:f,data:S}}),()=>s({type:Ch.UnregisterDroppable,key:a,id:r})),[r]),(0,x.useEffect)(()=>{n!==u.current.disabled&&(s({type:Ch.SetDroppableDisabled,id:r,key:a,disabled:n}),u.current.disabled=n)},[r,a,n,s]),{active:o,rect:f,isOver:c?.id===r,node:y,over:c,setNodeRef:b}}var M_=G.div`
  min-height: calc(100vh - 180px);
  display: flex;
  flex-direction: column;
  gap: 24px;
`,N_=G.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 8px;
`,P_=G.h1`
  margin: 0;
  font-size: 32px;
`,F_=G.div`
  font-size: 22px;
  line-height: 1.2;
  font-weight: 800;
  color: ${({theme:e})=>e.colors.text};
  letter-spacing: 0.01em;
`,I_=G.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(180px, 1fr));
  gap: 16px;
  align-items: stretch;

  @media (max-width: 1180px) {
    grid-template-columns: repeat(3, minmax(200px, 1fr));
  }

  @media (max-width: 760px) {
    grid-template-columns: repeat(2, minmax(180px, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,L_=G.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
`,R_=G.div`
  min-height: 180px;
  height: ${({$height:e})=>`${e}px`};
  box-sizing: border-box;
  padding: 16px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 18px;
  background:
    linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01)),
    ${({theme:e})=>e.colors.surface};
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.18);
  opacity: ${({$disabled:e})=>e?.42:1};
  filter: ${({$disabled:e})=>e?`grayscale(0.45)`:`none`};
  transition: opacity 0.18s ease, filter 0.18s ease;
`,z_=G.div`
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
`,B_=G.div`
  font-size: 14px;
  line-height: 1.35;
  color: ${({theme:e})=>e.colors.mutedText};
  overflow-wrap: anywhere;
`,V_=G.div`
  min-height: 84px;
  padding: 10px;
  border-radius: 16px;
  border: 2px dashed
    ${({theme:e,$over:t,$disabled:n})=>n?`rgba(148, 163, 184, 0.22)`:t?e.colors.accent:e.colors.border};
  background: ${({$over:e,$disabled:t})=>t?`rgba(148, 163, 184, 0.05)`:e?`rgba(96,165,250,0.08)`:`transparent`};
  display: flex;
  flex-direction: column;
  gap: 8px;
  opacity: ${({$disabled:e})=>e?.42:1};
  filter: ${({$disabled:e})=>e?`grayscale(0.45)`:`none`};
  transition: opacity 0.18s ease, filter 0.18s ease, border-color 0.18s ease, background 0.18s ease;
`,H_=G.div`
  font-size: 13px;
  color: ${({theme:e})=>e.colors.mutedText};
  text-align: center;
  margin: auto 0;
`,U_=G.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
  align-items: flex-start;
`,W_=G.div`
  display: grid;
  justify-items: center;
  gap: 8px;
`,G_=G.div`
  padding: 5px 10px;
  border: 1px solid rgba(96, 165, 250, 0.42);
  border-radius: 999px;
  background: rgba(96, 165, 250, 0.1);
  color: ${({theme:e})=>e.colors.mutedText};
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
`,K_=G.button`
  min-width: 180px;
  min-height: 76px;
  padding: 14px 16px;
  border: 1px solid
    ${({theme:e,$active:t,$warning:n,$current:r,$targetable:i})=>r?e.colors.accent:t?e.colors.success:n?`#ef4444`:i?`#c47a2c`:e.colors.border};
  border-radius: 18px;
  background: ${({theme:e,$active:t,$warning:n,$current:r})=>r?`rgba(96,165,250,0.14)`:t?`rgba(34,197,94,0.16)`:n?`rgba(239,68,68,0.16)`:`linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01)), ${e.colors.surface}`};
  color: ${({theme:e})=>e.colors.text};
  font-weight: 700;
  cursor: ${({$readonly:e})=>e?`not-allowed`:`grab`};
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.18);
  opacity: ${({$readonly:e})=>e?.5:1};
  filter: ${({$readonly:e})=>e?`grayscale(0.15)`:`none`};

  &:hover {
    cursor: ${({$readonly:e})=>e?`not-allowed`:`grab`};
  }

  ${({$dragging:e})=>e&&W`
      opacity: 0.8;
      transform: scale(1.04);
    `}
`,q_=G(K_)`
  width: 100%;
  min-width: 0;
`,J_=G.div`
  display: flex;
  justify-content: flex-end;
  margin-top: auto;
  padding-top: 8px;
`,Y_=G.button`
  min-width: 140px;
  min-height: 46px;
  padding: 0 18px;
  border: 1px solid #5b7fc4;
  border-radius: 12px;
  background: #496cae;
  color: white;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;

  &:hover:not(:disabled) {
    background: #567bbb;
    border-color: #6f91cf;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    border-color: ${({theme:e})=>e.colors.border};
    background: ${({theme:e})=>e.colors.surface};
    color: ${({theme:e})=>e.colors.text};
  }
`,X_=(e,t)=>{if(e.length===0)return t.length===0;let[n,...r]=e;for(let e of t)if(e!==n&&X_(r,t.filter(t=>t!==e)))return!0;return!1},Z_=({id:e,playerIndex:t,label:n,assigned:r=!1,warning:i=!1,current:a=!1,targetable:o=!1,readonly:s=!1})=>{let{attributes:c,listeners:l,setNodeRef:u,transform:d,isDragging:f}=D_({id:e,data:{playerIndex:t},disabled:s||a}),p={transform:uh.Translate.toString(d)};return(0,K.jsx)(r?q_:K_,{ref:u,style:p,type:`button`,$dragging:f,$warning:i,$current:a,$targetable:o,$readonly:s,...!s&&!a?l:{},...!s&&!a?c:{},children:n})},Q_=({zoneId:e,isOver:t,disabled:n,strongPlayers:r,cutPlayers:i})=>{let{setNodeRef:a}=j_({id:e,disabled:n});return(0,K.jsxs)(V_,{ref:a,$over:!n&&t,$disabled:n,children:[r.map(e=>(0,K.jsx)(q_,{type:`button`,$active:!0,children:e.label},`strong-${e.id}`)),i.map(e=>(0,K.jsx)(Z_,{id:`cut-${e.index}`,playerIndex:e.index,label:e.label,assigned:!0,warning:!0},e.index)),!r.length&&!i.length&&(0,K.jsx)(H_,{children:`Перетащи игрока сюда`})]})},$_=()=>{let e=Tt(),t=Ro(),n=q(e=>e.roundOne.themes),r=q(e=>e.gameRoundOne.strongAssignments),i=q(e=>e.gameRoundOne.cutAssignments),{players:a,isFourthActive:o}=q(e=>e.players),s=(0,x.useMemo)(()=>a.slice(0,o?4:3),[o,a]),[c,l]=(0,x.useState)(null),[u,d]=(0,x.useState)(null),f=(0,x.useRef)(null),[p,m]=(0,x.useState)(180);(0,x.useLayoutEffect)(()=>{let e=f.current;if(!e)return;let t=()=>{let t=Array.from(e.querySelectorAll(`[data-theme-card]`));if(!t.length)return;t.forEach(e=>{e.style.height=`auto`});let n=Math.max(180,...t.map(e=>e.scrollHeight));t.forEach(e=>{e.style.removeProperty(`height`)}),m(n+10)};t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[n]);let h=s.map(e=>e.fullName.trim()),g=new Set(Object.values(i).flat()),_=[...Array(s.length).keys()].reverse(),v=g.size<_.length?_[g.size]:-1,y=new Map;Object.entries(r).forEach(([e,t])=>{t.forEach(t=>y.set(t,e))});let b=s.map((e,t)=>t).filter(e=>!g.has(e)),S=_.slice(g.size+1),C=new Set(b.filter(e=>e===v?!1:X_(S,b.filter(t=>t!==e)))),w=s.map((e,t)=>({index:t,label:e.fullName.trim()})),T=g.size===s.length,E=u===null?null:y.get(u)??null;return(0,K.jsx)(C_,{onDragStart:e=>{d(e.active.data.current?.playerIndex??null)},onDragMove:e=>{l(e.over?String(e.over.id):null)},onDragEnd:e=>{let{active:n,over:r}=e;if(l(null),d(null),!r)return;let i=n.data.current?.playerIndex,a=String(r.id);if(typeof i!=`number`||!a.startsWith(`zone-`))return;let o=a.replace(`zone-`,``);!g.has(i)&&!C.has(i)||y.get(i)!==o&&t(Gl({playerIndex:i,themeId:o}))},onDragCancel:()=>{l(null),d(null)},children:(0,K.jsxs)(M_,{children:[(0,K.jsxs)(N_,{children:[(0,K.jsx)(P_,{children:`Первый раунд`}),(0,K.jsx)(F_,{children:`Назначить "слабую" тему`})]}),(0,K.jsx)(I_,{ref:f,children:n.map(e=>{let t=(r[e.id]??[]).map(e=>({id:`player-${e}`,label:h[e]})),n=(i[e.id]??[]).map(e=>({index:e,label:h[e]})),a=E===e.id;return(0,K.jsxs)(L_,{children:[(0,K.jsxs)(R_,{"data-theme-card":!0,$height:p,$disabled:a,children:[(0,K.jsx)(z_,{children:e.title}),(0,K.jsx)(B_,{children:e.description})]}),(0,K.jsx)(Q_,{zoneId:`zone-${e.id}`,isOver:c===`zone-${e.id}`,disabled:a,strongPlayers:t,cutPlayers:n})]},e.id)})}),(0,K.jsx)(U_,{children:w.map(e=>{let t=e.index===v,n=(0,K.jsx)(Z_,{id:`player-${e.index}`,playerIndex:e.index,label:e.label,current:t,targetable:C.has(e.index),readonly:!C.has(e.index)},e.index);return t?(0,K.jsxs)(W_,{children:[n,(0,K.jsx)(G_,{children:`делает выбор`})]},e.index):n})}),(0,K.jsx)(J_,{children:(0,K.jsx)(Y_,{type:`button`,disabled:!T,onClick:()=>e(`/game/round/1/play`),children:`Дальше`})})]})})},ev={participantIndexes:[],winnerIndex:null,nextPath:`/game/hunter-reveal`,extraQuestionIndex:0,sessionId:0},tv=Al({name:`gameTieBreak`,initialState:ev,reducers:{startTieBreak:(e,t)=>{e.participantIndexes=t.payload.participantIndexes,delete e.remainingIndexes,e.winnerIndex=null,e.sessionId=(e.sessionId??0)+1,e.nextPath=t.payload.nextPath??`/game/hunter-reveal`},setTieBreakWinner:(e,t)=>{e.winnerIndex=t.payload},repeatTieBreak:(e,t)=>{e.remainingIndexes=t.payload,e.winnerIndex=null,e.extraQuestionIndex=(e.extraQuestionIndex??0)+1},consumeExtraQuestion:e=>{e.extraQuestionIndex=(e.extraQuestionIndex??0)+1},resetTieBreak:()=>ev}}),{startTieBreak:nv,repeatTieBreak:rv,setTieBreakWinner:iv,consumeExtraQuestion:av,resetTieBreak:ov}=tv.actions,sv=tv.reducer,cv=({id:e,label:t,assigned:n=!1})=>{let{attributes:r,listeners:i,setNodeRef:a,transform:o,isDragging:s}=D_({id:e}),c={transform:uh.Translate.toString(o)};return(0,K.jsx)(n?q_:K_,{ref:a,style:c,type:`button`,$dragging:s,$active:n,...i,...r,children:t})},lv=({zoneId:e,isOver:t,players:n})=>{let{setNodeRef:r}=j_({id:e});return(0,K.jsx)(V_,{ref:r,$over:t,children:n.length?n.map(e=>(0,K.jsx)(cv,{id:e.id,label:e.label,assigned:!0},e.id)):(0,K.jsx)(H_,{children:`Перетащи игрока сюда`})})},uv=()=>{let e=Tt(),t=Ro(),n=q(e=>e.roundOne.themes),r=q(e=>e.gameRoundOne.strongAssignments),{players:i,isFourthActive:a}=q(e=>e.players);(0,x.useEffect)(()=>{t(ov())},[t]);let o=(0,x.useMemo)(()=>i.slice(0,a?4:3),[a,i]),[s,c]=(0,x.useState)(null),l=(0,x.useRef)(null),[u,d]=(0,x.useState)(180);(0,x.useLayoutEffect)(()=>{let e=l.current;if(!e)return;let t=()=>{let t=Array.from(e.querySelectorAll(`[data-theme-card]`));if(!t.length)return;t.forEach(e=>{e.style.height=`auto`});let n=Math.max(180,...t.map(e=>e.scrollHeight));t.forEach(e=>{e.style.removeProperty(`height`)}),d(n+10)};t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[n]);let f=o.map(e=>e.fullName.trim()),p=new Set(Object.values(r).flat()),m=o.map((e,t)=>({index:t,label:e.fullName.trim()})).filter(e=>!p.has(e.index)),h=p.size===o.length;return(0,K.jsx)(C_,{onDragMove:e=>{c(e.over?String(e.over.id):null)},onDragEnd:e=>{let{active:n,over:r}=e;if(c(null),!r)return;let i=String(n.id),a=String(r.id);!i.startsWith(`player-`)||!a.startsWith(`zone-`)||t(Wl({playerIndex:Number(i.replace(`player-`,``)),themeId:a.replace(`zone-`,``)}))},onDragCancel:()=>c(null),children:(0,K.jsxs)(M_,{children:[(0,K.jsxs)(N_,{children:[(0,K.jsx)(P_,{children:`Первый раунд`}),(0,K.jsx)(F_,{children:`Выбор "сильной" темы`})]}),(0,K.jsx)(I_,{ref:l,children:n.map(e=>{let t=(r[e.id]??[]).map(e=>({id:`player-${e}`,label:f[e]}));return(0,K.jsxs)(L_,{children:[(0,K.jsxs)(R_,{"data-theme-card":!0,$height:u,children:[(0,K.jsx)(z_,{children:e.title}),(0,K.jsx)(B_,{children:e.description})]}),(0,K.jsx)(lv,{zoneId:`zone-${e.id}`,isOver:s===`zone-${e.id}`,players:t})]},e.id)})}),(0,K.jsx)(U_,{children:m.map(e=>(0,K.jsx)(cv,{id:`player-${e.index}`,label:e.label},e.index))}),(0,K.jsx)(J_,{children:(0,K.jsx)(Y_,{type:`button`,disabled:!h,onClick:()=>e(`/game/round/1/cut`),children:`Дальше`})})]})})},dv=W`
  font-family: inherit;
  font-size: clamp(22px, 1.4vw, 26px);
  font-weight: 500;
  line-height: 1.4;
`,fv=W`
  ${dv}
  font-size: clamp(28px, 2vw, 36px);
`,pv=W`
  ${dv}
  font-size: clamp(24px, 1.5vw, 28px);
`,mv=go`
  0% { transform: scale(1); }
  35% { transform: scale(1.18); }
  100% { transform: scale(1); }
`,hv=G.div`
  display: grid;
  gap: 12px;
`,gv=G.div`
  display: grid;
  grid-template-columns: 260px minmax(760px, 1fr) 240px;
  gap: 16px;
  align-items: start;
`,_v=G.div`
  height: 76vh;
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-self: start;
`,vv=G.button`
  width: 100%;
  min-height: 46px;
  padding: 0 18px;
  border: 1px solid #16a34a;
  border-radius: 12px;
  background: #16a34a;
  color: white;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, opacity 0.2s ease;

  &:hover:not(:disabled) {
    background: #22c55e;
    border-color: #4ade80;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,yv=G.div`
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
`,bv=G.div`
  display: grid;
  gap: 12px;
  min-width: 0;
  align-self: start;
`;G.h2`
  margin: 0;
  text-align: center;
  font-size: 24px;
  line-height: 1.2;
  font-weight: 800;
  color: ${({theme:e})=>e.colors.text};
`;var xv=G.div`
  position: relative;
  min-height: 76vh;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 24px;
  overflow: hidden;
  background: ${({theme:e})=>e.colors.surface};
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.18);
  display: flex;
  flex-direction: column;
`,Sv=G.div`
  display: grid;
  place-items: center;
  min-height: 76px;
  padding: 16px 24px;
  text-align: center;
  overflow-wrap: anywhere;
  ${dv}
  background: rgba(255,255,255,0.025);
`,Cv=G(Sv)`
  border-bottom: 1px solid ${({theme:e})=>e.colors.border};
`,wv=G.div`
  position: relative;
  width: 100%;
  /* Keep the original image area independent of the caption's line count. */
  height: calc(76vh - ${({$answer:e})=>e?`67.4px`:`49.3px`});
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.08);
`,Tv=G.img`
  width: 100%;
  height: 100%;
  min-height: 0;
  object-fit: contain;
  display: block;
  background: rgba(0, 0, 0, 0.08);
`,Ev=G.div`
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  color: ${({theme:e})=>e.colors.mutedText};
  font-size: 18px;
`,Dv=G.div`
  width: 100%;
  box-sizing: border-box;
  padding: 12px 18px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: ${({theme:e})=>e.colors.surfaceAlt};
  color: ${({theme:e})=>e.colors.text};
  font-size: 18px;
  line-height: 1.5;
  font-weight: 500;
  text-align: center;
`,Ov=G(Sv)`
  ${pv}
  flex: 1;
  border-top: 1px solid ${({theme:e})=>e.colors.border};
`,kv=G.div`
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-rows: 1fr auto 1fr;
  place-items: center;
  background: rgba(10, 12, 18, 0.22);
  padding: 24px;
  box-sizing: border-box;
`,Av=G.div`
  grid-row: 1;
  align-self: end;
  max-width: 760px;
  margin-bottom: 28px;
  padding: 0 24px;
  text-align: center;
  font-size: 22px;
  line-height: 1.45;
  font-weight: 700;
  color: ${({theme:e})=>e.colors.text};
`,jv=G.div`
  grid-row: 2;
  width: min(420px, calc(100% - 32px));
  padding: 20px;
  border-radius: 16px;
  background: ${({theme:e})=>e.colors.surface};
  border: 1px solid ${({theme:e})=>e.colors.border};
  box-shadow: 0 18px 36px rgba(0,0,0,0.22);
  display: grid;
  gap: 16px;
  justify-items: center;
  text-align: center;
`,Mv=G.div`
  font-size: 20px;
  font-weight: 800;
`;G.div`
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
`;var Nv=G.button`
  min-width: 140px;
  min-height: 46px;
  padding: 0 18px;
  border: 1px solid #ef4444;
  border-radius: 12px;
  background: #ef4444;
  color: white;
  font-weight: 700;
  cursor: pointer;
`;G.button`
  width: 46px;
  height: 46px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  font-size: 22px;
  cursor: pointer;
`;var Pv=G.div`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 82px;
  height: 82px;
  z-index: 2;
`,Fv=G.div`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: conic-gradient(#ef4444 ${({$progress:e})=>`${e}%`}, rgba(255,255,255,0.1) 0);
  display: grid;
  place-items: center;
  box-shadow: 0 12px 28px rgba(0,0,0,0.16);

  &::after {
    content: '';
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: ${({theme:e})=>e.colors.surface};
    position: absolute;
  }
`,Iv=G.div`
  position: relative;
  z-index: 1;
  font-size: 24px;
  font-weight: 800;
`,Lv=G.div`
  height: 76vh;
  border-radius: 24px;
  overflow: hidden;
  display: grid;
  grid-template-rows: 1fr 1fr 1fr;
  border: 1px solid ${({theme:e})=>e.colors.border};
  align-self: start;
`,Rv=G.div`
  padding: 14px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.border};
  background: ${({$kind:e})=>e===`strong`?`rgba(34,197,94,0.12)`:e===`cut`?`rgba(239,68,68,0.12)`:`rgba(255,255,255,0.03)`};
  display: grid;
  align-content: start;
  gap: 10px;

  &:last-child { border-bottom: none; }
`,zv=G.div`
  font-size: 13px;
  font-weight: 700;
  opacity: 0.9;
`,Bv=G.div`
  min-height: 56px;
  padding: 10px 12px;
  border-radius: 14px;
  border: 1px solid ${({$kind:e})=>e===`strong`?`#22c55e`:e===`cut`?`#ef4444`:`rgba(255,255,255,0.12)`};
  background: ${({$kind:e})=>e===`strong`?`rgba(34,197,94,0.16)`:e===`cut`?`rgba(239,68,68,0.16)`:`rgba(255,255,255,0.04)`};
  display: grid;
  place-items: center;
  text-align: center;
  font-weight: 700;
`,Vv=e=>e===1?`#e8b923`:e===2?`#b9c2ce`:e===3?`#b87333`:null,Hv=G.div`
  position: relative;
  width: 100%;
  padding: 14px;
  box-sizing: border-box;
  border-radius: 18px;
  border: 1px solid ${({theme:e,$rank:t})=>Vv(t)??e.colors.border};
  background:
    linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01)),
    ${({theme:e})=>e.colors.surface};
  box-shadow: ${({$rank:e})=>e&&e<=3?`0 8px 22px ${Vv(e)}22`:`none`};
  display: grid;
  gap: 12px;
  transition: border-color 0.35s ease, box-shadow 0.35s ease;
`,Uv=G.div`
  position: absolute;
  top: -15px;
  left: 50%;
  z-index: 2;
  transform: translateX(-50%);
  width: 30px;
  height: 22px;
  color: ${({$rank:e})=>Vv(e)};
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.35));

  svg {
    width: 100%;
    height: 100%;
    fill: currentColor;
    stroke: rgba(255,255,255,0.28);
    stroke-width: 0.7;
  }
`,Wv=G.div`
  font-weight: 700;
  text-align: center;
`,Gv=G.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`,Kv=G.button`
  width: 42px;
  height: 42px;
  border-radius: 12px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  background: rgba(255,255,255,0.04);
  cursor: pointer;
  font-size: 18px;
`,qv=G.div`
  min-width: 64px;
  min-height: 42px;
  border-radius: 12px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  display: grid;
  place-items: center;
  font-size: 20px;
  font-weight: 800;
  animation: ${({$bump:e})=>e?W`${mv} 0.3s`:`none`};
`,Jv=G.input`
  width: 72px;
  min-height: 42px;
  border-radius: 12px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  text-align: center;
  font-size: 20px;
  font-weight: 800;
`,Yv=G.button`
  width: 42px;
  height: 42px;
  border-radius: 12px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
  font-size: 20px;

  &:disabled {
    opacity: 0.38;
    cursor: not-allowed;
  }
`,Xv=G(Yv)`
  font-size: 22px;
`,Zv=G.button`
  width: 100%;
  min-height: 46px;
  margin-top: auto;
  padding: 0 18px;
  border: 1px solid #5b7fc4;
  border-radius: 12px;
  background: #496cae;
  color: white;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: #567bbb;
    border-color: #6f91cf;
  }
`,Qv=()=>(0,K.jsxs)(`svg`,{viewBox:`0 0 32 24`,"aria-hidden":`true`,children:[(0,K.jsx)(`path`,{d:`M3 6.5 9.5 12 16 3l6.5 9L29 6.5l-2.4 13H5.4L3 6.5Z`}),(0,K.jsx)(`path`,{d:`M6 19.5h20`})]}),$v=()=>{let e=Ro(),t=Tt(),n=St(),r=q(e=>e.roundOne),{strongAssignments:i,cutAssignments:a,currentThemeIndex:o,currentQuestionIndex:s}=q(e=>e.gameRoundOne),c=q(e=>e.gameScores.values),{players:l,isFourthActive:u}=q(e=>e.players),d=(0,x.useMemo)(()=>l.slice(0,u?4:3),[u,l]),f=r.themes[o],p=f?.questions?.[s],m=s===0,h=r.timeLimitSeconds||10,g=(0,x.useMemo)(()=>ip(`roundOnePlay`),[]),_=g?.themeIndex===o&&g?.questionIndex===s,[v,y]=(0,x.useState)(()=>_?g.phase:`intro`),[b,S]=(0,x.useState)(()=>_?g.secondsLeft:h),[C,w]=(0,x.useState)(null),[T,E]=(0,x.useState)(()=>_?g.editingPlayer:null),[D,O]=(0,x.useState)(()=>_?g.draftScore:``),[k,ee]=(0,x.useState)(()=>_?g.awardedPlayers:{}),[A,te]=(0,x.useState)(()=>g?.rankingOrder?.length?g.rankingOrder:d.map((e,t)=>t)),[j,ne]=(0,x.useState)(()=>g?.displayedRanks??{}),[M,N]=(0,x.useState)(()=>g?.rankingReady??!1),P=(0,x.useRef)(new Map),re=(0,x.useRef)(new Map);(0,x.useEffect)(()=>{new URLSearchParams(n.search).has(`jump`)&&(y(`intro`),S(h),ee({}),E(null),O(``))},[n.search,h]),(0,x.useEffect)(()=>{_||ee({})},[p?.id]),(0,x.useEffect)(()=>{ap(`roundOnePlay`,{themeIndex:o,questionIndex:s,phase:v,secondsLeft:b,awardedPlayers:k,rankingOrder:A,displayedRanks:j,rankingReady:M,editingPlayer:T,draftScore:D})},[o,s,v,b,k,A,j,M,T,D]),(0,x.useEffect)(()=>{te(e=>{let t=d.map((e,t)=>t),n=e.filter(e=>t.includes(e)),r=t.filter(e=>!n.includes(e));return[...n,...r]})},[d]),(0,x.useLayoutEffect)(()=>{re.current.size!==0&&(P.current.forEach((e,t)=>{let n=re.current.get(t);if(n===void 0)return;let r=n-e.getBoundingClientRect().top;Math.abs(r)<1||e.animate([{transform:`translateY(${r}px)`,zIndex:`3`},{transform:`translateY(0)`,zIndex:`3`}],{duration:650,easing:`cubic-bezier(0.22, 1, 0.36, 1)`})}),re.current.clear())},[A]),(0,x.useEffect)(()=>{if(v!==`question`||b<=0)return;let e=window.setTimeout(()=>S(e=>e-1),1e3);return()=>window.clearTimeout(e)},[v,b]);let ie=d.map(e=>e.fullName.trim()),ae=new Set(i[f?.id??``]??[]),F=new Set(a[f?.id??``]??[]),I=d.map((e,t)=>t).filter(e=>ae.has(e)),L=d.map((e,t)=>t).filter(e=>F.has(e)),R=d.map((e,t)=>t).filter(e=>!ae.has(e)&&!F.has(e)),z=b/h*100,oe=e=>ae.has(e)?150:F.has(e)?50:100,se=t=>{if(k[t]!==void 0)return;let n=oe(t);e(Zl({playerIndex:t,amount:n})),ee(e=>({...e,[t]:n})),w(t),window.setTimeout(()=>w(null),350)},ce=t=>{let n=k[t];n!==void 0&&(e(Zl({playerIndex:t,amount:-n})),ee(e=>{let n={...e};return delete n[t],n}),w(t),window.setTimeout(()=>w(null),350))},le=e=>{E(e),O(String(c[e]??0))},ue=t=>{let n=Number(D);e(Ql({playerIndex:t,value:Number.isFinite(n)?n:0})),E(null),O(``)},de=()=>{S(h),y(`question`)},B=()=>{v===`question`&&(S(0),y(`answer`))},fe=()=>{re.current.clear(),P.current.forEach((e,t)=>re.current.set(t,e.getBoundingClientRect().top));let e=Array.from(new Set(d.map((e,t)=>c[t]??0))).sort((e,t)=>t-e);ne(Object.fromEntries(d.map((t,n)=>[n,e.indexOf(c[n]??0)+1]))),te(e=>[...e].sort((t,n)=>{let r=(c[n]??0)-(c[t]??0);return r===0?e.indexOf(t)-e.indexOf(n):r})),N(!0)},pe=()=>{if(!f)return;let n=s<f.questions.length-1,i=o<r.themes.length-1;if(n)e(Kl({themeIndex:o,questionIndex:s+1}));else if(i)fe(),e(Kl({themeIndex:o+1,questionIndex:0}));else{fe(),window.setTimeout(()=>t(`/game/hunter-reveal`),700);return}y(`intro`),S(h),ee({}),E(null),O(``)};if(!f||!p)return null;let me=v===`question`,he=v===`answer`,ge=p.questionImage||p.image,_e=p.answerImage;return(0,K.jsx)(hv,{children:(0,K.jsxs)(gv,{children:[(0,K.jsxs)(Lv,{children:[(0,K.jsxs)(Rv,{$kind:`strong`,children:[(0,K.jsx)(zv,{children:`Сильная тема +150`}),I.map(e=>(0,K.jsx)(Bv,{$kind:`strong`,children:ie[e]},`strong-${e}`))]}),(0,K.jsxs)(Rv,{$kind:`neutral`,children:[(0,K.jsx)(zv,{children:`Обычная тема +100`}),R.map(e=>(0,K.jsx)(Bv,{$kind:`neutral`,children:ie[e]},`neutral-${e}`))]}),(0,K.jsxs)(Rv,{$kind:`cut`,children:[(0,K.jsx)(zv,{children:`Слабая тема +50`}),L.map(e=>(0,K.jsx)(Bv,{$kind:`cut`,children:ie[e]},`cut-${e}`))]})]}),(0,K.jsxs)(bv,{children:[(0,K.jsxs)(xv,{children:[me&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Cv,{children:p.text}),(0,K.jsxs)(wv,{children:[ge?(0,K.jsx)(Tv,{src:ge,alt:`Вопрос первого раунда`}):(0,K.jsx)(Ev,{children:`Картинка вопроса`}),(0,K.jsx)(Pv,{children:(0,K.jsx)(Fv,{$progress:z,children:(0,K.jsx)(Iv,{children:b})})})]})]}),he&&(0,K.jsxs)(K.Fragment,{children:[_e&&(0,K.jsx)(wv,{$answer:!0,children:(0,K.jsx)(Tv,{src:_e,alt:`Ответ первого раунда`})}),(0,K.jsx)(Ov,{children:p.answer})]}),v===`intro`&&(0,K.jsxs)(kv,{children:[m&&f.description.trim()!==``&&(0,K.jsx)(Av,{children:f.description}),(0,K.jsxs)(jv,{children:[(0,K.jsx)(Mv,{children:`Показать вопрос?`}),(0,K.jsx)(Nv,{type:`button`,onClick:de,children:`Старт`})]})]})]}),he&&p.comment.trim()!==``&&(0,K.jsx)(Dv,{children:p.comment})]}),(0,K.jsxs)(_v,{children:[(0,K.jsx)(vv,{type:`button`,onClick:B,disabled:v!==`question`,children:`Показать ответ`}),(0,K.jsx)(yv,{children:A.map(e=>{if(!d[e])return null;let t=k[e]!==void 0,n=M?j[e]:void 0;return(0,K.jsxs)(Hv,{$rank:n,ref:t=>{t?P.current.set(e,t):P.current.delete(e)},children:[n!==void 0&&n<=3&&(0,K.jsx)(Uv,{$rank:n,"aria-label":`${n} место`,title:`${n} место`,children:(0,K.jsx)(Qv,{})}),(0,K.jsx)(Wv,{children:ie[e]}),(0,K.jsxs)(Gv,{children:[(0,K.jsx)(Kv,{type:`button`,onClick:()=>T===e?ue(e):le(e),children:T===e?`✅`:`✏️`}),T===e?(0,K.jsx)(Jv,{value:D,onChange:e=>O(e.target.value),inputMode:`numeric`}):(0,K.jsx)(qv,{$bump:C===e,children:c[e]??0}),(0,K.jsx)(Yv,{type:`button`,onClick:()=>se(e),disabled:t,"aria-label":`Начислить баллы`,title:`Начислить баллы`,children:`👍`}),(0,K.jsx)(Xv,{type:`button`,onClick:()=>ce(e),disabled:!t,"aria-label":`Отменить начисление`,title:`Отменить начисление`,children:`↶`})]})]},e)})}),(0,K.jsx)(Zv,{type:`button`,onClick:pe,children:`Продолжить`})]})]})})};function ey({side:e}){return(0,K.jsx)(`svg`,{viewBox:`0 0 40 40`,width:`1em`,height:`1em`,role:`img`,"aria-label":e===`hunter`?`Охотник`:`Стая`,style:{verticalAlign:`-0.12em`,flexShrink:0},children:e===`hunter`?(0,K.jsxs)(`g`,{children:[(0,K.jsx)(`path`,{d:`M4 38c1-9 6-13 16-13s15 4 16 13Z`,fill:`#70538e`}),(0,K.jsx)(`path`,{d:`m11 29 9 9h6L15 27Z`,fill:`#372b49`}),(0,K.jsx)(`path`,{d:`M8 16C8 7 13 2 20 2s12 5 12 14v5c0 7-6 11-12 11S8 28 8 21Z`,fill:`#55416f`}),(0,K.jsx)(`path`,{d:`M10 14q10-4 20 0v5q-10 4-20 0Z`,fill:`#f5c78e`}),(0,K.jsx)(`path`,{d:`m9 20 11 2 11-3c0 7-5 12-11 12S10 27 9 20Z`,fill:`#352b49`}),(0,K.jsx)(`path`,{d:`m13 15 4 1m6 0 4-1`,fill:`none`,stroke:`#302836`,strokeWidth:`2`,strokeLinecap:`round`}),(0,K.jsx)(`path`,{d:`m31 11 6-4-1 6-5 2 6 2-2 3-5-5Z`,fill:`#8968aa`})]}):(0,K.jsxs)(`g`,{children:[(0,K.jsx)(`path`,{d:`M5 3 16 10q4-2 8 0L35 3l-1 17 4 6-10 2-8 10-8-10-10-2 4-6Z`,fill:`#aab1bd`}),(0,K.jsx)(`path`,{d:`m8 7 6 6-5 3Zm24 0-1 9-5-3Z`,fill:`#625d70`}),(0,K.jsx)(`path`,{d:`m5 22 10-4 5 8 5-8 10 4-9 5-6 9-6-9Z`,fill:`#e8eaec`}),(0,K.jsx)(`path`,{d:`m10 18 6 2m8 0 6-2`,fill:`none`,stroke:`#343743`,strokeWidth:`2.5`,strokeLinecap:`round`}),(0,K.jsx)(`path`,{d:`M15 26q5-3 10 0l-5 6Z`,fill:`#333741`})]})})}var ty=G.div`
  position: relative;
  height: calc(100dvh - 124px);
  min-height: 0;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  padding: 58px 0 60px;
  overflow: hidden;
`,ny=G.h1`
  position: absolute;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
  margin: 0;
  font-size: 30px;
  font-weight: 900;
  white-space: nowrap;
`,ry=G.div`
  width: min(1080px, 100%);
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  gap: 52px;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`,iy=G.div`
  width: min(760px, 100%);
  display: grid;
  gap: 22px;
  align-content: center;
`,ay=G.h2`
  margin: 0;
  text-align: center;
  font-size: 30px;
  font-weight: 900;
`,oy=G.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
`,sy=G.section`
  display: grid;
  gap: 18px;
  align-content: center;
`,cy=G.h2`
  margin: 0;
  text-align: center;
  font-size: 30px;
  line-height: 1.1;
  font-weight: 900;
`,ly=G.div`
  display: grid;
  gap: 14px;
`,uy=G.div`
  position: relative;
  min-height: 92px;
  padding: 18px 22px;
  border-radius: 20px;
  border: 2px solid ${({$hunter:e,$selected:t})=>t?`#5b8def`:e?`#ef4444`:`rgba(255,255,255,0.14)`};
  background: ${({$hunter:e,$selected:t,theme:n})=>t?`rgba(91,141,239,.18)`:e?`rgba(239,68,68,0.12)`:n.colors.surface};
  box-shadow: ${({$selected:e})=>e?`0 0 0 4px rgba(91,141,239,.12), 0 18px 38px rgba(0,0,0,.18)`:`0 18px 38px rgba(0,0,0,0.18)`};
  display: grid;
  place-items: center;
  text-align: center;
  font-size: 22px;
  font-weight: 800;
  cursor: ${({$selectable:e})=>e?`pointer`:`default`};
  transition: border-color .2s ease, background .2s ease, box-shadow .2s ease, transform .2s ease;

  &:hover {
    transform: ${({$selectable:e})=>e?`translateY(-2px)`:`none`};
  }
`,dy=G.div`
  position: absolute;
  top: 50%;
  ${({$hunter:e})=>e?`right: 0;`:`left: 0;`}
  z-index: 2;
  width: 64px;
  height: 64px;
  display: grid;
  place-items: center;
  border: 1px solid ${({$hunter:e})=>e?`rgba(239,68,68,0.7)`:`rgba(255,255,255,0.22)`};
  border-radius: 50%;
  background: ${({theme:e})=>e.colors.surface};
  box-shadow: 0 8px 20px rgba(0,0,0,0.32);
  font-size: 34px;
  line-height: 1;
  transform: ${({$hunter:e})=>e?`translate(50%, -50%)`:`translate(-50%, -50%)`};
`,fy=G.div`
  position: absolute;
  ${({$tie:e,$hunter:t})=>e?`
    left: 50%;
    bottom: 0;
  `:`
    top: 50%;
    ${t?`left: 0;`:`right: 0;`}
  `}
  z-index: 2;
  min-width: 66px;
  height: 40px;
  padding: 0 12px;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  border: 1px solid ${({$hunter:e})=>e?`rgba(239,68,68,0.7)`:`rgba(255,255,255,0.22)`};
  border-radius: 999px;
  background: ${({theme:e})=>e.colors.surface};
  box-shadow: 0 7px 18px rgba(0,0,0,0.28);
  font-size: 16px;
  line-height: 1;
  font-weight: 800;
  transform: ${({$tie:e,$hunter:t})=>e?`translate(-50%, 50%)`:t?`translate(-50%, -50%)`:`translate(50%, -50%)`};
`,py=G.div`
  min-width: 100px;
  text-align: center;
  font-size: 42px;
  line-height: 1;
  font-weight: 1000;
  letter-spacing: 0.08em;
  opacity: 0.9;

  @media (max-width: 900px) {
    transform: rotate(90deg);
  }
`,my=G.button`
  position: absolute;
  right: 0;
  bottom: 0;
  min-width: 190px;
  min-height: 48px;
  padding: 0 20px;
  border: 1px solid #5b7fc4;
  border-radius: 12px;
  background: #496cae;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;

  &:hover:not(:disabled) {
    background: #567bbb;
    border-color: #6f91cf;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: .42;
    cursor: not-allowed;
  }
`,hy=()=>{let e=Ro(),t=Tt(),n=q(e=>e.gameScores.values),r=q(e=>e.gameTieBreak),i=q(e=>e.gameRoundTwo),a=q(e=>e.roundTwo.blocks),o=a[0]?.questions.length??0,{players:s,isFourthActive:c}=q(e=>e.players),l=(0,x.useMemo)(()=>s.slice(0,c?4:3),[c,s]),u=(0,x.useMemo)(()=>{if(l.length===0)return[];let e=Math.max(...l.map((e,t)=>n[t]??0));return l.map((e,t)=>t).filter(t=>(n[t]??0)===e)},[l,n]),d=(0,x.useMemo)(()=>{if(r.winnerIndex===null||r.participantIndexes.length!==u.length)return!1;let e=new Set(u);return e.has(r.winnerIndex)&&r.participantIndexes.every(t=>e.has(t))},[r.participantIndexes,r.winnerIndex,u]),f=i.hunterIndex!==null,p=f&&i.currentDuelIndex>=0&&i.opponentOrder.length>0,m=!f&&u.length>1&&!d,h=(0,x.useMemo)(()=>i.hunterIndex===null?l.length===0?-1:d&&r.winnerIndex!==null?r.winnerIndex:u[0]??0:i.hunterIndex,[l.length,i.hunterIndex,r.winnerIndex,d,u]),g=e=>l[e].fullName.trim();if(m)return(0,K.jsxs)(ty,{children:[(0,K.jsxs)(iy,{children:[(0,K.jsx)(ay,{children:`Ничья. Будет разыгран дополнительный вопрос`}),(0,K.jsx)(oy,{children:u.map(e=>(0,K.jsxs)(uy,{children:[(0,K.jsx)(`div`,{children:g(e)}),(0,K.jsx)(fy,{$tie:!0,children:n[e]??0})]},e))})]}),(0,K.jsx)(my,{type:`button`,onClick:()=>{e(nv({participantIndexes:u,nextPath:`/game/hunter-reveal`})),t(`/game/tie-break`)},children:`Доп. вопрос →`})]});let _=l.map((e,t)=>t).filter(e=>e!==h),v=p?i.opponentOrder.slice(0,i.currentDuelIndex+1):[],y=p?_.filter(e=>!v.includes(e)):_;if(!l[h])return null;let b=l.length===3&&v.length===2,S=b?-1:i.opponentIndex,C=S!==null&&(b||y.includes(S)),w=p?i.currentDuelIndex+2:1;return(0,K.jsxs)(ty,{children:[(0,K.jsx)(ny,{children:`Выберите соперника`}),(0,K.jsxs)(ry,{children:[(0,K.jsxs)(sy,{children:[(0,K.jsx)(cy,{children:`Стая`}),(0,K.jsxs)(ly,{children:[b&&(0,K.jsxs)(uy,{$selected:!0,children:[(0,K.jsx)(dy,{"aria-hidden":`true`,children:(0,K.jsx)(ey,{side:`pack`})}),`Бонусная дуэль`]}),y.map(t=>(0,K.jsxs)(uy,{$selectable:!0,$selected:S===t,onClick:()=>e(au(t)),children:[(0,K.jsx)(dy,{"aria-hidden":`true`,children:(0,K.jsx)(ey,{side:`pack`})}),(0,K.jsx)(`div`,{children:g(t)}),(0,K.jsx)(fy,{children:n[t]??0})]},t))]})]}),(0,K.jsx)(py,{children:`VS`}),(0,K.jsxs)(sy,{children:[(0,K.jsx)(cy,{children:`Охотник`}),(0,K.jsx)(ly,{children:(0,K.jsxs)(uy,{$hunter:!0,children:[(0,K.jsx)(dy,{$hunter:!0,"aria-hidden":`true`,children:(0,K.jsx)(ey,{side:`hunter`})}),(0,K.jsx)(`div`,{children:g(h)}),(0,K.jsx)(fy,{$hunter:!0,children:n[h]??0})]})})]})]}),(0,K.jsx)(my,{type:`button`,disabled:!C,onClick:()=>{if(!(!C||S===null)){if(p){let n=a[i.currentDuelIndex+1]?.questions.length??0;if(!n)return;e(mu({opponentIndex:S,questionCount:n})),t(`/game/round/2`);return}e(iu({hunterIndex:h,opponentIndex:S,opponentOrder:[S,...y.filter(e=>e!==S)],questionCount:o})),t(`/game/round/2`)}},children:b?`Перейти к бонусной дуэли →`:p?`Перейти к дуэли ${w} →`:`Второй раунд →`})]})};function gy(e,t,n){let r=e.slice();return r.splice(n<0?r.length+n:n,0,r.splice(t,1)[0]),r}function _y(e,t){return e.reduce((e,n,r)=>{let i=t.get(n);return i&&(e[r]=i),e},Array(e.length))}function vy(e){return e!==null&&e>=0}function yy(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function by(e){return typeof e==`boolean`?{draggable:e,droppable:e}:e}var xy=e=>{let{rects:t,activeIndex:n,overIndex:r,index:i}=e,a=gy(t,r,n),o=t[i],s=a[i];return!s||!o?null:{x:s.left-o.left,y:s.top-o.top,scaleX:s.width/o.width,scaleY:s.height/o.height}},Sy={scaleX:1,scaleY:1},Cy=e=>{let{activeIndex:t,activeNodeRect:n,index:r,rects:i,overIndex:a}=e,o=i[t]??n;if(!o)return null;if(r===t){let e=i[a];return e?{x:0,y:t<a?e.top+e.height-(o.top+o.height):e.top-o.top,...Sy}:null}let s=wy(i,r,t);return r>t&&r<=a?{x:0,y:-o.height-s,...Sy}:r<t&&r>=a?{x:0,y:o.height+s,...Sy}:{x:0,y:0,...Sy}};function wy(e,t,n){let r=e[t],i=e[t-1],a=e[t+1];return r?n<t?i?r.top-(i.top+i.height):a?a.top-(r.top+r.height):0:a?a.top-(r.top+r.height):i?r.top-(i.top+i.height):0:0}var Ty=`Sortable`,Ey=x.createContext({activeIndex:-1,containerId:Ty,disableTransforms:!1,items:[],overIndex:-1,useDragOverlay:!1,sortedRects:[],strategy:xy,disabled:{draggable:!1,droppable:!1}});function Dy(e){let{children:t,id:n,items:r,strategy:i=xy,disabled:a=!1}=e,{active:o,dragOverlay:s,droppableRects:c,over:l,measureDroppableContainers:u}=O_(),d=nh(Ty,n),f=s.rect!==null,p=(0,x.useMemo)(()=>r.map(e=>typeof e==`object`&&`id`in e?e.id:e),[r]),m=o!=null,h=o?p.indexOf(o.id):-1,g=l?p.indexOf(l.id):-1,_=(0,x.useRef)(p),v=!yy(p,_.current),y=g!==-1&&h===-1||v,b=by(a);Jm(()=>{v&&m&&u(p)},[v,p,m,u]),(0,x.useEffect)(()=>{_.current=p},[p]);let S=(0,x.useMemo)(()=>({activeIndex:h,containerId:d,disabled:b,disableTransforms:y,items:p,overIndex:g,useDragOverlay:f,sortedRects:_y(p,c),strategy:i}),[h,d,b.draggable,b.droppable,y,p,g,c,f,i]);return x.createElement(Ey.Provider,{value:S},t)}var Oy=e=>{let{id:t,items:n,activeIndex:r,overIndex:i}=e;return gy(n,r,i).indexOf(t)},ky=e=>{let{containerId:t,isSorting:n,wasDragging:r,index:i,items:a,newIndex:o,previousItems:s,previousContainerId:c,transition:l}=e;return!l||!r||s!==a&&i===o?!1:n?!0:o!==i&&t===c},Ay={duration:200,easing:`ease`},jy=`transform`,My=uh.Transition.toString({property:jy,duration:0,easing:`linear`}),Ny={roleDescription:`sortable`};function Py(e){let{disabled:t,index:n,node:r,rect:i}=e,[a,o]=(0,x.useState)(null),s=(0,x.useRef)(n);return Jm(()=>{if(!t&&n!==s.current&&r.current){let e=i.current;if(e){let t=Uh(r.current,{ignoreTransform:!0}),n={x:e.left-t.left,y:e.top-t.top,scaleX:e.width/t.width,scaleY:e.height/t.height};(n.x||n.y)&&o(n)}}n!==s.current&&(s.current=n)},[t,n,r,i]),(0,x.useEffect)(()=>{a&&o(null)},[a]),a}function Fy(e){let{animateLayoutChanges:t=ky,attributes:n,disabled:r,data:i,getNewIndex:a=Oy,id:o,strategy:s,resizeObserverConfig:c,transition:l=Ay}=e,{items:u,containerId:d,activeIndex:f,disabled:p,disableTransforms:m,sortedRects:h,overIndex:g,useDragOverlay:_,strategy:v}=(0,x.useContext)(Ey),y=Iy(r,p),b=u.indexOf(o),S=(0,x.useMemo)(()=>({sortable:{containerId:d,index:b,items:u},...i}),[d,i,b,u]),C=(0,x.useMemo)(()=>u.slice(u.indexOf(o)),[u,o]),{rect:w,node:T,isOver:E,setNodeRef:D}=j_({id:o,data:S,disabled:y.droppable,resizeObserverConfig:{updateMeasurementsFor:C,...c}}),{active:O,activatorEvent:k,activeNodeRect:ee,attributes:A,setNodeRef:te,listeners:j,isDragging:ne,over:M,setActivatorNodeRef:N,transform:P}=D_({id:o,data:S,attributes:{...Ny,...n},disabled:y.draggable}),re=zm(D,te),ie=!!O,ae=ie&&!m&&vy(f)&&vy(g),F=!_&&ne,I=ae?(F&&ae?P:null)??(s??v)({rects:h,activeNodeRect:ee,activeIndex:f,overIndex:g,index:b}):null,L=vy(f)&&vy(g)?a({id:o,items:u,activeIndex:f,overIndex:g}):b,R=O?.id,z=(0,x.useRef)({activeId:R,items:u,newIndex:L,containerId:d}),oe=u!==z.current.items,se=t({active:O,containerId:d,isDragging:ne,isSorting:ie,id:o,index:b,items:u,newIndex:z.current.newIndex,previousItems:z.current.items,previousContainerId:z.current.containerId,transition:l,wasDragging:z.current.activeId!=null}),ce=Py({disabled:!se,index:b,node:T,rect:w});return(0,x.useEffect)(()=>{ie&&z.current.newIndex!==L&&(z.current.newIndex=L),d!==z.current.containerId&&(z.current.containerId=d),u!==z.current.items&&(z.current.items=u)},[ie,L,d,u]),(0,x.useEffect)(()=>{if(R===z.current.activeId)return;if(R!=null&&z.current.activeId==null){z.current.activeId=R;return}let e=setTimeout(()=>{z.current.activeId=R},50);return()=>clearTimeout(e)},[R]),{active:O,activeIndex:f,attributes:A,data:S,rect:w,index:b,newIndex:L,items:u,isOver:E,isSorting:ie,isDragging:ne,listeners:j,node:T,overIndex:g,over:M,setNodeRef:re,setActivatorNodeRef:N,setDroppableNodeRef:D,setDraggableNodeRef:te,transform:ce??I,transition:le()};function le(){if(ce||oe&&z.current.newIndex===b)return My;if(!(F&&!sh(k)||!l)&&(ie||se))return uh.Transition.toString({...l,property:jy})}}function Iy(e,t){return typeof e==`boolean`?{draggable:e,droppable:!1}:{draggable:e?.draggable??t.draggable,droppable:e?.droppable??t.droppable}}vg.Down,vg.Right,vg.Up,vg.Left;var Ly=G.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  margin-bottom: 20px;
`,Ry=G.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,zy=G.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
`,By=G.div`
  font-weight: 700;
  white-space: nowrap;
`,Vy=G.input`
  width: 84px;
  min-height: 36px;
  padding: 0 10px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 10px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  font-weight: 700;
`,Hy=G.button`
  width: 36px;
  height: 36px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 10px;
  background: transparent;
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
  font-size: 18px;
`,Uy=G.h2`
  margin: 0;
  font-size: 28px;
`,Wy=G.button`
  min-width: 140px;
  padding: 10px 14px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: ${({theme:e})=>e.colors.surface};
  color: ${({theme:e})=>e.colors.text};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
`,Gy=G.div`
  display: grid;
  gap: 16px;
`,Ky=G.div`
  ${({$dragging:e})=>e&&W`
    opacity: 0.84;
    transform: scale(1.01);
  `}
`,qy=G.div`
  padding: 18px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 20px;
  background: linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01)), ${({theme:e})=>e.colors.surface};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.22);
`,Jy=G.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
`,Yy=G.div`
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  gap: 12px;
  align-items: center;
`,Xy=G.div`
  min-width: 0;
`,Zy=G.p`
  margin: 4px 0 0;
  color: ({ theme }) => theme.colors.text;
  font-size: 13px;
  line-height: 1.35;
  opacity: 0.62;
  overflow-wrap: anywhere;
`,Qy=G.div`
  display: flex;
  align-items: center;
  gap: 14px;
`,$y=G.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 700;
  color: ${({theme:e})=>e.colors.mutedText};
`,eb=G.div`
  position: relative;
  width: 212px;
  flex: 0 0 212px;
`,tb=G.button`
  width: 212px;
  height: 42px;
  padding: 0 46px 0 14px;
  border: 1px solid ${({theme:e,$color:t})=>t??e.colors.border};
  border-radius: 12px;
  background: ${({$color:e})=>e?`${e}18`:`rgba(255,255,255,0.04)`};
  color: ${({theme:e,$color:t})=>t??e.colors.text};
  font: inherit;
  font-weight: ${({$color:e})=>e?700:500};
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    background: ${({$color:e})=>e?`${e}24`:`rgba(255,255,255,0.07)`};
  }

  &:focus-visible {
    box-shadow: 0 0 0 3px ${({$color:e})=>e?`${e}28`:`rgba(96,165,250,0.2)`};
  }
`,nb=G.span`
  position: absolute;
  top: 50%;
  right: 16px;
  width: 8px;
  height: 8px;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: translateY(${({$open:e})=>e?`-30%`:`-70%`}) rotate(${({$open:e})=>e?`225deg`:`45deg`});
  pointer-events: none;
  opacity: 0.72;
  transition: transform 0.18s ease;
`,rb=G.div`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  z-index: 20;
  width: max-content;
  min-width: 280px;
  max-height: none;
  overflow: visible;
  padding: 6px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 14px;
  background: ${({theme:e})=>e.colors.surface};
  box-shadow: 0 16px 36px rgba(0,0,0,0.28);
  display: grid;
  gap: 4px;
`,ib=G.button`
  width: 100%;
  min-height: 38px;
  padding: 0 10px;
  border: 0;
  border-radius: 9px;
  background: ${({$color:e,$active:t})=>t&&e?`${e}18`:`transparent`};
  color: ${({theme:e,$color:t,$active:n})=>n&&t?t:e.colors.text};
  font: inherit;
  font-size: 14px;
  font-weight: ${({$active:e})=>e?700:500};
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 9px;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    flex: 0 0 8px;
    border-radius: 50%;
    background: ${({$color:e})=>e??`transparent`};
    box-shadow: ${({$color:e})=>e?`0 0 0 3px ${e}18`:`none`};
  }

  &:hover {
    background: ${({$color:e})=>e?`${e}12`:`rgba(255,255,255,0.05)`};
    color: ${({theme:e,$color:t})=>t??e.colors.text};
  }
`,ab=G.button`
  display: inline-grid;
  grid-template-columns: repeat(2, 4px);
  grid-template-rows: repeat(3, 4px);
  gap: 4px;
  align-content: center;
  justify-content: center;
  width: 36px;
  height: 38px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  cursor: grab;
  padding: 0;

  span {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: currentColor;
    opacity: 0.85;
  }
`,ob=G.div`
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: ${({theme:e})=>e.colors.accentSoft};
  color: ${({theme:e})=>e.colors.accent};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
`,sb=G.h3`
  margin: 0;
  font-size: 18px;
`,cb=G.button`
  min-width: 110px;
  padding: 10px 12px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
`,lb=G.div`
  margin-top: 18px;
`,ub=G.div`
  display: grid;
  grid-template-columns: 1fr 3fr;
  gap: 14px;
  margin-bottom: 16px;
`,db=G.input`
  width: 100%;
  min-height: 44px;
  padding: 12px 14px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
`,fb=G.div`
  display: grid;
  gap: 12px;
`,pb=G.div`
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.04);

  ${({$dragging:e})=>e&&W`
    opacity: 0.8;
    transform: scale(1.01);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.24);
  `}
`,mb=G.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 500px 44px;
  grid-template-rows: repeat(3, 48px);
  column-gap: 12px;
  row-gap: 6px;
  width: 100%;
  align-items: stretch;
`,hb=G.div`
  grid-column: 1;
  min-width: 0;

  ${db} {
    height: 48px;
    min-height: 48px;
    box-sizing: border-box;
  }
`,gb=G.div`
  grid-column: 2;
  grid-row: 1 / span 3;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  height: 156px;
`,_b=G.label`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  width: 100%;
  height: 156px;
  overflow: hidden;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  box-sizing: border-box;

  &:hover {
    border-color: ${({theme:e})=>e.colors.accent};
    background: ${({theme:e})=>e.colors.accentSoft};
  }
`,vb=G.span`
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;

  svg {
    width: 22px;
    height: 22px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
`,yb=G.input`
  display: none;
`,bb=G.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`,xb=G.button`
  grid-column: 3;
  grid-row: 1 / span 3;
  align-self: center;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: transparent;
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;

  svg {
    width: 21px;
    height: 21px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  &:hover {
    background: rgba(255,255,255,0.05);
  }
`,Sb=G.button`
  width: 100%;
  min-height: 44px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: transparent;
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
`,Cb=G.div`
  margin-top: 16px;
`,wb=()=>(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{})]}),Tb=()=>(0,K.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,K.jsx)(`path`,{d:`M12 16V4`}),(0,K.jsx)(`path`,{d:`m7.5 8.5 4.5-4.5 4.5 4.5`}),(0,K.jsx)(`path`,{d:`M5 13.5v4A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-4`})]}),Eb=()=>(0,K.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,K.jsx)(`path`,{d:`m7.5 19.5-3-3a2.1 2.1 0 0 1 0-3L13 5a2.1 2.1 0 0 1 3 0l3 3a2.1 2.1 0 0 1 0 3l-8.5 8.5h-3Z`}),(0,K.jsx)(`path`,{d:`m11 7 6 6`}),(0,K.jsx)(`path`,{d:`M10.5 19.5H20`})]}),Db=e=>e.stopPropagation(),Ob=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result??``)),r.onerror=n,r.readAsDataURL(e)}),kb=({themeId:e,question:t})=>{let n=Ro(),{attributes:r,listeners:i,setNodeRef:a,transform:o,transition:s,isDragging:c}=Fy({id:t.id}),l=async(r,i)=>{let a=r.currentTarget,o=a.files?.[0];if(!o)return;let s=await Ob(o);n(Xd({themeId:e,questionId:t.id,field:i,value:s})),a.value=``};return(0,K.jsxs)(pb,{ref:a,style:{transform:uh.Transform.toString(o),transition:s},$dragging:c,children:[(0,K.jsx)(ab,{type:`button`,...r,...i,"aria-label":`Перетащить вопрос`,children:(0,K.jsx)(wb,{})}),(0,K.jsxs)(mb,{children:[(0,K.jsx)(hb,{children:(0,K.jsx)(db,{placeholder:`Текст вопроса (необязательно)`,value:t.text,onKeyDown:Db,onChange:r=>n(Xd({themeId:e,questionId:t.id,field:`text`,value:r.target.value}))})}),(0,K.jsx)(hb,{children:(0,K.jsx)(db,{placeholder:`Текст ответа *`,value:t.answer,onKeyDown:Db,onChange:r=>n(Xd({themeId:e,questionId:t.id,field:`answer`,value:r.target.value}))})}),(0,K.jsx)(hb,{children:(0,K.jsx)(db,{placeholder:`Комментарий (необязательно)`,value:t.comment,onKeyDown:Db,onChange:r=>n(Xd({themeId:e,questionId:t.id,field:`comment`,value:r.target.value}))})}),(0,K.jsxs)(gb,{children:[(0,K.jsxs)(_b,{title:t.questionImage?`Заменить картинку вопроса`:`Загрузить картинку вопроса`,children:[t.questionImage?(0,K.jsx)(bb,{src:t.questionImage,alt:`Превью вопроса`}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(vb,{children:(0,K.jsx)(Tb,{})}),(0,K.jsx)(`span`,{children:`вопрос`})]}),(0,K.jsx)(yb,{type:`file`,accept:`image/*`,onChange:e=>l(e,`questionImage`)})]}),(0,K.jsxs)(_b,{title:t.answerImage?`Заменить картинку ответа`:`Загрузить картинку ответа`,children:[t.answerImage?(0,K.jsx)(bb,{src:t.answerImage,alt:`Превью ответа`}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(vb,{children:(0,K.jsx)(Tb,{})}),(0,K.jsx)(`span`,{children:`ответ`})]}),(0,K.jsx)(yb,{type:`file`,accept:`image/*`,onChange:e=>l(e,`answerImage`)})]})]}),(0,K.jsx)(xb,{type:`button`,onClick:()=>n(Zd({themeId:e,questionId:t.id})),"aria-label":`Очистить вопрос`,title:`Очистить вопрос`,children:(0,K.jsx)(Eb,{})})]})]})},Ab=({theme:e,index:t})=>{let n=Ro(),[r,i]=(0,x.useState)(!1),[a,o]=(0,x.useState)(!1),{attributes:s,listeners:c,setNodeRef:l,transform:u,transition:d,isDragging:f}=Fy({id:e.id}),p=(0,x.useMemo)(()=>e.questions.map(e=>e.id),[e.questions]),m=e.author,h=m?md[m]:void 0,g=({active:t,over:r})=>{!r||t.id===r.id||n(Jd({themeId:e.id,activeId:String(t.id),overId:String(r.id)}))},_=t=>{n(Yd({themeId:e.id,field:`author`,value:t})),o(!1)};return(0,K.jsx)(Ky,{ref:l,style:{transform:uh.Transform.toString(u),transition:d},$dragging:f,children:(0,K.jsxs)(qy,{children:[(0,K.jsxs)(Jy,{children:[(0,K.jsxs)(Yy,{children:[(0,K.jsx)(ab,{type:`button`,...s,...c,"aria-label":`Перетащить тему`,children:(0,K.jsx)(wb,{})}),(0,K.jsx)(ob,{children:t+1}),(0,K.jsxs)(Xy,{children:[(0,K.jsx)(sb,{children:e.title||`Тема ${t+1}`}),!r&&e.description.trim()!==``&&(0,K.jsx)(Zy,{children:e.description})]})]}),(0,K.jsxs)(Qy,{children:[(0,K.jsxs)($y,{children:[(0,K.jsx)(`span`,{children:`Автор`}),(0,K.jsxs)(eb,{onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||o(!1)},children:[(0,K.jsx)(tb,{type:`button`,$color:h,onClick:()=>o(e=>!e),"aria-haspopup":`listbox`,"aria-expanded":a,children:m||`Выберите автора`}),(0,K.jsx)(nb,{$open:a}),a&&(0,K.jsxs)(rb,{role:`listbox`,children:[(0,K.jsx)(ib,{type:`button`,$active:!m,onClick:()=>_(``),children:`Выберите автора`}),fd.map(e=>(0,K.jsx)(ib,{type:`button`,role:`option`,"aria-selected":m===e,$color:md[e],$active:m===e,onClick:()=>_(e),children:e},e))]})]})]}),(0,K.jsx)(cb,{type:`button`,onClick:()=>i(e=>!e),children:r?`Свернуть`:`Развернуть`})]})]}),r&&(0,K.jsxs)(lb,{children:[(0,K.jsxs)(ub,{children:[(0,K.jsx)(db,{placeholder:`Название темы *`,value:e.title,onKeyDown:Db,onChange:t=>n(Yd({themeId:e.id,field:`title`,value:t.target.value}))}),(0,K.jsx)(db,{placeholder:`Описание темы *`,value:e.description,onKeyDown:Db,onChange:t=>n(Yd({themeId:e.id,field:`description`,value:t.target.value}))})]}),(0,K.jsx)(C_,{collisionDetection:Nh,onDragEnd:g,children:(0,K.jsx)(Dy,{items:p,strategy:Cy,children:(0,K.jsx)(fb,{children:e.questions.map(t=>(0,K.jsx)(kb,{themeId:e.id,question:t},t.id))})})}),(0,K.jsx)(Cb,{children:(0,K.jsx)(Sb,{type:`button`,onClick:()=>n(Qd({themeId:e.id})),children:`Очистить тему`})})]})]})})},jb=()=>{let e=Ro(),t=q(e=>e.roundOne),n=Eh(Th(Eg,{activationConstraint:{distance:6}})),[r,i]=(0,x.useState)(!1),[a,o]=(0,x.useState)(String(t.timeLimitSeconds));return(0,K.jsxs)(`div`,{children:[(0,K.jsxs)(Ly,{children:[(0,K.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:14},children:[(0,K.jsx)(tm,{}),(0,K.jsx)(Uy,{children:`Раунд 1`})]}),(0,K.jsxs)(Ry,{children:[(0,K.jsx)(zy,{children:r?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Vy,{value:a,onKeyDown:Db,onChange:e=>o(e.target.value),inputMode:`numeric`}),(0,K.jsx)(By,{children:`секунд`}),(0,K.jsx)(Hy,{type:`button`,onClick:()=>{let t=Number(a);e(Kd(t)),o(String(Number.isFinite(t)&&t>0?Math.floor(t):10)),i(!1)},children:`✅`})]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(By,{children:[t.timeLimitSeconds,` секунд`]}),(0,K.jsx)(Hy,{type:`button`,onClick:()=>{o(String(t.timeLimitSeconds)),i(!0)},children:`✏️`})]})}),(0,K.jsx)(Wy,{type:`button`,onClick:()=>e(Gd()),children:`Очистить всё`})]})]}),(0,K.jsx)(C_,{sensors:n,collisionDetection:Nh,onDragEnd:({active:t,over:n})=>{!n||t.id===n.id||e(qd({activeId:String(t.id),overId:String(n.id)}))},children:(0,K.jsx)(Dy,{items:t.themes.map(e=>e.id),strategy:Cy,children:(0,K.jsx)(Gy,{children:t.themes.map((e,t)=>(0,K.jsx)(Ab,{theme:e,index:t},e.id))})})})]})},Mb=new Intl.NumberFormat(`en-US`,{useGrouping:!1,maximumSignificantDigits:21});function Nb(e,t){if(!t.length||!Number.isFinite(e)||!t.every(Number.isFinite))return[];let n=[e,...t].map(e=>Mb.format(e).split(`.`)),r=Math.max(...n.map(([,e=``])=>e.length)),[i,...a]=n.map(([e,t=``])=>BigInt(e+t.padEnd(r,`0`))),o=a.map(e=>e>=i?e-i:i-e),s=o.reduce((e,t)=>e<t?e:t);return o.flatMap((e,t)=>e===s?[t]:[])}var Pb=e=>{let t=e?.trim();return t?Number(t.replace(/\s/g,``).replace(`,`,`.`)):NaN},Fb=new Intl.NumberFormat(`ru-RU`,{useGrouping:!0,maximumSignificantDigits:21}),Ib=e=>Fb.format(e),Lb=e=>{let t=Pb(e);return Number.isFinite(t)?Ib(t):e},Rb=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t+=1){let n=t;for(let e=0;e<8;e+=1)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n>>>0}return e})(),zb=e=>{let t=4294967295;for(let n of e)t=Rb[(t^n)&255]^t>>>8;return(t^4294967295)>>>0},Bb=e=>new Uint8Array([e&255,e>>>8&255]),Vb=e=>new Uint8Array([e&255,e>>>8&255,e>>>16&255,e>>>24&255]),Hb=(...e)=>{let t=new Uint8Array(e.reduce((e,t)=>e+t.length,0)),n=0;for(let r of e)t.set(r,n),n+=r.length;return t},Ub=new TextEncoder,Wb=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/\"/g,`&quot;`).replace(/'/g,`&apos;`),Gb=(e,t)=>`${String.fromCharCode(65+e)}${t+1}`,Kb=(e,t,n,r)=>typeof e==`number`?`<c r="${Gb(t,n)}" s="${r}"><v>${e}</v></c>`:`<c r="${Gb(t,n)}" s="${r}" t="inlineStr"><is><t xml:space="preserve">${Wb(e)}</t></is></c>`,qb=e=>`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols><col min="1" max="1" width="25" customWidth="1"/><col min="2" max="2" width="17" customWidth="1"/><col min="3" max="3" width="16" customWidth="1"/><col min="4" max="5" width="18" customWidth="1"/><col min="6" max="8" width="14" customWidth="1"/><col min="9" max="10" width="17" customWidth="1"/><col min="11" max="11" width="22" customWidth="1"/><col min="12" max="13" width="13" customWidth="1"/></cols><sheetData>${e.map((e,t)=>{let n=e.map((e,n)=>Kb(e,n,t,t===0?n>=11?4:n===10?0:n>=8?3:n>=5?2:+(n>=3):t===1?5:6)).join(``);return`<row r="${t+1}" ht="${t===0?22:t===1?32:72}" customHeight="1">${n}</row>`}).join(``)}</sheetData><mergeCells count="4"><mergeCell ref="D1:E1"/><mergeCell ref="F1:H1"/><mergeCell ref="I1:J1"/><mergeCell ref="L1:M1"/></mergeCells></worksheet>`,Jb=e=>{let t=[],n=[],r=0;for(let i of e){let e=Ub.encode(i.name),a=Ub.encode(i.content),o=zb(a),s=Hb(Vb(67324752),Bb(20),Bb(0),Bb(0),Bb(0),Bb(0),Vb(o),Vb(a.length),Vb(a.length),Bb(e.length),Bb(0),e,a);t.push(s),n.push(Hb(Vb(33639248),Bb(20),Bb(20),Bb(0),Bb(0),Bb(0),Bb(0),Vb(o),Vb(a.length),Vb(a.length),Bb(e.length),Bb(0),Bb(0),Bb(0),Bb(0),Vb(0),Vb(r),e)),r+=s.length}let i=n.reduce((e,t)=>e+t.length,0);return Hb(...t,...n,Vb(101010256),Bb(0),Bb(0),Bb(e.length),Bb(e.length),Vb(i),Vb(r),Bb(0))},Yb=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="10"/><name val="Arial"/></font><font><b/><sz val="10"/><name val="Arial"/></font></fonts><fills count="7"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF93C47D"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FF76A5AF"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFF9900"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF6B26B"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFFFFF"/></patternFill></fill></fills><borders count="2"><border/><border><left style="thin"><color rgb="FFD9D9D9"/></left><right style="thin"><color rgb="FFD9D9D9"/></right><top style="thin"><color rgb="FFD9D9D9"/></top><bottom style="thin"><color rgb="FFD9D9D9"/></bottom></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="7"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="1" fillId="3" borderId="1" xfId="0" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="1" fillId="4" borderId="1" xfId="0" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="1" fillId="5" borderId="1" xfId="0" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="6" borderId="1" xfId="0" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf></cellXfs></styleSheet>`,Xb=({packScore:e,hunterScore:t,packStolenQuestions:n,hunterStolenQuestions:r,usedExtraQuestions:i,players:a,hunterName:o,firstRoundScores:s,hunterBonusIds:c,hostName:l=``})=>{let u=Math.max(0,...s),d=s.indexOf(u),f=d>=0?a[d]??``:``,p=new Date,m=new Intl.DateTimeFormat(`ru-RU`).format(p),h=e=>e?`☑`:`☐`,g=Es(c,`questions`),_=Es(c,`ban`),v=Es(c,`points`),y=qb([[``,``,``,`1-й раунд`,``,`2-й раунд`,``,``,`3-й раунд (сколько вопросов украли)`,``,``,`ИТОГ`,``],[`Состав участников`,`Дата и время игры`,`Ведущий`,`Лучший результат`,`Игрок`,`${g||2} доп вопроса`,`Запрет x${_||2}`,`${v||2} балла`,`украла Стая`,`украл Охотник`,`Использовано доп-вопросов`,`Стая`,`Охотник`],[a.filter(Boolean).join(`
`),m,l,u,f,h(g),h(_),h(v),n,r,i,e,t]]),b=new Blob([Jb([{name:`[Content_Types].xml`,content:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`},{name:`_rels/.rels`,content:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`},{name:`xl/workbook.xml`,content:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Результаты" sheetId="1" r:id="rId1"/></sheets></workbook>`},{name:`xl/_rels/workbook.xml.rels`,content:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`},{name:`xl/styles.xml`,content:Yb},{name:`xl/worksheets/sheet1.xml`,content:y}])],{type:`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`}),x=URL.createObjectURL(b),S=document.createElement(`a`),C=e=>String(e).padStart(2,`0`),w=`${p.getFullYear()}-${C(p.getMonth()+1)}-${C(p.getDate())}`,T=`${C(p.getHours())}-${C(p.getMinutes())}-${C(p.getSeconds())}`;S.href=x,S.download=`kino-ohota-results-${w}-${T}.xlsx`,document.body.appendChild(S),S.click(),S.remove(),URL.revokeObjectURL(x)},Zb=G.div`
  min-height: calc(100dvh - 150px);
  display: grid;
  place-items: center;
  padding: 20px;
`,Qb=G.div`
  width: min(920px, 100%);
  display: grid;
  justify-items: center;
  gap: 28px;
`,$b=G.h1`
  margin: 0;
  font-size: clamp(30px, 4vw, 48px);
  text-align: center;
`,ex=G.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
`,tx=G.button`
  min-height: 180px;
  border: 2px solid ${({$active:e,$flash:t,theme:n})=>e||t?n.colors.accent:n.colors.border};
  border-radius: 24px;
  background: ${({$active:e,$flash:t,theme:n})=>e||t?n.colors.accentSoft:n.colors.surface};
  color: ${({theme:e})=>e.colors.text};
  font-size: clamp(28px, 3vw, 42px);
  font-weight: 900;
  cursor: pointer;
  transition: transform .18s ease, border-color .18s ease, background .18s ease;
  &:hover { transform: translateY(-3px); }
`,nx=go`
  0%,100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`,rx=G.button`
  min-width: 220px;
  min-height: 52px;
  border: 1px solid #5b7fc4;
  border-radius: 14px;
  background: #496cae;
  color: #fff;
  font-size: 18px;
  font-weight: 900;
  cursor: pointer;
  ${({$running:e})=>e&&W`animation: ${nx} .45s ease-in-out infinite;`}
`,ix=G.div`
  height: calc(100dvh - 174px);
  min-height: 0;
  padding: 8px 18px 18px;
  box-sizing: border-box;
  display: grid;
  grid-template-rows: 1fr;
  overflow: hidden;
`,ax=G.div`
  position: relative;
  width: 100%;
  height: 100%;
  margin: 0;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 26px;
  background: ${({theme:e})=>e.colors.surface};
  display: grid;
  place-items: center;
  padding: 72px 0 48px 56px;
  box-sizing: border-box;
  overflow: hidden;
`,ox=e=>{let t=Math.max(0,Math.min(1,e)),n=t>=.5?52+(t-.5)*180:Math.max(0,(t-.2)/.3)*52;return`conic-gradient(hsl(${n} 76% 49%) ${t*360}deg, hsl(${n} 76% 49% / 15%) 0)`},sx=G.div`
  position: absolute;
  top: 22px;
  right: 22px;
  width: 86px;
  height: 86px;
  border-radius: 50%;
  background: ${({$progress:e})=>ox(e)};
  display: grid;
  place-items: center;
  &::before { content:''; position:absolute; inset:6px; border-radius:50%; background:${({theme:e})=>e.colors.surface}; }
  span { position:relative; z-index:1; font-size:20px; font-weight:900; }
`,cx=G.div`
  position: absolute;
  top: 118px;
  right: 22px;
  width: 86px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>e.colors.mutedText};
  pointer-events: none;
`,lx=G.span`
  font-size: 15px;
  font-weight: 1000;
  letter-spacing: .12em;
`,ux=G.div`
  position: absolute;
  top: 22px;
  left: 28px;
  display: flex;
  gap: 30px;
  font-size: 54px;
  line-height: 1;
  font-weight: 1000;

  span {
    display: inline-flex;
    align-items: center;
    gap: 12px;
  }
`,dx=G.div`
  position: relative;
  width: min(1320px, 100%);
  height: min(430px, calc(100% - 28px));
  min-height: 360px;
  box-sizing: border-box;
  display: grid;
  grid-template-rows: 86px 132px 54px 54px;
  align-content: center;
  justify-items: center;
  row-gap: 14px;
  text-align: center;
`,fx=G.div`
  grid-row: 1;
  align-self: center;
  height: 86px;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  color: ${({theme:e})=>e.colors.mutedText};
  font-size: 16px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: .08em;
`,px=G.div`
  grid-row: 1;
  align-self: center;
  width: 100%;
  min-height: 86px;
  display: grid;
  place-items: center;
  color: ${({theme:e})=>e.colors.mutedText};
  pointer-events: none;
`,mx=G.div`
  grid-row: 2;
  width: 100%;
  min-height: 132px;
  display: flex;
  align-items: center;
  justify-content: center;
  ${fv}
`;G.div`
  padding: 16px 22px;
  border-radius: 16px;
  border: 1px solid rgba(34,197,94,.45);
  background: rgba(34,197,94,.12);
  ${pv}
`;var hx=G.div`
  grid-row: 4;
  min-height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;
  flex-wrap: wrap;
`,gx=G.button`
  min-width: 180px;
  min-height: 54px;
  padding: 0 22px;
  border-radius: 14px;
  border: 1px solid ${({$kind:e,theme:t})=>e===`good`?`#22c55e`:e===`bad`?`#ef4444`:t.colors.border};
  background: ${({$kind:e})=>e===`good`?`rgba(34,197,94,.14)`:e===`bad`?`rgba(239,68,68,.12)`:`rgba(255,255,255,.05)`};
  color: ${({theme:e})=>e.colors.text};
  font-size: 17px;
  font-weight: 900;
  cursor: pointer;
`;G.div`
  grid-row: 2;
  align-self: end;
  white-space: nowrap;
  color: ${({theme:e})=>e.colors.mutedText};
  font-size: clamp(36px, 4.5vw, 64px);
  font-weight: 1000;
`;var _x=G.div`
  grid-row: 3;
  align-self: center;
  font-size: clamp(22px, 3vw, 34px);
  font-weight: 900;
`;G.div`
  grid-row: 3;
  align-self: center;
  color: ${({theme:e})=>e.colors.mutedText};
  font-size: 16px;
  font-weight: 700;
`;var vx=G.div`
  grid-row: 2 / 5;
  align-self: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
`,yx=G.div`
  font-size: clamp(22px, 3vw, 34px);
  font-weight: 900;
  text-align: center;
`,bx=G.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;
  flex-wrap: wrap;
`,xx=G.div`
  color: ${({theme:e})=>e.colors.mutedText};
  font-size: 16px;
  font-weight: 700;
`,Sx=G.div`
  grid-row: 2 / 5;
  align-self: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 22px;
`,Cx=G.div`
  white-space: nowrap;
  color: ${({theme:e})=>e.colors.mutedText};
  font-size: clamp(36px, 4.5vw, 64px);
  font-weight: 1000;
`,wx=G.div`
  font-size: clamp(22px, 3vw, 34px);
  font-weight: 900;
`,Tx=G.button`
  position:absolute; top:116px; right:22px; width:86px; min-height:32px; border:1px solid ${({theme:e})=>e.colors.border}; border-radius:10px; background:rgba(255,255,255,.05); color:${({theme:e})=>e.colors.text}; font-size:13px; font-weight:800; cursor:pointer;
`,Ex=G.div`
  width: min(1240px, calc(100% - 32px));
  min-height: 610px;
  grid-template-rows: 26px 88px 118px 176px 38px 54px;
  align-content: center;
  display: grid;
  justify-items: center;
  gap: 24px;
  text-align: center;
`,Dx=G.div`
  color: ${({theme:e})=>e.colors.mutedText};
  font-size: 18px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: .08em;
`,Ox=G.div`
  width: 100%;
  min-height: 88px;
  display: grid;
  place-items: center;
  ${fv}
`,kx=G.div`
  width: min(760px, 100%);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
`,Ax=G.div`
  padding: 14px 16px;
  border: 2px solid ${({$winner:e,theme:t})=>e?`#e8b923`:t.colors.border};
  border-radius: 18px;
  background: ${({$winner:e})=>e?`rgba(232,185,35,.10)`:`rgba(255,255,255,.025)`};
  display: grid;
  gap: 8px;
`,jx=G.div`
  font-size: 22px;
  font-weight: 1000;
`,Mx=G.input`
  width: 100%;
  min-height: 46px;
  box-sizing: border-box;
  padding: 0 16px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 13px;
  background: ${({theme:e})=>e.colors.surfaceAlt};
  color: ${({theme:e})=>e.colors.text};
  ${pv}
  text-align: center;
  appearance: textfield;
  -moz-appearance: textfield;

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    margin: 0;
    -webkit-appearance: none;
  }
`;G.div`
  padding: 12px 18px;
  border-radius: 14px;
  border: 1px solid rgba(232,185,35,.5);
  background: rgba(232,185,35,.12);
  color: #e8b923;
  font-size: 20px;
  font-weight: 900;
`;var Nx=G.div`
  min-height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 900;
`,Px=go`
  from { opacity: 0; transform: translate(-50%, 12px) scale(.8); }
  to { opacity: 1; transform: translate(-50%, 0) scale(1); }
`,Fx=e=>go`
  0% { left: 5%; }
  18% { left: 92%; }
  36% { left: 18%; }
  54% { left: 82%; }
  72% { left: 30%; }
  88% { left: 68%; }
  100% { left: ${e}%; }
`,Ix=G.div`
  position: relative; width: min(900px, calc(100% - 80px)); height: 176px; margin: 0 auto;
`,Lx=G.div`
  position:absolute;left:0;right:0;top:82px;height:4px;border-radius:999px;
  background:linear-gradient(90deg,rgba(96,165,250,.28),rgba(96,165,250,.92),rgba(96,165,250,.28));
  &::before,&::after{content:'';position:absolute;top:50%;width:10px;height:10px;border-radius:50%;background:#6f91cf;transform:translateY(-50%);}
  &::before{left:0;}&::after{right:0;}
`,Rx=G.div`
  position:absolute;left:${({$position:e})=>e}%;top:${({$correct:e})=>e?`70px`:`96px`};transform:translateX(-50%);
  display:grid;justify-items:center;gap:6px;white-space:nowrap;z-index:${({$correct:e})=>e?3:2};transition:left 900ms cubic-bezier(.22,1,.36,1);
  ${({$correct:e})=>e&&W`animation:${Px} 500ms cubic-bezier(.22,1,.36,1);`}
`,zx=G.div`
  ${({$correct:e})=>e&&W`position:relative;top:0;z-index:6;`}
  width:${({$correct:e})=>e?`22px`:`15px`};height:${({$correct:e})=>e?`22px`:`15px`};border-radius:50%;
  border:3px solid ${({$correct:e})=>e?`#e8b923`:`#6f91cf`};background:${({theme:e})=>e.colors.surface};
`,Bx=G.div`
  ${({$correct:e})=>e&&W`position:absolute;bottom:34px;left:50%;transform:translateX(-50%);`}
  min-width:104px;max-width:180px;padding:6px 10px;border-radius:10px;text-align:center;white-space:normal;font-size:15px;font-weight:800;
  background:${({$correct:e,$winner:t})=>e?`rgba(232,185,35,.14)`:t?`rgba(34,197,94,.13)`:`rgba(73,108,174,.14)`};
  color:${({$correct:e,$winner:t})=>e?`#e8b923`:t?`#4ade80`:`inherit`};display:grid;justify-items:center;gap:2px;
  strong {
    display: block;
    ${pv}
  }
`,Vx=G(Bx)`
  box-sizing: border-box;
  width: 180px;
  container-type: inline-size;
  grid-template-columns: minmax(0, 1fr);

  strong {
    white-space: nowrap;
    font-size: min(clamp(24px, 1.5vw, 28px), calc(100cqw / ${({$characters:e})=>e}));
  }
`,Hx=G.div`
  position:absolute;top:70px;transform:translateX(-50%);z-index:7;
  animation:${({$position:e})=>W`${Fx(e)} 5s cubic-bezier(.45,.05,.25,1) forwards`};
`,Ux=G.div`
  width: min(860px, 100%);
  display: grid;
  justify-items: center;
  gap: 20px;
  text-align: center;
`,Wx=G.div`
  font-size: clamp(64px, 8vw, 110px);
  line-height: .95;
  font-weight: 1000;
`,Gx=G.span`
  opacity: ${({$muted:e})=>e?.7:1};
`,Kx=G.div`
  font-size: clamp(34px, 4vw, 58px);
  line-height: 1.1;
  font-weight: 1000;
`,qx=G.div`
  color: ${({theme:e})=>e.colors.mutedText};
  font-size: 16px;
  font-weight: 700;
`,Jx=go`
  0% { transform: translateY(100%); }
  100% { transform: translateY(-100%); }
`,Yx=go`
  0%, 82% { opacity: 0; transform: translateY(12px); }
  100% { opacity: 1; transform: translateY(0); }
`,Xx=G.div`
  width: 100%; height: 100%; min-height: 0; display: grid; grid-template-columns: 3fr 2fr; grid-template-rows: minmax(0, 1fr); gap: 28px;
  @media (max-width: 900px) { grid-template-columns: 1fr; grid-template-rows: minmax(0, 1fr) min(20vh, 180px); gap: 12px; }
`,Zx=G.div`
  min-width: 0; min-height: 0; display: grid; grid-template-rows: auto minmax(0, 1fr);
  gap: 16px; padding: clamp(12px, 2vw, 24px); box-sizing: border-box;
  border: 1px solid ${({theme:e})=>e.colors.border}; border-radius: 22px; background: ${({theme:e})=>e.colors.surfaceAlt};
`,Qx=G.div`
  position: relative; min-width: 0; overflow: hidden; border-left: 1px solid ${({theme:e})=>e.colors.border};
  &::before,&::after { content:''; position:absolute; z-index:2; left:0; right:0; height:72px; pointer-events:none; }
  &::before { top:0; background:linear-gradient(to bottom,${({theme:e})=>e.colors.surface},transparent); }
  &::after { bottom:0; background:linear-gradient(to top,${({theme:e})=>e.colors.surface},transparent); }
  @media (max-width: 900px) { border-left:0; border-top:1px solid ${({theme:e})=>e.colors.border}; }
`,$x=G.div`
  position:absolute; left:20px; right:20px; top:0; display:grid; justify-items:center; gap:34px; padding:32px 0;
  text-align:center; animation:${Jx} 24s linear 1 forwards;
`,eS=G.div`font-size:clamp(30px,3vw,46px);font-weight:1000;letter-spacing:.04em;`,tS=G.div`display:grid;gap:10px;`,nS=G.div`font-size:17px;line-height:1.35;font-weight:700;`,rS=G.div`
  position:absolute; inset:0; display:grid; place-items:center; padding:24px; box-sizing:border-box;
  text-align:center; font-size:clamp(25px,2.5vw,38px); font-weight:1000; opacity:0;
  animation:${Yx} 29s ease-out 1 forwards;
`;function iS({result:e,date:t,best:n,leaders:r,bonuses:i}){let a=[`questions`,`ban`,`points`,`time`],o=[...i].sort((e,t)=>a.indexOf(Cs[e].kind)-a.indexOf(Cs[t].kind)),s=e.scenario?`КиноОхота №${e.scenario}`:`КиноОхота`;return[{title:e.hunterName?`${s}   ·   Охотник — ${e.hunterName}`:s,band:`#edf2f7`,header:`#ffb338`,columns:[{label:`Состав участников`,width:320,value:e.players.filter(Boolean).join(`
`)},{label:`Дата и время игры`,width:164,value:t},{label:`Ведущий`,width:166,value:e.hostName||`—`}]},{title:`1-й раунд`,band:`#c4dfae`,header:`#80b95b`,columns:[{label:`Лучший результат`,width:158,value:n},{label:`Игрок`,width:194,value:r.join(`
`)}]},{title:`2-й раунд`,band:`#bbd7df`,header:`#89b6c4`,columns:o.map(t=>{let{amount:n,kind:r,title:i}=Cs[t];return{label:r===`questions`?`${n} доп. вопроса`:i.replace(`Плюс `,``),width:r===`time`?160:124,value:e.hunterBonusIds.includes(t)}})},{title:`3-й раунд · Перехваты`,band:`#c4dfae`,header:`#80b95b`,columns:[{label:`Украла Стая`,width:120,value:e.packStolenQuestions},{label:`Украл Охотник`,width:138,value:e.hunterStolenQuestions}]},{title:``,band:`#e1e8f1`,header:`#e1e8f1`,columns:[{label:`Использовано доп. вопросов`,width:158,value:e.usedExtraQuestions}]},{title:`ИТОГ`,band:`#ffb338`,header:`#ffb338`,columns:[{label:`Стая`,width:94,value:e.packScore},{label:`Охотник`,width:98,value:e.hunterScore}]}]}function aS(e,t){let n=document.createElement(`canvas`),r=n.getContext(`2d`);if(!r)throw Error(`Canvas unavailable`);let i=iS(e),a=i.flatMap(e=>e.columns),o=a.reduce((e,t)=>e+t.width,0),s=e=>`${e?700:400} 16px "Segoe UI", Arial, sans-serif`,c=(e,t)=>e.split(`
`).flatMap(e=>{let n=[],i=``;for(let a of e.split(/\s+/)){i&&r.measureText(i+` `+a).width>t-16&&(n.push(i),i=``),i&&(i+=` `);for(let e of a)r.measureText(i+e).width>t-16&&(n.push(i),i=``),i+=e}return[...n,i]}),l=e=>18+22*Math.max(...e.map(e=>e.length));r.font=s(!0);let u=a.map(e=>c(e.label,e.width)),d=l(u);r.font=s(!1);let f=a.map(e=>c(String(e.value),e.width)),p=Math.max(84,l(f)),m=36+d+p;n.width=o*2,n.height=m*2,r.scale(2,2),r.textAlign=`center`,r.textBaseline=`middle`;let h=0,g=(e,t,n,i,a,o=!0)=>{r.fillStyle=i,r.fillRect(h,e,t,n),r.strokeStyle=`#b2bdc7`,r.strokeRect(h,e,t,n);let c=h+t/2,l=e+n/2;typeof a==`boolean`?(r.save(),r.strokeStyle=`#64717e`,r.lineWidth=2,r.strokeRect(c-8,l-8,16,16),a&&(r.fillStyle=`#64717e`,r.fillRect(c-8,l-8,16,16),r.strokeStyle=`white`,r.beginPath(),r.moveTo(c-5,l),r.lineTo(c-1,l+4),r.lineTo(c+5,l-4),r.stroke()),r.restore()):(r.font=s(o),r.fillStyle=`#101820`,a.forEach((e,n)=>r.fillText(e,c,l+1+(n-(a.length-1)/2)*22,t-12)))},_=0;for(let e of i){let t=e.columns.reduce((e,t)=>e+t.width,0);e.title&&g(0,t,36,e.band,[e.title]);for(let t of e.columns){let n=e.title?36:0;g(n,t.width,36+d-n,e.header,u[_]),g(36+d,t.width,p,`#ffffff`,typeof t.value==`boolean`?t.value:f[_],e.title===`ИТОГ`),h+=t.width,_++}}let v=document.createElement(`a`);if(v.href=n.toDataURL(`image/jpeg`,.96),!v.href.startsWith(`data:image/jpeg;`))throw Error(`JPEG unavailable`);v.download=`kino-ohota-results-${t.getTime()}.jpg`,v.click()}function oS({result:e,date:t,best:n,leaders:r,bonuses:i}){return[{title:`Игра`,rows:[[`Дата и время`,t],[`Ведущий`,e.hostName||`—`],[`Участники`,e.players.filter(Boolean).join(`, `)||`—`],[`Охотник`,e.hunterName||`—`]]},{title:`1-й раунд · Лучший результат`,rows:[[r.length>1?`Игроки`:`Игрок`,r.join(`, `)||`—`],[`Баллы`,String(n)]]},{title:`2-й раунд · Бонусы Охотника`,rows:i.map(t=>[Cs[t].title,e.hunterBonusIds.includes(t)?`Получен`:`Не получен`])},{title:`3-й раунд · Перехваты`,rows:[[`Украла Стая`,String(e.packStolenQuestions)],[`Украл Охотник`,String(e.hunterStolenQuestions)]]},{title:`Итог`,rows:[[`Использовано доп. вопросов`,String(e.usedExtraQuestions)],[`Стая`,String(e.packScore)],[`Охотник`,String(e.hunterScore)]]}]}var sS=G.div`
  display: flex;
  padding: 4px;
  border-radius: 14px;
  background: ${({theme:e})=>e.colors.background};
  button {
    flex: 1;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 11px;
    color: ${({theme:e})=>e.colors.mutedText};
    padding: 10px 4px;
    font: inherit;
    font-weight: 750;
    cursor: pointer;
  }
  button[aria-selected="true"] {
    color: ${({theme:e})=>e.colors.text};
    border-color: ${({theme:e})=>e.colors.border};
    background: ${({theme:e})=>e.colors.accentSoft};
  }
`,cS=G.div`
  min-height: 0;
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  gap: 14px;
`,lS=G.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  > button {
    flex: 1 1 210px;
    min-width: 0;
    padding: 10px 12px;
  }
`,uS=G(gx)`
  border-color: ${({theme:e})=>e.colors.accent};
  background: ${({theme:e})=>e.colors.accentSoft};
`,dS=G.div`
  overflow: auto;
  scrollbar-gutter: stable both-edges;
  padding-inline: 8px;
  scrollbar-width: thin;
  scrollbar-color: ${({theme:e})=>e.colors.mutedText} transparent;

  @supports selector(::-webkit-scrollbar) {
    scrollbar-width: auto;
    scrollbar-color: auto;
    &::-webkit-scrollbar { width: 10px; height: 10px; }
    &::-webkit-scrollbar-button { display: none; }
    &::-webkit-scrollbar-track {
      background: ${({theme:e})=>e.colors.surface};
      border-radius: 999px;
    }
    &::-webkit-scrollbar-thumb {
      min-height: 36px;
      border: 2px solid transparent;
      border-radius: 999px;
      background: ${({theme:e})=>e.colors.mutedText} padding-box;
    }
    &::-webkit-scrollbar-thumb:hover,
    &::-webkit-scrollbar-thumb:active { background-color: ${({theme:e})=>e.colors.accent}; }
  }
  overscroll-behavior: contain;
  min-height: 0;
  &[data-result] { display: flex; > div { margin: auto; } }
  h3 { font-size: 15px; color: ${({theme:e})=>e.colors.accent}; margin: 0 0 7px; }
  section + section { margin-top: 16px; }
  dl { margin: 0; border-radius: 14px; padding: 2px 14px; background: ${({theme:e})=>e.colors.surface}; }
  dl > div {
    display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    gap: 10px; align-items: baseline; padding: 8px 0; overflow-wrap: anywhere;
  }
  dl > div + div { border-top: 1px solid ${({theme:e})=>e.colors.border}; }
  dt { color: ${({theme:e})=>e.colors.mutedText}; }
  dd { margin: 0; font-weight: 700; text-align: right; }
  dd[data-earned] { color: ${({theme:e})=>e.colors.success}; }
  section:last-child dl > div:not(:first-child) { font-size: 19px; }
`,fS=[`Результат игры`,`Статистика`];function pS({result:e,children:t}){let[n,r]=(0,x.useState)(0),[i]=(0,x.useState)(()=>new Date),[a,o]=(0,x.useState)(!1),s=Math.max(...e.firstRoundScores),c=e.availableBonuses.length?e.availableBonuses:Ts,l={result:e,best:s,date:i.toLocaleString(`ru-RU`,{dateStyle:`short`,timeStyle:`short`}),leaders:e.players.filter((t,n)=>e.firstRoundScores[n]===s),bonuses:[...new Set([...c,...e.hunterBonusIds])]},u=oS(l),d=t=>{try{t===`xlsx`?Xb(e):aS(l,i),op(),o(!1)}catch{o(!0)}};return(0,K.jsxs)(Zx,{children:[(0,K.jsx)(sS,{role:`tablist`,"aria-label":`Итоги игры`,children:fS.map((e,t)=>(0,K.jsx)(`button`,{type:`button`,role:`tab`,id:`result-tab-${t}`,"aria-selected":n===t,"aria-controls":`result-panel`,tabIndex:n===t?0:-1,onClick:()=>r(t),onKeyDown:e=>{e.key!==`ArrowLeft`&&e.key!==`ArrowRight`||(e.preventDefault(),r(1-t),document.getElementById(`result-tab-${1-t}`)?.focus())},children:e},e))}),(0,K.jsxs)(cS,{role:`tabpanel`,id:`result-panel`,"aria-labelledby":`result-tab-${n}`,children:[(0,K.jsxs)(dS,{tabIndex:0,"data-result":n===0||void 0,children:[n===0?t:u.map(e=>(0,K.jsxs)(`section`,{children:[(0,K.jsx)(`h3`,{children:e.title}),(0,K.jsx)(`dl`,{children:e.rows.map(([e,t])=>(0,K.jsxs)(`div`,{children:[(0,K.jsx)(`dt`,{children:e}),(0,K.jsx)(`dd`,{"data-earned":t===`Получен`||void 0,children:t})]},e))})]},e.title)),a&&(0,K.jsx)(`p`,{role:`alert`,children:`Не удалось сохранить результат. Попробуйте ещё раз.`})]},n),(0,K.jsxs)(lS,{children:[(0,K.jsx)(gx,{type:`button`,$kind:`good`,onClick:()=>d(`xlsx`),title:`Скачать Excel`,children:`Сохранить результаты (.xlsx)`}),(0,K.jsx)(uS,{type:`button`,onClick:()=>d(`jpg`),title:`Скачать JPG`,children:`Сохранить результаты (.jpg)`})]})]})]})}var mS=e=>e===`pack`?`Стая`:`Охотник`,hS=e=>e===`pack`?`hunter`:`pack`,gS=e=>e.replace(`,`,`.`).replace(/[^0-9.-]/g,``),_S=()=>{let e=Ro(),t=Tt(),n=q(e=>e.bonusSelection.selected),r=q(e=>e.roundOne),i=q(e=>e.roundTwo),a=q(e=>e.roundThree),o=q(e=>e.gameRoundThree),s=q(e=>e.gameRoundTwo),c=q(e=>e.gameScores.values),l=q(e=>e.extraQuestions.items),u=q(e=>e.gameTieBreak),d=q(e=>e.players),f=o.questionHistory??[],p=o.activeSide,m=Es(s.hunterBonusIds,`questions`),h=(0,x.useMemo)(()=>{let e=a.pools.find(e=>e.id===o.activePoolId);return!e||!o.activePoolId||p!==`hunter`||!m?e:cf(a,o.activePoolId,m)},[a,o.activePoolId,p,m]),g=h?.questions[o.currentQuestionIndex],_=p===`pack`?Math.max(0,a.packTimeSeconds-(s.hunterBonusIds.includes(`minus-30`)?30:0)):a.hunterTimeSeconds,v=p?hS(p):null,y=u.extraQuestionIndex??0,b=l[y],S=Pb(b?.answer),C=(0,x.useMemo)(()=>ip(`roundThreeGame`),[]),w=C?.side===p&&C?.poolId===o.activePoolId&&C?.questionIndex===o.currentQuestionIndex,T=(0,x.useRef)(null),E=(0,x.useRef)(null),[D,O]=(0,x.useState)(()=>w?C.phase:`question`),[k,ee]=(0,x.useState)(o.currentSecondsLeft??_),[A,te]=(0,x.useState)(()=>w?C.packTieAnswer:``),[j,ne]=(0,x.useState)(()=>w?C.hunterTieAnswer:``),[M,N]=(0,x.useState)(()=>w?C.tieWinner:null),[P,re]=(0,x.useState)(()=>w?C.tieRevealed:!1),[ie,ae]=(0,x.useState)(()=>w?C.tieMessage:``),[F,I]=(0,x.useState)(!1),[L,R]=(0,x.useState)(()=>w?C.tieFinalScale:!1),[z,oe]=(0,x.useState)(()=>w?C?.reviewIndex??null:null),se=z!==null,ce=se?h?.questions[z]:g;(0,x.useEffect)(()=>()=>{T.current!==null&&window.clearTimeout(T.current),E.current!==null&&window.clearTimeout(E.current)},[]),(0,x.useEffect)(()=>{if(!p||!o.activePoolId){t(`/game/round/3/start`,{replace:!0});return}ee(o.currentSecondsLeft??_)},[p,o.activePoolId,_,t]),(0,x.useEffect)(()=>{o.restoredSecondsLeft!=null&&(ee(o.restoredSecondsLeft),O(`question`),e(Eu()))},[o.restoredSecondsLeft,e]),(0,x.useEffect)(()=>{e(Du(k))},[k,e]),(0,x.useEffect)(()=>{ap(`roundThreeGame`,{side:p,poolId:o.activePoolId,questionIndex:o.currentQuestionIndex,phase:D,reviewIndex:z,packTieAnswer:A,hunterTieAnswer:j,tieWinner:M,tieRevealed:P,tieMessage:ie,tieFinalScale:L})},[p,o.activePoolId,o.currentQuestionIndex,D,z,A,j,M,P,ie,L]),(0,x.useEffect)(()=>{if(se||D!==`question`||k<=0)return;let e=window.setTimeout(()=>ee(e=>Math.max(0,e-1)),1e3);return()=>window.clearTimeout(e)},[D,k,se]);let le=Es(s.hunterBonusIds,`points`),ue=(0,x.useRef)(le);(0,x.useEffect)(()=>{ue.current!==le&&(ue.current=le,D.startsWith(`final-`)&&(T.current!==null&&window.clearTimeout(T.current),E.current!==null&&window.clearTimeout(E.current),N(null),re(!1),I(!1),R(!1),te(``),ne(``),ae(``),O(o.packScore===o.hunterScore?`final-tiebreak`:`final-result`)))},[le,D,o.packScore,o.hunterScore]),(0,x.useEffect)(()=>{D===`ban-choice`&&o.hunterBanUsesLeft===0&&O(`steal`),z!==null&&h&&z>=h.questions.length&&oe(null),!(p!==`hunter`||!h||o.currentQuestionIndex<h.questions.length||D===`turn-transition`||D.startsWith(`final-`))&&(e(ju()),O(o.startingSide===p?`turn-transition`:o.packScore===o.hunterScore?`final-tiebreak`:`final-result`))},[D,p,h,o.currentQuestionIndex,o.hunterBanUsesLeft,o.startingSide,o.packScore,o.hunterScore,z,e]);let de=(t=o.packScore,n=o.hunterScore)=>{e(ju()),o.completedSides.length>=1?O(t===n?`final-tiebreak`:`final-result`):O(`turn-transition`)};if(!p||!h)return null;let B=()=>e(wu(k)),fe=()=>{f.length!==0&&e(Tu())},pe=(t=o.packScore,n=o.hunterScore)=>{if(o.currentQuestionIndex>=h.questions.length-1){de(t,n);return}e(Ou()),O(`question`)},me=()=>{B();let t=o.packScore+ +(p===`pack`),n=o.hunterScore+ +(p===`hunter`);e(Su(p)),pe(t,n)},he=()=>{p===`hunter`&&o.hunterBanUsesLeft>0?O(`ban-choice`):O(`steal`)},ge=t=>{B(),t&&v&&e(Cu(v)),O(`continue`)},_e=()=>{B(),e(ku()),O(`continue`)},ve=()=>pe(),ye=()=>{e(Au()),O(`question`)},be=(e,t,n)=>n===t?50:Math.min(98,Math.max(2,5+(e-t)/(n-t)*90)),xe=!!l[y+1],Se=!b||P&&!xe&&Nb(S,[Pb(A),Pb(j)]).length>1,Ce=(0,K.jsx)(kx,{children:[`pack`,`hunter`].map(e=>(0,K.jsxs)(Ax,{as:`button`,type:`button`,$winner:M===e,"aria-pressed":M===e,onClick:()=>N(e),style:{color:`inherit`,cursor:`pointer`},children:[(0,K.jsxs)(jx,{children:[(0,K.jsx)(ey,{side:e}),` `,mS(e)]}),b&&(0,K.jsx)(`span`,{children:Lb(e===`pack`?A:j)})]},e))}),we=(0,K.jsx)(gx,{type:`button`,$kind:`good`,disabled:!M,onClick:()=>{!Se||!M||D!==`final-tiebreak`||(e(Su(M)),O(`final-result`))},children:`Объявить победителя`}),Te=`Дополнительные вопросы закончились. Выберите победителя нажатием на плитку.`,Ee=()=>{!xe||!P||M||(E.current!==null&&window.clearTimeout(E.current),te(``),ne(``),ae(``),re(!1),R(!1),e(av()))},De=()=>{if(!We||F||P)return;let t=Nb(S,[Pb(A),Pb(j)]),n=t.length===1?t[0]===0?`pack`:`hunter`:null;R(!1),I(!0),T.current=window.setTimeout(()=>{n&&e(Su(n)),N(n),I(!1),re(!0),ae(n?`${mS(n)} ближе к правильному ответу.`:xe?`Ничья`:`Ничья. Дополнительные вопросы в сценарии закончились.`),E.current=window.setTimeout(()=>R(!0),350)},5e3)},Oe=[A,j].filter(e=>e.trim()!==``).map(Pb).filter(Number.isFinite),ke=Oe.length?Math.min(...Oe):0,Ae=Oe.length?Math.max(...Oe):1,je=Number.isFinite(S)?[...Oe,S]:Oe,Me=L?Math.min(...je):ke,Ne=L?Math.max(...je):Ae,Pe=be(S,ke,Ae),Fe=be(S,Me,Ne);(0,x.useEffect)(()=>{if(typeof BroadcastChannel>`u`||!p||!h)return;let e=new BroadcastChannel(Pu),t=p===`pack`?`packScore`:`hunterScore`,n=h.questions.map((e,n)=>{if(n===o.currentQuestionIndex&&D!==`turn-transition`)return`current`;let r=f.findIndex(e=>e.questionIndex===n);if(r<0)return`upcoming`;let i=f[r];return(f[r+1]??o)[t]>i[t]?`correct`:`wrong`}),r={side:p,answeringSide:D===`steal`?v:p,poolId:o.activePoolId,questionIndex:o.currentQuestionIndex,questionCount:h.questions.length,reviewIndex:z,questionStatuses:n,question:ce?.question??``,answer:ce?.answer??``,author:ce?.author,comment:ce?.comment,phase:D,secondsLeft:k,packScore:o.packScore,hunterScore:o.hunterScore,hunterBanUsesLeft:o.hunterBanUsesLeft},i=()=>e.postMessage({type:`STATE`,payload:r});return e.onmessage=e=>{if(e.data.type===`REQUEST_STATE`){i();return}if(e.data.type===`FINISH_SCENARIO`){k===0&&!se&&D!==`turn-transition`&&!D.startsWith(`final-`)&&e.data.poolId===o.activePoolId&&de();return}if(e.data.type===`ADJUST_TIME`){let{delta:t,poolId:n}=e.data;(t===-10||t===10)&&n===o.activePoolId&&D!==`turn-transition`&&!D.startsWith(`final-`)&&ee(e=>Math.max(0,e+t));return}if(e.data.type===`REVIEW`){let{index:t,poolId:r,currentIndex:i}=e.data;if(r!==o.activePoolId||i!==o.currentQuestionIndex||D.startsWith(`final-`))return;t===null||n[t]===`current`?oe(null):(n[t]===`correct`||n[t]===`wrong`)&&oe(t);return}if(!(e.data.type!==`COMMAND`||se))switch(e.data.command){case`CORRECT`:D===`question`&&me();break;case`WRONG`:D===`question`&&he();break;case`PAUSE`:D===`question`&&O(`manual-pause`);break;case`CONTINUE`:D===`manual-pause`?O(`question`):D===`continue`?ve():D===`turn-transition`&&ye();break;case`PREVIOUS`:f.length>0&&D!==`turn-transition`&&fe();break;case`ALLOW_STEAL`:D===`ban-choice`&&O(`steal`);break;case`FORBID_STEAL`:D===`ban-choice`&&_e();break;case`STEAL_CORRECT`:D===`steal`&&ge(!0);break;case`STEAL_WRONG`:D===`steal`&&ge(!1);break}},i(),()=>e.close()},[p,h,o.activePoolId,o.currentQuestionIndex,o.packScore,o.hunterScore,o.hunterBanUsesLeft,g,D,k,f,z]);let Ie=d.players.slice(0,d.isFourthActive?4:3),Le=[...new Set([...r.themes.map(e=>e.author),...i.blocks.flatMap(e=>e.questions.map(e=>e.author??``)),...a.pools.flatMap(e=>e.questions.map(e=>e.author??``)),...l.map(e=>e.author)].map(e=>e.trim()).filter(Boolean).flatMap(e=>e===`Артем Терехин и Саша Романова`?[`Артем Терехин`,`Саша Романова`]:[e]))].sort((e,t)=>e.localeCompare(t,`ru`)),Re=Math.floor(k/60),ze=k%60,Be=`${Re}:${String(ze).padStart(2,`0`)}`,Ve=_>0?Math.min(1,k/_):0,He=D===`steal`||D===`ban-choice`||D===`continue`,Ue=D!==`final-tiebreak`&&D!==`final-result`,We=[A,j].every(e=>Number.isFinite(Pb(e)))&&Number.isFinite(S),Ge=o.packScore>o.hunterScore?`Стая`:`Охотник`;return se?(0,K.jsx)(ix,{children:(0,K.jsxs)(ax,{children:[(0,K.jsxs)(ux,{children:[(0,K.jsxs)(`span`,{children:[(0,K.jsx)(ey,{side:`pack`}),` `,o.packScore]}),(0,K.jsxs)(`span`,{children:[(0,K.jsx)(ey,{side:`hunter`}),` `,o.hunterScore]})]}),(0,K.jsx)(sx,{$progress:Ve,children:(0,K.jsx)(`span`,{children:Be})}),(0,K.jsxs)(dx,{children:[(0,K.jsxs)(fx,{children:[`Просмотр · Вопрос `,z+1]}),(0,K.jsx)(mx,{children:ce?.question}),(0,K.jsx)(gx,{type:`button`,$kind:`neutral`,onClick:()=>oe(null),children:`Вернуться к игре`})]})]})}):(0,K.jsx)(ix,{children:(0,K.jsxs)(ax,{children:[D!==`final-result`&&(0,K.jsxs)(ux,{children:[(0,K.jsxs)(`span`,{children:[(0,K.jsx)(ey,{side:`pack`}),` `,o.packScore]}),(0,K.jsxs)(`span`,{children:[(0,K.jsx)(ey,{side:`hunter`}),` `,o.hunterScore]})]}),Ue&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(sx,{$progress:Ve,children:(0,K.jsx)(`span`,{children:Be})}),D===`question`&&(0,K.jsx)(Tx,{type:`button`,onClick:()=>O(`manual-pause`),children:`Пауза`})]}),He&&(0,K.jsx)(cx,{children:(0,K.jsx)(lx,{children:`ПАУЗА`})}),D===`manual-pause`&&(0,K.jsx)(dx,{children:(0,K.jsxs)(Sx,{children:[(0,K.jsx)(Cx,{children:`Пауза`}),(0,K.jsx)(gx,{type:`button`,$kind:`neutral`,onClick:()=>O(`question`),children:`Продолжить`})]})}),D===`question`&&g&&(0,K.jsxs)(dx,{children:[(0,K.jsxs)(fx,{children:[`Сейчас играет: `,mS(p),` · Сценарий `,o.activePoolId,` · Вопрос `,o.currentQuestionIndex+1]}),(0,K.jsx)(mx,{children:g.question}),(0,K.jsxs)(hx,{children:[(0,K.jsx)(gx,{type:`button`,$kind:`bad`,onClick:he,children:`Неверно`}),(0,K.jsx)(gx,{type:`button`,$kind:`good`,onClick:me,children:`Верно`})]})]}),D===`ban-choice`&&(0,K.jsx)(dx,{children:(0,K.jsxs)(vx,{children:[(0,K.jsx)(yx,{children:`Может ли Стая украсть вопрос?`}),(0,K.jsxs)(bx,{children:[(0,K.jsx)(gx,{type:`button`,$kind:`neutral`,onClick:()=>O(`steal`),children:`Может`}),(0,K.jsx)(gx,{type:`button`,$kind:`bad`,onClick:_e,children:`Запрет`})]}),(0,K.jsxs)(xx,{children:[`У Охотника осталось запретов: `,o.hunterBanUsesLeft]})]})}),D===`steal`&&g&&v&&(0,K.jsxs)(dx,{children:[(0,K.jsx)(px,{children:(0,K.jsxs)(_x,{children:[`Вопрос передаётся: `,mS(v)]})}),(0,K.jsx)(mx,{children:g.question}),(0,K.jsxs)(hx,{children:[(0,K.jsx)(gx,{type:`button`,$kind:`bad`,onClick:()=>ge(!1),children:`Неверно`}),(0,K.jsx)(gx,{type:`button`,$kind:`good`,onClick:()=>ge(!0),children:`Верно`})]})]}),D===`continue`&&(0,K.jsx)(dx,{children:(0,K.jsxs)(Sx,{children:[(0,K.jsx)(wx,{children:`Продолжить сценарий?`}),(0,K.jsx)(gx,{type:`button`,$kind:`neutral`,onClick:ve,children:`Продолжить`})]})}),D===`turn-transition`&&(0,K.jsx)(dx,{children:(0,K.jsxs)(Sx,{children:[(0,K.jsx)(Cx,{children:`Сценарий завершён`}),(0,K.jsxs)(wx,{children:[`Ход переходит к `,mS(hS(p))]}),(0,K.jsx)(gx,{type:`button`,$kind:`neutral`,onClick:ye,children:`Продолжить`})]})}),D===`final-tiebreak`&&(0,K.jsxs)(Ex,{children:[(0,K.jsx)(Dx,{children:`Ничья · дополнительный вопрос`}),b?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Ox,{children:b.question}),Se?Ce:(0,K.jsxs)(kx,{children:[(0,K.jsxs)(Ax,{$winner:P&&M===`pack`,children:[(0,K.jsxs)(jx,{children:[(0,K.jsx)(ey,{side:`pack`}),` Стая`]}),(0,K.jsx)(Mx,{type:`text`,inputMode:`decimal`,placeholder:`Ответ Стаи`,value:A,onBlur:()=>te(Lb),disabled:P||F,onChange:e=>te(gS(e.target.value))})]}),(0,K.jsxs)(Ax,{$winner:P&&M===`hunter`,children:[(0,K.jsxs)(jx,{children:[(0,K.jsx)(ey,{side:`hunter`}),` Охотник`]}),(0,K.jsx)(Mx,{type:`text`,inputMode:`decimal`,placeholder:`Ответ Охотника`,value:j,onBlur:()=>ne(Lb),disabled:P||F,onChange:e=>ne(gS(e.target.value))})]})]}),(0,K.jsxs)(Ix,{children:[(0,K.jsx)(Lx,{}),Number.isFinite(Pb(A))&&(0,K.jsxs)(Rx,{$position:be(Pb(A),Me,Ne),children:[(0,K.jsx)(zx,{}),(0,K.jsxs)(Vx,{$characters:Lb(A).length,$winner:P&&M===`pack`,children:[(0,K.jsx)(`span`,{children:`Стая`}),(0,K.jsx)(`strong`,{children:Lb(A)})]})]}),Number.isFinite(Pb(j))&&(0,K.jsxs)(Rx,{$position:be(Pb(j),Me,Ne),children:[(0,K.jsx)(zx,{}),(0,K.jsxs)(Vx,{$characters:Lb(j).length,$winner:P&&M===`hunter`,children:[(0,K.jsx)(`span`,{children:`Охотник`}),(0,K.jsx)(`strong`,{children:Lb(j)})]})]}),F&&(0,K.jsx)(Hx,{$position:Pe,children:(0,K.jsx)(zx,{$correct:!0})}),P&&Number.isFinite(S)&&(0,K.jsxs)(Rx,{$correct:!0,$position:Fe,children:[(0,K.jsx)(Bx,{$correct:!0,children:(0,K.jsx)(`strong`,{children:Ib(S)})}),(0,K.jsx)(zx,{$correct:!0})]})]}),!Number.isFinite(S)&&(0,K.jsx)(Nx,{children:`В сценарии для этого вопроса нужен числовой ответ.`}),Se?(0,K.jsx)(Nx,{children:Te}):ie===`Ничья`?(0,K.jsx)(Dx,{children:`Ничья`}):ie&&(0,K.jsx)(Nx,{children:ie}),Se?we:P?M?(0,K.jsx)(gx,{type:`button`,$kind:`good`,onClick:()=>O(`final-result`),children:`Объявить победителя`}):(0,K.jsx)(gx,{type:`button`,$kind:`neutral`,disabled:!xe,onClick:Ee,children:`Следующий вопрос`}):(0,K.jsx)(gx,{type:`button`,$kind:`neutral`,disabled:!We||F,onClick:De,children:F?`Определяем ответ…`:`Показать ответ`})]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Ox,{children:Te}),Ce,we]})]}),D===`final-result`&&(0,K.jsxs)(Xx,{children:[(0,K.jsx)(pS,{result:{scenario:d.scenarioNumber??``,availableBonuses:n,players:Ie.map(e=>e.fullName.trim()),hostName:d.host??``,hunterName:s.hunterIndex===null?``:Ie[s.hunterIndex]?.fullName.trim()??``,firstRoundScores:c.slice(0,Ie.length),hunterBonusIds:s.hunterBonusIds,packScore:o.packScore,hunterScore:o.hunterScore,packStolenQuestions:o.packStolenQuestions,hunterStolenQuestions:o.hunterStolenQuestions,usedExtraQuestions:y+ +!!P},children:(0,K.jsxs)(Ux,{children:[(0,K.jsxs)(Wx,{children:[(0,K.jsx)(Gx,{$muted:o.packScore<o.hunterScore,children:o.packScore}),`:`,(0,K.jsx)(Gx,{$muted:o.hunterScore<o.packScore,children:o.hunterScore})]}),(0,K.jsxs)(Kx,{children:[(0,K.jsx)(ey,{side:Ge===`Стая`?`pack`:`hunter`}),` `,Ge===`Стая`?`Победила Стая`:`Победил Охотник`]}),(0,K.jsx)(qx,{children:`Игра завершена`})]})}),(0,K.jsxs)(Qx,{children:[(0,K.jsxs)($x,{children:[(0,K.jsxs)(eS,{children:[`КиноОхота`,d.scenarioNumber?` №${d.scenarioNumber}`:``]}),d.host&&(0,K.jsx)(tS,{children:(0,K.jsxs)(nS,{children:[d.host,` — ведущий`]})}),(0,K.jsx)(tS,{children:Ie.map((e,t)=>{let n=e.fullName.trim(),r=s.hunterIndex===t;return n?(0,K.jsxs)(nS,{children:[n,` — `,r?`Охотник`:`игрок Стаи`,` `,(0,K.jsx)(ey,{side:r?`hunter`:`pack`}),(Ge===`Охотник`?r:!r)?` 🏆`:``]},`${n}-${t}`):null})}),Le.length>0&&(0,K.jsx)(tS,{children:Le.map(e=>(0,K.jsxs)(nS,{children:[e,` — автор сценария`]},e))})]}),(0,K.jsx)(rS,{children:`КиноОхота вернётся`})]})]})]})})},vS=G.div``,yS=G.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  margin-bottom: 20px;
`,bS=G.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,xS=G.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,SS=G.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 10px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
`,CS=G.span`
  color: ${({theme:e})=>e.colors.mutedText};
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
`,wS=G.span`
  font-weight: 800;
  white-space: nowrap;
`,TS=G.input`
  width: 68px;
  min-height: 34px;
  padding: 0 9px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 9px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  font-weight: 800;
  text-align: center;
`,ES=G.button`
  width: 34px;
  height: 34px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 9px;
  background: transparent;
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
  font-size: 16px;
`,DS=G.h2`
  margin: 0;
  font-size: 28px;
`,OS=G.button`
  min-width: 140px;
  padding: 10px 14px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: ${({theme:e})=>e.colors.surface};
  color: ${({theme:e})=>e.colors.text};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
`,kS=G.div`
  display: grid;
  gap: 16px;
`,AS=G.div`
  padding: 18px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 20px;
  background:
    linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01)),
    ${({theme:e})=>e.colors.surface};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.22);
`,jS=G.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
`,MS=G.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,NS=G.div`
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
`,PS=G.h3`
  margin: 0;
  font-size: 18px;
`,FS=G.span`
  color: ${({$invalid:e,theme:t})=>e?`#d98282`:t.colors.mutedText};
  font-size: 13px;
  font-weight: 650;
`,IS=G.span`
  color: #c77474;
  font-size: 13px;
  font-weight: 600;
`,LS=G.div`
  width: min(520px, 70vw);
  height: 28px;
  overflow: hidden;
  border-radius: 999px;
  display: flex;
  background: rgba(255,255,255,0.06);
  border: 1px solid ${({theme:e})=>e.colors.border};
`,RS=G.div`
  width: ${({$width:e})=>`${e}%`};
  min-width: ${({$width:e})=>e>0?`34px`:`0`};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 800;
  color: #fff;
  overflow: hidden;
  transition: width 0.2s ease, min-width 0.2s ease;
  background: ${({$type:e})=>e===`easy`?`#22c55e`:e===`medium`?`#eab308`:`#ef4444`};
`,zS=G.button`
  min-width: 110px;
  padding: 10px 12px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
`,BS=G.div`
  margin-top: 18px;
  display: grid;
  gap: 12px;
`,VS=G.div`
  position: relative;
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr);
  gap: 12px;
  align-items: start;
  padding: 14px 54px 14px 14px;
  border-radius: 16px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.04);
`,HS=G.div`
  min-width: 0;
  display: grid;
  gap: 12px;
`,US=G.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  font-size: 14px;
  input {
    appearance: none;
    width: 34px;
    height: 20px;
    border: 1px solid currentColor;
    border-radius: 12px;
    color: ${({theme:e})=>e.colors.mutedText};
    cursor: pointer;
  }
  input::before {
    content: '';
    display: block;
    width: 12px;
    height: 12px;
    margin: 3px;
    border-radius: 50%;
    background: currentColor;
  }
  input:checked { background: #285bcc; color: white; }
  input:checked::before { transform: translateX(14px); }
  input:disabled { opacity: 0.45; cursor: default; }
`,WS=G.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
`,GS=G.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  font-size: 14px;
  font-weight: 700;
  color: ${({theme:e})=>e.colors.mutedText};

  > span { white-space: nowrap; }
`,KS=G.div`
  position: relative;
  width: 212px;
  flex: 0 0 212px;
`,qS=G.button`
  width: 212px;
  height: 40px;
  padding: 0 46px 0 14px;
  border: 1px solid ${({theme:e,$color:t})=>t??e.colors.border};
  border-radius: 12px;
  background: ${({$color:e})=>e?`${e}18`:`rgba(255,255,255,0.04)`};
  color: ${({theme:e,$color:t})=>t??e.colors.text};
  font: inherit;
  font-weight: ${({$color:e})=>e?700:500};
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  box-sizing: border-box;
`,JS=G.span`
  position: absolute;
  top: 50%;
  right: 16px;
  width: 8px;
  height: 8px;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: translateY(${({$open:e})=>e?`-30%`:`-70%`}) rotate(${({$open:e})=>e?`225deg`:`45deg`});
  pointer-events: none;
  opacity: 0.72;
`,YS=G.div`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  z-index: 30;
  width: max-content;
  min-width: 280px;
  max-height: none;
  overflow: visible;
  padding: 6px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 14px;
  background: ${({theme:e})=>e.colors.surface};
  box-shadow: 0 16px 36px rgba(0,0,0,0.28);
  display: grid;
  gap: 4px;
`,XS=G.button`
  width: 100%;
  min-height: 38px;
  padding: 0 10px;
  border: 0;
  border-radius: 9px;
  background: ${({$color:e,$active:t})=>t&&e?`${e}18`:`transparent`};
  color: ${({theme:e,$color:t,$active:n})=>n&&t?t:e.colors.text};
  font: inherit;
  font-size: 14px;
  font-weight: ${({$active:e})=>e?700:500};
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 9px;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    flex: 0 0 8px;
    border-radius: 50%;
    background: ${({$color:e})=>e??`transparent`};
  }

  &:hover {
    background: ${({$color:e})=>e?`${e}12`:`rgba(255,255,255,0.05)`};
    color: ${({theme:e,$color:t})=>t??e.colors.text};
  }
`,ZS=G.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,QS=G.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 3fr);
  gap: 12px;
`,$S=G.button`
  display: inline-grid;
  grid-template-columns: repeat(2, 4px);
  grid-template-rows: repeat(3, 4px);
  gap: 4px;
  align-content: center;
  justify-content: center;
  width: 36px;
  height: 42px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  cursor: grab;
  padding: 0;

  span {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: currentColor;
    opacity: 0.85;
  }
`,eC=G.input`
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
`,tC=G.button`
  min-width: 104px;
  min-height: 36px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid ${({$type:e,$active:t,theme:n})=>t?e===`easy`?`#22c55e`:e===`medium`?`#eab308`:`#ef4444`:n.colors.border};
  background: ${({$type:e,$active:t})=>t?e===`easy`?`rgba(34,197,94,0.18)`:e===`medium`?`rgba(234,179,8,0.18)`:`rgba(239,68,68,0.18)`:`rgba(255,255,255,0.04)`};
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
`,nC=G.div`
  position: absolute;
  top: 14px;
  right: 14px;
`,rC=G.button`
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
`,iC=G.div`
  position: absolute;
  top: 40px;
  right: 0;
  min-width: 170px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: ${({theme:e})=>e.colors.surface};
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.22);
  overflow: hidden;
  z-index: 20;
`,aC=G.button`
  width: 100%;
  text-align: left;
  padding: 10px 12px;
  border: none;
  background: transparent;
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;

  &:hover { background: rgba(255,255,255,0.05); }
`,oC=[{value:`easy`,label:`легкий`},{value:`medium`,label:`средний`},{value:`hard`,label:`сложный`}],sC=()=>(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{})]}),cC=e=>{let t=Number.isFinite(e)&&e>0?Math.floor(e):0,n=Math.floor(t/60),r=t%60;return`${n}:${String(r).padStart(2,`0`)}`},lC=(e,t)=>{let n=e.trim();if(/^\d+$/.test(n)){let e=Number(n);return e>0?e*60:t}let r=n.match(/^(\d+):([0-5]?\d)$/);if(!r)return t;let i=Number(r[1])*60+Number(r[2]);return i>0?i:t},uC=e=>e.questions.reduce((e,t)=>(t.difficulty===`easy`&&(e.easy+=1),t.difficulty===`medium`&&(e.medium+=1),t.difficulty===`hard`&&(e.hard+=1),e),{easy:0,medium:0,hard:0}),dC=(e,t)=>t===0?0:e/t*100,fC=e=>{let t=e%100,n=e%10;return t>=11&&t<=14?`вопросов`:n===1?`вопрос`:n>=2&&n<=4?`вопроса`:`вопросов`},pC=(e,t)=>{let n=t-e;if(n===0)return null;let r=Math.abs(n);return n>0?`Не хватает ${r} ${fC(r)}`:`${r} лишний${r===1?``:`х`} ${fC(r)}`},mC=({pool:e,question:t,index:n,pools:r,selectedBonusIds:i,expectedCount:a})=>{let o=Ro(),[s,c]=(0,x.useState)(!1),[l,u]=(0,x.useState)(!1),{attributes:d,listeners:f,setNodeRef:p,transform:m,transition:h,isDragging:g}=Fy({id:t.id}),_={transform:uh.Transform.toString(m),transition:h,opacity:g?.75:1},v=r.filter(t=>t.id!==e.id),y=t.author??``,b=y?md[y]:void 0,S=n=>{o(bf({poolId:e.id,questionId:t.id,field:`author`,value:n})),u(!1)};return(0,K.jsxs)(VS,{ref:p,style:_,children:[(0,K.jsx)($S,{type:`button`,...d,...f,"aria-label":`Перетащить вопрос`,children:(0,K.jsx)(sC,{})}),(0,K.jsxs)(HS,{children:[(0,K.jsxs)(WS,{children:[(0,K.jsxs)(GS,{children:[(0,K.jsx)(`span`,{children:`Автор`}),(0,K.jsxs)(KS,{onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||u(!1)},children:[(0,K.jsx)(qS,{type:`button`,$color:b,onClick:()=>u(e=>!e),"aria-haspopup":`listbox`,"aria-expanded":l,children:y||`Выберите автора`}),(0,K.jsx)(JS,{$open:l}),l&&(0,K.jsxs)(YS,{role:`listbox`,children:[(0,K.jsx)(XS,{type:`button`,$active:!y,onClick:()=>S(``),children:`Выберите автора`}),fd.map(e=>(0,K.jsx)(XS,{type:`button`,role:`option`,"aria-selected":y===e,$color:md[e],$active:y===e,onClick:()=>S(e),children:e},e))]})]})]}),i&&(0,K.jsxs)(US,{children:[(0,K.jsx)(`input`,{type:`checkbox`,role:`switch`,"aria-label":`Включить бонусный вопрос ${n+1} в игру`,checked:i.has(t.id),disabled:!i.has(t.id)&&i.size>=a,onChange:()=>o(hf({id:t.id,limit:a}))}),`В игру`]}),(0,K.jsx)(ZS,{children:oC.map(n=>(0,K.jsx)(tC,{type:`button`,$type:n.value,$active:t.difficulty===n.value,"aria-pressed":t.difficulty===n.value,onClick:()=>o(xf({poolId:e.id,questionId:t.id,difficulty:n.value})),children:n.label},n.value))})]}),(0,K.jsxs)(QS,{children:[(0,K.jsx)(eC,{placeholder:`Вопрос ${n+1} *`,value:t.question,onChange:n=>o(bf({poolId:e.id,questionId:t.id,field:`question`,value:n.target.value}))}),(0,K.jsx)(eC,{placeholder:`Ответ *`,value:t.answer,onChange:n=>o(bf({poolId:e.id,questionId:t.id,field:`answer`,value:n.target.value}))})]}),(0,K.jsx)(eC,{"aria-label":`Комментарий к вопросу ${n+1}`,placeholder:`Комментарий`,value:t.comment??``,onChange:n=>o(bf({poolId:e.id,questionId:t.id,field:`comment`,value:n.target.value}))})]}),(0,K.jsxs)(nC,{children:[(0,K.jsx)(rC,{type:`button`,onClick:()=>c(e=>!e),children:`⋯`}),s&&(0,K.jsx)(iC,{children:v.map(n=>(0,K.jsxs)(aC,{type:`button`,onClick:()=>{o(Cf({fromPoolId:e.id,toPoolId:n.id,questionId:t.id})),c(!1)},children:[`Перенести в `,n.title]},n.id))})]})]})},hC=({pool:e,pools:t})=>{let n=Ro(),[r,i]=(0,x.useState)(!1),a=Eh(Th(Eg,{activationConstraint:{distance:6}})),o=(0,x.useMemo)(()=>uC(e),[e]),s=e.questions.length,c=e.id===`hunter-extra`?af(e):void 0,l=of(c??e.questions),u=q(e=>Ds(e.bonusSelection.selected)),d=e.id===`hunter-extra`?u:15,f=c&&new Set(c.map(e=>e.id)),p=pC(f?.size??s,d)??(c&&l<d?`Заполнено ${l} из ${d}`:null),m=(0,x.useMemo)(()=>e.questions.map(e=>e.id),[e.questions]);return(0,K.jsxs)(AS,{children:[(0,K.jsxs)(jS,{children:[(0,K.jsxs)(MS,{children:[(0,K.jsxs)(NS,{children:[(0,K.jsx)(PS,{children:e.id===`hunter-extra`?`Бонусные вопросы для Охотника`:e.title}),(0,K.jsx)(FS,{$invalid:!!p,children:f?`Выбрано ${f.size} из ${d}`:`${l} из ${d} ${fC(d)}`}),p&&(0,K.jsx)(IS,{children:p})]}),(0,K.jsxs)(LS,{children:[(0,K.jsx)(RS,{$type:`easy`,$width:dC(o.easy,s),children:o.easy}),(0,K.jsx)(RS,{$type:`medium`,$width:dC(o.medium,s),children:o.medium}),(0,K.jsx)(RS,{$type:`hard`,$width:dC(o.hard,s),children:o.hard})]})]}),(0,K.jsx)(zS,{type:`button`,onClick:()=>i(e=>!e),children:r?`Свернуть`:`Развернуть`})]}),r&&(0,K.jsxs)(BS,{children:[(0,K.jsx)(C_,{sensors:a,collisionDetection:Nh,onDragEnd:t=>{let{active:r,over:i}=t;if(!i)return;let a=String(r.id),o=String(i.id);a!==o&&n(Sf({poolId:e.id,activeQuestionId:a,overQuestionId:o}))},children:(0,K.jsx)(Dy,{items:m,strategy:Cy,children:e.questions.map((n,r)=>(0,K.jsx)(mC,{pool:e,question:n,index:r,pools:t,expectedCount:d,selectedBonusIds:f},n.id))})}),(0,K.jsx)(OS,{type:`button`,onClick:()=>n(Tf({poolId:e.id})),children:`Очистить пул`})]})]})},gC=()=>{let e=Ro(),t=q(e=>e.roundThree),n=t.pools,r=t.packTimeSeconds??240,i=t.hunterTimeSeconds??210,[a,o]=(0,x.useState)(!1),[s,c]=(0,x.useState)(!1),[l,u]=(0,x.useState)(cC(r)),[d,f]=(0,x.useState)(cC(i));return(0,K.jsxs)(vS,{children:[(0,K.jsxs)(yS,{children:[(0,K.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:14},children:[(0,K.jsx)(tm,{}),(0,K.jsx)(DS,{children:`Раунд 3`})]}),(0,K.jsxs)(bS,{children:[(0,K.jsxs)(xS,{children:[(0,K.jsxs)(SS,{children:[(0,K.jsx)(CS,{children:`Время для стаи`}),a?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(TS,{value:l,onChange:e=>u(e.target.value),placeholder:`4:00`}),(0,K.jsx)(ES,{type:`button`,onClick:()=>{let t=lC(l,240);e(vf(t)),u(cC(t)),o(!1)},children:`✅`})]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(wS,{children:cC(r)}),(0,K.jsx)(ES,{type:`button`,onClick:()=>{u(cC(r)),o(!0)},children:`✏️`})]})]}),(0,K.jsxs)(SS,{children:[(0,K.jsx)(CS,{children:`Время для Охотника`}),s?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(TS,{value:d,onChange:e=>f(e.target.value),placeholder:`3:30`}),(0,K.jsx)(ES,{type:`button`,onClick:()=>{let t=lC(d,210);e(yf(t)),f(cC(t)),c(!1)},children:`✅`})]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(wS,{children:cC(i)}),(0,K.jsx)(ES,{type:`button`,onClick:()=>{f(cC(i)),c(!0)},children:`✏️`})]})]})]}),(0,K.jsx)(OS,{type:`button`,onClick:()=>e(_f()),children:`Очистить всё`})]})]}),(0,K.jsx)(kS,{children:n.map(e=>(0,K.jsx)(hC,{pool:e,pools:n},e.id))})]})},_C=G.main`
  min-height: 100vh;
  padding: 24px 24px 115px;
  background: ${({theme:e})=>e.colors.background};
  color: ${({theme:e})=>e.colors.text};
`,vC=G.section`
  display: grid;
  gap: 18px;
  padding: 24px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 20px;
  background: ${({theme:e})=>e.colors.surface};
`,yC=G.div`opacity: .72; font-size: 14px;`,bC=G.div`${dv}`,xC=G.em`
  display: block;
  margin-top: 6px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-style: italic;
`,SC=G.div`
  padding: 18px;
  border-radius: 14px;
  background: ${({theme:e})=>e.colors.background};
  ${pv}
`,CC=G.div`display:flex;justify-content:space-between;font-size:18px;font-weight:700;`,wC=G.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 12px;
`,TC=G.button`
  justify-self: start;
  &:first-child { justify-self: end; }
  padding: 7px 10px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 9px;
  color: ${({theme:e})=>e.colors.text};
  background: transparent;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  &:disabled { opacity: .45; cursor: default; }
`,EC=G.div`font-size:36px;font-weight:800;font-variant-numeric:tabular-nums;`,DC=G.div`display:grid;place-items:center;min-height:70vh;text-align:center;opacity:.7;`,OC=G.div`font-size:22px;font-weight:800;`,kC=G.div`display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;`,AC=G.button`
  grid-column: ${({$wide:e})=>e?`1 / -1`:`auto`};
  min-width: 180px;
  min-height: 54px;
  padding: 0 22px;
  border-radius: 14px;
  border: 1px solid ${({$kind:e,theme:t})=>e===`good`?`#22c55e`:e===`bad`?`#ef4444`:e===`secondary`?`#7dd3fc`:t.colors.border};
  background: ${({$kind:e})=>e===`good`?`rgba(34,197,94,.14)`:e===`bad`?`rgba(239,68,68,.12)`:e===`secondary`?`rgba(125,211,252,.10)`:`rgba(255,255,255,.05)`};
  color: ${({theme:e})=>e.colors.text};
  font-size: 17px;
  font-weight: 900;
  cursor: pointer;
  &:disabled { cursor: not-allowed; opacity: .45; }
`,jC=G.nav`
  position: fixed;
  bottom: 0;
  inset-inline: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px;
  padding: 8px 8px max(22px, env(safe-area-inset-bottom));
  background: ${({theme:e})=>e.colors.surface};
  border-top: 1px solid ${({theme:e})=>e.colors.border};
`,MC={current:`#b3d9ff`,correct:`#b3dfbd`,wrong:`#f3b7b7`,upcoming:`#343943`},NC={current:`текущий`,correct:`верно`,wrong:`неверно`,upcoming:`впереди`},PC=G.button`
  width: 25px;
  height: 25px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: ${({$status:e})=>MC[e]};
  color: ${({$status:e})=>e===`upcoming`?`#a3a8b3`:`#172333`};
  font-weight: 700;
  cursor: pointer;
  &:disabled { cursor: default; }
  &[aria-pressed="true"], &:focus-visible { outline: 2px solid ${({theme:e})=>e.colors.text}; outline-offset: 1px; }
`,FC=G(AC)`
  grid-column: 1 / -1;
  justify-self: center;
  display: grid;
  place-items: center;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`,IC=e=>e===`pack`?`Стая`:e===`hunter`?`Охотник`:`—`,LC=()=>{let[e,t]=(0,x.useState)(null),[n,r]=(0,x.useState)(null);if((0,x.useEffect)(()=>{let e=new BroadcastChannel(Pu);return r(e),e.onmessage=e=>{e.data.type===`STATE`&&t(e.data.payload)},e.postMessage({type:`REQUEST_STATE`}),()=>{e.close(),r(null)}},[]),!e)return(0,K.jsx)(_C,{children:(0,K.jsxs)(DC,{children:[`Окно ведущего готово.`,(0,K.jsx)(`br`,{}),`Ожидаю начало третьего раунда…`]})});let i=e=>n?.postMessage({type:`COMMAND`,command:e}),a=t=>n?.postMessage({type:`REVIEW`,index:t,poolId:e.poolId,currentIndex:e.questionIndex}),o=e.reviewIndex!=null,s=e.phase===`turn-transition`||e.phase.startsWith(`final-`),c=t=>n?.postMessage({type:`ADJUST_TIME`,delta:t,poolId:e.poolId}),l=Math.floor(e.secondsLeft/60),u=e.secondsLeft%60;return(0,K.jsxs)(_C,{children:[(0,K.jsxs)(vC,{children:[(0,K.jsxs)(CC,{children:[(0,K.jsxs)(`span`,{children:[(0,K.jsx)(ey,{side:`pack`}),` `,e.packScore]}),(0,K.jsxs)(`span`,{children:[(0,K.jsx)(ey,{side:`hunter`}),` `,e.hunterScore]})]}),(0,K.jsxs)(wC,{children:[(0,K.jsx)(TC,{type:`button`,disabled:s||e.secondsLeft===0,onClick:()=>c(-10),children:`−10 секунд`}),(0,K.jsxs)(EC,{children:[l,`:`,String(u).padStart(2,`0`)]}),(0,K.jsx)(TC,{type:`button`,disabled:s,onClick:()=>c(10),children:`+10 секунд`})]}),e.secondsLeft===0&&!s&&!o&&(0,K.jsx)(AC,{type:`button`,$kind:`bad`,style:{justifySelf:`center`,minHeight:36,borderColor:`#a46468`,background:`rgba(163,82,88,.17)`},onClick:()=>n?.postMessage({type:`FINISH_SCENARIO`,poolId:e.poolId}),children:`Завершить сценарий`}),(0,K.jsx)(OC,{children:o?`Просмотр · Таймер на паузе`:`Сейчас отвечает: ${IC(e.answeringSide)}`}),(0,K.jsxs)(yC,{children:[IC(e.side),` · Сценарий `,e.poolId??`—`,` · Вопрос `,(e.reviewIndex??e.questionIndex)+1,`/`,e.questionCount]}),(0,K.jsx)(bC,{children:e.question||`Вопрос пока не выбран`}),(0,K.jsxs)(`div`,{children:[(0,K.jsx)(yC,{children:`Правильный ответ`}),(0,K.jsx)(SC,{children:e.answer||`—`}),e.comment?.trim()&&(0,K.jsx)(xC,{children:e.comment})]}),e.author?.trim()&&(0,K.jsxs)(yC,{children:[`Автор: `,e.author]}),o?(0,K.jsx)(AC,{type:`button`,onClick:()=>a(null),children:`Вернуться к игре`}):e.phase===`steal`?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(bC,{children:[`Вопрос передаётся: `,IC(e.answeringSide)]}),(0,K.jsxs)(kC,{children:[(0,K.jsx)(AC,{$kind:`bad`,type:`button`,onClick:()=>i(`STEAL_WRONG`),children:`Неверно`}),(0,K.jsx)(AC,{$kind:`good`,type:`button`,onClick:()=>i(`STEAL_CORRECT`),children:`Верно`})]})]}):e.phase===`ban-choice`?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(bC,{children:`Может ли Стая украсть вопрос?`}),(0,K.jsxs)(yC,{children:[`У Охотника осталось запретов: `,e.hunterBanUsesLeft]}),(0,K.jsxs)(kC,{children:[(0,K.jsx)(AC,{type:`button`,onClick:()=>i(`ALLOW_STEAL`),children:`Может`}),(0,K.jsx)(AC,{$kind:`bad`,type:`button`,onClick:()=>i(`FORBID_STEAL`),children:`Запрет`})]})]}):(0,K.jsxs)(kC,{children:[(0,K.jsx)(AC,{$kind:`bad`,type:`button`,disabled:e.phase!==`question`,onClick:()=>i(`WRONG`),children:`Неверно`}),(0,K.jsx)(AC,{$kind:`good`,type:`button`,disabled:e.phase!==`question`,onClick:()=>i(`CORRECT`),children:`Верно`}),(0,K.jsx)(AC,{type:`button`,disabled:e.phase!==`question`,onClick:()=>i(`PAUSE`),children:`Пауза`}),(0,K.jsx)(AC,{type:`button`,disabled:![`manual-pause`,`continue`,`turn-transition`].includes(e.phase),onClick:()=>i(`CONTINUE`),children:`Продолжить`}),(0,K.jsx)(FC,{"aria-label":`Предыдущий вопрос`,title:`Предыдущий вопрос`,$kind:`secondary`,type:`button`,disabled:e.questionIndex===0||e.phase===`turn-transition`,onClick:()=>i(`PREVIOUS`),children:(0,K.jsx)(`svg`,{width:`22`,height:`22`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,K.jsx)(`path`,{d:`M9 5 4 10l5 5M4 10h10a6 6 0 0 1 0 12`,transform:`translate(0 -1)`})})})]})]}),!e.phase.startsWith(`final-`)&&(0,K.jsx)(jC,{"aria-label":`Вопросы третьего раунда`,children:e.questionStatuses?.map((t,n)=>(0,K.jsx)(PC,{type:`button`,$status:t,disabled:t===`upcoming`||t===`current`&&!o,"aria-current":t===`current`?`step`:void 0,"aria-pressed":e.reviewIndex===n,"aria-label":`Вопрос ${n+1}, ${NC[t]}`,onClick:()=>a(n),children:n+1},n))})]})},RC=()=>{let e=Ro(),t=Tt(),n=q(e=>e.gameRoundThree.startingSide),r=q(e=>e.gameRoundTwo.hunterBonusIds),[i,a]=(0,x.useState)(null),[o,s]=(0,x.useState)(!1);(0,x.useEffect)(()=>{n||t(`/game/round/3/start`,{replace:!0})},[n,t]);let c=n=>{e(bu({poolId:n,hunterBanUses:Es(r,`ban`),hunterStartingScore:Es(r,`points`)})),t(`/game/round/3/play`)};return(0,K.jsx)(Zb,{children:(0,K.jsxs)(Qb,{children:[(0,K.jsx)($b,{children:`Выберите сценарий`}),(0,K.jsxs)(ex,{children:[(0,K.jsx)(tx,{type:`button`,$flash:i===`A`,onClick:()=>c(`A`),children:`Сценарий A`}),(0,K.jsx)(tx,{type:`button`,$flash:i===`B`,onClick:()=>c(`B`),children:`Сценарий B`})]}),(0,K.jsx)(rx,{type:`button`,$running:o,onClick:()=>{if(o)return;s(!0);let e=0,t=window.setInterval(()=>{if(e+=1,a(e=>e===`A`?`B`:`A`),e>=12){window.clearInterval(t);let e=Math.random()<.5?`A`:`B`;a(e),window.setTimeout(()=>c(e),650)}},140)},children:`Случайный выбор`})]})})},zC=()=>{let e=Ro(),t=Tt();(0,x.useEffect)(()=>{Fu()},[]);let n=n=>{e(yu(n)),t(`/game/round/3/scenario`)};return(0,K.jsx)(Zb,{children:(0,K.jsxs)(Qb,{children:[(0,K.jsx)($b,{children:`Кто начинает третий раунд?`}),(0,K.jsxs)(ex,{children:[(0,K.jsxs)(tx,{type:`button`,onClick:()=>n(`pack`),children:[(0,K.jsx)(ey,{side:`pack`}),` Стая`]}),(0,K.jsxs)(tx,{type:`button`,onClick:()=>n(`hunter`),children:[(0,K.jsx)(ey,{side:`hunter`}),` Охотник`]})]})]})})},BC=G.div`
  height: calc(100dvh - 174px);
  min-height: 0;
  box-sizing: border-box;
  padding: 6px 18px 14px;
  display: grid;
  grid-template-rows: minmax(440px, 1fr) 82px;
  gap: 12px;
  overflow: hidden;
`,VC=G.div`
  min-height: 0;
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr) 270px;
  gap: 18px;
  align-items: stretch;
`,HC=G.div`
  display: grid;
  align-content: center;
  justify-items: stretch;
  gap: 12px;
`,UC=G.div`
  display: flex;
  justify-content: center;
  gap: 9px;
  min-height: 48px;
  transform: translateY(-82px);
  margin-bottom: -82px;
`,WC=G.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 2px solid ${({$active:e,theme:t})=>e?`#e8b923`:t.colors.border};
  background: ${({$active:e})=>e?`rgba(232,185,35,.14)`:`rgba(255,255,255,.035)`};
  display: grid;
  place-items: center;
  font-size: 23px;
  filter: ${({$active:e})=>e?`none`:`grayscale(1)`};
  opacity: ${({$active:e})=>e?1:.35};
  box-shadow: ${({$active:e})=>e?`0 0 0 4px rgba(232,185,35,.08)`:`none`};
`,GC=G.div`
  position: relative;
  width: 66px;
  height: 66px;
  margin: 0 auto -2px;
`,KC=G.div`width:66px;height:66px;border-radius:50%;border:2px solid ${({$winner:e})=>e?`#e8b923`:`rgba(255,255,255,.22)`};background:${({theme:e})=>e.colors.surface};box-shadow:${({$winner:e})=>e?`0 0 0 4px rgba(232,185,35,.12), 0 10px 28px rgba(232,185,35,.25)`:`0 10px 24px rgba(0,0,0,.3)`};display:grid;place-items:center;font-size:36px;`,qC=G.div`
  position: absolute;
  left: calc(100% + 12px);
  inset-block: 0;
  display: grid;
  place-items: center;
  font-size: 32px;
  line-height: 1;
  filter: drop-shadow(0 3px 4px rgba(0,0,0,.3));
`,JC=G.div`min-height:72px;padding:12px 16px;border-radius:18px;border:2px solid ${({$winner:e,theme:t})=>e?`#e8b923`:t.colors.border};background:${({theme:e})=>e.colors.surface};box-shadow:${({$winner:e})=>e?`0 10px 28px rgba(232,185,35,.14)`:`none`};display:grid;place-items:center;text-align:center;font-size:20px;font-weight:900;`,YC=G.div`display:flex;justify-content:center;gap:10px;flex-wrap:nowrap;`,XC=G.div`width:34px;height:34px;flex:0 0 34px;border-radius:50%;border:4px solid ${({$active:e,$result:t})=>t===`hit`||t===`saved`?`#22c55e`:t===`miss`?`#ef4444`:e?`#facc15`:`rgba(255,255,255,.35)`};background:${({$result:e})=>e===`hit`?`#22c55e`:e===`saved`?`rgba(34,197,94,.15)`:e===`miss`?`rgba(239,68,68,.22)`:`transparent`};box-shadow:${({$active:e})=>e?`0 0 0 4px rgba(250,204,21,.12)`:`none`};display:grid;place-items:center;font-size:18px;`,ZC=G.div`display:grid;grid-template-columns:repeat(3,1fr);gap:8px;`,QC=G.button`min-height:48px;border-radius:12px;border:1px solid ${({$selected:e,$correct:t,$wrong:n,theme:r})=>t?`#22c55e`:n?`#ef4444`:e?`#6f91cf`:r.colors.border};background:${({$selected:e,$correct:t,$wrong:n})=>t?`rgba(34,197,94,.16)`:n?`rgba(239,68,68,.14)`:e?`rgba(73,108,174,.22)`:`rgba(255,255,255,.04)`};color:${({theme:e})=>e.colors.text};font-size:18px;font-weight:900;cursor:pointer;`,$C=G.div`position:relative;min-height:0;border:1px solid ${({theme:e})=>e.colors.border};border-radius:24px;background:${({theme:e})=>e.colors.surface};box-shadow:0 18px 42px rgba(0,0,0,.2);padding:20px 28px 24px;display:grid;place-items:center;overflow:hidden;`,ew=G.div`width:100%;height:100%;min-height:0;display:grid;grid-template-rows:${({$hasImage:e})=>e?`auto minmax(290px,1fr) auto`:`auto auto`};gap:${({$hasImage:e})=>e?`10px`:`22px`};align-content:${({$hasImage:e})=>e?`stretch`:`center`};`,tw=G.img`width:min(980px,100%);height:100%;min-height:290px;max-height:430px;justify-self:center;object-fit:contain;border-radius:16px;border:1px solid rgba(255,255,255,.09);background:rgba(0,0,0,.16);box-shadow:0 12px 30px rgba(0,0,0,.2);`,nw=G.div`width:100%;padding:0 82px;display:grid;place-items:center;text-align:center;${dv}
box-sizing:border-box;`,rw=G.div`width:min(1100px,100%);margin:0 auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-content:center;gap:16px;`,iw=G.div`min-height:88px;padding:18px 20px;box-sizing:border-box;border:1px solid ${({$correct:e,theme:t})=>e?`#22c55e`:t.colors.border};border-radius:14px;background:${({$correct:e})=>e?`rgba(34,197,94,.14)`:`rgba(255,255,255,.035)`};display:flex;align-items:center;gap:12px;${pv}
overflow-wrap:anywhere;min-width:0;`,aw=G.span`width:40px;height:40px;flex:0 0 40px;border-radius:10px;background:rgba(73,108,174,.24);display:grid;place-items:center;font-weight:900;`,ow=G.div`position:absolute;left:50%;bottom:14px;z-index:4;width:min(760px,calc(100% - 56px));transform:translateX(-50%);padding:10px 16px;border:1px solid rgba(255,255,255,.12);border-radius:14px;background:rgba(10,15,30,.58);backdrop-filter:blur(12px);text-align:center;font-size:15px;font-weight:700;`,sw=G.div`position:absolute;top:18px;right:18px;width:68px;height:68px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(#ef4444 ${({$progress:e})=>`${Math.max(0,Math.min(1,e))*360}deg`},rgba(239,68,68,.16) 0);&::before{content:'';position:absolute;inset:5px;border-radius:50%;background:${({theme:e})=>e.colors.surface};}span{position:relative;z-index:1;font-size:22px;font-weight:900;}`,cw=G.div`position:absolute;inset:0;z-index:5;border-radius:inherit;background:${({theme:e})=>e.colors.surface};display:grid;place-items:center;`,lw=G.div`min-width:310px;padding:22px;border-radius:18px;border:1px solid ${({theme:e})=>e.colors.border};background:${({theme:e})=>e.colors.surface};display:grid;justify-items:center;gap:16px;font-size:21px;font-weight:900;`,uw=G.div`align-self:center;justify-self:center;width:min(720px,100%);display:grid;justify-items:center;gap:14px;text-align:center;`,dw=G.div`font-size:clamp(54px,6vw,86px);line-height:.95;font-weight:1000;letter-spacing:.04em;`,fw=G.div`font-size:clamp(30px,3vw,44px);line-height:1.15;font-weight:1000;`,pw=G.div`max-width:620px;color:${({theme:e})=>e.colors.mutedText};font-size:18px;line-height:1.45;font-weight:700;`,mw=G.button`min-width:190px;min-height:48px;padding:0 20px;border:1px solid #5b7fc4;border-radius:12px;background:#496cae;color:#fff;font-weight:800;cursor:pointer;&:disabled{opacity:.45;cursor:not-allowed;}`,hw=G.div`display:grid;gap:10px;justify-items:stretch;min-width:212px;`,gw=G(mw)`width:100%;background:rgba(34,197,94,.14);border-color:#22c55e;color:#4ade80;&:hover{background:rgba(34,197,94,.22);}`,_w=G.div`min-height:0;display:grid;grid-template-columns:270px minmax(0,1fr) 270px;gap:18px;`,vw=G.div`grid-column:2;min-width:0;display:flex;align-items:flex-end;justify-content:space-between;gap:24px;`,yw=G.div`display:flex;justify-content:flex-start;align-items:flex-end;gap:18px;min-width:0;`,bw=G.div`width:min(260px,24vw);display:grid;gap:8px;`,xw=G.div`text-align:center;font-weight:800;opacity:.9;`,Sw=G.div`min-width:190px;min-height:48px;display:flex;justify-content:flex-end;align-items:flex-end;`,Cw=G.div`position:fixed;inset:0;z-index:100;background:rgba(4,7,18,.72);backdrop-filter:blur(8px);display:grid;place-items:center;padding:24px;`,ww=G.div`width:min(680px,100%);padding:28px;border:1px solid ${({theme:e})=>e.colors.border};border-radius:24px;background:${({theme:e})=>e.colors.surface};box-shadow:0 24px 70px rgba(0,0,0,.45);display:grid;gap:22px;`,Tw=G.div`font-size:28px;font-weight:900;text-align:center;`,Ew=G.div`display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:14px;`,Dw=G.button`min-height:140px;padding:18px 12px;border-radius:18px;border:1px solid ${({$owned:e,theme:t})=>e?`#e8b923`:t.colors.border};background:${({$owned:e})=>e?`rgba(232,185,35,.1)`:`rgba(255,255,255,.035)`};color:${({theme:e})=>e.colors.text};display:grid;place-items:center;align-content:center;gap:10px;cursor:${({$owned:e})=>e?`default`:`pointer`};opacity:${({$owned:e})=>e?.45:1};span{font-size:38px;}strong{font-size:14px;line-height:1.25;}`,Ow=[`А`,`Б`,`В`],kw=()=>(0,K.jsxs)(`svg`,{"aria-hidden":`true`,width:`1em`,height:`1em`,viewBox:`0 0 32 32`,style:{verticalAlign:`-0.08em`},children:[(0,K.jsx)(`path`,{d:`M2 7L10 14 16 4 22 14 30 7 26 27H6Z`,fill:`#ffbf37`,stroke:`#dc8821`,strokeLinejoin:`round`}),(0,K.jsx)(`path`,{d:`M6 22H26L25.5 25H6.5Z`,fill:`#ffe788`}),(0,K.jsx)(`path`,{d:`M16 11L19.5 16 16 21 12.5 16Z`,fill:`#e84565`}),(0,K.jsx)(`circle`,{cx:`8`,cy:`17`,r:`2`,fill:`#479fee`}),(0,K.jsx)(`circle`,{cx:`24`,cy:`17`,r:`2`,fill:`#479fee`}),(0,K.jsxs)(`g`,{fill:`#ffdf73`,children:[(0,K.jsx)(`circle`,{cx:`2.5`,cy:`7`,r:`2.4`}),(0,K.jsx)(`circle`,{cx:`16`,cy:`4.5`,r:`2.4`}),(0,K.jsx)(`circle`,{cx:`29.5`,cy:`7`,r:`2.4`})]})]}),Aw=()=>(0,K.jsx)(`svg`,{"aria-hidden":`true`,width:`1.15em`,height:`1.15em`,viewBox:`0 0 36 36`,style:{verticalAlign:`middle`},children:[-45,45].map(e=>(0,K.jsxs)(`g`,{transform:`rotate(${e} 18 18)`,children:[(0,K.jsx)(`rect`,{x:`1`,y:`12`,width:`34`,height:`12`,rx:`5`,fill:`#58c5fa`,stroke:`#177bb7`}),(0,K.jsx)(`rect`,{x:`12`,y:`12.5`,width:`12`,height:`11`,rx:`2`,fill:`#a2e3ff`}),[5,9,27,31].map(e=>(0,K.jsxs)(`g`,{fill:`#167ebc`,children:[(0,K.jsx)(`circle`,{cx:e,cy:`16`,r:`1`}),(0,K.jsx)(`circle`,{cx:e,cy:`20`,r:`1`})]},e))]},e))}),jw=()=>{let e=Ro(),t=Tt(),n=q(e=>e.roundTwo),r=q(e=>e.gameRoundTwo),i=q(e=>e.gameTieBreak),a=q(e=>e.bonusSelection.selected),{players:o,isFourthActive:s}=q(e=>e.players),c=(0,x.useMemo)(()=>o.slice(0,s?4:3),[o,s]),l=n.timeLimitSeconds??10,u=n.blocks[r.currentDuelIndex]?.questions??[],d=u[r.currentQuestionIndex],f=r.hunterIndex??0,p=!s&&r.currentDuelIndex===2,m=r.opponentIndex??c.map((e,t)=>t).find(e=>e!==f)??0,h=p?r.opponentOrder[r.currentQuestionIndex<3?0:1]:m,g=c.map((e,t)=>t).filter(e=>e!==f&&e!==h),_=a.length>0?a:Ts,v=(0,x.useMemo)(()=>ip(`roundTwoGame`),[]),y=v?.duelIndex===r.currentDuelIndex&&v?.questionIndex===r.currentQuestionIndex,[b,S]=(0,x.useState)(()=>y?v.phase:`prompt`),[C,w]=(0,x.useState)(()=>y?v.secondsLeft:l),[T,E]=(0,x.useState)(()=>y?v.answers:{}),[D,O]=(0,x.useState)(()=>y?v.bonusModalOpen:!1);if((0,x.useEffect)(()=>{ap(`roundTwoGame`,{duelIndex:r.currentDuelIndex,questionIndex:r.currentQuestionIndex,phase:b,secondsLeft:C,answers:T,bonusModalOpen:D})},[r.currentDuelIndex,r.currentQuestionIndex,b,C,T,D]),(0,x.useEffect)(()=>{if(b!==`question`||C<=0)return;let e=window.setTimeout(()=>w(e=>e-1),1e3);return()=>window.clearTimeout(e)},[b,C]),!d)return null;let k=e=>{let t=c[e];return t?t.fullName.trim():`Игрок ${e+1}`},ee=e=>{let t=r.completedDuels?.find((t,n)=>n<r.currentDuelIndex&&t?.opponentIndex===e);if(!t)return null;let n=t.winner===`opponent`,i=n?`Игрок убежал от Охотника`:`Охотник поймал игрока`;return(0,K.jsxs)(`span`,{role:`img`,"aria-label":i,title:i,style:!n&&e!==h?{position:`relative`,top:-2}:void 0,children:[n?(0,K.jsx)(kw,{}):(0,K.jsx)(Aw,{}),`\xA0`]})},A=(e,t)=>{b===`question`&&E(n=>({...n,[e]:t}))},te=[f,h,...g].every(e=>T[e]!==void 0)&&d.correctOption!==null,j=()=>{if(!te||d.correctOption===null)return;let t=T[f]===d.correctOption,n=T[h]===d.correctOption,r=g.length>0&&g.every(e=>T[e]===d.correctOption);e(du({hunterHit:t,opponentHit:n,opponentSaved:t&&!n&&r})),S(`result`)},ne=()=>{e(fu()),E({}),w(l),S(`prompt`)},M=r.currentQuestionIndex>=u.length-1,N=r.hunterShots.filter(e=>e===`hit`).length,P=r.opponentShots.filter(e=>e===`hit`||e===`saved`).length,re=b===`result`&&M,ie=new Set([f,h]),ae=r.duelTieBreakPending&&i.winnerIndex!==null&&ie.has(i.winnerIndex)&&i.participantIndexes.length===2&&i.participantIndexes.every(e=>ie.has(e))?i.winnerIndex:null,F=re&&N===P&&ae===null,I=ae??(re&&N!==P?N>P?f:h:null),L=I!==null||F,R=I===h,z=I===f,oe=r.bonusAwardedDuelIndexes.includes(r.currentDuelIndex),se=_.some(e=>!r.hunterBonusIds.includes(e)),ce=z&&!oe&&se,le=r.currentDuelIndex+1,ue=n.blocks[le]?.questions??[],de=r.opponentOrder.slice(0,r.currentDuelIndex+1),B=c.map((e,t)=>t).filter(e=>e!==f&&!de.includes(e)),fe=!s&&le===2,pe=(B.length>0||fe)&&ue.length>0,me=ae!==null&&N===P,he=N+(me&&z?1:0),ge=P+(me&&R?1:0),_e=()=>{e(pu()),e(nv({participantIndexes:[h,f],nextPath:`/game/round/2`})),t(`/game/tie-break`)},ve=()=>{if(!ce){if(I!==null&&e(cu({opponentIndex:p?-1:h,winner:z?`hunter`:`opponent`})),!pe){Fu(),t(`/game/round/3/start`);return}if(fe||B.length>1){t(`/game/hunter-reveal`);return}e(mu({opponentIndex:B[0],questionCount:ue.length})),E({}),w(l),S(`prompt`)}},ye=t=>{r.hunterBonusIds.includes(t)||(e(su(t)),O(!1))},be=e=>(0,K.jsx)(ZC,{children:Ow.map((t,n)=>{let r=T[e]===n;return(0,K.jsx)(QC,{type:`button`,$selected:r,$correct:b===`result`&&n===d.correctOption,$wrong:b===`result`&&r&&n!==d.correctOption,onClick:()=>A(e,n),children:t},t)})}),xe=e=>(0,K.jsx)(YC,{children:u.map((t,n)=>{let i=e[n];return(0,K.jsx)(XC,{$active:!L&&n===r.currentQuestionIndex,$result:i,children:i===`saved`?`🤝`:null},t.questionId)})});return(0,K.jsxs)(BC,{children:[(0,K.jsxs)(VC,{children:[(0,K.jsxs)(HC,{children:[xe(r.opponentShots),(0,K.jsxs)(GC,{children:[(0,K.jsx)(KC,{$winner:R,"aria-hidden":`true`,children:(0,K.jsx)(ey,{side:`pack`})}),L&&!F&&(0,K.jsx)(qC,{role:`img`,"aria-label":R?`Игрок убежал от Охотника`:`Охотник поймал игрока`,children:R?(0,K.jsx)(kw,{}):(0,K.jsx)(Aw,{})})]}),(0,K.jsx)(JC,{$winner:R,children:(0,K.jsxs)(`span`,{children:[ee(h),k(h)]})}),be(h)]}),(0,K.jsx)($C,{children:L?(0,K.jsx)(uw,{children:F?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(fw,{children:`Ничья`}),(0,K.jsx)(pw,{children:`Будет разыгран дополнительный вопрос между участниками дуэли.`}),(0,K.jsx)(mw,{type:`button`,onClick:_e,children:`Далее →`})]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(dw,{children:[ge,`:`,he]}),(0,K.jsx)(fw,{children:R?`Игроку удалось убежать`:`Охотник поймал игрока`}),(0,K.jsx)(pw,{children:`${p&&R?`Стая`:k(I)} выигрывает дуэль`}),(0,K.jsxs)(hw,{children:[(0,K.jsx)(mw,{type:`button`,disabled:ce,onClick:ve,children:fe?`Перейти к бонусной дуэли →`:pe?`Перейти к дуэли ${le+1} →`:`Перейти к третьему раунду →`}),ce&&(0,K.jsx)(gw,{type:`button`,onClick:()=>O(!0),children:`Выбор бонуса`})]})]})}):(0,K.jsxs)(K.Fragment,{children:[b!==`prompt`&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(sw,{$progress:C/l,children:(0,K.jsx)(`span`,{children:C})}),(0,K.jsxs)(ew,{$hasImage:!!d.image,children:[(0,K.jsx)(nw,{children:d.question}),d.image&&(0,K.jsx)(tw,{src:d.image,alt:`Изображение к вопросу`}),(0,K.jsx)(rw,{children:d.options.map((e,t)=>(0,K.jsxs)(iw,{$correct:b===`result`&&t===d.correctOption,children:[(0,K.jsx)(aw,{children:Ow[t]}),e]},t))})]}),b===`result`&&d.comment?.trim()&&(0,K.jsx)(ow,{children:d.comment})]}),b===`prompt`&&(0,K.jsx)(cw,{children:(0,K.jsxs)(lw,{children:[(0,K.jsx)(`div`,{children:`Показать вопрос?`}),(0,K.jsx)(mw,{type:`button`,onClick:()=>{w(l),S(`question`)},children:`Да`})]})})]})}),(0,K.jsxs)(HC,{children:[(0,K.jsx)(UC,{children:_.map(e=>(0,K.jsx)(WC,{$active:r.hunterBonusIds.includes(e),title:Cs[e].title,children:(0,K.jsx)(ks,{id:e})},e))}),xe(r.hunterShots),(0,K.jsxs)(GC,{children:[(0,K.jsx)(KC,{$winner:z,"aria-hidden":`true`,children:(0,K.jsx)(ey,{side:`hunter`})}),z&&(0,K.jsx)(qC,{role:`img`,"aria-label":`Охотник выиграл дуэль`,style:{transform:`translateY(-3px)`},children:(0,K.jsx)(kw,{})})]}),(0,K.jsx)(JC,{$winner:z,children:k(f)}),be(f)]})]}),(0,K.jsx)(_w,{children:(0,K.jsxs)(vw,{children:[(0,K.jsx)(yw,{children:g.map(e=>(0,K.jsxs)(bw,{children:[(0,K.jsxs)(xw,{children:[ee(e),k(e),` · помогает`]}),be(e)]},e))}),(0,K.jsxs)(Sw,{children:[!L&&b===`question`&&(0,K.jsx)(mw,{type:`button`,disabled:!te,onClick:j,children:`Показать ответ`}),!L&&b===`result`&&!M&&(0,K.jsx)(mw,{type:`button`,onClick:ne,children:`Следующий вопрос →`})]})]})}),D&&(0,K.jsx)(Cw,{onMouseDown:()=>O(!1),children:(0,K.jsxs)(ww,{onMouseDown:e=>e.stopPropagation(),children:[(0,K.jsx)(Tw,{children:`Выберите бонус Охотника`}),(0,K.jsx)(Ew,{children:_.map(e=>{let t=Cs[e],n=r.hunterBonusIds.includes(e);return(0,K.jsxs)(Dw,{type:`button`,$owned:n,disabled:n,onClick:()=>ye(e),children:[(0,K.jsx)(`span`,{children:(0,K.jsx)(ks,{id:e})}),(0,K.jsx)(`strong`,{children:t.title})]},e)})})]})})]})},Mw=G.div``,Nw=G.div`
  margin-bottom: 16px;
  padding: 12px 14px;
  border: 1px solid #f59e0b;
  border-radius: 12px;
  background: rgba(245, 158, 11, 0.12);
  color: #fbbf24;
  font-weight: 600;
`,Pw=G.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  margin-bottom: 20px;
`,Fw=G.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Iw=G.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
`,Lw=G.div`
  font-weight: 700;
  white-space: nowrap;
`,Rw=G.input`
  width: 84px;
  min-height: 36px;
  padding: 0 10px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 10px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  font-weight: 700;
`,zw=G.button`
  width: 36px;
  height: 36px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 10px;
  background: transparent;
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
  font-size: 18px;
`,Bw=G.h2`
  margin: 0;
  font-size: 28px;
`,Vw=G.button`
  min-width: 140px;
  padding: 10px 14px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: ${({theme:e})=>e.colors.surface||`transparent`};
  color: ${({theme:e})=>e.colors.text};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
`,Hw=G.div`
  display: grid;
  gap: 16px;
`,Uw=G.div`
  padding: 18px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 20px;
  background:
    linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01)),
    ${({theme:e})=>e.colors.surface||`#151515`};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.22);
`,Ww=G.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
`,Gw=G.div`
  display: flex;
  gap: 12px;
  align-items: center;
`,Kw=G.div`
  display: flex;
  flex-direction: row;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
`,qw=G.div`
  font-size: 13px;
  color: ${({theme:e})=>e.colors.mutedText};
  white-space: nowrap;
`,Jw=G.div`
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: ${({theme:e})=>e.colors.accentSoft};
  color: ${({theme:e})=>e.colors.accent};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
`,Yw=G.h3`
  margin: 0;
  font-size: 18px;
  white-space: nowrap;
`,Xw=G.button`
  min-width: 110px;
  padding: 10px 12px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
`,Zw=G.div`
  margin-top: 18px;
`,Qw=G.div`
  display: grid;
  gap: 12px;
`,$w=G.div`
  position: relative;
  display: flex;
  gap: 12px;
  padding: 14px 56px 14px 14px;
  border-radius: 16px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.04);

  ${({$dragging:e})=>e&&W`
      opacity: 0.8;
      transform: scale(1.01);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.24);
    `}

  label {
    display: block;
    margin-bottom: 6px;
    font-size: 13px;
    color: ${({theme:e})=>e.colors.mutedText};
    font-weight: 600;
  }
`,eT=G.button`
  display: inline-grid;
  grid-template-columns: repeat(2, 4px);
  grid-template-rows: repeat(3, 4px);
  gap: 4px;
  align-content: center;
  justify-content: center;
  width: 36px;
  height: 44px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  cursor: grab;
  padding: 0;
  flex-shrink: 0;

  span {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: currentColor;
    opacity: 0.85;
  }
`,tT=G.div`
  width: 100%;
  min-width: 0;
  padding-right: 18px;
`,nT=G.div`
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 14px;
  align-items: stretch;
  margin-bottom: 14px;
`,rT=G.div`
  min-width: 0;
`,iT=G.div`
  position: relative;
  min-width: 0;
  height: 100%;
`,aT=G.label`
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 112px;
  margin: 0 !important;
  overflow: hidden;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.035);
  color: ${({theme:e})=>e.colors.mutedText};
  display: grid !important;
  place-items: center;
  cursor: pointer;
  box-sizing: border-box;
  transition: border-color .18s ease, background .18s ease;

  &:hover {
    border-color: ${({theme:e})=>e.colors.accent};
    background: ${({theme:e})=>e.colors.accentSoft};
  }
`,oT=G.div`
  display: grid;
  justify-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 700;

  svg {
    width: 25px;
    height: 25px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
`,sT=G.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`,cT=G.input`
  display: none;
`,lT=G.button`
  position: absolute;
  top: 7px;
  right: 7px;
  z-index: 3;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid rgba(255,255,255,.22);
  border-radius: 9px;
  background: rgba(8,12,24,.76);
  color: #fff;
  display: grid;
  place-items: center;
  cursor: pointer;
  font-size: 17px;
  line-height: 1;
`,uT=G.div`
  display: block;
  margin-bottom: 10px;
`,dT=G.div`
  width: 100%;
  min-width: 0;
`,fT=G.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 310px;
  gap: 18px;
  align-items: center;
`,pT=G.div`
  display: grid;
  grid-template-columns: auto 212px;
  align-items: center;
  justify-content: end;
  gap: 10px;
  font-size: 14px;
  font-weight: 700;
  color: ${({theme:e})=>e.colors.mutedText};

  > span {
    white-space: nowrap;
  }
`,mT=G.div`
  position: relative;
  width: 212px;
  flex: 0 0 212px;
`,hT=G.button`
  width: 212px;
  height: 42px;
  padding: 0 46px 0 14px;
  border: 1px solid ${({theme:e,$color:t})=>t??e.colors.border};
  border-radius: 12px;
  background: ${({$color:e})=>e?`${e}18`:`rgba(255,255,255,0.04)`};
  color: ${({theme:e,$color:t})=>t??e.colors.text};
  font: inherit;
  font-weight: ${({$color:e})=>e?700:500};
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    background: ${({$color:e})=>e?`${e}24`:`rgba(255,255,255,0.07)`};
  }

  &:focus-visible {
    box-shadow: 0 0 0 3px ${({$color:e})=>e?`${e}28`:`rgba(96,165,250,0.2)`};
  }
`,gT=G.span`
  position: absolute;
  top: 50%;
  right: 16px;
  width: 8px;
  height: 8px;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: translateY(${({$open:e})=>e?`-30%`:`-70%`}) rotate(${({$open:e})=>e?`225deg`:`45deg`});
  pointer-events: none;
  opacity: 0.72;
  transition: transform 0.18s ease;
`,_T=G.div`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 30;
  width: max-content;
  min-width: 280px;
  max-height: none;
  overflow: visible;
  padding: 6px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 14px;
  background: ${({theme:e})=>e.colors.surface};
  box-shadow: 0 16px 36px rgba(0,0,0,0.28);
  display: grid;
  gap: 4px;
`,vT=G.button`
  width: 100%;
  min-height: 38px;
  padding: 0 10px;
  border: 0;
  border-radius: 9px;
  background: ${({$color:e,$active:t})=>t&&e?`${e}18`:`transparent`};
  color: ${({theme:e,$color:t,$active:n})=>n&&t?t:e.colors.text};
  font: inherit;
  font-size: 14px;
  font-weight: ${({$active:e})=>e?700:500};
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 9px;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    flex: 0 0 8px;
    border-radius: 50%;
    background: ${({$color:e})=>e??`transparent`};
    box-shadow: ${({$color:e})=>e?`0 0 0 3px ${e}18`:`none`};
  }

  &:hover {
    background: ${({$color:e})=>e?`${e}12`:`rgba(255,255,255,0.05)`};
    color: ${({theme:e,$color:t})=>t??e.colors.text};
  }
`,yT=G.input`
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid ${({theme:e,$success:t})=>t?e.colors.success:e.colors.border};
  border-radius: 12px;
  background: ${({$success:e})=>e?`rgba(34, 197, 94, 0.09)`:`rgba(255,255,255,0.04)`};
  color: ${({theme:e})=>e.colors.text};
`,bT=G(yT)`
  margin: 0;
  background: rgba(255,255,255,0.025);
  color: ${({theme:e})=>e.colors.text};

  &::placeholder {
    color: ${({theme:e})=>e.colors.mutedText};
  }
`,xT=G.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(150px, 1fr));
  gap: 20px;
`,ST=G.button`
  width: 100%;
  margin-top: 8px;
  min-height: 38px;
  border-radius: 10px;
  border: 1px solid ${({$active:e,theme:t})=>e?t.colors.success:t.colors.border};
  background: ${({$active:e})=>e?`rgba(34, 197, 94, 0.14)`:`transparent`};
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
`,CT=G.div`
  position: absolute;
  top: 12px;
  right: 12px;
`,wT=G.button`
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
`,TT=G.div`
  position: absolute;
  top: 40px;
  right: 0;
  min-width: 180px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: ${({theme:e})=>e.colors.surface||`#151515`};
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.22);
  overflow: hidden;
  z-index: 10;
`,ET=G.button`
  width: 100%;
  text-align: left;
  padding: 10px 12px;
  border: none;
  background: transparent;
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;

  &:hover {
    background: rgba(255,255,255,0.05);
  }
`,DT=()=>(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{}),(0,K.jsx)(`span`,{})]}),OT=()=>(0,K.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,K.jsx)(`path`,{d:`M12 16V4`}),(0,K.jsx)(`path`,{d:`m7.5 8.5 4.5-4.5 4.5 4.5`}),(0,K.jsx)(`path`,{d:`M5 13.5v4A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-4`})]}),kT=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result??``)),r.onerror=n,r.readAsDataURL(e)}),AT=({blockIndex:e,question:t,openMenuQuestionId:n,setOpenMenuQuestionId:r,totalBlocks:i})=>{let a=Ro(),[o,s]=(0,x.useState)(!1),{attributes:c,listeners:l,setNodeRef:u,transform:d,transition:f,isDragging:p}=Fy({id:t.questionId}),m={transform:uh.Transform.toString(d),transition:f},h=t.author??``,g=h?md[h]:void 0,_=n=>{a(If({blockIndex:e,questionId:t.questionId,field:`author`,value:n})),s(!1)},v=async n=>{let r=n.currentTarget,i=r.files?.[0];if(!i)return;let o=await kT(i);a(If({blockIndex:e,questionId:t.questionId,field:`image`,value:o})),r.value=``},y=()=>{a(If({blockIndex:e,questionId:t.questionId,field:`image`,value:``}))};return(0,K.jsxs)($w,{ref:u,style:m,$dragging:p,children:[(0,K.jsx)(eT,{type:`button`,...c,...l,"aria-label":`Перетащить вопрос`,children:(0,K.jsx)(DT,{})}),(0,K.jsxs)(tT,{children:[(0,K.jsxs)(nT,{children:[(0,K.jsxs)(iT,{children:[(0,K.jsxs)(aT,{title:t.image?`Заменить картинку вопроса`:`Добавить картинку к вопросу`,children:[t.image?(0,K.jsx)(sT,{src:t.image,alt:`Превью вопроса`}):(0,K.jsxs)(oT,{children:[(0,K.jsx)(OT,{}),(0,K.jsx)(`span`,{children:`Добавить картинку`})]}),(0,K.jsx)(cT,{type:`file`,accept:`image/*`,onChange:v})]}),t.image&&(0,K.jsx)(lT,{type:`button`,"aria-label":`Удалить картинку`,title:`Удалить картинку`,onClick:y,children:`×`})]}),(0,K.jsxs)(rT,{children:[(0,K.jsx)(uT,{children:(0,K.jsxs)(dT,{children:[(0,K.jsx)(`label`,{children:`Вопрос *`}),(0,K.jsx)(yT,{value:t.question,onChange:n=>a(If({blockIndex:e,questionId:t.questionId,field:`question`,value:n.target.value}))})]})}),(0,K.jsxs)(fT,{children:[(0,K.jsx)(bT,{value:t.comment??``,placeholder:`Комментарий (необязательно)`,onChange:n=>a(If({blockIndex:e,questionId:t.questionId,field:`comment`,value:n.target.value}))}),(0,K.jsxs)(pT,{children:[(0,K.jsx)(`span`,{children:`Автор`}),(0,K.jsxs)(mT,{onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||s(!1)},children:[(0,K.jsx)(hT,{type:`button`,$color:g,onClick:()=>s(e=>!e),"aria-haspopup":`listbox`,"aria-expanded":o,children:h||`Выберите автора`}),(0,K.jsx)(gT,{$open:o}),o&&(0,K.jsxs)(_T,{role:`listbox`,children:[(0,K.jsx)(vT,{type:`button`,$active:!h,onClick:()=>_(``),children:`Выберите автора`}),fd.map(e=>(0,K.jsx)(vT,{type:`button`,role:`option`,"aria-selected":h===e,$color:md[e],$active:h===e,onClick:()=>_(e),children:e},e))]})]})]})]})]})]}),(0,K.jsx)(xT,{children:t.options.map((n,r)=>{let i=t.correctOption===r;return(0,K.jsxs)(`div`,{children:[(0,K.jsxs)(`label`,{children:[`Вариант `,[`А`,`Б`,`В`][r],` *`]}),(0,K.jsx)(yT,{$success:i,value:n,onChange:n=>a(Lf({blockIndex:e,questionId:t.questionId,optionIndex:r,value:n.target.value}))}),(0,K.jsx)(ST,{type:`button`,$active:i,onClick:()=>a(Rf({blockIndex:e,questionId:t.questionId,correctOption:r})),children:i?`Правильный ответ`:`Сделать правильным`})]},r)})})]}),(0,K.jsxs)(CT,{children:[(0,K.jsx)(wT,{type:`button`,onClick:()=>r(n===t.questionId?null:t.questionId),children:`⋯`}),n===t.questionId&&(0,K.jsx)(TT,{children:Array.from({length:i},(e,t)=>t).filter(t=>t!==e).map(n=>(0,K.jsxs)(ET,{type:`button`,onClick:()=>{a(Bf({fromBlockIndex:e,toBlockIndex:n,questionId:t.questionId})),r(null)},children:[`Перенести в блок `,n+1]},n))})]})]})},jT=()=>{let e=Ro(),t=q(e=>e.roundTwo),n=t.blocks,[r,i]=(0,x.useState)({}),[a,o]=(0,x.useState)(null),[s,c]=(0,x.useState)(!1),[l,u]=(0,x.useState)(String(t.timeLimitSeconds??10)),d=Eh(Th(Eg,{activationConstraint:{distance:6}}));(0,x.useEffect)(()=>{n.length!==3&&e(Pf(3))},[n.length,e]);let f=n.some(e=>e.questions.length!==6),p=(t,n)=>{let{active:r,over:i}=n;!i||r.id===i.id||e(zf({blockIndex:t,activeId:String(r.id),overId:String(i.id)}))};return(0,K.jsxs)(Mw,{children:[(0,K.jsxs)(Pw,{children:[(0,K.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:14},children:[(0,K.jsx)(tm,{}),(0,K.jsx)(Bw,{children:`Раунд 2`})]}),(0,K.jsxs)(Fw,{children:[(0,K.jsx)(Iw,{children:s?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Rw,{value:l,inputMode:`numeric`,onChange:e=>u(e.target.value)}),(0,K.jsx)(Lw,{children:`секунд`}),(0,K.jsx)(zw,{type:`button`,onClick:()=>{let t=Number(l),n=Number.isFinite(t)&&t>0?Math.floor(t):10;e(Ff(n)),u(String(n)),c(!1)},children:`✅`})]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(Lw,{children:[t.timeLimitSeconds??10,` секунд`]}),(0,K.jsx)(zw,{type:`button`,onClick:()=>{u(String(t.timeLimitSeconds??10)),c(!0)},children:`✏️`})]})}),(0,K.jsx)(Vw,{type:`button`,onClick:()=>e(Pf(3)),children:`Очистить всё`})]})]}),f&&(0,K.jsx)(Nw,{children:`В каждой теме должно быть 6 вопросов`}),(0,K.jsx)(Hw,{children:n.map((e,t)=>{let n=!!r[t],s=e.questions.map(e=>e.questionId);return(0,K.jsxs)(Uw,{children:[(0,K.jsxs)(Ww,{children:[(0,K.jsxs)(Gw,{children:[(0,K.jsx)(Jw,{children:t+1}),(0,K.jsxs)(Kw,{children:[(0,K.jsxs)(Yw,{children:[`Блок `,t+1]}),(0,K.jsxs)(qw,{children:[e.questions.length,` вопросов`]})]})]}),(0,K.jsx)(Xw,{type:`button`,onClick:()=>i(e=>({...e,[t]:!e[t]})),children:n?`Свернуть`:`Развернуть`})]}),n&&(0,K.jsx)(Zw,{children:(0,K.jsx)(C_,{sensors:d,collisionDetection:Nh,onDragEnd:e=>p(t,e),children:(0,K.jsx)(Dy,{items:s,strategy:Cy,children:(0,K.jsx)(Qw,{children:e.questions.map(e=>(0,K.jsx)(AT,{blockIndex:t,question:e,openMenuQuestionId:a,setOpenMenuQuestionId:o,totalBlocks:3},e.questionId))})})})})]},t)})})]})},MT=async e=>{let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer),r=0;for(;r+30<=t.length&&n.getUint32(r,!0)===67324752;){let e=n.getUint16(r+6,!0),i=n.getUint16(r+8,!0),a=n.getUint32(r+18,!0),o=n.getUint16(r+26,!0),s=n.getUint16(r+28,!0),c=r+30+o+s,l=new TextDecoder().decode(t.slice(r+30,r+30+o));if(e&8)throw Error(`unsupported_docx`);if(c+a>t.length)throw Error(`invalid_docx`);if(l===`word/document.xml`){let e=t.slice(c,c+a);if(i===0)return new TextDecoder().decode(e);if(i===8){let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(`deflate-raw`));return new Response(t).text()}throw Error(`unsupported_docx`)}r=c+a}throw Error(`invalid_docx`)},NT=e=>{let t=new DOMParser().parseFromString(e,`application/xml`);if(t.querySelector(`parsererror`))throw Error(`invalid_docx`);return Array.from(t.getElementsByTagNameNS(`*`,`p`)).flatMap(e=>{let t=Array.from(e.getElementsByTagNameNS(`*`,`*`)).map(e=>e.localName===`br`||e.localName===`cr`?`
`:e.localName===`tab`?` `:e.localName===`t`?e.textContent:``).join(``),n=Array.from(e.getElementsByTagNameNS(`*`,`highlight`)).map(e=>e.getAttribute(`w:val`)??e.getAttribute(`val`)),r=n.includes(`green`)?`easy`:n.includes(`yellow`)?`medium`:n.includes(`red`)?`hard`:null;return t.split(/\r?\n/).map(e=>({text:e.trim(),difficulty:r}))}).filter(e=>e.text)},PT=/^Бонусный вопрос для Охотника\s+/i,FT=/^(\d+)(?:\s*[-–.]?\s*(?:й|ый|ой)?\s*вопрос)?(?:\s*\(автор:\s*(.*?)\))?\s*$/i,IT=/\s*\(автор:\s*(.*?)\)\s*$/i,LT=class extends Error{},RT=e=>{let t=e.replace(/\s+/g,` `).trim().toLowerCase(),n=/^(первый|второй|третий) (?:этап|раунд)(?:\s*[.:—–-].*|\s+\(.*\)| с вариантами ответа)?$/.exec(t);if(n)return n[1]===`первый`?1:n[1]===`второй`?2:3;if(/^доп(?:олнительные|\.)?\s*вопросы(?: на близость)?(?:\s*[.:—–-].*)?$/.test(t))return 4};function zT(e,t){for(let{text:n}of e){let e=RT(n);if(e&&e!==t)throw new LT(`Добавляемый файл содержит элементы других этапов. Выберите документ только с нужным этапом.`)}if(!e.length||RT(e[0].text)!==t)throw new LT(`Документ должен начинаться с заголовка выбранного этапа.`)}var BT=async(e,t)=>{if(t&&!/\.docx$/i.test(e.name))throw new LT(`Для загрузки этапа выберите документ Word (.docx).`);let n=NT(await MT(e));t&&zT(n,t);let r=Vd(),i=kf(3),a=nf(),o=a.pools[2],s=[],c,l,u=gd();u.items=[];let d=0,f=-1,p=-1,m=-1,h=-1,g=-1,_=0,v=!1,y=!1,b=!1,x=``;for(let{text:e,difficulty:t}of n){if(!d&&e.startsWith(`Бонусы:`)){c=e.slice(7).split(`,`).flatMap(e=>ws.filter(t=>t.title===e.trim()).map(e=>e.id));continue}let n=/^КиноОхота(?:\s*№\s*(\d+))?\.?$/i.exec(e);if(n){x=n[1]??``;continue}let o=RT(e);if(o){d=o,h=-1;continue}if(d===1){let t=/^Тема\s*№?\s*(\d+)\s*:\s*(.*)$/i.exec(e);if(t){f=Number(t[1])-1,h=-1,f>=0&&f<5&&(r.themes[f].title=t[2].replace(IT,``).trim(),r.themes[f].author=IT.exec(t[2])?.[1]??``);continue}}if(d===2){let t=/^Игрок\s*№?\s*(\d+)/i.exec(e);if(t){p=Number(t[1])-1,h=-1;continue}}if(d===3){let t=/^Сценарий\s*№?\s*(\d+)(?:\s*[—–-]\s*(.*))?$/i.exec(e);if(t){m=Number(t[1])-1,h=-1,v=!1,m>=0&&m<2&&t[2]&&(a.pools[m].title=t[2]);continue}let n=/^Бонусные вопросы для Охотника(?: \(для игры: ([\d, ]+|—)\))?$/i.exec(e);if(n){n[1]&&(l=n[1].split(`,`).map(Number)),v=!0,h=-1;continue}}let S=d===3&&PT.test(e),C=FT.exec(S?e.replace(PT,``):e);if(C){S&&(v=!0),h=Number(C[1])-1,y=!1,b=!1;let e=C[2]??``;if(d===1&&f>=0&&f<5&&h<5&&h>=0&&_++,d===2&&p>=0&&p<3&&h<6&&h>=0&&(i.blocks[p].questions[h].author=e,_++),d===3){v&&(h=s.length,s.push(tf()));let n=v?s[h]:a.pools[m]?.questions[h];n&&(n.author=e,n.difficulty=t,_++)}if(d===4&&(g=h,g>=0&&g<500)){for(;u.items.length<=g;)u.items.push(hd(`extra-`+(u.items.length+1)));u.items[g].author=e,_++}continue}let w=/^Ответ:\s*(.*)$/i.exec(e),T=/^Комментарий:\s*(.*)$/i.exec(e);if(d===1&&f>=0&&f<5){let t=r.themes[f];if(h<0){t.description=[t.description,e].filter(Boolean).join(`
`);continue}if(h>=5)continue;let n=t.questions[h];w?(n.answer=w[1],y=!0):T?n.comment=T[1]:y||(n.text=[n.text,e].filter(Boolean).join(`
`))}else if(d===2&&p>=0&&p<3&&h>=0&&h<6){let t=i.blocks[p].questions[h],n=/^([АБВABC])\)\s*(.*)$/i.exec(e);if(n){let e=[`А`,`Б`,`В`].indexOf(n[1].toUpperCase()),r=[`A`,`B`,`C`].indexOf(n[1].toUpperCase()),i=e>=0?e:r,a=n[2].endsWith(`*`);t.options[i]=a?n[2].slice(0,-1).trimEnd():n[2],a&&(t.correctOption=i),b=!0}else T?t.comment=T[1]:b||(t.question=[t.question,e].filter(Boolean).join(`
`))}else if(d===3){let t=v?s[h]:a.pools[m]?.questions[h];if(!t)continue;if(w)t.answer=w[1],y=!0;else if(T)t.comment=T[1];else if(!y){let n=/^(.*?)\s+Ответ:\s*(.+)$/i.exec(e);t.question=[t.question,n?.[1]??e].filter(Boolean).join(`
`),n&&(t.answer=n[2],y=!0)}}else if(d===4&&g>=0&&g<u.items.length){let t=u.items[g];w?(t.answer=w[1],y=!0):y||(t.question=[t.question,e].filter(Boolean).join(`
`))}}if(s.length&&(o.questions=s,l&&(o.selectedQuestionIds=s.filter((e,t)=>l.includes(t+1)).slice(0,3).map(e=>e.id))),t){let e=t===1?r.themes.some(e=>e.questions.some(e=>e.text.trim()||e.answer.trim())):t===2?i.blocks.some(e=>e.questions.some(e=>e.question.trim()||e.options.some(e=>e.trim()))):t===3?a.pools.some(e=>e.questions.some(e=>e.question.trim()||e.answer.trim())):u.items.some(e=>e.question.trim()||e.answer.trim());if(!_||!e)throw new LT(`В документе не найдены вопросы выбранного этапа.`)}if(!_)throw Error(`no_questions_found`);return u.items.length||u.items.push(hd(`extra-1`)),{app:`kino-ohota`,version:2,bonuses:c,playersCount:3,scenarioNumber:x,roundOne:r,roundTwo:i,roundThree:a,extraQuestions:u}},VT=G.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(260px, 1fr));
  gap: 18px;
  align-items: center;
  margin-bottom: 24px;
`,HT=G.h2`
  margin: 0;
  font-size: 28px;
`;G.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: ${({theme:e})=>e.colors.surface};
  color: ${({theme:e})=>e.colors.text};
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,G.span`
  font-size: 18px;
  line-height: 1;
`;var UT=G.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(260px, 1fr));
  gap: 18px;
`,WT=G.div`
  min-height: 30vh;
  padding: 18px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 20px;
  background:
    linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01)),
    ${({theme:e})=>e.colors.surface};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.22);
  display: flex;
  flex-direction: column;
`,GT=G(WT)``,KT=G(WT)``,qT=G.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`,JT=G.div`
  display: flex;
  gap: 14px;
  align-items: center;
  margin-bottom: 18px;
`,YT=G.div`
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({theme:e})=>e.colors.accentSoft};
  color: ${({theme:e})=>e.colors.accent};
  font-size: 20px;
  font-weight: 800;
  flex-shrink: 0;
`,XT=G.div`
  font-size: 18px;
  font-weight: 700;
`,ZT=G.div`
  color: ${({theme:e})=>e.colors.mutedText};
  font-size: 13px;
  margin-top: 4px;
`,QT=G.div`
  display: flex;
  gap: 10px;
  margin-top: 4px;
`,$T=G.div`
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: ${({$filled:e,theme:t})=>e?t.colors.accentSoft:`rgba(255, 255, 255, 0.03)`};
  font-size: 22px;
`,eE=G.div`
  display: grid;
  gap: 10px;
`,tE=G.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 6px;
`,nE=G.div`
  height: 10px;
  border-radius: 999px;
  background: ${({$filled:e,theme:t})=>e?`linear-gradient(90deg, rgba(58, 125, 68, 0.86), rgba(91, 148, 74, 0.78))`:t.colors.progressEmpty};
`,rE=G.button`
  width: 100%;
  min-height: 42px;
  margin-top: auto;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: ${({theme:e})=>e.colors.text};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
`,iE=G.section`
  min-height: 30vh;
  padding: 20px;
  border: 1px dashed ${({theme:e})=>e.colors.border};
  border-radius: 20px;
  background: ${({theme:e})=>e.colors.surface};
`,aE=G.h3`
  margin: 0 0 8px;
  font-size: 18px;
`,oE=G.p`
  margin: 0 0 16px;
  color: ${({theme:e})=>e.colors.mutedText};
  font-size: 14px;
`,sE=G.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: ${({theme:e})=>e.colors.text};
  cursor: pointer;
  font-weight: 600;
`,cE=G.span`
  line-height: 1;
`,lE=G.input`
  display: none;
`,uE=G.div`
  margin-top: 10px;
  color: ${({theme:e})=>e.colors.mutedText};
  font-size: 13px;
`,dE=G.div`
  max-width: min(440px, calc(100vw - 48px));
  position: fixed;
  right: 24px;
  bottom: 24px;
  padding: 14px 16px;
  border-radius: 12px;
  background: ${({$success:e})=>e?`#157347`:`#c73838`};
  color: white;
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.24);
  z-index: 50;
`,fE=G.div`
  grid-column: 3;
  min-height: 52px;
  padding: 6px 14px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 16px;
  background: ${({theme:e})=>e.colors.surface};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`,pE=G.label`
  font-size: 18px;
  font-weight: 700;
`,mE=G.input`
  width: 84px;
  height: 38px;
  box-sizing: border-box;
  padding: 0 10px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  color: ${({theme:e})=>e.colors.text};
  text-align: center;
  font-size: 18px;
  font-weight: 700;
  outline: none;

  &:focus {
    border-color: ${({theme:e})=>e.colors.accent};
  }
`,hE=G.div`
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  gap: 8px;
  ${sE} {
    width: 100%;
    height: 100%;
    justify-content: center;
    padding: 6px 8px;
    gap: 6px;
    line-height: 1.2;
    &:hover, &[aria-expanded="true"] {
      border-color: ${({theme:e})=>e.colors.accent};
      background: ${({theme:e})=>e.colors.accentSoft};
    }
    &:disabled { opacity: .55; cursor: wait; }
    svg { flex-shrink: 0; }
    &[aria-expanded="true"] svg { transform: rotate(180deg); }
  }
`,gE=G.div`
  position: relative;
  min-width: 0;
`,_E=G.div`
  position: absolute;
  z-index: 10;
  right: 0;
  ${({$above:e})=>e?`bottom`:`top`}: calc(100% + 6px);
  width: max(100%, 160px);
  padding: 5px;
  border-radius: 14px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  background: ${({theme:e})=>e.colors.surface};
  box-shadow: 0 10px 28px rgba(0,0,0,.25);
  button {
    width: 100%;
    text-align: left;
    padding: 10px 12px;
    border: 0;
    border-radius: 9px;
    background: transparent;
    color: ${({theme:e})=>e.colors.text};
    font-weight: 600;
    cursor: pointer;
    &:hover, &:focus-visible { background: ${({theme:e})=>e.colors.accentSoft}; }
  }
`,vE=[[1,`Этап 1`],[2,`Этап 2`],[3,`Этап 3`],[4,`Доп. вопросы`]],yE=()=>{let e=Tt(),t=Ro(),n=q(e=>e.roundOne),r=q(e=>e.roundTwo),i=q(e=>e.roundThree),a=q(e=>e.extraQuestions),o=q(e=>e.bonusSelection.selected),s=q(e=>e.players.scenarioNumber),c=(0,x.useRef)(null),l=(0,x.useRef)(null),u=(0,x.useRef)(null),d=(0,x.useRef)(null),f=(0,x.useRef)(1),[p,m]=(0,x.useState)(!1),[h,g]=(0,x.useState)(!1),[_,v]=(0,x.useState)(!1),[y,b]=(0,x.useState)(null);(0,x.useEffect)(()=>{if(!y)return;let e=window.setTimeout(()=>b(null),5e3);return()=>window.clearTimeout(e)},[y]),(0,x.useEffect)(()=>{if(!p)return;let e=e=>{u.current?.contains(e.target)||m(!1)};return document.addEventListener(`pointerdown`,e),()=>document.removeEventListener(`pointerdown`,e)},[p]);let S=(0,x.useMemo)(()=>n.themes.map(e=>e.questions.map(t=>e.title.trim()!==``&&e.description.trim()!==``&&t.answer.trim()!==``&&t.questionImage.trim()!==``&&t.answerImage.trim()!==``)),[n.themes]),C=(0,x.useMemo)(()=>r.blocks.map(e=>e.questions.map(e=>{let t=e.options.every(e=>e.trim()!==``);return e.question.trim()!==``&&t&&e.correctOption!==null})),[r.blocks]),w=Ds(o),T=(0,x.useMemo)(()=>i.pools.map(e=>(e.id===`hunter-extra`?af(e):e.questions).map(e=>e.question.trim()!==``&&e.answer.trim()!==``)),[i.pools]),E=async e=>{let a=e.target.files?.[0];if(!a||_)return;let o=e.target===l.current?f.current:void 0;e.target.value=``,v(!0),b(null);try{if(o){let e=await BT(a,o);switch(o){case 1:t(Wd({...n,themes:e.roundOne.themes}));break;case 2:t(Nf({...r,blocks:e.roundTwo.blocks}));break;case 3:t(gf({...i,pools:e.roundThree.pools}));break;case 4:t(Cd(e.extraQuestions));break}b({message:o===4?`Доп. вопросы загружены`:`Этап ${o} загружен`,success:!0});return}let e=a.name.toLowerCase().endsWith(`.docx`)?await BT(a):await Ip(a);t(Fd(e.playersCount)),t(am(e.bonuses?.length?e.bonuses:Ts)),t(Md(e.scenarioNumber??``)),t(Wd(e.roundOne)),t(Nf(e.roundTwo)),t(gf(e.roundThree)),t(Cd(e.extraQuestions))}catch(e){b({message:e instanceof LT?e.message:o?`Не удалось прочитать этап. Проверьте содержимое файла .docx.`:`Не удалось открыть сценарий`})}finally{v(!1)}};return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(`div`,{children:[(0,K.jsxs)(VT,{children:[(0,K.jsx)(HT,{children:`Настройка сценария`}),(0,K.jsxs)(fE,{children:[(0,K.jsx)(pE,{htmlFor:`scenario-number`,children:`КиноОхота №`}),(0,K.jsx)(mE,{id:`scenario-number`,type:`text`,inputMode:`numeric`,maxLength:4,value:s,onChange:e=>t(Md(e.target.value)),"aria-label":`Номер КиноОхоты`})]})]}),(0,K.jsxs)(UT,{children:[(0,K.jsxs)(WT,{children:[(0,K.jsxs)(qT,{children:[(0,K.jsxs)(JT,{children:[(0,K.jsx)(YT,{children:`1`}),(0,K.jsxs)(`div`,{children:[(0,K.jsx)(XT,{children:`Раунд 1`}),(0,K.jsx)(ZT,{children:`5 по 5 вопросов`})]})]}),(0,K.jsx)(eE,{children:S.map((e,t)=>(0,K.jsx)(tE,{children:e.map((e,t)=>(0,K.jsx)(nE,{$filled:e},t))},t))})]}),(0,K.jsx)(rE,{type:`button`,onClick:()=>e(`/round/1`),children:`Настроить`})]}),(0,K.jsxs)(WT,{children:[(0,K.jsxs)(qT,{children:[(0,K.jsxs)(JT,{children:[(0,K.jsx)(YT,{children:`2`}),(0,K.jsxs)(`div`,{children:[(0,K.jsx)(XT,{children:`Раунд 2`}),(0,K.jsx)(ZT,{children:`3 по 6 вопросов`})]})]}),(0,K.jsx)(eE,{children:Array.from({length:3},(e,t)=>(0,K.jsx)(tE,{children:Array.from({length:6},(e,n)=>(0,K.jsx)(nE,{$filled:C[t]?.[n]??!1},n))},t))})]}),(0,K.jsx)(rE,{type:`button`,onClick:()=>e(`/round/2`),children:`Настроить`})]}),(0,K.jsxs)(WT,{children:[(0,K.jsxs)(qT,{children:[(0,K.jsxs)(JT,{children:[(0,K.jsx)(YT,{children:`3`}),(0,K.jsxs)(`div`,{children:[(0,K.jsx)(XT,{children:`Раунд 3`}),(0,K.jsxs)(ZT,{children:[`2 по 15 вопросов + `,w,` для Охотника`]})]})]}),(0,K.jsxs)(eE,{children:[Array.from({length:2},(e,t)=>(0,K.jsx)(tE,{children:Array.from({length:15},(e,n)=>(0,K.jsx)(nE,{$filled:T[t]?.[n]??!1},n))},t)),(0,K.jsx)(tE,{children:Array.from({length:w},(e,t)=>(0,K.jsx)(nE,{$filled:T[2]?.[t]??!1},t))})]})]}),(0,K.jsx)(rE,{type:`button`,onClick:()=>e(`/round/3`),children:`Настроить`})]}),(0,K.jsxs)(iE,{children:[(0,K.jsx)(aE,{children:`Загрузить сценарий`}),(0,K.jsx)(oE,{children:`Загрузи сценарий из приложения или Word-документ с вопросами.`}),(0,K.jsxs)(hE,{children:[(0,K.jsxs)(sE,{disabled:_,type:`button`,onClick:()=>c.current?.click(),children:[(0,K.jsx)(`span`,{"aria-hidden":`true`,children:`＋`}),(0,K.jsx)(cE,{children:`Добавить файл сценария`})]}),(0,K.jsxs)(gE,{ref:u,onKeyDown:e=>{e.key===`Escape`&&(m(!1),d.current?.focus())},onBlur:e=>{e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget)&&m(!1)},children:[(0,K.jsxs)(sE,{ref:d,disabled:_,type:`button`,"aria-expanded":p,"aria-controls":p?`stage-options`:void 0,onClick:e=>{let t=e.currentTarget.getBoundingClientRect();g(window.innerHeight-t.bottom<190&&t.top>=190),m(!p)},children:[`Добавить этап`,(0,K.jsx)(`svg`,{"aria-hidden":`true`,width:`14`,height:`14`,viewBox:`0 0 16 16`,children:(0,K.jsx)(`path`,{d:`M3 6l5 5 5-5`,stroke:`currentColor`,strokeWidth:`2`,fill:`none`})})]}),p&&(0,K.jsx)(_E,{id:`stage-options`,$above:h,children:vE.map(([e,t])=>(0,K.jsx)(`button`,{type:`button`,onClick:()=>{f.current=e,m(!1),d.current?.focus(),l.current?.click()},children:t},t))})]})]}),(0,K.jsx)(lE,{ref:l,type:`file`,accept:`.docx`,onChange:E}),(0,K.jsx)(lE,{ref:c,type:`file`,accept:`.knh,application/x-kinohota,application/json,.json,.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document`,onChange:E}),(0,K.jsx)(uE,{children:`Файл сценария (.knh, .json или .docx) заменит весь сценарий. Для одного этапа выберите .docx только с этим этапом.`})]}),(0,K.jsxs)(GT,{children:[(0,K.jsxs)(qT,{children:[(0,K.jsxs)(JT,{children:[(0,K.jsx)(YT,{children:`★`}),(0,K.jsxs)(`div`,{children:[(0,K.jsx)(XT,{children:`Выбор бонусов`}),(0,K.jsx)(ZT,{children:`Настройка бонусов для игры`})]})]}),(0,K.jsx)(QT,{children:Array.from({length:3},(e,t)=>{let n=o[t];return(0,K.jsx)($T,{$filled:!!n,children:n?(0,K.jsx)(ks,{id:n}):``},t)})})]}),(0,K.jsx)(rE,{type:`button`,onClick:()=>e(`/scenario/bonuses`),children:`Настроить`})]}),(0,K.jsxs)(KT,{children:[(0,K.jsxs)(qT,{children:[(0,K.jsxs)(JT,{children:[(0,K.jsx)(YT,{children:`＋`}),(0,K.jsxs)(`div`,{children:[(0,K.jsx)(XT,{children:`Доп. вопросы`}),(0,K.jsx)(ZT,{children:`Свободный список вопросов и ответов`})]})]}),(0,K.jsx)(eE,{children:(0,K.jsx)(tE,{children:a.items.map(e=>(0,K.jsx)(nE,{$filled:e.question.trim()!==``&&e.answer.trim()!==``},e.id))})})]}),(0,K.jsx)(rE,{type:`button`,onClick:()=>e(`/extra-questions`),children:`Настроить`})]})]})]}),y&&(0,K.jsx)(dE,{$success:y.success,role:y.success?`status`:`alert`,children:y.message})]})},bE=G.div`
  position: relative;
  min-height: 120px;
  padding: 18px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 20px;
  background:
    linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01)),
    ${({theme:e})=>e.colors.surface};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.22);
  opacity: ${({$readonly:e})=>e?.72:1};
`,xE=G.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
  margin-bottom: 14px;
`,SE=G.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
`,CE=G.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  white-space: nowrap;
`,wE=G.button`
  position: relative;
  width: 44px;
  height: 26px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: ${({$active:e,theme:t})=>e?t.colors.success:t.colors.border};
  cursor: pointer;
`,TE=G.span`
  position: absolute;
  top: 3px;
  left: ${({$active:e})=>e?`21px`:`3px`};
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #ffffff;
  transition: left 0.2s ease;
`,EE=G.div`
  display: inline-flex;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
`,DE=G.input`
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: ${({theme:e})=>e.colors.text};

  &::placeholder {
    color: ${({theme:e})=>e.colors.mutedText};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`,OE=({index:e,player:t,isFourthCard:n,isFourthActive:r,onToggleFourth:i,onChange:a})=>{let o=n&&!r;return(0,K.jsxs)(bE,{$readonly:o,children:[(0,K.jsxs)(xE,{children:[(0,K.jsxs)(SE,{children:[(0,K.jsxs)(CE,{children:[`Игрок `,e+1]}),o&&(0,K.jsx)(EE,{children:`Не участвует`})]}),n&&(0,K.jsx)(wE,{type:`button`,"aria-label":r?`Отключить 4-го игрока`:`Включить 4-го игрока`,"aria-pressed":r,onClick:i,$active:r,children:(0,K.jsx)(TE,{$active:r})})]}),(0,K.jsx)(DE,{placeholder:`Введите имя и фамилию`,"aria-label":`Игрок ${e+1}: имя и фамилия`,value:t.fullName,disabled:o,onChange:e=>a({fullName:e.target.value})})]})},kE=G.div`display:flex;justify-content:space-between;gap:16px;align-items:center;margin-bottom:24px;`,AE=G.div`display:flex;align-items:center;gap:12px;`,jE=G.h2`margin:0;font-size:32px;line-height:1.1;`,ME=G.button`width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;padding:0;border:1px solid ${({theme:e})=>e.colors.border};border-radius:12px;background:${({theme:e})=>e.colors.surface};color:${({theme:e})=>e.colors.text};font-size:20px;line-height:1;cursor:pointer;&:disabled{opacity:.45;cursor:not-allowed;}`,NE=G.button`min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:0 16px;border:1px solid #9b7ad8;border-radius:12px;background:rgba(155,122,216,.16);color:#bda5eb;font-size:15px;font-weight:700;cursor:pointer;&:hover:not(:disabled){background:rgba(155,122,216,.24);}&:disabled{opacity:.42;cursor:not-allowed;}`;G.button`min-height:40px;padding:0 14px;border:1px solid #b85c5c;border-radius:11px;background:rgba(184,92,92,.14);color:#df9292;font-weight:600;cursor:pointer;&:hover{background:rgba(184,92,92,.23);}`;var PE=G.button`min-height:40px;padding:0 16px;border:1px solid #b85c5c;border-radius:11px;background:#b85c5c;color:#fff;font-weight:600;cursor:pointer;&:hover{background:#9f4f4f;border-color:#9f4f4f;}`,FE=G.button`width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;padding:0;border:1px solid ${({theme:e})=>e.colors.border};border-radius:12px;background:${({theme:e})=>e.colors.surface};color:${({theme:e})=>e.colors.text};font-size:24px;line-height:1;cursor:pointer;&:disabled{opacity:.45;cursor:not-allowed;}`,IE=G.div`position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:20px;background:rgba(0,0,0,.58);backdrop-filter:blur(4px);`,LE=G.div`width:min(520px,100%);padding:24px;box-sizing:border-box;border:1px solid ${({theme:e})=>e.colors.border};border-radius:18px;background:${({theme:e})=>e.colors.surface};box-shadow:0 20px 60px rgba(0,0,0,.35);`,RE=G.h3`margin:0 0 12px;font-size:22px;`,zE=G.p`margin:0;color:${({theme:e})=>e.colors.text};line-height:1.55;`,BE=G.div`display:flex;justify-content:flex-end;gap:10px;margin-top:22px;`,VE=G.button`min-height:40px;padding:0 16px;border:1px solid ${({theme:e})=>e.colors.border};border-radius:11px;background:${({theme:e})=>e.colors.surfaceAlt};color:${({theme:e})=>e.colors.text};font-weight:600;cursor:pointer;`,HE=G.div`display:grid;grid-template-columns:repeat(2,minmax(280px,1fr));gap:16px;`,UE=G.div`width:calc((100% - 16px) / 2);margin-bottom:16px;padding:18px;box-sizing:border-box;border:1px solid ${({theme:e})=>e.colors.border};border-radius:18px;background:${({theme:e})=>e.colors.surface};@media(max-width:760px){width:100%;}`,WE=G.div`margin-bottom:12px;font-size:18px;font-weight:800;`,GE=G.div`position:relative;`,KE=G.button`width:100%;height:48px;padding:0 46px 0 14px;border:1px solid ${({theme:e,$color:t})=>t??e.colors.border};border-radius:12px;outline:none;background:${({theme:e})=>e.colors.background};color:${({theme:e,$color:t})=>t??e.colors.text};font:inherit;text-align:left;cursor:pointer;`,qE=G.span`position:absolute;top:24px;right:17px;width:8px;height:8px;border-right:1.5px solid ${({theme:e})=>e.colors.mutedText};border-bottom:1.5px solid ${({theme:e})=>e.colors.mutedText};transform:translateY(-65%) rotate(${({$open:e})=>e?`225deg`:`45deg`});transition:transform .15s ease;pointer-events:none;`,JE=G.div`position:absolute;z-index:20;top:calc(100% + 6px);left:0;right:0;display:flex;flex-direction:column;gap:2px;padding:6px;box-sizing:border-box;border:1px solid ${({theme:e})=>e.colors.border};border-radius:12px;background:${({theme:e})=>e.colors.background};box-shadow:0 12px 30px rgba(0,0,0,.28);height:max-content;min-height:max-content;max-height:none;overflow:visible;`,YE=G.button`display:flex;align-items:center;flex:0 0 38px;width:100%;height:38px;padding:0 10px;box-sizing:border-box;border:0;border-radius:8px;background:${({$active:e,$color:t})=>e&&t?`${t}20`:`transparent`};color:${({theme:e,$color:t})=>t??e.colors.text};font:inherit;text-align:left;cursor:pointer;&:hover{background:${({$color:e})=>e?`${e}18`:`rgba(255,255,255,.06)`};}`,XE=()=>{let e=Tt(),t=Ro(),{players:n,isFourthActive:r,host:i,scenarioNumber:a}=q(e=>e.players),o=q(e=>e.roundOne),s=q(e=>e.roundTwo),c=q(e=>e.roundThree),[l,u]=(0,x.useState)(!1),[d,f]=(0,x.useState)(()=>ep()),[p,m]=(0,x.useState)(()=>ep()!==null),[h,g]=(0,x.useState)(!1);(0,x.useEffect)(()=>{let e=()=>{let e=ep();f(e),e||(m(!1),g(!1))};return window.addEventListener(`game-snapshot-changed`,e),window.addEventListener(`storage`,e),()=>{window.removeEventListener(`game-snapshot-changed`,e),window.removeEventListener(`storage`,e)}},[]);let _=r?4:3,v=n.slice(0,_).every(Ed),y=n.some(Ed),b=o.themes.length===5&&o.themes.every(e=>e.title.trim()!==``&&e.questions.length===5&&e.questions.every(e=>e.answer.trim()!==``)),S=s.blocks.length===3&&s.blocks.every(e=>e.questions.length===6&&e.questions.every(e=>e.question.trim()!==``&&e.options.every(e=>e.trim()!==``)&&e.correctOption!==null)),C=q(e=>Ds(e.bonusSelection.selected)),w=c.pools.find(e=>e.id===rf),T=!!w&&sf(w,C),E=T&&c.pools.length===3&&c.pools.every(e=>e===w||sf(e)),D=a.trim()!==``&&b&&S&&E,O=v&&i!==null&&D,k=d!==null&&D,ee=i?md[i]:void 0,A=()=>{O&&(op(),f(null),t(ql()),t(hu()),t(Mu()),t($l()),t(ov()),e(`/game/round/1`))},te=()=>{let t=ep();if(!t||!D)return;let n=t.route.split(/[?#]/)[0];[`/game/round/3/start`,`/game/round/3/scenario`,`/game/round/3/play`].includes(n)&&Fu(),e(t.route)},j=()=>{op(),f(null),g(!1),m(!1)},ne=e=>{t(jd(e)),u(!1)};return(0,K.jsxs)(`div`,{children:[(0,K.jsxs)(kE,{children:[(0,K.jsxs)(AE,{children:[(0,K.jsxs)(jE,{children:[`Игра на `,_,`-х`]}),(0,K.jsx)(ME,{type:`button`,onClick:A,disabled:!O,"aria-label":`Начать новую охоту`,title:`Начать новую охоту`,children:`▶`}),d&&(0,K.jsxs)(NE,{type:`button`,onClick:te,disabled:!k,title:k?`Продолжить сохранённую игру`:`Сначала загрузите сценарий этой игры`,children:[(0,K.jsx)(`span`,{children:`▶`}),`Продолжить игру`]})]}),(0,K.jsx)(FE,{type:`button`,onClick:()=>t(Nd()),disabled:!y&&i===null,"aria-label":`Сбросить данные игроков`,title:`Сбросить данные игроков`,children:`↺`})]}),C===3&&!T&&(0,K.jsx)(`p`,{role:`status`,children:`Для запуска выберите в третьем раунде 3 бонусных вопроса для Охотника и заполните текст и ответ каждого вопроса.`}),(0,K.jsxs)(UE,{children:[(0,K.jsx)(WE,{children:`Ведущий`}),(0,K.jsxs)(GE,{onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||u(!1)},children:[(0,K.jsx)(KE,{type:`button`,$color:ee,onClick:()=>u(e=>!e),"aria-haspopup":`listbox`,"aria-expanded":l,children:i??`Выберите ведущего`}),(0,K.jsx)(qE,{$open:l}),l&&(0,K.jsx)(JE,{role:`listbox`,children:pd.map(e=>(0,K.jsx)(YE,{type:`button`,role:`option`,"aria-selected":i===e,$color:md[e],$active:i===e,onClick:()=>ne(e),children:e},e))})]})]}),(0,K.jsx)(HE,{children:n.map((e,n)=>(0,K.jsx)(OE,{index:n,player:e,isFourthCard:n===3,isFourthActive:r,onToggleFourth:()=>t(Pd()),onChange:e=>t(Ad({index:n,player:e}))},n))}),p&&d&&(0,K.jsx)(IE,{role:`presentation`,children:(0,K.jsxs)(LE,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":`resume-game-title`,children:[(0,K.jsx)(RE,{id:`resume-game-title`,children:`Найдена незавершённая игра`}),(0,K.jsx)(zE,{children:`Чтобы продолжить с сохранённого места, загрузите сценарий этой игры и нажмите «Продолжить игру» на главном экране.`}),(0,K.jsxs)(BE,{children:[(0,K.jsx)(VE,{type:`button`,onClick:()=>m(!1),children:`Отмена`}),(0,K.jsx)(NE,{type:`button`,onClick:()=>m(!1),children:`Продолжить`})]})]})}),h&&(0,K.jsx)(IE,{role:`presentation`,onMouseDown:()=>g(!1),children:(0,K.jsxs)(LE,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":`delete-saved-game-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,K.jsx)(RE,{id:`delete-saved-game-title`,children:`Уверены, что хотите удалить незавершённую игру?`}),(0,K.jsxs)(BE,{children:[(0,K.jsx)(VE,{type:`button`,onClick:()=>g(!1),children:`Отмена`}),(0,K.jsx)(PE,{type:`button`,onClick:j,children:`Удалить`})]})]})})]})},ZE=go`
  0% { transform: scale(1); }
  55% { transform: scale(1.08); }
  100% { transform: scale(1.04); }
`,QE=go`
  from { opacity: 0; transform: translate(-50%, 12px) scale(0.8); }
  to { opacity: 1; transform: translate(-50%, 0) scale(1); }
`,$E=e=>go`
  0% { left: 5%; }
  18% { left: 92%; }
  36% { left: 18%; }
  54% { left: 82%; }
  72% { left: 30%; }
  88% { left: 68%; }
  100% { left: ${e}%; }
`,eD=G.div`
  position: relative;
  min-height: calc(100dvh - 124px);
  box-sizing: border-box;
  padding: 12px 36px 24px;
  display: grid;
  grid-template-rows: 1fr auto;
  gap: 12px;

`,tD=G.section`
  display: grid;
  align-content: center;
  gap: 16px;
`,nD=G.h1`
  margin: 0;
  text-align: center;
  font-size: 30px;
`,rD=G.div`
  width: min(900px, 100%);
  margin: 0 auto;
  text-align: center;
  font-size: 20px;
  line-height: 1.4;
  font-weight: 700;
`,iD=G.div`
  width: min(1000px, 100%);
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 22px;
`,aD=G.div`
  position: relative;
  display: grid;
  gap: 10px;
  padding-top: 12px;
  ${({$winner:e})=>e&&W`
    animation: ${ZE} 600ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
  `}
`,oD=G.div`
  position: absolute;
  left: 50%;
  top: -15px;
  transform: translateX(-50%);
  z-index: 3;
  font-size: 30px;
  filter: drop-shadow(0 4px 7px rgba(0,0,0,0.32));
`,sD=G.div`
  min-height: 76px;
  display: grid;
  place-items: center;
  padding: 12px 18px;
  border: 2px solid ${({theme:e,$winner:t})=>t?`#e8b923`:e.colors.border};
  border-radius: 18px;
  background: ${({theme:e})=>e.colors.surface};
  box-shadow: ${({$winner:e})=>e?`0 10px 28px rgba(232,185,35,0.22)`:`0 10px 24px rgba(0,0,0,0.16)`};
  font-size: 20px;
  font-weight: 800;
  transition: border-color 300ms ease, box-shadow 300ms ease;
`,cD=G.input`
  width: 100%;
  height: 46px;
  box-sizing: border-box;
  padding: 0 14px;
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
  color: ${({theme:e})=>e.colors.text};
  text-align: center;
  font-size: 18px;
  font-weight: 700;
  outline: none;
  appearance: none;
  -moz-appearance: textfield;

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    margin: 0;
    appearance: none;
    -webkit-appearance: none;
  }

  &:focus {
    border-color: ${({theme:e})=>e.colors.accent};
    box-shadow: 0 0 0 3px rgba(96,165,250,.1);
  }

  &:disabled {
    opacity: .72;
  }
`,lD=G.section`
  display: grid;
  grid-template-rows: auto auto;
  align-content: end;
  gap: 44px;
`,uD=G.div`
  position: relative;
  width: min(1100px, calc(100% - 80px));
  min-width: 0;
  margin: 0 auto;
`,dD=G.div`
  container-type: inline-size;
  grid-template-columns: minmax(0, 1fr);
  min-height: 76px;
  display: grid;
  align-items: end;
  padding-bottom: 8px;
`,fD=G.div`
  position: relative;
  height: 42px;
`,pD=G.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  row-gap: 8px;
  align-items: start;
`,mD=G.div`
  position: absolute;
  left: 0;
  right: 0;
  top: 12px;
  height: 4px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(96,165,250,.28), rgba(96,165,250,.92), rgba(96,165,250,.28));
  box-shadow: 0 0 18px rgba(96,165,250,.18);

  &::before, &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #6f91cf;
    transform: translateY(-50%);
  }
  &::before { left: 0; }
  &::after { right: 0; }
`,hD=G.div`
  position: absolute;
  left: ${({$position:e})=>`${e}%`};
  top: ${({$correct:e})=>e?`0`:`24px`};
  transform: translateX(-50%);
  display: grid;
  justify-items: center;
  gap: 6px;
  white-space: nowrap;
  z-index: ${({$correct:e})=>e?3:2};
  transition: left 900ms cubic-bezier(0.22, 1, 0.36, 1);
  ${({$correct:e})=>e&&W`animation: ${QE} 500ms cubic-bezier(0.22, 1, 0.36, 1);`}
`,gD=G.div`
  position: absolute;
  top: 0;
  transform: translateX(-50%);
  z-index: 5;
  animation: ${({$position:e})=>W`${$E(e)} 5s cubic-bezier(.45,.05,.25,1) forwards`};
`,_D=G.div`
  width: ${({$correct:e})=>e?`22px`:`15px`};
  height: ${({$correct:e})=>e?`22px`:`15px`};
  border-radius: 50%;
  border: 3px solid ${({$correct:e})=>e?`#e8b923`:`#6f91cf`};
  background: ${({theme:e})=>e.colors.surface};
  box-shadow: 0 4px 12px rgba(0,0,0,.25);
`,vD=G.div`
  box-sizing: border-box;
  min-width: 0;
  grid-column: 1;
  grid-template-columns: minmax(0, 1fr);
  overflow-wrap: anywhere;
  padding: 6px 10px;
  border-radius: 10px;
  background: ${({$correct:e,$winner:t})=>e?`rgba(232,185,35,.14)`:t?`rgba(34,197,94,.13)`:`rgba(73,108,174,.14)`};
  color: ${({$correct:e,$winner:t})=>e?`#e8b923`:t?`#4ade80`:`inherit`};
  display: grid;
  justify-items: center;
  gap: 2px;
  text-align: center;
  white-space: normal;
  font-size: 15px;
  line-height: 1.15;
  font-weight: 800;
  transition: color 350ms ease, background 350ms ease, transform 350ms ease;


  span {
    max-width: 100%;
    overflow-wrap: anywhere;
  }

  strong {
    display: block;
    max-width: 100%;
    font-size: clamp(24px, 2.6vw, 39px);
    line-height: .95;
    margin: 0;
  }
`,yD=G(vD)`
  container-type: inline-size;

  strong {
    white-space: nowrap;
    font-size: min(clamp(24px, 2.6vw, 39px), calc(100cqw / ${({$characters:e})=>e}));
  }
`,bD=G(vD)`
  width: max-content;
  max-width: 100%;
  white-space: nowrap;
  transform: translateX(clamp(0px, calc(${({$position:e})=>e}cqw - 50%), calc(100cqw - 100%)));

  strong {
    font-size: min(clamp(24px, 2.6vw, 39px), calc((100cqw - 20px) / ${({$characters:e})=>e}));
  }
`,xD=G.div`
  flex-direction: column;
  gap: 6px;
  text-align: center;
  p { margin: 0; }
  min-height: 48px;
  display: flex;
  justify-content: center;
  align-items: center;
`,SD=G.button`
  min-width: 190px;
  min-height: 48px;
  padding: 0 22px;
  border: 1px solid #5b7fc4;
  border-radius: 12px;
  background: #496cae;
  color: #fff;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;

  &:disabled { opacity: .45; cursor: not-allowed; }
`,CD=G(SD)`
  position: absolute;
  right: 0;
  bottom: 0;
`,wD=(e,t,n)=>{if(n===t)return 50;let r=5+(e-t)/(n-t)*90;return Math.min(98,Math.max(2,r))},TD=e=>{let t=e.replace(`,`,`.`).replace(/[^0-9.-]/g,``),n=t.startsWith(`-`)?`-`:``,[r=``,...i]=t.replace(/-/g,``).split(`.`);return`${n}${r}${i.length?`.${i.join(``)}`:``}`},ED=()=>{let e=Ro(),t=Tt(),n=q(e=>e.gameScores.values),{players:r,isFourthActive:i}=q(e=>e.players),a=q(e=>e.extraQuestions.items),o=q(e=>e.gameTieBreak),s=(0,x.useMemo)(()=>r.slice(0,i?4:3),[i,r]),c=(0,x.useMemo)(()=>{if(s.length===0)return[];let e=Math.max(...s.map((e,t)=>n[t]??0));return s.map((e,t)=>t).filter(t=>(n[t]??0)===e)},[s,n]),l=o.remainingIndexes??(o.participantIndexes.length>0?o.participantIndexes:c),u=o.extraQuestionIndex??0,d=o.sessionId??0,f=a[u],p=Pb(f?.answer),m=Number.isFinite(p),h=(0,x.useMemo)(()=>ip(`tieBreak`),[]),g=h?.sessionId===d&&h?.questionIndex===u,[_,v]=(0,x.useState)(()=>g?h.answers:{}),[y,b]=(0,x.useState)(()=>g?h.revealed:!1),[S,C]=(0,x.useState)(!1),[w,T]=(0,x.useState)(()=>g?h.finalScale:!1),[E,D]=(0,x.useState)(()=>g?h.winnerIndex:o.winnerIndex),O=(0,x.useRef)(null),k=(0,x.useRef)(null),ee=(0,x.useRef)(!1);(0,x.useEffect)(()=>{ap(`tieBreak`,{sessionId:d,questionIndex:u,answers:_,revealed:y,finalScale:w,winnerIndex:E})},[d,u,_,y,w,E]),(0,x.useEffect)(()=>()=>{O.current!==null&&window.clearTimeout(O.current),k.current!==null&&window.clearTimeout(k.current)},[]);let A=l.map(e=>({index:e,value:Pb(_[e])})).filter(e=>_[e.index]?.trim()!==``&&Number.isFinite(e.value)),te=l.length>1&&A.length===l.length&&m,j=A.map(e=>e.value),ne=j.length?Math.min(...j):0,M=j.length?Math.max(...j):1,N=m?[...j,p]:j,P=N.length?Math.min(...N):ne,re=N.length?Math.max(...N):M,ie=w?P:ne,ae=w?re:M,F=wD(p,ne,M),I=wD(p,ie,ae),L=(0,x.useRef)(null),[R,z]=(0,x.useState)(0);(0,x.useLayoutEffect)(()=>{let e=L.current;if(!e)return;let t=()=>z(e.clientWidth);if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let oe=Math.max(0,...A.map(({value:e})=>Ib(e).length)),se=Math.min(R,Math.max(180,Math.min(320,20+oe*26))),ce=R-se,le=e=>Math.max(0,Math.min(ce,R*e/100-se/2)),ue=A.map(e=>{let t=wD(e.value,ie,ae);return{...e,position:t,left:le(t)}}),de=y&&ue.find(e=>e.index===E);if(de){let e=se+8,t=ue.filter(t=>t!==de&&Math.abs(t.left-de.left)<e);if(t.length){let n=p>de.value||p===de.value&&de.position>=50,r=n?Math.max(...t.map(e=>e.left))+e:Math.min(...t.map(e=>e.left))-e;de.left=Math.max(0,Math.min(ce,r));for(let r of t)r.left=n?Math.max(0,Math.min(r.left,de.left-e)):Math.min(ce,Math.max(r.left,de.left+e))}}let B=[],fe=ue.sort((e,t)=>e.left-t.left).map(e=>{let t=e.left,n=B.findIndex(e=>e+8<=t),r=n<0?B.length:n;return B[r]=t+se,{...e,left:t,row:r}}),pe=o.nextPath===`/game/hunter-reveal`||o.nextPath===`/game/round-1/hunter`?`Второй раунд →`:`Далее →`,me=Nb(p,j).map(e=>A[e].index),he=y&&me.length>1,ge=!!a[u+1],_e=!f||he&&!ge,ve=he&&ge,ye=()=>{if(!te||S||y)return;let t=me.length===1?me[0]:null;T(!1),C(!0),O.current=window.setTimeout(()=>{D(t),t!==null&&e(iv(t)),C(!1),b(!0),k.current=window.setTimeout(()=>{T(!0)},350)},5e3)},be=()=>{if(_e){if(E===null)return;e(iv(E))}if(ve){k.current!==null&&window.clearTimeout(k.current),v({}),D(null),T(!1),b(!1),e(rv(me));return}f&&!ee.current&&(ee.current=!0,ap(`tieBreak`,{sessionId:d,questionIndex:u+1,answers:{},revealed:!1,finalScale:!1,winnerIndex:null}),e(av())),t(o.nextPath)},xe=e=>{let t=s[e];return t?t.fullName.trim():`Игрок ${e+1}`};return(0,K.jsxs)(eD,{children:[(0,K.jsxs)(tD,{children:[(0,K.jsx)(nD,{children:`Дополнительный вопрос`}),f?.question&&(0,K.jsx)(rD,{children:f.question}),f&&!m&&(0,K.jsx)(`p`,{role:`status`,children:`В сценарии для этого вопроса нужен числовой ответ.`}),(0,K.jsx)(iD,{children:l.map(e=>{let t=(y||_e)&&E===e,n=_e&&(!f||me.includes(e));return(0,K.jsxs)(aD,{$winner:t,children:[t&&(0,K.jsx)(oD,{"aria-hidden":`true`,children:`👑`}),n?(0,K.jsx)(sD,{as:`button`,type:`button`,$winner:t,"aria-pressed":t,onClick:()=>D(e),style:{color:`inherit`,cursor:`pointer`},children:xe(e)||`Игрок ${e+1}`}):(0,K.jsx)(sD,{$winner:t,children:xe(e)}),f&&(0,K.jsx)(cD,{type:`text`,inputMode:`decimal`,autoComplete:`off`,placeholder:`Введите ответ`,value:_[e]??``,disabled:y||S,onBlur:()=>v(t=>({...t,[e]:Lb(t[e]??``)})),onChange:t=>v(n=>({...n,[e]:TD(t.target.value)}))})]},e)})})]}),(0,K.jsxs)(lD,{children:[(0,K.jsxs)(uD,{ref:L,children:[(0,K.jsx)(dD,{children:y&&m&&(0,K.jsx)(bD,{$correct:!0,"aria-label":`Правильный ответ`,$position:I,$characters:Ib(p).length,children:(0,K.jsx)(`strong`,{children:Ib(p)})})}),(0,K.jsxs)(fD,{children:[(0,K.jsx)(mD,{}),fe.map(({index:e,position:t})=>(0,K.jsx)(hD,{$position:t,children:(0,K.jsx)(_D,{})},e)),S&&(0,K.jsx)(gD,{$position:F,children:(0,K.jsx)(_D,{$correct:!0})}),y&&m&&(0,K.jsx)(hD,{$correct:!0,$position:I,children:(0,K.jsx)(_D,{$correct:!0})})]}),(0,K.jsx)(pD,{children:fe.map(({index:e,value:t,left:n,row:r})=>(0,K.jsxs)(yD,{$characters:Ib(t).length,$winner:y&&E===e,style:{width:se,marginLeft:n,gridRow:r+1},children:[(0,K.jsx)(`span`,{children:xe(e)}),(0,K.jsx)(`strong`,{children:Ib(t)})]},e))})]}),(0,K.jsxs)(xD,{children:[(he||!f)&&(0,K.jsx)(nD,{as:`h2`,children:`Ничья`}),_e&&(0,K.jsx)(`p`,{role:`status`,children:`Дополнительные вопросы закончились. Выберите победителя нажатием на его плитку.`}),f&&!y&&(0,K.jsx)(SD,{type:`button`,disabled:!te||S,onClick:ye,children:S?`Определяем ответ…`:`Показать ответ`})]})]}),(y||_e)&&(0,K.jsx)(CD,{type:`button`,disabled:_e&&E===null,onClick:be,children:ve?`Следующий вопрос`:pe})]})},DD=G.small`
  position: fixed;
  left: max(8px, env(safe-area-inset-left));
  bottom: max(4px, env(safe-area-inset-bottom));
  z-index: 1000;
  pointer-events: none;
  font: 10.25pt/1.3 system-ui, sans-serif;
  color: ${({theme:e})=>e.colors.mutedText};
`;function OD(){let{loading:e,authenticated:t}=Mo();return e?(0,K.jsx)(`div`,{role:`status`,style:{padding:32},children:`Загрузка…`}):t?(0,K.jsxs)(tn,{children:[(0,K.jsx)($t,{path:`/game/round/3/presenter`,element:(0,K.jsx)(LC,{})}),(0,K.jsxs)($t,{element:(0,K.jsx)(qp,{}),children:[(0,K.jsx)($t,{path:`/`,element:(0,K.jsx)(XE,{})}),(0,K.jsx)($t,{path:`/scenario`,element:(0,K.jsx)(yE,{})}),(0,K.jsx)($t,{path:`/scenario/bonuses`,element:(0,K.jsx)(hm,{})}),(0,K.jsx)($t,{path:`/round/1`,element:(0,K.jsx)(jb,{})}),(0,K.jsx)($t,{path:`/round/2`,element:(0,K.jsx)(jT,{})}),(0,K.jsx)($t,{path:`/round/3`,element:(0,K.jsx)(gC,{})}),(0,K.jsx)($t,{path:`/extra-questions`,element:(0,K.jsx)(Lm,{})}),(0,K.jsx)($t,{path:`/game/round/1`,element:(0,K.jsx)(uv,{})}),(0,K.jsx)($t,{path:`/game/round/1/cut`,element:(0,K.jsx)($_,{})}),(0,K.jsx)($t,{path:`/game/round/1/play`,element:(0,K.jsx)($v,{})}),(0,K.jsx)($t,{path:`/game/round/2`,element:(0,K.jsx)(jw,{})}),(0,K.jsx)($t,{path:`/game/round/3/start`,element:(0,K.jsx)(zC,{})}),(0,K.jsx)($t,{path:`/game/round/3/scenario`,element:(0,K.jsx)(RC,{})}),(0,K.jsx)($t,{path:`/game/round/3/play`,element:(0,K.jsx)(_S,{})}),(0,K.jsx)($t,{path:`/game/tie-break`,element:(0,K.jsx)(ED,{})}),(0,K.jsx)($t,{path:`/game/hunter-reveal`,element:(0,K.jsx)(hy,{})})]})]}):(0,K.jsx)(Lo,{})}function kD(){return(0,K.jsxs)(to,{theme:q(e=>e.theme.mode)===`dark`?$p:Qp,children:[(0,K.jsx)(Jp,{}),(0,K.jsx)(Un,{basename:`/`,children:(0,K.jsx)(jo,{children:(0,K.jsx)(OD,{})})}),(0,K.jsx)(DD,{children:`v.1.0.2w`})]})}var AD=Ls({players:Ld,roundOne:$d,roundTwo:Vf,roundThree:Ef,extraQuestions:wd,bonusSelection:sm,gameRoundOne:Jl,gameRoundTwo:gu,gameRoundThree:Nu,gameScores:eu,gameTieBreak:sv,theme:Wf}),jD=(e,t)=>{let n=AD(e,t),r=Ds(n.bonusSelection.selected),i=e&&Ds(e.bonusSelection.selected)!==r,a=r===3&&n.roundThree.pools.some(e=>e.id===`hunter-extra`&&e.questions.length<r);return i||a||gf.match(t)||_f.match(t)?{...n,roundThree:Ef(n.roundThree,mf({limit:r,switching:!!i}))}:n},MD=typeof window<`u`?ep():null;typeof window<`u`&&rp();var ND=jD(void 0,{type:`@@INIT`}),PD=Sl({reducer:jD,preloadedState:MD?{...ND,...MD.state}:void 0}),FD=``;window.addEventListener(`game-route-changed`,()=>{window.location.pathname.startsWith(`/game/`)&&tp(PD.getState())}),PD.subscribe(()=>{if(!window.location.pathname.startsWith(`/game/`))return;let e=PD.getState(),t=JSON.stringify({players:e.players,gameRoundOne:e.gameRoundOne,gameRoundTwo:e.gameRoundTwo,gameRoundThree:e.gameRoundThree,gameScores:e.gameScores,gameTieBreak:e.gameTieBreak,bonusSelection:e.bonusSelection});t!==FD&&(FD=t,tp(e))}),b.createRoot(document.getElementById(`root`)).render((0,K.jsx)(x.StrictMode,{children:(0,K.jsx)(M,{store:PD,children:(0,K.jsx)(kD,{})})}));